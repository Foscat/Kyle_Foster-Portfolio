/**
 * @file seoRouteRegistry.js
 * @description Pure route-level SEO registry shared by React and build tooling.
 * @module assets/data/seoRouteRegistry
 */

import { PageRoute } from "../../types/navigation.types.js";
import { PRODUCT_VIDEOS } from "./productVideos.js";

export const SITE_NAME = "Kyle Foster Portfolio";
export const SITE_AUTHOR = "Kyle Foster";
/**
 * Current professional position used in static and structured profile content.
 * @type {string}
 */
export const SITE_JOB_TITLE = "Senior Software Engineer | Platform Architect";
export const SITE_LANGUAGE = "en-US";
export const SITE_LOCALE = "en_US";
export const SITE_THEME_COLOR = "#07111f";
export const SOCIAL_IMAGE_PATH = "/social-share-card.png";

/**
 * @description Actual professional portrait used for Person structured data.
 * @type {string}
 */
export const PROFILE_IMAGE_PATH = "/profile-portrait.webp";
/**
 * Verified public profiles belonging to the portfolio author.
 * @type {ReadonlyArray<string>}
 */
export const PROFILE_LINKS = Object.freeze([
  "https://www.linkedin.com/in/kylefoster-dev/",
  "https://github.com/Foscat",
  "https://www.npmjs.com/~foscat",
]);
export const INDEXABLE_ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const NOINDEX_ROBOTS = "noindex, nofollow, noarchive, nosnippet, noimageindex";

const LAST_MODIFIED = "2026-12-20";

/**
 * @description Route metadata used by the runtime head manager, static HTML generator, and sitemap.
 * The pathname key and the entry's `path` must remain identical.
 */
