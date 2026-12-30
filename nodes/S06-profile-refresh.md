# S06 — profile-refresh

| Track | Deps | Unlocks | Size |
|---|---|---|---|
| now | T01, S02, S04 | none | S |

**Owns:** `tests/unit/profile-refresh.test.js`, `content/intro.md`, `content/resume.md`, `content/welcome.md`,
`hugo.toml`, `layouts/home.html`

## Purpose

Bring the public profile and link previews up to date with the owner's LinkedIn export and corrections in PR #45.
S06 takes ownership of the three profile pages from S04 and the Hugo settings and home template from S02.
The pages still use S04's layouts and S02's desktop shell. T01 provides the test runner.
The owner wants readers to see the progression from Intel contract validation to direct employment and
release work before the shorter 2025 assignments.

## Tests

Run `CI=true npx vitest run tests/unit/profile-refresh.test.js` with the new test on the previous pages.
It should fail because Intel is still current, the project links are stale and the preview copy uses the old role.
Run the same command after the refresh.
For the experience reorganization, the red target fails on the previous single experience section.
Check the rendered résumé at desktop and mobile widths for the placement of the Intel highlights.
Print the résumé window from Chromium at 90% on US Letter with half-inch margins. On page one, verify
that the summary gives Intel employment as 2 years and 4 months (June 2022 through September 2024)
and that the two employee roles and two contract roles fit with their dates.

## Changes

1. Cover the page copy, links and metadata in the node's unit test. *S06-AC-1, S06-AC-2, S06-AC-3.*
2. Update Welcome, Intro and Resume for the DH2i lab, Intel dates, skills, education and projects. Remove live and GitHub links from Resume. *S06-AC-1, S06-AC-2.*
3. Update the title and role in `hugo.toml` and use a shared description in `layouts/home.html`. *S06-AC-3.*
4. Group the Intel work under one employer, lead with the validation and Cisco release results, and condense the other assignments into Additional Experience. *S06-AC-4.*

## Gate

- **S06-AC-1** — All three pages identify DH2i as the current employer. Resume shows a nonempty job title above DH2i and July 2026 as both the start of that role and the end of the Kelly OCG Intel contract. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.
- **S06-AC-2** — Intro describes watching the lab run and gather data after setup. All three pages describe Noodlebot. Welcome links to tuckermclean/themonolith. Resume lists projects without live or GitHub links. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.
- **S06-AC-3** — The site title and role identify the QA position and search, Open Graph and Twitter share the DH2i description. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.
- **S06-AC-4** — Engineering Experience lists DH2i, Intel and Bertram in order. The first printed page shows the Intel employee tenure and four individually dated roles, with both Kelly OCG contracts labeled. Additional Experience follows with the two 2025 assignments and earlier support work. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js` and the print check above.

## Risks

Keep the source PDF and home address private. The copy authorization covers only this refresh. Check the
profile in its existing windows because longer text can affect scrolling and wrapping.
