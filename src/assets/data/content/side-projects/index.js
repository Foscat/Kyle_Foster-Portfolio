/**
 * @file src\assets\data\content\side-projects\index.js
 * @description Case-study sections for independently developed applications, interface libraries, and automation projects.
 * @module src\assets\data\content\side-projects\index
 */

import { BlockType } from "types/ui.types.js";
import diagrams from "./diagrams.js";
import imgObjs from "assets/images/sideProjects";
import { EARLIER_WORK_COPY } from "../portfolioCopy.js";
const sideProjectSections = [
  /* ============================================================
       Overview
       ============================================================ */
  {
    id: "overview",
    title: "About the work archive",
    icon: "eye",
    isScroller: true,
    deferDiagrams: false,
    blocks: [
      {
        id: "overview-text",
        type: BlockType.RICH_TEXT,
        title: EARLIER_WORK_COPY.archive.heading,
        icon: "eye",
        content: [
          {
            type: "p",
            children: [{ type: "strong", text: EARLIER_WORK_COPY.archive.body }],
          },
          {
            type: "p",
            children: [{ type: "text", text: EARLIER_WORK_COPY.archive.details }],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I build these projects independently and handle the full development process.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Choose the technology and work through its trade-offs." },
                ],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Develop the frontend and backend." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Deploy, monitor, and iterate." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Clean up and refactor as requirements evolve." }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "These projects gave me experience across hardware automation, security tooling, and full-stack applications.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "I start with the problem, make the necessary technical choices, and keep testing as the software is put to use.",
              },
            ],
          },
        ],
      },
      {
        id: "overview-why-it-mattered",
        type: BlockType.CARD_GRID,
        title: "My approach to side projects",
        subtitle: "The problems I explored and the engineering work I took on.",
        items: [
          {
            id: "side-projects-who-it-served",
            title: "Who the projects help",
            subtitle: "Specific users and practical use cases",
            icon: "recycle",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The projects address problems in automation, message encryption, and content creation that needed custom solutions.",
                  },
                ],
              },
            ],
          },
          {
            id: "side-projects-problem-solved",
            title: "The challenges",
            subtitle: "Working with the constraints of each project",
            icon: "warning",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Each project started with a different problem that shaped the user experience, architecture, or hardware and software decisions.",
                  },
                ],
              },
            ],
          },
          {
            id: "side-projects-solution",
            title: "How I built them",
            subtitle: "Design, implementation, and real-world testing",
            icon: "sparkles",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built working versions of each idea and used the problems I encountered to guide further development.",
                  },
                ],
              },
            ],
          },
          {
            id: "side-projects-what-i-owned",
            title: "My responsibilities",
            subtitle: "Product and engineering ownership",
            icon: "code",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I handled architecture, development, deployment, and maintenance, including the hardware work where the project needed it.",
                  },
                ],
              },
            ],
          },
          {
            id: "side-projects-what-changed",
            title: "What I learned",
            subtitle: "Patterns I reused in later projects",
            icon: "target",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The projects gave me working software and reusable technical patterns that informed my later architecture and delivery decisions.",
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: "enigma",
    slug: "enigma",
    title: "Enigma",
    icon: "shield-check",
    isScroller: true,
    blocks: [
      {
        id: "enigma-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Private messages without stored history",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Many messaging services keep accounts, message history, analytics, or other lasting records. I wanted to explore how two people could exchange an encrypted message while the application did not retain its plaintext.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.enigma.body,
              },
            ],
          },
        ],
      },
      {
        id: "enigma-solution-text",
        type: BlockType.RICH_TEXT,
        icon: "key",
        title: "Building layered message encryption",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Enigma encrypts a message before it becomes shareable. Passphrase-based authenticated encryption runs in the browser, and the server adds a private, versioned wrapping transformation without receiving the plaintext or passphrase.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Plaintext and passphrases remain in browser memory.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The application stores no messages, credentials, or usage history.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The same-origin Express service receives encrypted envelope fields only.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "enigma-gallery",
        type: BlockType.IMAGE_GALLERY,
        title: "Enigma in the browser",
        items: [imgObjs.enigmaLive],
      },
      {
        id: "enigma-links",
        type: BlockType.LINKS,
        items: [
          {
            id: "enigma-link-live",
            title: "Open Enigma",
            url: "https://enigma-2zvo.onrender.com",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "code",
            ariaLabel: "Open the deployed Enigma message-encryption application",
          },
        ],
      },
    ],
  },

  {
    id: "interface-systems-lab",
    slug: "interface-systems-lab",
    title: "Interface Systems Lab",
    icon: "layers",
    isScroller: true,
    blocks: [
      {
        id: "interface-systems-lab-text",
        type: BlockType.RICH_TEXT,
        icon: "eye",
        title: "Testing the complete STE interface system",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built the Interface Systems Lab to test the STE interface packages in standalone and combined configurations.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.interfaceLab.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.interfaceLab.details,
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "Each library has its own demonstrations. The interactive workbench and Component Atlas show how the packages behave together.",
              },
            ],
          },
        ],
      },
      diagrams.interfaceSystemsLabContract,
      {
        id: "interface-systems-lab-responsibilities",
        type: BlockType.CARD_GRID,
        title: "Foundation library responsibilities",
        subtitle:
          "The three CSS libraries that define layout, appearance, and interaction behavior.",
        items: [
          {
            id: "interface-systems-lab-layout",
            title: "Layout",
            subtitle: "layout-style-css",
            icon: "layers",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Provides the wrapper, section, grid, stack, and sidebar primitives used by the workbench.",
                  },
                ],
              },
            ],
          },
          {
            id: "interface-systems-lab-paint",
            title: "Themes and appearance",
            subtitle: "ui-style-kit-css",
            icon: "paint-brush",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Provides palette roles, theme modes, and component colors.",
                  },
                ],
              },
            ],
          },
          {
            id: "interface-systems-lab-states",
            title: "Interaction states",
            subtitle: "interactive-surface-css",
            icon: "target",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Provides consistent hover, focus-visible, pressed, active, and disabled behavior for interactive elements.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: BlockType.LINKS,
        id: "interface-systems-lab-links",
        items: [
          {
            id: "interface-systems-lab-link-live",
            title: "View Live Lab",
            url: "https://stesystems.com/lab",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "code",
            ariaLabel: "View Live Lab",
          },
          {
            id: "interface-systems-lab-link-source",
            title: "View Source Code",
            url: "https://github.com/Sanderson-Technology-Enterprises/ste-systems",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "View Interface Systems Lab source code",
          },
        ],
      },
    ],
  },

  {
    id: "interactive-surface-css",
    slug: "interactive-surface-css",
    title: "Interactive Surface CSS",
    icon: "layers",
    isScroller: true,
    blocks: [
      {
        id: "interactive-surface-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Keeping interaction states consistent",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "When buttons, cards, icon controls, and other targets are styled separately, their hover, focus, pressed, and disabled states can become inconsistent as the application grows.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "That makes the interface harder to use and leads developers to repeat the same styling work across components.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Repeated UI work" },
                  {
                    type: "text",
                    text: " occurs when each interactive component implements its own state styling.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Inconsistent behavior" },
                  {
                    type: "text",
                    text: " can occur when hover, focus, active, and disabled styles diverge between controls.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Limited reuse" },
                  {
                    type: "text",
                    text: " makes it harder to share interaction behavior across components.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Visible feedback" },
                  {
                    type: "text",
                    text: " communicates whether a control is available, focused, selected, pressed, or disabled.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🎯" },
              {
                type: "text",
                text: "I wanted one reusable interaction model that would keep the behavior of these controls consistent.",
              },
            ],
          },
        ],
      },

      diagrams.interactiveSurfaceStateModel,

      {
        id: "interactive-surface-solution-text",
        type: BlockType.RICH_TEXT,
        icon: "sparkles",
        title: "A shared interaction primitive",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built Interactive Surface CSS as a reusable primitive for the behavior of buttons, cards, and icon controls. Applications can use it across components and products.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The library defines base, hover, focus-visible, active, pressed, toggled, and disabled states. CSS custom properties let products adjust appearance while keeping their interaction behavior.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The standalone library demonstrates these states, and Interface Systems Lab shows how they work with structure and theme.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Framework-independent CSS" },
                  {
                    type: "text",
                    text: " can be used in different frontend stacks without rewriting the component library.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Configurable tokens" },
                  {
                    type: "text",
                    text: " control appearance, motion, focus-ring treatment, and depth.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Accessible interaction" },
                  {
                    type: "text",
                    text: " includes keyboard focus, reduced-motion support, high contrast, and usable icon target sizes.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🧩" },
              {
                type: "text",
                text: "I extracted the shared state behavior so new interactive components use an existing, consistent contract.",
              },
            ],
          },
        ],
      },

      diagrams.interactiveSurfaceTokenFlow,

      {
        id: "interactive-surface-takeaways",
        type: BlockType.CARD_GRID,
        title: "What the library provides",
        subtitle: "How the interaction model, accessibility, and package delivery work together.",
        items: [
          {
            id: "interactive-surface-takeaway-1",
            title: "Reusable interaction architecture",
            subtitle: "Shared state behavior across components",
            icon: "replace",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I identified the same interaction problems in multiple UI components and built a library to handle them consistently.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Share state styling across components",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Keep theme values and interaction states separate",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Maintain consistent behavior as the UI grows" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "interactive-surface-takeaway-2",
            title: "Accessible defaults",
            subtitle: "Keyboard, pointer, and touch behavior built into the library",
            icon: "shield-check",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I designed the package with accessibility in mind from the start.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Visible keyboard focus treatment" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Reduced-motion support and high-contrast awareness" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Touch-friendly icon-only interaction targets" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "interactive-surface-takeaway-3",
            title: "Packaging and adoption",
            subtitle: "Publish a library that other developers can install and use.",
            icon: "network",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I treated packaging, usage documentation, and browser testing as part of the project.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Token documentation and usage guidance" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Cross-browser checks for interaction behavior" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Published package structure for other applications" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: BlockType.LINKS,
        id: "interactive-surface-links",
        items: [
          {
            id: "interactive-surface-link-1",
            title: "View Source Code",
            url: "https://github.com/Foscat/Interactive-Surface-CSS",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "Link to the Interactive Surface CSS code repository on GitHub",
          },
          {
            id: "interactive-surface-link-2",
            title: "View NPM Package",
            url: "https://www.npmjs.com/package/interactive-surface-css",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "package",
            ariaLabel: "Link to the Interactive Surface CSS package on NPM",
          },
          {
            id: "interactive-surface-link-3",
            title: "Read Documentation",
            url: "https://foscat.github.io/Interactive-Surface-CSS/",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "file-text",
          },
        ],
      },
    ],
  },

  {
    id: "ui-style-kit-css",
    slug: "ui-style-kit-css",
    title: "UI Style Kit CSS",
    icon: "paint-brush",
    isScroller: true,
    blocks: [
      {
        id: "ui-style-kit-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Reusing visual styles across applications",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Teams need reusable styling for interfaces that may use different component frameworks. When colors and state styles are defined differently in every application, onboarding and maintenance take more work.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Inconsistent styles" },
                  {
                    type: "text",
                    text: " can develop when class patterns drift across pages and components.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Repeated setup" },
                  {
                    type: "text",
                    text: " takes time away from building the interface.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "ui-style-kit-solution-text",
        type: BlockType.RICH_TEXT,
        icon: "sparkles",
        title: "20 UI styles and 25 color schemes",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built ui-style-kit-css as an npm library with 20 UI styles and 25 color schemes. Teams can change the visual design and palette while keeping their existing semantic markup and component structure.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I started the repository on May 24, 2026. The standalone demo shows the theme library, while Interface Systems Lab shows how its theme roles work with layout and interaction.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "20 UI styles with distinct visual treatments" }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "25 color schemes using shared semantic roles" }],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Install through npm in an existing frontend project",
                  },
                ],
              },
            ],
          },
        ],
      },
      diagrams.uiStyleKitTokenFlow,
      {
        id: "ui-style-kit-gallery",
        type: BlockType.IMAGE_GALLERY,
        title: "UI Style Kit CSS preview",
        items: [imgObjs.uiStyleKitSocialCard],
      },
      {
        type: BlockType.LINKS,
        id: "ui-style-kit-links",
        items: [
          {
            id: "ui-style-kit-link-github",
            title: "View Source Code",
            url: "https://github.com/Foscat/ui-style-kit-css",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "Link to the ui-style-kit-css repository on GitHub",
          },
          {
            id: "ui-style-kit-link-npm",
            title: "View NPM Package",
            url: "https://www.npmjs.com/package/ui-style-kit-css",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "package",
            ariaLabel: "Link to the ui-style-kit-css package on NPM",
          },
          {
            id: "ui-style-kit-link-docs",
            title: "Read Documentation",
            url: "https://foscat.github.io/ui-style-kit-css/",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "file-text",
            ariaLabel: "Link to the ui-style-kit-css documentation site",
          },
        ],
      },
    ],
  },

  /* ============================================================
       Layout Style CSS
       ============================================================ */
  {
    id: "layout-style-css",
    slug: "layout-style-css",
    title: "Layout Style CSS",
    icon: "target",
    isScroller: true,
    blocks: [
      {
        id: "layout-style-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Sharing responsive layout rules across applications",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Responsive wrappers, sidebars, grids, split sections, and spacing need consistent layout rules. When these rules are mixed with theme and state styles, they are harder to reuse across applications.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built Layout Style CSS to handle spatial composition. ui-style-kit-css manages themes and visual surface roles, and interactive-surface-css provides interaction states.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Repeated layout work" },
                  {
                    type: "text",
                    text: " occurs when pages recreate the same wrappers, grids, stacks, and sidebar behavior.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Mixed responsibilities" },
                  {
                    type: "text",
                    text: " make layout and theme rules harder to maintain.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Responsive testing" },
                  {
                    type: "text",
                    text: " needs to cover sidebars, content widths, and overflow.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "layout-style-preview",
        type: BlockType.IMAGE_GALLERY,
        title: "Layout Style CSS documentation and demo",
        items: [imgObjs.layoutStyleSocialCard],
      },
      diagrams.layoutStyleBundleFlow,
      {
        id: "layout-style-solution-text",
        type: BlockType.RICH_TEXT,
        icon: "sparkles",
        title: "Reusable responsive layout primitives",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Layout Style CSS provides reusable classes for page wrappers, content regions, sidebars, grids, stacks, clusters, panes, spacing, and layout personalities. The theme library handles colors and component appearance.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The standalone demo shows the layout primitives in use. Interface Systems Lab tests them alongside the other interface libraries.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Layout classes such as " },
                  { type: "strong", text: ".ly-wrapper, .ly-section, .ly-stack, .ly-grid" },
                  { type: "text", text: ", and " },
                  { type: "strong", text: ".ly-sidebar" },
                  { type: "text", text: " define reusable page structure." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Switchable layout styles let the same content use compact, editorial, maximalist, synthwave, or other arrangements without changing the page components.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "This portfolio uses the library through global stylesheet imports, theme context attributes, and shared layout components.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "layout-style-takeaways",
        type: BlockType.CARD_GRID,
        title: "What the layout library handles",
        subtitle: "How responsive page structure fits into the STE interface system.",
        items: [
          {
            id: "layout-style-takeaway-1",
            title: "Separation of responsibilities",
            subtitle: "Separate layout, theme, and interaction styling",
            icon: "replace",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "layout-style-css handles page structure, ui-style-kit-css manages visual themes, and interactive-surface-css manages interaction states.",
                  },
                ],
              },
            ],
          },
          {
            id: "layout-style-takeaway-2",
            title: "Reusable responsive layouts",
            subtitle: "Shared wrappers, grids, stacks, and sidebars",
            icon: "eye",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I use tested layout classes across portfolio pages, documentation, dashboards, and other product interfaces.",
                  },
                ],
              },
            ],
          },
          {
            id: "layout-style-takeaway-3",
            title: "Package delivery",
            subtitle: "Documentation, package exports, and demonstrations",
            icon: "file-text",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I documented the library, verified its releases, and built a demonstration so developers could install it in their own applications.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: BlockType.LINKS,
        id: "layout-style-links",
        items: [
          {
            id: "layout-style-link-github",
            title: "View Source Code",
            url: "https://github.com/Foscat/layout-style-css",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "Link to the layout-style-css repository on GitHub",
          },
          {
            id: "layout-style-link-npm",
            title: "View NPM Package",
            url: "https://www.npmjs.com/package/layout-style-css",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "package",
            ariaLabel: "Link to the layout-style-css package on NPM",
          },
          {
            id: "layout-style-link-docs",
            title: "Read Documentation",
            url: "https://foscat.github.io/Layout-Style-CSS/",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "file-text",
            ariaLabel: "Link to the layout-style-css documentation site",
          },
          {
            id: "layout-style-link-demo",
            title: "View Demo",
            url: "https://foscat.github.io/Layout-Style-CSS/",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "code",
            ariaLabel: "Link to the layout-style-css demo site",
          },
        ],
      },
    ],
  },

  {
    id: "mern-template",
    slug: "mern-app-template-with-auth",
    title: "MERN App Template with Auth",
    icon: "key",
    isScroller: true,
    blocks: [
      {
        id: "mern-template-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "Starting new full-stack projects",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "A new full-stack application needs authentication, protected routes, API wiring, session handling, and deployment configuration before much product work can begin.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I wanted a starter that already included routing, API organization, the authentication lifecycle, build scripts, and deployment configuration.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Repeated setup work" },
                  {
                    type: "text",
                    text: " is required whenever a project recreates its authentication and routing foundations.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Inconsistent application structure" },
                  {
                    type: "text",
                    text: " can leave early prototypes without the structure needed for production.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Session handling" },
                  {
                    type: "text",
                    text: " requires attention to token expiration and renewal even in simple applications.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🏗️" },
              {
                type: "text",
                text: "I wanted a starting point that would let me build the application while using dependable authentication and deployment patterns.",
              },
            ],
          },
        ],
      },

      {
        id: "mern-template-solution-text",
        type: BlockType.RICH_TEXT,
        icon: "sparkles",
        title: "A MERN template with authentication",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.mern.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.mern.details,
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Access and refresh tokens" },
                  {
                    type: "text",
                    text: " combine short-lived access tokens with an HTTP-only refresh cookie.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Protected frontend routes" },
                  {
                    type: "text",
                    text: " include a dashboard structure ready for authenticated workflows.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Production deployment" },
                  {
                    type: "text",
                    text: " uses one server to serve both the API and built client.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🔐" },
              {
                type: "text",
                text: "The template gives me a repeatable starting point for future applications.",
              },
            ],
          },
        ],
      },
      {
        id: "mern-template-gallery",
        type: BlockType.IMAGE_GALLERY,
        title: "MERN template preview",
        items: [imgObjs.mernTemplateSocialCard],
      },

      diagrams.mernAuthLifecycle,
      diagrams.mernDeploymentFlow,

      {
        id: "mern-template-takeaways",
        type: BlockType.CARD_GRID,
        title: "What the template includes",
        subtitle: "Authentication, reusable application structure, and production deployment.",
        items: [
          {
            id: "mern-template-takeaway-1",
            title: "Session and authentication flow",
            subtitle: "Handling both initial login and token expiration",
            icon: "shield-check",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The authentication flow handles short-lived access tokens, session renewal through refresh tokens, and retries when a request encounters an expired token.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "JWT bearer auth for protected API calls" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "HTTP-only refresh cookie for session continuation" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Queued retry flow to avoid refresh storms" }],
                  },
                ],
              },
            ],
          },
          {
            id: "mern-template-takeaway-2",
            title: "Reusable full-stack structure",
            subtitle: "A common starting point for new applications",
            icon: "code",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I built the template so new projects could start with an established application structure and working session behavior.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Separate frontend and backend directories" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Protected routes and a dashboard structure",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Environment-aware startup and build scripts" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "mern-template-takeaway-3",
            title: "Deployment and maintenance",
            subtitle: "Application structure that is ready for hosting",
            icon: "target",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I included the deployment and documentation work in the starter so future applications could build on it.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Single-service deployment for the API and built client",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "JSDoc support for documenting the codebase" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "A starting point for internal tools, admin apps, and early SaaS products",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  /* ============================================================
       Greenhouse Climate Controller
       ============================================================ */

  {
    id: "greenhouse",
    title: "Greenhouse Controller",
    icon: "recycle",
    isScroller: true,
    blocks: [
      {
        id: "greenhouse-problem-text",
        type: BlockType.RICH_TEXT,
        icon: "warning",
        title: "The problem with manual climate control",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "A greenhouse needs stable environmental conditions for year-round plant growth, especially when physical access is limited.",
              },
              {
                type: "strong",
                text: " Checking and adjusting temperature and humidity manually makes consistent control difficult.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Temperature and humidity change throughout the day as weather, sunlight, and airflow vary. Manual adjustments can be delayed or inconsistent.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [{ type: "text", text: "Delayed responses to environmental changes." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Variable growing conditions." }],
              },
              {
                type: "li",
                children: [{ type: "text", text: "Frequent manual checks." }],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I needed continuous environmental monitoring and control when nobody was available to make adjustments.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The controller needed to respond to live environmental changes on its own.",
              },
            ],
          },
        ],
      },
      diagrams.greenhouseMentalModel,
      {
        id: "greenhouse-control-board",
        type: BlockType.IMAGE_GALLERY,
        title: "Greenhouse control board",
        items: [imgObjs.greenhouseControls, imgObjs.greenhouseHookedup],
      },
      {
        id: "greenhouse-solution-text",
        type: BlockType.RICH_TEXT,
        title: "Building a sensor-driven control loop",
        icon: "sparkles",
        content: [
          {
            type: "p",
            children: [
              {
                type: "strong",
                children: [
                  {
                    type: "text",
                    text: EARLIER_WORK_COPY.greenhouse.body,
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.greenhouse.details,
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "text", text: "Onboard sensors measure temperature and humidity." },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "Relays control heaters, circulation fans, vents, humidifiers, dehumidifiers, and lighting.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The control logic checks thresholds and device states before switching equipment.",
                  },
                ],
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The controller continuously reads sensor feedback and adjusts connected equipment to maintain the target environment.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Configurable operating profiles define target ranges for different growth stages, so the operator can select the profile and let the controller handle ongoing adjustments.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "I designed the controller to respond quickly to environmental changes with minimal manual intervention.",
              },
            ],
          },
        ],
      },
      {
        id: "greenhouse-takeaways",
        type: BlockType.CARD_GRID,
        title: "What I learned building the controller",
        subtitle: "Sensor integration, limited hardware resources, and continuous operation.",
        items: [
          {
            id: "gh-takeaway-1",
            title: "Automation and control systems",
            subtitle: "Responding to changing conditions with sensor feedback",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The project gave me hands-on experience with real-time control, sensor integration, and the challenges of connecting software to physical equipment.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Sample sensor feedback and evaluate thresholds.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Switch equipment automatically as environmental conditions change.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Handle errors and recover gracefully when a sensor or actuator fails.",
                      },
                    ],
                  },
                ],
              },
            ],
            icon: "replace",
          },
          {
            id: "gh-takeaway-2",
            title: "Working within embedded hardware limits",
            subtitle: "Operating continuously on a Raspberry Pi Zero",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The available hardware made efficient processing, simple state handling, and reliable operation important.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Process readings with limited memory.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Recover from transient sensor failures.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Keep the controller running across repeated operations.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  { type: "inlineIcon", icon: "🧠" },
                  {
                    type: "text",
                    text: "I kept processing and state transitions simple so the controller could run reliably.",
                  },
                ],
              },
            ],
          },
          {
            id: "gh-takeaway-3",
            title: "Reliability during continuous operation",
            subtitle: "Handling environmental changes and equipment failures",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I designed the controller for continuous use, including predictable equipment behavior when conditions vary.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Fail-safe defaults and error handling." }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Automatic adjustments with limited manual intervention.",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Continuous sensor feedback to maintain target conditions.",
                      },
                    ],
                  },
                ],
              },
              {
                type: "blockquote",
                children: [
                  {
                    type: "text",
                    text: "The controller accounts for environmental variability and equipment failure modes.",
                  },
                ],
              },
            ],
            icon: "target",
          },
        ],
      },
      {
        id: "greenhouse-links",
        type: BlockType.LINKS,
        items: [
          {
            id: "greenhouse-link-1",
            title: "View Source Code",
            url: "https://github.com/Foscat/greenhouse",
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "Link to the Greenhouse Climate Controller code repository on GitHub",
          },
        ],
      },
    ],
  },

  /* ============================================================
       D20 King
       ============================================================ */

  {
    id: "d20",
    slug: "d20-king",
    title: "D20 King",
    icon: "module",
    isScroller: true,
    blocks: [
      {
        id: "d20-problem-text",
        icon: "warning",
        type: BlockType.RICH_TEXT,
        title: "Organizing long-running campaigns",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Dungeon Masters often manage campaigns over months or years using documents, spreadsheets, and separate notes. As the world grows, relationships between characters, places, and encounters are harder to track.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I treated campaign planning as a structured model of story arcs, encounters, entities, rewards, and branching paths. That gave me a way to organize the relationships as a campaign expanded.",
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Campaign hierarchy" },
                  {
                    type: "text",
                    text: " defines the relationships between encounters, rooms, and acts.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Growing campaign data" },
                  { type: "text", text: " gets harder to navigate over time." },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Branching paths" },
                  {
                    type: "text",
                    text: " require Dungeon Masters to track narrative branches and state changes.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "🗺️" },
              {
                type: "text",
                text: "I wanted a data model that could organize long-running stories and the relationships within them.",
              },
            ],
          },
        ],
      },
      {
        id: "d20-screenshots",
        type: BlockType.IMAGE_GALLERY,
        title: "D20 King development screenshots",
        items: [imgObjs.d20Dashboard, imgObjs.opponentEditor],
      },
      {
        id: "d20-solution-text",
        icon: "sparkles",
        type: BlockType.RICH_TEXT,
        title: "Building a campaign data model",
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I structured D20 King around a hierarchy of campaign records. The main layers are ",
              },
              {
                type: "strong",
                text: "Storybook -> Act -> Room -> Encounter -> Opponent / Reward",
              },
              {
                type: "text",
                text: ", giving Dungeon Masters a consistent way to organize campaign material.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: EARLIER_WORK_COPY.d20.body,
              },
            ],
          },
          {
            type: "ul",
            children: [
              {
                type: "li",
                children: [
                  { type: "strong", text: "Modular campaign components" },
                  {
                    type: "text",
                    text: " allows narrative elements to be reorganized or extended within the hierarchy.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "Navigable hierarchy" },
                  {
                    type: "text",
                    text: " supports larger, long-running stories.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  { type: "strong", text: "An extensible model" },
                  {
                    type: "text",
                    text: " allows additional entities or game mechanics to fit into the existing structure.",
                  },
                ],
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              { type: "inlineIcon", icon: "📚" },
              {
                type: "text",
                text: "Rooms, encounters, opponents, and rewards have defined relationships within the campaign.",
              },
            ],
          },
        ],
      },
      diagrams.domainModel,
      {
        id: "d20-takeaways",
        type: BlockType.CARD_GRID,
        title: "What I learned building D20 King",
        subtitle: "Domain modeling, campaign planning, and reusable narrative components.",
        items: [
          {
            id: "d20-takeaway-1",
            title: "Hierarchical MERN data modeling",
            subtitle: "Keep campaign relationships consistent as the story grows.",
            icon: "code",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I modeled campaigns using the hierarchy ",
                  },
                  {
                    type: "strong",
                    text: "Storybook → Act → Room → Encounter",
                  },
                  {
                    type: "text",
                    text: ", giving each record a defined place in the story.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Defined relationships between narrative layers",
                      },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Ownership boundaries between entities" }],
                  },
                  {
                    type: "li",
                    children: [
                      {
                        type: "text",
                        text: "Room for additional entity types",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: "d20-takeaway-2",
            title: "Interface design for Dungeon Masters",
            subtitle: "A UI organized around the way creators plan campaigns",
            icon: "paint-brush",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "I designed the interface for Dungeon Masters as ",
                  },
                  {
                    type: "strong",
                    text: "primary content creators",
                  },
                  {
                    type: "text",
                    text: ", aligning the screens with the underlying campaign model.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Reorganize campaign content while retaining records" },
                    ],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Reuse campaign components" }],
                  },
                  {
                    type: "li",
                    children: [{ type: "text", text: "Iterate on locations and encounters" }],
                  },
                ],
              },
            ],
          },
          {
            id: "d20-takeaway-3",
            title: "Flexible campaign planning",
            subtitle: "Defined relationships with room for creative changes",
            icon: "file-text",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The hierarchy keeps the campaign's structure in place as authors update its encounters, entities, and rewards.",
                  },
                ],
              },
              {
                type: "ul",
                children: [
                  {
                    type: "li",
                    children: [{ type: "text", text: "Defined campaign structure" }],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Flexibility within encounters and entities" },
                    ],
                  },
                  {
                    type: "li",
                    children: [
                      { type: "text", text: "Consistent relationships as a campaign grows" },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

const sideProjectSectionOrder = [
  "overview",
  "enigma",
  "interface-systems-lab",
  "layout-style-css",
  "ui-style-kit-css",
  "interactive-surface-css",
  "mern-template",
  "greenhouse",
  "d20",
];

sideProjectSections.sort(
  (firstSection, secondSection) =>
    sideProjectSectionOrder.indexOf(firstSection.id) -
    sideProjectSectionOrder.indexOf(secondSection.id)
);

Object.freeze(sideProjectSections);
export default sideProjectSections;
