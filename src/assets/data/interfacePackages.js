/**
 * @file interfacePackages.js
 * @description Published STE interface package catalog for portfolio case studies.
 * @module assets/data/interfacePackages
 */
import packageMetadata from "../../../package.json" with { type: "json" };
import { LAYOUT_STYLES, PALETTE_IDS, UI_STYLES } from "../../../stesystem.config.js";

/** @type {Array<{name: string, layer: string, description: string, version: string, npmUrl: string}>} */
export const interfacePackages = [
  {
    name: "layout-style-css",
    layer: "Structure",
    description: `Responsive page structure with ${LAYOUT_STYLES.length} layout styles, density options, and reusable layout classes.`,
    icon: "grid",
  },
  {
    name: "ui-style-kit-css",
    layer: "Visual identity",
    description: `${UI_STYLES.length} UI styles and ${PALETTE_IDS.length} color schemes that share accessible semantic theme roles.`,
    icon: "palette",
  },
  {
    name: "interactive-surface-css",
    layer: "Interaction",
    description:
      "Provides pointer and keyboard feedback, visible focus, disabled states, and configurable depth.",
    icon: "cursor",
  },
  {
    name: "ui-style-kit-icons",
    layer: "Iconography",
    description: "Version 2.0 provides themed and monochrome icons for the visual presets.",
    icon: "image",
  },
  {
    name: "@sanderson-technology-enterprises/motion-style-css",
    displayName: "motion-style-css",
    layer: "Motion",
    description:
      "Provides entrance and exit transitions with configurable duration, direction, and reduced-motion support.",
    icon: "play",
  },
  {
    name: "@sanderson-technology-enterprises/ste-usk-react",
    displayName: "STE-USK-React",
    layer: "React composition",
    description: "Accessible React components built on the five companion CSS and icon packages.",
    icon: "code",
  },
].map((item) => ({
  ...item,
  version: packageMetadata.dependencies[item.name],
  displayName: item.displayName || item.name,
  npmUrl: `https://www.npmjs.com/package/${item.name}`,
}));
