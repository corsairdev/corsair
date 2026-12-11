# @corsair-dev/documint

List and manage Documint templates and merge data into PDFs.

## Install

```bash
pnpm add @corsair-dev/documint
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.create` | `documint.api.documents.create` | `destructive` | Generate one PDF from a template and supplied merge data. An active document consumes one merge from the account quota. The returned URL is subject to the provider retention policy. Set preview to true for a free, watermarked preview. |
| `templates.delete` | `documint.api.templates.delete` | `destructive` | Permanently delete one template by ID. This action cannot be undone. |
| `templates.get` | `documint.api.templates.get` | `read` | Retrieve one template by ID. Use field selection to request only the metadata you need. |
| `templates.list` | `documint.api.templates.list` | `read` | List templates for the authenticated account, with pagination, sorting, field selection and comparison, membership, existence or regex filters. |
| `templates.update` | `documint.api.templates.update` | `destructive` | Change the display name of a template, or move it to or from trash. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/documint

## License

Apache-2.0
