/**
 * @file index.jsx
 * @description Renders the portfolio's generated technical reference documentation.
 * @module pages/Docs
 */

import { useEffect } from "react";
import pageSummaryMetas from "assets/data/pageSummaryMetas";
import docsSections from "assets/data/content/docs";
import SectionRegistryProvider from "assets/context/SectionRegistryProvider";
import { PageHeader } from "components/layout";
import { Footer, helpers, UnifiedNavigation } from "components/navigation";
import { SectionRenderer } from "components/renderers";
import "./styles.css";

const docs = {
  ...pageSummaryMetas.Docs,
  sections: docsSections,
};

/**
 * Render reference content for the project architecture, navigation, scripts,
 * tests, and shared type systems.
 *
 * @component
 * @returns {JSX.Element} Documentation page.
 */
const Docs = () => {
  useEffect(() => {
    helpers.restoreScrollPosition();
  }, []);

  return (
    <SectionRegistryProvider>
      <div className="page-shell docs-page ly-wrapper ly-wrapper--wide ly-stack">
        <UnifiedNavigation activePage={docs.url} pageUrl={docs.url} sections={docs.sections} />
        <PageHeader title={docs.title} subTitle={docs.headerDescription} />
        <div className="page-layout">
          <main className="page-content app-main" role="main">
            {docs.sections.map((sect) => (
              <SectionRenderer section={sect} key={sect.id} />
            ))}
          </main>
        </div>
        <Footer />
      </div>
    </SectionRegistryProvider>
  );
};

export default Docs;
