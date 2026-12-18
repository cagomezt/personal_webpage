# Design: recruiter landing page refresh

**Date:** 2026-12-10
**Site repo:** `personal_webpage` (GitHub Pages, `gh-pages` branch, `https://cagomezt.github.io/personal_webpage/`)
**Content source:** `carlos-gomez-career` (private repo, local copy next to this one)

## 1. Goal

Turn the site into a recruiter landing page that delivers proof in the first 30 seconds, with every
number traceable to `carlos-gomez-career`.

Success means a hiring manager who lands from LinkedIn can answer, without scrolling past the fold:
what does he do, how big is it, what did he change, can I get the CV, and is he contactable.

### Non-goals

- Not a mirror of the career repo. No interview prep, story bank, tracker, offers, networking or
  job-search material goes on the site.
- No **Projects** section. `career/projects/P1..P5` are plans, not built code. The skills gap plan
  says a skill is claimed only after a public project works from a clean clone, so there is nothing
  honest to show yet.
- No **Certifications** section. SnowPro and AWS exams are planned, not passed.
- No Airflow or dbt on the site. Both are open gaps (`career/SKILLS_GAP_PLAN.md`), and the canonical
  CV lists Airflow as "personal projects, not production".
- No personal contact details. No email, no phone, no street address, ever.

## 2. Decisions taken

| Decision | Choice | Why |
|---|---|---|
| Purpose | Recruiter landing page, proof in 30 seconds | Traffic comes from LinkedIn and job posts |
| Money on the page | Verified dollars only | `$1M+` and `$400K+/yr` exist in no current CV |
| Visual direction | Hero-first: top nav, full-width hero | Reads as a landing page, not a document |
| Download CV | Static DOCX + PDF in `public/`, drop jsPDF | ATS-safe artifact, lighter bundle |
| Headline | "Senior data engineer who owns the platform" | Plain, no hype |

## 3. Source of truth

The career repo is the only source. Nothing on the site may contradict it.

| Site content | Source file |
|---|---|
| Roles, dates, titles, bullets | `cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md` |
| Numbers, percentages, confidence marks | `kixeye/KIXEYE_ACHIEVEMENTS_XYZ.md` |
| Skill lines | `cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md` (Technical Skills) |
| Timeline gap explanation | `kixeye/KIXEYE_ACHIEVEMENTS_XYZ.md` section 2 |
| Downloadable DOCX / PDF | `cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md` via `tools/export_cv.py`, sanitized per section 11 |

Content is copied by hand into `src/data/*.json`. The site never reads the career repo at build
time, and the career repo is never published.

### Confidence marks

`KIXEYE_ACHIEVEMENTS_XYZ.md` marks each fact ✅ (verified in a repo), 🟡 (from the CV or a handoff
note, defensible but not repo-proven) or ⚠️ (check before publishing).

