# srcComponentsFeaturesColormenuIndexComponent

- Source: `src/components/features/ColorMenu/index.jsx`

# srcComponentsFeaturesColormenuIndexComponent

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
