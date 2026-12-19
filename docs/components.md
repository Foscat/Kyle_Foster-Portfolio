# Feature Components

## src\\components\\features\\index

src\components\features\index module.

## components/features/AccessibilityMenu

Accessibility preferences modal for toggling motion, contrast,
text size, and keyboard guidance with persisted client-side settings.

### module.exports()

A menu component for managing accessibility preferences.

**Properties**

- `size` (`string`) - The size of the menu.
- `enableHotkey` (`boolean`) - Whether to enable the hotkey for opening the menu.
- `openRequest` (`number`) - Monotonic request for opening from the site navigation shortcut.
- `showTooltip` (`boolean`) - Whether to show tooltips for the menu items.
- `buttonText` (`string`, optional, default: `""`) - Visible trigger label for navigation utilities.

**Returns**

- `JSX.Element` - The rendered accessibility menu component.

## components/features/ColorMenu

Compact, manifest-driven appearance preferences for the portfolio.

### module.exports()

Presents persisted appearance choices and the optional high-contrast override.

**Parameters**

- `props` (`Object`) - Trigger presentation.
- `props.size` (`string`, optional, default: `"sm"`) - Trigger size.
- `props.showTooltip` (`boolean`, optional, default: `true`) - Enables the trigger tooltip.
- `props.triggerLabel` (`string`, optional, default: `"Open theme settings"`) - Accessible name for the trigger.
- `props.open` (`boolean`, optional) - Controlled dialog visibility for shared navigation shortcuts.
- `props.onOpenChange` (`function`, optional) - Receives open and close requests.

**Returns**

- `JSX.Element` - Appearance settings trigger and modal.

## components/features/LayoutStyleToggle

Selects the active layout style using the published STE catalog and form control.

### module.exports()

Renders the portfolio's layout style selector.

**Parameters**

- `props` (`Object`) - Control presentation options.
- `props.showLabel` (`boolean`, optional, default: `true`) - Whether the label is visible.
- `props.className` (`string`, optional, default: `""`) - Additional field wrapper class.
- `props.labelText` (`string`, optional, default: `"Layout style"`) - Visible label text.
- `props.ariaLabel` (`string`, optional, default: `"Layout style selector"`) - Accessible control name.

**Returns**

- `JSX.Element` - The shared native select.

## components/features/MeetingScheduler

First-party meeting-request form for the portfolio Contact page.

### module.exports()

Render a first-party meeting-request workflow without loading a scheduling vendor.
Requests remain pending until Kyle confirms the proposed time by email.

**Parameters**

- `props` (`Object`) - Component props.
- `props.onSubmit` (`function`) - Sends normalized request values and resolves a status message.

**Returns**

- `JSX.Element` - Accessible meeting-request section.

## components/features/PaletteToggle

Selects the active palette using the published STE catalog and form control.

### module.exports()

Renders the portfolio's palette selector.

**Parameters**

- `props` (`Object`) - Control presentation options.
- `props.showLabel` (`boolean`, optional, default: `true`) - Whether the label is visible.
- `props.className` (`string`, optional, default: `""`) - Additional field wrapper class.
- `props.labelText` (`string`, optional, default: `"Palette"`) - Visible label text.
- `props.ariaLabel` (`string`, optional, default: `"Color palette selector"`) - Accessible control name.

**Returns**

- `JSX.Element` - The shared native select.

## components/ResumePreview

Main export for the resume preview feature.

## components/features/ResumePreview/resumePdfExport

Canonical resume asset contract for the original supplied master PDF.

### downloadResumePdf()

Start a native browser download of the canonical resume.

**Returns**

- `void`

### Original

approved PDF filename.

- Type: `string`

### Public

URL of the unchanged master PDF.

- Type: `string`

## components/features/ResumePreview/ResumePreviewModal

Shared document preview with a canonical PDF download and accessible HTML print view.

### module.exports()

Render an HTML resume with actions for the original PDF and printing.

**Parameters**

- `props` (`object`) - Document preview options.
- `props.open` (`boolean`) - Controlled visibility.
- `props.onClose` (`function`) - Close request.
- `props.title` (`string`) - Visible document heading.
- `props.subtitle` (`string`) - Supporting preview text.
- `props.children` (`React.ReactNode`) - Resume document.

**Returns**

- `JSX.Element | null` - Shared STE document preview.

## src\\components\\features\\ResumePreview\\ResumePreviewTrigger

src\components\features\ResumePreview\ResumePreviewTrigger module.

### ResumePreviewTrigger()

Component that triggers the resume preview modal.

**Parameters**

