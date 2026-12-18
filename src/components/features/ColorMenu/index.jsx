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
 * @returns {JSX.Element} Appearance settings trigger and modal.
 */
export default function ColorMenu({ size = "sm", showTooltip = true }) {
  const [open, setOpen] = useState(false);
  const [draftContrast, setDraftContrast] = useState(null);
  const { accessibilityOverrides, systemHighContrast, setHighContrastOverride } = useResponsive();
  const { density, setDensity, surfaceLevel, setSurfaceLevel, resetAppearance } = useTheme();
  const hasContrastChange = draftContrast !== accessibilityOverrides.highContrast;
  const controlSize = ["sm", "md", "lg"].includes(size) ? size : "md";
  const openMenu = () => {
    setDraftContrast(accessibilityOverrides.highContrast);
    setOpen(true);
  };
  const applyContrast = () => {
    setHighContrastOverride(draftContrast);
    setOpen(false);
  };

  return (
    <>
      <Button
        aria-label="Open color settings"
        size={controlSize}
        variant="neutral"
        surfaceLevel={surfaceLevel}
        tooltip={showTooltip ? "Appearance" : undefined}
        iconOnly={<Icon name="palette" size="1.3rem" />}
        onClick={openMenu}
      />
      <Modal
        open={open}
        onOpenChange={setOpen}
        title="Color Settings"
        size="md"
        className="portfolio-settings"
        description="Appearance choices save immediately. Apply contrast to save its separate override."
        footer={
          <Layout.Cluster gap={2} className="portfolio-settings__actions">
            <Button
              size="sm"
              variant="ghost"
              aria-label="Reset color changes"
              onClick={resetAppearance}
            >
              Reset
            </Button>
            <Button
              size="sm"
              variant="neutral"
              aria-label="Close color settings"
              onClick={() => setOpen(false)}
            >
              Close
            </Button>
            <Button
              size="sm"
              disabled={!hasContrastChange}
              aria-label="Apply color changes"
              onClick={applyContrast}
            >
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
              checked={draftContrast ?? systemHighContrast}
              helpText={draftContrast === null ? "Using system preference" : "Manual override"}
              onChange={(event) => setDraftContrast(event.target.checked)}
            />
            <Button
              variant="ghost"
              size="sm"
              disabled={draftContrast === null}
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
