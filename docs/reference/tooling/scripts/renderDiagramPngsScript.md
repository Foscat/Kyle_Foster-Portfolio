# renderDiagramPngsScript

- Source: `scripts/diagrams/render-diagram-pngs.js`

# renderDiagramPngsScript

## scripts/diagrams/render-diagram-pngs

Renders authored desktop and mobile Mermaid sources to transparent PNG files.

### getSource()

Reads a Mermaid source from a legacy string or a responsive diagram object.

**Parameters**

- `value` (`string | Object`) - Diagram variant.

**Returns**

- `string | undefined` - Mermaid source when present.

### render()

Renders each authored source using the installed browser bundle and awaits the SVG.
Desktop PNGs retain the existing ID-based filenames. Mobile PNGs use a mobile suffix.

**Returns**

- `Promise<void>` - Resolves when all PNG files have been written.

**Throws**

- `Error` - When a registered diagram cannot be rendered or captured.
