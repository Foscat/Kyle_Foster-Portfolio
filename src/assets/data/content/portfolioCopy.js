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
  "I'm based in Wills Point, Texas, and I've been developing software since 2018. My work includes React and TypeScript applications, full-stack business platforms, developer tools, and reusable UI libraries. I'm currently the Founder and Product Engineer at Sanderson Technology Enterprises LLC.";

/**
 * Homepage headings and supporting copy shared by the page and its static HTML.
 * @type {{lead: string, work: string, workDescription: string, interfaceSystem: string, interfaceDescription: string, contact: string, portraitCaption: string}}
 */
export const HOME_SECTION_COPY = Object.freeze({
  lead: "I build software around real business workflows.",
  work: "Selected work",
  workDescription: "The platforms, products, and tools I've built throughout my career.",
  interfaceSystem: "Open-source interface libraries",
  interfaceDescription: "I use these six published packages in this portfolio and STE's products.",
  contact: "Let's work together",
  portraitCaption: "Wills Point, Texas · Developing software since 2018",
});

/**
 * Invitation to hiring teams and product clients.
 * @type {string}
 */
export const HOME_CONTACT_SUMMARY =
  "I'm open to senior software engineering roles and conversations about software projects at STE.";

/**
 * Selected work with public descriptions, ownership and case-study destinations.
 * @type {Array<HomeProject>}
 */
export const HOME_PROJECTS = [
  {
    id: "ste",
    title: "Sanderson Technology Enterprises",
    featuredLabel: "Current work at STE",
    description:
      "I'm developing configurable business platforms, the tools that support them, and the interface libraries used across our products.",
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
      "I spent six years leading frontend development for a browser-based React platform used by students, teachers, and school administrators.",
    context: "Browser-based coding lessons, classroom management, grading, and reporting.",
    role: "Sole frontend engineer, 2019-2025",
    route: PageRoute.PROFESSIONAL,
    linkLabel: "Explore the CodeStream Studios case study",
  },
  {
    id: "hackathon",
    title: "Daimler Hackathon",
    description:
      "Our team won with a voice-guided repair assistant that walks technicians through vehicle repair procedures hands-free.",
    context: "Daimler Truck North America hackathon",
    role: "Voice-command interpretation and backend routing",
    route: PageRoute.HACKATHON,
    linkLabel: "Explore the Daimler Hackathon case study",
  },
  {
    id: "enigma",
    title: "Enigma",
    description:
      "I built a private, zero-storage message-encryption app that performs encryption in the browser and adds a separate server transformation.",
    context: "Private messaging without stored accounts or message history.",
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
    heading: "My work at STE",
    body: "I started as a Senior Developer in 2025 and became Founder & Product Engineer in May 2026. Today I work on developer tools, shared platform contracts, operational modules, and configurable products for specialized businesses.",
  },
  sdk: {
    heading: "STE-SDK and CLI",
    body: "I built and published the STE-SDK and CLI for reading system configuration, validating manifests, inspecting package compatibility, and diagnosing installed consumers. I verified the published registry bytes and cold installs for SDK and CLI 1.2.2.",
  },
  core: {
    heading: "STE-Core",
    body: "I designed STE-Core to define runtime-validated contracts, configuration, execution context, module and provider lifecycles, and testing. Modules define capabilities, providers handle external implementations, and consumer applications supply their own business rules.",
  },
  payments: {
    heading: "STE-Payments",
    body: "I developed STE-Payments so applications can work with Stripe and PayPal through shared, provider-neutral contracts. The module coordinates payment operations, provider binding, idempotency, and webhook reconciliation.",
  },
  workforce: {
    heading: "STE-Workforce",
    body: "I developed the Workforce release candidate to handle scheduling, time clocks, attendance, expenses, and payroll exports. Its reusable contracts give business applications a consistent way to record and manage workforce operations.",
  },
  setup: {
    heading: "STE-Setup",
    body: "I built STE-Setup to guide new applications through versioned, resumable onboarding, configuration, and platform selection. The Golden Goose pilot uses STE-Setup 0.1.0-rc.1 with platform record 1.1.0 and a documented rollback selection.",
  },
  website: {
    heading: "Company website",
    body: "I built the public STE website to present our custom web platforms, branded websites, admin dashboards, and workflow tools. I also structured the site's content and metadata for search.",
  },
  dcs: {
    heading: "Digital Creator System (DCS)",
    body: "I developed the Digital Creator System (DCS), a demo-ready CMS that can be configured for creators, educators, communities, and subscription brands. It supports content authoring, protected media, memberships, subscriptions, role-based dashboards, entitlements, compliance operations, and configurable branding.",
  },
  sys: {
    heading: "Salvage Yard System",
    body: "I built and deployed the Salvage Yard System (SYS), a configurable MERN platform that connects VIN-based vehicle and part intake, yard mapping, inventory, catalog publication, point of sale, fulfillment, and payment reconciliation.",
    details:
      "I started development on July 15, 2026, mapped an 11-acre yard, and optimized the intake database operations. Staff can locate vehicles and parts and follow inventory changes through to customer-facing listings.",
  },
  rental: {
    heading: "Equipment Rental System",
    body: "I built the Equipment Rental System as a rental platform that can be configured for individual dealers. It uses Cloudflare Workers, separate D1 databases, and Stripe integration.",
  },
};

