/**
 * @file color-contrast.spec.ts
 * @description Rendered regressions for STE control contrast, gradient paint, and readable icon dimensions.
 * @module playwright/color-contrast.spec
 */
import { expect, test, type Locator, type Page } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";
import { measureRenderedIcons } from "./utils/renderedIconContrast";

/**
 * Open the real appearance modal through website navigation.
 * @param page - Active browser page.
 * @returns The visible color settings dialog.
 */
async function openAppearance(page: Page) {
  await page.getByRole("button", { name: "Open website navigation" }).click();
  await page
    .getByRole("dialog", { name: "Website Navigation" })
    .getByRole("button", { name: "Open theme settings" })
    .click();
  const modal = page.getByRole("dialog", { name: "Appearance settings" });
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
  await expect(modal.getByRole("button", { name: "Close appearance settings" })).toBeInViewport();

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
  await modal.getByRole("button", { name: "Close appearance settings" }).click();
  await expect(modal).not.toBeVisible();
});

test("keeps the default theme controls visible and their hover tooltips outside normal flow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const header = page.getByTestId("unified-navigation");
  const theme = header.getByRole("button", { name: "Open theme settings" });
  const mode = header.getByRole("button", { name: /switch to light mode/i });
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(7, 17, 31)");
  await expect(theme).toHaveText("Theme");
  await expect(mode).toHaveText("Dark");
  const before = await header.boundingBox();
  await theme.hover();
  const tooltip = page.getByRole("tooltip", { name: "Theme and layout settings" });
  await expect(tooltip).toBeVisible();
  await expect(tooltip).toBeInViewport();
  await expect(tooltip).toHaveCSS("position", "absolute");
  expect(await header.boundingBox()).toEqual(before);
  await theme.focus();
  await theme.press("Escape");
  await expect(tooltip).toBeHidden();
  await mode.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await header.getByRole("button", { name: /switch to dark mode/i }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
});

