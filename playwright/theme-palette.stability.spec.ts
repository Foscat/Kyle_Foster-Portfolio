/**
 * @file playwright\theme-palette.stability.spec.ts
 * @description Regressions for repeated theme, UI style, and palette switching.
 * @module playwright/theme-palette-stability
 */

import { test, expect } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || process.env.BASE_URL || "http://localhost:5173";
const toUrl = (path: string) =>
  path.startsWith("http") ? path : new URL(path, BASE_URL).toString();

test.describe("Theme, UI Style, and Palette Stability", () => {
  test("does not crash while repeatedly switching theme, UI style, and palette", async ({
    page,
  }) => {
    test.setTimeout(90_000);

    const runtimeErrors: string[] = [];
    page.on("pageerror", (err) => runtimeErrors.push(String(err)));

    await page.setViewportSize({ width: 1280, height: 720 });
    await preparePageForStableTests(page, { theme: "dark" });
    await page.goto(toUrl("/"));
    await stabilizePage(page, { theme: "dark" });

    await page.getByRole("button", { name: "Open website navigation" }).click();
    await expect(page.getByRole("dialog", { name: "Website Navigation" })).toBeVisible();
    const colorSettingsTrigger = page.getByRole("button", { name: /open color settings/i }).first();
    await expect(colorSettingsTrigger).toBeVisible();
    await colorSettingsTrigger.click();

    const colorSettingsModal = page.getByRole("dialog", { name: /color settings/i });
    await expect(colorSettingsModal).toBeVisible();

    const lightThemeButton = colorSettingsModal
      .getByRole("button", { name: /light theme/i })
      .first();
    const darkThemeButton = colorSettingsModal.getByRole("button", { name: /dark theme/i }).first();
    const uiStyleSelect = colorSettingsModal.getByRole("combobox", { name: /ui style/i });
    const paletteSelect = colorSettingsModal.getByRole("combobox", { name: /color palette/i });

    await expect(lightThemeButton).toBeVisible();
    await expect(darkThemeButton).toBeVisible();
    await expect(uiStyleSelect).toBeVisible();
    await expect(paletteSelect).toBeVisible();

    const uiStyleValues = await uiStyleSelect.locator("option").evaluateAll((options) =>
      options
        .map((option) => option.getAttribute("value") || "")
        .map((value) => value.trim())
        .filter(Boolean)
    );
    const paletteValues = await paletteSelect.locator("option").evaluateAll((options) =>
      options
        .map((option) => option.getAttribute("value") || "")
        .map((value) => value.trim())
        .filter(Boolean)
    );

    expect(uiStyleValues).toHaveLength(20);
    expect(paletteValues).toHaveLength(25);
    const layoutSelect = colorSettingsModal.getByRole("combobox", { name: /layout style/i });
    const densitySelect = colorSettingsModal.getByRole("combobox", { name: /layout density/i });
    const surfaceSelect = colorSettingsModal.getByRole("combobox", { name: /surface level/i });
    const layoutValues = await layoutSelect
      .locator("option")
      .evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value));
    expect(layoutValues).toHaveLength(20);
    await expect(densitySelect.locator("option")).toHaveCount(3);
    await expect(surfaceSelect.locator("option")).toHaveCount(3);

    await lightThemeButton.click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.dataset.mode || ""))
      .toBe("light");

    const verifyPalettes = async (mode: "light" | "dark" | "contrast") => {
      for (const palette of paletteValues) {
        await paletteSelect.selectOption(palette);
        await expect
          .poll(() => page.evaluate(() => document.documentElement.dataset.theme))
          .toBe(palette);
        await expect(page.locator("#app-favicon")).toHaveAttribute(
          "href",
          `/favicons/favicon-${palette}-${mode}.png`
        );
      }
    };
    await verifyPalettes("light");

    for (const uiStyle of uiStyleValues) {
      await uiStyleSelect.selectOption(uiStyle);
      await expect.poll(() => page.evaluate(() => document.body.dataset.ui || "")).toBe(uiStyle);
    }

    await darkThemeButton.click();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.dataset.mode || ""))
      .toBe("dark");
    await verifyPalettes("dark");

    for (const layout of layoutValues) {
      await layoutSelect.selectOption(layout);
      await expect.poll(() => page.evaluate(() => document.body.dataset.lyLayout)).toBe(layout);
    }
    await densitySelect.selectOption("compact");
    await surfaceSelect.selectOption("3");
    await expect.poll(() => page.evaluate(() => document.body.dataset.lyDensity)).toBe("compact");
    const highContrast = colorSettingsModal.getByRole("switch", { name: "High contrast" });
    await highContrast.focus();
    await highContrast.press("Space");
    await expect(highContrast).toBeChecked();
    await colorSettingsModal.getByRole("button", { name: "Apply color changes" }).click();
    await expect.poll(() => page.evaluate(() => document.body.dataset.mode)).toBe("contrast");
    await colorSettingsTrigger.click();
    await verifyPalettes("contrast");
    await page.reload();
    await expect.poll(() => page.evaluate(() => document.body.dataset.mode)).toBe("contrast");
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem("portfolio-surface-level")))
      .toBe("3");
    await expect(page.locator("main")).toBeVisible();
    expect(runtimeErrors, runtimeErrors.join("\n\n")).toHaveLength(0);
  });
});
