/**
 * @file index.jsx
 * @description Accessible video content block for self-hosted product demonstrations.
 * @module components/renderers/blocks/VideoBlock
 */

import { Video } from "@sanderson-technology-enterprises/ste-usk-react";
import { Link } from "react-router";
import Surface from "components/ui/Surface";
import "./styles.css";

/**
 * Renders a self-hosted product demonstration with browser-native controls.
 *
 * @param {object} props - Declarative video block fields.
 * @param {object} [props.block] - Optional nested block payload.
 * @param {string} [props.id] - DOM anchor for section navigation.
 * @param {string} [props.title] - Collapsible panel title.
 * @param {string} [props.src] - Bundled or public media source.
 * @param {string} [props.mimeType="video/mp4"] - Source MIME type.
 * @param {string} [props.caption] - Visible context below the media.
 * @param {string} [props.captionSrc] - Optional English WebVTT caption asset.
 * @param {string} [props.poster] - Stable thumbnail image from the video.
 * @param {string} [props.watchPage] - Dedicated watch page for a supporting embed.
 * @param {boolean} [props.collapsible=true] - Whether the player region can be collapsed.
 * @param {string[]} [props.transcript] - Descriptive presentation outline.
 * @param {string} [props.ariaLabel] - Accessible name for the video element.
 * @returns {JSX.Element|null} The video block when a source is available.
 */
const VideoBlock = (props = {}) => {
  const block = props.block ?? props;
  const {
    id,
    title,
    src,
    mimeType = "video/mp4",
    caption,
    captionSrc,
    poster,
    watchPage,
    collapsible = true,
    transcript,
    ariaLabel = title || "Product demonstration video",
  } = block;

  if (typeof src !== "string" || !src.trim()) return null;

  return (
    <Surface
      id={id}
      collapsible={collapsible}
      defaultExpanded
      header={title ? <span className="block-header">{title}</span> : undefined}
      role="region"
      aria-label={title || ariaLabel}
      className="video-block blue-tile block scroll-anchor"
    >
      <figure className="video-block__figure">
        <Video
          className="video-block__media"
          controls
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={ariaLabel}
        >
          <source data-testid="video-source" src={src} type={mimeType} />
          {captionSrc ? (
            <track kind="captions" src={captionSrc} srcLang="en" label="English" default />
          ) : null}
          Your browser does not support embedded MP4 video.
        </Video>
        {caption ? <figcaption className="video-block__caption">{caption}</figcaption> : null}
      </figure>
      {watchPage ? (
        <p>
          <Link to={watchPage}>Watch {title || ariaLabel} on its own page</Link>
        </p>
      ) : null}
      {transcript?.length ? (
        <details className="video-block__transcript">
          <summary>Presentation outline</summary>
          <ul>
            {transcript.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </details>
      ) : null}
    </Surface>
  );
};

export default VideoBlock;
