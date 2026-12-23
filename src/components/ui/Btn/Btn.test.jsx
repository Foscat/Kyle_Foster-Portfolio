/**
 * @file src\components\ui\Btn\Btn.test.jsx
 * @description src\components\ui\Btn\Btn.test module.
 * @module src\components\ui\Btn\Btn.test
 */

import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";

import Btn from "./index";
import renderWithProviders from "tests/renderWithProviders";

/**
 * @file Btn.test.jsx
 * @description Unit tests for the Btn component.
 * Testing focus:
 * - Click handling behavior (invocation, disabled state)
 * - Accessibility features (icon-only naming, button type)
 * - Async behavior (busy state during pending operations)
 *
 * Design intent:
 * Btn is designed to be a versatile button component that can handle various use cases, including icon-only buttons and async operations. The tests ensure that it behaves correctly in these scenarios while maintaining accessibility standards.
 *
 * @module tests/components/ui/Btn
 *
 * The FrostedIcon component is also mocked to provide a simple representation for testing purposes.
 */

describe("Btn", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.removeItem("portfolio-ui-style");
  });

  it("invokes the click handler when activated", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    renderWithProviders(<Btn text="Send" onClick={onClick} />);

    const button = screen.getByRole("button", { name: /send/i });

    await user.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveClass("interactive-surface");
    expect(button).toHaveAttribute("data-surface-variant", "primary");
    expect(button).toHaveAttribute("data-surface-level", "2");
  });

  it("renders nested content supplied as children", () => {
    renderWithProviders(
      <Btn>
        <span>Open image viewer</span>
      </Btn>
    );

    expect(screen.getByRole("button", { name: "Open image viewer" })).toBeInTheDocument();
  });

  it("forwards native focus and descriptive attributes", () => {
    renderWithProviders(
      <Btn
        text="Select document"
        tabIndex={-1}
        title="Select the generated document"
        aria-controls="generated-document"
        aria-pressed="true"
      />
    );

    const button = screen.getByRole("button", { name: "Select document" });
    expect(button).toHaveAttribute("tabindex", "-1");
    expect(button).toHaveAttribute("title", "Select the generated document");
    expect(button).toHaveAttribute("aria-controls", "generated-document");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("exposes active state on the readable raised surface default", () => {
    renderWithProviders(<Btn text="Current section" variant="subtle" active />);

    const button = screen.getByRole("button", { name: "Current section" });
    expect(button).toHaveClass("interactive-surface", "is-active", "subtle");
    expect(button).toHaveAttribute("data-surface-variant", "subtle");
    expect(button).toHaveAttribute("data-surface-level", "2");
  });

  it("uses the shared subtle foreground contract for transparent buttons", () => {
    renderWithProviders(<Btn text="Close" variant="accent" noBG />);

    const button = screen.getByRole("button", { name: /close/i });
    expect(button).toHaveClass("interactive-surface", "btn-noBG");
    expect(button).toHaveAttribute("data-surface-variant", "subtle");
    expect(button).toHaveAttribute("data-surface-level", "2");
  });

  it("maps visual variants and explicit surface levels to bridge attributes", () => {
    renderWithProviders(<Btn text="Details" variant="accent" surfaceLevel="3" />);

    const button = screen.getByRole("button", { name: /details/i });

    expect(button).toHaveClass("interactive-surface", "accent");
    expect(button).toHaveAttribute("data-surface-variant", "accent");
    expect(button).toHaveAttribute("data-surface-level", "3");
  });

  it("does not invoke the click handler when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    renderWithProviders(<Btn text="Send" onClick={onClick} disabled />);

    await user.click(screen.getByRole("button", { name: /send/i }));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("exposes an accessible name for icon-only usage", () => {
    renderWithProviders(<Btn icon="download" ariaLabel="Download resume" />);
    expect(screen.getByRole("button", { name: /download resume/i })).toBeInTheDocument();
  });

  it("uses the semantic foreground on quiet controls and inherits the configured surface depth", () => {
    window.localStorage.setItem("portfolio-surface-level", "3");
    renderWithProviders(<Btn icon="download" variant="subtle" ariaLabel="Download resume" />);
    const button = screen.getByRole("button", { name: "Download resume" });
    expect(button).toHaveClass("usk-button", "usk-icon-button");
    expect(button).toHaveAttribute("data-surface-level", "3");
    // eslint-disable-next-line testing-library/no-node-access -- The shared primitive itself has no accessible name.
    const icon = button.querySelector("usk-icon[name='download']");
    expect(icon).toHaveAttribute("variant", "monochrome");
    expect(icon).toHaveAttribute("size", "1.5rem");
    window.localStorage.removeItem("portfolio-surface-level");
  });

  it("allows an explicitly selected themed icon to retain its family artwork", () => {
    renderWithProviders(
      <Btn icon="download" iconVariant="themed" variant="subtle" ariaLabel="Download resume" />
    );
    const button = screen.getByRole("button", { name: "Download resume" });
    // eslint-disable-next-line testing-library/no-node-access -- The icon is decorative inside its named button.
    expect(button.querySelector("usk-icon[name='download']")).toHaveAttribute(
      "data-variant",
      "themed"
    );
  });

  it("uses the semantic foreground for icons on filled surfaces", () => {
    renderWithProviders(<Btn icon="download" variant="secondary" ariaLabel="Download resume" />);
    const button = screen.getByRole("button", { name: "Download resume" });
    expect(
      // eslint-disable-next-line testing-library/no-node-access -- The SVG artwork is owned by the shared icon element.
      button.querySelector("usk-icon[name='download'][variant='monochrome']")
    ).toBeInTheDocument();
  });

  it("describes icon-only actions on hover and keyboard focus", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Btn icon="download" ariaLabel="Download resume" />);
    const button = screen.getByRole("button", { name: "Download resume" });
    await user.hover(button);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Download resume");
    await user.unhover(button);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await user.tab();
    expect(button).toHaveAccessibleDescription("Download resume");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("shows the shared tooltip on native action links without changing the destination", async () => {
    const user = userEvent.setup();
    renderWithProviders(
      <Btn icon="external-link" ariaLabel="Visit GitHub" href="https://github.com/Foscat" />
    );
    const link = screen.getByRole("link", { name: "Visit GitHub" });
    expect(link).toHaveAttribute("href", "https://github.com/Foscat");
    await user.hover(link);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Visit GitHub");
    await user.unhover(link);
    await user.tab();
    expect(link).toHaveAccessibleDescription("Visit GitHub");
  });

  it("honors native aria-label passthrough for icon-only usage", () => {
    renderWithProviders(<Btn icon="download" aria-label="Download portfolio PDF" />);
    expect(screen.getByRole("button", { name: /download portfolio pdf/i })).toBeInTheDocument();
  });

  it("preserves the native submit type for form usage", () => {
    renderWithProviders(<Btn text="Send message" type="submit" />);
    expect(screen.getByRole("button", { name: /send message/i })).toHaveAttribute("type", "submit");
  });

  it("surfaces busy state while an async click handler is pending", async () => {
    const user = userEvent.setup();
    let resolveRequest;
    const onClick = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        })
    );

    renderWithProviders(<Btn text="Save" onClick={onClick} />);

    const button = screen.getByRole("button", { name: /save/i });
    await user.click(button);

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-busy", "true");
    });

    resolveRequest();

    await waitFor(() => {
      expect(button).toHaveAttribute("aria-busy", "false");
    });
  });

  it("renders local href buttons as router links with interactive-surface on the outer clickable element", () => {
    renderWithProviders(<Btn text="Docs" href="/docs" hrefLocal />);

    const link = screen.getByRole("link", { name: /docs/i });

    expect(link).toHaveClass("interactive-surface");
    expect(within(link).queryByRole("button")).toBeNull();
  });

  it.each([
    ["technical-blueprint", "blueprint-button"],
    ["neo-noir", "noir-button"],
  ])("uses the %s button style for both links and native buttons", (preset, presetClass) => {
    window.localStorage.setItem("portfolio-ui-style", preset);
    renderWithProviders(
      <>
        <Btn text="Preview" />
        <Btn text="Docs" href="/docs" hrefLocal />
      </>
    );

    expect(screen.getByRole("button", { name: "Preview" })).toHaveClass(presetClass);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveClass(presetClass);
  });

  it("preserves a local link's explicit new-tab destination", () => {
    renderWithProviders(
      <Btn text="Docs" href="/docs" hrefLocal target="_blank" rel="noopener noreferrer" />
    );

    const link = screen.getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders external href buttons as anchors with interactive-surface on the outer clickable element", () => {
    renderWithProviders(<Btn text="GitHub" href="https://github.com/Foscat" />);

    const link = screen.getByRole("link", { name: /github/i });

    expect(link).toHaveAttribute("href", "https://github.com/Foscat");
    expect(link).toHaveClass("interactive-surface");
    expect(within(link).queryByRole("button")).toBeNull();
  });

  it("renders local download href buttons as anchors with download behavior", () => {
    renderWithProviders(<Btn text="Download Resume" href="/resume.pdf" download icon="download" />);

    const link = screen.getByRole("link", { name: /download resume/i });

    expect(link).toHaveAttribute("href", "/resume.pdf");
    expect(link).toHaveAttribute("download");
    expect(link).not.toHaveAttribute("target", "_blank");
    expect(link).not.toHaveAttribute("rel", "noopener noreferrer");
  });

  it("maps aria state aliases to DOM attributes", () => {
    renderWithProviders(<Btn text="Toggle section" ariaExpanded ariaCurrent="location" />);

    const button = screen.getByRole("button", { name: /toggle section/i });
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAttribute("aria-current", "location");
  });
});
