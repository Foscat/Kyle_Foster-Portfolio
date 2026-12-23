# srcComponentsUiFrostediconIndexUi

- Source: `src/components/ui/FrostedIcon/index.jsx`

# srcComponentsUiFrostediconIndexUi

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
