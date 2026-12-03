# @corsair-dev/eversign

Eversign plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/eversign
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bulkJobs.list` | `eversign.api.bulkJobs.list` | `read` | List bulk jobs. |
| `bulkJobs.status` | `eversign.api.bulkJobs.status` | `read` | Get bulk job status. |
| `businesses.list` | `eversign.api.businesses.list` | `read` | List businesses. |
| `documents.audit` | `eversign.api.documents.audit` | `read` | Get a document audit log. Signer emails are not stored. |
| `documents.create` | `eversign.api.documents.create` | `write` | Create a document. Signer emails and files are not stored. |
| `documents.delete` | `eversign.api.documents.delete` | `destructive` | Delete a document or template by hash. |
| `documents.list` | `eversign.api.documents.list` | `read` | List documents. Signer emails are not stored. |
| `documents.reassign` | `eversign.api.documents.reassign` | `write` | Reassign a signer. Signer emails are not stored. |
| `templates.create` | `eversign.api.templates.create` | `write` | Create a template. Signer emails and files are not stored. |
| `templates.list` | `eversign.api.templates.list` | `read` | List templates. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eversign

## License

Apache-2.0
