/**
 * @file src\components\__tests__\diagrams.spec.test.js
 * @description src\components\__tests__\diagrams.spec.test module.
 * @module src\components\__tests__\diagrams.spec.test
 */

import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

/**
 * @description Guard test that ensures diagram E2E coverage files remain
 * present and active under Playwright.
 */

const PLAYWRIGHT_SPECS = [
  "playwright/diagrams.spec.ts",
  "playwright/diagram-snapshots.spec.ts",
  "playwright/diagram-coverage.spec.ts",
];

describe("Diagram coverage guard", () => {
  it("resolves a single supported Mermaid release and only patched KaTeX copies", () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "package.json"), "utf8"));
    const lock = JSON.parse(fs.readFileSync(path.join(process.cwd(), "package-lock.json"), "utf8"));
    const entries = Object.entries(lock.packages);
    const mermaidVersions = entries
      .filter(([name]) => name.endsWith("node_modules/mermaid"))
      .map(([, entry]) => entry.version);
    const katexVersions = entries
      .filter(([name]) => name.endsWith("node_modules/katex"))
      .map(([, entry]) => entry.version);

    expect(katexVersions.length).toBeGreaterThan(0);
    // GHSA-238p-pmpm-9mq7 is fixed from KaTeX 0.18.2 onward.
    for (const version of katexVersions) {
      const [major, minor, patch] = version.split(".").map(Number);
      expect(major > 0 || minor > 18 || (minor === 18 && patch >= 2), version).toBe(true);
    }

    expect(mermaidVersions.length).toBeGreaterThan(0);
    expect(new Set(mermaidVersions)).toEqual(new Set([manifest.dependencies.mermaid]));
    expect(new Set(katexVersions)).toEqual(new Set([manifest.overrides.katex]));
  });

  it("keeps canonical diagram Playwright suites present", () => {
    for (const relativePath of PLAYWRIGHT_SPECS) {
      const absolutePath = path.join(process.cwd(), relativePath);
      expect(fs.existsSync(absolutePath), `${relativePath} should exist`).toBe(true);

      const source = fs.readFileSync(absolutePath, "utf8");
      expect(source).not.toMatch(/\b(describe|it|test)\.skip\(/);
      expect(source.length).toBeGreaterThan(100);
    }
  });

  it("ensures the Mermaid smoke suite still asserts rendered output", () => {
    const smokeFile = path.join(process.cwd(), "playwright/diagrams.spec.ts");
    const source = fs.readFileSync(smokeFile, "utf8");

    expect(source).toContain("Mermaid diagram page loads without app-owned console errors");
    expect(source).toContain(".mermaid");
  });

  it("keeps the documentation PNG renderer on the installed Mermaid bundle", () => {
    const source = fs.readFileSync(
      path.join(process.cwd(), "scripts/diagrams/render-diagram-pngs.js"),
      "utf8"
    );
    expect(source).toContain('import.meta.resolve("mermaid/dist/mermaid.min.js")');
    expect(source).not.toMatch(/https?:\/\/[^\s"']*mermaid/iu);
  });
});
