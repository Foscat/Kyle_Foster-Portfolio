/**
 * @file resumeData.test.js
 * @description Content contract tests for resume data used by the in-app resume preview.
 * @module assets/data/content/resumeData.test
 */

import { describe, expect, it } from "vitest";
import resumeData from "./resumeData.js";

describe("resume data", () => {
  it("uses an evergreen developer experience claim", () => {
    expect(resumeData.title).toBe("Senior Software Engineer | Platform Architect");
    expect(resumeData.summary).toContain("building software since 2018");
    expect(resumeData.summary).not.toMatch(/\d+\+ years/u);
  });

  it("keeps the career timeline anchored to the August 2018 start", () => {
    const smuEducation = resumeData.education.find((item) => item.id === "smu-coding-bootcamp");

    expect(smuEducation?.dates).toBe("August 2018 - February 2019");
    expect(JSON.stringify(resumeData)).toContain("CodeStream Studios LLC");
    expect(JSON.stringify(resumeData)).toContain("Sanderson Technology Enterprises");
  });

  it("reflects the confirmed two-role STE history and current library work", () => {
    const resumeContent = JSON.stringify(resumeData);
    const cssLibraryProject = resumeData.projects.find(
      (project) => project.id === "css-library-systems"
    );

    expect(resumeContent).toContain("custom business systems");
    expect(resumeContent).toContain("layout-style-css");
    expect(cssLibraryProject?.subtitle).toContain("Layout Style CSS");
    expect(cssLibraryProject?.subtitle).toContain("UI Style Kit CSS");
    expect(cssLibraryProject?.subtitle).toContain("Interactive Surface CSS");
    expect(resumeContent).toContain("SDK/CLI 1.2.2");
    expect(
      resumeData.experience.find(({ id }) => id === "sanderson-technology-enterprises")?.role
    ).toBe("Founder & Product Engineer");
    expect(
      resumeData.experience.find(({ id }) => id === "sanderson-technology-enterprises")?.dates
    ).toBe("May 2026 - Present");
    expect(resumeData.experience.find(({ id }) => id === "ste-senior-developer")).toMatchObject({
      role: "Senior Developer",
      dates: "2025 - April 2026",
    });
    expect(resumeData.experience.find(({ id }) => id === "codestream-studios")?.role).toBe(
      "Senior Frontend Engineer"
    );
  });
});
