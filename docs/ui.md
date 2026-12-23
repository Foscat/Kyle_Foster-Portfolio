# UI Components

## components/ui

Centralized export module for shared UI components. This file serves as a single point of import for all commonly used UI elements across the codebase, promoting modularity and ease of maintenance.

Note: When adding new shared UI components, simply import them here and include them in the export statement.

## src\\components\\ui\\AccordionList\\index

src\components\ui\AccordionList\index module.

## components/AccordionList

Fully accessible, keyboard-navigable accordion and section
navigation component with frosted-glass styling.

### keepListItemVisible

Keeps an active row visible without allowing Element.scrollIntoView
to move the surrounding document during initial or observer-driven state changes.

**Parameters**

- `index` (`number | null`) - Active accordion row index.

**Returns**

- `void`

### AccordionList()

**Parameters**

- `props` (`Object`) - Component props.
- `props.id` (`string`, optional) - Optional DOM id applied to the outer panel and accordion.
- `props.title` (`string`, optional) - Optional title rendered in the panel header.
- `props.subtitle` (`string`, optional) - Optional subtitle rendered beneath the title.
- `props.icon` (`any`, optional) - Optional icon rendered next to the title.
- `props.items` (`Array<AccordionItem>`) - List of accordion/navigation items to render.
- `props.accordion` (`boolean`, optional, default: `true`) - Enables collapsible accordion behavior.   When false, acts as a navigational list only.
- `props.variant` (`"dark" | "light"`, optional, default: `"dark"`) - Visual theme variant applied to the wrapper.
- `props.className` (`string`, optional) - Additional CSS class names applied to the wrapper.
- `props.bordered` (`boolean`, optional, default: `false`) - Whether the outer native surface displays its border treatment.

**Returns**

- `JSX.Element` - A fully accessible accordion and section navigation component. --------------------------------------------------------------------------- EXAMPLE USAGE ----------------------------------------------------------------------- <AccordionList   title="Sections"   variant="dark"   items={[     {       id: "editor",       isScroller: true,       icon: "code",       title: "3-Panel Editor",       text: "Details about the editor system..."     },     {       id: "organizations",       isScroller: true,       icon: "users",       title: "Organizations",       text: "How orgs and licenses work..."     }   ]} /> ----------------------------------------------------------------------- NOTES ----------------------------------------------------------------------- • Designed to integrate with Sticky Section Nav for a unified navigation system • Automatically syncs open item with page scroll position • Accessible to screen readers and keyboard-only users • Uses native buttons and regions for disclosure behavior

### focusHeader()

Helper: focus a header by index

### scrollTo()

Smooth scroll to section ID in the page

### togglePanel()

Toggle accordion panel open/closed

### moveAndOpen()

Move to adjacent accordion item and open exactly that item. This keeps arrow navigation deterministic and prevents skipping middle items during rapid key repeat. /

### handleKeyDown()

Keyboard handler for each header

### AccordionItem

AccordionItem
---------------------------------------------------------------------------
Describes a single entry rendered within the AccordionList.

- Type: `Object`

**Properties**

- `id` (`string`) - DOM id of the associated page section.
- `title` (`string`) - Display title for the item.
- `text` (`string | JSX.Element`, optional) - Optional accordion panel content.
- `url` (`string`, optional) - Optional URL used for navigation.
- `local` (`boolean`, optional, default: `false`) - Whether the URL is a local route.
- `icon` (`any`, optional) - Optional icon passed to FrostedIcon.
- `isScroller` (`boolean`, optional, default: `false`) - Enables scroll-to-section behavior when activated.

## components/ui/Btn

Portfolio action adapter for STE-USK-React buttons, themed icons, and accessible links.

### module.exports()

Renders a shared interactive action while retaining the portfolio's established link and async contracts.

**Parameters**

