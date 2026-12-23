/**
 * @file index.jsx
 * @description Portfolio case study for the published STE interface system.
 * @module pages/InterfaceSystem
 */
import { useEffect } from "react";
import {
  Card,
  ContentSection,
  Icon,
  Layout,
  Table,
} from "@sanderson-technology-enterprises/ste-usk-react";
import { interfacePackages } from "assets/data/interfacePackages.js";
import { INTERFACE_INTRO, INTERFACE_SECTION_COPY } from "assets/data/content/portfolioCopy.js";
import { Footer, helpers, UnifiedNavigation } from "components/navigation";
import ColorMenu from "components/features/ColorMenu";
import Btn from "components/ui/Btn";
import { PageRoute } from "types/navigation.types";
import "./styles.css";

const sections = [
  { id: "system-overview", title: "System overview", blocks: [] },
  { id: "published-packages", title: INTERFACE_SECTION_COPY.packages, blocks: [] },
  { id: "ownership-model", title: INTERFACE_SECTION_COPY.responsibilities, blocks: [] },
  { id: "implementation-proof", title: INTERFACE_SECTION_COPY.examples, blocks: [] },
];

/**
 * Render the package versions consumed by this portfolio and their responsibility boundaries.
 * @returns {JSX.Element} Interface system case study.
 */
export default function InterfaceSystem() {
  useEffect(() => {
    helpers.restoreScrollPosition();
  }, []);

  return (
    <Layout.Wrapper className="interface-page page-shell ly-stack" measure="wide">
      <UnifiedNavigation activePage={PageRoute.INTERFACE_SYSTEM} sections={sections} />
      <Layout.Main className="interface-main app-main">
        <Layout.Header className="interface-hero" id="system-overview">
          <Layout.Stack gap={3} className="interface-hero__copy">
            <p className="portfolio-eyebrow">STE open-source libraries</p>
            <h1>The Interface System</h1>
            <p className="interface-hero__lead">
              Six libraries for building configurable interfaces.
            </p>
            <p>{INTERFACE_INTRO}</p>
          </Layout.Stack>
          <Card className="interface-hero__metrics">
            <Card.Body>
              <dl>
                <div>
                  <dt>Published packages</dt>
                  <dd>6</dd>
                </div>
                <div>
                  <dt>Palette options</dt>
                  <dd>25</dd>
                </div>
                <div>
                  <dt>UI and layout styles</dt>
                  <dd>20 each</dd>
                </div>
              </dl>
              <Layout.Cluster align="center" gap={2}>
                <ColorMenu triggerLabel="Open theme settings demo" />
                <span>Try a different theme or layout here.</span>
              </Layout.Cluster>
            </Card.Body>
          </Card>
        </Layout.Header>

        <ContentSection
          id="published-packages"
          title={INTERFACE_SECTION_COPY.packages}
          subtitle={INTERFACE_SECTION_COPY.packageDescription}
        >
          <Layout.Grid minColumnWidth="18rem" gap={4} className="interface-package-grid">
            {interfacePackages.map((item) => (
              <Card as="article" className="interface-package" key={item.name}>
                <Card.Body>
                  <Layout.Cluster align="center" gap={2}>
                    <Icon name={item.icon} variant="themed" aria-hidden="true" />
                    <span className="portfolio-eyebrow">{item.layer}</span>
                  </Layout.Cluster>
                  <h3>{item.displayName}</h3>
                  <p>{item.description}</p>
                </Card.Body>
                <Card.Footer>
                  <Layout.Cluster justify="between" gap={2}>
                    <span>v{item.version}</span>
                    <Btn
                      text="View on NPM"
                      href={item.npmUrl}
                      variant="subtle"
                      size="sm"
                      ariaLabel={`View ${item.displayName} on NPM`}
                      target="_blank"
                      rel="noopener noreferrer"
                      endIcon={<Icon name="external-link" />}
                    />
                  </Layout.Cluster>
                </Card.Footer>
              </Card>
            ))}
          </Layout.Grid>
        </ContentSection>

        <ContentSection
          id="ownership-model"
          title={INTERFACE_SECTION_COPY.responsibilities}
          subtitle={INTERFACE_SECTION_COPY.responsibilityDescription}
        >
          <Table aria-label="Library ownership model" wrapperClassName="interface-ownership">
            <Table.Thead>
              <Table.Tr>
                <Table.Th scope="col">Layer</Table.Th>
                <Table.Th scope="col">Owner</Table.Th>
                <Table.Th scope="col">Responsibility</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {interfacePackages.map((item) => (
                <Table.Tr key={item.name}>
                  <Table.Th scope="row">{item.layer}</Table.Th>
                  <Table.Td>{item.displayName}</Table.Td>
                  <Table.Td>{item.description}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </ContentSection>

        <ContentSection
          id="implementation-proof"
          title={INTERFACE_SECTION_COPY.examples}
          subtitle={INTERFACE_SECTION_COPY.exampleDescription}
        >
          <Layout.Cluster gap={3}>
            <Btn
              text="See the system in project work"
              href={`${PageRoute.SIDE_PROJECTS}#layout-style-css`}
              hrefLocal
              endIcon={<Icon name="arrow-right" variant="monochrome" />}
            />
            <Btn
              text="Open STE Systems Lab"
              href="https://stesystems.com/lab"
              target="_blank"
              rel="noopener noreferrer"
              variant="subtle"
              endIcon={<Icon name="external-link" />}
            />
          </Layout.Cluster>
        </ContentSection>
      </Layout.Main>
      <Footer />
    </Layout.Wrapper>
  );
}
