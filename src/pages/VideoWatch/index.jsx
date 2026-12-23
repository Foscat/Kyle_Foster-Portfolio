/**
 * @file index.jsx
 * @description Dedicated watch pages that make one product video the primary content.
 * @module pages/VideoWatch
 */

import { Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { Link, useLocation } from "react-router";
import { normalizePathname, SEO_ROUTE_REGISTRY } from "assets/data/seoRouteRegistry.js";
import { PRODUCT_VIDEOS } from "assets/data/productVideos.js";
import { Footer, UnifiedNavigation } from "components/navigation";
import VideoBlock from "components/renderers/blocks/VideoBlock";
import Btn from "components/ui/Btn";
import { PageRoute } from "types/navigation.types";
import NotFound from "pages/NotFound";

/**
 * Render the current route's video immediately after its title and short introduction.
 * Shared STE components own layout, paint, controls, and responsive media framing.
 * @returns {JSX.Element} A single-video watch page or the unknown-route fallback.
 */
export default function VideoWatch() {
  const { pathname } = useLocation();
  const video = SEO_ROUTE_REGISTRY[normalizePathname(pathname)]?.video;
  if (!video) return <NotFound />;

  return (
    <Layout.Wrapper className="page-shell ly-stack" measure="wide">
      <UnifiedNavigation activePage={video.path} />
      <Layout.Main className="app-main ly-stack">
        <Layout.Header className="ly-stack">
          <h1>{video.name}</h1>
          <p>{video.description}</p>
        </Layout.Header>
        <VideoBlock
          src={video.src}
          poster={video.poster}
          captionSrc={video.captionSrc}
          transcript={video.outline}
          ariaLabel={video.name}
          collapsible={false}
        />
        <Layout.Stack as="section" gap={3}>
          <h2>About this demonstration</h2>
          <p>
            This presentation introduces the product workflows. Read the{" "}
            <Link to={PageRoute.SANDERSON_TECHNOLOGY_ENTERPRISES}>STE case study</Link> for my
            engineering work and the wider platform context.
          </p>
          <Btn
            text="View product details"
            href={video.productUrl}
            target="_blank"
            rel="noopener noreferrer"
          />
        </Layout.Stack>
        <Layout.Stack as="section" gap={3}>
          <h2>More product videos</h2>
          {Object.values(PRODUCT_VIDEOS)
            .filter((other) => other.path !== video.path)
            .map((other) => (
              <Link key={other.path} to={other.path}>
                {other.name}
              </Link>
            ))}
        </Layout.Stack>
      </Layout.Main>
      <Footer />
    </Layout.Wrapper>
  );
}
