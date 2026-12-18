/**
 * @file src/components/renderers/blocks/FormBlock/FormBlock.test.jsx
 * @description Verifies FormBlock schema rendering and submit behavior.
 * @module components/renderers/blocks/FormBlock/FormBlock.test
 */
import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";

import FIELD_TYPES from "types/field.types.js";
import FormBlock from "./index.jsx";
import renderWithProviders from "tests/renderWithProviders";

describe("FormBlock", () => {
  it("forwards required schema fields to rendered controls", () => {
    renderWithProviders(
      <FormBlock
        schema={{
          title: "Contact",
          fields: [
            {
              name: "fullName",
              type: FIELD_TYPES.TEXT,
              label: "Full Name",
              required: true,
            },
            {
              name: "message",
              type: FIELD_TYPES.TEXTAREA,
              label: "Project details",
              required: true,
            },
          ],
        }}
      />
    );

    expect(screen.getByRole("textbox", { name: /full name/i })).toBeRequired();
    expect(screen.getByRole("textbox", { name: /project details/i })).toBeRequired();
    expect(screen.getByRole("form", { name: "Contact" })).toHaveClass("usk-form");
  });
});
