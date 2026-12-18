/**
 * @file index.jsx
 * @description Icon-triggered route section navigation coordinated with scroll-spy state.
 * @module components/navigation/StickySectionNav
 */

import { useLayoutEffect, useMemo, useState } from "react";
import { buildSectionTree, useScrollSpyWithHistory } from "assets/hooks";
import { useResponsive } from "assets/context/responsive/ResponsiveContext";
import { capFirstLetter } from "assets/utils";
import MobileSectionNavTrigger from "../MobileSectionNavTrigger";
import "./styles.css";

const FALLBACK_NAVIGATION_HEIGHT = 80;

/**
 * Convert a route pathname into a readable drawer heading.
 *
 * @param {string} pageUrl - Route pathname.
 * @returns {string} Human-readable page label.
 */
const getPageLabel = (pageUrl) => {
  const routeLabel = String(pageUrl || "")
    .replace(/^\/+|\/+$/gu, "")
    .replace(/-+/gu, " ")
    .trim();

  return routeLabel ? capFirstLetter(routeLabel) : "Home";
};

/**
 * Render one consistent section-navigation icon on every viewport. The right
 * drawer owns discovery while this coordinator owns scroll-spy state, URL
 * hashes, and smooth document navigation.
 *
 * @param {object} props - Component properties.
 * @param {Array<object>} [props.sections=[]] - Route sections and optional subsections.
 * @param {string} [props.pageUrl="/"] - Canonical route path used for section hashes.
 * @returns {JSX.Element} Icon-triggered section navigator.
 */
const StickySectionNav = ({ sections = [], pageUrl = "/" }) => {
  const { reducedMotion } = useResponsive();
  const [scrollOffset, setScrollOffset] = useState(FALLBACK_NAVIGATION_HEIGHT);
  const [expandedByClick, setExpandedByClick] = useState({});
  // Keep the scroll-spy graph stable across state-only drawer updates.
  const { nodes, byId } = useMemo(() => buildSectionTree(sections), [sections]);
  const { activeLeafId, activeChain, markProgrammaticScroll } = useScrollSpyWithHistory(
    nodes,
    byId,
    scrollOffset
  );

  useLayoutEffect(() => {
    if (typeof window === "undefined" || typeof document === "undefined") return undefined;

    const navigationShell = document.querySelector('[data-testid="unified-navigation"]');
    if (!navigationShell) return undefined;

    // Scroll-spy thresholds and programmatic navigation must follow the
    // rendered shell, including compact, landscape, and scaled-text heights.
    const syncScrollOffset = () => {
      const renderedHeight = Math.ceil(navigationShell.getBoundingClientRect().height || 0);
      if (renderedHeight > 0) {
        setScrollOffset((currentHeight) =>
          currentHeight === renderedHeight ? currentHeight : renderedHeight
        );
      }
    };

    const resizeObserver =
      typeof window.ResizeObserver === "function"
        ? new window.ResizeObserver(syncScrollOffset)
        : null;

    resizeObserver?.observe(navigationShell);
    window.addEventListener("resize", syncScrollOffset, { passive: true });
    syncScrollOffset();

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", syncScrollOffset);
    };
  }, []);

  const toggleSection = (sectionId) => {
    setExpandedByClick((current) => ({
      ...current,
      [sectionId]: !current[sectionId],
    }));
  };

  const isExpanded = (sectionId) => {
    if (expandedByClick[sectionId] !== undefined) return expandedByClick[sectionId];

    return Boolean(activeLeafId && activeLeafId !== sectionId && activeChain.includes(sectionId));
  };

  const navigate = (event, id) => {
    event?.preventDefault?.();

    const target = document.getElementById(id);
    if (!target) return false;

    history.pushState(null, "", `${pageUrl}#${id}`);
    markProgrammaticScroll(id);
    window.dispatchEvent(new CustomEvent("section-nav:navigate", { detail: { id } }));

    requestAnimationFrame(() => {
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset - scrollOffset;
      window.scrollTo({
        behavior: reducedMotion ? "auto" : "smooth",
        top: Math.max(0, targetTop),
      });
    });

    return true;
  };

  return (
    <MobileSectionNavTrigger
      title={getPageLabel(pageUrl)}
      sections={sections}
      activeLeafId={activeLeafId}
      activeChain={activeChain}
      onToggleSection={toggleSection}
      isExpanded={isExpanded}
      navigate={navigate}
    />
  );
};

export default StickySectionNav;
