# srcComponentsUiDialogIndexUi

- Source: `src/components/ui/Dialog/index.jsx`

# srcComponentsUiDialogIndexUi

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
