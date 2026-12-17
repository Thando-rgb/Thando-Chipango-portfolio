# Plan: Portfolio site maintenance

**Goal:** Bring the portfolio site's operational upkeep current: refresh stale sitemap dates, fix the broken `set-site-url.js` domain-change tool, and remove the duplicate project-data drift risk between `src/data.ts` and `scripts/generate-pages.js`. No new features; keeps the existing static MPA + Vercel setup.

## Baseline (current state, verified)
- `typecheck`, `lint`, and `build` all pass (8 pages emitted to `dist/`).
- Canonical domain `https://thando-portfolio-swart.vercel.app` is consistent across `index.html`, `public/robots.txt`, `public/sitemap.xml`, README, and JSON-LD.
- `public/sitemap.xml` is static/hand-maintained; every `<lastmod>` is `2026-12-02` (legal pages `2026-10-30`) — today is `2026-12-17`, so dates are stale.
- `scripts/generate-pages.js` hardcodes `SITE = 'https://thando-portfolio-swart.vercel.app'` (line 8) and re-declares a shadow copy of all 5 projects (id/title/description only) — diverges from `src/data.ts`, which is the React app's single source of truth.
- `scripts/set-site-url.js` only replaces a `REPLACE-ME.vercel.app` placeholder in `index.html`, `public/robots.txt`, `public/sitemap.xml`. None of those files contain the placeholder anymore (already hardcoded to swart), and the script never touches `scripts/generate-pages.js` (the other place the domain is hardcoded). So a real domain change is not a "one pass" update as README claims.
- `src/data.ts` contact.linkedin = `https://www.linkedin.com/in/thando-chipango` (correct). The LinkedIn Websites section showing `https://thando-portfolio-steel.vercel.app/index.html` is a stale search index external to this repo — cannot be fixed from code; documented as context only.

## Decisions (resolved)
1. **Sitemap** — Refresh `<lastmod>` to `2026-12-17` for the pages that changed since the redesign (home, work index, all 5 case studies, about, contact). Keep legal pages at `2026-10-30`. Keep sitemap hand-maintained (automating generation is out of scope).
2. **Duplicate project data** — Consolidate `scripts/generate-pages.js` to import project metadata (id, title, description) from `src/data.ts` instead of maintaining a parallel list. This removes drift risk when projects are added/edited.
3. **`set-site-url.js`** — Expand it to also update the `SITE` constant in `scripts/generate-pages.js`, and make it idempotent (replace the actual current URL, not just a placeholder) so a future domain change is genuinely one pass. Update README claim to match.
4. **LinkedIn steel URL** — Out of scope (external property). No code change; note it in Risks so the owner knows search engines may still surface the old domain until re-crawled.

## Ordered task list (implementation)
1. `public/sitemap.xml`: update `<lastmod>` to `2026-12-17` for `/`, `/work/`, all 5 `/work/<slug>/`, `/about/`, `/contact/`; leave legal pages at `2026-10-30`.
2. `scripts/generate-pages.js`: import `projects` from `../src/data.ts` and derive page entries (file, url, title, heading, description, crumbs) from it; delete the shadow `projects` array (lines 97-128). Keep page-specific metadata (work/index.html, about/index.html, contact/index.html) as-is.
3. `scripts/set-site-url.js`: accept the new URL; replace the current canonical URL (`https://thando-portfolio-swart.vercel.app`) in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `scripts/generate-pages.js` (the `SITE` const). Remove reliance on the absent `REPLACE-ME` placeholder; warn if a target file lacks the current URL.
4. README: correct the `set:url` section to state the files actually covered (add `scripts/generate-pages.js`).
5. Validation: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`; confirm `dist/` emits all 8 pages; probe all 9 routes return 200; spot-check sitemap dates and that `set-site-url.js -- https://example.vercel.app` rewrites all covered files (then revert via git since no commit).

## Validation gates
- `npm run typecheck` passes
- `npm run lint` passes
- `npm test` passes
- `npm run build` emits `dist/index.html`, `dist/work/index.html`, `dist/about/index.html`, `dist/contact/index.html`, and `dist/work/<slug>/index.html` for all 5 projects
- `public/sitemap.xml` `<lastmod>` values are `2026-12-17` for content pages, `2026-10-30` for legal pages
- `scripts/generate-pages.js` no longer contains a duplicate project list (derives from `src/data.ts`)
- Running `set-site-url.js` against a test URL rewrites `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `scripts/generate-pages.js` `SITE` const (revert afterward)

## Risks / notes
- `npm outdated` was not run (permission-restricted); dependency freshness should be checked separately as a follow-up.
- `set-site-url.js` edits must be reverted after validation (no commit) unless the user explicitly wants a domain change.
- LinkedIn's indexed `steel` domain is external and will self-correct only when LinkedIn/re-crawl updates; the repo itself is already consistent on `swart`.

## Open items (none blocking)
- Confirm owner wants `set-site-url.js` expanded to cover `scripts/generate-pages.js` (decision above assumes yes).
- Whether to add automated sitemap regeneration to the build (currently out of scope; kept hand-maintained).
