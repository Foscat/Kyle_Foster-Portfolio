# resumePreviewModalComponent

- Source: `src/components/features/ResumePreview/ResumePreviewModal.jsx`

# resumePreviewModalComponent

## components/features/ResumePreview/ResumePreviewModal

Shared document preview with a canonical PDF download and accessible HTML print view.

### module.exports()

Render an HTML resume with actions for the original PDF and printing.

**Parameters**

- `props` (`object`) - Document preview options.
- `props.open` (`boolean`) - Controlled visibility.
- `props.onClose` (`function`) - Close request.
- `props.title` (`string`) - Visible document heading.
- `props.subtitle` (`string`) - Supporting preview text.
- `props.children` (`React.ReactNode`) - Resume document.

**Returns**

- `JSX.Element | null` - Shared STE document preview.

## printResume()

Open a print document displaying the semantic resume content.

**Parameters**

- `printable` (`HTMLElement`) - Resume markup to print.

**Returns**

- `void`
