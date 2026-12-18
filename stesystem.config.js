/**
 * @file stesystem.config.js
 * @description Authoritative appearance defaults and catalogs for the portfolio's STE interface.
 * @module stesystem.config
 */

import visualManifest from "ui-style-kit-css/manifest.json" with { type: "json" };
import layoutCatalog from "layout-style-css/personalities.json" with { type: "json" };

/** @type {ReadonlyArray<string>} Published color theme identifiers. */
export const PALETTE_IDS = Object.freeze([...visualManifest.themes]);

/** @type {ReadonlyArray<{id: string, label: string, prefix: string}>} Published visual presets and authored class prefixes. */
export const UI_STYLES = Object.freeze(
  visualManifest.presets.map(({ id, label, prefix }) => ({ id, label, prefix }))
);

/** @type {ReadonlyArray<{id: string, label: string}>} Published spatial personalities. */
export const LAYOUT_STYLES = Object.freeze(
  layoutCatalog.personalities.map(({ id, label }) => ({ id, label }))
);

/** @type {ReadonlyArray<{id: string, label: string}>} Palette choices, including newly published themes. */
export const PALETTES = Object.freeze(
  PALETTE_IDS.map((id) => ({
    id,
    label:
      id === "service-blue-red"
        ? "Service Blue / Red"
        : id
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "),
  }))
);

/** @type {ReadonlyArray<string>} Supported layout density settings. */
export const LAYOUT_DENSITIES = Object.freeze(["compact", "normal", "spacious"]);

/** @type {ReadonlyArray<number>} Supported Interactive Surface elevation levels. */
export const SURFACE_LEVELS = Object.freeze([1, 2, 3]);

/** @type {ReadonlyArray<string>} Modes that may be explicitly selected by visitors. */
export const THEME_MODES = Object.freeze(["light", "dark"]);

/** @type {Readonly<{theme: string, palette: string, uiStyle: string, layoutStyle: string, density: string, surfaceLevel: number}>} */
export const DEFAULT_APPEARANCE = Object.freeze({
  theme: "light",
  palette: "midnight-gold",
  uiStyle: "technical-blueprint",
  layoutStyle: "technical-blueprint",
  density: "normal",
  surfaceLevel: 2,
});

/** @type {Readonly<Record<string, string>>} Stable visitor preference keys. */
export const APPEARANCE_STORAGE_KEYS = Object.freeze({
  theme: "portfolio-theme",
  palette: "portfolio-palette",
  uiStyle: "portfolio-ui-style",
  layoutStyle: "portfolio-layout-style",
  density: "portfolio-layout-density",
  surfaceLevel: "portfolio-surface-level",
});

/** @type {string} Same-origin root for the published themed and monochrome artwork. */
export const ICON_ASSET_BASE = "/vendor/ui-style-kit-icons/";
