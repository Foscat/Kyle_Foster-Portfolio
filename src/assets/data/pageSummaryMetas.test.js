/**
 * @file pageSummaryMetas.test.js
 * @description Content contract tests for lightweight route metadata.
 * @module assets/data/pageSummaryMetas.test
 */

import { describe, expect, it } from "vitest";
import pageSummaryMetas from "./pageSummaryMetas.js";
import { HOME_PROFILE_SUMMARY } from "./content/portfolioCopy.js";

describe("page summary metadata", () => {
  it("labels the CodeStream route by employer instead of generic professional work", () => {
    const codestream = pageSummaryMetas.Codestream;

    expect(codestream.title).toBe("CodeStream Studios");
    expect(codestream.seoTitle).toContain("CodeStream Studios Case Study");
    expect(codestream.description).toContain("CodeStream Studios");
    expect(codestream.jobTitle).toBe("Senior Frontend Engineer");
    expect(JSON.stringify(codestream)).not.toContain("Professional Work");
  });

  it("uses the August 2018 portfolio start with evergreen experience language", () => {
    expect(pageSummaryMetas.Home.timespan).toBe("August 2018 - Present");
    expect(pageSummaryMetas.SideProjects.timespan).toBe("August 2018 - Present");
    expect(HOME_PROFILE_SUMMARY).toMatch(/since 2018/iu);
    expect(pageSummaryMetas.Home.description).not.toMatch(/\d+\+ years/u);
    expect(JSON.stringify(pageSummaryMetas)).not.toContain("2018 - Current");
  });

  it("keeps current project metadata aligned with the active public portfolio", () => {
    const sideProjects = JSON.stringify(pageSummaryMetas.SideProjects);
    const ste = JSON.stringify(pageSummaryMetas.SandersonTechnologyEnterprises);

    expect(sideProjects).toContain("CSS systems");
    expect(sideProjects).toContain("Interface Systems Lab");
    expect(sideProjects).toContain("shared CSS libraries");
    expect(sideProjects).toContain("Enigma");
    expect(sideProjects).toMatch(/message encryption/iu);
    expect(ste).toContain("Sanderson Technology Enterprises");
    expect(ste).toContain("Digital Creator System");
    expect(ste).toContain("Salvage Yard System");
    expect(ste).toContain("Interface Systems Lab");
    expect(ste).toContain("STE-SDK / STE-Core");
    expect(pageSummaryMetas.SandersonTechnologyEnterprises.jobTitle).toContain(
      "Founder & Product Engineer"
    );
  });

  it("keeps the Sanderson Technology Enterprises header metadata concise", () => {
    const { description, headerDescription, tech } =
      pageSummaryMetas.SandersonTechnologyEnterprises;
    const techLabels = tech.map(({ label }) => label);

    expect(headerDescription).toBe(
      "I build configurable business platforms, developer tools, and the shared interface libraries that support STE's products."
    );
    expect(headerDescription.length).toBeLessThan(description.length);
    expect(pageSummaryMetas.SandersonTechnologyEnterprises.techLabel).toBe("Focus Areas");
    expect(tech).toHaveLength(8);
    expect(techLabels).toEqual([
      "React Architecture",
      "MERN Foundations",
      "Digital Creator System",
      "STE-SDK / STE-Core",
      "Payments / Workforce / Setup",
      "Equipment Rental System",
      "Salvage Yard System",
      "Interface Systems Lab",
    ]);
  });
});
