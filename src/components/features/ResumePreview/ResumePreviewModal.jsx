/**
 * @file ResumePreviewModal.jsx
 * @description Shared document preview with a canonical PDF download and accessible HTML print view.
 * @module components/features/ResumePreview/ResumePreviewModal
 */
import { useRef } from "react";
import { DocumentPreview } from "@sanderson-technology-enterprises/ste-usk-react";
import { downloadResumePdf, RESUME_PDF_FILENAME } from "./resumePdfExport.js";
import "./PreviewResume.css";

/**
 * Open a print document displaying the semantic resume content.
 * @param {HTMLElement} printable - Resume markup to print.
 * @returns {void}
 */
function printResume(printable) {
  const printWindow = window.open("about:blank", "_blank", "width=1000,height=850");
  if (!printWindow) return;
  const printDocument = printWindow.document;
  printDocument.title = "Kyle Foster - Resume";
  const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
  for (const stylesheet of styles) printDocument.head.append(stylesheet.cloneNode(true));
  const printStyle = printDocument.createElement("style");
  printStyle.textContent = `
    html, body { margin: 0; padding: 0; background: white; color: #222; }
    body { font-family: Arial, sans-serif; }
    .resume-preview__paper { width: 100% !important; max-width: none !important; padding: 0 !important; border: 0 !important; box-shadow: none !important; }
    @page { size: letter; margin: .5in; }
  `;
  printDocument.head.append(printStyle);
  const paper = printDocument.createElement("article");
  paper.className = "resume-preview__paper";
  paper.append(printable.cloneNode(true));
  printDocument.body.append(paper);
  const ready = printDocument.fonts?.ready || Promise.resolve();
  void ready.then(() => {
    printWindow.focus();
    printWindow.print();
  });
}

/**
 * Render an HTML resume with actions for the original PDF and printing.
 * @param {object} props - Document preview options.
 * @param {boolean} props.open - Controlled visibility.
 * @param {Function} props.onClose - Close request.
 * @param {string} props.title - Visible document heading.
 * @param {string} props.subtitle - Supporting preview text.
 * @param {React.ReactNode} props.children - Resume document.
 * @returns {JSX.Element|null} Shared STE document preview.
 */
export default function ResumePreviewModal({ open, onClose, title, subtitle, children }) {
  const printableRef = useRef(null);
  if (!open) return null;

  return (
    <DocumentPreview
      hideTrigger
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={title || "Resume preview"}
      description={subtitle}
      fileName={RESUME_PDF_FILENAME}
      onDownload={downloadResumePdf}
      onPrint={() => {
        if (printableRef.current) printResume(printableRef.current);
      }}
      modalProps={{ className: "resume-preview-modal", closeLabel: "Close resume preview" }}
      actionsProps={{ "aria-label": "Resume actions" }}
      paperProps={{ className: "resume-preview__paper" }}
    >
      <div ref={printableRef}>{children}</div>
    </DocumentPreview>
  );
}
