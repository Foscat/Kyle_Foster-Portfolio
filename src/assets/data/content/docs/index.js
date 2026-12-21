/**
 * @file src/assets/data/content/docs/index.js
 * @description Data-driven documentation page sections built from generated Markdown references.
 * @module assets/data/content/docs
 */
import { BlockType } from "types/ui.types";
import { DOCS_COPY } from "../portfolioCopy.js";

const REFERENCE_PREFIXES = {
  components: "reference/client/components/",
  layout: "reference/client/layout/",
  navigation: "reference/client/navigation/",
  renderers: "reference/client/renderers/",
  ui: "reference/client/ui/",
  pages: "reference/client/pages/",
  hooks: "reference/client/hooks/",
  context: "reference/client/context/",
  data: "reference/client/data/",
  types: "reference/client/types/",
  tests: "reference/client/tests/",
  scripts: "reference/tooling/scripts/",
  playwright: "reference/tooling/playwright/",
};

const REFERENCE_TITLES = {
  components: "Feature Components",
  layout: "Layout Components",
  navigation: "Navigation Components",
  renderers: "Renderers",
  ui: "UI Components",
  pages: "Pages",
  hooks: "Hooks",
  context: "Context",
  data: "Data and Content",
  types: "Types",
  tests: "Test Helpers",
  scripts: "Scripts",
  playwright: "Playwright Fixtures",
};

function createReferenceNavItems(sectionKeys = []) {
  return sectionKeys.map((key) => ({
    id: `docs-reference-${key}`,
    title: REFERENCE_TITLES[key],
  }));
}

function createReferenceBlock({ key, title, intro }) {
  return {
    id: `docs-reference-${key}`,
    type: BlockType.MARKDOWN_DOCS,
    title,
    intro,
    docPathPrefixes: [REFERENCE_PREFIXES[key]],
    selectMode: "single",
    showToc: false,
    showDocJumpList: true,
  };
}

const docsSections = [
  {
    id: "docs-component-reference",
    title: DOCS_COPY.components.heading,
    navLabel: "Components",
    sourceTag: "Generated Docs",
    navItems: createReferenceNavItems(["components", "layout", "ui"]),
    subtitle: DOCS_COPY.components.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      createReferenceBlock({
        key: "components",
        title: "Feature Components",
        intro: "JSDoc references for React components that support portfolio features.",
      }),
      createReferenceBlock({
        key: "layout",
        title: "Layout Components",
        intro: "References for shared page, section, and layout components.",
      }),
      createReferenceBlock({
        key: "ui",
        title: "UI Components",
        intro: "References for reusable controls, cards, and interface elements.",
      }),
    ],
  },
  {
    id: "docs-navigation-rendering",
    title: DOCS_COPY.navigation.heading,
    navLabel: "Navigation",
    sourceTag: "Generated Docs",
    navItems: createReferenceNavItems(["navigation", "renderers"]),
    subtitle: DOCS_COPY.navigation.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      createReferenceBlock({
        key: "navigation",
        title: "Navigation Components",
        intro: "References for route navigation, section navigation, and scrolling.",
      }),
      createReferenceBlock({
        key: "renderers",
        title: "Renderer Components",
        intro: "References for content-block renderers and Markdown rendering.",
      }),
    ],
  },
  {
    id: "docs-pages-data",
    title: DOCS_COPY.pages.heading,
    navLabel: "Pages/Data",
    sourceTag: "Generated Docs",
    navItems: createReferenceNavItems(["pages", "data"]),
    subtitle: DOCS_COPY.pages.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      createReferenceBlock({
        key: "pages",
        title: "Pages",
        intro: "References for route-level pages and their composition.",
      }),
      createReferenceBlock({
        key: "data",
        title: "Data and Content",
        intro: "References for content registries, metadata, and page source data.",
      }),
    ],
  },
  {
    id: "docs-state-types",
    title: DOCS_COPY.state.heading,
    navLabel: "State/Types",
    sourceTag: "Generated Docs",
    navItems: createReferenceNavItems(["hooks", "context", "types"]),
    subtitle: DOCS_COPY.state.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      createReferenceBlock({
        key: "hooks",
        title: "Hooks",
        intro: "References for shared React hooks.",
      }),
      createReferenceBlock({
        key: "context",
        title: "Context",
        intro: "References for application context providers and shared state.",
      }),
      createReferenceBlock({
        key: "types",
        title: "Types",
        intro: "References for UI, navigation, and data contracts.",
      }),
    ],
  },
  {
    id: "docs-tooling-quality",
    title: DOCS_COPY.tooling.heading,
    navLabel: "Tooling",
    sourceTag: "Generated Docs",
    navItems: createReferenceNavItems(["tests", "scripts", "playwright"]),
    subtitle: DOCS_COPY.tooling.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      createReferenceBlock({
        key: "tests",
        title: "Test Helpers",
        intro: "References for unit and integration test helpers.",
      }),
      createReferenceBlock({
        key: "scripts",
        title: "Scripts",
        intro: "References for build, documentation, diagram, and quality scripts.",
      }),
      createReferenceBlock({
        key: "playwright",
        title: "Playwright Fixtures",
        intro: "References for Playwright fixtures and browser-test helpers.",
      }),
    ],
  },
  {
    id: "docs-dev-guides",
    title: DOCS_COPY.guides.heading,
    navLabel: "Guides",
    sourceTag: "Developer Guides",
    navItems: [
      { id: "doc-diagram-guidelines", title: "Diagram Guidelines" },
      { id: "doc-richtext-author-guidelines", title: "RichText Author Guidelines" },
      { id: "doc-scripts-tooling-overview", title: "Scripts Tooling Overview" },
      { id: "doc-testing-guidelines", title: "Testing Guidelines" },
    ],
    subtitle: DOCS_COPY.guides.body,
    icon: "file-text",
    isScroller: true,
    blocks: [
      {
        id: "docs-dev-guides-content",
        type: BlockType.MARKDOWN_DOCS,
        title: "Developer guides",
        intro:
          "Guides for writing tests and diagrams, authoring rich text, and maintaining project scripts.",
        docSlugs: [
          "diagram-guidelines",
          "richtext-author-guidelines",
          "scripts-tooling-overview",
          "testing-guidelines",
        ],
        showToc: false,
        showDocJumpList: true,
      },
    ],
  },
];

Object.freeze(docsSections);

export default docsSections;
