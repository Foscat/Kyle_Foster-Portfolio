/**
 * @file favicon.js
 * @description Theme- and palette-aware favicon helpers for the portfolio.
 * @module assets/favicon
 */

import { DEFAULT_APPEARANCE, PALETTE_IDS } from "../../stesystem.config.js";

/** @type {Readonly<Record<string, string>>} Supported favicon color modes. */
export const FAVICON_THEME_MODE = Object.freeze({
  LIGHT: "light",
  DARK: "dark",
  AUTO: "auto",
  CONTRAST: "contrast",
});

/** @type {Readonly<Record<string, string>>} Published palette identifiers and the historical classic mark. */
export const FAVICON_PALETTES = Object.freeze({
  CLASSIC: "classic",
  ...Object.fromEntries(
    PALETTE_IDS.map((palette) => [palette.replaceAll("-", "_").toUpperCase(), palette])
  ),
});

const DEFAULT_FAVICON_PALETTE = DEFAULT_APPEARANCE.palette;
const FAVICON_ID = "app-favicon";
const PALETTE_ALIASES = Object.freeze({
  classic: "classic",
  primary: "classic",
  midnight: "midnight-gold",
  ocean: "ocean-steel",
  forest: "forest-moss",
  sunset: "sunset-ember",
  amethyst: "royal-plum",
  alt: "royal-plum",
  cyan: "graphite-cyan",
  slate: "desert-sage",
  rose: "rose-quartz",
});

export function getSystemTheme() {
  if (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return FAVICON_THEME_MODE.DARK;
  }

  return FAVICON_THEME_MODE.LIGHT;
}

export function getDocumentPalette() {
  if (typeof document === "undefined") return DEFAULT_FAVICON_PALETTE;

  return document.documentElement?.dataset?.palette || DEFAULT_FAVICON_PALETTE;
}

export function resolvePalette(palette = DEFAULT_FAVICON_PALETTE) {
  const normalized = String(palette || "")
    .trim()
    .toLowerCase();

  return PALETTE_IDS.includes(normalized)
    ? normalized
    : PALETTE_ALIASES[normalized] || DEFAULT_FAVICON_PALETTE;
}

export function resolveFaviconTheme(themeMode = FAVICON_THEME_MODE.AUTO) {
  if (themeMode === FAVICON_THEME_MODE.LIGHT) return FAVICON_THEME_MODE.LIGHT;
  if (themeMode === FAVICON_THEME_MODE.DARK) return FAVICON_THEME_MODE.DARK;
  if (themeMode === FAVICON_THEME_MODE.CONTRAST) return FAVICON_THEME_MODE.CONTRAST;

  return getSystemTheme();
}

function getOrCreateFaviconLink() {
  if (typeof document === "undefined") return null;

  let link = document.getElementById(FAVICON_ID);

  if (link instanceof HTMLLinkElement) {
    return link;
  }

  link = document.createElement("link");
  link.id = FAVICON_ID;
  link.rel = "icon";
  link.type = "image/png";
  document.head.appendChild(link);

  return link;
}

function pruneCompetingFaviconLinks(canonicalLink) {
  if (typeof document === "undefined" || !canonicalLink) return;

  document.head.querySelectorAll('link[rel~="icon"]').forEach((node) => {
    if (node instanceof HTMLLinkElement && node !== canonicalLink) {
      node.remove();
    }
  });
}

/**
 * Resolves the generated favicon for a published palette and effective color mode.
 * @param {string} [themeMode="auto"] - Light, dark, contrast, or automatic system mode.
 * @param {string} [palette] - Palette identifier or historical alias.
 * @returns {string} Same-origin PNG asset path.
 */
export function getFaviconPath(themeMode = FAVICON_THEME_MODE.AUTO, palette) {
  const resolvedTheme = resolveFaviconTheme(themeMode);
  const resolvedPalette = resolvePalette(palette || getDocumentPalette());
  const assetPalette =
    resolvedPalette === "classic" && resolvedTheme === "contrast"
      ? DEFAULT_FAVICON_PALETTE
      : resolvedPalette;
  return `/favicons/favicon-${assetPalette}-${resolvedTheme}.png`;
}

export function updateFavicon(themeMode = FAVICON_THEME_MODE.AUTO, palette) {
  const link = getOrCreateFaviconLink();

  if (!link) return;

  link.rel = "icon";
  link.type = "image/png";
  link.href = getFaviconPath(themeMode, palette);
  pruneCompetingFaviconLinks(link);
}

export function subscribeToSystemThemeChanges(onChange) {
  if (typeof window === "undefined" || !window.matchMedia || typeof onChange !== "function") {
    return () => {};
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => onChange();

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }

  if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(handler);
    return () => mediaQuery.removeListener(handler);
  }

  return () => {};
}

export function subscribeToPaletteChanges(onChange) {
  if (typeof document === "undefined" || typeof onChange !== "function") {
    return () => {};
  }

  const root = document.documentElement;

  if (typeof MutationObserver === "undefined") {
    return () => {};
  }

  const observer = new MutationObserver((mutations) => {
    const paletteChanged = mutations.some(
      (mutation) => mutation.type === "attributes" && mutation.attributeName === "data-palette"
    );

    if (paletteChanged) {
      onChange();
    }
  });

  observer.observe(root, {
    attributes: true,
    attributeFilter: ["data-palette"],
  });

  return () => observer.disconnect();
}
