/**
 * @file index.jsx
 * @description Selects the active layout style using the published STE catalog and form control.
 * @module components/features/LayoutStyleToggle
 */
import { Form, VisuallyHidden } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";
import { LAYOUT_STYLES } from "../../../../stesystem.config.js";

const options = LAYOUT_STYLES.map(({ id, label }) => ({ value: id, label }));

/**
 * Renders the portfolio's layout style selector.
 * @param {Object} props - Control presentation options.
 * @param {boolean} [props.showLabel=true] - Whether the label is visible.
 * @param {string} [props.className=""] - Additional field wrapper class.
 * @param {string} [props.labelText="Layout style"] - Visible label text.
 * @param {string} [props.ariaLabel="Layout style selector"] - Accessible control name.
 * @returns {JSX.Element} The shared native select.
 */
export default function LayoutStyleToggle({
  showLabel = true,
  className = "",
  labelText = "Layout style",
  ariaLabel = "Layout style selector",
}) {
  const { layoutStyle, setLayoutStyle, surfaceLevel } = useTheme();
  return (
    <Form.Select
      label={showLabel ? labelText : <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
      aria-label={ariaLabel}
      fieldClassName={className}
      value={layoutStyle}
      options={options}
      surfaceLevel={surfaceLevel}
      onChange={(event) => setLayoutStyle(event.target.value)}
    />
  );
}
