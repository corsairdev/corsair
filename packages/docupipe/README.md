# @corsair-dev/docupipe

Search DocuPipe documents and schemas, inspect jobs, retrieve extraction results and verify processing events.

## Install

```bash
pnpm add @corsair-dev/docupipe
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `docupipe.api.account.get` | `read` | Read remaining credits and the plan renewal date. |
| `classes.list` | `docupipe.api.classes.list` | `read` | List document classes including optional unknown classes. |
| `datasets.list` | `docupipe.api.datasets.list` | `read` | List dataset names for document filters. |
| `documents.get` | `docupipe.api.documents.get` | `read` | Retrieve one document by ID. |
| `documents.list` | `docupipe.api.documents.list` | `read` | Page through documents with an optional compact response. |
| `documents.search` | `docupipe.api.documents.search` | `read` | Search documents by query and offset. |
| `jobs.get` | `docupipe.api.jobs.get` | `read` | Inspect the status of a processing job. |
| `jobs.list` | `docupipe.api.jobs.list` | `read` | Filter jobs by date, status, type, schema or document. |
| `reviews.get` | `docupipe.api.reviews.get` | `read` | Read review state and data. |
| `reviews.list` | `docupipe.api.reviews.list` | `read` | Page through reviews and optionally include data. |
| `schemas.get` | `docupipe.api.schemas.get` | `read` | Retrieve one schema by ID. |
| `schemas.list` | `docupipe.api.schemas.list` | `read` | Page through schemas with an optional compact response. |
| `schemas.search` | `docupipe.api.schemas.search` | `read` | Search schemas by query and offset. |
| `standardizations.get` | `docupipe.api.standardizations.get` | `read` | Retrieve one standardization by ID. |
| `standardizations.list` | `docupipe.api.standardizations.list` | `read` | Page through standardizations with an optional compact response. |
| `standardizations.search` | `docupipe.api.standardizations.search` | `read` | Search standardizations by query and offset. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docupipe

## License

Apache-2.0
