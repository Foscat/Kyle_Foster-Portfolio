/**
 * @file src/assets/data/content/sanderson-technology-enterprises/index.js
 * @description Public-safe case study content for Sanderson Technology Enterprises work.
 * @module assets/data/content/sanderson-technology-enterprises
 */

import { BlockType, PageRoute } from "types/ui.types.js";
import contentCreatorPlatformPromo from "assets/videos/ste/content-creator-platform-promo.mp4";
import scrapYardSystemPromo from "assets/videos/ste/salvage-yard-system-promo.mp4";
import diagrams from "./diagrams.js";
import { STE_CASE_COPY } from "../portfolioCopy.js";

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
    title: STE_CASE_COPY.overview.heading,
    navLabel: "Overview",
    subtitle: "The platforms, tools, and interface libraries I build at STE",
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
                text: "My work at Sanderson Technology Enterprises began in 2025, focused on ",
              },
              { type: "strong", text: "custom web platform development" },
              {
                type: "text",
                text: " for business websites, reusable product foundations, administrative tools, and interface libraries.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.overview.body,
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "This case study follows the architecture, product workflows, and verified releases behind my STE work.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-sdk",
    title: STE_CASE_COPY.sdk.heading,
    navLabel: "SDK / CLI",
    subtitle: "Read-only developer tools for configuration and package compatibility",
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
                text: STE_CASE_COPY.sdk.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The SDK checks payment and workforce bindings along with fleet records. Its CLI gives consumer teams access to those checks, so they can find configuration, compatibility, and release-record issues before adopting a package or releasing a platform.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I maintain immutable platform records, including published record 1.1.0 for the Golden Goose Setup pilot. Each record identifies the exact package inputs, release evidence, and recorded rollback selection.",
              },
            ],
          },
        ],
      },
      {
        id: "ste-sdk-delivery",
        title: "Verifying platform releases",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "I check published package records, installed consumer compatibility, hosted application behavior, and provider acceptance separately. Each check confirms a different part of the release.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-core",
    title: STE_CASE_COPY.core.heading,
    navLabel: "Core",
    subtitle: "Six independently versioned packages that define the runtime foundation",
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
                text: STE_CASE_COPY.core.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The foundation comprises core-config 1.0.0, core-contracts 1.1.0, core-module-runtime 1.0.0, core-provider-runtime 1.0.0, core-runtime 1.1.0, and core-testing 1.0.0. I track installation and compatibility results against those exact package versions.",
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
    title: STE_CASE_COPY.payments.heading,
    navLabel: "Payments",
    subtitle: "Shared payment contracts for provider integrations and reconciliation",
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
                text: STE_CASE_COPY.payments.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The platform record includes Payments 1.1.0, the Stripe provider at 1.2.0, and the PayPal provider at 1.4.0. The SDK checks configuration and compatibility. The module and providers execute the payment operations.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-workforce",
    title: STE_CASE_COPY.workforce.heading,
    navLabel: "Workforce",
    subtitle: "Scheduling, time clocks, attendance, expenses, and payroll exports",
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
                text: STE_CASE_COPY.workforce.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The Workforce workspace is at 1.0.0-rc.9. Consumer integration and hosted acceptance have their own verification requirements.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-setup",
    title: STE_CASE_COPY.setup.heading,
    navLabel: "Setup",
    subtitle: "Resumable onboarding with versioned configuration and platform selection",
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
                text: STE_CASE_COPY.setup.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "STE-Setup records configuration progress and compatibility inputs, allowing an installation to resume from its saved state and be reviewed later.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ste-website",
    title: STE_CASE_COPY.website.heading,
    navLabel: "Company Site",
    subtitle: "The public website for Sanderson Technology Enterprises",
    icon: "monitor",
    isScroller: true,
    blocks: [
      {
        id: "ste-website-logo",
        title: "Company branding",
        type: BlockType.IMAGE_GALLERY,
        items: [
          {
            id: "ste-logo-preview",
            src: sandersonLogo,
            alt: "Sanderson Technology Enterprises logo",
            title: "Sanderson Technology Enterprises",
            caption: "Our current blue-and-gold Sanderson Technology Enterprises logo.",
            ariaLabel: "Sanderson Technology Enterprises logo preview",
          },
        ],
      },
      {
        id: "ste-website-text",
        title: "Building the company website",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.website.body,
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
                    text: "The site presents our services, work, and contact options using a lightweight public website.",
                  },
                ],
              },
              {
                type: "li",
                children: [
                  {
                    type: "text",
                    text: "I organized the content around the problems we can help clients solve, with direct contact options when they are ready to talk.",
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
    title: STE_CASE_COPY.dcs.heading,
    navLabel: "Digital Creator",
    subtitle: "A configurable publishing, membership, and creator operations platform",
    icon: "network",
    isScroller: true,
    blocks: [
      {
        id: "ste-content-creator-platform-text",
        title: "A platform for creator-led businesses",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.dcs.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "My MERN-App-Template+Auth provides authentication, protected routes, API structure, deployment scripts, and documentation. DCS adds branded discovery, protected media, membership access, creator operations, and first-party insights.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                  text: "I built DCS as a white-label product so each creator brand can configure its own presentation and operations while reusing the same CMS foundation.",
              },
            ],
          },
        ],
      },
      diagrams.contentCreatorPlatformFlow,
      {
        id: "ste-content-creator-platform-video",
        title: "Digital Creator System demonstration",
        type: BlockType.VIDEO,
        src: contentCreatorPlatformPromo,
        mimeType: "video/mp4",
        caption:
          "A walkthrough of branded discovery, member access, protected content, and creator operations.",
        ariaLabel: "Digital Creator System product demonstration",
        captionSrc: "/media/digital-creator-system.en.vtt",
      },
      {
        id: "ste-content-creator-platform-link",
        title: "Digital Creator System product page",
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
    title: STE_CASE_COPY.sys.heading,
    navLabel: "Salvage Yard",
    subtitle: "Configurable inventory, commerce, and yard operations for automotive recyclers",
    icon: "layers",
    isScroller: true,
    blocks: [
      {
        id: "ste-scrap-yard-system-text",
        title: "Connecting yard inventory to sales",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.sys.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.sys.details,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Client-specific configuration and managed upgrades are tied to the deployment's inventory, provider setup, release records, and acceptance checks.",
              },
            ],
          },
        ],
      },
      diagrams.scrapyardCommerceLoop,
      {
        id: "ste-scrap-yard-system-video",
        title: "Salvage Yard System demonstration",
        type: BlockType.VIDEO,
        src: scrapYardSystemPromo,
        mimeType: "video/mp4",
        caption:
          "A walkthrough of searchable inventory, customer ordering, worker queues, and yard operations.",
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
        title: "How SYS supports yard staff and customers",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "ste-scrapyard-inventory",
            title: "Managing inventory",
            subtitle: "Internal inventory and listing updates",
            icon: "file-text",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Staff can manage stock status, listings, and operational updates through the web application.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-scrapyard-commerce",
            title: "Buying parts",
            subtitle: "A searchable customer storefront",
            icon: "monitor",
            content: [
              {
                type: "p",
                children: [
                  {
                    type: "text",
                    text: "Customers can browse available inventory and place orders through a storefront connected to the yard's operations.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "ste-scrap-yard-system-link",
        title: "Salvage Yard System product page",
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
    title: STE_CASE_COPY.rental.heading,
    navLabel: "Equipment Rental",
    subtitle: "Rental and payment workflows configured for individual dealers",
    icon: "truck",
    isScroller: true,
    blocks: [
      {
        id: "ste-equipment-rental-workflows",
        title: "Configuration for each dealer",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: STE_CASE_COPY.rental.body,
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "The demonstration covers equipment availability, rental requests, dealer operations, and payment workflows. Each dealer has an independent configuration and database.",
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
    subtitle: "Six published packages used to build consistent, accessible interfaces",
    icon: "target",
    isScroller: true,
    blocks: [
      {
        id: "ste-interface-system-text",
        title: "How the six interface libraries work together",
        type: BlockType.RICH_TEXT,
        content: [
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "Each package has a specific job in STE product interfaces. Layout Style CSS handles responsive structure, UI Style Kit CSS manages themes and paint, Interactive Surface CSS provides feedback, UI Style Kit Icons supplies themed artwork, Motion Style CSS handles lifecycle transitions, and STE-USK-React composes accessible components.",
              },
            ],
          },
          {
            type: "p",
            children: [
              {
                type: "text",
                text: "In STE Systems Lab, I can test 20 UI styles, 25 color palettes, 20 layout personalities, and adjustable density and interaction depth. This portfolio uses all six published packages directly.",
              },
            ],
          },
          {
            type: "blockquote",
            children: [
              {
                type: "text",
                text: "When I build a new product workflow, the shared packages already provide its responsive layout, visual styles, interaction states, and motion behavior.",
              },
            ],
          },
        ],
      },
      diagrams.interfaceSystemFlow,
      {
        id: "ste-interface-system-layers",
        title: "What each package handles",
        type: BlockType.CARD_GRID,
        items: [
          {
            id: "ste-interface-layer-layout",
            title: "Layout Style CSS",
            subtitle: "Responsive layout",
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
                    text: "Provides wrappers, sections, grids, stacks, sidebars, and responsive spacing.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-paint",
            title: "UI Style Kit CSS",
            subtitle: "Themes and component appearance",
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
                    text: "Provides palette roles, theme modes, surface colors, and component styling.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-icons",
            title: "UI Style Kit Icons",
            subtitle: "Icons and artwork",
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
                    text: "Provides semantic icons, themed and monochrome artwork, selectable icon packs, and a shared icon component contract.",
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
                    text: "Provides hover, focus-visible, active, pressed, and disabled behavior for buttons, links, cards, and other interactive surfaces.",
                  },
                ],
              },
            ],
          },
          {
            id: "ste-interface-layer-motion",
            title: "Motion Style CSS",
            subtitle: "Entrance and exit transitions",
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
                    text: "Provides entrance and exit lifecycle effects, with reduced-motion support.",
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
                    text: "Provides accessible React components that use the shared layout, theme, icon, interaction, and motion packages.",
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
    title: "Public project links",
    navLabel: "Links",
    subtitle: "Explore the public STE websites, libraries, and source repositories.",
    icon: "network",
    isScroller: true,
    blocks: [
      {
        id: "ste-public-links",
        title: "Related websites and libraries",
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
