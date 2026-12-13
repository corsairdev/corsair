# @corsair-dev/templatefox

Inspect templates and credits, render documents and images, and merge, extract or rotate PDF pages.

## Install

```bash
pnpm add @corsair-dev/templatefox
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `templatefox.api.account.get` | `read` | Check the available credit balance. |
| `account.transactions` | `templatefox.api.account.transactions` | `read` | Page through credit transactions. |
| `images.create` | `templatefox.api.images.create` | `destructive` | Render an image with optional layer changes. Costs one credit. |
| `jobs.list` | `templatefox.api.jobs.list` | `read` | Inspect PDF job status without download links. |
| `pdf.create` | `templatefox.api.pdf.create` | `destructive` | Render a PDF from template data. Costs one credit. |
| `pdf.extractPages` | `templatefox.api.pdf.extractPages` | `destructive` | Extract pages in the specified order. Costs one credit. |
| `pdf.merge` | `templatefox.api.pdf.merge` | `destructive` | Join PDFs in input order. Costs one credit. |
| `pdf.rotate` | `templatefox.api.pdf.rotate` | `destructive` | Rotate all pages or selected pages in degrees. Costs one credit. |
| `templates.fields` | `templatefox.api.templates.fields` | `read` | Inspect template variables. |
| `templates.list` | `templatefox.api.templates.list` | `read` | List team templates. |
| `templates.versions` | `templatefox.api.templates.versions` | `read` | List saved template versions. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/templatefox

## License

Apache-2.0
