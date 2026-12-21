/**
 * @file index.jsx
 * @description Side-projects page that renders portfolio sections from structured content metadata.
 * @module pages/SideProjects
 */

import { useEffect } from "react";
import { Icon } from "@sanderson-technology-enterprises/ste-usk-react";
import { Link } from "react-router";
import SectionRegistryProvider from "assets/context/SectionRegistryProvider";
import pageSummaryMetas from "assets/data/pageSummaryMetas";
import sideProjectsSections from "assets/data/content/side-projects";
import { PageHeader } from "components/layout";
import { Footer, helpers, UnifiedNavigation } from "components/navigation";
import { SectionRenderer } from "components/renderers";
import { PageRoute } from "types/navigation.types";
import "./styles.css";

const sidePro = {
  ...pageSummaryMetas.SideProjects,
  sections: sideProjectsSections,
};

const workArchiveItems = [
  {
    label: "CodeStream Studios",
    description: "Six years of frontend development for a classroom learning platform.",
    route: PageRoute.CODE_STREAM,
  },
  {
    label: "Daimler hackathon",
    description:
      "Our winning voice-guided repair prototype and the mobile development that followed.",
    route: PageRoute.HACKATHON,
  },
  {
    label: "SMU projects",
    description: "The API, team, and full-stack projects I built at the coding bootcamp.",
    route: PageRoute.EDUCATION,
  },
  {
    label: "Technical documentation",
    description: "Architecture notes, test standards, and implementation references.",
    route: PageRoute.DOCS,
  },
];
const DIAGRAM_DEFER_CONFIG = {
  rootMargin: "480px 0px",
  threshold: 0.01,
  placeholderMinHeight: "240px",
  fallbackDelayMs: 1200,
  startAt: 1,
  maxDeferred: 2,
  filter: (_block, context) => context?.section?.deferDiagrams !== false,
};

const createDefaultDiagramDeferConfig = () => ({
  ...DIAGRAM_DEFER_CONFIG,
  filter: DIAGRAM_DEFER_CONFIG.filter,
});

const resolveDiagramDeferConfig = (section, sectionIndex, totalSections) => {
  const defaultConfig = createDefaultDiagramDeferConfig();
  const sectionDeferConfigRaw = section?.deferDiagrams;
  let sectionDeferConfig = sectionDeferConfigRaw;
  const resolverContext = {
    section,
    sectionIndex,
    totalSections,
    defaults: defaultConfig,
  };

  if (typeof sectionDeferConfigRaw === "function") {
    try {
      sectionDeferConfig = sectionDeferConfigRaw(
        section,
        sectionIndex,
        totalSections,
        resolverContext
      );
    } catch {
      return defaultConfig;
    }
  }

  if (sectionDeferConfig === false) {
    return {
      ...defaultConfig,
      enabled: false,
    };
  }

  if (sectionDeferConfig === true) {
    return {
      ...defaultConfig,
      enabled: true,
    };
  }

  if (sectionDeferConfig && typeof sectionDeferConfig === "object") {
    return {
      ...defaultConfig,
      ...sectionDeferConfig,
      filter:
        typeof sectionDeferConfig.filter === "function"
          ? sectionDeferConfig.filter
          : defaultConfig.filter,
    };
  }

  return defaultConfig;
};

/**
 * SideProjects Page
 * ---------------------------------------------------------------------------
 * Data-driven portfolio page showcasing personal projects.
 * Renders `sideProjectsData` into consistent frosted UI sections.
 *
 * @component
 * @returns {JSX.Element}
 */
const SideProjects = () => {
  useEffect(() => {
    helpers.restoreScrollPosition();
  }, []);

  return (
    <SectionRegistryProvider>
      <div className="page-shell ly-wrapper ly-wrapper--wide ly-stack">
        <UnifiedNavigation
          activePage={sidePro.url}
          pageUrl={sidePro.url}
          sections={sidePro.sections}
        />
        <PageHeader
          title={sidePro.title}
          subTitle={sidePro.headerDescription}
          jobTitle={sidePro.jobTitle}
          timespan={sidePro.timespan}
          tech={sidePro.tech}
        />
        <div className="page-layout">
          <main className="page-content app-main" role="main">
            <nav className="work-archive" aria-labelledby="work-archive-title">
              <header className="work-archive__header">
                <p>Case studies and documentation</p>
                <h2 id="work-archive-title">More of my work</h2>
              </header>
              <div className="work-archive__grid">
                {workArchiveItems.map((item) => (
                  <Link
                    className="work-archive__link interactive-surface"
                    data-surface-variant="subtle"
                    data-surface-level="1"
                    key={item.route}
                    to={item.route}
                  >
                    <span>
                      <strong>{item.label}</strong>
                      <small>{item.description}</small>
                    </span>
                    <Icon name={"arrow-right"} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </nav>
            {sidePro.sections.map((sect, sectionIndex) => {
              return (
                <SectionRenderer
                  section={sect}
                  deferDiagrams={resolveDiagramDeferConfig(
                    sect,
                    sectionIndex,
                    sidePro.sections.length
                  )}
                  key={sect.id}
                />
              );
            })}
          </main>
        </div>
        <Footer />
      </div>
    </SectionRegistryProvider>
  );
};

export default SideProjects;
