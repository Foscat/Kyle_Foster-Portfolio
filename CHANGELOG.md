# Changelog

## Unreleased

### Portfolio and content

- Added dedicated DCS and SYS watch pages with prominent native players, extracted poster images, stable media URLs, and matching `VideoObject` data in the initial HTML and React head. Extended the canonical sitemap with video entries and generated robots.txt from the same site origin. Preserved the videos' original public publication date and added discovery links from the STE case study.
- Redesigned the portfolio around a STE-powered interface, with a clearer introduction, flagship work, project archive, resume actions, and a consolidated contact experience.
- Updated the STE case study with the modern Sanderson Technology Enterprises logo and verified SDK, Core, shared-module, operational-product, and interface-system work.
- Updated the HTML resume to reflect STE work beginning in 2025 and the Founder & Product Engineer role from May 2026. The downloadable PDF is the original December 2026 master supplied by Kyle.
- Reworked the Interface System case study and refreshed the homepage, project summaries, and search and social metadata.
- Refined the homepage search title and description around Kyle's senior React and TypeScript engineering and platform architecture. Added readable case-study sections, direct evidence links, and resume access to the generated static route HTML.
- Refined structured profile data and canonical sitemap verification, including article authorship, breadcrumb metadata, and noindex handling for diagnostic and missing pages.
- Replaced the three professional portraits with Kyle's updated PNG originals and color-faithful, web-optimized copies. Refreshed the homepage portrait, structured profile image, and social-sharing card.
- Revised public headings, case-study narratives, diagram descriptions, image captions, documentation introductions, and contact copy to reflect Kyle's professional voice. Updated the shared static SEO content and page modification dates.
- Adjusted the mobile portrait crop and shared page, section, accordion, and documentation heading widths so the revised content remains readable on narrow phones.
- Shortened CodeStream workflow examples and made preformatted code blocks accessible through keyboard navigation.

### STE interface

- Composed the interface using STE-USK-React 2.5.1, Motion Style CSS 1.1.0, UI Style Kit CSS 2.9.1, UI Style Kit Icons 2.0.1, Layout Style CSS 3.2.3, and Interactive Surface CSS 1.7.3.
- Expanded the compact appearance switcher to all 25 published palettes, 20 UI presets, and 20 layout personalities, with three density settings and three surface levels.
- Restored labeled Theme and light/dark commands to the header and labeled shortcuts to the website drawer. Midnight Gold dark mode is the default, and former default profiles migrate once while customized preferences carry forward.
- Added a visible Reset to default action in the appearance dialog. Separate accessibility overrides retain their selected settings.
- Repaired filled action icon and link-label contrast, and added hover and keyboard-focus tooltips that stay outside the layout.
- Adopted the shared CSS 2.9.1 action paint and icon sizing fixes and React 2.5.1 control artwork defaults. The portfolio retains its configured icon sizes, accessible action labels, and rendered contrast regressions across gradient backgrounds and compact controls.
- Generated favicons for every palette in light, dark, and high-contrast modes. Adopted the published themed icon collection.
- Improved accessible navigation, dialogs, responsive action sizing, fullscreen diagram exploration, route loading, and reduced-motion behavior.
- Updated all 25 registered diagrams with detailed desktop flows and compact mobile overviews. Tablets use the overview, and fullscreen exploration can switch to the complete technical diagram without changing the inline view.

### Contact and reliability

- Added a direct PDF download to the Contact page for the original December 2026 resume.
- Added first-party meeting requests with preferred weekday and time selection, discussion details, and email confirmation after a request is reviewed.
- Added contact preference validation, including the required callback number for phone and text replies, and Central-time validation for meeting requests.
- Added request timeouts and recoverable error feedback.
- Prevented local production previews from sending visitor beacons to the live logging service.
- Restored a single primary heading, main landmark, and consistent footer on the Health route.

### Quality and security

- Updated the HTML parsing dependency graph to hast-util-raw 9.2.2 and parse5 8.1.1 to remediate [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84).
- Updated React Router to 8.5.5, Vite to 8.4.4, and compatible testing, linting, and transitive dependencies to remediate the reported critical and high-severity advisories.
- Upgraded Mermaid to 12.4.1, Mermaid CLI to 12.2.0, and Mermaid Parser to 2.0.1. A shared KaTeX 0.18.10 resolution remediates [GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7). The PNG renderer loads the installed Mermaid bundle.
- Added explicit classic Dagre configuration, responsive label-size regressions, and a dedicated budget for the verified unused optional ELK asset while retaining the ordinary JavaScript and route payload limits.
- Enabled TypeScript browser-test linting and corrected CI branch routing, generated-documentation drift checks, SEO validation, and production route-budget execution.
- Pinned the official GitHub workflow actions to verified commits, updated the Pages artifact uploader to its pinned-dependency release, and restricted the repository Actions allowlist to six immutable references.
- Pinned CI to a Playwright-supported Ubuntu runner and made the JSDoc audit case-sensitive across development and CI environments, with actionable strict-mode diagnostics.
- Updated visual references and added focused regression checks for the revised interface, contact flow, route semantics, and workflows.
- Documented the rendered review, external link checks, live API preflight, and release boundaries in [Portfolio quality review](design-qa.md).

The candidate remains unreleased. The Mermaid 12 dependency update passes the complete npm audit with zero reported vulnerabilities.
