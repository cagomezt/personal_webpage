# Carlos Gomez - Personal Webpage

A recruiter landing page and CV for Carlos Gomez: React, TypeScript and Vite, deployed to GitHub
Pages.

## Live site

<https://cagomezt.github.io/personal_webpage/>

## Stack

- React 19, TypeScript, Vite 8
- React Router 7
- Bootstrap 5 for the CSS base only; the components are plain markup and CSS
- Vitest for the data and content tests

## Project structure

```
personal_webpage/
├── public/
│   ├── 404.html                     SPA fallback for deep links on GitHub Pages
│   ├── favicon.svg
│   ├── profile.jpg
│   ├── Carlos_Gomez_Data_Engineer_CV.pdf    generated, committed
│   └── Carlos_Gomez_Data_Engineer_CV.docx   generated, committed
├── scripts/
│   └── build-cv-artifacts.py        regenerate the two CV files above
├── src/
│   ├── components/                  SiteHeader, SiteFooter, Hero, ProofStat, PillarGrid,
│   │                                CareerStrip, ThemeCard, DownloadButtons
│   ├── data/                        cv.json, impact.json
│   ├── lib/                         assets.ts
│   ├── pages/                       HomePage, ResumePage, ImpactPage, ContactPage
│   ├── utils/                       cvMarkdown.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── docs/superpowers/                design spec and implementation plan
├── deploy.ps1
└── index.html
```

## Commands

```bash
npm install         # install dependencies
npm run dev         # development server
npm run build       # type check and production build to dist/
npm test            # run the test suite
npm run lint        # run ESLint
```

## Content

All content lives in two JSON files:

- `src/data/cv.json`: personal info, skills, six roles, education, languages
- `src/data/impact.json`: six impact themes and the AI-assisted engineering band

Every number is copied by hand from a private career repository, never fetched at build time. The
numbers are verified against the source that produced them.

## Updating the CV

The downloadable PDF and Word files are generated from the canonical CV in the private career
repository and committed here. Regenerate them after the canonical CV changes:

```bash
python scripts/build-cv-artifacts.py --repo <path-to-career-repo>
```

The script sanitizes the contact line, exports a DOCX, converts it to a PDF with LibreOffice,
verifies that the PDF text matches the source, and refuses to publish a file that still contains
contact information.

## Deployment

`deploy.ps1` builds the site and force-pushes the build output to the `gh-pages` branch, which is
what GitHub Pages serves. Run it from Windows:

```powershell
.\deploy.ps1
```

`main` is never pushed by the build script; commit locally and push manually.
