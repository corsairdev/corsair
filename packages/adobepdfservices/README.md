# @corsair-dev/adobepdfservices

Upload PDF assets, submit Adobe PDF Services jobs, and retrieve results.

## Install

```bash
pnpm add @corsair-dev/adobepdfservices
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessibilityChecker.getStatus` | `adobepdfservices.api.accessibilityChecker.getStatus` | `read` | Read the PDF accessibility checker job status and result. |
| `accessibilityChecker.submit` | `adobepdfservices.api.accessibilityChecker.submit` | `destructive` | PDF Accessibility Checker Operation. Submitting consumes Adobe Document Transactions. |
| `addWatermark.getStatus` | `adobepdfservices.api.addWatermark.getStatus` | `read` | Read the add watermark job status and result. |
| `addWatermark.submit` | `adobepdfservices.api.addWatermark.submit` | `destructive` | Add Watermark in PDF Document. Submitting consumes Adobe Document Transactions. |
| `assets.delete` | `adobepdfservices.api.assets.delete` | `destructive` | Delete the stored asset from the cloud provider. |
| `assets.download` | `adobepdfservices.api.assets.download` | `read` | Download up to 25 MiB from Adobe-managed storage by asset ID. The client follows the signed URL internally. |
| `assets.get` | `adobepdfservices.api.assets.get` | `read` | Get the size and media type of an asset. Use assets.download for file content. |
| `assets.getMetadata` | `adobepdfservices.api.assets.getMetadata` | `read` | Get the metadata of the stored temporary asset. |
| `assets.upload` | `adobepdfservices.api.assets.upload` | `write` | Create a short-lived Adobe asset and transfer up to 25 MiB using its internal upload URL. |
| `autoTag.getStatus` | `adobepdfservices.api.autoTag.getStatus` | `read` | Read the accessibility auto-tag job status and result. |
| `autoTag.submit` | `adobepdfservices.api.autoTag.submit` | `destructive` | PDF Accessibility Auto-Tag Operation. Submitting consumes Adobe Document Transactions. |
| `combinePdf.getStatus` | `adobepdfservices.api.combinePdf.getStatus` | `read` | Read the combine pdf job status and result. |
| `combinePdf.submit` | `adobepdfservices.api.combinePdf.submit` | `destructive` | Combine multiple PDF Files into a single PDF File. Submitting consumes Adobe Document Transactions. |
| `compressPdf.getStatus` | `adobepdfservices.api.compressPdf.getStatus` | `read` | Read the compress PDF job status and result. |
| `compressPdf.submit` | `adobepdfservices.api.compressPdf.submit` | `destructive` | Compress a PDF File. Submitting consumes Adobe Document Transactions. |
| `createPdf.getStatus` | `adobepdfservices.api.createPdf.getStatus` | `read` | Read the create PDF job status and result. |
| `createPdf.submit` | `adobepdfservices.api.createPdf.submit` | `destructive` | Create PDF document from non PDF document. Submitting consumes Adobe Document Transactions. |
| `documentGeneration.getStatus` | `adobepdfservices.api.documentGeneration.getStatus` | `read` | Read the document generation job status and result. |
| `documentGeneration.submit` | `adobepdfservices.api.documentGeneration.submit` | `destructive` | Merge Word based templates with input JSON data to create Word and PDF documents. Submitting consumes Adobe Document Transactions. |
| `electronicSeal.getStatus` | `adobepdfservices.api.electronicSeal.getStatus` | `read` | Read the electronic seal job status and result. |
| `electronicSeal.submit` | `adobepdfservices.api.electronicSeal.submit` | `destructive` | PDF Electronic Seal Operation. Submitting consumes Adobe Document Transactions. |
| `exportFormData.getStatus` | `adobepdfservices.api.exportFormData.getStatus` | `read` | Read the Export PDF Form Data job status and result. |
| `exportFormData.submit` | `adobepdfservices.api.exportFormData.submit` | `destructive` | Export PDF Form Data Operation. Submitting consumes Adobe Document Transactions. |
| `exportPdf.getStatus` | `adobepdfservices.api.exportPdf.getStatus` | `read` | Read the export PDF job status and result. |
| `exportPdf.submit` | `adobepdfservices.api.exportPdf.submit` | `destructive` | Export a PDF file into a number of supported formats. Submitting consumes Adobe Document Transactions. |
| `extractPdf.getStatus` | `adobepdfservices.api.extractPdf.getStatus` | `read` | Read the extract pdf job status and result. |
| `extractPdf.submit` | `adobepdfservices.api.extractPdf.submit` | `destructive` | Extract content from PDF documents and output it in a structured JSON format, along with tables and figures. Submitting consumes Adobe Document Transactions. |
| `htmlToPdf.getStatus` | `adobepdfservices.api.htmlToPdf.getStatus` | `read` | Read the Html to PDF job status and result. |
| `htmlToPdf.submit` | `adobepdfservices.api.htmlToPdf.submit` | `destructive` | Convert HTML Resources to a PDF File. Submitting consumes Adobe Document Transactions. |
| `importFormData.getStatus` | `adobepdfservices.api.importFormData.getStatus` | `read` | Read the Import PDF Form Data job status and result. |
| `importFormData.submit` | `adobepdfservices.api.importFormData.submit` | `destructive` | Import PDF Form Data Operation. Submitting consumes Adobe Document Transactions. |
| `linearizePdf.getStatus` | `adobepdfservices.api.linearizePdf.getStatus` | `read` | Read the linearize pdf job status and result. |
| `linearizePdf.submit` | `adobepdfservices.api.linearizePdf.submit` | `destructive` | Convert a PDF File to a Linearized or Web Optimized PDF File. Submitting consumes Adobe Document Transactions. |
| `ocr.getStatus` | `adobepdfservices.api.ocr.getStatus` | `read` | Read the ocr job status and result. |
| `ocr.submit` | `adobepdfservices.api.ocr.submit` | `destructive` | Perform OCR on a PDF File. Submitting consumes Adobe Document Transactions. |
| `pageManipulation.getStatus` | `adobepdfservices.api.pageManipulation.getStatus` | `read` | Read the page manipulation job status and result. |
| `pageManipulation.submit` | `adobepdfservices.api.pageManipulation.submit` | `destructive` | Rotate and delete pages of a PDF File. Submitting consumes Adobe Document Transactions. |
| `pdfProperties.getStatus` | `adobepdfservices.api.pdfProperties.getStatus` | `read` | Read the PDF properties job status and result. |
| `pdfProperties.submit` | `adobepdfservices.api.pdfProperties.submit` | `destructive` | Extract basic information about a PDF document. Submitting consumes Adobe Document Transactions. |
| `pdfToImages.getStatus` | `adobepdfservices.api.pdfToImages.getStatus` | `read` | Read the pdf to image job status and result. |
| `pdfToImages.submit` | `adobepdfservices.api.pdfToImages.submit` | `destructive` | Convert a PDF file into supported image formats. Submitting consumes Adobe Document Transactions. |
| `pdfToMarkdown.getStatus` | `adobepdfservices.api.pdfToMarkdown.getStatus` | `read` | Read the PDF to markdown job status and result. |
| `pdfToMarkdown.submit` | `adobepdfservices.api.pdfToMarkdown.submit` | `destructive` | Extract content from PDF documents and output it in a markdown format, along with tables and figures. Submitting consumes Adobe Document Transactions. |
| `protectPdf.getStatus` | `adobepdfservices.api.protectPdf.getStatus` | `read` | Read the protect pdf job status and result. |
| `protectPdf.submit` | `adobepdfservices.api.protectPdf.submit` | `destructive` | Add encryption and/or restrict permissions on a PDF File. Submitting consumes Adobe Document Transactions. |
| `removeProtection.getStatus` | `adobepdfservices.api.removeProtection.getStatus` | `read` | Read the remove protection job status and result. |
| `removeProtection.submit` | `adobepdfservices.api.removeProtection.submit` | `destructive` | Remove password protection from a PDF File. Submitting consumes Adobe Document Transactions. |
| `splitPdf.getStatus` | `adobepdfservices.api.splitPdf.getStatus` | `read` | Read the split pdf job status and result. |
| `splitPdf.submit` | `adobepdfservices.api.splitPdf.submit` | `destructive` | Split a PDF File into multiple PDF Files. Submitting consumes Adobe Document Transactions. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/adobepdfservices

## License

Apache-2.0
