# @corsair-dev/eledopdf

Find Eledo templates, inspect their fields and generate PDF documents.

## Install

```bash
pnpm add @corsair-dev/eledopdf
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.createFile` | `eledopdf.api.documents.createFile` | `destructive` | Store a file for later PDF generation. Set temporary to delete after first download. |
| `documents.generate` | `eledopdf.api.documents.generate` | `destructive` | Render one PDF and return base64. This can consume quota. |
| `profile.get` | `eledopdf.api.profile.get` | `read` | Identify the Eledo account for the stored key. |
| `templates.getSchema` | `eledopdf.api.templates.getSchema` | `read` | Read native field definitions for a template version or omit the version for the latest. |
| `templates.list` | `eledopdf.api.templates.list` | `read` | List private or public templates by page and limit. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eledopdf

## License

Apache-2.0
