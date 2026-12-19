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
    description: `${LAYOUT_STYLES.length} layout personalities, responsive topology, density, and intrinsic geometry.`,
    icon: "grid",
  },
  {
    name: "ui-style-kit-css",
    layer: "Visual identity",
    description: `${UI_STYLES.length} UI styles and ${PALETTE_IDS.length} color schemes for accessible themes and semantic paint.`,
    icon: "palette",
  },
  {
    name: "interactive-surface-css",
    layer: "Interaction",
    description:
      "Pointer and keyboard feedback, focus treatment, disabled states, and configurable depth.",
    icon: "cursor",
  },
  {
    name: "ui-style-kit-icons",
    layer: "Iconography",
    description:
      "The 2.0 icon collection supplies themed and monochrome artwork across every visual preset.",
    icon: "image",
  },
  {
    name: "@sanderson-technology-enterprises/motion-style-css",
    displayName: "motion-style-css",
    layer: "Motion",
    description:
      "Entrance and exit lifecycle effects with duration, direction, and reduced-motion support.",
    icon: "play",
  },
  {
    name: "@sanderson-technology-enterprises/ste-usk-react",
    displayName: "STE-USK-React",
    layer: "React composition",
    description:
      "Accessible semantic components that compose the five CSS and icon packages in React.",
    icon: "code",
  },
].map((item) => ({
  ...item,
  version: packageMetadata.dependencies[item.name],
  displayName: item.displayName || item.name,
  npmUrl: `https://www.npmjs.com/package/${item.name}`,
}));
