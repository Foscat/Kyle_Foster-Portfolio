/**
 * @file VideoWatch.test.jsx
 * @description Watch-page playback and discovery contracts for both product demonstrations.
 * @module pages/VideoWatch/test
 */

import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import renderWithProviders from "tests/renderWithProviders";
import VideoWatch from ".";

describe("Product watch pages", () => {
  it.each([
    [
      "/videos/digital-creator-system",
      "Digital Creator System demonstration",
      "digital-creator-system",
    ],
    ["/videos/salvage-yard-system", "Salvage Yard System demonstration", "salvage-yard-system"],
  ])("shows one immediately available player at %s", (path, name, slug) => {
    renderWithProviders(<VideoWatch />, { initialEntries: [path] });
    expect(screen.getByRole("heading", { level: 1, name })).toBeInTheDocument();
    const player = screen.getByLabelText(name, { selector: "video" });
    expect(player).toHaveAttribute("poster", `/media/${slug}-poster.jpg`);
    expect(player).toHaveAttribute("controls");
    expect(player).not.toHaveAttribute("autoplay");
    expect(screen.getByTestId("video-source")).toHaveAttribute("src", `/media/${slug}-demo.mp4`);
    expect(screen.getByRole("link", { name: "STE case study" })).toHaveAttribute(
      "href",
      "/sanderson-technology-enterprises"
    );
    expect(screen.queryByRole("button", { name: /demonstration/i })).not.toBeInTheDocument();
  });
});
