/**
 * @file portfolioCopy.js
 * @description Public professional and case-study copy shared by the React pages and static route generator.
 * @module assets/data/content/portfolioCopy
 */

import { PageRoute } from "../../../types/navigation.types.js";

/**
 * Public project summary used in both interactive cards and crawler-readable HTML.
 * @typedef {Object} HomeProject
 * @property {string} id - Stable project identifier.
 * @property {string} title - Public project name.
 * @property {string} [featuredLabel] - Label for the featured case study.
 * @property {string} description - Project summary.
 * @property {string} context - Business or technical context.
 * @property {string} role - Kyle's role in the project.
 * @property {string} route - Internal case-study destination.
 * @property {string} linkLabel - Meaningful link name.
 */

/**
 * Authored case-study excerpt shared between the page and initial HTML.
 * @typedef {Object} CaseStudyExcerpt
 * @property {string} heading - Public section heading.
 * @property {string} body - Main paragraph of published copy.
 * @property {string} [details] - Additional published paragraph.
 */

/**
 * The homepage's visible professional introduction.
 * @type {string}
 */
export const HOME_PROFILE_SUMMARY =
  "I'm a senior software engineer and platform architect based in Wills Point, Texas. Since 2018, I have built configurable React and TypeScript products, full-stack business platforms, developer tooling, and reusable interface systems. I am the Founder and Product Engineer at Sanderson Technology Enterprises LLC.";

/**
 * Invitation to hiring teams and product clients.
 * @type {string}
 */
export const HOME_CONTACT_SUMMARY =
  "I'm open to senior software engineering opportunities and focused STE product conversations.";

/**
 * Selected work with public descriptions, ownership and case-study destinations.
 * @type {Array<HomeProject>}
 */
export const HOME_PROJECTS = [
  {
    id: "ste",
    title: "Sanderson Technology Enterprises",
    featuredLabel: "Flagship case study",
    description:
      "Modular business platforms, developer tooling, and design systems for specialized operations.",
    context:
      "STE-SDK and Core, Salvage Yard System, Digital Creator System, Equipment Rental System, Payments, Workforce, and Setup.",
    role: "Founder & Product Engineer, May 2026-present",
    route: PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES,
    linkLabel: "Explore the Sanderson Technology Enterprises case study",
  },
  {
    id: "codestream",
    title: "CodeStream Studios",
    description:
      "Six years leading frontend architecture for a browser-based React education platform used in live classroom workflows.",
    context: "Coding lessons, classroom operations, grading, and reporting.",
    role: "Sole frontend engineer, 2019-2025",
    route: PageRoute.PROFESSIONAL,
    linkLabel: "Explore the CodeStream Studios case study",
  },
  {
    id: "hackathon",
    title: "Daimler Hackathon",
    description:
      "A winning voice-guided repair assistant shaped around the actual sequence of technician work.",
    context: "Daimler Truck North America hackathon",
    role: "Voice-command interpretation and backend routing",
    route: PageRoute.HACKATHON,
    linkLabel: "Explore the Daimler Hackathon case study",
  },
  {
    id: "enigma",
    title: "Enigma",
    description:
      "A private, zero-storage message-encryption app with significant client-side encryption and an additional server transformation.",
    context: "Secure-message experimentation without stored accounts or history.",
    role: "Full-stack product engineer",
    route: `${PageRoute.SIDE_PROJECTS}#enigma`,
    linkLabel: "Explore the Enigma case study",
  },
];

