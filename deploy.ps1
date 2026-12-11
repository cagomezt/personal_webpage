# deploy.ps1 - Build and deploy to GitHub Pages (gh-pages branch)
# Usage: .\deploy.ps1

$ErrorActionPreference = "Stop"
$RepoDir = $PSScriptRoot

Write-Host "Building project..." -ForegroundColor Cyan
Set-Location $RepoDir
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "Deploying to gh-pages branch..." -ForegroundColor Cyan

# Save current branch
$CurrentBranch = git rev-parse --abbrev-ref HEAD

# Create fresh gh-pages branch
git checkout --orphan gh-pages-deploy 2>$null
git reset --hard

# Copy built files
Copy-Item -Path "$RepoDir\dist\*" -Destination $RepoDir -Recurse -Force

# The orphan branch starts with an empty tree, so the Pages marker is gone from
# the working tree. Recreate it before staging, otherwise `git add` fails and the
# published branch loses the file that tells Pages to serve the build as it is.
New-Item -ItemType File -Path (Join-Path $RepoDir ".nojekyll") -Force | Out-Null

# Stage exactly what the build produced, whatever that is. Adding the
# directories by name keeps node_modules and the sources out of the branch.
$Artifacts = Get-ChildItem -Path "$RepoDir\dist" | Select-Object -ExpandProperty Name
foreach ($Artifact in $Artifacts) {
    git add -- $Artifact
}
git add -- .nojekyll

git commit -m "Deploy to GitHub Pages $(Get-Date -Format 'yyyy-MM-dd HH:mm')"

# Force push to gh-pages
git push origin gh-pages-deploy:gh-pages --force

Write-Host "Cleaning up..." -ForegroundColor Cyan
git checkout $CurrentBranch
git branch -D gh-pages-deploy

# Remove the copied build output from the working tree
foreach ($Artifact in $Artifacts) {
    git clean -fd -- $Artifact
}

Write-Host "Deploy complete! Site: https://cagomezt.github.io/personal_webpage/" -ForegroundColor Green
