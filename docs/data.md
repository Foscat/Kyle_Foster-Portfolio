# Data and Content

## assets/data/index

Barrel export for shared content data modules.

## assets/data/interfacePackages

Published STE interface package catalog for portfolio case studies.

### interfacePackages

- Type: `Array<{name: string, layer: string, description: string, version: string, npmUrl: string}>`

## assets/data/pageMetas

Backward-compatible page metadata registry with sections.
Prefer importing `pageSummaryMetas` for lightweight head/page chrome data.

## assets/data/pageSummaryMetas

Lightweight page metadata used for SEO and page chrome.
This file intentionally excludes heavy section payloads so it can be
imported globally without pulling all route content into the initial bundle.

### seoSummary()

Reuse canonical SEO copy without coupling page chrome to build tooling.

**Parameters**

- `path` (`string`) - Registered application route.

**Returns**

- `Object` - Shared SEO summary.

## assets/data/productVideos

Shared public video facts for watch pages, embedded players, JSON-LD, and sitemaps.

### PRODUCT\_VIDEOS

Public product demonstrations with stable media URLs and measured durations.
Durations were read from the original MP4 files with ffprobe.

- Type: `Readonly<Record<string, object>>`

## assets/data/projectMetas

Static registry of project metadata for portfolio cards and detail surfaces.

## assets/data/seoRouteRegistry

Pure route-level SEO registry shared by React and build tooling.

### SITE\_JOB\_TITLE

Current professional position used in static and structured profile content.

- Type: `string`

### PROFILE\_IMAGE\_PATH

Actual professional portrait used for Person structured data.

- Type: `string`

### PROFILE\_LINKS

Verified public profiles belonging to the portfolio author.

- Type: `ReadonlyArray<string>`

### SEO\_ROUTE\_REGISTRY

Route metadata used by the runtime head manager, static HTML generator, and sitemap.
The pathname key and the entry's `path` must remain identical.

### normalizePathname()

Normalize a route path so runtime and generated metadata use one canonical shape.

**Parameters**

- `pathname` (`string`) - Route path, optionally including a query or hash.

**Returns**

- `string` - Normalized absolute pathname.

### resolveRouteSeo()

Resolve complete metadata for a route and deployment origin.

**Parameters**

- `pathname` (`string`) - Requested route pathname.
- `origin` (`string`) - Canonical site origin.

**Returns**

- `object` - Resolved metadata with canonical and asset URLs.

### buildStructuredData()

Build the JSON-LD graph shared by runtime and generated route shells.

**Parameters**

- `routeSeo` (`object`) - Metadata returned by {@link resolveRouteSeo}.

**Returns**

- `object` - Schema.org graph for the current route.

## src\\assets\\data\\content\\diagrams

src\assets\data\content\diagrams module.

## src\\assets\\data\\content\\index

src\assets\data\content\index module.

## assets/data/content/portfolioCopy

Public professional and case-study copy shared by the React pages and static route generator.

### HOME\_PROFILE\_SUMMARY

The homepage's visible professional introduction.

- Type: `string`

### HOME\_SECTION\_COPY

Homepage headings and supporting copy shared by the page and its static HTML.

- Type: `Object`

### HOME\_CONTACT\_SUMMARY

Invitation to hiring teams and product clients.

- Type: `string`

### HOME\_PROJECTS

Selected work with public descriptions, ownership and case-study destinations.

- Type: `Array<HomeProject>`

### STE\_CASE\_COPY

Public STE case-study excerpts with their actual section headings.

- Type: `Object<string, CaseStudyExcerpt>`

### CODESTREAM\_COPY

CodeStream's frontend architecture and classroom outcomes.

- Type: `Object<string, CaseStudyExcerpt>`

### INTERFACE\_INTRO

Published interface-system introduction.

- Type: `string`

### INTERFACE\_SECTION\_COPY

Interface-system headings and descriptions used by the interactive and static case study.

- Type: `Object`

### CONTACT\_INTRO

Contact page invitation used for visitors and crawler-visible content.

- Type: `string`

### PRIVACY\_COPY

Public security-logging notice shared by the Privacy page and static route content.

- Type: `Object`

### EARLIER\_WORK\_COPY

Representative excerpts from the existing project archive and early work.

- Type: `Object<string, CaseStudyExcerpt>`

### DOCS\_COPY

Actual reference categories and descriptions published on the Docs route.

- Type: `Object<string, CaseStudyExcerpt>`

### HomeProject

Public project summary used in both interactive cards and crawler-readable HTML.

- Type: `Object`

**Properties**

- `id` (`string`) - Stable project identifier.
- `title` (`string`) - Public project name.
- `featuredLabel` (`string`, optional) - Label for the featured case study.
- `description` (`string`) - Project summary.
- `context` (`string`) - Business or technical context.
- `role` (`string`) - Kyle's role in the project.
- `route` (`string`) - Internal case-study destination.
- `linkLabel` (`string`) - Meaningful link name.

### CaseStudyExcerpt

Authored case-study excerpt shared between the page and initial HTML.

- Type: `Object`

**Properties**

