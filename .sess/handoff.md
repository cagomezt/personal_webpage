# Project Handoff Rollup

Newest first. Full detail for any session lives in its per-session handoff
doc at the path noted under "Detail".

---

## 2026-12-18 — role title shortened (applied)

**Session**: mvs_abc101019cae4a14818ab7639eec0151 (continued)
**Status**: done
**Goal**: Apply the user's answer on the job title
**Outcome**: The user answered "Senior Data Engineer only". `experience[0].title` in `src/data/cv.json` is now `Senior Data Engineer`. The spec role table, spec decision 4 and the plan's `cv.json` block were synced to match. Two commits: `e8781ec2` (product) and `0cc2f07a` (docs). Lint 0, 23 tests, build 0, deployed to gh-pages `831a3b92`.
**Years**: `14+ years` was left as it is, in `personalInfo.summary` and in the three `index.html` description tokens. The downloadable PDF and DOCX already read `Senior Data Engineer`, so no artifact regeneration was needed.
**Next**: push `main` (2 commits ahead of `origin/main`); the user pushes manually.

---

## 2026-12-18 — recruiter landing page refresh (continuation)

**Session**: mvs_c4f2f0810ce84f61a9f64b5f776bac0e (worker, continued from mvs_abc101019cae4a14818ab7639eec0151)
**Status**: blocked on a user decision, no code changed
**Goal**: Get the user's answer on the two open wordings and apply it
**Outcome**: Confirmed the two wordings were never answered. This session has no way to ask the user, so the question is written out below for the parent to relay. Baseline re-verified green (lint 0, 23 tests, build 0), live site confirmed to match the tree.
**Next**: Ask the user the two questions below, then apply the answer (exact edit map below), build, commit, deploy.
**Detail**: this section

### The two questions to put to the user

1. **Job title.** The resume page shows `Senior Data Engineer / Head of Data Department`. Your own career repo says the official title is just `Senior Data Engineer` (`cv/CV_REVIEW_2026-12.md` decision 5, "Head of Data" only describes the role; `career/linkedin/LINKEDIN_PACK.md`, "Do not write Head of Data in the title"), the canonical 2026-12 CV says `Senior Data Engineer`, and the downloadable PDF already says `Senior Data Engineer`. Keep `Senior Data Engineer / Head of Data Department` on the page, or change it to `Senior Data Engineer`?
2. **Years.** The summary says `14+ years` but the visible timeline starts May 2016, so the page shows about 10 years 7 months. `14+ years` is your canonical CV wording and counts total software and data work, including years before the timeline. Keep `14+ years`, change it to `10+ years` to match the timeline, or add the earlier role(s) to the timeline so 14+ is visible?

### Edit map once the answer is known

| File | Line | String |
|---|---|---|
| `src/data/cv.json` | 11 | `personalInfo.summary`, the `14+ years` token |
| `src/data/cv.json` | 24 | `experience[0].title` |
| `index.html` | 9 | meta description, `14+ years` token |
| `index.html` | 20 | og:description, `14+ years` token |
| `index.html` | 30 | twitter:description, `14+ years` token |

The title lives only in `src/data/cv.json` and is rendered by `ResumePage.tsx` and `CareerStrip.tsx`, so one edit covers the page. No test asserts either string.

After the edit: `npm run build`, commit, then `.\deploy.ps1`. `deploy.ps1` does not push main.

### Notes for whoever commits

- `.sess/` is not in `.gitignore`, so `git add -A` would commit it. Stage the two files explicitly.
- If the years change, the downloadable PDF still says `14+ years` because it is generated from the career repo CV by `scripts/build-cv-artifacts.py`. Regenerate it there if the answer changes the years. If only the title changes, the PDF already matches.

---

## 2026-12-18 — recruiter landing page refresh

**Session**: mvs_abc101019cae4a14818ab7639eec0151
**Status**: done
**Goal**: Rebuild the personal webpage as a hero-first recruiter landing page with content sourced from the private career repo
**Outcome**: All 14 plan tasks landed (24 commits, one task one commit), build green (lint 0, 23 tests, build 0), deployed to gh-pages 218f6d79 and verified live. A whole-branch review found and fixed four defects; two later visual fixes equalized the Impact card heights and let the page text fill its column.
**Next**: Apply the user's answer on "14+ years" and "Head of Data Department": edit `src/data/cv.json` and the matching copy in `index.html`, then build, commit, and run `.\deploy.ps1`.
**Key files**: src/data/cv.json, src/data/impact.json, src/index.css, src/App.tsx, src/components/HashScroll.tsx, deploy.ps1, scripts/build-cv-artifacts.py, docs/superpowers/plans/2026-12-10-recruiter-landing-page-refresh.md
**Detail**: C:\Users\turbo\Documents\GitHub\personal_webpage\.sess\handoff-mvs_abc101019cae4a14818ab7639eec0151.md
