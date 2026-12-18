/**
 * @file resumePdfExport.test.js
 * @description Verifies the original master PDF download contract.
 * @module components/features/ResumePreview/resumePdfExport.test
 */
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import {
  downloadResumePdf,
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
} from "../ResumePreview/resumePdfExport.js";

describe("master resume download", () => {
  it("serves the byte-identical supplied PDF", () => {
    const bytes = readFileSync(`public${RESUME_PDF_URL}`);
    expect(bytes.subarray(0, 5).toString()).toBe("%PDF-");
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(
      "b740680269c8b930434615721365dc0b03088738413d2d8263e8d56b6d913061"
    );
  });

  it("downloads the original file without generating a themed PDF", () => {
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function () {
      expect(this.getAttribute("href")).toBe(RESUME_PDF_URL);
      expect(this.download).toBe(RESUME_PDF_FILENAME);
    });
    try {
      downloadResumePdf();
      expect(click).toHaveBeenCalledOnce();
    } finally {
      click.mockRestore();
    }
  });
});
