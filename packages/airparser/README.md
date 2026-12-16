# @corsair-dev/airparser

Manage Airparser inboxes and extract structured data from documents.

## Install

```bash
pnpm add @corsair-dev/airparser
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `documents.get` | `airparser.api.documents.get` | `read` | Read the parsed webhook-style structure for one document. |
| `documents.getExtended` | `airparser.api.documents.getExtended` | `read` | Read document details, including the extracted and original text when available. |
| `documents.list` | `airparser.api.documents.list` | `read` | List documents in an inbox with optional date, text and status filters. |
| `documents.parse` | `airparser.api.documents.parse` | `destructive` | Upload a document and wait about a minute for extraction. The response indicates when the document is still processing. |
| `documents.upload` | `airparser.api.documents.upload` | `destructive` | Upload a document or ZIP archive for background parsing. The reply includes the tracking ID. |
| `inboxes.create` | `airparser.api.inboxes.create` | `write` | Create an inbox with a name and select its text or vision parsing engine. |
| `inboxes.delete` | `airparser.api.inboxes.delete` | `destructive` | Permanently remove the inbox and stop its document extraction. |
| `inboxes.get` | `airparser.api.inboxes.get` | `read` | Fetch the inbox configuration and its current extraction schema. |
| `inboxes.list` | `airparser.api.inboxes.list` | `read` | List the inboxes accessible to the current API key. |
| `schemas.clone` | `airparser.api.schemas.clone` | `write` | Copy one inbox’s extraction schema to the destination inbox. |
| `schemas.update` | `airparser.api.schemas.update` | `write` | Replace the inbox extraction fields for future document parsing. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/airparser

## License

Apache-2.0
