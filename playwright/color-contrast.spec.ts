/**
 * @file color-contrast.spec.ts
 * @description Rendered regressions for the previously unreadable cyberpunk controls.
 * @module playwright/color-contrast.spec
 */
import { expect, test, type Page } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

/**
 * Open the real appearance modal through website navigation.
 * @param page - Active browser page.
 * @returns The visible color settings dialog.
 */
async function openAppearance(page: Page) {
  await page.getByRole("button", { name: "Open website navigation" }).click();
  await page
    .getByRole("dialog", { name: "Website Navigation" })
    .getByRole("button", { name: "Open color settings" })
    .click();
  const modal = page.getByRole("dialog", { name: "Color Settings" });
  await expect(modal).toBeVisible();
  return modal;
}

test("keeps the actual high-risk controls readable and its footer reachable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto("/");
  await stabilizePage(page, { theme: "dark" });
  const modal = await openAppearance(page);
  await modal.getByRole("combobox", { name: "UI style" }).selectOption("cyberpunk");
  await modal.getByRole("combobox", { name: "Color palette" }).selectOption("arctic-indigo");
  await expect(modal.getByRole("button", { name: "Close color settings" })).toBeInViewport();

  const results = await modal.locator("select").evaluateAll((elements) => {
    function rgb(value: string) {
      const parts = value
        .match(/^rgba?\(([^)]+)\)$/u)?.[1]
        .replace("/", " ")
        .split(/[,\s]+/u)
        .filter(Boolean)
        .map(Number);
      const srgb = value.match(
        /^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)$/u
      );
      if (srgb)
        return [
          Number(srgb[1]) * 255,
          Number(srgb[2]) * 255,
          Number(srgb[3]) * 255,
          Number(srgb[4] ?? 1),
        ];
      return parts && [parts[0], parts[1], parts[2], parts[3] ?? 1];
    }
    function blend(front: number[], back: number[]) {
      return [0, 1, 2]
        .map((index) => front[index] * front[3] + back[index] * (1 - front[3]))
        .concat(1);
    }
    function luminance(color: number[]) {
      return color
        .slice(0, 3)
        .map((number) => {
          const channel = number / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        })
        .reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0);
    }
    return elements.map((element) => {
      const chain = [];
      for (let parent: Element | null = element; parent; parent = parent.parentElement)
        chain.push(parent);
      const bg = chain.reverse().reduce(
        (color, node) => {
          const next = rgb(getComputedStyle(node).backgroundColor);
          return next ? blend(next, color) : color;
        },
        [255, 255, 255, 1]
      );
      const fg = rgb(getComputedStyle(element).color)!;
      const values = [luminance(blend(fg, bg)), luminance(bg)].sort((a, b) => b - a);
      return {
        name: element.getAttribute("aria-label"),
        ratio: (values[0] + 0.05) / (values[1] + 0.05),
      };
    });
  });
  expect(results).toHaveLength(5);
  expect(
    results.filter(({ ratio }) => ratio < 4.5),
    JSON.stringify(results)
  ).toEqual([]);
  await modal.getByRole("button", { name: "Close color settings" }).click();
  await expect(modal).not.toBeVisible();
});
