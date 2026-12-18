# Layout Components

## src\\components\\layout\\index

src\components\layout\index module.

## components/layout/InfoSection

Semantic portfolio content section backed by STE-USK-React disclosure and layout primitives.

### module.exports()

Renders a named collapsible case-study section or an untitled content surface.

**Parameters**

- `props` (`Object`) - Section configuration.
- `props.title` (`string`, optional) - Visible section title.
- `props.subtitle` (`string`, optional) - Supporting description.
- `props.sectionTag` (`string`, optional) - Optional section category.
- `props.icon` (`string`, optional) - Canonical themed icon identifier.
- `props.className` (`string`, optional) - Additional layout class names.
- `props.id` (`string`, optional) - Stable section anchor.
- `props.children` (`React.ReactNode`) - Section content.

**Returns**

- `JSX.Element` - Semantic shared content surface.

## src\\components\\layout\\PageHeader\\index

src\components\layout\PageHeader\index module.

## components/PageHeader

Standardized page-level header component used to introduce
pages and major sections with consistent hierarchy and styling.

### PageHeader()

PageHeader
---------------------------------------------------------------------------
Standardized page-level header component designed to introduce a page or
major section with clear hierarchy and frosted-glass presentation.

Features:
- Native semantic surface container
- Primary title (required)
- Optional job title and timespan row
- Optional descriptive subtitle
- Optional technology list
- Subtle entrance animation via CSS
- Fully responsive layout

Accessibility:
- Uses a semantic `header` without creating a second page-wide banner landmark
- Content is readable and navigable via assistive technologies

**Parameters**

- `props` (`Object`) - Component props.
- `props.title` (`string`) - Main page or section title.
- `props.jobTitle` (`string`, optional) - Optional role or position title.
- `props.timespan` (`string`, optional) - Optional date range or duration string.
- `props.subTitle` (`string`, optional) - Supporting descriptive text rendered beneath the title.
- `props.tech` (`Array<TechItem>`, optional) - List of technologies associated with the page or project.
- `props.techLabel` (`string`, optional) - Visible label for the optional technology or focus-area list.
- `props.className` (`string`, optional) - Optional additional CSS class names.
- `props.brandImage` (`Object`, optional) - Optional authentic company artwork.

**Returns**

- `JSX.Element` - Rendered page header.

### renderTechUsedString()

Formats a list of technology items into a human-readable display.

Behavior:
- Returns an empty string when no valid technologies are provided
- Renders each technology with its associated style class

**Parameters**

- `techArray` (`Array<TechItem>`, optional, default: `[]`) - List of technologies used.

**Returns**

- `JSX.Element | string` - Rendered tech list or empty string.

### TechItem

TechItem
---------------------------------------------------------------------------
Describes a technology badge rendered in the "Tech Used" section.

- Type: `Object`

**Properties**

- `label` (`string`) - Display name of the technology.
- `type` (`string`) - CSS class used to style the technology label.
- `id` (`string`, optional) - Optional unique identifier.
