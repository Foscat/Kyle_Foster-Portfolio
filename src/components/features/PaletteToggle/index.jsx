/**
 * @file index.jsx
 * @description Selects the active palette using the published STE catalog and form control.
 * @module components/features/PaletteToggle
 */
import { Form, VisuallyHidden } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";
import { PALETTES } from "../../../../stesystem.config.js";

const options = PALETTES.map(({ id, label }) => ({ value: id, label }));

/**
 * Renders the portfolio's palette selector.
 * @param {Object} props - Control presentation options.
 * @param {boolean} [props.showLabel=true] - Whether the label is visible.
 * @param {string} [props.className=""] - Additional field wrapper class.
 * @param {string} [props.labelText="Palette"] - Visible label text.
 * @param {string} [props.ariaLabel="Color palette selector"] - Accessible control name.
 * @returns {JSX.Element} The shared native select.
 */
export default function PaletteToggle({
  showLabel = true,
  className = "",
  labelText = "Palette",
  ariaLabel = "Color palette selector",
}) {
  const { palette, setPalette, surfaceLevel } = useTheme();
  return (
    <Form.Select
      label={showLabel ? labelText : <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
      aria-label={ariaLabel}
      fieldClassName={className}
      value={palette}
      options={options}
      surfaceLevel={surfaceLevel}
      onChange={(event) => setPalette(event.target.value)}
    />
  );
}
