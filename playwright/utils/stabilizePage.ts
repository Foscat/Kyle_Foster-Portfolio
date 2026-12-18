/**
 * @file playwright\utils\stabilizePage.ts
 * @description playwright\utils\stabilizePage module.
 * @module playwright\utils\stabilizePage
 */

import { expect, type Page } from "@playwright/test";

/**
 * @description Deterministic storage key used by ThemeContext. /
 */
const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * @description Prime browser storage before navigation so React providers read a deterministic theme. /
 */
export async function preparePageForStableTests(
  page: Page,
  opts: { theme?: "light" | "dark" } = {}
) {
  const { theme = "light" } = opts;

  await page.addInitScript(
    ({ nextTheme, themeStorageKey }) => {
      const stableA11yOverrides = {
        reducedMotion: null,
        reducedTransparency: null,
        highContrast: null,
        largeText: false,
      };

      try {
        if (!sessionStorage.getItem("portfolio-test-primed")) {
          window.localStorage.clear();
          window.sessionStorage.clear();
          window.sessionStorage.setItem("portfolio-test-primed", "true");
          window.localStorage.setItem(themeStorageKey, nextTheme);
          window.localStorage.setItem(
            "portfolio-a11y-overrides",
            JSON.stringify(stableA11yOverrides)
          );
        }
      } catch {
        // Ignore storage issues in hardened browsers.
      }

      // Disable route-level scroll restoration for deterministic screenshots.
      window.__DISABLE_RESTORE_SCROLL_POSITION__ = true;
    },
    { nextTheme: theme, themeStorageKey: THEME_STORAGE_KEY }
  );
}

/**
 * @description stabilizePage --------------------------------------------------------------------------- Normalizes page state after navigation for snapshot + layout tests. /
 */
export async function stabilizePage(page: Page, opts: { theme?: "light" | "dark" } = {}) {
  const { theme = "light" } = opts;

  await page.waitForLoadState("domcontentloaded");
  await page.waitForLoadState("networkidle");

  // A direct navigation may use the application's default. Change saved state and
  // reload once if needed so the React context and every STE scope stay aligned.
  await page.locator(".portfolio-interface").waitFor();
  if ((await page.evaluate(() => document.documentElement.dataset.mode)) !== theme) {
    await page.evaluate((nextTheme) => localStorage.setItem("portfolio-theme", nextTheme), theme);
    await page.reload({ waitUntil: "networkidle" });
    await page.locator(".portfolio-interface").waitFor();
  }

  // Let webfonts settle before taking visual snapshots.
  await page.evaluate(async () => {
    await document.fonts?.ready;
  });

  // Collapse motion without removing animations whose final keyframe establishes visibility.
  await page.addStyleTag({
    content: `
      *, *::before, *::after {
        transition: none !important;
        animation-duration: 1ms !important;
        animation-delay: 0ms !important;
        animation-iteration-count: 1 !important;
        scroll-behavior: auto !important;
        caret-color: transparent !important;
      }
    `,
  });

  // Let the collapsed animations commit their final styles before readiness checks continue.
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      })
  );

  await expect
    .poll(() => page.evaluate(() => document.documentElement.dataset.mode || ""))
    .toBe(theme);

  // Wait until visible images are fully loaded to reduce visual flake.
  await page.evaluate(async () => {
    const visibleImages = Array.from(document.images).filter((img) => {
      const rect = img.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0 && rect.height > 0;
    });

    await Promise.all(
      visibleImages.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete) {
              resolve();
              return;
            }

            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          })
      )
    );
  });

  // Wait until visible Mermaid containers either render an SVG or report an error.
  await page
    .waitForFunction(() => {
      const hosts = Array.from(document.querySelectorAll(".mermaid-svg-host"));
      const visibleHosts = hosts.filter((node) => {
        const rect = node.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < window.innerHeight;
      });

      if (visibleHosts.length === 0) return true;

      return visibleHosts.every((node) => {
        return Boolean(node.querySelector("svg") || node.querySelector(".mermaid-error"));
      });
    })
    .catch(() => {
      // Not every route renders Mermaid in viewport; avoid hard failures.
    });

  // Ensure screenshot starts from a consistent scroll position.
  await page.evaluate(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  });

  await page.waitForTimeout(100);
  await page.evaluate(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  });

  await expect
    .poll(async () => {
      return page.evaluate(() => Math.round(window.scrollY));
    })
    .toBe(0);

  // Give the UI one frame to repaint after theme change and final scroll reset.
  await page.waitForTimeout(500);
}