- `props` (`Object`) - The properties object.
- `props.buttonText` (`string`) - The text for the trigger button.
- `props.title` (`string`) - The title of the resume preview.
- `props.subtitle` (`string`) - The subtitle of the resume preview.
- `props.resume` (`Object`) - The resume data object.
- `props.buttonClassName` (`string`) - Additional class names for the trigger button.
- `props.icon` (`any`, optional) - Optional icon shown inside the trigger button.
- `props.tooltip` (`string`, optional) - Optional tooltip text for the trigger button.
- `props.ariaLabel` (`string`, optional) - Accessible label for the trigger button.
- `props.variant` (`string`, optional) - Optional visual variant passed through to Btn.
- `props.size` (`string`, optional) - Optional size variant passed through to Btn.
- `props.noBG` (`boolean`, optional) - Optional no-background treatment for icon-only triggers.

**Returns**

- `JSX.Element` - The rendered trigger component.

## components/features/ThemeToggle

Accessible light and dark mode controls using shared STE buttons and artwork.

### module.exports()

Renders named light and dark choices, or a compact one-click toggle for the header.

**Parameters**

- `props` (`Object`) - Control presentation.
- `props.size` (`string`, optional, default: `"md"`) - Button size.
- `props.compact` (`boolean`, optional, default: `false`) - Shows the selected mode and switches directly to the other mode.

**Returns**

- `JSX.Element` - Accessible theme selector.

## components/features/UiStyleToggle

Selects the active ui style using the published STE catalog and form control.

### module.exports()

Renders the portfolio's ui style selector.

**Parameters**

- `props` (`Object`) - Control presentation options.
- `props.showLabel` (`boolean`, optional, default: `true`) - Whether the label is visible.
- `props.className` (`string`, optional, default: `""`) - Additional field wrapper class.
- `props.labelText` (`string`, optional, default: `"UI style"`) - Visible label text.
- `props.ariaLabel` (`string`, optional, default: `"UI style selector"`) - Accessible control name.

**Returns**

- `JSX.Element` - The shared native select.

## components/features/VisitorEvidenceLogger

Route-aware loader for the independently hosted visitor evidence logger.

### module.exports()

Load one privacy-noticed page-view beacon for the active client-side route.

The remote client owns payload minimization and failure isolation. Replacing the
script after pathname changes records SPA navigation without collecting queries,
fragments, referrers, page contents, or form values.
Local production previews skip the remote beacon to avoid rejected requests and test traffic.

**Parameters**

- `props` (`VisitorEvidenceLoggerProps`) - Logger loader configuration.

**Returns**

- `null` - This integration has no visible interface.

## src\\components\\features\\CustomDiagram\\core\\architectureFactory

src\components\features\CustomDiagram\core\architectureFactory module.

### buildArchitectureVariants()

- Builds desktop and mobile Mermaid sources from a single architecture config.

Mobile rules:
- Default direction becomes TB unless explicitly set by config.mobile.direction
- Optionally stack layer order unchanged (TB handles readability)

**Parameters**

- `config` (`object`) - Base architecture config

**Returns**

- `Object`

## src\\components\\features\\CustomDiagram\\core\\customDiagram

src\components\features\CustomDiagram\core\customDiagram module.

### diagram

Diagram helper that injects a standard architecture layer palette into flowchart diagrams and formats with Mermaid init.
This ensures consistent styling and layer definitions across all architecture diagrams without requiring manual palette inclusion, while leaving non-flowchart diagrams unaffected.

**Parameters**

- `init` (`string`) - Mermaid init block string.
- `body` (`string`) - Mermaid diagram body string.

**Returns**

- `string` - Fully formatted Mermaid diagram string with palette injection for flowcharts. The function checks if the diagram body contains a flowchart definition. If it does, it verifies whether the architecture layer palette is already included to avoid duplication. If the palette is missing, it injects the palette immediately after the first flowchart header. Finally, it formats the entire diagram with the provided Mermaid init block for consistent styling and rendering. This helper abstracts away the need for manual palette management in architecture diagrams, ensuring that all such diagrams adhere to a unified visual language while allowing other diagram types to remain unaffected.

### architectureDiagram

- Custom diagram builder for layered architecture diagrams with built-in validation and styling conventions. This function abstracts the complexity of Mermaid syntax while enforcing a consistent structure and visual language for architecture diagrams, making it easier to create clear and maintainable architectural visuals.

Key features:
- Layered structure with subgraphs for clear separation of concerns
- Class assignment for consistent styling of components, datastores, and external systems
- Edge validation to ensure all connections reference valid nodes

Enforces:
- Subgraph per layer
- Class assignment per layer
- Datastore formatting
- Deterministic structure

**Parameters**

- `init` (`string`) - Mermaid init block
- `config` (`Object`) - Architecture configuration

**Returns**

- `string` - Mermaid diagram string

**Throws**

