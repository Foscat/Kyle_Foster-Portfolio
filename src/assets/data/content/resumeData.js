/**
 * @file resumeData.js
 * @description Structured HTML resume reconciled from the December 2026 resume sources.
 * @module assets/data/content/resumeData
 */

/** @type {object} Current resume content and confirmed employment chronology. */
const resumeData = {
  name: "Kyle Foster",
  title: "Senior Software Engineer | Platform Architect",
  location: "Wills Point, TX",
  email: "fosterkyle6456@gmail.com",
  phone: "(469) 410-5286",
  website: "kyle-foster.com",
  github: "github.com/Foscat",
  linkedin: "linkedin.com/in/kylefoster-dev",
  footer: "Kyle Foster | Senior Software Engineer | Platform Architect | kyle-foster.com",
  summary:
    "Senior software engineer building software since 2018, specializing in React, TypeScript, full-stack product development, modular platform architecture, and reusable design systems. Experienced in delivering configurable custom business systems, developer tooling, and maintainable education and business platforms.",
  experience: [
    {
      id: "sanderson-technology-enterprises",
      role: "Founder & Product Engineer",
      company: "Sanderson Technology Enterprises LLC",
      location: "Remote",
      dates: "May 2026 - Present",
      summary:
        "Lead platform architecture and full-stack product development at Sanderson Technology Enterprises LLC, including the Salvage Yard System (SYS), Digital Creator System (DCS), and reusable application infrastructure.",
      bullets: [
        "Built STE-SDK and CLI for read-only configuration validation, manifest inspection, package compatibility, installed-consumer diagnostics, and fleet evidence; published SDK/CLI 1.2.2.",
        "Architected STE-Core as six published packages for runtime-validated contracts, configuration, execution context, module and provider lifecycle, and testing.",
        "Developed STE-Payments for provider-neutral payment contracts, Stripe and PayPal integrations, idempotency, and webhook reconciliation.",
        "Developed STE-Workforce release candidate for scheduling, time clocks, attendance, expenses, and payroll exports; built STE-Setup for versioned, resumable onboarding and configuration.",
        "Built and deployed SYS, a configurable MERN platform for VIN-based vehicle and part intake, yard mapping, inventory, catalogs, point of sale, fulfillment, and payment reconciliation. Mapped an 11-acre yard and optimized intake database operations.",
        "Built DCS, a demo-ready creator CMS supporting protected media, content authoring, memberships, subscriptions, role-based dashboards, entitlements, compliance operations, and configurable branding.",
        "Built a reusable equipment-rental product architecture with independent dealer deployments, Cloudflare Workers, D1, and Stripe workflows.",
        "Lead technical scoping, product architecture, versioned package distribution, CI verification, regression testing, release documentation, and compatibility gates across STE applications.",
      ],
    },
    {
      id: "ste-senior-developer",
      role: "Senior Developer",
      company: "Sanderson Technology Enterprises",
      location: "Remote",
      dates: "2025 - April 2026",
      summary:
        "Developed custom web platforms, business websites, reusable frontend architecture, and early product foundations for STE.",
    },
    {
      id: "codestream-studios",
      role: "Senior Frontend Engineer",
      company: "CodeStream Studios LLC",
      location: "Remote",
      dates: "2019 - 2025",
      summary:
        "Served as the sole frontend engineer for CodeStream Online Studio, a multi-tenant React learning platform used by schools including Dallas ISD.",
      bullets: [
        "Architected a browser-based coding workspace with lesson rendering, project editing, three-panel IDE workflows, live preview, and HTML, CSS, JavaScript, and Python execution.",
        "Built role-based organization licensing, classroom, curriculum, grading, and reporting workflows for students, teachers, and administrators.",
        "Integrated cloud-backed project persistence and developed reusable components for content rendering and responsive navigation, improving usability through direct classroom feedback.",
      ],
    },
  ],
  projects: [
    {
      id: "css-library-systems",
      name: "STE Design System",
      subtitle: "STE-USK-React / Layout Style CSS / UI Style Kit CSS / Interactive Surface CSS",
      bullets: [
        "Published reusable React components and CSS libraries (layout-style-css, ui-style-kit-css, and interactive-surface-css), with UI Style Kit Icons and Motion Style CSS for consistent, accessible, responsive interfaces.",
      ],
    },
    {
      id: "portfolio-system",
      name: "Portfolio System",
      subtitle: "kyle-foster.com",
      bullets: [
        "Built a CMS-style React portfolio with reusable page and section rendering, responsive navigation, rich text rendering, technical diagrams, and case studies.",
      ],
    },
    {
      id: "daimler-truck-hackathon",
      name: "Daimler Truck Hackathon Winner",
      subtitle: "Voice-powered technician assistant",
      bullets: [
        "Contributed to the 2019 winning prototype among 20+ teams: a voice-guided technician assistant with structured repair guidance and backend-driven step retrieval.",
      ],
    },
  ],
  skills: [
    {
      id: "frontend",
      label: "Languages & Frontend",
      items: [
        "TypeScript",
        "JavaScript (ES6+)",
        "React",
        "HTML5",
        "CSS3",
        "Vite",
        "responsive design",
        "accessibility",
      ],
    },
    {
      id: "ui-architecture",
      label: "UI Architecture",
      items: [
        "Component architecture",
        "design systems",
        "STE-USK-React",
        "Context API",
        "state modeling",
        "theming",
        "navigation systems",
      ],
    },
    {
      id: "platform-systems",
      label: "Platform Systems",
      items: [
        "Modular architecture",
        "SDK / CLI development",
        "runtime validation",
        "API contracts",
        "package compatibility",
        "role-based systems",
        "CMS workflows",
      ],
    },
    {
      id: "backend-services",
      label: "Backend / Services",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "MongoDB",
        "Mongoose",
        "AWS S3",
        "AWS Lambda",
        "Stripe",
        "PayPal",
        "webhooks",
      ],
    },
    {
      id: "workflow",
      label: "Workflow & Testing",
      items: [
        "Git",
        "GitHub",
        "CI/CD",
        "Jest",
        "Playwright",
        "regression testing",
        "release verification",
        "technical documentation",
        "product planning",
      ],
    },
  ],
  education: [
    {
      id: "smu-coding-bootcamp",
      program: "SMU Coding Bootcamp",
      school: "Southern Methodist University",
      location: "Dallas, TX",
      dates: "August 2018 - February 2019",
    },
    {
      id: "tech-talent-south",
      program: "Full-Time Coding Bootcamp",
      school: "Tech Talent South",
      location: "Dallas, TX",
      dates: "2019",
    },
  ],
};

export default resumeData;
