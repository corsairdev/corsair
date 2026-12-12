# @corsair-dev/eagledoc

Extract, classify and split documents with Eagle Doc, and manage client usage.

## Install

```bash
pnpm add @corsair-dev/eagledoc
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `businesses.list` | `eagledoc.api.businesses.list` | `read` | List businesses the personal key can access and the holder’s role. |
| `businessKeys.list` | `eagledoc.api.businessKeys.list` | `read` | List business API key metadata. Requires a personal administrator key. |
| `businessKeys.rename` | `eagledoc.api.businessKeys.rename` | `write` | Rename an existing business key without retrieving the credential. |
| `businessKeys.revoke` | `eagledoc.api.businessKeys.revoke` | `destructive` | Revoke the selected business API key. |
| `businessUsage.getBreakdown` | `eagledoc.api.businessUsage.getBreakdown` | `read` | Read pages, requests and billed credits by client for a billing period. |
| `businessUsage.getCurrent` | `eagledoc.api.businessUsage.getCurrent` | `read` | Read the business-wide current usage using the personal key and business ID. |
| `businessUsage.listMonths` | `eagledoc.api.businessUsage.listMonths` | `read` | Read the business-wide monthly usage using the personal key and business ID. |
| `businessUsage.listRequests` | `eagledoc.api.businessUsage.listRequests` | `read` | Read the business-wide logs usage using the personal key and business ID. |
| `clients.create` | `eagledoc.api.clients.create` | `write` | Create a client under the business for usage attribution. |
| `clients.delete` | `eagledoc.api.clients.delete` | `destructive` | Soft-delete the client while retaining its historical usage records. |
| `clients.list` | `eagledoc.api.clients.list` | `read` | List active client businesses. Requires a personal key with the member role or higher. |
| `clients.update` | `eagledoc.api.clients.update` | `destructive` | Change the client name, description or attribution reference. |
| `documents.classify` | `eagledoc.api.documents.classify` | `destructive` | Classify an uploaded document without requesting field extraction. Eagle Doc bills by page. |
| `documents.extract` | `eagledoc.api.documents.extract` | `destructive` | Classify the document and extract its fields using the v1 response. Eagle Doc bills by page. |
| `documents.extractSignatures` | `eagledoc.api.documents.extractSignatures` | `destructive` | Extract signature images from the supplied document. This uploads personally identifying material. |
| `documents.extractWithConfidence` | `eagledoc.api.documents.extractWithConfidence` | `destructive` | Extract structured fields and page coordinates with confidence scores. Eagle Doc bills by page. |
| `documents.split` | `eagledoc.api.documents.split` | `destructive` | Find document page ranges inside a multi-page upload, using one-based inclusive boundaries. |
| `finance.extract` | `eagledoc.api.finance.extract` | `destructive` | Classify and extract one receipt or invoice. Eagle Doc bills by page. |
| `invoices.extract` | `eagledoc.api.invoices.extract` | `destructive` | Extract invoice parties, dates, amounts, tax and lines. Eagle Doc bills by page. |
| `invoices.extractBase64` | `eagledoc.api.invoices.extractBase64` | `destructive` | Extract invoice fields from a base64-encoded request body. Eagle Doc bills by page. |
| `learning.addInstructions` | `eagledoc.api.learning.addInstructions` | `destructive` | Train future extraction using instructions and a corrected result. The overwrite flag replaces earlier learning. |
| `learning.submitCorrection` | `eagledoc.api.learning.submitCorrection` | `destructive` | Submit a document with its original and corrected extraction JSON to teach Eagle Doc. |
| `receipts.extract` | `eagledoc.api.receipts.extract` | `destructive` | Extract shop, totals, tax, and line items from a receipt. Eagle Doc bills by page. |
| `tasks.delete` | `eagledoc.api.tasks.delete` | `destructive` | Delete a document processing task and its saved results. |
| `tasks.get` | `eagledoc.api.tasks.get` | `read` | Read the state and results of a submitted document processing task. |
| `tasks.startDocuments` | `eagledoc.api.tasks.startDocuments` | `destructive` | Start an extraction task for a batch of documents. Each submitted page can count against the subscription quota. |
| `tasks.startFinance` | `eagledoc.api.tasks.startFinance` | `destructive` | Start a receipt or invoice extraction task. Each submitted page can count against the subscription quota. |
| `usage.getCurrent` | `eagledoc.api.usage.getCurrent` | `read` | Read quota and billed overage for the current subscription month. |
| `usage.listMonths` | `eagledoc.api.usage.listMonths` | `read` | Read usage and contract quota for past billing months. |
| `usage.listRequests` | `eagledoc.api.usage.listRequests` | `read` | Read the per-request page usage log in reverse time order. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eagledoc

## License

Apache-2.0
