/**
 * @file src/assets/data/content/sanderson-technology-enterprises/index.js
 * @description Public-safe case study content for Sanderson Technology Enterprises work.
 * @module assets/data/content/sanderson-technology-enterprises
 */

import { BlockType, PageRoute } from "types/ui.types.js";
import contentCreatorPlatformPromo from "assets/videos/ste/content-creator-platform-promo.mp4";
import scrapYardSystemPromo from "assets/videos/ste/salvage-yard-system-promo.mp4";
import diagrams from "./diagrams.js";

const sandersonLogo = "/ste-corporate-logo.webp";

const PUBLIC_STE_URL = "https://sandersontechnologyenterprises.com/";
const SCRAP_YARD_SYSTEM_URL = `${PUBLIC_STE_URL}work/salvage-yard-system`;
const CONTENT_CREATOR_PLATFORM_URL = `${PUBLIC_STE_URL}work/digital-creator-system`;
const INTERFACE_SYSTEMS_LAB_URL = "https://stesystems.com/lab";
const INTERFACE_SYSTEMS_LAB_REPO =
  "https://github.com/Sanderson-Technology-Enterprises/ste-systems";

const sandersonTechnologyEnterprisesSections = [
  {
    id: "ste-overview",
    title: "STE Overview",
    navLabel: "Overview",
    subtitle: "Flagship product engineering across STE platforms and interface infrastructure",
    icon: "building",
    isScroller: true,
    blocks: [
      {
        id: "ste-overview-text",
        title: "Sanderson Technology Enterprises",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "My work at Sanderson Technology Enterprises began in 2025 and centers on ",
              },
              { type: "strong", text: "custom web platform development" },
              {
                type: "text",
                text: " for public business websites, reusable product foundations, admin surfaces, and interface systems.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I began as a Senior Developer in 2025 and became Founder & Product Engineer in May 2026. My work now spans developer tooling, modular platform contracts, shared operational modules, and configurable products for specialized businesses.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The case study covers the public architecture, product workflows, and release evidence for STE platforms.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-sdk",
    title: "STE-SDK and CLI",
    navLabel: "SDK / CLI",
    subtitle: "Read-only developer tooling and reproducible platform compatibility",
    icon: "terminal",
    isScroller: true,
    blocks: [
      {
        id: "ste-sdk-validation",
        title: "Developer tooling",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I designed and published the STE-SDK and CLI for reading STE system configuration, validating manifests, inspecting package compatibility, and diagnosing installed consumers. SDK and CLI 1.2.2 have verified registry bytes and cold-install evidence.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "SDK diagnostics inspect payment and workforce bindings and fleet evidence. The CLI exposes fleet inspection alongside the configuration and package checks. These tools let consumer teams identify compatibility and evidence issues before a platform adoption or release.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I maintain immutable platform records, including published record 1.1.0 for the Golden Goose Setup pilot, with a defined rollback selection. The record captures exact package inputs and release evidence for reproducible adoption.",
              },
            ],
          },
        ],
      },
      {
        id: "ste-sdk-delivery",
        title: "Release and acceptance evidence",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The platform release process distinguishes published package evidence, installed consumer compatibility, hosted runtime behavior, and provider acceptance. Each has its own verification boundary and can be evaluated independently.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-core",
    title: "STE-Core",
    navLabel: "Core",
    subtitle: "Six independently versioned runtime foundation packages",
    icon: "layers",
    isScroller: true,
    blocks: [
      {
        id: "ste-core-foundation",
        title: "Runtime contracts and execution context",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "STE-Core defines runtime-validated contracts and configuration, execution context, module and provider lifecycle, and testing. I separated these concerns so modules own capabilities, providers own external implementation, and applications own business meaning.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The six-package foundation includes core-config 1.0.0, core-contracts 1.1.0, core-module-runtime 1.0.0, core-provider-runtime 1.0.0, core-runtime 1.1.0, and core-testing 1.0.0. Compatibility and installation evidence are tied to the exact package versions.",
              },
            ],
          },
        ],
      },
      diagrams.platformComposition,
    ],
  },
  {
    id: "ste-payments",
    title: "STE-Payments",
    navLabel: "Payments",
    subtitle: "Provider-neutral payment orchestration and reconciliation",
    icon: "credit-card",
    isScroller: true,
    blocks: [
      {
        id: "ste-payment-contracts",
        title: "Payment contracts and provider integrations",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I developed provider-neutral payment contracts with Stripe and PayPal integrations. The module coordinates payment operations, provider binding, idempotency, and webhook reconciliation across consumer platforms.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The platform record includes Payments 1.1.0, Stripe provider 1.2.0, and PayPal provider 1.4.0. SDK inspection provides configuration and compatibility diagnostics while the module and providers handle payment execution.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-workforce",
    title: "STE-Workforce",
    navLabel: "Workforce",
    subtitle: "Operational scheduling, time clocks, attendance, and exports",
    icon: "calendar",
    isScroller: true,
    blocks: [
      {
        id: "ste-workforce-operations",
        title: "Workforce module",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I developed the Workforce release candidate for scheduling, time clocks, attendance, expense tracking, and payroll exports. The module exposes reusable contracts for business systems that need consistent workforce records and operational workflows.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The current Workforce workspace is at 1.0.0-rc.9. Consumer integration and hosted acceptance are evaluated through their own evidence.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-setup",
    title: "STE-Setup",
    navLabel: "Setup",
    subtitle: "Versioned, resumable application onboarding and configuration",
    icon: "settings",
    isScroller: true,
    blocks: [
      {
        id: "ste-setup-onboarding",
        title: "Onboarding and platform selection",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built STE-Setup around versioned and resumable onboarding, configuration, and platform selection. The Golden Goose pilot uses STE-Setup 0.1.0-rc.1 with the published platform record 1.1.0 and a documented rollback selection.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The setup workflow records configuration progress and compatibility inputs so an installation can be resumed and reviewed through its own evidence.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-website",
    title: "Company Website",
    navLabel: "Company Site",
    subtitle: "Public web presence for Sanderson Technology Enterprises",
    icon: "monitor",
    isScroller: true,
    blocks: [
      {
        id: "ste-website-logo",
        title: "Public Brand Surface",
        type: BlockType.IMAGE_GALLERY,
        items: [
          {
            id: "ste-logo-preview",
            src: sandersonLogo,
            alt: "Sanderson Technology Enterprises logo",
            title: "Sanderson Technology Enterprises",
            caption: "Current Sanderson Technology Enterprises blue-and-gold corporate identity.",
            ariaLabel: "Sanderson Technology Enterprises logo preview",
          },
        ],
      },
      {
        id: "ste-website-text",
        title: "Public Site Delivery",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built the public Sanderson Technology Enterprises website as an SEO-aware business surface for custom web platforms, branded websites, admin dashboards, and workflow tooling.",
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
                    text: "The site presents services, contact paths, trust-building copy, and brand direction without requiring a heavy application runtime.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "The content model keeps the public story focused on capability, credibility, and a clear path for prospective clients to start a conversation.",
                  },
                ],
              },
            ],
          },
        ],
      },
      diagrams.publicSiteJourney,
    ],
  },
  {
    id: "ste-content-creator-platform",
    title: "Digital Creator System (DCS)",
    navLabel: "Digital Creator",
    subtitle: "White-label publishing, membership, and operations foundation",
    icon: "network",
    isScroller: true,
    blocks: [
      {
        id: "ste-content-creator-platform-text",
        title: "A Branded Home for Creator-Led Businesses",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The Digital Creator System is a demo-ready configurable creator CMS for creators, educators, communities, and subscription brands. It supports content authoring, protected media, memberships, subscriptions, role-based dashboards, entitlements, compliance operations, and configurable branding.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "My MERN-App-Template+Auth provides the starting structure for authentication, protected routes, API organization, deployment shape, and documentation habits. The product builds on that reusable foundation with branded discovery, protected media, membership access, creator operations, and first-party insights.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The public story is practical white-label architecture: a configurable product foundation that can support distinct creator brands without rebuilding the core platform for every launch.",
              },
            ],
          },
        ],
      },
      diagrams.contentCreatorPlatformFlow,
      {
        id: "ste-content-creator-platform-video",
        title: "Digital Creator System Demonstration",
        type: BlockType.VIDEO,
        src: contentCreatorPlatformPromo,
        mimeType: "video/mp4",
        caption:
          "See how the platform brings branded discovery, membership access, protected content, and creator operations into one product experience.",
        ariaLabel: "Digital Creator System product demonstration",
        captionSrc: "/media/digital-creator-system.en.vtt",
      },
      {
        id: "ste-content-creator-platform-link",
        title: "Digital Creator System Product Page",
        type: BlockType.LINKS,
        items: [
          {
            id: "ste-link-content-creator-platform",
            title: "View Digital Creator System",
            url: CONTENT_CREATOR_PLATFORM_URL,
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "monitor",
            ariaLabel: "View the public Digital Creator System product page",
          },
        ],
      },
    ],
  },
  {
    id: "ste-scrap-yard-system",
    title: "Salvage Yard System",
    navLabel: "Salvage Yard",
    subtitle: "Configurable MERN inventory, commerce, and operational platform for salvage yards",
    icon: "layers",
    isScroller: true,
    blocks: [
      {
        id: "ste-scrap-yard-system-text",
        title: "Inventory Operations Joined to Commerce",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built and deployed the Salvage Yard System (SYS), a configurable MERN platform that connects VIN-based vehicle and part intake, yard mapping, inventory, catalog publication, point of sale, fulfillment, and payment reconciliation.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Development began July 15, 2026. I mapped an 11-acre yard and optimized intake database operations, giving staff better visibility into where vehicles and parts are located and how inventory changes flow into customer-facing listings.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The platform supports client-specific configuration and managed upgrades, with release evidence and acceptance gates that keep each deployment tied to its own inventory, provider setup, and operational needs.",
              },
            ],
          },
        ],
      },
      diagrams.scrapyardCommerceLoop,
      {
        id: "ste-scrap-yard-system-video",
        title: "Salvage Yard System Demonstration",
        type: BlockType.VIDEO,
        src: scrapYardSystemPromo,
        mimeType: "video/mp4",
        caption:
          "See the industry-focused foundation for searchable inventory, customer ordering, worker queues, and connected yard operations.",
        ariaLabel: "Salvage Yard System product demonstration",
        transcript: [
          "0:04 - Modernize yard operations while retaining established workflows. The STE identity appears against a dark backdrop.",
          "0:18 - Valuable inventory can be difficult to find through phone calls and manual walk checks.",
          "0:36 - Existing inventory sheets can become a searchable, branded e-commerce catalog.",
          "0:55 - Buyers can find parts by vehicle, part, condition, color, location, availability, and price.",
          "1:16 - Customer reservations and orders flow into organized work for staff at the yard.",
          "1:36 - The owner dashboard presents search demand, inventory movement, sales activity, and workflow performance.",
          "1:52 - The platform adapts to yard branding, CSV/XLSX data imports, English and US-Spanish customer journeys, inventory controls, team roles, and future expansion.",
          "2:06 - STE invites operators to schedule a modernization consultation around their own workflows.",
        ],
      },
      {
        id: "ste-scrap-yard-system-focus",
        title: "Reusable Product Direction",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "ste-scrapyard-inventory",
            title: "Inventory Clarity",
            subtitle: "Cleaner internal operations",
            icon: "file-text",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The internal side makes stock status, listings, and operational updates easier to manage through a web-based workflow.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-scrapyard-commerce",
            title: "Customer Commerce",
            subtitle: "Friction-light storefront",
            icon: "monitor",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "The customer side exposes available inventory through a user-friendly storefront instead of forcing buyers through ad hoc calls or disconnected listings.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "ste-scrap-yard-system-link",
        title: "Salvage Yard System Product Page",
        type: BlockType.LINKS,
        items: [
          {
            id: "ste-link-scrap-yard-system",
            title: "View Salvage Yard System",
            url: SCRAP_YARD_SYSTEM_URL,
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "monitor",
            ariaLabel: "View the public Salvage Yard System product page",
          },
        ],
      },
    ],
  },
  {
    id: "ste-equipment-rental",
    title: "Equipment Rental System",
    navLabel: "Equipment Rental",
    subtitle: "Reusable dealer-specific rental and payment workflows",
    icon: "truck",
    isScroller: true,
    blocks: [
      {
        id: "ste-equipment-rental-workflows",
        title: "Dealer-specific product architecture",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I built Equipment Rental System as a reusable rental product using Cloudflare Workers, independent D1 databases, and Stripe integration for separately configured dealers.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The demonstration workflows cover equipment availability, rental requests, dealer operations, and payment-related flows. The deployment model gives each dealer an independent configuration and persistence boundary.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-interface-system",
    title: "Interface System",
    navLabel: "Interface System",
    subtitle:
      "Six published packages for layout, theme, feedback, icons, motion, and React composition",
    icon: "target",
    isScroller: true,
    blocks: [
      {
        id: "ste-interface-system-text",
        title: "Reusable Interface Layers",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "STE product surfaces use six coordinated packages. Layout Style CSS owns responsive structure, UI Style Kit CSS owns paint and themes, Interactive Surface CSS owns feedback, UI Style Kit Icons provides themed artwork, Motion Style CSS supplies lifecycle choreography, and STE-USK-React provides accessible semantic components.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "STE Systems Lab is the public integration showcase. Its workbench exercises 20 UI styles, 25 color palettes, 20 layout personalities, and configurable density and interaction depth. This portfolio consumes the latest six-package composition directly.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "The interface system keeps product work focused on business flows while shared packages provide reusable responsive, visual, interaction, and lifecycle contracts.",
              },
            ],
          },
        ],
      },
      diagrams.interfaceSystemFlow,
      {
        id: "ste-interface-system-layers",
        title: "Layer Responsibilities",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "ste-interface-layer-layout",
            title: "Layout Style CSS",
            subtitle: "Responsive structure",
            iconName: "grid",
            url: "https://foscat.github.io/Layout-Style-CSS/",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open the Layout Style CSS documentation",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Owns wrappers, sections, grids, stacks, sidebars, and responsive rhythm across product surfaces.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-paint",
            title: "UI Style Kit CSS",
            subtitle: "Theme and visual paint",
            iconName: "palette",
            url: "https://foscat.github.io/ui-style-kit-css/",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open the UI Style Kit CSS documentation",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Owns palette roles, theme modes, surface color, and visual system expression.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-icons",
            title: "UI Style Kit Icons",
            subtitle: "Semantic iconography",
            iconName: "module",
            url: "https://www.npmjs.com/package/ui-style-kit-icons",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open the UI Style Kit Icons npm package",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "ui-style-kit-icons owns semantic icons, theme-aware artwork, selectable packs, and the shared icon component contract.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-behavior",
            title: "Interactive Surface CSS",
            subtitle: "Interaction states",
            iconName: "cursor",
            url: "https://foscat.github.io/Interactive-Surface-CSS/",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open the Interactive Surface CSS documentation",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Owns buttons, links, cards, focus-visible treatment, active states, and repeatable interaction styling.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-motion",
            title: "Motion Style CSS",
            subtitle: "Lifecycle motion",
            iconName: "play",
            url: "https://www.npmjs.com/package/@sanderson-technology-enterprises/motion-style-css",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open Motion Style CSS npm package",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Owns entrance, exit, and lifecycle choreography with reduced-motion support.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-react",
            title: "STE-USK-React",
            subtitle: "Accessible React composition",
            iconName: "code",
            url: "https://www.npmjs.com/package/@sanderson-technology-enterprises/ste-usk-react",
            target: "_blank",
            rel: "noopener noreferrer",
            ctaText: "Open Library",
            ariaLabel: "Open STE-USK-React npm package",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Owns semantic React components that compose the shared layout, theme, icon, interaction, and motion packages.",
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
    id: "ste-links",
    title: "Public Links",
    navLabel: "Links",
    subtitle: "Only public destinations are linked from this case study",
    icon: "network",
    isScroller: true,
    blocks: [
      {
        id: "ste-public-links",
        title: "Related Public Surfaces",
        type: BlockType.LINKS,
        items: [
          {
            id: "ste-link-website",
            title: "Visit STE Website",
            url: PUBLIC_STE_URL,
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "monitor",
            ariaLabel: "Visit STE Website",
          },
          {
            id: "ste-link-interface-systems-lab",
            title: "View Interface Systems Lab",
            url: INTERFACE_SYSTEMS_LAB_URL,
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "layers",
            ariaLabel: "View Interface Systems Lab",
          },
          {
            id: "ste-link-interface-system-case-study",
            title: "Explore the Interface System Case Study",
            url: PageRoute.INTERFACE_SYSTEM,
            local: true,
            icon: "target",
            ariaLabel: "Explore the Interface System case study",
          },
          {
            id: "ste-link-interface-systems-lab-source",
            title: "View Interface Systems Lab Source",
            url: INTERFACE_SYSTEMS_LAB_REPO,
            rel: "noopener noreferrer",
            target: "_blank",
            icon: "network",
            ariaLabel: "View Interface Systems Lab Source",
          },
          {
            id: "ste-link-layout-style-css",
            title: "View Layout Style CSS",
            url: `${PageRoute.SIDE_PROJECTS}#layout-style-css`,
            local: true,
            icon: "layers",
            ariaLabel: "View Layout Style CSS",
          },
          {
            id: "ste-link-ui-style-kit-css",
            title: "View UI Style Kit CSS",
            url: `${PageRoute.SIDE_PROJECTS}#ui-style-kit-css`,
            local: true,
            icon: "paint-brush",
            ariaLabel: "View UI Style Kit CSS",
          },
          {
            id: "ste-link-interactive-surface-css",
            title: "View Interactive Surface CSS",
            url: `${PageRoute.SIDE_PROJECTS}#interactive-surface-css`,
            local: true,
            icon: "target",
            ariaLabel: "View Interactive Surface CSS",
          },
          {
            id: "ste-link-mern-template",
            title: "View MERN Template",
            url: `${PageRoute.SIDE_PROJECTS}#mern-template`,
            local: true,
            icon: "network",
            ariaLabel: "View MERN Template",
          },
        ],
      },
    ],
  },
];

export default sandersonTechnologyEnterprisesSections;
