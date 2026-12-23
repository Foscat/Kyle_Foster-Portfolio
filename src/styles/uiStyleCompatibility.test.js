/**
 * @file src/styles/uiStyleCompatibility.test.js
 * @description Static regressions for color contrast and ui-style-kit-css compatibility.
 * @module src/styles/uiStyleCompatibility.test
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function readProjectFile(relativePath) {
  return readFileSync(path.resolve(process.cwd(), relativePath), "utf8");
}

function getCssRule(css, selector) {
  const selectorPattern = selector
    .trim()
    .split("\n")
    .map((part) => part.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("\\s*");
  const match = css.match(new RegExp(`(?:^|\\n)${selectorPattern}\\s*\\{([\\s\\S]*?)\\n\\}`, "m"));
  return match?.[1] || "";
}

describe("ui-style compatibility", () => {
  it("loads package CSS from the app entrypoint only", () => {
    const mainJs = readProjectFile("src/main.jsx");
    const appJs = readProjectFile("src/App.jsx");
    const packageManifest = JSON.parse(readProjectFile("package.json"));
    const packageLock = JSON.parse(readProjectFile("package-lock.json"));

    const packageStyleImports = [
      'import "@sanderson-technology-enterprises/ste-usk-react/styles.css";',
      'import "@sanderson-technology-enterprises/motion-style-css/styles.css";',
    ];

    packageStyleImports.forEach((styleImport) => expect(mainJs).toContain(styleImport));
    const importPositions = packageStyleImports.map((styleImport) => mainJs.indexOf(styleImport));
    expect(importPositions).toEqual([...importPositions].sort((left, right) => left - right));
    expect(mainJs).not.toContain("all-with-ui-kit-and-interactive-surface.css");
    expect(mainJs).not.toContain("ui-style-kit.with-bridge");
    expect(mainJs).not.toContain("interactive-surface-css/interactive-surface.css");
    expect(appJs).not.toContain("ui-style-kit-css");
    expect(appJs).not.toContain("interactive-surface-css");
    expect(appJs).not.toContain("layout-style-css");
    expect(mainJs).toContain('import "./App.css";');
    const expectedPackages = {
      "@sanderson-technology-enterprises/ste-usk-react": "2.5.1",
      "@sanderson-technology-enterprises/motion-style-css": "1.1.0",
      "layout-style-css": "3.2.3",
      "ui-style-kit-css": "2.9.1",
      "ui-style-kit-icons": "2.0.1",
      "interactive-surface-css": "1.7.3",
    };
    for (const [name, version] of Object.entries(expectedPackages)) {
      expect(packageManifest.dependencies[name]).toBe(version);
      expect(packageLock.packages[""].dependencies[name]).toBe(version);
      expect(packageLock.packages[`node_modules/${name}`].version).toBe(version);
    }
    expect(mainJs).not.toContain('import "ui-style-kit-css/visual.css"');
    expect(mainJs).not.toContain('import "interactive-surface-css/state-core.css"');
    expect(mainJs).not.toContain('import "layout-style-css"');
    expect(mainJs).not.toContain('import "ui-style-kit-icons/css.css"');
    expect(appJs).not.toContain('import "./App.css"');
  });

  it("keeps Mermaid light-mode default node labels readable on dark fills", () => {
    const css = readProjectFile("src/components/ui/MermaidDiagram/Mermaid.css");
    const tokenCss = readProjectFile("src/styles/tokens.css");
    const mermaidJs = readProjectFile("src/components/ui/MermaidDiagram/index.jsx");
    const defaultLightLabelRule = getCssRule(
      css,
      `.mermaid .mermaid-svg-host.light g.node.default .nodeLabel,
.mermaid .mermaid-svg-host.light g.node.default .nodeLabel p,
.mermaid .mermaid-svg-host.light g.node.default .label text,
.mermaid .mermaid-svg-host.light g.node.default text,
.mermaid .mermaid-svg-host.light g.node.default tspan`
    );

    expect(defaultLightLabelRule).toContain("var(--mermaid-light-node-fg");
    expect(tokenCss).toContain("--mermaid-light-node-fg: rgba(var(--white-rgb), 0.96);");
    expect(tokenCss).toContain("--mermaid-light-node-bg: color-mix(");
    expect(tokenCss).toContain("var(--app-surface-primary)");
    expect(tokenCss).not.toContain("--mermaid-light-node-bg: color-mix(in srgb, var(--bg-bright)");
    expect(mermaidJs).toContain("getLightNodePaint");
    expect(mermaidJs).toContain("var(--mermaid-light-node-muted-bg)");
    expect(mermaidJs).not.toContain("CYBER_LIME_LIGHT_NODE_TEXT");
  });

  it("uses semantic light-mode Mermaid tokens instead of hardcoded palette overrides", () => {
    const mermaidCss = readProjectFile("src/components/ui/MermaidDiagram/Mermaid.css");
    const tokenCss = readProjectFile("src/styles/tokens.css");

    expect(mermaidCss).not.toContain('html[data-theme="light"][data-palette="cyber-lime"]');
    expect(tokenCss).not.toContain('html[data-theme="light"][data-palette="cyber-lime"] .mermaid');
    expect(mermaidCss).not.toContain("rgba(20, 37, 8");
    expect(mermaidCss).not.toContain("#24380f");
    expect(mermaidCss).toContain("fill: var(--mermaid-light-node-muted-bg");
    expect(mermaidCss).toContain("fill: var(--mermaid-light-body");
    expect(tokenCss).toContain("--mermaid-light-foreground");
    expect(tokenCss).toContain("--mermaid-light-node-bg");
  });

  it("keeps shared component paint and overlay containment in their responsible layers", () => {
    const tokens = readProjectFile("src/styles/tokens.css");
    const css = readProjectFile("src/App.css");
    const surface = readProjectFile("src/components/ui/Surface/index.jsx");
    const dialog = readProjectFile("src/components/ui/Dialog/index.jsx");
    expect(tokens).toContain("--app-surface-bg: rgb(var(--usk-surface-rgb");
    expect(tokens).toContain("--app-surface-strong-bg: rgb(var(--usk-surface-strong-rgb");
    expect(tokens).not.toContain('body[data-ui="bento"]');
    expect(tokens).not.toContain('html[data-palette="midnight-gold"]');
    expect(surface).toContain("<Layout.Surface");
    expect(dialog).toContain("Drawer, Modal");
    expect(css).toContain(".portfolio-interface .usk-modal__body");
    expect(css).not.toContain(".interactive-surface {");
  });

  it("composes shared layout, navigation and content components", () => {
    const home = readProjectFile("src/pages/Home/index.jsx");
    const navigation = readProjectFile("src/components/navigation/UnifiedNavigation/index.jsx");
    const section = readProjectFile("src/components/renderers/SectionRenderer/index.jsx");
    const info = readProjectFile("src/components/layout/InfoSection/index.jsx");
    const root = readProjectFile("src/assets/context/ThemeContext.jsx");
    expect(home).toContain("<Layout.Wrapper");
    expect(home).toContain("<ContentSection");
    expect(navigation).toContain("<Navigation");
    expect(navigation).toContain("<Drawer");
    expect(navigation).toContain("<NavLink");
    expect(section).toContain("<ContentRenderer");
    expect(info).toContain("<ContentSection");
    expect(root).toContain('iconVariant="monochrome"');
    expect(root).toContain('iconSize="1.5rem"');
    expect(root).toContain("personality={layoutStyle}");
    expect(root).toContain("density={density}");
  });

  it("uses the shared form controls for all appearance selectors", () => {
    for (const feature of ["LayoutStyleToggle", "UiStyleToggle", "PaletteToggle"]) {
      const source = readProjectFile(`src/components/features/${feature}/index.jsx`);
      expect(source).toContain("<Form.Select");
      expect(source).toContain("stesystem.config.js");
    }
    const menu = readProjectFile("src/components/features/ColorMenu/index.jsx");
    const styles = readProjectFile("src/components/features/ColorMenu/styles.css");
    expect(menu).toContain("<Modal");
    expect(menu).toContain("Layout density");
    expect(menu).toContain("Surface level");
    expect(styles).not.toMatch(/(?:^|\n)\s*(?:color|background|border|box-shadow):/u);
  });

  it("keeps selected documentation jump-card text readable on active surfaces", () => {
    const css = readProjectFile("src/components/renderers/blocks/MarkdownDocs.Block/styles.css");
    const activeButtonRule = getCssRule(
      css,
      '.markdown-docs-block__jump-button[aria-pressed="true"]'
    );
    const activeTextRule = getCssRule(
      css,
      `.markdown-docs-block__jump-button[aria-pressed="true"]
  :where(span, .markdown-docs-block__jump-meta)`
    );

    expect(activeButtonRule).toContain("var(--app-surface-readable-fg");
    expect(activeTextRule).toContain("color: inherit");
  });
});