/**
 * Public STE case-study excerpts with their actual section headings.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const STE_CASE_COPY = {
  overview: {
    heading: "STE Overview",
    body: "I began as a Senior Developer in 2025 and became Founder & Product Engineer in May 2026. My work now spans developer tooling, modular platform contracts, shared operational modules, and configurable products for specialized businesses.",
  },
  sdk: {
    heading: "STE-SDK and CLI",
    body: "I designed and published the STE-SDK and CLI for reading STE system configuration, validating manifests, inspecting package compatibility, and diagnosing installed consumers. SDK and CLI 1.2.2 have verified registry bytes and cold-install evidence.",
  },
  core: {
    heading: "STE-Core",
    body: "STE-Core defines runtime-validated contracts and configuration, execution context, module and provider lifecycle, and testing. I separated these concerns so modules own capabilities, providers own external implementation, and applications own business meaning.",
  },
  payments: {
    heading: "STE-Payments",
    body: "I developed provider-neutral payment contracts with Stripe and PayPal integrations. The module coordinates payment operations, provider binding, idempotency, and webhook reconciliation across consumer platforms.",
  },
  workforce: {
    heading: "STE-Workforce",
    body: "I developed the Workforce release candidate for scheduling, time clocks, attendance, expense tracking, and payroll exports. The module exposes reusable contracts for business systems that need consistent workforce records and operational workflows.",
  },
  setup: {
    heading: "STE-Setup",
    body: "I built STE-Setup around versioned and resumable onboarding, configuration, and platform selection. The Golden Goose pilot uses STE-Setup 0.1.0-rc.1 with the published platform record 1.1.0 and a documented rollback selection.",
  },
  website: {
    heading: "Company Website",
    body: "I built the public Sanderson Technology Enterprises website as an SEO-aware business surface for custom web platforms, branded websites, admin dashboards, and workflow tooling.",
  },
  dcs: {
    heading: "Digital Creator System (DCS)",
    body: "The Digital Creator System is a demo-ready configurable creator CMS for creators, educators, communities, and subscription brands. It supports content authoring, protected media, memberships, subscriptions, role-based dashboards, entitlements, compliance operations, and configurable branding.",
  },
  sys: {
    heading: "Salvage Yard System",
    body: "I built and deployed the Salvage Yard System (SYS), a configurable MERN platform that connects VIN-based vehicle and part intake, yard mapping, inventory, catalog publication, point of sale, fulfillment, and payment reconciliation.",
    details:
      "Development began July 15, 2026. I mapped an 11-acre yard and optimized intake database operations, giving staff better visibility into where vehicles and parts are located and how inventory changes flow into customer-facing listings.",
  },
  rental: {
    heading: "Equipment Rental System",
    body: "I built Equipment Rental System as a reusable rental product using Cloudflare Workers, independent D1 databases, and Stripe integration for separately configured dealers.",
  },
};

/**
 * CodeStream's frontend architecture and classroom outcomes.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const CODESTREAM_COPY = {
  role: {
    heading: "My Role at CodeStream Studios LLC",
    body: "From 2019 to 2025, I served as the sole frontend engineer for CodeStream Online Studio, a multi-tenant React learning platform used by schools including Dallas ISD. I defined the UI architecture, built core product flows, and took the platform from concept to production.",
  },
  ide: {
    heading: "3-Panel Editor System",
    body: "I designed and built a three-panel browser-based IDE with lesson instructions, code, and output visible together. It supported HTML, CSS, JavaScript, and Python projects, making the relationship between code and results easier for students to see.",
  },
  classroom: {
    heading: "Building a Teaching Platform",
    body: "What began as a single-school solution evolved into a multi-organization teaching platform with role-based licensing, classroom and curriculum management, project grading, and reporting workflows.",
  },
};

/**
 * Published interface-system introduction.
 * @type {string}
 */
export const INTERFACE_INTRO =
  "Layout, theme, interaction, icons, motion, and accessible React composition each have a clear responsibility. The same published contracts power this portfolio and STE product surfaces.";

/**
 * Contact page invitation used for visitors and crawler-visible content.
 * @type {string}
 */
export const CONTACT_INTRO =
  "Have a software engineering role, platform challenge, or collaboration in mind? Tell me what you are building and where you need help.";

