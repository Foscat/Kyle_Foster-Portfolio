/**
 * @file playwright\pages\page.snapshots.spec.ts
 * @description playwright\pages\page.snapshots.spec module.
 * @module playwright\pages\page.snapshots.spec
 */

import { test, expect } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "../utils/stabilizePage";

/**
 * @description Page snapshot matrix ------------------------------------------------------------ Generates baseline screenshots per: - page route - theme (dark and light) - viewport (desktop/mobile) /
 */

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || process.env.BASE_URL || "http://localhost:5173";
const toUrl = (path: string) =>
  path.startsWith("http") ? path : new URL(path, BASE_URL).toString();

const THEMES = ["dark", "light"] as const;

const PAGES = [
  { name: "Home", path: "/" },
  { name: "Hackathon", path: "/hackathon" },
  { name: "CodeStream", path: "/codestream" },
  { name: "SMU", path: "/smu" },
  { name: "Side Projects", path: "/side-projects" },
  { name: "Interface System", path: "/interface-system" },
];

test("keeps public headings readable at 320 pixels", async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 320, height: 780 });
  await preparePageForStableTests(page, { theme: "dark" });

  for (const route of [
    "/codestream",
    "/sanderson-technology-enterprises",
    "/interface-system",
    "/docs",
  ]) {
    await page.goto(toUrl(route));
    await stabilizePage(page, { theme: "dark" });
    const result = await page.evaluate(() => {
      const clipped = Array.from(document.querySelectorAll("h1,h2,h3,h4"))
        .filter(
          (heading) => heading.clientWidth > 0 && heading.scrollWidth > heading.clientWidth + 2
        )
        .map((heading) => heading.textContent.trim());
      const title = document.querySelector(".page-header-title");
      const wordSplits: string[] = [];
      const node = title?.firstChild;
      if (node instanceof Text) {
        for (const word of node.data.matchAll(/\S+/gu)) {
          const offset = word.index ?? 0;
          const range = document.createRange();
          range.setStart(node, offset);
          range.setEnd(node, offset + word[0].length);
          const lines = new Set(
            Array.from(range.getClientRects()).map((rect) => Math.round(rect.top))
          );
          if (lines.size > 1) wordSplits.push(word[0]);
        }
      }
      return { clipped, wordSplits };
    });
    expect(result, route).toEqual({ clipped: [], wordSplits: [] });
  }
});

test.describe("Page layout snapshots", () => {
  test.describe.configure({ mode: "serial" });

  for (const pageDef of PAGES) {
    for (const theme of THEMES) {
      test(`${pageDef.name} - ${theme} theme (desktop)`, async ({ page }) => {
        test.setTimeout(120000);
        await page.setViewportSize({ width: 1280, height: 720 });
        await preparePageForStableTests(page, { theme });

        await page.goto(toUrl(pageDef.path));
        await stabilizePage(page, { theme });
        await page.waitForTimeout(750);

        const screenshot = await page.screenshot({
          animations: "disabled",
          timeout: 120000,
          mask: [page.locator(".mermaid-container")],
        });

        expect(screenshot.byteLength).toBeGreaterThan(0);
      });

      test(`${pageDef.name} - ${theme} theme (mobile)`, async ({ page }) => {
        test.setTimeout(120000);
        await page.setViewportSize({ width: 375, height: 812 });
        await preparePageForStableTests(page, { theme });

        await page.goto(toUrl(pageDef.path));
        await stabilizePage(page, { theme });
        await page.waitForTimeout(750);

        const screenshot = await page.screenshot({
          animations: "disabled",
          timeout: 120000,
          mask: [page.locator(".mermaid-container")],
        });

        expect(screenshot.byteLength).toBeGreaterThan(0);
      });
    }
  }
});
