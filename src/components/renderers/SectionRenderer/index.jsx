/**
 * @file src\components\renderers\SectionRenderer\index.jsx
 * @description src\components\renderers\SectionRenderer\index module.
 * @module src\components\renderers\SectionRenderer\index
 */

import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import { ContentRenderer, Skeleton, Layout } from "@sanderson-technology-enterprises/ste-usk-react";
import { useSectionRegistry } from "assets/context/SectionRegistryProvider.jsx";
import {
  BlockType,
  createBulletListBlock,
  createCardGridBlock,
  createDiagramBlock,
  createFormBlock,
  createHeroBlock,
  createImageGalleryBlock,
  createImageTextSplitBlock,
  createLinkListBlock,
  createRichTextBlock,
  createVideoBlock,
} from "types/ui.types";
import InfoSection from "components/layout/InfoSection";
import {
  CardGridBlock,
  FormBlock,
  HeroBlock,
  ImageGalleryBlock,
  ImageTextSplitBlock,
  LinksBlock,
  RichTextBlock,
  VideoBlock,
} from "components/renderers/blocks";
import { AccordionList, MermaidDiagram } from "components/ui";
import "./styles.css";

const MarkdownDocsBlock = lazy(() => import("components/renderers/blocks/MarkdownDocs.Block"));

/**
 * Adapt normalized portfolio block properties to STE's explicit renderer registry.
 * @param {React.ComponentType} Component - Concrete domain block renderer.
 * @returns {React.ComponentType} Stable registry entry.
 */
const blockRenderer = (Component) =>
  function RegisteredBlock({ block }) {
    return <Component {...block.props} />;
  };

/** @type {Record<string, React.ComponentType>} Supported portfolio content renderers. */
const BLOCK_RENDERERS = {
  [BlockType.RICH_TEXT]: blockRenderer(RichTextBlock),
  [BlockType.IMAGE_GALLERY]: blockRenderer(ImageGalleryBlock),
  [BlockType.IMAGE_TEXT_SPLIT]: blockRenderer(ImageTextSplitBlock),
  [BlockType.VIDEO]: blockRenderer(VideoBlock),
  [BlockType.LINKS]: blockRenderer(LinksBlock),
  [BlockType.BULLETED_LIST]: blockRenderer(AccordionList),
  [BlockType.CARD_GRID]: blockRenderer(CardGridBlock),
  [BlockType.FORM]: blockRenderer(FormBlock),
  [BlockType.HERO]: blockRenderer(HeroBlock),
  [BlockType.DIAGRAM]: function DiagramRenderer({ block }) {
    const diagram = <MermaidDiagram {...block.props} className="scroll-anchor" />;
    return block.defer ? <DeferredMount {...block.defer}>{diagram}</DeferredMount> : diagram;
  },
  [BlockType.MARKDOWN_DOCS]: function MarkdownRenderer({ block }) {
    return (
      <Suspense fallback={<p className="mermaid-deferred-status-text">Loading documentation...</p>}>
        <MarkdownDocsBlock block={block.raw} />
      </Suspense>
    );
  },
};

const MAX_DEFER_FALLBACK_DELAY_MS = 15000;
const MAX_SECTION_BLOCK_COUNT = 2000;

function getBlockField(block, field) {
  try {
    return block?.[field];
  } catch {
    return undefined;
  }
}

function getBlockType(block) {
  return getBlockField(block, "type");
}

function getSectionField(section, field) {
  try {
    return section?.[field];
  } catch {
    return undefined;
  }
}

function getDeferConfigField(config, field) {
  try {
    return config?.[field];
  } catch {
    return undefined;
  }
}

function isArraySafe(value) {
  try {
    return Array.isArray(value);
  } catch {
    return false;
  }
}

function normalizeSectionBlocks(value) {
  let isArray;
  isArray = isArraySafe(value);

  if (!isArray) {
    return [];
  }

  let length;
  try {
    const numericLength = Number(value.length);
    if (!Number.isFinite(numericLength) || numericLength <= 0) {
      return [];
    }
    length = Math.min(Math.floor(numericLength), MAX_SECTION_BLOCK_COUNT);
  } catch {
    return [];
  }

  const normalized = [];
  for (let index = 0; index < length; index += 1) {
    let block;
    try {
      block = value[index];
    } catch {
      continue;
    }

    if (block !== null && block !== undefined) {
      normalized.push(block);
    }
  }

  return normalized;
}