- `props` (`Object`) - Action configuration and native element attributes.
- `props.variant` (`string`, optional, default: `"primary"`) - Semantic action variant.
- `props.surfaceLevel` (`number | string`, optional) - Explicit depth override; otherwise inherits the appearance preference.
- `props.size` (`string`, optional, default: `"md"`) - Control size.
- `props.text` (`React.ReactNode`, optional) - Visible action label.
- `props.children` (`React.ReactNode`, optional) - Custom label content.
- `props.icon` (`string`, optional) - Canonical themed icon identifier.
- `props.iconVariant` (`"themed" | "monochrome"`, optional) - Optional artwork override; actions use their semantic foreground by default.
- `props.onClick` (`function`, optional) - Activation handler, optionally returning a promise.
- `props.href` (`string`, optional) - Optional navigation destination.
- `props.hrefLocal` (`boolean`, optional, default: `false`) - Uses client-side routing for a local destination.
- `props.ariaLabel` (`string`, optional) - Accessible action name.
- `props.tooltip` (`string | boolean`, optional) - Hover and focus description; icon-only actions default to their accessible name. False suppresses it.
- `props.tooltipPlacement` (`string`, optional) - Shared tooltip placement.
- `props.loading` (`boolean`, optional, default: `false`) - Controlled loading state.
- `props.disabled` (`boolean`, optional, default: `false`) - Prevents activation.
- `props.noBG` (`boolean`, optional, default: `false`) - Requests the shared quiet control style.

**Returns**

- `JSX.Element` - Native shared button or anchor.

## components/ClickableImg

Clickable image component that expands into a frosted
modal viewer while preserving aspect ratio and accessibility.

### ClickableImg

A responsive image thumbnail that expands into a modal viewer when clicked. The modal maintains the image's aspect ratio and includes optional title and caption support. Designed with accessibility in mind, it requires alt text and applies appropriate aria-labels.

Key behaviors:
- Renders a responsive native image thumbnail
- Clicking the thumbnail opens a modal viewer with a larger version of the image
- The modal can be closed with the close button or pressing the ESC key
- The expanded image supports zoom controls and drag-to-pan interaction
- On mobile, title/caption details are hidden while zoomed to maximize viewing space
- Both thumbnail and modal images are lazy-loaded for performance
- The modal and image wrapper feature frosted glass styling consistent with the UI design system
- On mobile portrait, wide images request landscape orientation when browser support allows it
- On unsupported browsers, wide images show a rotate/zoom guidance hint

Accessibility:
- Requires alt text for screen readers
- Applies aria-label to both thumbnail and modal image

**Parameters**

- `props` (`object`) - Component props.
- `props.src` (`string`) - Image source URL.
- `props.alt` (`string`) - Alt text for accessibility.
- `props.ariaLabel` (`string`, optional) - Aria-label for accessibility.
- `props.className` (`string`, optional) - Additional CSS classes for the image.
- `props.title` (`string`, optional) - Optional modal header title.
- `props.caption` (`string`, optional) - Optional caption rendered with the image.

**Returns**

- `JSX.Element` - Clickable image with modal viewer.

**Examples**

```js
```js
<ClickableImg
src="/images/project-screenshot.png"
alt="Screenshot of the project in action"
title="Project Screenshot"
caption="This screenshot shows the main dashboard of the application."
ariaLabel="Screenshot of the project in action, click to expand"
/>
```
In this example, the `ClickableImg` component renders a thumbnail of a project screenshot. When the user clicks on the image, it opens a modal viewer displaying a larger version of the screenshot along with the provided title and caption. The component ensures that all images are accessible and responsive across different devices.
```

## components/ui/Dialog

Adapts portfolio compound dialog slots to STE's accessible overlays.

### DialogHeader()

**Parameters**

- `props` (`Object`) - Legacy header slot.

### DialogTitle()

**Parameters**

- `props` (`Object`) - Visible dialog title.

### DialogBody()

Render a dialog body slot with optional local geometry.

**Parameters**

- `props` (`Object`) - Body slot properties.
- `props.children` (`React.ReactNode`) - Body content.
- `props.className` (`string`, optional, default: `""`) - Additional layout classes.

**Returns**

- `JSX.Element` - Body slot content.

### DialogFooter()

Group dialog actions inside the shared modal footer.

**Parameters**

- `props` (`Object`) - Footer slot properties.
- `props.children` (`React.ReactNode`) - Action content.
- `props.className` (`string`, optional, default: `""`) - Additional layout classes.

**Returns**

- `JSX.Element` - Footer action group.

### Dialog()

Render the compound content in a shared modal or edge-anchored drawer.

**Parameters**