export const SEO_ROUTE_REGISTRY = Object.freeze({
  [PageRoute.HOME]: Object.freeze({
    path: PageRoute.HOME,
    title: "Kyle Foster | Senior React & TypeScript Software Engineer",
    description:
      "Kyle Foster is a Texas-based senior software engineer and platform architect specializing in React, TypeScript and accessible product development.",
    indexable: true,
    ogType: "profile",
    pageType: "ProfilePage",
    breadcrumbLabel: "Home",
    snapshotHeading: SITE_AUTHOR,
    snapshotHighlights: Object.freeze([
      "Founder and Product Engineer at Sanderson Technology Enterprises LLC",
      "Six years of frontend ownership at CodeStream Studios",
      "Six published interface-system packages on NPM",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.PROFESSIONAL]: Object.freeze({
    path: PageRoute.PROFESSIONAL,
    title: "CodeStream Studios Case Study – React | Kyle Foster",
    description:
      "Kyle Foster led React frontend architecture at CodeStream Studios from 2019 to 2025, building a browser IDE, curriculum, grading and classroom tools.",
    indexable: true,
    ogType: "article",
    pageType: "WebPage",
    breadcrumbLabel: "CodeStream Studios",
    snapshotHeading: "CodeStream Studios",
    snapshotHighlights: Object.freeze([
      "Three-panel browser IDE for web and Python projects",
      "Classroom, grading, reporting, and curriculum workflows",
      "Organization roles, permissions, and administration",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.HACKATHON]: Object.freeze({
    path: PageRoute.HACKATHON,
    title: "Daimler Hackathon Winner Case Study | Kyle Foster",
    description:
      "Kyle Foster's team won Daimler's 2019 hackathon with a hands-free repair assistant that guided technicians through steps and recorded progress.",
    indexable: true,
    ogType: "article",
    pageType: "WebPage",
    breadcrumbLabel: "Daimler Hackathon",
    snapshotHeading: "Daimler Trucking Hackathon",
    snapshotHighlights: Object.freeze([
      "Technician-first workflow design",
      "Voice-driven repair assistance",
      "Rapid team delivery during the 2019 hackathon",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES]: Object.freeze({
    path: PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES,
    title: "Sanderson Technology Enterprises | Kyle Foster",
    description:
      "Kyle Foster's work at STE includes STE-SDK, STE-Core, Salvage Yard System, Digital Creator System, operational modules and reusable interface libraries.",
    indexable: true,
    ogType: "article",
    pageType: "WebPage",
    breadcrumbLabel: "Sanderson Technology Enterprises",
    snapshotHeading: "Sanderson Technology Enterprises",
    snapshotHighlights: Object.freeze([
      "Public website delivery",
      "Salvage Yard System, Digital Creator System, and equipment rental products",
      "STE-SDK, STE-Core, Payments, Workforce, Setup, and interface libraries",
    ]),
    lastModified: "2026-12-23",
  }),
  ...Object.fromEntries(
    Object.values(PRODUCT_VIDEOS).map((video) => [
      video.path,
      Object.freeze({
        path: video.path,
        title: video.title,
        description: video.description,
        indexable: true,
        ogType: "video.other",
        pageType: "ItemPage",
        breadcrumbLabel: video.name,
        snapshotHeading: video.name,
        lastModified: "2026-12-23",
        video,
      }),
    ])
  ),
  [PageRoute.INTERFACE_SYSTEM]: Object.freeze({
    path: PageRoute.INTERFACE_SYSTEM,
    title: "React Design System & STE CSS Libraries | Kyle Foster",
    description:
      "Six published STE interface libraries include layout-style-css, theme and icon libraries, interaction feedback, motion and accessible React components.",
    indexable: true,
    ogType: "article",
    pageType: "TechArticle",
    breadcrumbLabel: "Interface System",
    snapshotHeading: "The Interface System",
    snapshotHighlights: Object.freeze([
      "Responsive layout primitives through layout-style-css",
      "Theme and icon language through ui-style-kit packages",
      "Accessible interaction, lifecycle motion, and STE-USK-React composition",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.SIDE_PROJECTS]: Object.freeze({
    path: PageRoute.SIDE_PROJECTS,
    title: "Frontend & Product Work Archive | Kyle Foster",
    description:
      "Kyle Foster's work archive includes Enigma message encryption, Interface Systems Lab, MERN authentication tooling and Raspberry Pi automation.",
    indexable: true,
    ogType: "website",
    pageType: "CollectionPage",
    breadcrumbLabel: "Work Archive",
    snapshotHeading: "Work Archive",
    snapshotHighlights: Object.freeze([
      "Enigma zero-storage message encryption",
      "Interface Systems Lab and shared CSS libraries",
      "MERN authentication and domain-software experiments",
      "Raspberry Pi and Sense HAT automation projects",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.EDUCATION]: Object.freeze({
    path: PageRoute.EDUCATION,
    title: "SMU Coding Bootcamp Projects | Kyle Foster",
    description:
      "Kyle Foster's SMU coding bootcamp projects include API-driven interfaces, a collaborative stock-data app and a full-stack compatibility matching application.",
    indexable: true,
    ogType: "article",
    pageType: "AboutPage",
    breadcrumbLabel: "SMU Coding Bootcamp",
    snapshotHeading: "SMU Coding Bootcamp",
    snapshotHighlights: Object.freeze([
      "API-driven browser projects",
      "Collaborative team applications",
      "Early full-stack MERN development",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.CONTACT]: Object.freeze({
    path: PageRoute.CONTACT,
    title: "Contact Kyle Foster | Senior React Software Engineer",
    description:
      "Contact Kyle Foster about senior React and TypeScript software engineering, platform architecture, consulting engagements, or technical collaboration.",
    indexable: true,
    ogType: "website",
    pageType: "ContactPage",
    breadcrumbLabel: "Contact",
    snapshotHeading: "Contact Kyle Foster",
    snapshotHighlights: Object.freeze([
      "Senior software and React engineering roles",
      "Frontend architecture and product-interface work",
      "Technical collaboration and consulting conversations",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.DOCS]: Object.freeze({
    path: PageRoute.DOCS,
    title: "Technical Documentation | Kyle Foster Portfolio",
    description:
      "Browse architecture, component, testing, rendering and automation references for Kyle Foster's React portfolio and STE interface integration.",
    indexable: true,
    ogType: "article",
    pageType: "CollectionPage",
    breadcrumbLabel: "Technical Documentation",
    snapshotHeading: "Technical documentation",
    snapshotHighlights: Object.freeze([
      "Application architecture and component references",
      "Testing and rendering documentation",
      "Automation and maintenance workflows",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.PRIVACY]: Object.freeze({
    path: PageRoute.PRIVACY,
    title: "Visitor Privacy & Security Logging | Kyle Foster",
    description:
      "Review the technical visit data recorded for portfolio security, its retention period and the limits of browser correlation.",
    indexable: true,
    ogType: "website",
    pageType: "WebPage",
    breadcrumbLabel: "Visitor Privacy",
    snapshotHeading: "Visitor Privacy and Security Logging",
    snapshotHighlights: Object.freeze([
      "Limited technical page-view records for site security",
      "A rolling 180-day retention period for active records",
      "Clear limits on what browser correlation can establish",
    ]),
    lastModified: LAST_MODIFIED,
  }),
  [PageRoute.HEALTH]: Object.freeze({
    path: PageRoute.HEALTH,
    title: "System Health | Kyle Foster Portfolio",
    description: "Internal runtime diagnostics for the Kyle Foster portfolio application.",
    indexable: false,
    ogType: "website",
    pageType: "WebPage",
    breadcrumbLabel: "System Health",
    snapshotHeading: "Portfolio system health",
    snapshotHighlights: Object.freeze(["Runtime and build diagnostics"]),
    lastModified: LAST_MODIFIED,
  }),
});

const NOT_FOUND_ROUTE = Object.freeze({
  title: "Page Not Found | Kyle Foster Portfolio",
  description: "The requested page could not be found on the Kyle Foster portfolio website.",
  indexable: false,
  ogType: "website",
  pageType: "WebPage",
  breadcrumbLabel: "Page Not Found",
  snapshotHeading: "Page not found",
  snapshotHighlights: Object.freeze([
    "Use the portfolio navigation below to continue browsing Kyle Foster's work.",
  ]),
  lastModified: LAST_MODIFIED,
});

/**
 * Normalize a route path so runtime and generated metadata use one canonical shape.
 *
 * @param {string} pathname - Route path, optionally including a query or hash.
 * @returns {string} Normalized absolute pathname.
 */
export function normalizePathname(pathname) {
  const rawPath = typeof pathname === "string" ? pathname.trim() : "";
  if (!rawPath) return PageRoute.HOME;

  const pathOnly = rawPath.split("#")[0].split("?")[0] || PageRoute.HOME;
  if (pathOnly === PageRoute.HOME) return PageRoute.HOME;

  const withLeadingSlash = pathOnly.startsWith("/") ? pathOnly : `/${pathOnly}`;
  return withLeadingSlash.replace(/\/+$/u, "") || PageRoute.HOME;
}

/**
 * Resolve complete metadata for a route and deployment origin.
 *
 * @param {string} pathname - Requested route pathname.
 * @param {string} origin - Canonical site origin.
 * @returns {object} Resolved metadata with canonical and asset URLs.
 */
export function resolveRouteSeo(pathname, origin) {
  const path = normalizePathname(pathname);
  const configuredRoute = SEO_ROUTE_REGISTRY[path];
  const route = configuredRoute || { ...NOT_FOUND_ROUTE, path };
  const siteOrigin = String(origin || "")
    .trim()
    .replace(/\/+$/u, "");
  const canonicalUrl = `${siteOrigin}${path}`;

  return {
    ...route,
    path,
    siteOrigin,
    canonicalUrl,
    homeUrl: `${siteOrigin}${PageRoute.HOME}`,
    socialImageUrl: `${siteOrigin}${SOCIAL_IMAGE_PATH}`,
    profileImageUrl: `${siteOrigin}${PROFILE_IMAGE_PATH}`,
    robots: route.indexable ? INDEXABLE_ROBOTS : NOINDEX_ROBOTS,
    isKnownRoute: Boolean(configuredRoute),
  };
}

/**
 * Build the JSON-LD graph shared by runtime and generated route shells.
 *
 * @param {object} routeSeo - Metadata returned by {@link resolveRouteSeo}.
 * @returns {object} Schema.org graph for the current route.
 */
export function buildStructuredData(routeSeo) {
  const websiteId = `${routeSeo.homeUrl}#website`;
  const personId = `${routeSeo.homeUrl}#person`;
  const organizationId = `${routeSeo.homeUrl}#ste`;
  const webPageId = `${routeSeo.canonicalUrl}#webpage`;
  const articleId = `${routeSeo.canonicalUrl}#article`;
  const breadcrumbsId = `${routeSeo.canonicalUrl}#breadcrumbs`;
  const isArticle = routeSeo.pageType === "TechArticle";
  const videoId = `${routeSeo.canonicalUrl}#video`;
  const homeDescription = SEO_ROUTE_REGISTRY[PageRoute.HOME].description;
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: routeSeo.homeUrl,
    },
  ];

  if (routeSeo.path !== PageRoute.HOME) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: routeSeo.breadcrumbLabel,
      item: routeSeo.canonicalUrl,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: routeSeo.homeUrl,
        inLanguage: SITE_LANGUAGE,
        description: homeDescription,
        publisher: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_AUTHOR,
        jobTitle: SITE_JOB_TITLE,
        url: routeSeo.homeUrl,
        image: routeSeo.profileImageUrl,
        description: homeDescription,
        email: "mailto:fosterkyle6456@gmail.com",
        sameAs: PROFILE_LINKS,
        affiliation: { "@id": organizationId },
        worksFor: { "@id": organizationId },
        knowsAbout: [
          "React",
          "TypeScript",
          "Frontend architecture",
          "Software engineering",
          "Platform architecture",
          "SDK and CLI development",
          "Design systems",
          "Accessible web interfaces",
          "Learning platforms",
          "Product engineering",
          "Full-stack web development",
        ],
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Sanderson Technology Enterprises LLC",
        logo: `${routeSeo.homeUrl}ste-corporate-logo.webp`,
        url: "https://sandersontechnologyenterprises.com/",
        founder: { "@id": personId },
      },
      {
        "@type": isArticle ? "WebPage" : routeSeo.pageType,
        "@id": webPageId,
        url: routeSeo.canonicalUrl,
        name: routeSeo.title,
        description: routeSeo.description,
        dateModified: routeSeo.lastModified,
        inLanguage: SITE_LANGUAGE,
        isPartOf: { "@id": websiteId },
        about:
          routeSeo.path === PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES
            ? [{ "@id": personId }, { "@id": organizationId }]
            : { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: routeSeo.socialImageUrl,
          width: 1200,
          height: 630,
        },
        ...(routeSeo.pageType === "ProfilePage" ? { mainEntity: { "@id": personId } } : {}),
        ...(isArticle ? { mainEntity: { "@id": articleId } } : {}),
        ...(routeSeo.video ? { mainEntity: { "@id": videoId } } : {}),
        ...(routeSeo.path !== PageRoute.HOME ? { breadcrumb: { "@id": breadcrumbsId } } : {}),
      },
      ...(routeSeo.video
        ? [
            {
              "@type": "VideoObject",
              "@id": videoId,
              name: routeSeo.video.name,
              description: routeSeo.video.description,
              thumbnailUrl: `${routeSeo.siteOrigin}${routeSeo.video.poster}`,
              contentUrl: `${routeSeo.siteOrigin}${routeSeo.video.src}`,
              uploadDate: routeSeo.video.uploadDate,
              duration: `PT${routeSeo.video.durationSeconds}S`,
              inLanguage: SITE_LANGUAGE,
              mainEntityOfPage: { "@id": webPageId },
              creator: { "@id": personId },
              publisher: { "@id": organizationId },
            },
          ]
        : []),
      ...(isArticle
        ? [
            {
              "@type": "TechArticle",
              "@id": articleId,
              headline: routeSeo.snapshotHeading,
              description: routeSeo.description,
              mainEntityOfPage: { "@id": webPageId },
              author: { "@id": personId },
              publisher: { "@id": personId },
              dateModified: routeSeo.lastModified,
              image: routeSeo.socialImageUrl,
              inLanguage: SITE_LANGUAGE,
            },
          ]
        : []),
      ...(routeSeo.path !== PageRoute.HOME
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": breadcrumbsId,
              itemListElement: breadcrumbItems,
            },
          ]
        : []),
    ],
  };
}