test("uses readable SVG artwork on the filled return-to-top action across reported palettes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto("/");
  await stabilizePage(page, { theme: "dark" });
  const cases = [
    { palette: "desert-sage", preset: "editorial-luxe" },
    { palette: "arctic-indigo", preset: "cyberpunk" },
    { palette: "midnight-gold", preset: "technical-blueprint" },
  ];
  for (const { palette, preset } of cases) {
    await page
      .getByTestId("unified-navigation")
      .getByRole("button", { name: "Open theme settings" })
      .click();
    const modal = page.getByRole("dialog", { name: "Appearance settings" });
    await modal.getByRole("combobox", { name: "Color palette" }).selectOption(palette);
    await modal.getByRole("combobox", { name: "UI style" }).selectOption(preset);
    await modal.getByRole("button", { name: "Close appearance settings" }).click();
    await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
    const back = page.getByRole("button", { name: "Back to top" });
    await expect(back).toBeVisible();
    await expect(back.locator("usk-icon")).toHaveAttribute("variant", "monochrome");
    await expect
      .poll(() =>
        back
          .locator("usk-icon")
          .evaluate(
            (icon) => icon.shadowRoot?.querySelectorAll("path, line, polyline, circle").length || 0
          )
      )
      .toBeGreaterThan(0);
    const contrast = await back.evaluate((button) => {
      const context = document.createElement("canvas").getContext("2d")!;
      const luminance = (paint: string) => {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = paint;
        context.fillRect(0, 0, 1, 1);
        const pixels = context.getImageData(0, 0, 1, 1).data;
        return [0.2126, 0.7152, 0.0722].reduce((total, weight, index) => {
          const channel = pixels[index] / 255;
          return (
            total +
            weight * (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
          );
        }, 0);
      };
      const background = luminance(getComputedStyle(button).backgroundColor);
      const svg = button.querySelector("usk-icon")?.shadowRoot;
      const paints = Array.from(
        svg?.querySelectorAll("path, line, polyline, circle") || []
      ).flatMap((path) => {
        const style = getComputedStyle(path);
        return [style.stroke, style.fill].filter((paint) => paint !== "none");
      });
      return paints.map((paint) => {
        const ink = luminance(paint);
        return (Math.max(ink, background) + 0.05) / (Math.min(ink, background) + 0.05);
      });
    });
    expect(contrast.length, `${palette}/${preset} actual SVG paint`).toBeGreaterThan(0);
    expect(
      Math.min(...contrast),
      `${palette}/${preset} actual icon contrast`
    ).toBeGreaterThanOrEqual(3);
    await back.hover();
    await expect(page.getByRole("tooltip", { name: "Back to top" })).toBeVisible();
    await back.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test("inherits the filled action link's foreground inside its label and monochrome artwork", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await preparePageForStableTests(page, { theme: "light" });
  await page.goto("/");
  await stabilizePage(page, { theme: "light" });
  for (const preset of ["industrial-utility", "paper-editorial"]) {
    await page
      .getByTestId("unified-navigation")
      .getByRole("button", { name: "Open theme settings" })
      .click();
    const modal = page.getByRole("dialog", { name: "Appearance settings" });
    await modal.getByRole("combobox", { name: "Color palette" }).selectOption("heritage-brass");
    await modal.getByRole("combobox", { name: "UI style" }).selectOption(preset);
    await modal.getByRole("button", { name: "Close appearance settings" }).click();
    const action = page.getByRole("link", { name: "Explore STE work" });
    const foreground = await action.evaluate((element) => getComputedStyle(element).color);
    await expect(action.locator(".usk-link__label")).toHaveCSS("color", foreground);
    await expect
      .poll(() =>
        action.locator("usk-icon").evaluate((icon) => {
          const shapes = Array.from(
            icon.shadowRoot?.querySelectorAll("path, line, polyline, circle") || []
          );
          return shapes.flatMap((shape) => {
            const style = getComputedStyle(shape);
            return [style.stroke, style.fill].filter((paint) => paint !== "none");
          });
        })
      )
      .toEqual(expect.arrayContaining([foreground]));
  }
});

test("renders filled navigation artwork with contrast against the painted control", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto("/");
  await stabilizePage(page, { theme: "dark" });

  for (const [preset, palette, level] of [
    ["cyberpunk", "arctic-indigo", "2"],
    ["paper-editorial", "heritage-brass", "3"],
    ["technical-blueprint", "midnight-gold", "1"],
  ]) {
    const header = page.getByTestId("unified-navigation");
    await header.getByRole("button", { name: "Open theme settings" }).click();
    const dialog = page.getByRole("dialog", { name: "Appearance settings" });
    await dialog.getByRole("combobox", { name: "UI style" }).selectOption(preset);
    await dialog.getByRole("combobox", { name: "Color palette" }).selectOption(palette);
    await dialog.getByRole("combobox", { name: "Surface level" }).selectOption(level);
    await dialog.getByRole("button", { name: "Close appearance settings" }).click();
    const menu = header.getByRole("button", { name: "Open website navigation" });
    const icon = menu.locator("usk-icon");
    await expect(icon.locator("svg")).toBeVisible();
    await page.mouse.move(0, 0);
    for (const state of ["rest", "hover"]) {
      if (state === "hover") await menu.hover();
      const [measurement] = await measureRenderedIcons(page, icon);
      expect(measurement.loaded).toBe(true);
      expect(
        measurement.peakContrast,
        `${preset}/${palette}/${level} rendered menu artwork (${state})`
      ).toBeGreaterThanOrEqual(3);
      expect(measurement.legiblePixels, JSON.stringify(measurement)).toBeGreaterThanOrEqual(4);
    }
    await page.mouse.move(0, 0);
  }
});

test("uses larger artwork for actionable icons without clipping the shared controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto("/");
  await stabilizePage(page, { theme: "dark" });
  const header = page.getByTestId("unified-navigation");
  const menu = header.getByRole("button", { name: "Open website navigation" });
  const theme = header.getByRole("button", { name: "Open theme settings" });
  const mode = header.getByRole("button", { name: /switch to light mode/i });
  async function assertSize(control: Locator, minimum: number) {
    const icon = control.locator("usk-icon");
    await expect(icon.locator("svg")).toBeVisible();
    const [measurement] = await measureRenderedIcons(page, icon);
    expect(measurement.width, `${measurement.label} artwork width`).toBeGreaterThanOrEqual(minimum);
    expect(measurement.height, `${measurement.label} artwork height`).toBeGreaterThanOrEqual(
      minimum
    );
    const artworkBounds = (await icon.locator("svg").boundingBox())!;
    expect(artworkBounds.width, `${measurement.label} SVG width`).toBeGreaterThanOrEqual(minimum);
    expect(artworkBounds.height, `${measurement.label} SVG height`).toBeGreaterThanOrEqual(minimum);
    const bounds = (await control.boundingBox())!;
    expect(measurement.width).toBeLessThanOrEqual(bounds.width);
    expect(measurement.height).toBeLessThanOrEqual(bounds.height);
    expect(artworkBounds.x).toBeGreaterThanOrEqual(bounds.x);
    expect(artworkBounds.y).toBeGreaterThanOrEqual(bounds.y);
    expect(artworkBounds.x + artworkBounds.width).toBeLessThanOrEqual(bounds.x + bounds.width);
    expect(artworkBounds.y + artworkBounds.height).toBeLessThanOrEqual(bounds.y + bounds.height);
  }
  await assertSize(menu, 26);
  await assertSize(theme, 20);
  await assertSize(mode, 20);
  await menu.click();
  const drawerClose = page.getByRole("button", { name: "Close website navigation" });
  await assertSize(drawerClose, 24);
  await drawerClose.click();
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  await assertSize(page.getByRole("button", { name: "Back to top" }), 24);
  await theme.click();
  const appearance = page.getByRole("dialog", { name: "Appearance settings" });
  await appearance.getByRole("combobox", { name: "UI style" }).selectOption("maximalist");
  await appearance.getByRole("button", { name: "Close appearance settings" }).click();
  await assertSize(menu, 26);
  await assertSize(theme, 20);
});
