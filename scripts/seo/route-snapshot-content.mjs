/**
 * @file route-snapshot-content.mjs
 * @description Projects public application copy into meaningful no-JavaScript route sections.
 * @module scripts/seo/route-snapshot-content
 */

import { PageRoute } from "../../src/types/navigation.types.js";
import {
  CODESTREAM_COPY,
  CONTACT_INTRO,
  DOCS_COPY,
  EARLIER_WORK_COPY,
  HOME_CONTACT_SUMMARY,
  HOME_PROFILE_SUMMARY,
  HOME_PROJECTS,
  INTERFACE_INTRO,
  STE_CASE_COPY,
} from "../../src/assets/data/content/portfolioCopy.js";
import { interfacePackages } from "../../src/assets/data/interfacePackages.js";
import { RESUME_PDF_URL } from "../../src/components/features/ResumePreview/resumePdfExport.js";
import { PROFILE_LINKS } from "../../src/assets/data/seoRouteRegistry.js";

/**
 * Converts a case-study excerpt to a static section while retaining the authored copy.
 * @param {object} copy - Shared case-study heading and body.
 * @param {Array<object>} [links=[]] - Direct destinations for further evidence.
 * @returns {object} Static section model.
 */
function excerpt(copy, links = []) {
  return { heading: copy.heading, paragraphs: [copy.body, copy.details].filter(Boolean), links };
}

const resumeLink = { label: "Download Kyle Foster's resume (PDF)", href: RESUME_PDF_URL };
const interfaceLink = { label: "Explore the Interface System", href: PageRoute.INTERFACE_SYSTEM };
const contactLink = { label: "Contact Kyle Foster", href: PageRoute.CONTACT };
const publicSteSite = "https://sandersontechnologyenterprises.com/";
const labLink = { label: "Open STE Systems Lab", href: "https://stesystems.com/lab" };

const sectionsByPath = {
  [PageRoute.HOME]: [
    {
      heading: "Complex workflows. Clear, maintainable software.",
      paragraphs: [HOME_PROFILE_SUMMARY],
    },
    ...HOME_PROJECTS.map((project) => ({
      heading: project.title,
      id: project.id === "codestream" ? "professional-experience" : undefined,
      paragraphs: [project.description, project.context, project.role],
      links: [{ label: project.linkLabel, href: project.route }],
    })),
    {
      heading: "Open-source interface system",
      paragraphs: [
        "Six published packages power this portfolio and STE's product interfaces.",
        ...interfacePackages.map(
          ({ displayName, description }) => `${displayName}. ${description}`
        ),
      ],
      links: [interfaceLink],
    },
    {
      heading: "What are you trying to build?",
      paragraphs: [HOME_CONTACT_SUMMARY],
      links: [resumeLink, contactLink],
    },
  ],
  [PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES]: [
    excerpt(STE_CASE_COPY.overview),
    excerpt(STE_CASE_COPY.sdk),
    excerpt(STE_CASE_COPY.core),
    excerpt(STE_CASE_COPY.payments),
    excerpt(STE_CASE_COPY.workforce),
    excerpt(STE_CASE_COPY.setup),
    excerpt(STE_CASE_COPY.website, [
      { label: "Sanderson Technology Enterprises website", href: publicSteSite },
    ]),
    excerpt(STE_CASE_COPY.dcs, [
      { label: "View Digital Creator System", href: `${publicSteSite}work/digital-creator-system` },
    ]),
    excerpt(STE_CASE_COPY.sys, [
      { label: "View Salvage Yard System", href: `${publicSteSite}work/salvage-yard-system` },
    ]),
    excerpt(STE_CASE_COPY.rental),
    {
      heading: "The Interface System",
      paragraphs: [INTERFACE_INTRO],
      links: [interfaceLink, labLink],
    },
  ],
  [PageRoute.PROFESSIONAL]: [
    excerpt(CODESTREAM_COPY.role),
    excerpt(CODESTREAM_COPY.ide),
    excerpt(CODESTREAM_COPY.classroom),
    {
      heading: "Professional experience",
      links: [resumeLink, contactLink],
    },
  ],
  [PageRoute.INTERFACE_SYSTEM]: [
    { heading: "System overview", id: "system-overview", paragraphs: [INTERFACE_INTRO] },
    ...interfacePackages.map(({ displayName, description, version, npmUrl }) => ({
      heading: displayName,
      paragraphs: [description, `Version ${version}`],
      links: [{ label: `${displayName} on NPM`, href: npmUrl }],
    })),
    {
      heading: "See the system inside real product work",
      links: [labLink, { label: "Explore the Work Archive", href: PageRoute.SIDE_PROJECTS }],
    },
  ],
  [PageRoute.SIDE_PROJECTS]: [
    excerpt(EARLIER_WORK_COPY.archive),
    {
      ...excerpt(EARLIER_WORK_COPY.enigma, [
        { label: "Open Enigma", href: "https://enigma-2zvo.onrender.com" },
      ]),
      id: "enigma",
    },
    {
      ...excerpt(EARLIER_WORK_COPY.interfaceLab, [labLink, interfaceLink]),
      id: "interface-systems-lab",
    },
    { ...excerpt(EARLIER_WORK_COPY.mern), id: "mern-template" },
    {
      ...excerpt(EARLIER_WORK_COPY.greenhouse, [
        { label: "Greenhouse source code", href: "https://github.com/Foscat/greenhouse" },
      ]),
      id: "greenhouse",
    },
    { ...excerpt(EARLIER_WORK_COPY.d20), id: "d20" },
  ],
  [PageRoute.HACKATHON]: [
    excerpt(EARLIER_WORK_COPY.hackathon),
    excerpt(EARLIER_WORK_COPY.repair),
    excerpt(EARLIER_WORK_COPY.mobilePrototype),
  ],
  [PageRoute.EDUCATION]: [
    excerpt(EARLIER_WORK_COPY.education),
    excerpt(EARLIER_WORK_COPY.api),
    excerpt(EARLIER_WORK_COPY.stocks),
    excerpt(EARLIER_WORK_COPY.capstone),
  ],
  [PageRoute.CONTACT]: [
    {
      heading: "Software engineering and platform collaboration",
      paragraphs: [CONTACT_INTRO],
      links: [resumeLink],
    },
    {
      heading: "Contact Information",
      links: PROFILE_LINKS.map((href, index) => ({
        href,
        label: ["LinkedIn", "GitHub", "NPM"][index],
      })),
    },
  ],
  [PageRoute.DOCS]: Object.values(DOCS_COPY).map((copy) => excerpt(copy)),
  [PageRoute.PRIVACY]: [
    {
      heading: "Purpose and retention",
      paragraphs: [
        "These records are used only for site security, abuse prevention, incident investigation, and supporting documentation of repeated unwanted contact. Active records are stored in daily tamper-evident files and normally deleted after a rolling 180-day period.",
      ],
    },
    {
      heading: "Browser correlation",
      paragraphs: [
        "Technical signals can help correlate similar visits, but they do not, by themselves, prove a person's identity, device ownership, physical presence, or intent.",
      ],
      links: [contactLink],
    },
  ],
};

/**
 * Returns the readable sections emitted for the registered public route.
 * @param {string} pathname - Canonical route pathname.
 * @returns {Array<object>} Route-specific content, if available.
 */
export function getStaticRouteSections(pathname) {
  return sectionsByPath[pathname] || [];
}
