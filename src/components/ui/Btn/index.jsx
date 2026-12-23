/**
 * @file index.jsx
 * @description Portfolio action adapter for STE-USK-React buttons, themed icons, and accessible links.
 * @module components/ui/Btn
 */
import { useRef, useState } from "react";
import {
  Button,
  Icon,
  Link as UskLink,
  Tooltip,
} from "@sanderson-technology-enterprises/ste-usk-react";
import { useHref, useLinkClickHandler } from "react-router";
import { useButtonPresetClass, useSurfaceLevel } from "assets/context/ThemeContext.jsx";
import { useCoarsePointer } from "assets/hooks";
import { Variant, Size } from "types/ui.types";
import "./styles.css";

/**
 * @description Icon dimensions for the shared button sizes with and without labels.
 * @type {Object<string, {iconOnly: string, labeled: string}>}
 */
const ACTION_ICON_SIZES = {
  sm: { iconOnly: "1.5rem", labeled: "1.25rem" },
  md: { iconOnly: "1.5rem", labeled: "1.375rem" },
  lg: { iconOnly: "1.75rem", labeled: "1.5rem" },
};

/**
 * Maintains React Router link semantics using the shared native anchor primitive.
 * @param {Object} props - Native anchor attributes and route destination.
 * @returns {JSX.Element} Client-side navigation link.
 */
function RouterSurfaceLink({ to, onClick, ...props }) {
  const href = useHref(to);
  const navigate = useLinkClickHandler(to, { target: props.target });
  return (
    <UskLink
      {...props}
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) navigate(event);
      }}
    />
  );
}

/**
 * Renders a shared interactive action while retaining the portfolio's established link and async contracts.
 * @param {Object} props - Action configuration and native element attributes.
 * @param {string} [props.variant="primary"] - Semantic action variant.
 * @param {number|string} [props.surfaceLevel] - Explicit depth override; otherwise inherits the appearance preference.
 * @param {string} [props.size="md"] - Control size.
 * @param {React.ReactNode} [props.text] - Visible action label.
 * @param {React.ReactNode} [props.children] - Custom label content.
 * @param {string} [props.icon] - Canonical themed icon identifier.
 * @param {"themed"|"monochrome"} [props.iconVariant] - Optional artwork override; actions use their semantic foreground by default.
 * @param {Function} [props.onClick] - Activation handler, optionally returning a promise.
 * @param {string} [props.href] - Optional navigation destination.
 * @param {boolean} [props.hrefLocal=false] - Uses client-side routing for a local destination.
 * @param {string} [props.ariaLabel] - Accessible action name.
 * @param {string|boolean} [props.tooltip] - Hover and focus description; icon-only actions default to their accessible name. False suppresses it.
 * @param {string} [props.tooltipPlacement] - Shared tooltip placement.
 * @param {boolean} [props.loading=false] - Controlled loading state.
 * @param {boolean} [props.disabled=false] - Prevents activation.
 * @param {boolean} [props.noBG=false] - Requests the shared quiet control style.
 * @returns {JSX.Element} Native shared button or anchor.
 */
