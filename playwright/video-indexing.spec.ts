/**
 * @file video-indexing.spec.ts
 * @description Verifies video discovery, player prominence, and metadata before and after React renders.
 * @module playwright/video-indexing.spec
 */

import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const WATCH_PAGES = [
  {
    path: "/videos/digital-creator-system",
    name: "Digital Creator System demonstration",
    slug: "digital-creator-system",
  },
  {
    path: "/videos/salvage-yard-system",
    name: "Salvage Yard System demonstration",
    slug: "salvage-yard-system",
  },
];

for (const video of WATCH_PAGES) {
  for (const viewport of [
    { width: 1280, height: 800 },
    { width: 390, height: 844 },
  ]) {
    test(`${video.path} has one prominent, accessible player at ${viewport.width}px`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await page.goto(video.path);
      await expect(page.getByRole("heading", { level: 1, name: video.name })).toBeVisible();
      const player = page.locator("video");
      await expect(player).toHaveCount(1);
      await expect(player).toHaveAttribute("poster", `/media/${video.slug}-poster.jpg`);
      await expect(player).toHaveAttribute("controls", "");
      await expect(player).not.toHaveAttribute("autoplay");
      await expect(player.locator("source")).toHaveAttribute(
        "src",
        `/media/${video.slug}-demo.mp4`
      );
      const box = await player.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(0);
      expect(box!.y).toBeLessThan(viewport.height / 2);
      expect(box!.width).toBeGreaterThan(viewport.width * 0.6);
      const videoData = await page.locator('script[type="application/ld+json"]').evaluate((el) => {
        return JSON.parse(el.textContent || "{}")["@graph"].filter(
          (node: Record<string, unknown>) => node["@type"] === "VideoObject"
        );
      });
      expect(videoData).toHaveLength(1);
      expect(new URL(videoData[0].contentUrl).pathname).toBe(`/media/${video.slug}-demo.mp4`);
      expect(new URL(videoData[0].thumbnailUrl).pathname).toBe(`/media/${video.slug}-poster.jpg`);
      expect(
        (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze()).violations
      ).toEqual([]);
    });
  }
}

test("production watch pages and their assets are discoverable without JavaScript", async ({
  browser,
  request,
}) => {
  test.skip(
    process.env.PLAYWRIGHT_PRODUCTION_PREVIEW !== "true",
    "Requires generated production HTML"
  );
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const base = process.env.PLAYWRIGHT_BASE_URL || process.env.BASE_URL || "http://localhost:5173";
  try {
    const sitemap = await request.get(`${base}/sitemap.xml`);
    expect(sitemap.status()).toBe(200);
    expect((await sitemap.text()).match(/<video:video>/gu)).toHaveLength(2);
    for (const video of WATCH_PAGES) {
      // Vite preview does not apply Render's clean-path rewrites. Inspect the
      // generated artifact here; deployment verification checks the public URL.
      const response = await page.goto(`${base}${video.path}/index.html`);
      expect(response?.status()).toBe(200);
      await expect(page.locator("video")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1, name: video.name })).toBeVisible();
      const graph = JSON.parse(
        (await page.locator('script[type="application/ld+json"]').textContent()) || "{}"
      )["@graph"];
      expect(
        graph.filter((node: Record<string, unknown>) => node["@type"] === "VideoObject")
      ).toHaveLength(1);
      const media = await request.get(`${base}/media/${video.slug}-demo.mp4`, {
        headers: { Range: "bytes=0-1023" },
      });
      expect(media.status()).toBe(206);
      expect(media.headers()["content-type"]).toContain("video/mp4");
      const poster = await request.get(`${base}/media/${video.slug}-poster.jpg`);
      expect(poster.status()).toBe(200);
      expect(poster.headers()["content-type"]).toContain("image/jpeg");
    }
  } finally {
    await context.close();
  }
});

test("the case study links to watch pages and metadata follows client navigation", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/sanderson-technology-enterprises");
  await page
    .getByRole("link", { name: /Watch Digital Creator System demonstration on its own page/i })
    .click();
  await expect(page).toHaveURL(/\/videos\/digital-creator-system$/u);
  await expect(
    page.getByRole("heading", { level: 1, name: "Digital Creator System demonstration" })
  ).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("video")).toHaveCount(1);
  await page.getByRole("link", { name: "Salvage Yard System demonstration", exact: true }).click();
  await expect(page).toHaveURL(/\/videos\/salvage-yard-system$/u);
  await expect(
    page.getByRole("heading", { level: 1, name: "Salvage Yard System demonstration" })
  ).toBeVisible();
  const jsonLd = page.locator('script[type="application/ld+json"]');
  await expect(jsonLd).toHaveCount(1);
  await expect
    .poll(async () => {
      const graph = JSON.parse((await jsonLd.textContent()) || "{}")["@graph"] || [];
      return graph
        .filter((node: Record<string, unknown>) => node["@type"] === "VideoObject")
        .map((node: { contentUrl: string }) => new URL(node.contentUrl).pathname);
    })
    .toEqual(["/media/salvage-yard-system-demo.mp4"]);
});
