/**
 * @file src\components\features\ThemeToggle\ThemeToggle.test.jsx
 * @description src\components\features\ThemeToggle\ThemeToggle.test module.
 * @module src\components\features\ThemeToggle\ThemeToggle.test
 */

import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ThemeToggle from "../ThemeToggle";
import { renderWithProviders } from "tests/renderWithProviders";
import { Theme } from "types/ui.types";

/**
 * @file ThemeToggle.test.jsx
 * @description Unit tests for the ThemeToggle component.
 *
 * Testing focus:
 * - Rendering of both light and dark theme toggle buttons
 * - Theme state transitions when toggles are activated
 * - Presence of accessible button labels
 *
 * Testing philosophy:
 * - Verifies observable behavior only
 * - Avoids asserting internal DOM structure or library implementation details
 * - Treats theme state as a global side effect via `data-mode`
 *
 * @module tests/components/ThemeToggle
 */

/* ------------------------------------------------------------------
 * Test Suite
 * ------------------------------------------------------------------ */

describe("ThemeToggle", () => {
  /**
   * @description Verifies that both theme toggle buttons are rendered and accessible by role and label. /
   */
  test("renders light and dark theme toggle buttons", async () => {
    renderWithProviders(<ThemeToggle />);

    expect(await screen.findByRole("button", { name: /light theme/i })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: /dark theme/i })).toBeInTheDocument();
  });

  /**
   * @description Verifies that clicking the dark theme toggle updates the global document theme state. /
   */
  test("switches to dark theme when dark button is clicked", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeToggle />);

    await user.click(await screen.findByRole("button", { name: /light theme/i }));
    await user.click(await screen.findByRole("button", { name: /dark theme/i }));

    await waitFor(() => {
      expect(document.documentElement.dataset.mode).toBe(Theme.DARK);
    });
  });

  /**
   * @description Verifies that clicking the light theme toggle updates the global document theme state. /
   */
  test("switches to light theme when light button is clicked", async () => {
    const user = userEvent.setup();

    renderWithProviders(<ThemeToggle />, {
      initialEntries: ["/"],
    });

    await user.click(await screen.findByRole("button", { name: /light theme/i }));

    await waitFor(() => {
      expect(document.documentElement.dataset.mode).toBe(Theme.LIGHT);
    });
  });
});
