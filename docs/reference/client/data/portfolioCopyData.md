# portfolioCopyData

- Source: `src/assets/data/content/portfolioCopy.js`

# portfolioCopyData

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
