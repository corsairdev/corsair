# @corsair-dev/unstructured

Upload and retrieve documents, parse content, extract structured fields, and manage Transform jobs.

## Install

```bash
pnpm add @corsair-dev/unstructured
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.extract` | `unstructured.api.documents.extract` | `destructive` | Extract structured data from a previously uploaded document |
| `documents.parse` | `unstructured.api.documents.parse` | `destructive` | Parse a previously uploaded document |
| `extractions.fromParse` | `unstructured.api.extractions.fromParse` | `destructive` | Extract fields from a completed parse using JSON Schema |
| `files.delete` | `unstructured.api.files.delete` | `destructive` | Delete an uploaded document before expiry |
| `files.get` | `unstructured.api.files.get` | `read` | Download an uploaded document as base64 |
| `files.upload` | `unstructured.api.files.upload` | `write` | Upload a document for reuse in Transform |
| `jobs.cancel` | `unstructured.api.jobs.cancel` | `destructive` | Request cancellation of an unfinished job |
| `jobs.delete` | `unstructured.api.jobs.delete` | `destructive` | Remove a finished job asynchronously |
| `jobs.get` | `unstructured.api.jobs.get` | `read` | Get job progress and the available result |
| `jobs.list` | `unstructured.api.jobs.list` | `read` | List recent jobs by operation or status |

## Auth

Store an Unstructured API key for each tenant or account before its first call.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/unstructured

## License

Apache-2.0