- `props` (`object`) - Overlay options and child slots.
- `props.open` (`boolean`) - Controlled visibility.
- `props.onClose` (`function`, optional) - Close request.
- `props.ariaLabel` (`string`, optional) - Accessible name for a titleless overlay.
- `props.size` (`"sm" | "md" | "lg" | "full"`, optional, default: `"md"`) - Width constraint.
- `props.backdrop` (`"static" | boolean`, optional, default: `true`) - Backdrop closing behavior.
- `props.keyboard` (`boolean`, optional, default: `true`) - Whether Escape closes the overlay.
- `props.placement` (`string`, optional) - Optional drawer edge.
- `props.children` (`React.ReactNode`) - Content and compound slots.

**Returns**

- `JSX.Element | null` - Shared STE overlay.

## components/ui/FrostedIcon

Portfolio icon adapter that uses published, theme-aware STE artwork.

### module.exports()

Presents semantic themed artwork or an accessible icon-only action.
Interactive artwork uses the action foreground and a minimum 24px default size.

**Parameters**

- `props` (`Object`) - Icon configuration.
- `props.icon` (`string`) - Canonical published icon identifier.
- `props.size` (`string`, optional, default: `"md"`) - Artwork dimension.
- `props.ariaLabel` (`string`, optional) - Accessible name when the artwork is meaningful.
- `props.clickable` (`boolean`, optional, default: `false`) - Renders a native button when activated.
- `props.onClick` (`function`, optional) - Optional activation handler.
- `props.loading` (`boolean`, optional, default: `false`) - Exposes the busy state.
- `props.className` (`string`, optional, default: `""`) - Additional composition classes.
- `props.tooltip` (`string`, optional) - Accessible action description.

**Returns**

- `JSX.Element` - The shared themed icon or icon action.

## src\\components\\ui\\InsightCard\\index

src\components\ui\InsightCard\index module.

## components/ui/InsightCard

InsightCard and CardGrid components for displaying key insights in a visually engaging card format.

### CardGrid

A grid layout component for displaying multiple InsightCards. It uses the `layout-style-css` card-grid primitive with component-level sizing variables.

**Parameters**

- `columns` (`number`) - The number of columns in the grid. Default is 3.
- `children` (`React.ReactNode`) - The content to be displayed within the grid. Each child will be treated as a separate card.

**Returns**

- `JSX.Element` - A responsive grid container for InsightCards.

**Examples**

```js
```js
<CardGrid columns={2}>
 <InsightCard title="Insight 1" content="This is the first insight." />
 <InsightCard title="Insight 2" content="This is the second insight." />
</CardGrid>
```

Accessibility:
- The grid container uses `role="list"` to denote a list of items (cards).
- Each child card should use `role="listitem"` to denote individual items within the list.
- The grid layout is responsive and will adjust based on screen size, ensuring readability and usability across devices.

Design notes:
- The `columns` prop allows for flexible layout configurations, enabling different numbers of cards per row based on design needs.
- The grid delegates layout behavior to `layout-style-css` while preserving card count and column sizing variables for app-specific tuning.
```

### InsightCard

A shared STE card for displaying insights with optional themed artwork, title, subtitle, preview media, and rich text.

**Parameters**

- `title` (`string`) - The title of the insight card.
- `icon` (`string`, optional) - Canonical UI Style Kit Icons identifier for the header.
- `iconName` (`string`, optional) - Explicit semantic icon identifier that takes precedence over icon.
- `subtitle` (`string`, optional) - The subtitle of the insight card.
- `variant` (`Variant`, optional) - The accent color for the card (default is "primary").
- `previewImage` (`FeatureImage`, optional) - Optional expandable preview image shown above card details.
- `content` (`Array<RichTextNode> | string`) - The content to be displayed within the card body.

**Returns**

- `JSX.Element` - The rendered InsightCard component.

**Examples**

```js
```js
<InsightCard
 title="Key Insight"
 icon="lightbulb"
 subtitle="This is a subtitle"
 variant={Variant.SECONDARY}
 content="This is the main content of the insight card."