- `heading` (`string`) - Public section heading.
- `body` (`string`) - Main paragraph of published copy.
- `details` (`string`, optional) - Additional published paragraph.

## src\\assets\\data\\content\\portfolioDocs

Documentation catalog and public reference summaries for portfolio contributors.

### portfolioDocsMeta

Metadata-only portfolio docs list.
Metadata-only portfolio docs list.
Does not include `content`; use `getPortfolioDocs`, `getPortfolioDoc`,
or `getPortfolioDocsByCategory` to load hydrated docs with `content`.

### portfolioDocs

### getPortfolioDocs()

Load hydrated portfolio docs, including their raw markdown `content`.

**Parameters**

- `slugs` (`Array<string>`, optional, default: `[]`) - Optional slugs to filter by.

**Returns**

- `Promise<Array<{slug: string, fileName: string, path: string, title: string, category: string, summary: string, order: number, content: string}>>`

### getPortfolioDocsByCriteria()

Load hydrated portfolio docs using category or path-prefix selectors.

**Parameters**

- `criteria` (`Object`, optional, default: `{}`) - Selection criteria.
- `criteria.slugs` (`Array<string>`, optional, default: `[]`) - Optional slug allow-list.
- `criteria.categories` (`Array<string>`, optional, default: `[]`) - Optional category allow-list.
- `criteria.pathPrefixes` (`Array<string>`, optional, default: `[]`) - Optional docs-relative path prefixes.
- `criteria.includeReferenceIndexes` (`boolean`, optional, default: `false`) - Whether README index docs should be included.

**Returns**

- `Promise<Array<{slug: string, fileName: string, path: string, relativePath: string, title: string, category: string, summary: string, order: number, content: string}>>`

### getPortfolioDocsMetaByCriteria()

Read metadata-only docs using the same selector rules as hydrated docs.

**Parameters**

- `criteria` (`Object`, optional, default: `{}`) - Selection criteria.

**Returns**

- `Array<Object>` - Metadata-only docs for navigation generation.

### getPortfolioDoc()

Load a single hydrated portfolio doc, including raw markdown `content`.

**Parameters**

- `slug` (`string`)

**Returns**

- `Promise<({slug: string, fileName: string, path: string, title: string, category: string, summary: string, order: number, content: string}|null)>`

### getPortfolioDocsByCategory()

Load hydrated portfolio docs for a category, including raw markdown `content`.

**Parameters**

- `category` (`string`)

**Returns**

- `Promise<Array<{slug: string, fileName: string, path: string, title: string, category: string, summary: string, order: number, content: string}>>`

## assets/data/content/resumeData

Structured HTML resume reconciled from the December 2026 resume sources.

### resumeData

Current resume content and confirmed employment chronology.

- Type: `object`

## assets/data/content/codestream/diagrams

Product-story diagrams for the CodeStream Studios case study.

## src\\assets\\data\\content\\codestream\\index

Structured case-study sections for CodeStream Online Studio and its classroom workflows.

### codestreamSections

CodeStream Case Study Data ------------------------------------------------------------ This file powers the CodeStream portfolio page using a data-driven approach. It is designed to work with: - Sticky Section Nav - AccordionList - InfoSection / ClickableImg / diagramDiagram components All UI layout should be derived from this data structure. /

## src\\assets\\data\\content\\contact

Alternative contact page content module.

## assets/data/content/hackathon/diagrams

Product-story diagrams for the hands-free repair hackathon project.

## src\\assets\\data\\content\\hackathon\\index

Case-study sections for the Daimler hackathon prototype and subsequent mobile development.

### hackathonSections

Hackathon experience ------------------------------------------------------------ This file powers the Hackathon portfolio page using a data-driven approach. It is designed to work with: - Sticky Section Nav - AccordionList - InfoSection / ClickableImg / diagramDiagram components All UI layout should be derived from this data structure. /

## assets/data/content/home/diagrams

Home-page diagram block definitions used by section data composition.

## src\\assets\\data\\content\\home\\index

Structured portfolio overview, career highlights, project summaries, and contact destinations.

## assets/data/content/sanderson-technology-enterprises/diagrams

Mermaid diagram registry for the Sanderson Technology Enterprises case study.

## assets/data/content/sanderson-technology-enterprises

Public-safe case study content for Sanderson Technology Enterprises work.

## src\\assets\\data\\content\\side-projects\\diagrams

Responsive Mermaid sources and explanatory descriptions for the work archive.

## src\\assets\\data\\content\\side-projects\\index

Case-study sections for independently developed applications, interface libraries, and automation projects.

## assets/data/content/smu/diagrams

Product-story diagrams for projects completed through SMU.

## src\\assets\\data\\content\\smu\\index

Case-study sections describing the projects completed during the SMU coding bootcamp.

### smuSections

SMU – Page Section Data ------------------------------------------------------------ Academic projects demonstrating early-stage growth, teamwork, and problem-solving progression. /

## requiresPhoneContact()

Determine whether a visitor selected a contact method that requires a telephone number.

**Parameters**

- `values` (`Object`, optional, default: `{}`) - Current contact form values.

**Returns**

- `boolean` - Whether the callback-number field must be available.
