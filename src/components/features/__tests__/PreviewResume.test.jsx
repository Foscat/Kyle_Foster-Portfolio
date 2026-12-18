/**
 * @file ResumePreview.test.jsx
 * @description Unit tests for the ResumePreview component.
 *
 * Test coverage:
 * - Modal opens when the trigger button is clicked
 * - Modal renders the resume content when opened
 * - Modal closes when the close button is clicked
 *
 * Testing strategy:
 * - Mocks the shared Btn dependency to isolate ResumePreview behavior
 * - Uses user-facing queries to verify the presence of interactive elements and content
 * - Simulates user interactions (clicks) to test modal open/close behavior
 * - Asserts the presence or absence of the modal and its content based on user actions
 *
 * @module tests/components/ResumePreview
 */
import { screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ResumePreview from "../ResumePreview";
import renderWithProviders from "tests/renderWithProviders";

// Mock the Btn component to simplify testing and focus on ResumePreview's behavior.
vi.mock("components/ui", async () => {
  const actual = await vi.importActual("components/ui");
  return {
    ...actual,
    Btn: ({ text, ariaLabel, onClick, type = "button", disabled = false }) => (
      <button aria-label={ariaLabel || text} onClick={onClick} type={type} disabled={disabled}>
        {text}
      </button>
    ),
  };
});

// Test suite for the ResumePreview component, covering modal open/close behavior and content rendering.
describe("ResumePreview", () => {
  const mockResume = { name: "Test Resume", sections: [] };

  // Test that the trigger button is rendered and opens the modal when clicked.
  it("renders the trigger button", async () => {
    renderWithProviders(<ResumePreview buttonText="Preview Resume" resume={mockResume} />);
    await waitFor(() => {
      expect(screen.getByRole("button", { name: /preview resume/i })).toBeInTheDocument();
    });
  });

  // Test that clicking the trigger button opens the modal and exposes generated resume actions.
  it("opens the shared document preview with the master PDF action", async () => {
    renderWithProviders(<ResumePreview buttonText="Preview Resume" resume={mockResume} />);

    await waitFor(() => {
      const button = screen.getByRole("button", { name: /preview resume/i });
      fireEvent.click(button);
    });

    await waitFor(() => {
      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveClass("usk-document-preview");
      // The modal should contain the Close button from the PreviewResume component
      expect(screen.getByRole("button", { name: /close/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /download pdf/i })).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: /open pdf/i })).not.toBeInTheDocument();
    });
  });

  // Test that clicking the close button closes the modal.
  it("closes the modal when Close is clicked", async () => {
    renderWithProviders(<ResumePreview buttonText="Preview Resume" resume={mockResume} />);

    await waitFor(() => {
      const previewButton = screen.getByRole("button", { name: /preview resume/i });
      fireEvent.click(previewButton);
    });

    await waitFor(() => {
      const closeButton = screen.getByRole("button", { name: /close/i });
      fireEvent.click(closeButton);
    });

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });
});
