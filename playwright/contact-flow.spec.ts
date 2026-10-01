/**
 * @file playwright\contact-flow.spec.ts
 * @description playwright\contact-flow.spec module.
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
  const contactForm = page.getByRole("form", { name: "Get in Touch" });

  await contactForm.getByRole("textbox", { name: "Full Name" }).fill("Kyle Foster");
  await contactForm.getByRole("textbox", { name: "Email" }).fill("kyle@example.com");
  await contactForm
    .getByRole("textbox", { name: "Project details" })
    .fill("Playwright contact test");

  await contactForm.getByRole("button", { name: /send message/i }).click();

  await expect(page.getByText(/message sent/i)).toBeVisible();
});
