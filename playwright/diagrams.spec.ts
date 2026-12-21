/**
 * @file playwright\diagrams.spec.ts
 * @description Browser regressions for diagram rendering, responsive exploration, and PNG downloads.
 * @module playwright\diagrams.spec
 */

import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

/**
 * @description Mermaid diagram smoke test.
 * Ensures the Mermaid diagram route loads and at least one diagram renders.
 * Runtime checks focus on app-owned errors only, while known external-network
 * noise is ignored for CI/sandbox stability.
 */

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || process.env.BASE_URL || "http://localhost:5173";
const BASE_ORIGIN = new URL(BASE_URL).origin;
const toUrl = (path: string) =>
  path.startsWith("http") ? path : new URL(path, BASE_URL).toString();

const IGNORABLE_EXTERNAL_ERROR_PATTERNS = [
  /ERR_NETWORK_ACCESS_DENIED/i,
  /Failed to load resource/i,
  /net::ERR_/i,
  /fonts\.googleapis\.com/i,
  /fonts\.gstatic\.com/i,
];

const APP_OWNED_STACK_HINTS = [BASE_ORIGIN, "/src/", "/assets/", "mermaid"];

const parseOrigin = (url = "") => {
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
};

const isIgnorableExternalNoise = (message = "", sourceUrl = "") => {
  const combined = `${message} ${sourceUrl}`;
  return IGNORABLE_EXTERNAL_ERROR_PATTERNS.some((pattern) => pattern.test(combined));
};

const isAppOwnedMessage = (message = "", sourceUrl = "") => {
  if (sourceUrl && parseOrigin(sourceUrl) === BASE_ORIGIN) {
    return true;
  }

  return APP_OWNED_STACK_HINTS.some((hint) => message.includes(hint));
};

test("Mermaid diagram page loads without app-owned console errors", async ({ page }) => {
  const runtimeErrors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() !== "error") return;

    const text = msg.text();
    const sourceUrl = msg.location()?.url || "";
    if (isIgnorableExternalNoise(text, sourceUrl)) return;
    if (!isAppOwnedMessage(text, sourceUrl)) return;

    runtimeErrors.push(`[console] ${text}${sourceUrl ? ` (${sourceUrl})` : ""}`);
  });

  page.on("pageerror", (error) => {
    const message = String(error?.stack || error?.message || error);
    if (isIgnorableExternalNoise(message)) return;
    if (!isAppOwnedMessage(message)) return;

    runtimeErrors.push(`[pageerror] ${message}`);
  });

  await page.goto(toUrl("/codestream"));
  await page.waitForLoadState("networkidle");

  await expect(page.locator(".mermaid").first()).toBeVisible();

  expect(runtimeErrors, `App-owned runtime errors:\n${runtimeErrors.join("\n")}`).toEqual([]);
});