- Value - Will throw an error if the configuration is invalid (e.g., missing node ids, duplicate ids, edges referencing unknown nodes).
- Value - Will throw an error if the configuration is invalid (e.g., missing node ids, duplicate ids, edges referencing unknown nodes).

**Examples**

```js
Given the following configuration:

const config = {
layers: [
 {
  key: "application",
 label: "Application Layer",
 className: "layerApplication",
 nodes: [
   { id: "AppState", label: "Central State Store", type: "datastore" },
],
},
{
 key: "presentation",
label: "Presentation Layer",
className: "layerPresentation",
nodes: [
 { id: "ChartUI", label: "Chart Interface" },
 { id: "MemeUI", label: "Meme Generator" },
],
},
],
edges: [
 { from: "AppState", to: "ChartUI" },
 { from: "MemeUI", to: "AppState" },
],
};

Calling `architectureDiagram("", config)` will produce a Mermaid diagram string that represents the defined architecture, with "AppState" as a datastore in the Application Layer, "ChartUI" and "MemeUI" as components in the Presentation Layer, and edges connecting them according to the specified relationships. The diagram will include appropriate class definitions for styling and will be formatted for rendering in a Mermaid-compatible environment.

The output will be a Mermaid diagram string representing the defined architecture, with appropriate subgraphs, classes, and edges, ready for rendering in a Mermaid-compatible environment.
```

## src\\components\\features\\CustomDiagram\\core\\diagramRegistry

src\components\features\CustomDiagram\core\diagramRegistry module.

### registerDiagram()

Register a diagram configuration. The config is opaque to the registry, but will be used by the diagram factory to produce renderable Mermaid sources.

**Parameters**

- `id` (`string`)
- `entry` (`object`) - { title, type, config, description?, tags? }

### getDiagramEntry()

Get a registered diagram entry by id.

**Parameters**

- `id` (`string`) - The diagram id.

**Returns**

- `object | undefined` - The diagram entry, or undefined if not found.

### listDiagramIds()

List registered diagram ids, sorted alphabetically.

**Returns**

- `Array<string>` - List of registered diagram ids, sorted alphabetically.

### buildDiagramSources()

Build Mermaid sources for a given diagram id. The sources are generated based on the diagram's type and config, and may include variants for different contexts (e.g., desktop vs mobile).

**Parameters**

- `id` (`string`) - The diagram id.

**Returns**

- `object` - An object containing the Mermaid sources for the diagram. The exact structure of the returned sources object depends on the diagram type and config. For example, for "architecture" diagrams, it may return an object with "desktop" and "mobile" keys, each containing a Mermaid source string variant. - The diagram factory is responsible for interpreting the diagram config and producing the appropriate Mermaid sources. The registry simply stores the configs and provides access to them. - The `buildDiagramSources()` function abstracts away the details of how the sources are generated, allowing callsites to simply request the sources for a given diagram id without needing to know about the underlying config or generation logic. - The returned sources can then be passed to a Mermaid rendering component (e.g., `MermaidDiagram`) to display the diagram in the UI. Usage example:

### buildAllDiagramSources()

Build all sources (useful for linting/CI).

**Returns**

- `Array` - An array of objects containing the diagram id, entry, and Mermaid sources.

## src\\components\\features\\CustomDiagram\\core\\index

src\components\features\CustomDiagram\core\index module.

## src\\components\\features\\CustomDiagram\\core\\mermaidInit

src\components\features\CustomDiagram\core\mermaidInit module.

### getResponsiveFlowchartInit()

Generates a Mermaid init block based on responsive and accessibility context.
This allows diagrams to adapt to user preferences and device constraints.
Currently adjusts flowchart diagrams for mobile breakpoint, reduced motion, reduced transparency, and high contrast modes.

**Parameters**

- `options` (`Object`) - Configuration options for diagram initialization.
- `options.breakpoint` (`"mobile" | "tablet" | "desktop"`) - Current responsive breakpoint.
- `options.reducedMotion` (`boolean`) - Whether the user prefers reduced motion.
- `options.reducedTransparency` (`boolean`) - Whether the user prefers reduced transparency.
- `options.highContrast` (`boolean`) - Whether the user prefers high contrast mode.

**Returns**

- `string` - Mermaid init block string with appropriate adjustments based on context. This function is designed to be used in conjunction with the `diagram` helper to ensure that Mermaid diagrams are rendered with context-aware styling and behavior adjustments, enhancing accessibility and usability across different devices and user preferences.

## src\\components\\features\\CustomDiagram\\core\\resolveDiagrams

src\components\features\CustomDiagram\core\resolveDiagrams module.

### resolveDiagram()

- Resolves diagram definitions into renderable diagrams.

**Parameters**

- `def` (`DiagramDefinition`) - Diagram definition to resolve

