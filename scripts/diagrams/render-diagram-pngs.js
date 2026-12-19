/**
 * @file scripts/diagrams/render-diagram-pngs.js
 * @description Renders authored desktop and mobile Mermaid sources to transparent PNG files.
 * @module scripts/diagrams/render-diagram-pngs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import diagrams from "../../src/assets/data/content/diagrams.js";
import { MERMAID_RENDER_CONFIG } from "../../src/components/features/CustomDiagram/core/architecture.config.js";

const OUTPUT_DIR = process.env.DIAGRAM_PNG_OUTPUT_DIR || "docs/diagrams";
const MERMAID_BUNDLE = fileURLToPath(import.meta.resolve("mermaid/dist/mermaid.min.js"));
const VIEWPORT = { width: 1600, height: 1200 };

/**
 * Reads a Mermaid source from a legacy string or a responsive diagram object.
 * @param {string|Object} value - Diagram variant.
 * @returns {string|undefined} Mermaid source when present.
 */
function getSource(value) {
  return typeof value === "string" ? value : value?.diagram;
}

/**
 * Renders each authored source using the installed browser bundle and awaits the SVG.
 * Desktop PNGs retain the existing ID-based filenames. Mobile PNGs use a mobile suffix.
 * @returns {Promise<void>} Resolves when all PNG files have been written.
 * @throws {Error} When a registered diagram cannot be rendered or captured.
 */
async function render() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({ viewport: VIEWPORT });
    await page.setContent(`
      <html>
        <head>
          <style>
            body { margin: 0; background: transparent; font-family: "Lexend Deca", system-ui, sans-serif; }
            #diagram { display: inline-block; padding: 24px; }
            #diagram svg { display: block; }
          </style>
        </head>
        <body><div id="diagram"></div></body>
      </html>
    `);
    await page.addScriptTag({ path: MERMAID_BUNDLE });
    await page.evaluate((config) => globalThis.mermaid.initialize(config), MERMAID_RENDER_CONFIG);

    let renderedCount = 0;
    for (const block of diagrams) {
      const desktop = getSource(block.desktop) || getSource(block.diagram);
      const mobile = getSource(block.mobile);
      const variants = [
        { source: desktop, filename: `${block.id}.png` },
        { source: mobile, filename: `${block.id}-mobile.png` },
      ];
      if (!desktop && !mobile) throw new Error(`Missing diagram source: ${block.id}`);

      for (const { source, filename } of variants) {
        if (!source) continue;

        await page.evaluate(
          async ({ source, renderId }) => {
            const host = document.getElementById("diagram");
            host.replaceChildren();
            const { svg } = await globalThis.mermaid.render(renderId, source);
            host.innerHTML = svg;
          },
          { source, renderId: `documentation-diagram-${renderedCount}` }
        );

        const diagram = page.locator("#diagram");
        const svg = diagram.locator("svg");
        await svg.waitFor({ state: "visible" });
        const intrinsic = await svg.evaluate((element) => {
          const width = Math.ceil(element.viewBox.baseVal.width);
          const height = Math.ceil(element.viewBox.baseVal.height);
          if (width < 1 || height < 1) throw new Error("Invalid Mermaid viewBox");

          // A percentage-width SVG in an intrinsic-sized host otherwise falls back to 300px.
          element.setAttribute("width", String(width));
          element.setAttribute("height", String(height));
          element.style.width = `${width}px`;
          element.style.height = `${height}px`;
          element.style.maxWidth = "none";
          return { width, height };
        });
        const png = await diagram.screenshot({
          path: path.join(OUTPUT_DIR, filename),
          omitBackground: true,
        });
        if (png.readUInt32BE(16) < intrinsic.width || png.readUInt32BE(20) < intrinsic.height) {
          throw new Error(`PNG does not preserve intrinsic diagram dimensions: ${filename}`);
        }
        renderedCount += 1;
      }
    }

    console.log(`Rendered ${renderedCount} Mermaid PNG files.`);
  } finally {
    await browser.close();
  }
}

render().catch((error) => {
  console.error("Diagram PNG generation failed", error);
  process.exitCode = 1;
});
