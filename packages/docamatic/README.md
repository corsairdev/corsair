# @corsair-dev/docamatic

Check Docamatic credits, render PDFs and screenshots, fill templates, add text and merge PDFs.

## Install

```bash
pnpm add @corsair-dev/docamatic
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `credits.get` | `docamatic.api.credits.get` | `read` | Check production and test balances for this billing period. |
| `documents.generate` | `docamatic.api.documents.generate` | `destructive` | Generate a PDF from HTML or a URL using print or screen styles. |
| `documents.merge` | `docamatic.api.documents.merge` | `destructive` | Combine two or more PDF URLs or base64 documents in order. |
| `documents.writeText` | `docamatic.api.documents.writeText` | `destructive` | Place text at millimeter coordinates on pages of an existing PDF. |
| `images.generate` | `docamatic.api.images.generate` | `destructive` | Capture HTML or a webpage as a PNG, WebP or JPG. |
| `templates.generate` | `docamatic.api.templates.generate` | `destructive` | Fill a predefined template with JSON data and return a PDF or image. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docamatic

## License

Apache-2.0