**Returns**

- `DiagramDefinition` - Resolved diagram definition with generated diagrams (if architecture config is present) Supports: - manual diagrams (existing system) - architecture DSL (auto generated)

### DiagramDefinition

- Type: `object`

**Properties**

- `id` (`string`) - Unique diagram identifier
- `type` (`string`) - Diagram block type (e.g. "diagram") Optional properties for architecture diagrams:
- `architecture` (`object`) - Architecture config for auto-generating diagrams
- `architecture.direction` (`string`) - Default diagram direction (e.g. "LR", "TB")
- `architecture.layers` (`Array<object>`) - Diagram layers with nodes
- `architecture.edges` (`Array<object>`) - Connections between nodes
- `architecture.mobile` (`object`) - Optional mobile-specific overrides

## src\\components\\features\\CustomDiagram\\examples\\greenhouse.arch

src\components\features\CustomDiagram\examples\greenhouse.arch module.

## src\\components\\features\\CustomDiagram\\examples\\panelEditor

src\components\features\CustomDiagram\examples\panelEditor module.

## src\\components\\features\\CustomDiagram\\registry\\registerAllDiagrams

src\components\features\CustomDiagram\registry\registerAllDiagrams module.

## ResumeSection

Groups related resume content under a shared heading.

**Parameters**

- `props` (`Object`) - Component props.
- `props.title` (`string`) - Section title.
- `props.children` (`React.ReactNode`) - Section content.

**Returns**

- `JSX.Element`

## ResumeDocument

Renders resume content as semantic, printable markup.

**Parameters**

- `props` (`Object`) - Component props.
- `props.resume` (`Object`) - Resume data object.

**Returns**

- `JSX.Element`

## MERMAID\_RENDER\_CONFIG

Immutable shared Mermaid configuration for browser and documentation rendering.

- Type: `Object`

## mobileThemeVariables

Font and spacing profile for the simplified mobile diagrams.

- Type: `Object`

## VISITOR\_LOGGER\_SCRIPT\_URL

Public client-script endpoint for the private evidence logger.

- Type: `string`

## A11ySwitch()

A custom switch component for toggling accessibility preferences, built with an underlying checkbox input for accessibility.

**Properties**

- `labelledBy` (`string`) - The id of the element that labels this switch, used for aria-labelledby.
- `checked` (`boolean`) - Whether the switch is currently on (checked) or off (unchecked).
- `onChange` (`function`) - Callback function that is called with the new checked state when the switch is toggled.
- `disabled` (`boolean`) - Whether the switch is disabled and non-interactive.

**Returns**

- `JSX.Element` - The rendered switch component.

## PreferenceRow()

A single row in the accessibility menu for toggling a specific preference.

**Properties**

- `id` (`string`) - Unique identifier for the preference, used for accessibility labeling.
- `title` (`string`) - The display name of the preference.
- `description` (`string`) - A brief explanation of what the preference does.
- `enabled` (`boolean`) - Whether the preference is currently enabled (based on draft state).
- `systemValue` (`boolean | null`) - The current value of the preference according to system settings (if supported).
- `overrideValue` (`boolean | null`) - The manually selected override value, or null when using the system preference.
- `onToggle` (`function`) - Called when the preference switch is toggled.
- `onUseSystem` (`function`, optional) - Called when the user chooses to revert to the system preference.
- `supportsSystem` (`boolean`, optional, default: `true`) - Whether this preference can follow a system-level setting.
- `disabled` (`boolean`, optional, default: `false`) - Whether the row controls are disabled.

**Returns**

- `JSX.Element` - The rendered preference row component.

## getMinimumMeetingDate()

Return tomorrow's calendar date in Central Time for the native date input.

**Returns**

- `string` - Minimum selectable date in `YYYY-MM-DD` format.

## isWeekday()

Determine whether a calendar date falls on a Monday-through-Friday workday.
UTC construction keeps the result independent from the visitor's local offset.

**Parameters**

- `dateValue` (`string`) - Calendar date in `YYYY-MM-DD` format.

**Returns**

- `boolean` - Whether the date is a weekday.

## readMeetingRequest()

Read normalized meeting-request values from a submitted native form.

**Parameters**

- `formElement` (`HTMLFormElement`) - Submitted form element.

**Returns**

- `Object` - Meeting request values.

## printResume()

Open a print document displaying the semantic resume content.

**Parameters**

- `printable` (`HTMLElement`) - Resume markup to print.

**Returns**

- `void`

## VisitorEvidenceLoggerProps

- Type: `Object`

**Properties**

- `enabled` (`boolean`, optional) - Overrides the public production default for controlled tests.
- `onScriptChange` (`function`, optional) - Optional lifecycle observer.
