# Kyle Foster Portfolio Application

Production-focused React portfolio application built around section-driven content, reusable rendering primitives, accessibility-aware UI behavior, and repeatable engineering processes.

## Live Site

- Live Version: [https://kyle-foster.com](https://kyle-foster.com)
- Docs route: [https://kyle-foster.com/docs](https://kyle-foster.com/docs)
- Health route: [https://kyle-foster.com/health](https://kyle-foster.com/health)

## Current Implementation (December 2026)

- The portfolio uses STE-USK-React 2.5.1, Motion Style CSS 1.1.0, UI Style Kit CSS 2.9.1, Layout Style CSS 3.2.3, Interactive Surface CSS 1.7.3, and UI Style Kit Icons 2.0.1.
- The labeled Theme and light/dark controls are available directly in the header. The default is Midnight Gold in dark mode with Technical Blueprint visual and layout presets. The appearance dialog provides 25 palettes, 20 visual presets, 20 layout personalities, three densities, three surface levels, and a reset to default. Known unversioned former defaults migrate once and customized choices are retained.
- The icon asset build prepares the installed themed and monochrome collection under `public/vendor/ui-style-kit-icons/`. Control icons follow their preset's artwork family and inherit the semantic action foreground. Icon-only controls use artwork at least 24px wide and tall, with 28px icons on the large navigation triggers. Standalone illustrations retain their themed artwork. The theme-aware favicon manifest covers every published palette in light, dark, and contrast modes.
- The STE case study covers platform tooling, Core, Payments, Workforce, Setup, SYS, DCS, equipment rental, and the shared interface system.
- The HTML resume is maintained in `src/assets/data/content/resumeData.js`. Its download uses the original supplied `public/resume/Kyle-Foster-Resume-2026-12.pdf`.
- The three portrait PNG originals live in `src/assets/images/home/`. Their WebP copies preserve the supplied colors and dimensions for web delivery. When the seated portrait changes, refresh `public/profile-portrait.webp` and the portrait inset in `public/social-share-card.png` from the same original.
- The production build emits route-specific, readable HTML case-study sections using shared professional copy, links to published work and the resume, canonical metadata, structured profile data, and the indexable sitemap.

## Project Goals

- Demonstrate production-grade React architecture and composition patterns.
- Keep page behavior declarative, reusable, and data-driven.
- Enforce interaction and accessibility consistency through shared primitives.
- Maintain predictable quality via linting, unit/E2E testing, diagram checks, and generated documentation.

## Architecture Overview

The app is organized around declarative page content modules and shared renderers/navigation systems.

- Page content data lives under `src/assets/data/content/**`.
- Reusable rendering and layout primitives live under `src/components/**`.
- Route composition is centralized in `src/App.jsx`.
- The shared STE packages own responsive structure, semantic paint, interaction feedback, icons, and motion. `stesystem.config.js` controls appearance and `src/styles/tokens.css` provides aliases for portfolio-specific content.
- Generated technical docs are built into `docs/**`.
- Route metadata and static HTML shells are generated from `src/assets/data/seoRouteRegistry.js`.

Reference docs:

- Candidate release evidence: [Changelog](CHANGELOG.md), [December 2026 portfolio quality review](design-qa.md)
- Core systems: [Components](docs/components.md), [Navigation](docs/navigation.md), [Types](docs/types.md)
- Tooling: [Scripts](docs/scripts.md), [Playwright](docs/playwright.md), [Tests](docs/tests.md)
- API and audits: [Granular API Reference](docs/reference/README.md), [JSDoc Audit](docs/jsdoc-audit.md)
- Developer guides: [Diagram Guidelines](dev-guides/Diagram-Guidelines.md), [RichText Author Guidelines](dev-guides/RichText-Author-Guidelines.md), [Scripts Tooling Overview](dev-guides/Scripts-Tooling-Overview.md), [Testing Guidelines](dev-guides/Testing-Guidelines.md)

## Routes

- `/` - Home
- `/codestream` - CodeStream case study
- `/sanderson-technology-enterprises` - Sanderson Technology Enterprises case study
- `/interface-system` - Published STE interface libraries
- `/videos/digital-creator-system` - Digital Creator System watch page
- `/videos/salvage-yard-system` - Salvage Yard System watch page
- `/side-projects` - Side projects overview
- `/hackathon` - Hackathon projects overview
- `/smu` - Southern Methodist University case study
- `/contact` - Contact information, message form, resume, and meeting requests
- `/docs` - Generated technical documentation
- `/privacy` - Visitor privacy details
- `/health` - Runtime diagnostics panel (UI route)
- `/**` - Not Found

### Google and video indexing

`src/assets/data/seoRouteRegistry.js` is the source for indexable routes, canonical metadata,
static HTML, and `sitemap.xml`. The build also generates `robots.txt` with that sitemap's
canonical origin. Diagnostic and missing pages remain `noindex` and stay out of the sitemap.

`src/assets/data/productVideos.js` supplies both watch pages, the STE supporting embeds,
`VideoObject` data, and the sitemap video extension. Public MP4 and poster URLs under
`public/media/` remain stable across builds. The original videos first appeared in public
commit `b2497fc32dbf1f094015277ca7623a4b300d6fc3` on August 3, 2026; the watch pages were added
on December 23. Video durations are measured from those files, and posters are frames from
the same videos. Update all of these facts together when replacing a video.

Run `npm run build`, `npm run seo:check`, and `npm run seo:test` to check every generated page,
the sitemap, crawler access, and shipped video assets. For rendered and JavaScript-disabled
video checks, run:

```sh
PLAYWRIGHT_PRODUCTION_PREVIEW=true npx playwright test playwright/video-indexing.spec.ts
```

After deployment, confirm the submitted sitemap succeeds in Google Search Console and use
URL Inspection to request indexing of the new watch pages and important case studies.
Passing local and hosted checks establishes technical eligibility; Google controls crawling
and indexing. This work does not use the Google Indexing API, which is not intended for
ordinary portfolio pages or prerecorded videos.

## Environment Configuration

The app runs without custom `.env` values, but these variables are supported:

- `VITE_SITE_URL`: Canonical origin used for metadata/canonical URLs.
- `VITE_CONTACT_API_URL`: Contact service base URL or full `/api/contact` endpoint.
- `VITE_WEB_VITALS_ENDPOINT`: Production endpoint for metrics ingestion.
- `VITE_LOG_WEB_VITALS`: Set to `"true"` to log web vitals in development.

### Contact service contract

The contact form and first-party meeting request share the following HTTP request.

```http
POST /api/contact
Content-Type: application/json
```

`VITE_CONTACT_API_URL` accepts the service base URL or the complete endpoint URL. The JSON request body contains three string fields.

- `name` is the sender's name.
- `email` is the sender's email address.
- `message` contains the formatted contact or meeting-request details.

The client accepts successful HTTP 2xx responses and uses an optional JSON `message` field as confirmation. It supplies fallback success text if that field is absent. Non-2xx responses are treated as failures, with the optional JSON `message` available to the request handler. Requests are aborted after 60 seconds, and the form displays recoverable error or timeout feedback. Meeting requests remain pending confirmation.

## Quick Start

Prerequisites:

- Node.js `>=22.22.0 <23`
- npm `>=10 <12`

Install and run:

```sh
npm install
npm run dev
```

Build and preview:

```sh
npm run build
npm run preview
```

## Quality Workflow

Primary checks:

```sh
npm run docs:build
npm run lint:all
npm run quality:route-tests
npm run docs:jsdoc:enforce
npm run docs:reference:test
npm run test-functions
npm run build
npm run quality:bundle-budgets
npm run seo:check
npm run test-ui:dev-smoke
npm run test-ui:a11y
npm run test-ui:route-budgets
```

Focused theme and contrast checks:

```sh
npx playwright test playwright/color-contrast.spec.ts playwright/ui-style-visual-distinction.spec.ts playwright/theme-palette.stability.spec.ts
```

`npm run test-ui` verifies tracked visual baselines under `playwright/snapshots`. Review updated screenshots when intentionally changing UI. Route payload tests run against the production build; run `npm run build` first.

`npm run docs:diff` regenerates the references and checks for modified or new documentation files relative to the committed tree. Run it on a committed candidate to validate the generated-documentation workflow.

CI-equivalent gate:

```sh
npm run ci:gate
```

## Script Reference

Development:

```sh
npm run dev
npm run start
npm run build
npm run preview
```

Linting and tests:

```sh
npm run lint
npm run lint:all
npm run test
npm run test-functions
npm run test-ui
npm run test-ui:dev-smoke
npm run test-ui:a11y
npm run test-ui:route-budgets
npm run quality:route-tests
npm run quality:bundle-budgets
npm run seo:test
npm run links:test
```

Optional live verification (not a blocking CI requirement):

```sh
npm run links:check
```

Diagrams:

```sh
npm run diagrams:check
npm run diagrams:assets
npm run diagrams:test
```

Each registered diagram supplies a detailed desktop source and a simplified mobile source. The renderer uses the classic Dagre layout. To generate transparent desktop and mobile PNGs using the installed Mermaid bundle, run `node scripts/diagrams/render-diagram-pngs.js`. The default output directory is `docs/diagrams`. Set `DIAGRAM_PNG_OUTPUT_DIR` for a temporary verification location.

Documentation:

```sh
npm run docs:build
npm run docs:verify
npm run docs:reference
npm run docs:jsdoc:audit
npm run docs:jsdoc:enforce
```

## Technology Stack

- [React 19](https://react.dev)
- [Vite 8](https://vitejs.dev)
- [STE-USK-React](https://www.npmjs.com/package/@sanderson-technology-enterprises/ste-usk-react)
- [Motion Style CSS](https://www.npmjs.com/package/@sanderson-technology-enterprises/motion-style-css)
- [Layout Style CSS](https://www.npmjs.com/package/layout-style-css)
- [UI Style Kit Icons](https://www.npmjs.com/package/ui-style-kit-icons)
- [Mermaid 11](https://mermaid-js.github.io/mermaid/#/)
- [Interactive Surface CSS](https://github.com/Foscat/Interactive-Surface-CSS)
- [ui-style-kit-css](https://www.npmjs.com/package/ui-style-kit-css)
- [Vitest 4](https://vitest.dev) + [Testing Library](https://testing-library.com)
- [Playwright](https://playwright.dev)
- [ESLint](https://eslint.org/) + [Stylelint](https://stylelint.io/) + [Prettier](https://prettier.io/)
