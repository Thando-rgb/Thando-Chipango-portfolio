# Thando Chipango Portfolio

A responsive portfolio built with React, TypeScript, Vite, Tailwind CSS v4, Framer Motion, and Lucide icons.

## Content

The site is a **multi-page** static React app. Each page is its own HTML entry with a unique title, meta description, and canonical URL, so every project and section is independently indexable and shareable.

- `src/data.ts` contains projects (with `challenge`, `approach`, `outcome`, `role`, `decisions`, `features`), experience, education, skills, and verified contact links. It is the single source of truth for every page.
- `src/App.tsx` is a tiny router that picks a page component from `window.location.pathname`.
- `src/pages/` holds the pages: `Home`, `WorkIndex`, `WorkCaseStudy`, `AboutPage`, `ContactPage`.
- `src/components/layout` (header, footer, `PageShell`), `src/components/sections` (hero, project grid, about, journey, currently), `src/components/ContactForm`, and `src/components/shared` (reveal animation, section labels, error boundary) are reused across pages. Shared logic lives in `src/hooks` (`useCopy`, `useSeo`).
- `src/components/ProjectPreview.tsx` contains the project artwork and screenshot fallbacks.
- `src/index.css` defines the ivory-and-forest visual system, page-specific layouts, and responsive rules.
- `src/fonts.css` self-hosts Manrope and DM Mono through `@fontsource` packages, so the site makes no third-party font requests.
- `scripts/generate-pages.js` writes the per-page HTML entry files (`work/index.html`, `about/index.html`, `contact/index.html`, and `work/<slug>/index.html`) from the project data, keeping titles and canonical URLs in sync. It runs automatically before `dev` and `build`.
- `public/images/malawi-landscape.png` is the locally hosted hero landscape (with responsive `.webp` sources). `public/resume.pdf` serves the CV download and `public/robots.txt` allows crawling.
- `scripts/optimize-images.js` regenerates the optimized `.webp` assets with sharp from sources in `scripts/source/`.

### Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, featured work, about teaser, contact CTA |
| `/work/` | Projects index with category filters |
| `/work/<slug>/` | Full case study (problem, role, approach, decisions, result, related work) |
| `/about/` | Bio, skills, experience & education journey, currently exploring |
| `/contact/` | Contact details, enquiry form, and what to include |

## Contact

The contact form validates the visitor's input and opens a prefilled draft in their email application. It does not send email automatically, submit data to a server, or store personal information. A copy-draft action is available as a fallback.

The original CV and website screenshots are linked to the portfolio owner's public GitHub repository, so they do not depend on the previous Vercel deployment. GitHub, LinkedIn, and email links were recovered from the original public portfolio and CV.

## Project Visuals

The network security and poultry-management previews are interface illustrations using sample data. They are identified as illustrations inside their case studies. NexaCode and the original portfolio use the owner's existing screenshots, with local CSS-rendered fallbacks if those images cannot load.

## Accessibility

The site includes native modal dialogs, keyboard-operable tabs, focus restoration, live copy feedback, labelled form inputs, visible focus states, and reduced-motion support.

## Development

Install dependencies with `npm install`, start Vite with `npm run dev`, and create a production bundle with `npm run build`. Check types with `npm run typecheck`, lint the source with `npm run lint`, and run the test suite with `npm run test`. CI (`.github/workflows/ci.yml`) runs all four gates on push and pull request.

Regenerate image assets with `npm run generate:assets` (social preview card, favicons) and `npm run optimize-images` (project screenshots).

## Deploy

The site is live at https://thando-portfolio-swart.vercel.app. That URL is set as the canonical URL, Open Graph tags, JSON-LD, `robots.txt`, `sitemap.xml`, and the `SITE` constant in `scripts/generate-pages.js`. If the domain ever changes, update it in one pass and redeploy:

```sh
npm run set:url -- https://your-app.vercel.app
```

`vercel.json` adds security headers (CSP, nosniff, frame denial), immutable caching for hashed assets, and one-hour caching for the CV.

Vercel builds the project as Vite (`npm run build` → `dist`). The GitHub integration is connected to this repository; set the project's production branch to `main` so pushes deploy automatically.