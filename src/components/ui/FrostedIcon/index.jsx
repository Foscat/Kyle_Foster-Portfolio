/**
 * @file index.jsx
 * @description Portfolio icon adapter that uses published, theme-aware STE artwork.
 * @module components/ui/FrostedIcon
 */
import { Button, Icon } from "@sanderson-technology-enterprises/ste-usk-react";
import { useSurfaceLevel } from "assets/context/ThemeContext.jsx";

const dimensions = { xs: "1rem", sm: "1.25rem", md: "1.5rem", lg: "1.75rem", xl: "2rem" };

/**
 * Presents semantic themed artwork or an accessible icon-only action.
 * Interactive artwork uses the action foreground and a minimum 24px default size.
 * @param {Object} props - Icon configuration.
 * @param {string} props.icon - Canonical published icon identifier.
 * @param {string} [props.size="md"] - Artwork dimension.
 * @param {string} [props.ariaLabel] - Accessible name when the artwork is meaningful.
 * @param {boolean} [props.clickable=false] - Renders a native button when activated.
 * @param {Function} [props.onClick] - Optional activation handler.
 * @param {boolean} [props.loading=false] - Exposes the busy state.
 * @param {string} [props.className=""] - Additional composition classes.
 * @param {string} [props.tooltip] - Accessible action description.
 * @returns {JSX.Element} The shared themed icon or icon action.
 */
export default function FrostedIcon({
  icon,
  size = "md",
  ariaLabel,
  clickable = false,
  onClick,
  loading = false,
  spin = false,
  className = "",
  tooltip,
  variant = "neutral",
  noBG = false,
}) {
  const surfaceLevel = useSurfaceLevel();
  const embedded = className.includes("btn-icon");
  const interactive = clickable && !embedded;
  const decorative = embedded || interactive || !ariaLabel;
  const surfaceVariant = noBG ? "subtle" : variant === "neutral" ? "secondary" : variant;
  const actionLabel = ariaLabel || tooltip || String(icon).replaceAll("-", " ");
  const artworkSize =
    (interactive || embedded) && (size === "xs" || size === "sm")
      ? dimensions.md
      : dimensions[size] || dimensions.md;
  const artwork = (
    <Icon
      name={loading || spin ? "spinner" : icon}
      variant={interactive || embedded ? "monochrome" : "themed"}
      size={artworkSize}
      label={decorative ? undefined : ariaLabel}
      role="img"
      aria-hidden={decorative || undefined}
      aria-busy={loading ? "true" : "false"}
      className={`frosted-icon fi-size-${size} ${className}`.trim()}
    />
  );
  if (!interactive) return artwork;
  return (
    <Button
      aria-label={actionLabel}
      iconOnly={artwork}
      onClick={onClick}
      variant={noBG ? "ghost" : "neutral"}
      surfaceVariant={surfaceVariant}
      surfaceLevel={surfaceLevel}
      isLoading={loading}
      tooltip={tooltip ?? actionLabel}
      aria-busy={loading}
    />
  );
}
