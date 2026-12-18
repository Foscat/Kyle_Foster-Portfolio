/**
 * @file src\components\renderers\blocks\LinksBlock\LinksBlock.test.jsx
 * @description src\components\renderers\blocks\LinksBlock\LinksBlock.test module.
 * @module src\components\renderers\blocks\LinksBlock\LinksBlock.test
 */

import { beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";

import { renderWithProviders } from "tests/renderWithProviders";
import LinksBlock from "../blocks/LinksBlock";

vi.mock("components/ui", async () => {
  const actual = await vi.importActual("components/ui");
  return {
    ...actual,
    Btn: ({ href, text, target, rel }) => (
      <a href={href} target={target} rel={rel}>
        {text}
      </a>
    ),
  };
});

vi.mock("components/features/ResumePreview/ResumePreviewTrigger", () => ({
  default: ({ buttonText, buttonClassName, resume, subtitle }) => (
    <button
      type="button"
      data-testid="resume-preview-trigger"
      data-resume-name={resume.name}
      data-resume-title={resume.title}
      data-preview-subtitle={subtitle}
      className={buttonClassName}
    >
      {buttonText}
    </button>
  ),
}));

/**
 * @file LinksBlock.test.jsx
 * @description Unit tests for the LinksBlock component.
 *
 * Testing focus:
 * - Defensive rendering behavior when link data is missing
 * - Correct rendering of anchor elements with expected attributes
 *
 * Design intent:
 * LinksBlock is intentionally minimal and data-driven.
 * These tests ensure it:
 * - Fails silently when provided with invalid input
 * - Renders accessible anchor elements when valid data is supplied
 *
 * @module tests/components/blocks/LinksBlock
 */

/* ------------------------------------------------------------------
 * Test Suite
 * ------------------------------------------------------------------ */

describe("LinksBlock", () => {
  beforeEach(() => {
    window.localStorage.removeItem("portfolio-theme");
    window.localStorage.removeItem("portfolio-palette");
  });

  it("renders nothing if links are missing", () => {
    renderWithProviders(
      <div data-testid="root">
        <LinksBlock items={null} />
      </div>
    );

    expect(screen.getByTestId("root")).toBeEmptyDOMElement();
  });

  it("renders a list of links", () => {
    renderWithProviders(
      <LinksBlock
        items={[
          { title: "GitHub", url: "https://github.com" },
          { title: "Website", url: "https://example.com" },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com"
    );
    expect(screen.getByRole("link", { name: "Website" })).toHaveAttribute(
      "href",
      "https://example.com"
    );
  });

  it("opens external links safely unless the content opts into the current tab", () => {
    renderWithProviders(
      <LinksBlock
        items={[
          { title: "External", url: "https://example.com" },
          { title: "Same Tab", url: "https://example.org", target: "_self" },
          { title: "Internal", url: "/contact", local: true },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "External" })).toHaveAttribute("target", "_blank");
    expect(screen.getByRole("link", { name: "External" })).toHaveAttribute(
      "rel",
      "noopener noreferrer"
    );
    expect(screen.getByRole("link", { name: "Same Tab" })).toHaveAttribute("target", "_self");
    expect(screen.getByRole("link", { name: "Same Tab" })).not.toHaveAttribute("rel");
    expect(screen.getByRole("link", { name: "Internal" })).not.toHaveAttribute("target");
    expect(screen.getByRole("link", { name: "Internal" })).not.toHaveAttribute("rel");
  });

  it("skips malformed link items without a URL", () => {
    renderWithProviders(
      <LinksBlock
        items={[
          { title: "Missing URL", url: "" },
          { title: "Website", url: "https://example.com" },
        ]}
      />
    );

    expect(screen.queryByRole("link", { name: "Missing URL" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Website" })).toHaveAttribute(
      "href",
      "https://example.com"
    );
  });

  it("uses the dark theme-specific URL when dark theme is active", () => {
    window.localStorage.setItem("portfolio-theme", "dark");

    renderWithProviders(
      <LinksBlock
        items={[
          {
            title: "Download Reference",
            url: "/reference-default.pdf",
            urlLight: "/reference-light.pdf",
            urlDark: "/reference-dark.pdf",
            download: true,
          },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "Download Reference" })).toHaveAttribute(
      "href",
      "/reference-dark.pdf"
    );
  });

  it("uses the light theme-specific URL when light theme is active", () => {
    window.localStorage.setItem("portfolio-theme", "light");

    renderWithProviders(
      <LinksBlock
        items={[
          {
            title: "Download Reference",
            url: "/reference-default.pdf",
            urlLight: "/reference-light.pdf",
            urlDark: "/reference-dark.pdf",
            download: true,
          },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "Download Reference" })).toHaveAttribute(
      "href",
      "/reference-light.pdf"
    );
  });

  it("passes the current resume and original PDF description to the preview in light mode", () => {
    window.localStorage.setItem("portfolio-theme", "light");
    window.localStorage.setItem("portfolio-palette", "ocean-steel");

    renderWithProviders(
      <LinksBlock
        items={[
          {
            title: "View Resume",
            resumePreview: true,
          },
        ]}
      />
    );

    const trigger = screen.getByTestId("resume-preview-trigger");
    expect(trigger).toHaveTextContent("View Resume");
    expect(trigger).toHaveAttribute("data-resume-name", "Kyle Foster");
    expect(trigger).toHaveAttribute(
      "data-resume-title",
      "Senior Software Engineer | Platform Architect"
    );
    expect(trigger).toHaveAttribute(
      "data-preview-subtitle",
      "HTML resume and original downloadable PDF."
    );
    expect(trigger).toHaveClass("links-block-item");
  });

  it("passes the same resume and original PDF description to the preview in dark mode", () => {
    window.localStorage.setItem("portfolio-theme", "dark");

    renderWithProviders(
      <LinksBlock
        items={[
          {
            title: "View Resume",
            resumePreview: true,
          },
        ]}
      />
    );

    const trigger = screen.getByTestId("resume-preview-trigger");
    expect(trigger).toHaveAttribute("data-resume-name", "Kyle Foster");
    expect(trigger).toHaveAttribute(
      "data-resume-title",
      "Senior Software Engineer | Platform Architect"
    );
    expect(trigger).toHaveAttribute(
      "data-preview-subtitle",
      "HTML resume and original downloadable PDF."
    );
  });
});
