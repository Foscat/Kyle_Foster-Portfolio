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
  HOME_SECTION_COPY,
  INTERFACE_INTRO,
  INTERFACE_SECTION_COPY,
  PRIVACY_COPY,
  STE_CASE_COPY,
} from "../../src/assets/data/content/portfolioCopy.js";
import { interfacePackages } from "../../src/assets/data/interfacePackages.js";
import { RESUME_PDF_URL } from "../../src/components/features/ResumePreview/resumePdfExport.js";
import { PROFILE_LINKS } from "../../src/assets/data/seoRouteRegistry.js";
import { PRODUCT_VIDEOS } from "../../src/assets/data/productVideos.js";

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
      heading: HOME_SECTION_COPY.lead,
      paragraphs: [HOME_PROFILE_SUMMARY],
    },
    ...HOME_PROJECTS.map((project) => ({
      heading: project.title,
      id: project.id === "codestream" ? "professional-experience" : undefined,
      paragraphs: [project.description, project.context, project.role],
      links: [{ label: project.linkLabel, href: project.route }],
    })),
    {
      heading: HOME_SECTION_COPY.interfaceSystem,
      paragraphs: [
        HOME_SECTION_COPY.interfaceDescription,
        ...interfacePackages.map(
          ({ displayName, description }) => `${displayName}. ${description}`
        ),
      ],
      links: [interfaceLink],
    },
    {
      heading: HOME_SECTION_COPY.contact,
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
      { label: "Watch the Digital Creator System demonstration", href: PageRoute.DCS_VIDEO },
    ]),
    excerpt(STE_CASE_COPY.sys, [
      { label: "View Salvage Yard System", href: `${publicSteSite}work/salvage-yard-system` },
      { label: "Watch the Salvage Yard System demonstration", href: PageRoute.SYS_VIDEO },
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
      heading: INTERFACE_SECTION_COPY.examples,
      paragraphs: [INTERFACE_SECTION_COPY.exampleDescription],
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
      heading: "Let's discuss your project or role",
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
      heading: "What this site records",
      paragraphs: [PRIVACY_COPY.records, PRIVACY_COPY.excluded],
    },
    {
      heading: "Purpose and retention",
      paragraphs: [PRIVACY_COPY.retention, PRIVACY_COPY.incident],
    },
    {
      heading: "Browser correlation",
      paragraphs: [PRIVACY_COPY.identifier, PRIVACY_COPY.correlation],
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
  const video = Object.values(PRODUCT_VIDEOS).find((entry) => entry.path === pathname);
  if (video) {
    return [
      {
        heading: "About this demonstration",
        paragraphs: [
          "This presentation introduces the product workflows. Read the STE case study for my engineering work and the wider platform context.",
        ],
        links: [
          { label: "Read the STE case study", href: PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES },
          { label: "View product details", href: video.productUrl },
        ],
      },
      {
        heading: "More product videos",
        links: Object.values(PRODUCT_VIDEOS)
          .filter((other) => other.path !== pathname)
          .map((other) => ({ label: other.name, href: other.path })),
      },
    ];
  }
  return sectionsByPath[pathname] || [];
}
