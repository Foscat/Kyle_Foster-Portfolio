/**
 * @file playwright\dev-runtime.smoke.spec.ts
 * @description playwright\dev-runtime.smoke.spec module.
 * @module playwright\dev-runtime.smoke.spec
 */

import { test, expect, type Page } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

type DevSmokeRoute = {
  route: string;
  label: string;
};

const ROUTES: DevSmokeRoute[] = [
  { route: "/", label: "Home" },
  { route: "/codestream", label: "CodeStream" },
  { route: "/docs", label: "Docs" },
];

const MODULE_RESOLUTION_ERROR_PATTERN =
  /(does not provide an export named|failed to fetch dynamically imported module|cannot find module|failed to resolve module specifier)/i;

const collectRuntimeErrors = (page: Page) => {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(String(error));
  });
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    errors.push(message.text());
  });

  return errors;
};

test.describe("Dev runtime smoke @dev-smoke", () => {
  test("keeps the pending route status centered and readable on a small phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 780 });
    await preparePageForStableTests(page, { theme: "light" });
    let releaseModule = () => {};
    const moduleReady = new Promise<void>((resolve) => {
      releaseModule = resolve;
    });
    await page.route("**/src/pages/Home/index.jsx*", async (route) => {
      await moduleReady;
      await route.continue();
    });

    try {
      await page.goto("/", { waitUntil: "domcontentloaded" });
      const status = page.getByRole("status", { name: "Loading page..." });
      await expect(status).toBeVisible();
      const bounds = await status.boundingBox();
      expect(bounds).not.toBeNull();
      expect(Math.abs(bounds!.x + bounds!.width / 2 - 160)).toBeLessThan(20);
      expect(bounds!.x).toBeGreaterThanOrEqual(16);
    } finally {
      releaseModule();
    }

    await expect(page.getByRole("heading", { level: 1, name: "Kyle Foster" })).toBeVisible();
  });

  for (const routeCase of ROUTES) {
    test(`${routeCase.label} route loads without module-resolution errors @dev-smoke`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await preparePageForStableTests(page, { theme: "dark" });

      const runtimeErrors = collectRuntimeErrors(page);

      await page.goto(routeCase.route);
      await stabilizePage(page, { theme: "dark" });
      await page.waitForLoadState("networkidle");

      const moduleResolutionErrors = runtimeErrors.filter((error) =>
        MODULE_RESOLUTION_ERROR_PATTERN.test(error)
      );

      expect(
        moduleResolutionErrors,
        `Runtime module-resolution errors on ${routeCase.route}: ${moduleResolutionErrors.join("; ")}`
      ).toEqual([]);
    });
  }
});
