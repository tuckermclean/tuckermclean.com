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

## Tests

Run `CI=true npx vitest run tests/unit/profile-refresh.test.js` with the new test on the previous pages.
It should fail because Intel is still current, the project links are stale and the preview copy uses the old role.
Run the same command after the refresh.

## Changes

1. Cover the page copy, links and metadata in the node's unit test. *S06-AC-1, S06-AC-2, S06-AC-3.*
2. Update Welcome, Intro and Resume for the DH2i lab, Intel dates, skills, education and projects. Remove live and GitHub links from Resume. *S06-AC-1, S06-AC-2.*
3. Update the title and role in `hugo.toml` and use a shared description in `layouts/home.html`. *S06-AC-3.*

## Gate

- **S06-AC-1** — All three pages identify DH2i as the current employer. Resume shows a nonempty job title above DH2i and July 2026 as both the start of that role and the end of the Kelly OCG Intel contract. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.
- **S06-AC-2** — Intro describes watching the lab run and gather data after setup. All three pages describe Noodlebot. Welcome links to tuckermclean/themonolith. Resume lists projects without live or GitHub links. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.
- **S06-AC-3** — The site title and role identify the QA position and search, Open Graph and Twitter share the DH2i description. *Verify:* `CI=true npx vitest run tests/unit/profile-refresh.test.js`.

## Risks

Keep the source PDF and home address private. The copy authorization covers only this refresh. Check the
profile in its existing windows because longer text can affect scrolling and wrapping.
