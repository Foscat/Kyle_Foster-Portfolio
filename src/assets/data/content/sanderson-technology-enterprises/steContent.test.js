/**
 * @file steContent.test.js
 * @description Regression coverage for public STE platform, product and release content.
 * @module assets/data/content/sanderson-technology-enterprises/steContent.test
 */
import { describe, expect, it } from "vitest";
import { BlockType } from "types/ui.types.js";
import resumeData from "assets/data/content/resumeData.js";
import sections from "./index.js";

const section = (id) => sections.find((item) => item.id === id);
const content = (id) => JSON.stringify(section(id));
const links = sections.flatMap((item) =>
  item.blocks.filter((block) => block.type === BlockType.LINKS).flatMap((block) => block.items)
);
const video = (id) => section(id).blocks.find((block) => block.type === BlockType.VIDEO);

describe("STE case study", () => {
  it("includes every current platform and product case study", () => {
    expect(sections.map(({ id }) => id)).toEqual([
      "ste-overview",
      "ste-sdk",
      "ste-core",
      "ste-payments",
      "ste-workforce",
      "ste-setup",
      "ste-website",
      "ste-content-creator-platform",
      "ste-scrap-yard-system",
      "ste-equipment-rental",
      "ste-interface-system",
      "ste-links",
    ]);
    expect(content("ste-overview")).toContain("May 2026");
    expect(content("ste-overview")).toContain("2025");
    expect(content("ste-website")).toContain("/ste-corporate-logo.webp");
  });
  it("distinguishes verified SDK publication, core modules, and release candidates", () => {
    expect(content("ste-sdk")).toContain("1.2.2");
    expect(content("ste-sdk")).toContain("platform records");
    for (const pkg of [
      "core-config",
      "core-contracts",
      "core-module-runtime",
      "core-provider-runtime",
      "core-runtime",
      "core-testing",
    ]) {
      expect(content("ste-core")).toContain(pkg);
    }
    expect(content("ste-payments")).toContain("Stripe and PayPal");
    expect(content("ste-payments")).toContain("webhook reconciliation");
    expect(content("ste-workforce")).toContain("1.0.0-rc.9");
    expect(content("ste-setup")).toContain("0.1.0-rc.1");
    expect(content("ste-core")).toContain("diagram-ste-platform-composition");
  });
  it("documents domain operations and media accessibility", () => {
    expect(content("ste-scrap-yard-system")).toContain("VIN-based");
    expect(content("ste-scrap-yard-system")).toContain("11-acre");
    expect(content("ste-scrap-yard-system")).toContain("payment reconciliation");
    expect(content("ste-content-creator-platform")).toContain("demo-ready");
    expect(content("ste-equipment-rental")).toContain("Cloudflare Workers");
    expect(video("ste-content-creator-platform")).toMatchObject({
      captionSrc: "/media/digital-creator-system.en.vtt",
      mimeType: "video/mp4",
    });
    expect(video("ste-scrap-yard-system").transcript.length).toBeGreaterThanOrEqual(8);
    expect(content("ste-interface-system")).toContain("STE-USK-React");
    expect(content("ste-interface-system")).toContain("Motion Style CSS");
  });
  it("uses the approved career timeline and current public links", () => {
    expect(resumeData.experience[0]).toMatchObject({
      role: "Founder & Product Engineer",
      dates: "May 2026 - Present",
    });
    expect(resumeData.experience[1]).toMatchObject({
      role: "Senior Developer",
      dates: "2025 - April 2026",
    });
    const urls = links.map(({ url }) => url);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://sandersontechnologyenterprises.com/",
        "https://sandersontechnologyenterprises.com/work/salvage-yard-system",
        "https://sandersontechnologyenterprises.com/work/digital-creator-system",
        "https://stesystems.com/lab",
        "https://github.com/Sanderson-Technology-Enterprises/ste-systems",
      ])
    );
    for (const url of urls) expect(url).not.toMatch(/notion|github\.com\/Foscat\/Golden/iu);
  });
});
