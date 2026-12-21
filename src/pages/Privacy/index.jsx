/**
 * @file index.jsx
 * @description Public notice for the portfolio's limited security logging.
 * @module pages/Privacy
 */

import { Link } from "react-router";
import SectionRegistryProvider from "assets/context/SectionRegistryProvider.jsx";
import { PRIVACY_COPY } from "assets/data/content/portfolioCopy.js";
import { PageHeader } from "components/layout";
import { Footer, UnifiedNavigation } from "components/navigation";
import Surface from "components/ui/Surface";
import { PageRoute } from "types/navigation.types";
import "./styles.css";

/**
 * Explain the portfolio's visitor evidence collection, retention, and limits.
 *
 * @returns {JSX.Element} Public visitor privacy and security-logging notice.
 */
export default function Privacy() {
  return (
    <SectionRegistryProvider>
      <div className="privacy-page page-wrapper ly-wrapper ly-wrapper--wide ly-stack">
        <UnifiedNavigation activePage={PageRoute.PRIVACY} />

        <main className="privacy-content app-main ly-stack" role="main">
          <PageHeader title="Visitor Privacy and Security Logging" subTitle={PRIVACY_COPY.intro} />

          <Surface header="What this site records" className="privacy-panel">
            <p>{PRIVACY_COPY.records}</p>
            <p>{PRIVACY_COPY.excluded}</p>
          </Surface>

          <Surface header="Browser correlation" className="privacy-panel">
            <p>{PRIVACY_COPY.identifier}</p>
            <p>{PRIVACY_COPY.correlation}</p>
          </Surface>

          <Surface header="Purpose and retention" className="privacy-panel">
            <p>{PRIVACY_COPY.retention}</p>
            <p>{PRIVACY_COPY.incident}</p>
          </Surface>

          <p className="privacy-contact">
            If you have questions or a request, please use the{" "}
            <Link to={PageRoute.CONTACT}>contact page</Link>.
          </p>
        </main>

        <Footer />
      </div>
    </SectionRegistryProvider>
  );
}