/>
```

Accessibility:
- The card uses semantic HTML elements (e.g., `<h3>` for the title) to ensure proper structure and readability for screen readers.
- The optional artwork is decorative because the visible title supplies the card's accessible meaning.
- The card's color variant is purely decorative and does not convey additional information, so it does not affect accessibility attributes.

Design notes:
- The `variant` prop allows for visual differentiation between cards, enabling the use of different accent colors to highlight specific insights.
- The card layout is designed to be flexible, allowing for various types of content in the body while maintaining a consistent header structure.
- The use of a divider between the header and body helps to visually separate the sections and improve readability.

- The component is designed to be reusable and composable, allowing it to be used in various contexts where insights need to be displayed in a card format.
```

## src\\components\\ui\\MermaidDiagram\\index

src\components\ui\MermaidDiagram\index module.

### getMermaidInstance()

Lazily initializes the shared Mermaid renderer before any diagram is rendered.

**Returns**

- `Promise<Object>` - Configured Mermaid API.

## components/MermaidDiagram

Fully featured Mermaid diagram renderer with dark/light theme support, responsive SVG layout, accessible container, optional description, and PNG export capability. The component normalizes props to support both legacy and new diagram configurations, allowing for flexible integration while maintaining a consistent internal state structure for rendering.

### MermaidDiagram

Fully featured Mermaid diagram renderer with dark/light theme support, responsive SVG layout, accessible container, optional description, and PNG export capability. The component normalizes props to support both legacy and new diagram configurations, allowing for flexible integration while maintaining a consistent internal state structure for rendering.
Core responsibilities:
- Render Mermaid diagrams based on provided source strings, with support for separate mobile and desktop configurations.
- Apply visual themes (dark/light) to the rendered diagrams for consistent styling.
- Ensure the diagram container is accessible, using appropriate ARIA roles and labels.
- Include an optional description rendered beneath the diagram for additional context.
- Provide a button to export the rendered diagram as a PNG image, using `html-to-image` for conversion.
- Normalize incoming props to support both legacy and new diagram configurations, ensuring backward compatibility while enabling new features.

**Parameters**

- `props` (`Object`) - Component props.
- `props.id` (`string`) - DOM id assigned to the panel container, used as a scroll anchor and for accessibility.
- `props.diagram` (`string`) - Mermaid diagram source string. Legacy property if `mobileDiagram` and/or `desktopDiagram` are not provided.
- `props.mobileDiagram` (`Object`) - Optional diagram configuration for mobile viewports.
- `props.desktopDiagram` (`Object`) - Optional diagram configuration for desktop viewports.
- `props.title` (`string`, optional) - Optional title rendered in the panel header and used for accessibility.
- `props.description` (`string`, optional) - Optional descriptive text rendered beneath the diagram.
- `props.theme` (`"dark" | "light"`, optional, default: `"dark"`) - Visual theme applied to Mermaid rendering.
- `props.theme` (`string`, optional) - Visual theme for the diagram (e.g. "dark" or "light").
- `props.icon` (`string`, optional)
- `props.className` (`string`, optional) - Additional CSS class names applied to the panel container.

**Returns**

- `JSX.Element` - Rendered Mermaid diagram panel.

**Examples**

```js
```js
<MermaidDiagram
id="example-diagram"
title="Example Mermaid Diagram"
description="This is an example of a Mermaid diagram rendered within the MermaidDiagram component."
diagram="graph TD; A-->B; A-->C; B-->D; C-->D;"
theme="dark"
/>
// In this example, the `MermaidDiagram` component renders a simple flowchart defined by the Mermaid syntax in the `diagram` prop. The component applies the "dark" theme to the rendered SVG and includes a title and description for context. The diagram is rendered within a styled panel that is accessible and includes functionality for exporting the diagram as a PNG image.
```
```

### handleExport()

Handle diagram export by converting the rendered SVG to a PNG image using `html-to-image`, while ensuring that the host element and SVG are present before attempting the export. The function includes error handling to catch and log any issues during the export process, providing feedback in case of failure. The exported file is named based on the provided title or defaults to "diagram.png" if no title is available, ensuring a user-friendly download experience.
The export process involves:
- Selecting the SVG element from the host container to ensure that the correct content is exported.
- Using `html-to-image`'s `toPng` function to convert the SVG to a PNG data URL, with options for cache busting and background color to ensure a clean export.
- Creating a temporary anchor element to trigger the download of the PNG file, setting the `href` to the generated data URL and the `download` attribute to specify the filename.
- Handling any errors that occur during the export process by logging them to the console, allowing for debugging and user feedback in case of issues.

