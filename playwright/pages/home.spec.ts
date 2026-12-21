/**
 * @file playwright\pages\home.spec.ts
 * @description Homepage layout, portrait loading, and responsive action regressions.
 * @module playwright\pages\home.spec
 */

import { createPageTestSuite } from "../utils/pageTestTemplate.ts";
import { test, expect } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "../utils/stabilizePage";

createPageTestSuite({
  name: "Home page",
  route: "/",
  hasStickySectionNavigation: false,
});

test("loads the homepage portrait at its declared dimensions with natural color", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto("/");
  await stabilizePage(page, { theme: "dark" });

  const portrait = page.getByRole("img", { name: "Kyle Foster in a navy suit" });
  await expect(portrait).toBeVisible();
  const dimensions = await portrait.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    const style = getComputedStyle(image);
    const box = image.getBoundingClientRect();
    const scale = Math.max(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const visibleHeight = box.height / scale;
    const positionY = parseFloat(style.objectPosition.split(" ")[1]) / 100;
    return {
      width: image.naturalWidth,
      height: image.naturalHeight,
      declaredWidth: Number(image.getAttribute("width")),
      declaredHeight: Number(image.getAttribute("height")),
      filter: style.filter,
      topCropRatio: Math.max(0, 1 - visibleHeight / image.naturalHeight) * positionY,
    };
  });

  expect(dimensions.width).toBeGreaterThan(0);
  expect(dimensions.height).toBeGreaterThan(0);
  expect(dimensions.declaredWidth).toBe(dimensions.width);
  expect(dimensions.declaredHeight).toBe(dimensions.height);
  expect(dimensions.filter).toBe("none");
  // Keep the upper portion of the portrait visible when its mobile frame is shorter.
  expect(dimensions.topCropRatio).toBeLessThan(0.04);
});

test("keeps linked and native homepage actions typographically aligned", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await preparePageForStableTests(page, { theme: "light" });
  await page.goto("/");
  await stabilizePage(page, { theme: "light" });
  const typography = await page.locator(".home-hero__actions .btn").evaluateAll((actions) =>
    actions.map((action) => {
      const style = getComputedStyle(action);
      return [style.fontSize, style.fontWeight, style.textTransform];
    })
  );
  expect(typography).toHaveLength(4);
  expect(new Set(typography.map((signature) => signature.join("|"))).size).toBe(1);
});

test("keeps homepage actions individually readable on a 320-pixel phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await preparePageForStableTests(page, { theme: "light" });
  await page.goto("/");
  await stabilizePage(page, { theme: "light" });

  const actions = page.locator(".home-hero__actions");
  await expect(actions.locator(".btn")).toHaveCount(4);
  const measurements = await actions.evaluate((group) => ({
    width: group.getBoundingClientRect().width,
    buttons: Array.from(group.querySelectorAll(".btn"), (button) => {
      const bounds = button.getBoundingClientRect();
      return { width: bounds.width, height: bounds.height };
    }),
  }));

  for (const button of measurements.buttons) {
    expect(button.width).toBeGreaterThanOrEqual(measurements.width - 1);
    expect(button.height).toBeGreaterThanOrEqual(44);
    expect(button.height).toBeLessThan(65);
  }
});
