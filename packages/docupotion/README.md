# @corsair-dev/docupotion

Check DocuPotion usage, find templates and generate PDF or PNG documents.

## Install

```bash
pnpm add @corsair-dev/docupotion
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `docupotion.api.account.get` | `read` | Check document usage and the current plan limit. |
| `documents.create` | `docupotion.api.documents.create` | `destructive` | Render a PDF or PNG. Use base64 or an expiring URL, optionally backed by connected S3 storage. |
| `templates.list` | `docupotion.api.templates.list` | `read` | List all template IDs and display names. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docupotion

## License

Apache-2.0
