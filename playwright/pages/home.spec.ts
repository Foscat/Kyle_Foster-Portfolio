/**
 * @file playwright\pages\home.spec.ts
 * @description playwright\pages\home.spec module.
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