test("fullscreen diagram explorer contains fitted content in phone orientations", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await preparePageForStableTests(page, { theme: "dark" });

  for (const viewport of [
    { label: "phone portrait", width: 390, height: 844 },
    { label: "phone landscape", width: 844, height: 390 },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(toUrl("/sanderson-technology-enterprises"));
    await stabilizePage(page, { theme: "dark" });

    const fullscreenTrigger = page
      .getByRole("button", {
        name: "View diagram full screen",
      })
      .first();
    await fullscreenTrigger.scrollIntoViewIfNeeded();
    await fullscreenTrigger.click();

    const modal = page.locator(".mermaid-fullscreen-modal");
    await expect(modal).toBeVisible();
    await expect(modal.locator(".mermaid-svg-host--fullscreen svg")).toBeVisible();
    await modal.getByRole("button", { name: "Fit diagram" }).click();

    const measurement = await modal.evaluate((modalElement) => {
      const box = (selector: string) => {
        const element = modalElement.querySelector(selector);
        if (!element) return null;

        const rect = element.getBoundingClientRect();
        return {
          bottom: Math.round(rect.bottom),
          height: Math.round(rect.height),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          top: Math.round(rect.top),
          width: Math.round(rect.width),
        };
      };

      const diagramElements = Array.from(
        modalElement.querySelectorAll(
          ".mermaid-svg-host--fullscreen .node, .mermaid-svg-host--fullscreen .cluster"
        )
      );
      const diagramRects = diagramElements
        .map((element) => element.getBoundingClientRect())
        .filter((rect) => rect.width > 0 && rect.height > 0);
      const diagramBounds = diagramRects.length
        ? {
            bottom: Math.round(Math.max(...diagramRects.map((rect) => rect.bottom))),
            left: Math.round(Math.min(...diagramRects.map((rect) => rect.left))),
            right: Math.round(Math.max(...diagramRects.map((rect) => rect.right))),
            top: Math.round(Math.min(...diagramRects.map((rect) => rect.top))),
          }
        : null;
      const content = modalElement.querySelector(".usk-modal__body");

      return {
        contentPadding: content ? window.getComputedStyle(content).padding : "",
        diagramBounds,
        host: box(".mermaid-svg-host--fullscreen"),
        stage: box(".mermaid-fullscreen-stage"),
        viewport: {
          clientWidth: document.documentElement.clientWidth,
          height: window.innerHeight,
          width: window.innerWidth,
        },
      };
    });

    expect(measurement.contentPadding, viewport.label).toBe("0px");
    expect(measurement.stage?.left, viewport.label).toBeGreaterThanOrEqual(0);
    expect(measurement.stage?.right, viewport.label).toBeLessThanOrEqual(
      measurement.viewport.clientWidth
    );
    expect(measurement.stage?.width, viewport.label).toBeGreaterThanOrEqual(
      measurement.viewport.clientWidth - 1
    );
    expect(measurement.host?.top, viewport.label).toBe(measurement.stage?.top);
    expect(measurement.host?.bottom, viewport.label).toBe(measurement.stage?.bottom);
    expect(measurement.diagramBounds?.left, viewport.label).toBeGreaterThanOrEqual(
      measurement.stage?.left || 0
    );
    expect(measurement.diagramBounds?.right, viewport.label).toBeLessThanOrEqual(
      measurement.stage?.right || viewport.width
    );
    expect(measurement.diagramBounds?.top, viewport.label).toBeGreaterThanOrEqual(
      measurement.stage?.top || 0
    );
    expect(measurement.diagramBounds?.bottom, viewport.label).toBeLessThanOrEqual(
      measurement.stage?.bottom || viewport.height
    );

    await modal.getByRole("button", { name: "Close" }).click();
    await expect(modal).toBeHidden();
  }
});

test("mobile diagram explorer switches to full detail and exports a valid PNG", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await preparePageForStableTests(page, { theme: "dark" });
  await page.goto(toUrl("/sanderson-technology-enterprises"));
  await stabilizePage(page, { theme: "dark" });

  const diagram = page.locator("#diagram-ste-platform-composition");
  const inline = diagram.locator(".mermaid-svg-host");
  await expect(inline).toHaveAttribute("data-diagram-variant", "mobile");
  const open = diagram.getByRole("button", { name: "View diagram full screen" });
  await open.click();

  const dialog = page.getByRole("dialog", { name: /STE platform composition diagram explorer/i });
  const viewer = dialog.locator(".mermaid-svg-host--fullscreen");
  await expect(viewer).toHaveAttribute("data-diagram-variant", "mobile");
  await expect(viewer).toHaveAttribute("aria-busy", "false");
  await dialog.getByRole("button", { name: "View full desktop diagram" }).click();
  await expect(viewer).toHaveAttribute("data-diagram-variant", "desktop");
  await expect(viewer).toHaveAttribute("aria-busy", "false");
  await expect(viewer.locator("svg")).toBeVisible();
  await dialog.getByRole("button", { name: "Fit diagram" }).click();

  const downloadPromise = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "Export diagram as PNG" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("STE platform composition.png");
  const pngPath = await download.path();
  const png = await readFile(pngPath);
  expect(png.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  expect(png.length).toBeGreaterThan(1024);

  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  await expect(inline).toHaveAttribute("data-diagram-variant", "mobile");
  await expect(open).toBeFocused();
});
