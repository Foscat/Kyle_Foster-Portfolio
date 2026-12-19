/**
 * @file src\components\features\ColorMenu\ColorMenu.test.jsx
 * @description src\components\features\ColorMenu\ColorMenu.test module.
 * @module src\components\features\ColorMenu\ColorMenu.test
 */

import { beforeEach, describe, it, expect, vi } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import renderWithProviders from "tests/renderWithProviders";
import ColorMenu from "../ColorMenu";

vi.mock("components/ui/Btn", () => ({
  default: ({ onClick, ariaLabel, text, disabled }) => (
    <button type="button" aria-label={ariaLabel} onClick={onClick} disabled={disabled}>
      {text || ariaLabel}
    </button>
  ),
}));

describe("ColorMenu", () => {
  beforeEach(() => window.localStorage.clear());
  it("applies high contrast override from the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open theme settings/i }));
    await screen.findByRole("dialog", { name: /appearance settings/i });

    await user.click(screen.getByRole("switch", { name: /high contrast/i }));
    await user.click(screen.getByRole("button", { name: /apply contrast/i }));

    await waitFor(() => {
      expect(document.documentElement.dataset.a11yHighContrast).toBe("true");
      expect(document.body.dataset.mode).toBe("contrast");
    });
  });

  it("renders mode, UI style, layout style, and palette controls in the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open theme settings/i }));
    await screen.findByRole("dialog", { name: /appearance settings/i });

    expect(screen.getByRole("heading", { name: /theme mode/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /light theme/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /dark theme/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /ui style/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /layout style/i })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /synthwave/i })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /color palette/i })).toBeInTheDocument();
  });

  it("offers the complete published appearance catalog", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open theme settings/i }));
    await screen.findByRole("dialog", { name: /appearance settings/i });

    const uiStyleSelector = screen.getByRole("combobox", { name: /ui style/i });
    const paletteSelector = screen.getByRole("combobox", { name: /color palette/i });
    const layoutSelector = screen.getByRole("combobox", { name: /layout style/i });

    expect(within(uiStyleSelector).getAllByRole("option")).toHaveLength(20);
    expect(within(uiStyleSelector).getByRole("option", { name: /editorial lux/i })).toBeVisible();
    expect(within(uiStyleSelector).getByRole("option", { name: /neo-noir/i })).toBeVisible();
    expect(within(paletteSelector).getAllByRole("option")).toHaveLength(25);
    expect(within(paletteSelector).getByRole("option", { name: /chrome navy/i })).toBeVisible();
    expect(within(paletteSelector).getByRole("option", { name: /electric noir/i })).toBeVisible();
    expect(within(paletteSelector).getByRole("option", { name: /walnut clay/i })).toBeVisible();
    expect(within(layoutSelector).getAllByRole("option")).toHaveLength(20);
    expect(within(layoutSelector).getByRole("option", { name: /industrial hmi/i })).toBeVisible();
    expect(
      within(screen.getByRole("combobox", { name: /layout density/i })).getAllByRole("option")
    ).toHaveLength(3);
    expect(
      within(screen.getByRole("combobox", { name: /surface level/i })).getAllByRole("option")
    ).toHaveLength(3);
  });

  it("changes the active UI style from the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open theme settings/i }));
    await screen.findByRole("dialog", { name: /appearance settings/i });

    await user.selectOptions(screen.getByRole("combobox", { name: /ui style/i }), "neo-noir");

    expect(document.body.dataset.ui).toBe("neo-noir");
  });

  it("changes the active layout style from the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open theme settings/i }));
    await screen.findByRole("dialog", { name: /appearance settings/i });

    await user.selectOptions(screen.getByRole("combobox", { name: /layout style/i }), "maximalist");

    expect(document.body.dataset.layout).toBe("maximalist");
    expect(document.body.getAttribute("layout-style")).toBe("maximalist");
  });

  it("resets appearance to the midnight default and preserves the separate contrast override", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);
    await user.click(screen.getByRole("button", { name: "Open theme settings" }));
    await screen.findByRole("dialog", { name: "Appearance settings" });
    await user.click(screen.getByRole("switch", { name: "High contrast" }));
    await user.click(screen.getByRole("button", { name: "Apply contrast" }));
    await user.click(screen.getByRole("button", { name: "Open theme settings" }));
    const modal = await screen.findByRole("dialog", { name: "Appearance settings" });
    await user.click(within(modal).getByRole("button", { name: "Light theme" }));
    await user.selectOptions(
      within(modal).getByRole("combobox", { name: "Color palette" }),
      "desert-sage"
    );
    await user.selectOptions(
      within(modal).getByRole("combobox", { name: "Layout density" }),
      "compact"
    );
    await user.click(within(modal).getByRole("button", { name: "Reset to default" }));
    expect(document.documentElement.dataset.mode).toBe("contrast");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
    expect(within(modal).getByRole("button", { name: "Dark theme" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(document.documentElement.dataset.theme).toBe("midnight-gold");
    expect(document.documentElement.dataset.lyDensity).toBe("normal");
  });
});
