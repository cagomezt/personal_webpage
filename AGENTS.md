# AGENTS.md

## Project: Carlos Gomez Personal Webpage

### Tech Stack
- **Frontend:** React 19 + TypeScript + Vite 8
- **UI:** Bootstrap 5 CSS only (no React-Bootstrap); components are plain markup plus `src/index.css`
- **Icons:** Font Awesome 7.0.0 (via CDN)
- **Routing:** React Router DOM v7
- **Tests:** Vitest
- **Hosting:** GitHub Pages (static site, no backend)

### Repository Rules

#### Deployment
- **NEVER** push to `main` branch - the user does that manually
- **ALWAYS** run `.\deploy.ps1` after finishing a task to deploy to `gh-pages`
- `deploy.ps1` builds the project and pushes built files to the `gh-pages` branch
- GitHub Pages serves from the `gh-pages` branch
- Site URL: https://cagomezt.github.io/personal_webpage/

#### Privacy
- **NEVER** expose personal contact info (email, phone, address) in the codebase
- Only LinkedIn (https://www.linkedin.com/in/cagomezt/) and GitHub (https://github.com/cagomezt) links are allowed
- The downloadable CV is sanitized: no email, no phone
- If personal data is accidentally committed, rewrite git history before pushing

#### Git Hygiene
- `node_modules/` and `dist/` are gitignored - never commit them
- `deploy.ps1` is an exception - it lives in the repo root and is committed
- Make commits locally on `main`; deploy via `deploy.ps1`
- One task, one commit

#### Content
- All achievements follow the **Google XYZ framework**: "Accomplished [X], as measured by [Y], by doing [Z]"
- CV data is in `src/data/cv.json`; impact data is in `src/data/impact.json`
- Every number traces to the private career repository. Do not invent, round or "improve" one
- Dollar figures on the site are limited to the verified ones: about $84K/yr run-rate, about $17K/yr realized, about $33K/yr quantified, $70K/year CGI
- Banned strings: `Airflow`, `dbt`, `377`, `$1M`, `$400K`, "to the cent", "Closed a 31%"
- `Airflow` and `dbt` are gaps, not skills, until a public project proves them

#### Layout
- Sticky top navigation, no sidebar
- Full-width dark hero with the headline, the proof tiles and two calls to action
- Wide content sections below the hero, max width 1120px

### Build Commands
```bash
npm run dev      # Development server
npm run build    # Production build to dist/
npm test         # Run the test suite
npm run lint     # Run ESLint
npm run deploy   # BROKEN on Windows - use deploy.ps1 instead
```

### Known Issues
- `npm run deploy` (gh-pages npm package) fails on Windows with `ENAMETOOLONG`
- Use `.\deploy.ps1` instead for deployment from Windows
