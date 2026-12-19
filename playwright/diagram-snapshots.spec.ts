/**
 * @file playwright\diagram-snapshots.spec.ts
 * @description Deterministic smoke checks for Mermaid diagrams.
 * @module playwright\diagram-snapshots.spec
 */

import { expect, test } from "@playwright/test";
import { DIAGRAM_ENTRIES } from "./fixtures/diagrams";
import { waitForMermaidRender } from "./utils/waitForMermaid";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

const DIAGRAM_ROUTES = [...new Set(DIAGRAM_ENTRIES.map((entry) => entry.route))];
const VIEWPORTS = [
  { name: "desktop", width: 1366, height: 900 },
  { name: "tablet", width: 900, height: 900 },
  { name: "mobile", width: 390, height: 844 },
  { name: "mobile-small", width: 320, height: 568 },
];

/**
 * Measures the effective on-screen SVG label sizes after Mermaid's layout and viewport scaling.
 * @param host - SVG host rendered by the diagram component.
 * @returns A promise containing the displayed variant and smallest visible label size in CSS pixels.
 */
async function measureDiagram(host: import("@playwright/test").Locator) {
  return host.evaluate((element) => {
    const svg = element.querySelector("svg");
    const labels = Array.from(
      svg?.querySelectorAll<SVGGraphicsElement>(
        ".node text, .edgeLabel text, .cluster-label text, text.actor, text.messageText, text.loopText, text.labelText"
      ) || []
    ).filter((label) => label.textContent?.trim() && label.getBoundingClientRect().width > 0);
    const sizes = labels.map((label) => {
      const matrix = label.getScreenCTM();
      return matrix
        ? Number.parseFloat(getComputedStyle(label).fontSize) * Math.hypot(matrix.a, matrix.b)
        : 0;
    });

    return {
      variant: (element as HTMLElement).dataset.diagramVariant,
      labelCount: labels.length,
      minLabelSize: sizes.length ? Math.min(...sizes) : 0,
      pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });
}

test.describe("Mermaid diagram smoke", () => {
  for (const route of DIAGRAM_ROUTES) {
    for (const viewport of VIEWPORTS) {
      test(`${route} renders its diagrams on ${viewport.name}`, async ({ page }) => {
        test.setTimeout(45_000);

        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await preparePageForStableTests(page, { theme: "dark" });
        await page.goto(route);
        await stabilizePage(page, { theme: "dark" });

        const entries = DIAGRAM_ENTRIES.filter((entry) => entry.route === route);
        expect(entries.length).toBeGreaterThan(0);

        for (const entry of entries) {
          await waitForMermaidRender(page, entry.id);
          const host = page.locator(`#${entry.id} .mermaid-svg-host`);
          const expectedVariant = viewport.name === "desktop" ? "desktop" : "mobile";
          await expect(host).toHaveAttribute("data-diagram-variant", expectedVariant);
          const measurement = await measureDiagram(host);
          expect(measurement.labelCount, entry.id).toBeGreaterThan(0);
          expect(
            measurement.minLabelSize,
            `${entry.id} at ${viewport.width}px`
          ).toBeGreaterThanOrEqual(12);
          expect(measurement.pageOverflow, entry.id).toBeLessThanOrEqual(1);
        }

        const elkRequests = await page.evaluate(() =>
          performance
            .getEntriesByType("resource")
            .map((entry) => new URL(entry.name).pathname)
            .filter((pathname) => /\/assets\/elk-[\w-]+\.js$/u.test(pathname))
        );
        expect(elkRequests, `${route} must use Dagre without fetching ELK`).toEqual([]);
      });
    }
  }
});
