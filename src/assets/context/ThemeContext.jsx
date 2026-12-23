/**
 * @file ThemeContext.jsx
 * @description Validates and persists visitor preferences and applies them to the STE interface boundary.
 * @module assets/context/ThemeContext
 */

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useEffect,
  useState,
} from "react";
import { Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";
import {
  APPEARANCE_STORAGE_KEYS,
  DEFAULT_APPEARANCE,
  ICON_ASSET_BASE,
  LAYOUT_DENSITIES,
  LAYOUT_STYLES,
  PALETTE_IDS,
  SURFACE_LEVELS,
  THEME_MODES,
  UI_STYLES,
} from "../../../stesystem.config.js";

const ThemeContext = createContext(null);
const THEME_CYCLE_HOTKEY = "Alt+Shift+T";
const APPEARANCE_VERSION_KEY = "portfolio-appearance-version";
const APPEARANCE_VERSION = "2";
const LEGACY_DEFAULTS = [
  { theme: "dark", palette: "arctic-indigo", uiStyle: "cyberpunk", layoutStyle: "synthwave" },
  {
    theme: "light",
    palette: "midnight-gold",
    uiStyle: "technical-blueprint",
    layoutStyle: "technical-blueprint",
  },
];
const SUPPORTED = Object.freeze({
  theme: THEME_MODES,
  palette: PALETTE_IDS,
  uiStyle: UI_STYLES.map(({ id }) => id),
  layoutStyle: LAYOUT_STYLES.map(({ id }) => id),
  density: LAYOUT_DENSITIES,
  surfaceLevel: SURFACE_LEVELS,
});

/**
 * Restores valid saved preferences and migrates exact, unversioned former defaults.
 * A missing optional preference is treated as its former default for migration.
 * @returns {Object} Validated appearance preferences.
 */
function readAppearance() {
  const appearance = { ...DEFAULT_APPEARANCE };
  try {
    const saved = Object.fromEntries(
      Object.entries(APPEARANCE_STORAGE_KEYS).map(([key, storageKey]) => [
        key,
        window.localStorage.getItem(storageKey),
      ])
    );
    const hasLegacyDefault = LEGACY_DEFAULTS.some((previous) =>
      Object.entries(previous).every(([key, value]) => saved[key] === value)
    );
    if (
      window.localStorage.getItem(APPEARANCE_VERSION_KEY) === null &&
      hasLegacyDefault &&
      (saved.density === null || saved.density === "normal") &&
      (saved.surfaceLevel === null || saved.surfaceLevel === "2")
    ) {
      return appearance;
    }
    for (const [key, stored] of Object.entries(saved)) {
      const value = key === "surfaceLevel" ? Number(stored) : stored;
      if (SUPPORTED[key].includes(value)) appearance[key] = value;
    }
  } catch {
    // Restricted browser storage leaves the configured defaults usable.
  }
  return appearance;
}

/**
 * Advances a preference through the published choices.
 * @param {Array<string|number>} values - Allowed values in display order.
 * @param {string|number} current - Current selection.
 * @returns {string|number} Next selection.
 */
function nextChoice(values, current) {
  return values[(values.indexOf(current) + 1) % values.length];
}

/**
 * Portfolio appearance settings and controls.
 * @typedef {Object} ThemeContextValue
 * @property {string} theme - Selected light or dark mode.
 * @property {string} effectiveMode - Actual mode after applying accessibility preferences.
 * @property {string} palette - Published color theme.
 * @property {string} uiStyle - Published visual preset.
 * @property {string} layoutStyle - Published layout personality.
 * @property {string} density - Layout spacing density.
 * @property {number} surfaceLevel - Default elevation for ordinary interactive controls.
 * @property {Function} setTheme - Changes the selected mode.
 * @property {Function} setPalette - Changes the palette.
 * @property {Function} setUiStyle - Changes the visual preset.
 * @property {Function} setLayoutStyle - Changes the layout personality.
 * @property {Function} setDensity - Changes the layout density.
 * @property {Function} setSurfaceLevel - Changes ordinary interactive control elevation.
 * @property {Function} resetAppearance - Restores the configured appearance defaults.
 * @property {Function} toggleTheme - Cycles light and dark mode.
 * @property {Function} togglePalette - Cycles the published palettes.
 * @property {Function} toggleUiStyle - Cycles the published visual presets.
 * @property {Function} toggleLayoutStyle - Cycles the published layout personalities.
 * @property {Array<string>} palettes - Published palette identifiers.
 * @property {Array<string>} uiStyles - Published visual preset identifiers.
 * @property {Array<string>} layoutStyles - Published layout personality identifiers.
 */

/**
 * Applies the appearance configuration to the document and shared React layout and icon context.
 * Control artwork inherits the semantic foreground and a readable default size.
 * Standalone illustrations may select their themed artwork explicitly.
 * @param {Object} props - Provider props.
 * @param {React.ReactNode} props.children - Portfolio content.
 * @returns {JSX.Element} The configured interface boundary.
 */
export function ThemeProvider({ children }) {
  const { highContrast } = useResponsive();
  const [appearance, setAppearance] = useState(readAppearance);
  const { theme, palette, uiStyle, layoutStyle, density, surfaceLevel } = appearance;
  const effectiveMode = highContrast ? "contrast" : theme;

  const setPreference = useCallback((key, next) => {
    setAppearance((previous) => {
      try {
        const value = typeof next === "function" ? next(previous[key]) : next;
        if (!SUPPORTED[key].includes(value) || value === previous[key]) return previous;
        return { ...previous, [key]: value };
      } catch {
        return previous;
      }
    });
  }, []);

  const setTheme = useCallback((next) => setPreference("theme", next), [setPreference]);
  const setPalette = useCallback((next) => setPreference("palette", next), [setPreference]);
  const setUiStyle = useCallback((next) => setPreference("uiStyle", next), [setPreference]);
  const setLayoutStyle = useCallback((next) => setPreference("layoutStyle", next), [setPreference]);
  const setDensity = useCallback((next) => setPreference("density", next), [setPreference]);
  const setSurfaceLevel = useCallback(
    (next) => setPreference("surfaceLevel", next),
    [setPreference]
  );
  const resetAppearance = useCallback(() => setAppearance({ ...DEFAULT_APPEARANCE }), []);
  const toggleTheme = useCallback(
    () => setTheme((value) => nextChoice(THEME_MODES, value)),
    [setTheme]
  );
  const togglePalette = useCallback(
    () => setPalette((value) => nextChoice(PALETTE_IDS, value)),
    [setPalette]
  );
  const toggleUiStyle = useCallback(
    () => setUiStyle((value) => nextChoice(SUPPORTED.uiStyle, value)),
    [setUiStyle]
  );
  const toggleLayoutStyle = useCallback(
    () => setLayoutStyle((value) => nextChoice(SUPPORTED.layoutStyle, value)),
    [setLayoutStyle]
  );

  useLayoutEffect(() => {
    if (typeof document === "undefined") return;
    // Both global document paint and the React layout use the same canonical STE attributes.
    for (const element of [document.documentElement, document.body]) {
      if (!element) continue;
      element.dataset.theme = palette;
      element.dataset.mode = effectiveMode;
      element.dataset.ui = uiStyle;
      element.dataset.palette = palette;
      element.dataset.lyLayout = layoutStyle;
      element.dataset.lyDensity = density;
      element.dataset.layout = layoutStyle;
      element.setAttribute("layout-style", layoutStyle);
    }
    document.body?.classList.add("ly-root");
    try {
      for (const [key, storageKey] of Object.entries(APPEARANCE_STORAGE_KEYS)) {
        window.localStorage.setItem(storageKey, String(appearance[key]));
      }
      window.localStorage.setItem(APPEARANCE_VERSION_KEY, APPEARANCE_VERSION);
    } catch {
      // Appearance continues to work in memory when persistence is unavailable.
    }
  }, [appearance, density, effectiveMode, layoutStyle, palette, uiStyle]);

  useEffect(() => {
    const handleThemeCycleHotkey = (event) => {
      const target = event.target;
      if (
        event.defaultPrevented ||
        (target instanceof HTMLElement &&
          (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)))
      )
        return;
      if (
        !event.altKey ||
        !event.shiftKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.key.toLowerCase() !== "t"
      )
        return;
      event.preventDefault();
      toggleTheme();
    };
    window.addEventListener("keydown", handleThemeCycleHotkey);
    return () => window.removeEventListener("keydown", handleThemeCycleHotkey);
  }, [toggleTheme]);

  return (
    <ThemeContext.Provider
      value={{
        ...appearance,
        effectiveMode,
        setTheme,
        setPalette,
        setUiStyle,
        setLayoutStyle,
        setDensity,
        setSurfaceLevel,
        resetAppearance,
        toggleTheme,
        togglePalette,
        toggleUiStyle,
        toggleLayoutStyle,
        palettes: PALETTE_IDS,
        uiStyles: SUPPORTED.uiStyle,
        layoutStyles: SUPPORTED.layoutStyle,
      }}
    >
      <Layout
        preset={uiStyle}
        theme={palette}
        mode={effectiveMode}
        personality={layoutStyle}
        density={density}
        iconAssetBase={ICON_ASSET_BASE}
        iconVariant="monochrome"
        iconSize="1.5rem"
        className="portfolio-interface"
      >
        {children}
      </Layout>
    </ThemeContext.Provider>
  );
}

/**
 * Returns the active portfolio appearance preferences and their validated setters.
 * @returns {ThemeContextValue} Appearance provider value.
 * @throws {Error} When called outside the appearance provider.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}

/**
 * Returns the inherited elevation for ordinary interactive controls.
 * @returns {number} Configured depth, or the portfolio default for standalone primitives.
 */
export function useSurfaceLevel() {
  return useContext(ThemeContext)?.surfaceLevel ?? DEFAULT_APPEARANCE.surfaceLevel;
}

/**
 * Resolve the published button styling for an action rendered as a native link.
 * @param {boolean} [iconOnly=false] - Select the icon-button composition when the action has no text.
 * @returns {string|undefined} The active preset's authored button class.
 */
export function useButtonPresetClass(iconOnly = false) {
  const style = useContext(ThemeContext)?.uiStyle;
  const prefix = UI_STYLES.find(({ id }) => id === style)?.prefix;
  return prefix ? `${prefix}-${iconOnly ? "icon-button" : "button"}` : undefined;
}

export { THEME_CYCLE_HOTKEY };