function getUnknownBlockLabel(block) {
  const normalizeLabel = (value) => {
    if (typeof value === "string") {
      const trimmed = value.trim();
      return trimmed || null;
    }
    if (typeof value === "number" && Number.isFinite(value)) {
      return String(value);
    }
    if (typeof value === "bigint") {
      return String(value);
    }
    if (typeof value === "symbol") {
      const description = typeof value.description === "string" ? value.description.trim() : "";
      return description ? `Symbol(${description})` : null;
    }
    if (typeof value === "boolean") {
      return String(value);
    }
    return null;
  };

  if (block === null || block === undefined) {
    return "Unknown block";
  }

  const blockType = typeof block;
  if (blockType !== "object" && blockType !== "function") {
    return normalizeLabel(block) || "Unknown block";
  }

  const normalizedTitle = normalizeLabel(getBlockField(block, "title"));
  const normalizedType = normalizeLabel(getBlockType(block));

  return normalizedTitle || normalizedType || "Unknown block";
}

function getBlockKeySegment(value, fallback) {
  if (value === null || value === undefined) {
    return fallback;
  }

  if (typeof value === "symbol") {
    const description = typeof value.description === "string" ? value.description.trim() : "";
    return description ? `symbol-${description}` : "symbol";
  }

  try {
    return String(value);
  } catch {
    return fallback;
  }
}

/**
 * @file index.jsx
 * @fileoverview Central render orchestrator for feature sections composed of
 * declarative content blocks.
 * @module components/SectionRenderer
 */

/**
 * Lazy-mount wrapper used to defer expensive block rendering (notably
 * Mermaid diagrams) until the host enters the viewport.
 *
 * @private
 * @component
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Content to mount when visible.
 * @param {string} [props.rootMargin="320px 0px"] - Intersection observer root margin.
 * @param {number|number[]} [props.threshold=0.01] - Intersection observer threshold.
 * @param {string} [props.placeholderMinHeight="220px"] - Skeleton minimum height.
 * @param {?number} [props.fallbackDelayMs=null] - Optional eager-mount timeout.
 * @param {string} [props.statusLabel="Loading diagram"] - Accessible loading label.
 * @param {string} [props.statusCaption="Loading diagram preview..."] - Visible placeholder text.
 * @param {"off"|"polite"|"assertive"} [props.statusLive="polite"] - ARIA live mode.
 * @returns {JSX.Element} Deferred content wrapper.
 */
function DeferredMount({
  children,
  rootMargin = "320px 0px",
  threshold = 0.01,
  placeholderMinHeight = "220px",
  fallbackDelayMs = null,
  statusLabel = "Loading diagram",
  statusCaption = "Loading diagram preview...",
  statusLive = "polite",
}) {
  const hostRef = useRef(null);
  const statusTextId = useId();
  const isLiveRegionEnabled = statusLive !== "off";
  const statusRole = statusLive === "off" ? undefined : "status";
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return undefined;

    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
      setShouldMount(true);
      return undefined;
    }

    if (fallbackDelayMs === 0) {
      setShouldMount(true);
      return undefined;
    }

    const host = hostRef.current;
    if (!host) return undefined;

    let observer;
    let disconnectObserver = () => {};
    try {
      observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
            return;
          }
          setShouldMount(true);
          disconnectObserver();
        },
        {
          root: null,
          rootMargin,
          threshold,
        }
      );
      disconnectObserver = () => observer.disconnect();
    } catch {
      // If observer construction fails for any reason, render eagerly.
      setShouldMount(true);
      return undefined;
    }

    try {
      observer.observe(host);
    } catch {
      setShouldMount(true);
      disconnectObserver();
      return undefined;
    }

    const fallbackTimer =
      typeof fallbackDelayMs === "number" &&
      Number.isFinite(fallbackDelayMs) &&
      fallbackDelayMs >= 0
        ? window.setTimeout(() => {
            setShouldMount(true);
            observer.disconnect();
          }, fallbackDelayMs)
        : null;

    return () => {
      observer.disconnect();
      if (fallbackTimer !== null) {
        window.clearTimeout(fallbackTimer);
      }
    };
  }, [fallbackDelayMs, rootMargin, shouldMount, threshold]);

  return (
    <div ref={hostRef}>
      {shouldMount ? (
        children
      ) : (
        <Layout.Surface
          className="block scroll-anchor mermaid-container mermaid-deferred-placeholder"
          role={statusRole}
          aria-busy="true"
          aria-atomic={isLiveRegionEnabled ? "true" : undefined}
          aria-describedby={isLiveRegionEnabled ? statusTextId : undefined}
          aria-live={statusLive}
          aria-label={isLiveRegionEnabled ? statusLabel : undefined}
          style={{ minHeight: placeholderMinHeight }}
        >
          <Skeleton
            className="mermaid-deferred-header-skeleton"
            shape="text"
            width="48%"
            height="1.2rem"
          />
          <p className="mermaid-deferred-status-text" id={statusTextId}>
            {statusCaption}
          </p>
          <div className="mermaid-deferred-canvas-skeleton" aria-hidden="true">
            <Skeleton lines={4} shape="text" />
          </div>
        </Layout.Surface>
      )}
    </div>
  );
}

