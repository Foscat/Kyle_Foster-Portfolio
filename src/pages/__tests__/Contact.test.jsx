/**
 * @file src\pages\__tests__\Contact.test.jsx
 * @description Regression tests for the current content-driven Contact page.
 * @module src\pages\__tests__\Contact.test
 */

import { describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Contact, { buildContactRequestPayload, resolveContactApiUrl } from "../Contact/index.jsx";
import renderWithProviders from "tests/renderWithProviders";
import { PageRoute } from "types/navigation.types";

vi.mock("components/navigation", () => ({
  UnifiedNavigation: ({ activePage }) => (
    <nav aria-label="Contact navigation" data-testid="contact-nav" data-active-page={activePage} />
  ),
  Footer: () => <footer data-testid="contact-footer">Footer Mock</footer>,
}));

vi.mock("components/renderers", () => ({
  SectionRenderer: ({ section }) => (
    <section
      aria-label={section?.title || "Contact section"}
      data-testid="contact-section"
      data-section-id={section?.id || ""}
    >
      <h2>{section?.title || "Contact section"}</h2>
      {section?.blocks?.map((block) =>
        typeof block.onSubmit === "function" ? (
          <button
            key={block.id}
            type="button"
            onClick={() =>
              block.onSubmit({
                fullName: "Kyle Foster",
                email: "kyle@example.com",
                message: "Testing the contact form",
              })
            }
          >
            Submit mocked contact form
          </button>
        ) : null
      )}
    </section>
  ),
}));

/**
 * The Contact page delegates content blocks to the section renderer, so this
 * suite verifies page composition and route wiring rather than field internals.
 *
 * @suite Contact page composition
 */
describe("Contact page", () => {
  it("normalizes configured contact API endpoints", () => {
    expect(resolveContactApiUrl()).toBe("/api/contact");
    expect(resolveContactApiUrl("https://email-microservice-grem.onrender.com")).toBe(
      "https://email-microservice-grem.onrender.com/api/contact"
    );
    expect(resolveContactApiUrl("https://email-microservice-grem.onrender.com/")).toBe(
      "https://email-microservice-grem.onrender.com/api/contact"
    );
    expect(resolveContactApiUrl("https://email-microservice-grem.onrender.com/api/contact")).toBe(
      "https://email-microservice-grem.onrender.com/api/contact"
    );
  });

  it("builds the Render email service payload from form values", () => {
    const payload = buildContactRequestPayload({
      fullName: "Kyle Foster",
      email: "kyle@example.com",
      contactMethods: ["email", "text"],
      message: "Testing the contact form",
    });

    expect(payload).toMatchObject({
      name: "Kyle Foster",
      email: "kyle@example.com",
    });
    expect(payload.message).toContain("Portfolio Contact Submission");
    expect(payload.message).toContain("Preferred contact method: email, text");
    expect(payload.message).toContain("Project details: Testing the contact form");
  });

  it("renders contact sections with route-aware navigation", () => {
    renderWithProviders(<Contact />, {
      initialEntries: [PageRoute.CONTACT],
    });

    expect(
      screen.getByRole("heading", { level: 1, name: "Contact Kyle Foster" })
    ).toBeInTheDocument();
    expect(screen.getByTestId("contact-nav")).toHaveAttribute(
      "data-active-page",
      PageRoute.CONTACT
    );
    expect(
      screen.getAllByTestId("contact-section").map((section) => section.dataset.sectionId)
    ).toEqual(["contact-info", "contact-form-section"]);
    expect(screen.getByRole("heading", { name: "Contact Information" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Get in Touch" })).toBeInTheDocument();
    expect(screen.getByTestId("contact-footer")).toBeInTheDocument();
  });

  it("submits the contact form through the normalized API endpoint", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: "Message sent successfully." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderWithProviders(<Contact />, {
      initialEntries: [PageRoute.CONTACT],
    });

    await user.click(screen.getByRole("button", { name: /submit mocked contact form/i }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/contact",
        expect.objectContaining({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: expect.any(String),
        })
      );
    });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      name: "Kyle Foster",
      email: "kyle@example.com",
    });
    expect(await screen.findByText("Message sent successfully.")).toBeInTheDocument();
  });

  it("submits a first-party meeting request through the contact endpoint", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ message: "Meeting request sent." }),
    });
    vi.stubGlobal("fetch", fetchMock);

    renderWithProviders(<Contact />, {
      initialEntries: [PageRoute.CONTACT],
    });

    await user.type(screen.getByRole("textbox", { name: "Your name" }), "Avery Visitor");
    await user.type(screen.getByRole("textbox", { name: "Your email" }), "avery@example.com");
    await user.type(screen.getByLabelText("Preferred date"), "2099-01-05");
    await user.selectOptions(screen.getByLabelText("Preferred time (Central Time)"), "13:00");
    await user.type(
      screen.getByRole("textbox", { name: "What would you like to discuss?" }),
      "A React architecture role."
    );
    await user.click(screen.getByRole("button", { name: "Request meeting" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    const requestPayload = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(requestPayload).toMatchObject({
      name: "Avery Visitor",
      email: "avery@example.com",
    });
    expect(requestPayload.message).toContain("Portfolio Meeting Request");
    expect(requestPayload.message).toContain("Preferred date: 2099-01-05");
    expect(requestPayload.message).toContain("Preferred time: 1:00 PM Central Time");
    expect(requestPayload.message).toContain("Discussion: A React architecture role.");
    expect(await screen.findByText("Meeting request sent.")).toBeInTheDocument();
  });

  it("keeps weekend meeting requests from being submitted", async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    renderWithProviders(<Contact />, {
      initialEntries: [PageRoute.CONTACT],
    });

    await user.type(screen.getByRole("textbox", { name: "Your name" }), "Avery Visitor");
    await user.type(screen.getByRole("textbox", { name: "Your email" }), "avery@example.com");
    await user.type(screen.getByLabelText("Preferred date"), "2099-01-03");
    await user.selectOptions(screen.getByLabelText("Preferred time (Central Time)"), "10:00");
    await user.type(
      screen.getByRole("textbox", { name: "What would you like to discuss?" }),
      "A portfolio review."
    );
    await user.click(screen.getByRole("button", { name: "Request meeting" }));

    expect(fetchMock).not.toHaveBeenCalled();
    expect(
      screen.getByText("Please choose a Monday-through-Friday meeting date.")
    ).toHaveTextContent("Please choose a Monday-through-Friday meeting date.");
  });

  it("keeps meeting details available when delivery fails", async () => {
    const user = userEvent.setup();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network unavailable")));

    renderWithProviders(<Contact />, {
      initialEntries: [PageRoute.CONTACT],
    });

    const nameInput = screen.getByRole("textbox", { name: "Your name" });
    await user.type(nameInput, "Avery Visitor");
    await user.type(screen.getByRole("textbox", { name: "Your email" }), "avery@example.com");
    await user.type(screen.getByLabelText("Preferred date"), "2099-01-05");
    await user.selectOptions(screen.getByLabelText("Preferred time (Central Time)"), "15:00");
    await user.type(
      screen.getByRole("textbox", { name: "What would you like to discuss?" }),
      "A frontend systems project."
    );
    await user.click(screen.getByRole("button", { name: "Request meeting" }));

    expect(
      await screen.findByText(
        "Meeting request could not be sent. Please use email or phone instead."
      )
    ).toBeInTheDocument();
    expect(nameInput).toHaveValue("Avery Visitor");
  });
});
