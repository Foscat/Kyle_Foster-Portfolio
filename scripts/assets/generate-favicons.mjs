/**
 * @file generate-favicons.mjs
 * @description Generates the portfolio's KF marks from the published UI Style Kit color roles.
 * @module scripts/assets/generate-favicons
 */
import { readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PALETTE_IDS } from "../../stesystem.config.js";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const directory = path.join(root, "public", "favicons");
const modes = ["light", "dark", "contrast"];
const checkOnly = process.argv.includes("--check");
const source = await readFile(require.resolve("ui-style-kit-css/theme-colors.css"), "utf8");

/**
 * Extracts an explicit semantic color role from the published palette CSS block.
 * @param {string} block - Theme declaration block.
 * @param {string} role - Shared RGB role.
 * @returns {number[]} RGB color channels.
 */
function readRole(block, role) {
  const match = block.match(new RegExp(`--usk-${role}-rgb:\\s*(\\d+)\\s+(\\d+)\\s+(\\d+)\\s*;`));
  if (!match) throw new Error(`Missing UI Style Kit color role ${role}`);
  return match.slice(1).map(Number);
}

/** @param {number[]} rgb Color channels. @returns {string} Hexadecimal color. */
function hex(rgb) {
  return `#${rgb.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

/** @param {number[]} rgb Color channels. @returns {number} Relative luminance. */
function luminance(rgb) {
  const linear = rgb.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

/** @param {number[]} first Foreground color. @param {number[]} second Background color. @returns {number} Contrast ratio. */
function contrast(first, second) {
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

/**
 * Creates a standalone SVG with the existing optically centered KF monogram.
 * @param {Object} colors - Resolved palette color values.
 * @returns {string} SVG markup.
 */
function makeSvg(colors) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0%" stop-color="${colors.surface_raised}"/>
      <stop offset="100%" stop-color="${colors.surface}"/>
    </linearGradient>
  </defs>
  <rect x="51" y="51" width="410" height="410" rx="74" fill="url(#bg)" stroke="${colors.accent}" stroke-width="17" />
  <rect x="74" y="74" width="364" height="364" rx="56" fill="none" stroke="${colors.border}" stroke-width="6" />
  <text x="256.0" y="330.84" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="204" font-weight="700" fill="${colors.text}">KF</text>
</svg>
`;
}

const existingManifest = JSON.parse(
  await readFile(path.join(directory, "favicon-manifest.json"), "utf8")
);
const manifest = { classic: existingManifest.classic };
let browser;
let page;
try {
  if (!checkOnly) {
    const { chromium } = await import("@playwright/test");
    try {
      browser = await chromium.launch({ headless: true });
    } catch {
      browser = await chromium.launch({ channel: "msedge", headless: true });
    }
    page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
  }

  for (const palette of PALETTE_IDS) {
    manifest[palette] = {};
    for (const mode of modes) {
      const selector = `:where([data-ui][data-theme="${palette}"][data-mode="${mode}"]) {`;
      const start = source.indexOf(selector);
      if (start < 0) throw new Error(`Palette CSS missing ${palette}/${mode}`);
      const block = source.slice(start, source.indexOf("}", start));
      const surface = readRole(block, "surface");
      const raised = readRole(block, "surface-strong");
      const link = readRole(block, "link");
      const ink =
        Math.min(contrast(link, surface), contrast(link, raised)) >= 4.5
          ? link
          : readRole(block, "text");
      const name = `favicon-${palette}-${mode}`;
      const colors = {
        png: `public/favicons/${name}.png`,
        svg: `public/favicons/${name}.svg`,
        surface: hex(surface),
        surface_raised: hex(raised),
        border: hex(readRole(block, "border")),
        accent: hex(readRole(block, "accent")),
        text: hex(ink),
      };
      manifest[palette][mode] = colors;
      const svg = makeSvg(colors);
      const svgPath = path.join(directory, `${name}.svg`);
      const pngPath = path.join(directory, `${name}.png`);
      if (checkOnly) {
        if ((await readFile(svgPath, "utf8")).replaceAll("\r\n", "\n") !== svg) {
          throw new Error(`Stale favicon ${svgPath}`);
        }
        const png = await readFile(pngPath);
        if (
          png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
          png.readUInt32BE(16) !== 512 ||
          png.readUInt32BE(20) !== 512
        ) {
          throw new Error(`Invalid favicon ${pngPath}`);
        }
      } else {
        await writeFile(svgPath, svg);
        await page.setContent(`<style>html,body{margin:0;background:transparent}</style>${svg}`);
        await page.screenshot({ path: pngPath, omitBackground: true });
      }
    }
  }
  const manifestJson = `${JSON.stringify(manifest, null, 2)}\n`;
  if (checkOnly) {
    if (JSON.stringify(existingManifest) !== JSON.stringify(manifest))
      throw new Error("Favicon manifest is stale");
  } else {
    await writeFile(path.join(directory, "favicon-manifest.json"), manifestJson);
  }
  console.log(
    `${checkOnly ? "Verified" : "Generated"} ${PALETTE_IDS.length * modes.length} palette/mode favicon pairs.`
  );
} finally {
  await browser?.close();
}