/**
 * CodeStream's frontend architecture and classroom outcomes.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const CODESTREAM_COPY = {
  role: {
    heading: "My role at CodeStream Studios",
    body: "From 2019 to 2025, I was the sole frontend engineer for CodeStream Online Studio, a multi-tenant React learning platform used by schools including Dallas ISD. I defined the UI architecture, built the main product workflows, and took the platform from concept to production.",
  },
  ide: {
    heading: "Three-panel browser IDE",
    body: "I designed and built a three-panel browser-based IDE so students could read lesson instructions, write code, and see their results in one workspace. The editor supported HTML, CSS, JavaScript, and Python projects.",
  },
  classroom: {
    heading: "From one school to multiple organizations",
    body: "The platform began as a solution for one school. As it grew, I built frontend workflows for role-based licensing, classroom and curriculum management, project grading, and reporting across multiple organizations.",
  },
};

/**
 * Published interface-system introduction.
 * @type {string}
 */
export const INTERFACE_INTRO =
  "I built the STE interface system around six packages. They cover layout, visual themes, icons, interaction feedback, motion, and accessible React components. This portfolio and STE's products use those same published packages.";

/**
 * Interface-system headings and descriptions used by the interactive and static case study.
 * @type {{packages: string, packageDescription: string, responsibilities: string, responsibilityDescription: string, examples: string, exampleDescription: string}}
 */
export const INTERFACE_SECTION_COPY = Object.freeze({
  packages: "Published packages",
  packageDescription: "The six libraries, their current versions, and where to find them on npm.",
  responsibilities: "Library responsibilities",
  responsibilityDescription:
    "Each library has a defined purpose and can be maintained and released independently.",
  examples: "Where I use the libraries",
  exampleDescription:
    "This portfolio uses all six packages. STE Systems Lab lets you explore them together and change the appearance settings.",
});

/**
 * Contact page invitation used for visitors and crawler-visible content.
 * @type {string}
 */
export const CONTACT_INTRO =
  "If you're hiring for a software engineering role or need help with a platform, tell me about the project and what you need.";

/**
 * Public security-logging notice shared by the Privacy page and static route content.
 * @type {{intro: string, records: string, excluded: string, identifier: string, correlation: string, retention: string, incident: string}}
 */
export const PRIVACY_COPY = Object.freeze({
  intro: "What this portfolio records for security, why it is recorded, and how long it is kept.",
  records:
    "This portfolio sends a limited page-view record to a privately controlled logging service operated by Kyle Foster / Sanderson Technology Enterprises LLC. The record contains the requested pathname without its query or fragment, receipt time, an encrypted source IP, the browser User-Agent and language, coarse screen dimensions, timezone, low-entropy platform and mobile hints, and hosting request identifiers when available.",
  excluded:
    "The logger does not inspect or store page contents, form values, referrers, advertising cookies, authorization values, canvas output, fonts, audio characteristics, or WebGL characteristics. Records are not sold or used for advertising.",
  identifier:
    "The site stores one random identifier in this portfolio's local browser storage. It is scoped to this portfolio and is not shared between registered sites. Clearing local site data removes the identifier from the browser. Records already received remain subject to the retention policy.",
  correlation:
    "Technical signals can help correlate similar visits. Those signals alone cannot establish a person's identity, device ownership, physical presence, or intent.",
  retention:
    "Records are used only for site security, abuse prevention, incident investigation, and documenting repeated unwanted contact. Active records are stored in daily tamper-evident files and normally deleted after a rolling 180-day period.",
  incident:
    "Selected incident evidence may be exported into an integrity-hashed bundle and preserved until the associated matter is resolved. Access or deletion requests may be limited when preservation is reasonably necessary for security, investigation, legal obligations, or an active dispute.",
});

