# @corsair-dev/apitemplate

Check APITemplate.io quota, find templates, generate images and PDFs, merge PDFs and inspect output history.

## Install

```bash
pnpm add @corsair-dev/apitemplate
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `apitemplate.api.account.get` | `read` | Check plan and remaining generation quota. |
| `images.generate` | `apitemplate.api.images.generate` | `destructive` | Render named image layers and return JPEG and PNG links. |
| `objects.list` | `apitemplate.api.objects.list` | `read` | Find generated objects by transaction reference or page through recent results. |
| `pdf.fromHtml` | `apitemplate.api.pdf.fromHtml` | `destructive` | Render HTML and optional CSS into a PDF. |
| `pdf.fromMarkdown` | `apitemplate.api.pdf.fromMarkdown` | `destructive` | Render Markdown with optional data and CSS. |
| `pdf.fromTemplate` | `apitemplate.api.pdf.fromTemplate` | `destructive` | Render template variables into a PDF with an expiring link. |
| `pdf.fromUrl` | `apitemplate.api.pdf.fromUrl` | `destructive` | Render a public HTTPS page as a PDF. |
| `pdf.merge` | `apitemplate.api.pdf.merge` | `destructive` | Join two or more HTTPS PDFs in the supplied order. |
| `templates.list` | `apitemplate.api.templates.list` | `read` | Page through templates by group, format or template ID. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/apitemplate

## License

Apache-2.0
