# themeContext

- Source: `src/assets/context/ThemeContext.jsx`

# themeContext

## assets/context/ThemeContext

Validates and persists visitor preferences and applies them to the STE interface boundary.

### ThemeProvider()

Applies the appearance configuration to the document and shared React layout and icon context.
Control artwork inherits the semantic foreground and a readable default size.
Standalone illustrations may select their themed artwork explicitly.

**Parameters**

- `props` (`Object`) - Provider props.
- `props.children` (`React.ReactNode`) - Portfolio content.

**Returns**

- `JSX.Element` - The configured interface boundary.

### useTheme()

Returns the active portfolio appearance preferences and their validated setters.

**Returns**

- `ThemeContextValue` - Appearance provider value.

**Throws**

- `Error` - When called outside the appearance provider.

### useSurfaceLevel()

Returns the inherited elevation for ordinary interactive controls.

**Returns**

- `number` - Configured depth, or the portfolio default for standalone primitives.

### useButtonPresetClass()

Resolve the published button styling for an action rendered as a native link.

**Parameters**

- `iconOnly` (`boolean`, optional, default: `false`) - Select the icon-button composition when the action has no text.

**Returns**

- `string | undefined` - The active preset's authored button class.

### readAppearance()

Restores valid saved preferences and migrates exact, unversioned former defaults.
A missing optional preference is treated as its former default for migration.

**Returns**

- `Object` - Validated appearance preferences.

### nextChoice()

Advances a preference through the published choices.

**Parameters**

- `values` (`Array<(string|number)>`) - Allowed values in display order.
- `current` (`string | number`) - Current selection.

**Returns**

- `string | number` - Next selection.

### ThemeContextValue

Portfolio appearance settings and controls.

- Type: `Object`

**Properties**

- `theme` (`string`) - Selected light or dark mode.
- `effectiveMode` (`string`) - Actual mode after applying accessibility preferences.
- `palette` (`string`) - Published color theme.
- `uiStyle` (`string`) - Published visual preset.
- `layoutStyle` (`string`) - Published layout personality.
- `density` (`string`) - Layout spacing density.
- `surfaceLevel` (`number`) - Default elevation for ordinary interactive controls.
- `setTheme` (`function`) - Changes the selected mode.
- `setPalette` (`function`) - Changes the palette.
- `setUiStyle` (`function`) - Changes the visual preset.
- `setLayoutStyle` (`function`) - Changes the layout personality.
- `setDensity` (`function`) - Changes the layout density.
- `setSurfaceLevel` (`function`) - Changes ordinary interactive control elevation.
- `resetAppearance` (`function`) - Restores the configured appearance defaults.
- `toggleTheme` (`function`) - Cycles light and dark mode.
- `togglePalette` (`function`) - Cycles the published palettes.
- `toggleUiStyle` (`function`) - Cycles the published visual presets.
- `toggleLayoutStyle` (`function`) - Cycles the published layout personalities.
- `palettes` (`Array<string>`) - Published palette identifiers.
- `uiStyles` (`Array<string>`) - Published visual preset identifiers.
- `layoutStyles` (`Array<string>`) - Published layout personality identifiers.
