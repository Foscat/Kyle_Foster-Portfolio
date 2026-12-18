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
import { Footer, helpers, UnifiedNavigation } from "components/navigation";
import ColorMenu from "components/features/ColorMenu";
import Btn from "components/ui/Btn";
import { PageRoute } from "types/navigation.types";
import "./styles.css";

const sections = [
  { id: "system-overview", title: "System overview", blocks: [] },
  { id: "published-packages", title: "Published packages", blocks: [] },
  { id: "ownership-model", title: "Ownership model", blocks: [] },
  { id: "implementation-proof", title: "Implementation proof", blocks: [] },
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
            <p className="portfolio-eyebrow">Open-source product infrastructure</p>
            <h1>The Interface System</h1>
            <p className="interface-hero__lead">Six packages compose one adaptable interface.</p>
            <p>
              Layout, theme, interaction, icons, motion, and accessible React composition each have
              a clear responsibility. The same published contracts power this portfolio and STE
              product surfaces.
            </p>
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
                  <dt>Visual and layout personalities</dt>
                  <dd>20 each</dd>
                </div>
              </dl>
              <Layout.Cluster align="center" gap={2}>
                <ColorMenu showTooltip={false} />
                <span>Try the appearance controls on this page.</span>
              </Layout.Cluster>
            </Card.Body>
          </Card>
        </Layout.Header>

        <ContentSection
          id="published-packages"
          title="Published packages"
          subtitle="Small responsibilities, explicit public contracts, and a portable foundation."
        >
          <Layout.Grid minColumnWidth="18rem" gap={4} className="interface-package-grid">
            {interfacePackages.map((item) => (
              <Card as="article" className="interface-package" key={item.name}>
                <Card.Body>
                  <Layout.Cluster align="center" gap={2}>
                    <Icon name={item.icon} aria-hidden="true" />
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
          title="A deliberate ownership model"
          subtitle="The libraries evolve independently through their documented composition boundaries."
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
          title="See the system inside real product work"
          subtitle="The portfolio is a working consumer of the packages and their visual and responsive contracts."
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
