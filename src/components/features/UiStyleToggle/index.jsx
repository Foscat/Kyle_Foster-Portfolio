/**
 * @file index.jsx
 * @description Selects the active ui style using the published STE catalog and form control.
 * @module components/features/UiStyleToggle
 */
import { Form, VisuallyHidden } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";
import { UI_STYLES } from "../../../../stesystem.config.js";

const options = UI_STYLES.map(({ id, label }) => ({ value: id, label }));

/**
 * Renders the portfolio's ui style selector.
 * @param {Object} props - Control presentation options.
 * @param {boolean} [props.showLabel=true] - Whether the label is visible.
 * @param {string} [props.className=""] - Additional field wrapper class.
 * @param {string} [props.labelText="UI style"] - Visible label text.
 * @param {string} [props.ariaLabel="UI style selector"] - Accessible control name.
 * @returns {JSX.Element} The shared native select.
 */
export default function UiStyleToggle({
  showLabel = true,
  className = "",
  labelText = "UI style",
  ariaLabel = "UI style selector",
}) {
  const { uiStyle, setUiStyle, surfaceLevel } = useTheme();
  return (
    <Form.Select
      label={showLabel ? labelText : <VisuallyHidden>{ariaLabel}</VisuallyHidden>}
      aria-label={ariaLabel}
      fieldClassName={className}
      value={uiStyle}
      options={options}
      surfaceLevel={surfaceLevel}
      onChange={(event) => setUiStyle(event.target.value)}
    />
  );
}
