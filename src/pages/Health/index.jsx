/**
 * @file src\pages\Health\index.jsx
 * @description src\pages\Health\index module.
 * @module src\pages\Health\index
 */

import { version as reactVersion } from "react";
import { Card, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { Footer, UnifiedNavigation } from "components/navigation";
import { PageRoute } from "types/navigation.types";

/**
 * @file index.jsx
 * @description Lightweight diagnostic component that displays basic
 * runtime and build environment information.
 * @module components/Health
 */

/**
 * Health
 * ---------------------------------------------------------------------------
 * Displays basic system and environment health information for the application.
 *
 * Intended usage:
 * - Developer diagnostics
 * - Build verification
 * - Quick runtime sanity checks during development or demos
 *
 * Displayed information:
 * - React version
 * - Current Vite environment mode
 * - Build tool identification
 * - Shared STE interface-library availability
 *
 * Notes:
 * - This component is informational only
 * - No side effects or external dependencies beyond environment variables
 *
 * @public
 * @component
 * @returns {JSX.Element} Rendered system health panel.
 */
const Health = () => {
  return (
    <Layout.Wrapper className="page-shell ly-stack" measure="wide">
      <UnifiedNavigation activePage={PageRoute.HEALTH} />
      <Layout.Main className="app-main ly-stack">
        <Card as="section" aria-labelledby="health-title">
          <Card.Header>
            <h1 id="health-title">System Health</h1>
          </Card.Header>
          <Card.Body>
            <ul>
              <li>React: {reactVersion}</li>
              <li>Environment: {import.meta.env.MODE}</li>
              <li>Build Tool: Vite</li>
              <li>STE Interface Libraries: Loaded</li>
            </ul>
          </Card.Body>
        </Card>
      </Layout.Main>
      <Footer />
    </Layout.Wrapper>
  );
};

export default Health;
