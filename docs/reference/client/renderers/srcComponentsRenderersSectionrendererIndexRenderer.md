# srcComponentsRenderersSectionrendererIndexRenderer

- Source: `src/components/renderers/SectionRenderer/index.jsx`

# srcComponentsRenderersSectionrendererIndexRenderer

## src\\components\\renderers\\SectionRenderer\\index

src\components\renderers\SectionRenderer\index module.

### BLOCK\_RENDERERS

Supported portfolio content renderers.

- Type: `Record<string, React.ComponentType>`

### blockRenderer()

Adapt normalized portfolio block properties to STE's explicit renderer registry.

**Parameters**

- `Component` (`React.ComponentType`) - Concrete domain block renderer.

**Returns**

- `React.ComponentType` - Stable registry entry.

## components/SectionRenderer

Central render orchestrator for feature sections composed of
declarative content blocks.

### SectionRenderer()

Central render orchestrator for a feature section composed of declarative
content blocks.

**Parameters**

- `props` (`Object`) - Component props.
- `props.section` (`FeatureSection`, optional, default: `{}`) - Section metadata and block list.
- `props.deferDiagrams` (`boolean | Object`, optional, default: `false`) - Diagram defer behavior toggle/config.

**Returns**

- `JSX.Element` - Rendered feature section.
