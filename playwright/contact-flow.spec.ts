/**
 * @file playwright\contact-flow.spec.ts
 * @description Browser regressions for contact form submissions and meeting request behavior.
 * @module playwright\contact-flow.spec
 */

import { test, expect } from "@playwright/test";

/**
 * @description Contact flow E2E test. Validates: - user can complete the form - frontend sends the correct request payload - success feedback becomes visible The API is mocked so the test is deterministic and does not depend on the live Render mail microservice. /
 */
test("contact form sends correct payload and shows success state", async ({ page }) => {
  await page.route("**/api/contact", async (route) => {
    const payload = route.request().postDataJSON();

    // Verify the outbound request contract
    expect(payload.name).toBe("Kyle Foster");
    expect(payload.email).toBe("kyle@example.com");
    expect(payload.message).toContain("Portfolio Contact Submission");
    expect(payload.message).toContain("Full Name: Kyle Foster");
    expect(payload.message).toContain("Email: kyle@example.com");
    expect(payload.message).toContain("Project details: Playwright contact test");

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Message sent successfully." }),
    });
  });

  await page.goto("/contact");
  const contactForm = page.getByRole("form", { name: "Send me a message" });

  await contactForm.getByRole("textbox", { name: "Full Name" }).fill("Kyle Foster");
  await contactForm.getByRole("textbox", { name: "Email" }).fill("kyle@example.com");
  await contactForm
    .getByRole("textbox", { name: "Project details" })
    .fill("Playwright contact test");

  await contactForm.getByRole("button", { name: /send message/i }).click();

  await expect(page.getByText(/message sent/i)).toBeVisible();
});

test("requests a phone number only for phone or text contact preferences", async ({ page }) => {
  let payload: { message: string } | undefined;
  await page.route("**/api/contact", async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Message sent successfully." }),
    });
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Send me a message" });
  const phone = form.getByRole("textbox", { name: "Phone number" });
  await expect(phone).toHaveCount(0);
  await form.getByText("Phone", { exact: true }).click();
  await expect(phone).toBeVisible();
  await expect(phone).toHaveAttribute("required");
  await phone.fill("+1 555 0100");
  await form.getByText("Phone", { exact: true }).click();
  await expect(phone).toHaveCount(0);
  await form.getByText("Text", { exact: true }).click();
  await expect(phone).toHaveValue("+1 555 0100");
  await form.getByRole("textbox", { name: "Full Name" }).fill("Avery Visitor");
  await form.getByRole("textbox", { name: "Email" }).fill("avery@example.com");
  await form.getByRole("textbox", { name: "Project details" }).fill("A platform inquiry.");
  await form.getByRole("button", { name: /send message/i }).click();
  await expect(page.getByText("Message sent successfully.")).toBeVisible();
  expect(payload?.message).toContain("Preferred contact method: text");
  expect(payload?.message).toContain("Phone number: +1 555 0100");
});

/**
 * @description Verify in-flight duplicate prevention and retry feedback through the actual schema form.
 */
test("blocks duplicate contact requests, retains details on failure, and retries", async ({
  page,
}) => {
  let requests = 0;
  let resolveFirst: () => void = () => {};
  const firstResponse = new Promise<void>((resolve) => {
    resolveFirst = resolve;
  });
  await page.route("**/api/contact", async (route) => {
    requests++;
    expect(route.request().postDataJSON()).toMatchObject({
      name: "Avery Visitor",
      email: "avery@example.com",
    });
    if (requests === 1) {
      await firstResponse;
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ message: "Unavailable" }),
      });
    } else {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ message: "Message sent successfully." }),
      });
    }
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Send me a message" });
  const name = form.getByRole("textbox", { name: "Full Name" });
  const message = form.getByRole("textbox", { name: "Project details" });
  const submit = form.getByRole("button", { name: /send message/i });
  await name.fill("Avery Visitor");
  await form.getByRole("textbox", { name: "Email" }).fill("avery@example.com");
  await message.fill("A platform architecture consultation.");
  await submit.click();
  await expect(page.getByText("Sending message...")).toBeVisible();
  await expect(submit).toBeDisabled();
  await form.evaluate((node) =>
    node.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
  );
  expect(requests).toBe(1);
  resolveFirst();
  await expect(page.getByText(/message could not be sent/i)).toBeVisible();
  await expect(name).toHaveValue("Avery Visitor");
  await expect(message).toHaveValue("A platform architecture consultation.");
  await submit.click();
  await expect(page.getByText("Message sent successfully.")).toBeVisible();
  expect(requests).toBe(2);
});

/** @description Verify the existing first-party meeting scheduler through its normalized API contract. */
test("sends meeting requests with a pending state and confirms success", async ({ page }) => {
  let resolveResponse: () => void = () => {};
  const pending = new Promise<void>((resolve) => {
    resolveResponse = resolve;
  });
  await page.route("**/api/contact", async (route) => {
    const payload = route.request().postDataJSON();
    expect(payload).toMatchObject({ name: "Avery Visitor", email: "avery@example.com" });
    expect(payload.message).toContain("Preferred time: 1:00 PM Central Time");
    expect(payload.message).toContain("Status: Pending confirmation");
    await pending;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ message: "Meeting request sent." }),
    });
  });
  await page.goto("/contact");
  const form = page.getByRole("form", { name: "Schedule a conversation" });
  await form.getByRole("textbox", { name: "Your name" }).fill("Avery Visitor");
  await form.getByRole("textbox", { name: "Your email" }).fill("avery@example.com");
  await form.getByLabel("Preferred date").fill("2099-01-05");
  await form.getByLabel("Preferred time (Central Time)").selectOption("13:00");
  await form
    .getByRole("textbox", { name: "What would you like to discuss?" })
    .fill("Platform architecture.");
  await form.getByRole("button", { name: "Request meeting" }).click();
  await expect(form.getByRole("status")).toHaveText("Sending meeting request...");
  await expect(form.getByRole("button", { name: /Sending request/i })).toBeDisabled();
  resolveResponse();
  await expect(form.getByRole("status")).toHaveText("Meeting request sent.");
});

test.describe("Central Time meeting dates", () => {
  test.use({ timezoneId: "Asia/Tokyo" });

  test("offers tomorrow in Central Time to visitors in other time zones", async ({ page }) => {
    await page.clock.setFixedTime(new Date("2027-01-05T01:00:00Z"));
    await page.goto("/contact");
    await expect(page.getByLabel("Preferred date")).toHaveAttribute("min", "2027-01-05");
  });
});
