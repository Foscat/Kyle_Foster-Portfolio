/**
 * @file ui-style-visual-distinction.spec.ts
 * @description Verifies the selected visual and layout personalities affect actual portfolio surfaces.
 * @module playwright/ui-style-visual-distinction.spec
 */
import { expect, test, type Locator, type Page } from "@playwright/test";
import { preparePageForStableTests, stabilizePage } from "./utils/stabilizePage";

async function openAppearance(page: Page) {
  await page.getByRole("button", { name: "Open website navigation" }).click();
  await page
    .getByRole("dialog", { name: "Website Navigation" })
    .getByRole("button", { name: "Open theme settings" })
    .click();
  return page.getByRole("dialog", { name: "Appearance settings" });
}

/**
 * Check that a compact appearance dialog keeps its body and footer usable.
 * @param modal - Open appearance dialog.
 * @param label - Current preset or layout used in assertion messages.
 */
async function expectCompactAppearance(modal: Locator, label: string) {
  const metrics = await modal.evaluate((dialog) => {
    const bounds = dialog.getBoundingClientRect();
    const body = dialog.querySelector(".usk-modal__body")!;
    const footer = dialog.querySelector(".usk-modal__footer")!;
    const actionRows = new Set(
      Array.from(footer.querySelectorAll("button"), (button) =>
        Math.round(button.getBoundingClientRect().top)
      )
    );
    return {
      left: bounds.left,
      right: bounds.right,
      dialogBottom: bounds.bottom,
      viewportWidth: document.documentElement.clientWidth,
      footerBottom: footer.getBoundingClientRect().bottom,
      viewportHeight: innerHeight,
      bodyOverflow: body.scrollWidth - body.clientWidth,
      actionRows: actionRows.size,
    };
  });
  expect(metrics.left, `${label} dialog left edge`).toBeGreaterThanOrEqual(-1);
  expect(metrics.right, `${label} dialog right edge`).toBeLessThanOrEqual(
    metrics.viewportWidth + 1
  );
  expect(metrics.bodyOverflow, `${label} settings body overflow`).toBeLessThanOrEqual(1);
  expect(metrics.footerBottom, `${label} settings footer`).toBeLessThanOrEqual(
    Math.min(metrics.viewportHeight, metrics.dialogBottom) + 1
  );
  expect(metrics.actionRows, `${label} compact action arrangement`).toBeLessThanOrEqual(2);
}

test.describe("STE visual and layout distinction", () => {
  test("keeps the compact appearance dialog usable through every UI style and layout", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 320, height: 780 });
    await preparePageForStableTests(page, { theme: "light" });
    await page.goto("/");
    await stabilizePage(page, { theme: "light" });
    const modal = await openAppearance(page);
    const ui = modal.getByRole("combobox", { name: "UI style" });
    const layout = modal.getByRole("combobox", { name: "Layout style" });
    await expectCompactAppearance(modal, "Default appearance");
    for (const choice of [ui, layout]) {
      const options = await choice
        .locator("option")
        .evaluateAll((entries) => entries.map((entry) => (entry as HTMLOptionElement).value));
      expect(options).toHaveLength(20);
      const initial = await choice.inputValue();
      for (const option of options) {
        await choice.selectOption(option);
        await expectCompactAppearance(modal, option);
      }
      await choice.selectOption(initial);
    }
    await modal.getByRole("button", { name: "Close appearance settings" }).click();
    await expect(modal).toBeHidden();
  });

  test("changes rendered non-color surface identity across published UI styles", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 1280, height: 900 });
    await preparePageForStableTests(page, { theme: "dark" });
    await page.goto("/");
    await stabilizePage(page, { theme: "dark" });
    const modal = await openAppearance(page);
    const select = modal.getByRole("combobox", { name: "UI style" });
    const styles = await select
      .locator("option")
      .evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value));
    const signatures = new Set();
    for (const preset of styles) {
      await select.selectOption(preset);
      await expect
        .poll(() => page.locator(".portfolio-interface").getAttribute("data-ui"))
        .toBe(preset);
      signatures.add(
        await page
          .locator(".home-project-row")
          .first()
          .evaluate((element) => {
            const style = getComputedStyle(element);
            return [
              style.borderRadius,
              style.borderStyle,
              style.boxShadow,
              style.backgroundImage,
              style.fontFamily,
            ].join("|");
          })
      );
    }
    expect(styles).toHaveLength(20);
    expect(signatures.size).toBeGreaterThanOrEqual(8);
  });

  test("applies each layout personality and density without horizontal overflow", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 846, height: 780 });
    await preparePageForStableTests(page, { theme: "light" });
    await page.goto("/interface-system");
    await stabilizePage(page, { theme: "light" });
    const modal = await openAppearance(page);
    const select = modal.getByRole("combobox", { name: "Layout style" });
    const layouts = await select
      .locator("option")
      .evaluateAll((options) => options.map((option) => (option as HTMLOptionElement).value));
    const signatures = new Set();
    for (const layout of layouts) {
      await select.selectOption(layout);
      await expect
        .poll(() => page.locator(".portfolio-interface").getAttribute("data-ly-layout"))
        .toBe(layout);
      signatures.add(
        await page.locator(".portfolio-interface").evaluate((element) => {
          const style = getComputedStyle(element);
          return [
            "--ly-container-max",
            "--ly-gap",
            "--ly-grid-min",
            "--ly-page-padding-inline",
            "--ly-section-padding-block",
            "--ly-stack-gap",
          ]
            .map((token) => style.getPropertyValue(token))
            .join("|");
        })
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        )
      ).toBeLessThanOrEqual(1);
    }
    expect(layouts).toHaveLength(20);
    expect(signatures.size).toBeGreaterThanOrEqual(5);
    await modal.getByRole("combobox", { name: "Layout density" }).selectOption("spacious");
    await expect
      .poll(() => page.locator(".portfolio-interface").getAttribute("data-ly-density"))
      .toBe("spacious");
  });
});
