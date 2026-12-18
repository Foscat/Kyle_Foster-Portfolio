/**
 * @file index.jsx
 * @description Personal portfolio landing page for hiring teams and STE product clients.
 * @module pages/Home
 */
import { useEffect } from "react";
import {
  Card,
  ContentSection,
  Icon,
  Image,
  Layout,
} from "@sanderson-technology-enterprises/ste-usk-react";
import { Motion } from "@sanderson-technology-enterprises/ste-usk-react/motion";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";
import codeStreamImages from "assets/images/codestream";
import hackathonImages from "assets/images/hackathon";
import { enigmaLive } from "assets/images/sideProjects";
import portrait from "assets/images/home/suit-sitting.webp";
import resumeData from "assets/data/content/resumeData.js";
import { interfacePackages } from "assets/data/interfacePackages.js";
import { Footer, helpers, UnifiedNavigation } from "components/navigation";
import Btn from "components/ui/Btn";
import ResumePreviewTrigger from "components/features/ResumePreview/ResumePreviewTrigger";
import {
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
} from "components/features/ResumePreview/resumePdfExport";
import { PageRoute } from "types/navigation.types";
import "./styles.css";

const selectedProjects = [
  {
    id: "ste",
    index: "01",
    title: "Sanderson Technology Enterprises",
    featuredLabel: "Flagship case study",
    description:
      "Modular business platforms, developer tooling, and design systems for specialized operations.",
    context:
      "STE-SDK and Core, Salvage Yard System, Digital Creator System, Equipment Rental System, Payments, Workforce, and Setup.",
    role: "Founder & Product Engineer, May 2026-present",
    image: {
      src: "/ste-corporate-logo.webp",
      alt: "Sanderson Technology Enterprises logo.",
    },
    route: PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES,
    linkLabel: "Explore the Sanderson Technology Enterprises case study",
  },
  {
    id: "codestream",
    index: "02",
    title: "CodeStream Studios",
    description:
      "Six years leading frontend architecture for a browser-based education platform used in live classroom workflows.",
    context: "Coding lessons, classroom operations, grading, and reporting.",
    role: "Sole frontend engineer, 2019-2025",
    image: codeStreamImages.csos_home,
    route: PageRoute.PROFESSIONAL,
    linkLabel: "Explore the CodeStream Studios case study",
  },
  {
    id: "hackathon",
    index: "03",
    title: "Daimler Hackathon",
    description:
      "A winning voice-guided repair assistant shaped around the actual sequence of technician work.",
    context: "Daimler Truck North America hackathon",
    role: "Voice-command interpretation and backend routing",
    image: hackathonImages.check,
    route: PageRoute.HACKATHON,
    linkLabel: "Explore the Daimler Hackathon case study",
  },
  {
    id: "enigma",
    index: "04",
    title: "Enigma",
    description:
      "A private, zero-storage message-encryption app with significant client-side encryption and an additional server transformation.",
    context: "Secure-message experimentation without stored accounts or history.",
    role: "Full-stack product engineer",
    image: {
      src: enigmaLive,
      alt: "Enigma private message-encryption workspace.",
    },
    route: `${PageRoute.SIDE_PROJECTS}/#enigma`,
    linkLabel: "Explore the Enigma case study",
  },
];

/**
 * Display a case study with the original project artwork, role and direct destination.
 * @param {object} props - Curated case-study summary.
 * @param {object} props.project - Project contents and destination.
 * @returns {JSX.Element} Shared case-study card.
 */
function ProjectRow({ project }) {
  const featured = Boolean(project.featuredLabel);
  return (
    <Card
      as="article"
      id={project.id === "codestream" ? "professional-experience" : undefined}
      className={`home-project-row ${featured ? "is-flagship" : ""}`}
      data-project={project.id}
    >
      <Card.Media className="home-project-row__media">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={640}
          height={360}
          loading="lazy"
          decoding="async"
        />
      </Card.Media>
      <Card.Body className="home-project-row__copy">
        {featured ? <p className="portfolio-eyebrow">{project.featuredLabel}</p> : null}
        <h3>{project.title}</h3>
        <p className="home-project-description">{project.description}</p>
        <dl className="home-project-row__meta">
          <div>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>
        <Btn
          text="Case study"
          href={project.route}
          hrefLocal
          variant={featured ? "primary" : "subtle"}
          ariaLabel={project.linkLabel}
          endIcon={<Icon name="arrow-right" variant={featured ? "monochrome" : undefined} />}
        />
      </Card.Body>
    </Card>
  );
}

/**
 * Render the current portfolio with an editorial introduction and evidence from delivered work.
 * @returns {JSX.Element} Portfolio landing page.
 */