/**
 * Central render orchestrator for a feature section composed of declarative
 * content blocks.
 *
 * @public
 * @component
 * @param {Object} props - Component props.
 * @param {FeatureSection} [props.section={}] - Section metadata and block list.
 * @param {boolean|Object} [props.deferDiagrams=false] - Diagram defer behavior toggle/config.
 * @returns {JSX.Element} Rendered feature section.
 */
const SectionRenderer = ({ section = {}, deferDiagrams = false }) => {
  const sectionRegistry = useSectionRegistry() ?? {};
  const registerSection =
    typeof sectionRegistry.registerSection === "function"
      ? sectionRegistry.registerSection
      : () => {};
  const unregisterSection =
    typeof sectionRegistry.unregisterSection === "function"
      ? sectionRegistry.unregisterSection
      : () => {};
  const sectionId = getSectionField(section, "id");
  const sectionTitle = getSectionField(section, "title");
  const sectionSubtitle = getSectionField(section, "subtitle");
  const sectionTag = getSectionField(section, "sourceTag");
  const sectionIcon = getSectionField(section, "icon");
  const sectionBlocks = getSectionField(section, "blocks");
  const diagramDeferConfig =
    deferDiagrams && typeof deferDiagrams === "object" ? deferDiagrams : null;
  const diagramDeferEnabledRaw = getDeferConfigField(diagramDeferConfig, "enabled");
  const diagramDeferEnabled =
    deferDiagrams === true || (Boolean(diagramDeferConfig) && diagramDeferEnabledRaw !== false);
  const diagramDeferRootMarginRaw = getDeferConfigField(diagramDeferConfig, "rootMargin");
  const diagramDeferRootMargin =
    typeof diagramDeferRootMarginRaw === "string" && diagramDeferRootMarginRaw.trim()
      ? diagramDeferRootMarginRaw.trim()
      : "320px 0px";
  const diagramDeferThresholdRaw = getDeferConfigField(diagramDeferConfig, "threshold");
  const isValidThresholdEntry =
    typeof diagramDeferThresholdRaw === "number" &&
    Number.isFinite(diagramDeferThresholdRaw) &&
    diagramDeferThresholdRaw >= 0 &&
    diagramDeferThresholdRaw <= 1;
  let normalizedThresholdArray = null;
  if (isArraySafe(diagramDeferThresholdRaw)) {
    try {
      const hasValues = diagramDeferThresholdRaw.length > 0;
      const allValuesAreValid = diagramDeferThresholdRaw.every(
        (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1
      );
      if (hasValues && allValuesAreValid) {
        normalizedThresholdArray = [...new Set(diagramDeferThresholdRaw)].sort((a, b) => a - b);
      }
    } catch {
      normalizedThresholdArray = null;
    }
  }
  const diagramDeferThreshold = isValidThresholdEntry
    ? diagramDeferThresholdRaw
    : (normalizedThresholdArray ?? 0.01);
  const diagramDeferPlaceholderMinHeightRaw = getDeferConfigField(
    diagramDeferConfig,
    "placeholderMinHeight"
  );
  const diagramDeferPlaceholderMinHeight =
    typeof diagramDeferPlaceholderMinHeightRaw === "number" &&
    Number.isFinite(diagramDeferPlaceholderMinHeightRaw) &&
    diagramDeferPlaceholderMinHeightRaw > 0
      ? `${diagramDeferPlaceholderMinHeightRaw}px`
      : typeof diagramDeferPlaceholderMinHeightRaw === "string" &&
          diagramDeferPlaceholderMinHeightRaw.trim()
        ? diagramDeferPlaceholderMinHeightRaw.trim()
        : "220px";
  const diagramDeferStatusLabelRaw = getDeferConfigField(diagramDeferConfig, "loadingLabel");
  const diagramDeferStatusLabel =
    typeof diagramDeferStatusLabelRaw === "string" && diagramDeferStatusLabelRaw.trim()
      ? diagramDeferStatusLabelRaw.trim()
      : "Loading diagram";
  const diagramDeferStatusCaptionRaw = getDeferConfigField(diagramDeferConfig, "loadingCaption");
  const diagramDeferStatusCaption =
    typeof diagramDeferStatusCaptionRaw === "string" && diagramDeferStatusCaptionRaw.trim()
      ? diagramDeferStatusCaptionRaw.trim()
      : "Loading diagram preview...";
  const diagramDeferStatusLiveRaw = getDeferConfigField(diagramDeferConfig, "loadingLive");
  const diagramDeferStatusLiveNormalized =
    typeof diagramDeferStatusLiveRaw === "string"
      ? diagramDeferStatusLiveRaw.trim().toLowerCase()
      : null;
  const diagramDeferStatusLive =
    diagramDeferStatusLiveNormalized === "assertive" ||
    diagramDeferStatusLiveNormalized === "polite" ||
    diagramDeferStatusLiveNormalized === "off"
      ? diagramDeferStatusLiveNormalized
      : "polite";
  const diagramDeferStartAtRaw = getDeferConfigField(diagramDeferConfig, "startAt");
  const diagramDeferStartAt =
    typeof diagramDeferStartAtRaw === "number" &&
    Number.isInteger(diagramDeferStartAtRaw) &&
    diagramDeferStartAtRaw >= 0
      ? diagramDeferStartAtRaw
      : 0;
  const diagramDeferFallbackDelayMsRaw = getDeferConfigField(diagramDeferConfig, "fallbackDelayMs");
  const diagramDeferFallbackDelayMs =
    typeof diagramDeferFallbackDelayMsRaw === "number" &&
    Number.isFinite(diagramDeferFallbackDelayMsRaw) &&
    diagramDeferFallbackDelayMsRaw >= 0
      ? Math.min(diagramDeferFallbackDelayMsRaw, MAX_DEFER_FALLBACK_DELAY_MS)
      : null;
  const diagramDeferMaxRaw = getDeferConfigField(diagramDeferConfig, "maxDeferred");
  const diagramDeferMax =
    typeof diagramDeferMaxRaw === "number" &&
    Number.isInteger(diagramDeferMaxRaw) &&
    diagramDeferMaxRaw >= 0
      ? diagramDeferMaxRaw
      : null;
  const diagramDeferFilterRaw = getDeferConfigField(diagramDeferConfig, "filter");
  const diagramDeferFilter =
    typeof diagramDeferFilterRaw === "function" ? diagramDeferFilterRaw : null;

  const shouldDeferDiagramBlock = (block, index, diagramIndex, totalDiagramCount) => {
    const deferSlotIndex = diagramIndex - diagramDeferStartAt;
    const deferConfig = {
      enabled: diagramDeferEnabled,
      rootMargin: diagramDeferRootMargin,
      threshold: diagramDeferThreshold,
      placeholderMinHeight: diagramDeferPlaceholderMinHeight,
      loadingLabel: diagramDeferStatusLabel,
      loadingCaption: diagramDeferStatusCaption,
      loadingLive: diagramDeferStatusLive,
      fallbackDelayMs: diagramDeferFallbackDelayMs,
      startAt: diagramDeferStartAt,
      maxDeferred: diagramDeferMax,
    };

    if (!diagramDeferEnabled) return false;
    if (diagramIndex < diagramDeferStartAt) return false;
    if (diagramDeferMax !== null && deferSlotIndex >= diagramDeferMax) {
      return false;
    }
    if (!diagramDeferFilter) return true;

    try {
      return (
        diagramDeferFilter(block, {
          block,
          section,
          index,
          diagramIndex,
          totalDiagramCount,
          deferSlotIndex,
          deferConfig,
        }) !== false
      );
    } catch {
      // If a custom filter fails, keep default behavior and defer the block.
      return true;
    }
  };

  // Register this section for sticky navigation and scroll-spy behavior.
  const blocks = normalizeSectionBlocks(sectionBlocks);
  const totalDiagramCount = blocks.reduce(
    (count, block) => (getBlockType(block) === BlockType.DIAGRAM ? count + 1 : count),
    0
  );

  useEffect(() => {
    if (!sectionId) return undefined;

    try {
      registerSection(sectionId, {
        id: sectionId,
        title: sectionTitle,
      });
    } catch {
      return undefined;
    }

    return () => {
      try {
        unregisterSection(sectionId);
      } catch {
        // Prevent teardown failures from breaking unmount flow.
      }
    };
  }, [sectionId, sectionTitle, registerSection, unregisterSection]);

  let diagramIndex = 0;
  const normalizedBlocks = blocks.map((block, index) => {
    const type = getBlockType(block);
    const currentDiagramIndex = type === BlockType.DIAGRAM ? diagramIndex++ : -1;
    const id = `${getBlockKeySegment(type, "unknown")}-${index}-${getBlockKeySegment(getBlockField(block, "id"), "missing-id")}`;
    const fallback = { id, type: "unsupported", label: getUnknownBlockLabel(block) };
    let props;

    try {
      switch (type) {
        case BlockType.RICH_TEXT:
          props = createRichTextBlock(block);
          break;
        case BlockType.IMAGE_GALLERY:
          props = createImageGalleryBlock(block);
          break;
        case BlockType.IMAGE_TEXT_SPLIT:
          props = createImageTextSplitBlock(block);
          break;
        case BlockType.VIDEO:
          props = createVideoBlock(block);
          break;
        case BlockType.LINKS:
          props = createLinkListBlock(block);
          break;
        case BlockType.BULLETED_LIST:
          props = { ...createBulletListBlock(block), className: "scroll-anchor" };
          break;
        case BlockType.CARD_GRID:
          props = createCardGridBlock(block);
          break;
        case BlockType.DIAGRAM:
          return {
            type,
            id,
            props: createDiagramBlock(block),
            defer: shouldDeferDiagramBlock(block, index, currentDiagramIndex, totalDiagramCount)
              ? {
                  rootMargin: diagramDeferRootMargin,
                  threshold: diagramDeferThreshold,
                  placeholderMinHeight: diagramDeferPlaceholderMinHeight,
                  fallbackDelayMs: diagramDeferFallbackDelayMs,
                  statusLabel: diagramDeferStatusLabel,
                  statusCaption: diagramDeferStatusCaption,
                  statusLive: diagramDeferStatusLive,
                }
              : undefined,
          };
        case BlockType.FORM: {
          const normalized = createFormBlock(block);
          props = {
            className: normalized.className,
            schema:
              normalized.schema && typeof normalized.schema === "object"
                ? normalized.schema
                : normalized,
            model: normalized.model,
            fluid: normalized.fluid,
            layout: normalized.layout,
            disabled: normalized.disabled,
            readOnly: normalized.readOnly,
            onChange: normalized.onChange,
            onSubmit: normalized.onSubmit,
          };
          break;
        }
        case BlockType.HERO:
          props = createHeroBlock(block);
          break;
        case BlockType.MARKDOWN_DOCS:
          return { type, id, raw: block };
        default:
          return fallback;
      }
      return { type, id, props };
    } catch {
      return fallback;
    }
  });

  return (
    <InfoSection
      id={sectionId}
      title={sectionTitle}
      subtitle={sectionSubtitle}
      sectionTag={sectionTag}
      icon={sectionIcon}
      className="section-renderer"
      data-section-renderer
    >
      <ContentRenderer
        blocks={normalizedBlocks}
        registry={BLOCK_RENDERERS}
        renderUnsupported={(block) => <p role="alert">{block.label} data is corrupted.</p>}
      />
    </InfoSection>
  );
};

export default SectionRenderer;