- ✅ facts are published freely.
- 🟡 facts are published only where the canonical CV already claims them (for example the 96%
  analytics-performance bullet, the CGI `$70K/year`, the "authored most of the original Battle
  Pirates ETL pipelines" line).
- ⚠️ facts are published with the wording the file requires. The Snowflake saving is credited to
  "sunsetting, storage cleanup and warehouse tuning", never to tuning alone, because the October
  2025 drop is tied to the game sunsets in the FY report.

## 4. Information architecture

```
/              Home     hero, proof tiles, three pillars, career strip
/resume        Resume   full CV + download buttons
/impact        Impact   six theme cards + AI-assisted engineering band
/contact       Contact  links, location, availability
```

`/cv` and `/achievements` are kept as redirect routes to `/resume` and `/impact`, so any old
bookmark or shared link still lands on the right page.

Navigation is a sticky top bar, not a sidebar. Skills, education and languages move to the footer
and the Resume page.

`/contact` is linked from the nav. It is currently routed but unreachable, which is a bug.

## 5. Components and pages

New tree, matching the structure the README already claims:

```
src/
  main.tsx                     entry: bootstrap CSS, global CSS, App
  App.tsx                      BrowserRouter basename="/personal_webpage", routes only
  components/
    SiteHeader.tsx             sticky top nav: brand, Resume / Impact / Contact, Download CV
    Hero.tsx                   location chip, name, headline, role, summary, CTAs, proof tiles
    ProofStat.tsx              one proof tile
    PillarGrid.tsx             three "what I build" cards
    CareerStrip.tsx            horizontal six-role timeline
    ThemeCard.tsx              one impact theme card
    SiteFooter.tsx             skills, education, languages, links, copyright
    DownloadButtons.tsx        PDF / DOCX / plain-text actions
  pages/
    HomePage.tsx
    ResumePage.tsx
    ImpactPage.tsx
    ContactPage.tsx
  data/
    cv.json                    canonical CV, six roles
    impact.json                impact content by theme
  lib/
    assets.ts                  base-aware URLs for the photo, the PDF and the DOCX
  utils/
    cvMarkdown.ts              plain-text CV for ATS copy-paste, no library
public/
  profile.jpg
  favicon.svg                  new, replaces the dead /vite.svg
  404.html                     SPA fallback
  Carlos_Gomez_Data_Engineer_CV.pdf
  Carlos_Gomez_Data_Engineer_CV.docx
scripts/
  build-cv-artifacts.py        regenerate the DOCX and PDF from the career repo
```

`src/utils/cvGenerator.ts` is deleted. `src/utils/cvMarkdown.ts` replaces it and keeps only
`generateMarkdownCV()`, which needs no dependency. `jspdf` is removed from `package.json`.

## 6. Data model

### `src/data/cv.json`

```jsonc
{
  "personalInfo": {
    "name": "Carlos Gomez, MSc",
    "title": "Senior Data Engineer | Analytics Engineer | Data Platform Lead",
    "location": "Victoria, BC, Canada",
    "workAuthorization": "Authorized to work in Canada",
    "contact": { "linkedin": "...", "github": "..." },   // only these two
    "summary": "..."
  },
  "skills": {
    "languages": [], "dataWarehousing": [], "machineLearning": [],
    "cloudDevops": [], "orchestration": [], "bi": [], "practices": []
  },
  "experience": [
    { "title", "company", "period", "location", "summary", "achievements": [], "tech": [] }
  ],
  "education": [ { "degree", "institution", "year" } ],
  "languages": [ "Spanish (Native)", "English (Fluent)" ]
}
```

### `src/data/impact.json`

```jsonc
{
  "themes": [
    { "id": "cost", "theme": "Cost & FinOps", "summary": "...",
      "items": [ { "headline": "...", "detail": "...", "source": "KIXEYE_ACHIEVEMENTS_XYZ.md D1" } ] }
  ],
  "band": { "title": "...", "summary": "...", "items": [ { "headline": "...", "detail": "...", "source": "..." } ] }
}
```

Each item keeps `source` so any number can be traced back without re-reading the career repo. Each
theme keeps an `id`, which becomes the anchor the home page pillars link to.

## 7. Content specification

### 7.1 Hero

- Chip: `Victoria, BC, Canada · Authorized to work in Canada`
- Name (H1): `Carlos Gomez, MSc`
- Headline: `Senior data engineer who owns the platform`
- Role: `Senior Data Engineer | Analytics Engineer | Data Platform Lead`
- Summary: 14+ years building production data platforms on Snowflake, Python and SQL. Sole owner of
  a game-analytics platform serving three live titles: 570+ SQL queries and views, 224 Python
  modules, 4,138 automated tests. Cut Snowflake spend by more than half and failure detection from
  days to minutes.
- CTAs: `Download CV` (primary), `View impact` (secondary), LinkedIn and GitHub icon links.
- Proof tiles: `55%` Snowflake compute cut · `$84K/yr` run-rate reduction · `4,138` automated tests
  · `20x` faster nightlies.

### 7.2 Pillars

Cost and FinOps · Reliability and Data Quality · Architecture and Reporting. Each links to the
matching theme card on `/impact`.

### 7.3 Career strip

Six roles, left to right, each with title, company and period:

| Role | Company | Period |
|---|---|---|
| Senior Data Engineer | Kixeye (Stillfront Group) | Aug 2025 – Present |
| Data Engineer | Kixeye | Aug 2023 – Aug 2025 |
| Senior Analytics Manager | PopReach Corp. | Jun 2022 – Aug 2023 |
| Product Manager (Analytics & Live Ops) | Kixeye | Sep 2019 – Jun 2022 |
| Associate Product Analyst | Kixeye | May 2018 – Sep 2019 |
| Software Consultant | CGI | May 2016 – May 2018 |

The Aug 2023 – Aug 2025 Kixeye role is the fix for the two-year hole. The achievements file
confirms the timeline: "back at Kixeye from Aug 2023 as Data Engineer until Aug 2025. The 'gap' was a
CV error, not a break."

### 7.4 Resume page

Summary, core skills, all six roles with bullets and tech lines, education. Download buttons at
the top of the page.

### 7.5 Impact page

Seven items below. Items 1 to 6 are theme cards. Item 7 is a full-width band, not a card.

1. **Cost and FinOps** — 55% compute cut (236.9 to 106.3 credits/day) and 57% storage cut
   (82.7 to 35.4 TB), about $84K/yr annualized run-rate; 17 of 18 idle warehouses fixed, about
   $17K/yr realized; 31% of spend quantified as unattributed (22,327 credits, 73M queries, about
   $33K/yr); Accounting chargeback automated, reconciling per game to the invoice within $1;
   3,193 dormant tables identified (3.36 TB).
2. **Reliability and Observability** — time-to-detect from days to minutes across about 200 jobs;
   two silently stalled email-preference tables caught with per-table watermarks; Pacific-time cron
   scheduling with catch-up; dashboard-freshness page grading 76 Tableau workbooks.
3. **Security and Governance** — all hardcoded credentials removed with a regression test that
   fails the build; SQL-injection paths closed across 13 helpers and 4 call sites; Snowflake
   key-pair authentication (Mar 2025); read-only warehouse gateway for AI agents with an audit log.
4. **Testing and Quality** — suite built from none to 4,138 tests across 177 files, all external
   services mocked; conventions turned into pytest checks; automated review gate for AI-written code.
5. **Architecture and Scale** — War Commander bronze/silver/gold medallion; nightlies from 47 min
   to 2 min, 27 min to 16 s, 17 min to 19 s, about 15 min a night saved; sessions table replacing
   a view over about 2.7B events, plus a date bug that had misdated about 21% of player-days;
   602.9M-row player-day history since 2011; cross-game layer so two titles can be compared.
6. **Delivery, Forecasting and Reporting** — Trivia Star delivered from scratch, 37 jobs, and a
   23.7x revenue overstatement corrected with daily currency conversion for 171 currencies; daily
   revenue forecast with day-level error from 58% to 37% and week-level from 43% to 19.8% on an
   untouched 183-day test; data-quality gate; 76-workbook Tableau catalog, cross-game KPI views and
   a self-updating executive sheet.
7. **AI-assisted engineering band** — 6-phase pipeline, 59 task cards, automated review gate,
   read-only warehouse gateway with an audit log; about 1,296 of 1,689 commits in the platform repo
   are his.

### 7.6 Contact page

LinkedIn and GitHub buttons, location and work authorization, and a short note on what the site is
and where the numbers come from.

### 7.7 Footer

Skills summary, education, languages (Spanish native, English fluent), links, copyright.

## 8. Corrections applied

| On the site today | Replaced with | Reason |
|---|---|---|
| PopReach Aug 2023 then Kixeye Aug 2025 | Kixeye Data Engineer Aug 2023 – Aug 2025 | Timeline gap was a CV error, not a break |
| 377 tests | 4,138 tests across 177 files | Verified count as of 2026-12-09 |
| ~50% compute cut, $77K/yr | 55%, 236.9 to 106.3 credits/day, about $84K/yr combined | Verified numbers; the old figure predates the final measurement |
| 82.6 to 35.3 TB | 82.7 to 35.4 TB | Verified numbers |
| $1M+ revenue, $400K+/yr savings | $84K/yr run-rate, $17K/yr waste, $33K/yr unattributed, $70K/yr CGI | Neither figure appears in the current CV |
| "Closed a 31% cost-attribution blind spot" | "Quantified 31% of spend with no attribution" | The achievements file says explicitly: not closed, do not say closed |
| "Reconciling to the invoice to the cent" | "Reconciling to the invoice within $1" | Correction note in the achievements file |
| Airflow and dbt in the Kixeye tech line and skills | Removed; orchestration reads as a custom DAG job engine in production | Airflow is personal-projects-only, dbt is an open gap |
| $1M+ campaign figure as a hero stat | Removed | Survives only in 2018-era CV text, dropped from the current CV and LinkedIn pack |
| PopReach "boosted marketing productivity 40%" | "Raised marketing team productivity" | The current CV dropped the percentage |
| 96% and 30% bullets under two Kixeye roles | Kept under Product Manager only | The achievements file warns about the duplication |
| MongoDB, Redis, BigQuery, GitHub Actions, Kubernetes, Terraform, C#, TypeScript in skills | Removed | Not in the canonical CV; the review flagged "tools never used" |

Also added: `Victoria, BC, Canada` and `Authorized to work in Canada`. Both are in the canonical CV
and the job search is remote-Canada or Victoria only.

## 9. Visual specification

- **Accent:** `#26c9ff`, kept from the current site. It is his existing visual identity.
- **Surfaces:** hero and footer use a deep navy gradient (`#0b1220` to `#1e2a5a`, with a cyan
  edge); content sits on `#ffffff` to a light grey (`#dcdcdc`).
- **Type:** system stack, no webfont download. Scale: hero headline `clamp(2.2rem, 5vw, 3.6rem)`,
  section headings `1.75rem`, body `1rem`, proof-tile numbers `2.4rem`.
- **Spacing:** section padding `4.5rem` desktop, `2.5rem` mobile. Card padding `1.5rem`.
- **Borders:** `1px solid #e2e8f0`. Shadows minimal and only on hover.
- **Text shadow:** removed. The current site applies `text-shadow` to every heading and to
  `.text-primary`, which makes body copy look blurry.
- **Hero:** chip, name, headline, role, summary, CTAs, four proof tiles. Full width, `min-height`
  around 78vh on desktop.
- **Responsive:** proof tiles 4 across at 1024px, 2 by 2 at 768px, single column below 480px.
  Career strip becomes a vertical list on mobile. Nav collapses to a toggle under 768px.
- **Accessibility:** one H1 per page, focus-visible outlines, contrast at least 4.5:1 for body text,
  icon links carry `aria-label`.

## 10. Technical changes

1. **Delete** `src/utils/cvGenerator.ts`; add `src/utils/cvMarkdown.ts`.
2. **Remove** `jspdf` from `package.json`. The html2canvas, purify and jsPDF chunks leave the
   bundle.
3. **`public/404.html`** — GitHub Pages serves `404.html` for unknown paths. It redirects to
   `/personal_webpage/` so a refresh on `/resume` or `/impact` reaches the app instead of the
   GitHub 404 page. This is a verified current bug: `/personal_webpage/cv` returns GitHub's 404.
4. **`index.html`** — add `meta description`, Open Graph and Twitter card tags
   (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:locale`), `theme-color`, a
   real favicon link and a `<link rel="canonical">`. Without Open Graph a LinkedIn paste shows no
   preview card.
5. **`eslint.config.js`** — flat config for ESLint 9 and 10 with `typescript-eslint`,
   `react-hooks` and `react-refresh`. `npm run lint` currently fails because no config file exists.
6. **Sync dependencies** — `npm install`, so `node_modules` matches `package.json` (React 19.2,
   Vite 8, ESLint 10). Today the installed tree is React 18.3.1, Vite 6.4.3 and ESLint 9.39.5.
7. **`deploy.ps1`** — stage the new root-level artifacts. It currently adds only
   `index.html assets profile.jpg .nojekyll`, which would leave `404.html`, the favicon and the
   CV files out of the published branch. The cleanup step must clear the same set.
8. **`README.md`** — remove the GitHub Actions section (no `.github` directory exists), correct the
   project structure, document the CV regeneration command.
9. **`AGENTS.md`** — React 19, the new file layout, the deploy staging list, and the
   `404.html` requirement.

## 11. CV artifacts

### Sanitization

The canonical CV header carries the city, an email address and a phone number, followed by the
LinkedIn and GitHub links.

AGENTS.md forbids personal contact info in this repo, and the published `gh-pages` branch is git
history too, so a committed PDF containing an email and a phone number would be permanent and
public. **The downloadable CV is therefore sanitized**: it keeps the name, title, location, work
authorization, LinkedIn and GitHub, and drops the email and phone. Contact happens through LinkedIn,
exactly as the rest of the site does.

This spec deliberately does not reproduce those two values.

If he wants a downloadable CV with an email and phone, that is a deliberate change to the AGENTS.md
privacy rule, not an implementation detail. It is listed in section 14.

### Pipeline

`scripts/build-cv-artifacts.py` in this repo runs the whole chain:

1. Copy the canonical CV Markdown from the career repo and strip the email and phone from the
   contact line.
2. `export_cv.py docx` from the career repo turns it into an ATS-safe DOCX (standard library only).
3. LibreOffice `soffice --headless --convert-to pdf` turns the DOCX into a PDF.
4. `export_cv.py verify` reads the PDF back with `pdftotext` and confirms the words survive.
5. The DOCX and PDF are copied into `public/`.

Usage: `python scripts/build-cv-artifacts.py --repo <career-repo-path> --source cv/Carlos_Gomez_Data_Engineer_CV_2026-12.md`

No path is hardcoded, so the script carries no personal information. LibreOffice and `pdftotext` are
both installed on this machine, so the chain runs headlessly. The verification step must print
`SAME WORDS IN THE SAME ORDER`; the script fails loudly if it does not.

The generated DOCX and PDF are committed. When the canonical CV changes, regenerate and commit
them again. The command is documented in the README.


## 12. Commits and deploy

Three logical commits on `main`, in order:

1. `Rewrite site content from the canonical career CV` — `cv.json`, `impact.json`, generated CV
   artifacts, `public/404.html`, `public/favicon.svg`.
2. `Rebuild the site as a hero-first landing page` — components, pages, styles, `index.html` meta
   tags, jsPDF removal, `eslint.config.js`.
3. `Fix the deploy pipeline and the docs` — `deploy.ps1` staging and cleanup, `README.md`,
   `AGENTS.md`.

Each commit builds and lints on its own. `main` is not pushed; the user pushes manually, per
AGENTS.md. `.\deploy.ps1` is run at the end to publish to `gh-pages`.

## 13. Acceptance criteria

- `npm run lint` exits 0.
- `npm run build` exits 0, and `tsc --noEmit` is clean.
- No email address and no phone number anywhere in the site, checked with patterns rather than
  literals so this spec never carries the values either:
  `grep -rniE "[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}" src/ public/ scripts/` returns nothing, and
  `grep -rniE "\([0-9]{3}\)[ .-]?[0-9]{3}[ .-]?[0-9]{4}" src/ public/ scripts/` returns nothing.
  Both are checked against the generated DOCX and PDF too.
- `grep -rn "Airflow\|dbt\|377\|\$1M\|\$400K\|to the cent\|Closed a 31%" src/` returns nothing.
- Every number in `cv.json` and `impact.json` traces to a row in section 7 or to a file in
  section 3.
- All four routes are reachable from the top nav.
- After deploy, `https://cagomezt.github.io/personal_webpage/resume` returns the app, not the
  GitHub 404 page.
- After deploy, the built `index.html` contains `og:title` and `og:image`.
- The PDF and DOCX are downloadable from the deployed site, and `export_cv.py verify` reports
  `SAME WORDS IN THE SAME ORDER`.
- The browser console is clean on all four routes.

## 14. Assumptions to confirm at spec review

1. **"Victoria, BC, Canada" appears on the page.** AGENTS.md says never expose a personal address.
   This is read as a street-level address, since the canonical CV carries the city and the job
   search is restricted to remote Canada or Victoria. If city-level is also out of scope, the
   chip becomes `Remote, Canada · Authorized to work in Canada`.
2. **`Aug 2023` is the contract start month.** The achievements file derives it from the PopReach
   end date because the first commit is 2023-11-03, and says to change the month if the contract
   date differs.
3. **The 96% analytics-performance and 30% dashboard-time bullets sit under Product Manager only.**
   The Associate Product Analyst role keeps the 20% revenue bullet.
4. **The role title is "Senior Data Engineer" alone** for the current Kixeye role. The
   canonical 2026-12 CV says exactly that, the CV review notes say "Head of Data" only describes the
   role rather than the title, the LinkedIn pack says not to write "Head of Data" in the title,
   and the downloadable PDF already reads "Senior Data Engineer".
5. **The downloadable CV carries no email or phone.** AGENTS.md allows only the LinkedIn and
   GitHub links, and the published branch is git history, so anything committed there is public and
   permanent. A recruiter can still reach him through LinkedIn. If he wants the email and phone in
   the downloadable file, say so and the rule gets changed deliberately, not by accident.

## 15. Future work, deliberately not in this plan

- Projects section, once P1 is public and runs from a clean clone.
- Certifications section, once SnowPro or the AWS exam is passed.
- Airflow and dbt on the skills list, once they are used in production or shipped publicly.
- Repository history cleanup: `.git` is 45 MB because `node_modules` was committed early and
  untracked later. Unrelated to this work, and a rewrite, so untouched.
