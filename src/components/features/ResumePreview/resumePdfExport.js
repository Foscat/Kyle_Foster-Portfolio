/**
 * @file resumePdfExport.js
 * @description Canonical resume asset contract for the original supplied master PDF.
 * @module components/features/ResumePreview/resumePdfExport
 */

/** @constant {string} Original approved PDF filename. */
export const RESUME_PDF_FILENAME = "Kyle-Foster-Resume-2026-12.pdf";
/** @constant {string} Public URL of the unchanged master PDF. */
export const RESUME_PDF_URL = `/resume/${RESUME_PDF_FILENAME}`;

/**
 * Start a native browser download of the canonical resume.
 * @returns {void}
 */
export function downloadResumePdf() {
  const link = document.createElement("a");
  link.href = RESUME_PDF_URL;
  link.download = RESUME_PDF_FILENAME;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
  }
}
