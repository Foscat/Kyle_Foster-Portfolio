/**
 * @file src/styles/colorThemes.contrast.test.js
 * @description Guards the portfolio palette list against the ui-style-kit-css v2 theme bundle.
 * @module src/styles/colorThemes.contrast.test
 */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { PALETTE_IDS } from "../assets/themePalettes.js";

const require = createRequire(import.meta.url);

function readPackageThemeColors() {
  return readFileSync(require.resolve("ui-style-kit-css/theme-colors.css"), "utf8");
}

function listPackagePalettes(css) {
  const matches = css.matchAll(/\[data-theme="([^"]+)"\]\[data-mode="(?:light|dark|contrast)"\]/g);
  return [...new Set([...matches].map(([, palette]) => palette))].sort();
}

describe("color-theme package contract", () => {
  it("keeps portfolio palette identifiers aligned with ui-style-kit-css themes", () => {
    const packagePalettes = listPackagePalettes(readPackageThemeColors());

    expect([...PALETTE_IDS].sort()).toEqual(packagePalettes);
  });

  it("keeps every published light, dark and contrast palette role readable", () => {
    const css = readPackageThemeColors();
    const pairs = [
      ["text", "bg"],
      ["text", "surface"],
      ["text", "surface-strong"],
      ["text", "surface-soft"],
      ["text-muted", "bg"],
      ["text-muted", "surface"],
      ["text-muted", "surface-strong"],
      ["primary-text", "primary"],
      ["secondary-text", "secondary"],
      ["accent-text", "accent"],
      ["link", "bg"],
      ["link", "surface"],
    ];
    const luminance = (channels) =>
      channels
        .map((number) => {
          const channel = number / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        })
        .reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0);
    const failures = [];
    let count = 0;
    for (const palette of PALETTE_IDS) {
      for (const mode of ["light", "dark", "contrast"]) {
        const selector = `:where([data-ui][data-theme="${palette}"][data-mode="${mode}"]) {`;
        const start = css.indexOf(selector);
        expect(start).toBeGreaterThanOrEqual(0);
        const block = css.slice(start, css.indexOf("}", start));
        const roles = Object.fromEntries(
          Array.from(
            block.matchAll(/--usk-([\w-]+)-rgb:\s*(\d+)\s+(\d+)\s+(\d+)\s*;/gu),
            ([, name, ...values]) => [name, values.map(Number)]
          )
        );
        for (const [foreground, background] of pairs) {
          const [low, high] = [luminance(roles[foreground]), luminance(roles[background])].sort(
            (a, b) => a - b
          );
          const ratio = (high + 0.05) / (low + 0.05);
          count++;
          if (ratio < 4.5)
            failures.push(`${palette}/${mode} ${foreground}/${background}: ${ratio.toFixed(2)}`);
        }
      }
    }
    expect(count).toBe(75 * pairs.length);
    expect(failures).toEqual([]);
  });

  it("does not re-export a local palette token matrix", async () => {
    const paletteModule = await import("../assets/themePalettes.js");

    expect("PALETTE_TOKENS" in paletteModule).toBe(false);
    expect("applyPaletteTokens" in paletteModule).toBe(false);
  });
});
