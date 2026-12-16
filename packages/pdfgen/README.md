# @corsair-dev/pdfgen

Check PDFgen usage, inspect templates and logs, and render expiring PDFs from templates, HTML, Markdown or prompts.

## Install

```bash
pnpm add @corsair-dev/pdfgen
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `pdfgen.api.account.get` | `read` | Check plan and credit usage without returning personal details. |
| `logs.list` | `pdfgen.api.logs.list` | `read` | Audit recent calls and their billing status by offset. |
| `pdf.fromHtml` | `pdfgen.api.pdf.fromHtml` | `destructive` | Render HTML with optional data and engine selection. |
| `pdf.fromMarkdown` | `pdfgen.api.pdf.fromMarkdown` | `destructive` | Render a Markdown document. |
| `pdf.fromPrompt` | `pdfgen.api.pdf.fromPrompt` | `destructive` | Generate a document from a prompt at twice the standard page rate. |
| `pdf.fromTemplate` | `pdfgen.api.pdf.fromTemplate` | `destructive` | Fill a saved template with JSON fields. |
| `templates.get` | `pdfgen.api.templates.get` | `read` | Read template content and engine by ID. |
| `templates.list` | `pdfgen.api.templates.list` | `read` | Page through saved templates. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/pdfgen

## License

Apache-2.0
