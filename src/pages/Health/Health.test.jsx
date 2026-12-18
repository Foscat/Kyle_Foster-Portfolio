/**
 * @file src\pages\Health\Health.test.jsx
 * @description src\pages\Health\Health.test module.
 * @module src\pages\Health\Health.test
 */

import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { version as reactVersion } from "react";

import Health from "./index";
import renderWithProviders from "tests/renderWithProviders";

describe("Health page", () => {
  it("surfaces runtime health details", () => {
    renderWithProviders(<Health />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "System Health" })).toBeInTheDocument();
    expect(screen.getByText(`React: ${reactVersion}`, { exact: true })).toBeInTheDocument();
    expect(screen.getByText(/build tool: vite/i)).toBeInTheDocument();
    expect(screen.getByText(/ste interface libraries: loaded/i)).toBeInTheDocument();
  });
});
