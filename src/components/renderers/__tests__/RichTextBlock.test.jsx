/**
 * @file src\components\renderers\blocks\RichTextBlock\RichTextBlock.test.jsx
 * @description src\components\renderers\blocks\RichTextBlock\RichTextBlock.test module.
 * @module src\components\renderers\blocks\RichTextBlock\RichTextBlock.test
 */

import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { renderWithProviders } from "tests/renderWithProviders";
import RichTextBlock from "../blocks/RichTextBlock";

/**
 * @file RichTextBlock.test.jsx
 * @description Unit tests for the RichTextBlock component.
 *
 * Testing focus:
 * - Defensive rendering behavior when content is missing or invalid
 * - Correct rendering of markdown content into semantic HTML
 *
 * Design intent:
 * RichTextBlock is expected to be tolerant of missing data while still
 * correctly rendering valid markdown input.
 *
 * @module tests/components/blocks/RichTextBlock
 */

/* ------------------------------------------------------------------
 * Test Suite
 * ------------------------------------------------------------------ */

describe("RichTextBlock", () => {
  /**
   * @description Verifies that the component renders nothing when no content is provided. This confirms that the component is handling null or undefined content gracefully without throwing errors or rendering empty elements. /
   */
  it("renders nothing when no content is provided", () => {
    renderWithProviders(<RichTextBlock content={null} />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });

  /**
   * @description Verifies the component renders a named region with readable paragraph content when valid markdown input is provided. This confirms that the markdown parsing and rendering logic is functioning as intended. /
   */
  it("renders a named region with readable paragraph content", async () => {
    renderWithProviders(
      <RichTextBlock
        id="intro"
        title="Overview"
        content={[{ type: "p", children: [{ type: "text", text: "Hello world" }] }]}
      />
    );

    expect(screen.getAllByRole("region", { name: /overview/i }).length).toBeGreaterThan(0);
    expect(await screen.findByText(/hello world/i)).toBeInTheDocument();
  });

  /**
   * @description Verifies that a preformatted example is accessible through sequential keyboard navigation.
   */
  it("allows keyboard users to focus preformatted examples for scrolling", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <RichTextBlock content={[{ type: "pre", language: "txt", text: "Save → Review project" }]} />
    );

    const example = await screen.findByText(
      (_text, element) => element?.textContent === "Save → Review project",
      { selector: "pre" }
    );
    expect(example).toHaveClass("code-block");
    expect(example).toHaveAttribute("tabindex", "0");
    await user.tab();
    expect(example).toHaveFocus();
  });
});