export default function Home() {
  const { reducedMotion } = useResponsive();
  useEffect(() => {
    helpers.restoreScrollPosition();
  }, []);

  const portraitPanel = (
    <figure className="home-portrait">
      <Image
        src={portrait}
        alt="Kyle Foster in a navy suit"
        width={1201}
        height={1800}
        fetchPriority="high"
      />
      <figcaption>Wills Point, Texas {"\u00b7"} Software engineering since 2018</figcaption>
    </figure>
  );

  return (
    <Layout.Wrapper className="home-page page-shell ly-stack" measure="wide">
      <UnifiedNavigation activePage={PageRoute.HOME} />
      <Layout.Main className="home-showcase app-main">
        <section className="home-hero" aria-labelledby="home-title">
          <Layout.Stack gap={3} className="home-hero__copy">
            <h1 id="home-title">Kyle Foster</h1>
            <p className="home-hero__role">Senior Software Engineer | Platform Architect</p>
            <h2 className="home-hero__lead">Complex workflows. Clear, maintainable software.</h2>
            <p className="home-hero__summary">
              I build configurable React and TypeScript products, full-stack business platforms,
              developer tooling, and reusable interface systems. Founder and Product Engineer at
              Sanderson Technology Enterprises LLC.
            </p>
            <Layout.Cluster gap={3} className="home-hero__actions" aria-label="Homepage actions">
              <Btn
                text="Explore STE work"
                href={PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES}
                hrefLocal
                endIcon={<Icon name="arrow-right" variant="monochrome" />}
              />
              <Btn text="For hiring teams" href="#professional-experience" variant="subtle" />
              <ResumePreviewTrigger
                buttonText="Preview Resume"
                resume={resumeData}
                variant="subtle"
                icon="file-text"
              />
              <Btn
                text="Download PDF"
                href={RESUME_PDF_URL}
                download={RESUME_PDF_FILENAME}
                variant="subtle"
                icon="download"
              />
            </Layout.Cluster>
          </Layout.Stack>
          {reducedMotion ? (
            portraitPanel
          ) : (
            <Motion
              enter={{
                preset: "slide",
                direction: "up",
                duration: 360,
                respectReducedMotion: true,
              }}
              distance="12px"
              className="home-portrait-motion"
            >
              {portraitPanel}
            </Motion>
          )}
        </section>

        <ContentSection
          id="selected-work"
          title="Flagship work"
          aria-label="Flagship work"
          subtitle="Platform engineering, sustained frontend ownership, and practical product delivery."
        >
          <Layout.Stack gap={4} className="home-project-list">
            <ProjectRow project={selectedProjects[0]} />
            <Layout.Grid minColumnWidth="17rem" gap={4}>
              {selectedProjects.slice(1).map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </Layout.Grid>
          </Layout.Stack>
        </ContentSection>

        <ContentSection
          title="Open-source interface system"
          aria-label="Open-source interface system"
          subtitle="Six published packages power this portfolio and STE's product interfaces."
        >
          <Layout.Grid minColumnWidth="15rem" gap={3} className="home-package-grid">
            {interfacePackages.map((item) => (
              <Card as="article" key={item.name} className="home-package-card">
                <Card.Body>
                  <Layout.Cluster gap={2} align="center">
                    <Icon name={item.icon} aria-hidden="true" />
                    <span className="portfolio-eyebrow">{item.layer}</span>
                  </Layout.Cluster>
                  <h3>{item.displayName}</h3>
                  <p>{item.description}</p>
                </Card.Body>
              </Card>
            ))}
          </Layout.Grid>
          <Btn
            text="Explore the Interface System"
            href={PageRoute.INTERFACE_SYSTEM}
            hrefLocal
            variant="subtle"
            endIcon={<Icon name="arrow-right" />}
          />
          <Btn
            text="View NPM libraries"
            href={PageRoute.INTERFACE_SYSTEM}
            hrefLocal
            variant="subtle"
          />
        </ContentSection>

        <ContentSection
          className="home-contact"
          title="What are you trying to build?"
          subtitle="I'm open to senior software engineering opportunities and focused STE product conversations."
        >
          <Layout.Cluster gap={3} className="home-contact__actions">
            <Btn text="Talk about a role" href={PageRoute.CONTACT} hrefLocal />
            <Btn
              text="Talk about an STE project"
              href={PageRoute.CONTACT}
              hrefLocal
              variant="subtle"
            />
          </Layout.Cluster>
        </ContentSection>
      </Layout.Main>
      <Footer />
    </Layout.Wrapper>
  );
}
