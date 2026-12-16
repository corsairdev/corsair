# @corsair-dev/documentero

List Documentero templates, inspect fields, and generate Word, Excel, or PDF documents.

## Install

```bash
pnpm add @corsair-dev/documentero
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `documentero.api.account.get` | `write` | Read the name of the account associated with the current API key. |
| `documents.generate` | `documentero.api.documents.generate` | `destructive` | Merge the supplied template data, select Word, PDF, or Excel output, and optionally send the generated file to the specified recipients. |
| `templates.getMetadata` | `documentero.api.templates.getMetadata` | `write` | Retrieve the template fields and supported formats, or request its JSON Schema. |
| `templates.list` | `documentero.api.templates.list` | `read` | List the document templates and their IDs for this account. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/documentero

## License

Apache-2.0