export default function Btn({
  variant = Variant.PRIMARY,
  surfaceLevel,
  size = Size.MD,
  text,
  children,
  type = "button",
  className = "",
  icon,
  iconVariant,
  clickable = true,
  onClick,
  ariaLabel,
  ariaExpanded,
  ariaCurrent,
  href,
  hrefLocal = false,
  target,
  rel,
  download,
  tooltip,
  tooltipPlacement,
  noBG = false,
  active = false,
  block = false,
  disabled = false,
  endIcon,
  startIcon,
  loading = false,
  title,
  appearance: _appearance,
  as: _as,
  classPrefix: _classPrefix,
  tooltipFollowCursor: _followCursor,
  ...nativeProps
}) {
  const inheritedLevel = useSurfaceLevel();
  const coarsePointer = useCoarsePointer();
  const [pending, setPending] = useState(false);
  const requestPending = useRef(false);
  const busy = Boolean(loading || pending);
  const blocked = disabled || !clickable || busy;
  const hasText = text !== undefined && text !== null && text !== "";
  const iconOnly = Boolean(icon) && !hasText && !children;
  const presetButtonClass = useButtonPresetClass(iconOnly);
  const surfaceVariant = noBG
    ? "subtle"
    : Object.values(Variant).includes(variant)
      ? variant
      : "primary";
  const level = [1, 2, 3].includes(Number(surfaceLevel)) ? Number(surfaceLevel) : inheritedLevel;
  const visualVariant =
    noBG || surfaceVariant === "subtle"
      ? "ghost"
      : ["primary", "secondary", "danger"].includes(surfaceVariant)
        ? surfaceVariant
        : "neutral";
  const controlSize = ["xs", "sm"].includes(size)
    ? "sm"
    : ["lg", "xl"].includes(size)
      ? "lg"
      : "md";
  const resolvedLabel =
    ariaLabel ||
    nativeProps["aria-label"] ||
    tooltip ||
    (iconOnly ? String(icon).replaceAll("-", " ") : undefined);
  const resolvedTooltip =
    tooltip === undefined ? (iconOnly ? title || resolvedLabel : undefined) : tooltip || undefined;
  const classes = [
    "btn",
    `btn-${size}`,
    `btn-${active ? "active" : "inactive"}`,
    variant,
    active && "is-active",
    noBG && "btn-noBG",
    iconOnly && "icon-only",
    block && "is-block",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const artworkSize = ACTION_ICON_SIZES[controlSize][iconOnly ? "iconOnly" : "labeled"];
  const iconNode =
    busy || icon ? (
      <Icon
        name={busy ? "spinner" : icon}
        variant={iconVariant ?? "monochrome"}
        size={artworkSize}
        className="btn-icon"
        aria-hidden="true"
      />
    ) : null;

  const handleClick = (event) => {
    if (blocked || requestPending.current) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const element = event.currentTarget;
    const result = onClick?.(event);
    if (result && typeof result.then === "function") {
      requestPending.current = true;
      setPending(true);
      Promise.resolve(result)
        .finally(() => {
          requestPending.current = false;
          setPending(false);
        })
        .catch(() => {
          /* The action owner presents its own error feedback. */
        });
    }
    if (coarsePointer && element instanceof HTMLElement)
      window.requestAnimationFrame(() => element.blur());
  };

  const shared = {
    ...nativeProps,
    className: classes,
    onClick: handleClick,
    title: title || undefined,
    "aria-label": resolvedLabel,
    "aria-expanded": ariaExpanded ?? nativeProps["aria-expanded"],
    "aria-current": ariaCurrent ?? nativeProps["aria-current"],
    "aria-busy": busy,
    "aria-disabled": blocked,
  };
  const label = hasText ? text : children;
  if (typeof href === "string" && href.trim()) {
    const local =
      !download && !href.startsWith("#") && (hrefLocal || /^(\/(?!\/)|\.{1,2}\/)/.test(href));
    const external = /^(https?:)?\/\//.test(href);
    const LinkComponent = local ? RouterSurfaceLink : UskLink;
    const link = (
      <LinkComponent
        {...shared}
        {...(local ? { to: href, target, rel } : { href, external, target, rel, download })}
        className={[
          classes,
          presetButtonClass,
          "usk-button",
          iconOnly && "usk-icon-button",
          controlSize !== "md" && `size-${controlSize}`,
          "interactive-surface",
        ]
          .filter(Boolean)
          .join(" ")}
        disabled={blocked}
        presentation="control"
        data-ui-variant={visualVariant === "neutral" ? undefined : visualVariant}
        data-surface-variant={surfaceVariant}
        data-surface-level={level}
      >
        {startIcon}
        {iconNode}
        {label}
        {endIcon}
      </LinkComponent>
    );
    return resolvedTooltip ? (
      <Tooltip content={resolvedTooltip} placement={tooltipPlacement}>
        {link}
      </Tooltip>
    ) : (
      link
    );
  }
  return (
    <Button
      {...shared}
      type={type}
      size={controlSize}
      variant={visualVariant}
      surfaceVariant={surfaceVariant}
      surfaceLevel={level}
      disabled={blocked}
      isLoading={busy}
      tooltip={resolvedTooltip}
      tooltipPlacement={tooltipPlacement}
      iconOnly={iconOnly ? iconNode : undefined}
      leftIcon={iconOnly ? undefined : startIcon || iconNode}
      rightIcon={endIcon}
    >
      {label}
    </Button>
  );
}
