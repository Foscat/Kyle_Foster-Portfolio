/**
 * @file ThemeContext.test.jsx
 * @description Regression tests for ThemeContext runtime safety and input validation.
 * @module assets/context/ThemeContext.test
 */

import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "tests/renderWithProviders";
import { useTheme } from "./ThemeContext";

function ThemeContextProbe() {
  const {
    theme,
    setTheme,
    palette,
    setPalette,
    palettes,
    uiStyle,
    setUiStyle,
    uiStyles,
    layoutStyle,
    setLayoutStyle,
    layoutStyles,
    density,
    setDensity,
    surfaceLevel,
    setSurfaceLevel,
    resetAppearance,
  } = useTheme();

  return (
    <div>
      <p data-testid="theme-value">{theme}</p>
      <p data-testid="palette-value">{palette}</p>
      <p data-testid="palette-options">{palettes.join(",")}</p>
      <p data-testid="ui-style-value">{uiStyle}</p>
      <p data-testid="ui-style-options">{uiStyles.join(",")}</p>
      <p data-testid="layout-style-value">{layoutStyle}</p>
      <p data-testid="layout-style-options">{layoutStyles.join(",")}</p>
      <p data-testid="density-value">{density}</p>
      <p data-testid="surface-level-value">{surfaceLevel}</p>
      <button type="button" onClick={() => setDensity("compact")}>
        Set compact density
      </button>
      <button type="button" onClick={() => setSurfaceLevel(3)}>
        Set floating surfaces
      </button>
      <button type="button" onClick={resetAppearance}>
        Reset appearance
      </button>
      <button type="button" onClick={() => setTheme("light")}>
        Set light theme
      </button>
      <button type="button" onClick={() => setTheme("invalid-theme")}>
        Set invalid theme
      </button>
      <button type="button" onClick={() => setUiStyle("cyberpunk")}>
        Set cyberpunk UI style
      </button>
      <button type="button" onClick={() => setUiStyle("neo-noir")}>
        Set Neo-Noir UI style
      </button>
      <button type="button" onClick={() => setPalette("electric-noir")}>
        Set Electric Noir palette
      </button>
      <button type="button" onClick={() => setUiStyle("invalid-style")}>
        Set invalid UI style
      </button>
      <button type="button" onClick={() => setLayoutStyle("maximalist")}>
        Set maximalist layout style
      </button>
      <button type="button" onClick={() => setLayoutStyle("synthwave")}>
        Set synthwave layout style
      </button>
      <button type="button" onClick={() => setLayoutStyle("invalid-layout")}>
        Set invalid layout style
      </button>
    </div>
  );
}