/**
 * Representative excerpts from the existing project archive and early work.
 * @type {Object<string, CaseStudyExcerpt>}
 */
export const EARLIER_WORK_COPY = {
  archive: {
    heading: "Projects I've built outside my day-to-day work",
    body: "I use side projects to test ideas before I use them in client work or larger products.",
    details:
      "I've worked on greenhouse climate control, authentication and session edge cases, and campaign planning that needed more than a spreadsheet.",
  },
  enigma: {
    heading: "Enigma",
    body: "I started the Enigma repository on March 22, 2024. In 2026, I rebuilt the experiment as a private, zero-storage full-stack application with separate browser cryptography and server processing responsibilities.",
  },
  interfaceLab: {
    heading: "Interface Systems Lab",
    body: "I built the lab to test how six libraries work together through a shared semantic contract. layout-style-css handles structure, ui-style-kit-css manages themes and paint, ui-style-kit-icons supplies artwork, interactive-surface-css handles interaction feedback, motion-style-css manages lifecycle motion, and STE-USK-React composes accessible controls.",
    details:
      "In the interactive workbench, I can test 20 UI styles and 25 color schemes across layouts, modes, and interaction states. The Component Atlas documents the markup and implementation guidance for the reusable components.",
  },
  mern: {
    heading: "MERN App Template with Auth",
    body: "I built this template with a React and Vite frontend and an Express and MongoDB backend. It includes JWT authentication, protected routes, role-aware application structure, and a single-service deployment for the API and built client.",
    details:
      "I can start a dashboard, internal tool, admin system, or early SaaS project with authentication and session handling already in place.",
  },
  greenhouse: {
    heading: "Greenhouse Controller",
    body: "I built an automated greenhouse climate controller using a Raspberry Pi Zero, environmental sensors, and Python.",
    details: "The Pi continuously reads the sensors and applies the control rules in real time.",
  },
  d20: {
    heading: "D20 King",
    body: "I organized D20 King around four levels. Storybooks define the campaign, Acts organize its phases, Rooms represent places to explore, and Encounters contain opponents and rewards. The structure helps Dungeon Masters manage larger campaigns.",
  },
  hackathon: {
    heading: "How our team won",
    body: "Shortly after my second bootcamp, I joined a small team to build a tool that would help fleet technicians work through vehicle repairs.",
  },
  repair: {
    heading: "Voice-powered repair assistant",
    body: "The assistant read each repair step aloud, tracked technicians' progress, and captured timing data as they worked.",
  },
  mobilePrototype: {
    heading: "React Native mobile prototype",
    body: "After the hackathon, several of us invested our winnings to continue the project. I took over development and taught myself React Native to turn the web prototype into a mobile application.",
  },
  education: {
    heading: "How I started in software development",
    body: "My time at the Southern Methodist University coding bootcamp was the start of my move into professional software development. I learned how to design, build, debug, and improve applications through hands-on projects.",
  },
  api: {
    heading: "Gif Freak",
    body: "I built Gif Freak to let users search for GIFs. The client-side application retrieves results from the Giphy API and displays them as users select or add search terms.",
  },
  stocks: {
    heading: "Stock Memer",
    body: "Our Stock Memer project combined real-time stock data with user-created memes, letting users look up companies and create content tied to individual stocks.",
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
    heading: "Component reference",
    body: "JSDoc references for the feature, layout, and reusable UI components in the portfolio.",
  },
  navigation: {
    heading: "Navigation and rendering",
    body: "How the portfolio handles route navigation, section scrolling, Markdown, and content blocks.",
  },
  pages: {
    heading: "Pages and content data",
    body: "The route-level pages and content registries used to render the portfolio.",
  },
  state: {
    heading: "State, hooks, and types",
    body: "Shared React hooks, context providers, and the types used throughout the application.",
  },
  tooling: {
    heading: "Testing and build tools",
    body: "References for test helpers, automation scripts, and Playwright fixtures.",
  },
  guides: {
    heading: "Developer guides",
    body: "My project guides for testing, diagram authoring, rich text, and script maintenance.",
  },
};
