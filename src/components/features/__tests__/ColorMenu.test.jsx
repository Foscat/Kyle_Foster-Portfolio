/**
 * @file src\components\features\ColorMenu\ColorMenu.test.jsx
 * @description src\components\features\ColorMenu\ColorMenu.test module.
 * @module src\components\features\ColorMenu\ColorMenu.test
 */

import { describe, it, expect, vi } from "vitest";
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
  it("applies high contrast override from the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open color settings/i }));
    await screen.findByRole("dialog", { name: /color settings/i });

    await user.click(screen.getByRole("switch", { name: /high contrast/i }));
    await user.click(screen.getByRole("button", { name: /apply color changes/i }));

    await waitFor(() => {
      expect(document.documentElement.dataset.a11yHighContrast).toBe("true");
      expect(document.body.dataset.mode).toBe("contrast");
    });
  });

  it("renders mode, UI style, layout style, and palette controls in the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open color settings/i }));
    await screen.findByRole("dialog", { name: /color settings/i });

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

    await user.click(screen.getByRole("button", { name: /open color settings/i }));
    await screen.findByRole("dialog", { name: /color settings/i });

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

    await user.click(screen.getByRole("button", { name: /open color settings/i }));
    await screen.findByRole("dialog", { name: /color settings/i });

    await user.selectOptions(screen.getByRole("combobox", { name: /ui style/i }), "neo-noir");

    expect(document.body.dataset.ui).toBe("neo-noir");
  });

  it("changes the active layout style from the color modal", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ColorMenu />);

    await user.click(screen.getByRole("button", { name: /open color settings/i }));
    await screen.findByRole("dialog", { name: /color settings/i });

    await user.selectOptions(screen.getByRole("combobox", { name: /layout style/i }), "maximalist");

    expect(document.body.dataset.layout).toBe("maximalist");
    expect(document.body.getAttribute("layout-style")).toBe("maximalist");
  });
});