describe("ThemeContext", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
    delete document.documentElement.dataset.ui;
    delete document.documentElement.dataset.layout;
    delete document.documentElement.dataset.lyLayout;
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.mode;
    delete document.documentElement.dataset.palette;
    document.documentElement.removeAttribute("layout-style");
    delete document.body.dataset.ui;
    delete document.body.dataset.layout;
    delete document.body.dataset.lyLayout;
    delete document.body.dataset.theme;
    delete document.body.dataset.mode;
    document.body.classList.remove("ly-root");
    document.body.removeAttribute("layout-style");
  });

  test("falls back to the configured dark theme when storage read fails", async () => {
    window.localStorage.setItem("portfolio-theme", "light");
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage read blocked");
    });

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
  });

  test("starts with the approved Midnight Gold dark appearance", () => {
    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(screen.getByTestId("palette-value")).toHaveTextContent("midnight-gold");
    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("technical-blueprint");
    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("technical-blueprint");
    expect(screen.getByTestId("density-value")).toHaveTextContent("normal");
    expect(screen.getByTestId("surface-level-value")).toHaveTextContent("2");
    expect(document.documentElement.dataset.theme).toBe("midnight-gold");
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(document.documentElement.dataset.ui).toBe("technical-blueprint");
    expect(document.documentElement.dataset.lyLayout).toBe("technical-blueprint");
    expect(document.documentElement.dataset.lyDensity).toBe("normal");
  });

  test.each([
    ["dark", "arctic-indigo", "cyberpunk", "synthwave"],
    ["light", "midnight-gold", "technical-blueprint", "technical-blueprint"],
  ])("migrates the previous default %s/%s/%s/%s once", (mode, palette, ui, layout) => {
    window.localStorage.setItem("portfolio-theme", mode);
    window.localStorage.setItem("portfolio-palette", palette);
    window.localStorage.setItem("portfolio-ui-style", ui);
    window.localStorage.setItem("portfolio-layout-style", layout);

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    expect(screen.getByTestId("palette-value")).toHaveTextContent("midnight-gold");
    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("technical-blueprint");
    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("technical-blueprint");
    expect(window.localStorage.getItem("portfolio-appearance-version")).toBe("2");
  });

  test.each([
    ["portfolio-layout-density", "compact"],
    ["portfolio-appearance-version", "2"],
  ])("preserves a saved light appearance with %s", (key, value) => {
    window.localStorage.setItem("portfolio-theme", "light");
    window.localStorage.setItem("portfolio-palette", "midnight-gold");
    window.localStorage.setItem("portfolio-ui-style", "technical-blueprint");
    window.localStorage.setItem("portfolio-layout-style", "technical-blueprint");
    window.localStorage.setItem(key, value);

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");
    expect(window.localStorage.getItem(key)).toBe(value);
  });

  test("restores saved preferences, persists new controls, and resets the appearance", async () => {
    window.localStorage.setItem("portfolio-theme", "dark");
    window.localStorage.setItem("portfolio-palette", "walnut-clay");
    window.localStorage.setItem("portfolio-ui-style", "clay");
    window.localStorage.setItem("portfolio-layout-style", "editorial");
    const user = userEvent.setup();
    renderWithProviders(<ThemeContextProbe />);
    expect(document.documentElement.dataset.theme).toBe("walnut-clay");
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(document.documentElement.dataset.lyLayout).toBe("editorial");
    await user.click(screen.getByRole("button", { name: "Set compact density" }));
    await user.click(screen.getByRole("button", { name: "Set floating surfaces" }));
    expect(document.documentElement.dataset.lyDensity).toBe("compact");
    expect(window.localStorage.getItem("portfolio-layout-density")).toBe("compact");
    expect(window.localStorage.getItem("portfolio-surface-level")).toBe("3");
    await user.click(screen.getByRole("button", { name: "Reset appearance" }));
    expect(document.documentElement.dataset.theme).toBe("midnight-gold");
    expect(document.documentElement.dataset.mode).toBe("dark");
    expect(document.documentElement.dataset.lyDensity).toBe("normal");
    expect(screen.getByTestId("surface-level-value")).toHaveTextContent("2");
  });

  test("exposes every ui-style-kit-css 2.9.0 style and palette", () => {
    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("ui-style-options")).toHaveTextContent(
      "minimal-saas,bento,maximalist,bauhaus,tactile,neumorphism,retrofuturism,brutalism,cyberpunk,y2k,retro-glass,editorial-luxe,organic-modern,industrial-utility,technical-blueprint,art-deco,clay,data-terminal,paper-editorial,neo-noir"
    );
    expect(screen.getByTestId("palette-options")).toHaveTextContent(
      "midnight-gold,ocean-steel,forest-moss,sunset-ember,royal-plum,graphite-cyan,desert-sage,rose-quartz,cyber-lime,arctic-indigo,chrome-navy,recycled-emerald,industrial-orange,performance-red,heritage-brass,service-blue-red,newsprint-crimson,foundry-amber,soft-orchid,electric-noir,signal-yellow,botanical-green,cobalt-electric,stone-graphite,walnut-clay"
    );
  });

  test("ignores invalid theme updates", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
    await user.click(screen.getByRole("button", { name: /set invalid theme/i }));
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
  });

  test("applies a published UI style and palette to package-owned data attributes", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("technical-blueprint");
    expect(document.documentElement.dataset.ui).toBe("technical-blueprint");
    expect(document.body.dataset.ui).toBe("technical-blueprint");

    await user.click(screen.getByRole("button", { name: /set neo-noir ui style/i }));
    await user.click(screen.getByRole("button", { name: /set electric noir palette/i }));

    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("neo-noir");
    expect(screen.getByTestId("palette-value")).toHaveTextContent("electric-noir");
    expect(document.documentElement.dataset.ui).toBe("neo-noir");
    expect(document.documentElement.dataset.palette).toBe("electric-noir");
    expect(document.body.dataset.ui).toBe("neo-noir");
    expect(document.body.dataset.theme).toBe("electric-noir");
    await waitFor(() => {
      expect(window.localStorage.getItem("portfolio-ui-style")).toBe("neo-noir");
      expect(window.localStorage.getItem("portfolio-palette")).toBe("electric-noir");
    });
  });

  test("applies supported layout style changes to layout-style-css attributes", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("technical-blueprint");
    expect(document.documentElement.dataset.layout).toBe("technical-blueprint");
    expect(document.documentElement.dataset.lyLayout).toBe("technical-blueprint");
    expect(document.body.dataset.layout).toBe("technical-blueprint");
    expect(document.body.dataset.lyLayout).toBe("technical-blueprint");
    expect(document.body.getAttribute("layout-style")).toBe("technical-blueprint");
    expect(document.body).toHaveClass("ly-root");

    await user.click(screen.getByRole("button", { name: /set maximalist layout style/i }));

    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("maximalist");
    expect(document.documentElement.dataset.layout).toBe("maximalist");
    expect(document.documentElement.dataset.lyLayout).toBe("maximalist");
    expect(document.body.dataset.layout).toBe("maximalist");
    expect(document.body.dataset.lyLayout).toBe("maximalist");
    expect(document.body.getAttribute("layout-style")).toBe("maximalist");
    await waitFor(() => {
      expect(window.localStorage.getItem("portfolio-layout-style")).toBe("maximalist");
    });
  });

  test("exposes layout-style-css 3.2.3 layout styles", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("layout-style-options")).toHaveTextContent(
      "minimal-saas,bento,maximalist,bauhaus,tactile,neumorphism,retrofuturism,brutalism,cyberpunk,y2k,retro-glass,f-pattern,z-pattern,split-screen,mondrian,synthwave,technical-blueprint,data-terminal,industrial-hmi,editorial"
    );

    await user.click(screen.getByRole("button", { name: /set synthwave layout style/i }));

    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("synthwave");
    expect(document.documentElement.dataset.layout).toBe("synthwave");
    expect(document.documentElement.dataset.lyLayout).toBe("synthwave");
    expect(document.body.dataset.layout).toBe("synthwave");
    expect(document.body.dataset.lyLayout).toBe("synthwave");
    expect(document.body.getAttribute("layout-style")).toBe("synthwave");
  });

  test("uses package-owned palette roles instead of inline palette custom properties", async () => {
    renderWithProviders(<ThemeContextProbe />);

    expect(document.documentElement.dataset.palette).toBe("midnight-gold");
    expect(document.body.dataset.theme).toBe("midnight-gold");
    expect(document.body.dataset.mode).toBe("dark");
    expect(document.documentElement.style.getPropertyValue("--bg")).toBe("");
    expect(document.documentElement.style.getPropertyValue("--bg-rgb")).toBe("");
    expect(document.documentElement.style.getPropertyValue("--primary")).toBe("");
    expect(document.documentElement.style.getPropertyValue("--usk-bg-rgb")).toBe("");
  });

  test("ignores invalid UI style updates", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("technical-blueprint");
    await user.click(screen.getByRole("button", { name: /set invalid ui style/i }));
    expect(screen.getByTestId("ui-style-value")).toHaveTextContent("technical-blueprint");
  });

  test("ignores invalid layout style updates", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("technical-blueprint");
    await user.click(screen.getByRole("button", { name: /set invalid layout style/i }));
    expect(screen.getByTestId("layout-style-value")).toHaveTextContent("technical-blueprint");
  });

  test("applies theme changes even when storage writes fail", async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage write blocked");
    });

    renderWithProviders(<ThemeContextProbe />);

    await user.click(screen.getByRole("button", { name: /set light theme/i }));
    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");
    expect(document.documentElement.dataset.mode).toBe("light");
  });

  test("cycles theme with Alt+Shift+T hotkey", async () => {
    renderWithProviders(<ThemeContextProbe />);

    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");

    fireEvent.keyDown(window, { key: "T", altKey: true, shiftKey: true });
    expect(screen.getByTestId("theme-value")).toHaveTextContent("light");

    fireEvent.keyDown(window, { key: "T", altKey: true, shiftKey: true });
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
  });

  test("ignores theme hotkey while typing in editable controls", async () => {
    renderWithProviders(
      <div>
        <ThemeContextProbe />
        <input aria-label="note" />
      </div>
    );

    const input = screen.getByRole("textbox", { name: /note/i });
    input.focus();

    fireEvent.keyDown(input, { key: "T", altKey: true, shiftKey: true });
    expect(screen.getByTestId("theme-value")).toHaveTextContent("dark");
  });
});
