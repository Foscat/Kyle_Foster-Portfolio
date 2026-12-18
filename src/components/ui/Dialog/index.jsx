/**
 * @file index.jsx
 * @description Adapts portfolio compound dialog slots to STE's accessible overlays.
 * @module components/ui/Dialog
 */
import { Children, isValidElement } from "react";
import { Drawer, Modal } from "@sanderson-technology-enterprises/ste-usk-react";
import "./styles.css";

/** @param {{children: React.ReactNode}} props - Legacy header slot. */
const DialogHeader = ({ children }) => children;

/** @param {{children: React.ReactNode}} props - Visible dialog title. */
const DialogTitle = ({ children }) => <>{children}</>;

/**
 * Render a dialog body slot with optional local geometry.
 * @param {Object} props - Body slot properties.
 * @param {React.ReactNode} props.children - Body content.
 * @param {string} [props.className=""] - Additional layout classes.
 * @returns {JSX.Element} Body slot content.
 */
const DialogBody = ({ children, className = "", ...rest }) => (
  <div className={className} {...rest}>
    {children}
  </div>
);

/**
 * Group dialog actions inside the shared modal footer.
 * @param {Object} props - Footer slot properties.
 * @param {React.ReactNode} props.children - Action content.
 * @param {string} [props.className=""] - Additional layout classes.
 * @returns {JSX.Element} Footer action group.
 */
const DialogFooter = ({ children, className = "", ...rest }) => (
  <div className={`portfolio-dialog-actions ${className}`.trim()} {...rest}>
    {children}
  </div>
);

/**
 * Render the compound content in a shared modal or edge-anchored drawer.
 * @param {object} props - Overlay options and child slots.
 * @param {boolean} props.open - Controlled visibility.
 * @param {Function} [props.onClose] - Close request.
 * @param {string} [props.ariaLabel] - Accessible name for a titleless overlay.
 * @param {"sm"|"md"|"lg"|"full"} [props.size="md"] - Width constraint.
 * @param {"static"|boolean} [props.backdrop=true] - Backdrop closing behavior.
 * @param {boolean} [props.keyboard=true] - Whether Escape closes the overlay.
 * @param {string} [props.placement] - Optional drawer edge.
 * @param {React.ReactNode} props.children - Content and compound slots.
 * @returns {JSX.Element|null} Shared STE overlay.
 */
const Dialog = ({
  open,
  onClose,
  ariaLabel,
  size = "md",
  backdrop = true,
  keyboard = true,
  className = "",
  children,
  overflow: _overflow,
  placement,
  ...rest
}) => {
  if (!open) return null;

  const slots = Children.toArray(children);
  const header = slots.find((slot) => isValidElement(slot) && slot.type === DialogHeader);
  const footer = slots.find((slot) => isValidElement(slot) && slot.type === DialogFooter);
  const headerChildren = Children.toArray(header?.props.children);
  const title = headerChildren.find((slot) => isValidElement(slot) && slot.type === DialogTitle);
  const headerActions = headerChildren.filter((slot) => slot !== title);
  const Overlay = placement ? Drawer : Modal;

  return (
    <Overlay
      {...rest}
      {...(placement ? { placement } : {})}
      open={open}
      title={title?.props.children || ariaLabel || "Dialog"}
      aria-label={ariaLabel}
      size={size}
      className={className}
      closeOnBackdrop={backdrop === true}
      closeOnEscape={keyboard}
      showCloseButton={header?.props.closeButton !== false}
      onOpenChange={(next) => {
        if (!next) onClose?.();
      }}
      footer={footer}
    >
      {headerActions.length > 0 ? (
        <div className="portfolio-dialog-actions">{headerActions}</div>
      ) : null}
      {slots.filter((slot) => slot !== header && slot !== footer)}
    </Overlay>
  );
};

Dialog.Header = DialogHeader;
Dialog.Title = DialogTitle;
Dialog.Body = DialogBody;
Dialog.Footer = DialogFooter;

export default Dialog;