/**
 * Representative excerpts from the existing project archive and early work.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const EARLIER_WORK_COPY = {
  archive: {
    heading: "Practical Builds, Tested End to End",
    body: "Side projects are where I test ideas end to end before they reach client work or larger product systems.",
    details:
      "Each project starts from a concrete problem, such as unstable greenhouse climate signals, auth session edge cases, or campaign data that outgrows spreadsheets.",
  },
  enigma: {
    heading: "Enigma",
    body: "The repository began on March 22, 2024. I rebuilt the original experiment in 2026 as a private, zero-storage full-stack application with a clearer boundary between browser cryptography and server processing.",
  },
  interfaceLab: {
    heading: "Interface Systems Lab",
    body: "The lab coordinates a shared semantic contract. layout-style-css owns structure, ui-style-kit-css owns theme and paint, ui-style-kit-icons provides artwork, interactive-surface-css provides state feedback, motion-style-css handles lifecycle motion, and STE-USK-React composes accessible controls.",
    details:
      "Its interactive workbench exercises 20 UI styles and 25 color schemes across layout, mode, and state changes. The Component Atlas documents reusable markup and implementation guidance for the shared component system.",
  },
  mern: {
    heading: "MERN App Template with Auth",
    body: "This template combines a React + Vite frontend with an Express + MongoDB backend, then adds JWT authentication, protected routes, role-aware structure, and a deployment model that serves both API and built client from one service.",
    details:
      "The result is a practical foundation for dashboards, internal tools, admin systems, and early SaaS concepts where authentication and session behavior need to be present from day one.",
  },
  greenhouse: {
    heading: "Greenhouse Controller",
    body: "I built an automated, sensor-driven climate control system around a Raspberry Pi Zero and Python.",
    details:
      "The Pi functions as a centralized controller, continuously sampling environmental data and executing rule-based decisions in real time.",
  },
  d20: {
    heading: "D20 King",
    body: "Each layer represents a distinct aggregation boundary. Storybooks define campaign scope, Acts define narrative phases, Rooms define explorable contexts, and Encounters define gameplay events with opponents and rewards. This separation keeps structure stable as campaign complexity increases.",
  },
  hackathon: {
    heading: "How We Won",
    body: "Shortly after completing my second bootcamp, I joined a small team focused on improving technician repair workflows for a large enterprise environment.",
  },
  repair: {
    heading: "Voice-powered repair assistant",
    body: "The system delivered step-by-step repair guidance through synthesized speech while capturing real-time progress and timing data.",
  },
  mobilePrototype: {
    heading: "React Native mobile prototype",
    body: "After the hackathon, several team members invested their winnings to continue the project. I became the sole developer and independently learned React Native to convert the original web prototype into a mobile application.",
  },
  education: {
    heading: "Bootcamp Foundations",
    body: "My time at Southern Methodist University marked the start of my move into professional software development. I learned how software systems are designed, reasoned about, and improved over time.",
  },
  api: {
    heading: "Gif Freak",
    body: "I built Gif Freak, a lightweight client-side application that integrates with the Giphy API to fetch and render animated content based on user input.",
  },
  stocks: {
    heading: "Stock Memer",
    body: "Stock Memer combined real-time stock data with user-generated content, allowing users to explore market trends while creating memes tied to specific stocks.",
  },
  capstone: {
    heading: "Scion Matches",
    body: "Scion Matches was my capstone project. I designed and implemented the core matching algorithm, translating survey responses into compatibility scores.",
  },
};

/**
 * Actual reference categories and descriptions published on the Docs route.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const DOCS_COPY = {
  components: {
    heading: "Component Reference",
    body: "Feature, layout, and reusable UI component references generated from JSDoc.",
  },
  navigation: {
    heading: "Navigation and Rendering",
    body: "Route navigation, scroll-spy behavior, markdown rendering, and block renderers.",
  },
  pages: {
    heading: "Pages and Data",
    body: "Route-level pages and content registries that drive the portfolio experience.",
  },
  state: {
    heading: "State, Hooks, and Types",
    body: "Shared hooks, context providers, and typed runtime contracts.",
  },
  tooling: {
    heading: "Tooling and Quality",
    body: "Generated docs for test helpers, automation scripts, and browser-test fixtures.",
  },
  guides: {
    heading: "Developer Guides",
    body: "Contributor-focused authoring and process guides from the dev-guides directory.",
  },
};
