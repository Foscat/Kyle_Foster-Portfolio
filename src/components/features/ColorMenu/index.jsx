/**
 * @file index.jsx
 * @description Compact, manifest-driven appearance preferences for the portfolio.
 * @module components/features/ColorMenu
 */
import { useState } from "react";
import { Button, Form, Icon, Layout, Modal } from "@sanderson-technology-enterprises/ste-usk-react";
import { useTheme } from "assets/context/ThemeContext.jsx";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";
import { LAYOUT_DENSITIES, SURFACE_LEVELS } from "../../../../stesystem.config.js";
import ThemeToggle from "../ThemeToggle";
import PaletteToggle from "../PaletteToggle";
import UiStyleToggle from "../UiStyleToggle";
import LayoutStyleToggle from "../LayoutStyleToggle";
import "./styles.css";

const densityOptions = LAYOUT_DENSITIES.map((value) => ({
  value,
  label: value.charAt(0).toUpperCase() + value.slice(1),
}));
const elevationLabels = ["Quiet", "Raised", "Floating"];
const surfaceOptions = SURFACE_LEVELS.map((value) => ({
  value,
  label: `${value} - ${elevationLabels[value - 1]}`,
}));

/**
 * Presents persisted appearance choices and the optional high-contrast override.
 * @param {Object} props - Trigger presentation.
 * @param {string} [props.size="sm"] - Trigger size.
 * @param {boolean} [props.showTooltip=true] - Enables the trigger tooltip.
 * @param {string} [props.triggerLabel="Open theme settings"] - Accessible name for the trigger.
 * @param {boolean} [props.open] - Controlled dialog visibility for shared navigation shortcuts.
 * @param {Function} [props.onOpenChange] - Receives open and close requests.
 * @returns {JSX.Element} Appearance settings trigger and modal.
 */
export default function ColorMenu({
  size = "sm",
  showTooltip = true,
  triggerLabel = "Open theme settings",
  open,
  onOpenChange,
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [draftContrast, setDraftContrast] = useState(undefined);
  const { accessibilityOverrides, systemHighContrast, setHighContrastOverride } = useResponsive();
  const { density, setDensity, surfaceLevel, setSurfaceLevel, resetAppearance } = useTheme();
  const contrast =
    draftContrast === undefined ? accessibilityOverrides.highContrast : draftContrast;
  const hasContrastChange = contrast !== accessibilityOverrides.highContrast;
  const controlSize = ["sm", "md", "lg"].includes(size) ? size : "md";
  const changeOpen = (next) => {
    if (!next) setDraftContrast(undefined);
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };
  const applyContrast = () => {
    setHighContrastOverride(contrast);
    changeOpen(false);
  };

  return (
    <>
      <Button
        aria-label={triggerLabel}
        aria-expanded={open ?? internalOpen}
        size={controlSize}
        variant="neutral"
        surfaceLevel={surfaceLevel}
        tooltip={showTooltip ? "Theme and layout settings" : undefined}
        tooltipPlacement="bottom"
        leftIcon={<Icon name="palette" size="1.1rem" />}
        onClick={() => changeOpen(true)}
      >
        Theme
      </Button>
      <Modal
        open={open ?? internalOpen}
        onOpenChange={changeOpen}
        title="Appearance settings"
        size="md"
        className="portfolio-settings"
        description="Appearance choices save immediately. Apply contrast to save its separate override."
        footer={
          <Layout.Cluster gap={2} className="portfolio-settings__actions">
            <Button size="sm" variant="neutral" onClick={resetAppearance}>
              Reset to default
            </Button>
            <Button
              size="sm"
              variant="neutral"
              aria-label="Close appearance settings"
              onClick={() => changeOpen(false)}
            >
              Close
            </Button>
            <Button size="sm" disabled={!hasContrastChange} onClick={applyContrast}>
              Apply contrast
            </Button>
          </Layout.Cluster>
        }
      >
        <Layout.Stack gap={3}>
          <Layout.Cluster gap={3} className="portfolio-settings__mode">
            <h3>Theme mode</h3>
            <ThemeToggle size="sm" />
          </Layout.Cluster>
          <Layout.Grid minColumnWidth="13rem" gap={3}>
            <PaletteToggle ariaLabel="Color palette" />
            <UiStyleToggle ariaLabel="UI style" />
            <LayoutStyleToggle ariaLabel="Layout style" />
            <Form.Select
              label="Layout density"
              options={densityOptions}
              value={density}
              surfaceLevel={surfaceLevel}
              onChange={(event) => setDensity(event.target.value)}
            />
            <Form.Select
              label="Surface level"
              options={surfaceOptions}
              value={surfaceLevel}
              surfaceLevel={surfaceLevel}
              onChange={(event) => setSurfaceLevel(Number(event.target.value))}
            />
          </Layout.Grid>
          <Layout.Cluster gap={3} className="portfolio-settings__contrast">
            <Form.Toggle
              label="High contrast"
              checked={contrast ?? systemHighContrast}
              helpText={contrast === null ? "Using system preference" : "Manual override"}
              onChange={(event) => setDraftContrast(event.target.checked)}
            />
            <Button
              variant="ghost"
              size="sm"
              disabled={contrast === null}
              aria-label="High contrast: use system setting"
              onClick={() => setDraftContrast(null)}
            >
              Use system
            </Button>
          </Layout.Cluster>
        </Layout.Stack>
      </Modal>
    </>
  );
}
