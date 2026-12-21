/**
 * @file pageSummaryMetas.js
 * @description Lightweight page metadata used for SEO and page chrome.
 * This file intentionally excludes heavy section payloads so it can be
 * imported globally without pulling all route content into the initial bundle.
 * @module assets/data/pageSummaryMetas
 */

import { PageRoute } from "types/navigation.types";
import { SEO_ROUTE_REGISTRY } from "./seoRouteRegistry.js";

/**
 * Reuse canonical SEO copy without coupling page chrome to build tooling.
 *
 * @param {string} path - Registered application route.
 * @returns {{seoTitle: string, description: string}} Shared SEO summary.
 */
const seoSummary = (path) => ({
  seoTitle: SEO_ROUTE_REGISTRY[path].title,
  description: SEO_ROUTE_REGISTRY[path].description,
});

const pageSummaryMetas = {
  Home: {
    url: PageRoute.HOME,
    title: "Kyle Foster",
    ...seoSummary(PageRoute.HOME),
    timespan: "August 2018 - Present",
    jobTitle: "Senior Software Engineer | Platform Architect",
  },
  Codestream: {
    url: PageRoute.PROFESSIONAL,
    title: "CodeStream Studios",
    ...seoSummary(PageRoute.PROFESSIONAL),
    headerDescription:
      "I led frontend development for CodeStream Online Studio from 2019 to 2025, building the browser IDE, classroom tools, curriculum, and grading workflows.",
    jobTitle: "Senior Frontend Engineer",
    timespan: "2019 - 2025",
    liveUrl: "https://codestreamonlinestudio.com",
    repo: "Private",
    tech: [
      { label: "React.js", type: "front" },
      { label: "AWS (S3, RDS, ELB, Lambda)", type: "back" },
      { label: "Google OAuth", type: "back" },
      { label: "RSuite", type: "tool" },
      { label: "Asana API", type: "tool" },
      { label: "Skulpt.js", type: "front" },
      { label: "Ace Editor", type: "front" },
      { label: "Postgres", type: "back" },
      { label: "Jest", type: "tool" },
      { label: "Swagger API", type: "tool" },
    ],
  },
  Hackathon: {
    url: PageRoute.HACKATHON,
    title: "Daimler Trucking Hackathon",
    ...seoSummary(PageRoute.HACKATHON),
    headerDescription:
      "Our team won with a hands-free repair assistant in 2019. I built the voice-command layer and continued development as a React Native mobile app.",
    tech: [
      { label: "React.js", type: "front" },
      { label: "React Native", type: "front" },
      { label: "AWS Lambda", type: "back" },
      { label: "AWS Lex", type: "back" },
      { label: "Custom Microservices", type: "back" },
      { label: "react-native-tts", type: "front" },
      { label: "react-native-voice", type: "front" },
      { label: "XML Parsing", type: "back" },
      { label: "Reverse Engineering", type: "tool" },
      { label: "Team Project", type: "tool" },
    ],
    jobTitle: "MERN Stack Engineer",
    timespan: "July 19-21, 2019",
  },
  SandersonTechnologyEnterprises: {
    url: PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES,
    title: "Sanderson Technology Enterprises",
    ...seoSummary(PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES),
    headerDescription:
      "I build configurable business platforms, developer tools, and the shared interface libraries that support STE's products.",
    timespan: "2025 - Present",
    jobTitle: "Founder & Product Engineer (since May 2026)",
    liveUrl: "https://sandersontechnologyenterprises.com/",
    repo: "Public site and private platform work",
    techLabel: "Focus Areas",
    tech: [
      { label: "React Architecture", type: "front" },
      { label: "MERN Foundations", type: "back" },
      { label: "Digital Creator System", type: "tool" },
      { label: "STE-SDK / STE-Core", type: "tool" },
      { label: "Payments / Workforce / Setup", type: "tool" },
      { label: "Equipment Rental System", type: "tool" },
      { label: "Salvage Yard System", type: "tool" },
      { label: "Interface Systems Lab", type: "front" },
    ],
  },
  InterfaceSystem: {
    url: PageRoute.INTERFACE_SYSTEM,
    title: "The Interface System",
    ...seoSummary(PageRoute.INTERFACE_SYSTEM),
    timespan: "2025 - Present",
    jobTitle: "Library Author and Frontend Engineer",
  },
  SideProjects: {
    url: PageRoute.SIDE_PROJECTS,
    title: "Work Archive",
    ...seoSummary(PageRoute.SIDE_PROJECTS),
    headerDescription:
      "A collection of my software projects, including private message encryption, reusable interface libraries, full-stack templates, and hardware automation.",
    timespan: "August 2018 - Present",
    jobTitle: "Software Engineer",
    tech: [
      { label: "Enigma message encryption", type: "back" },
      { label: "Interface Systems Lab", type: "front" },
      { label: "CSS systems", type: "front" },
      { label: "shared CSS libraries", type: "front" },
      { label: "layout-style-css", type: "front" },
      { label: "ui-style-kit-css", type: "front" },
      { label: "interactive-surface-css", type: "front" },
      { label: "HTML", type: "front" },
      { label: "JavaScript", type: "front" },
      { label: "Custom Algorithms", type: "back" },
      { label: "Bootstrap CSS", type: "front" },
      { label: "GitHub Pages", type: "tool" },
      { label: "Python", type: "back" },
      { label: "Raspberry Pi Sense HAT", type: "tool" },
      { label: "IoT", type: "tool" },
      { label: "Custom Hardware", type: "tool" },
      { label: "React.js", type: "front" },
      { label: "Express.js", type: "back" },
      { label: "MongoDB", type: "back" },
      { label: "Node.js", type: "back" },
    ],
  },
  Smu: {
    url: PageRoute.EDUCATION,
    title: "SMU Coding Bootcamp",
    ...seoSummary(PageRoute.EDUCATION),
    headerDescription:
      "The projects I completed at SMU, where I learned API integration, collaborative development, and full-stack application design.",
    timespan: "August 2018 - February 2019",
    jobTitle: "MERN Stack Student",
    tech: [
      { label: "HTML", type: "front" },
      { label: "CSS", type: "front" },
      { label: "Bootstrap CSS", type: "front" },
      { label: "JavaScript", type: "front" },
      { label: "jQuery", type: "front" },
      { label: "AJAX", type: "front" },
      { label: "Third-Party APIs", type: "back" },
      { label: "Materialize", type: "front" },
      { label: "Firebase", type: "back" },
      { label: "React.js", type: "front" },
      { label: "Express.js", type: "back" },
      { label: "MongoDB", type: "back" },
      { label: "Node.js", type: "back" },
    ],
  },
  Contact: {
    url: PageRoute.CONTACT,
    title: "Contact Kyle Foster",
    ...seoSummary(PageRoute.CONTACT),
  },
  Docs: {
    url: PageRoute.DOCS,
    title: "Technical documentation",
    ...seoSummary(PageRoute.DOCS),
    headerDescription:
      "I maintain these architecture notes, component references, and testing guides to document how the portfolio works and how I develop it.",
  },
};

Object.freeze(pageSummaryMetas);

export default pageSummaryMetas;
