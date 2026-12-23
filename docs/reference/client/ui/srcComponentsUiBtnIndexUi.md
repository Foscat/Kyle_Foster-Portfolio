# srcComponentsUiBtnIndexUi

- Source: `src/components/ui/Btn/index.jsx`

# srcComponentsUiBtnIndexUi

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

## ACTION\_ICON\_SIZES

Icon dimensions for the shared button sizes with and without labels.

- Type: `Object<string, {iconOnly: string, labeled: string}>`

## RouterSurfaceLink()

Maintains React Router link semantics using the shared native anchor primitive.

**Parameters**

- `props` (`Object`) - Native anchor attributes and route destination.

**Returns**

- `JSX.Element` - Client-side navigation link.