**Returns**

- `Promise<void>` - A promise that resolves when the export process is complete, allowing for asynchronous handling of the export operation.

## src\\components\\ui\\MermaidDiagram\\paletteTransform

src\components\ui\MermaidDiagram\paletteTransform module.

### applyPaletteToDiagramSource()

Applies a named palette remapping to Mermaid source by replacing known hex
color literals with palette-specific equivalents.

**Parameters**

- `source` (`string`) - Mermaid definition source.
- `palette` (`string`) - Palette key (`primary`, `alt`, `forest`, `ocean`, `sunset`).

**Returns**

- `string` - Source with palette substitutions applied.

## src\\components\\ui\\ProjectCard\\index

src\components\ui\ProjectCard\index module.

## components/ProjectCard

Reusable frosted-glass project display card used to present
portfolio projects with images, repository links, and live URLs.

### ProjectCard

A reusable card component for showcasing portfolio projects, featuring a frosted-glass design consistent with the UI theme. Each card can display a project title, description, a grid of images, and action buttons linking to the project's GitHub repository and live URL. The component is designed to be flexible and visually engaging, making it ideal for presenting projects in a portfolio context.
Features:
- Standardized layout via `InfoSection`
- Optional responsive image gallery using `ClickableImg`
- Optional GitHub repository link
- Optional live project URL
- Pure-CSS animation and layout styling

Usage notes:
- Images are rendered only when provided
- Action buttons are conditionally rendered based on link availability
- Designed to integrate cleanly with section-based navigation

**Parameters**

- `props` (`Object`) - Component props.
- `props.title` (`string`) - Project title.
- `props.description` (`string`) - Main project description text.
- `props.images` (`Array<ProjectImage>`, optional, default: `[]`) - Optional list of project images to render.
- `props.repo` (`string`, optional) - Optional GitHub repository URL.
- `props.url` (`string`, optional) - Optional live project URL.
- `props.icon` (`any`, optional, default: `"code"`) - Icon displayed alongside the project title.
- `props.id` (`string`, optional) - Optional DOM id used for section scrolling or deep linking.

**Returns**

- `JSX.Element` - Rendered project card.

### ProjectImage

- Type: `Object`

**Properties**

- `src` (`string`) - Image source URL.
- `alt` (`string`) - Alt text for accessibility.
- `title` (`string`, optional) - Optional image title.
- `caption` (`string`, optional) - Optional caption displayed with the image.

## components/ui/Surface

Native semantic surface and disclosure primitive for portfolio content.

### Surface()

Render a semantic content surface with optional native disclosure behavior.
Layout comes from layout-style-css, while visual and interaction states come
from ui-style-kit-css and interactive-surface-css.

**Parameters**

- `props` (`Object`) - Surface configuration.
- `props.as` (`React.ElementType`, optional, default: `"div"`) - Semantic element to render.
- `props.header` (`React.ReactNode`, optional) - Optional heading or disclosure label.
- `props.collapsible` (`boolean`, optional, default: `false`) - Enables a native button disclosure.
- `props.defaultExpanded` (`boolean`, optional, default: `true`) - Initial uncontrolled disclosure state.
- `props.expanded` (`boolean`, optional) - Optional controlled disclosure state.
- `props.onSelect` (`function`, optional) - Called with the next expanded state and click event.
- `props.className` (`string`, optional, default: `""`) - Additional surface classes.
- `props.children` (`React.ReactNode`) - Surface body content.

**Returns**

- `JSX.Element` - Native semantic surface.

### handleToggle()

Toggle the disclosure and notify controlled consumers.

**Parameters**

- `event` (`React.MouseEvent<HTMLButtonElement>`) - Native activation event.

**Returns**

- `void`

## ACTION\_ICON\_SIZES

Icon dimensions for the shared button sizes with and without labels.

- Type: `Object<string, {iconOnly: string, labeled: string}>`

## RouterSurfaceLink()

Maintains React Router link semantics using the shared native anchor primitive.

**Parameters**

- `props` (`Object`) - Native anchor attributes and route destination.

**Returns**

- `JSX.Element` - Client-side navigation link.
