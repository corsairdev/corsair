# @corsair-dev/eversign

Eversign plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/eversign
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bulkJobs.create` | `eversign.api.bulkJobs.create` | `destructive` | Create and send up to 250 documents from a template; each counts against the API quota and may bill overages. |
| `bulkJobs.get` | `eversign.api.bulkJobs.get` | `read` | Get a bulk job. |
| `bulkJobs.getStatus` | `eversign.api.bulkJobs.getStatus` | `read` | A bulk job's counts of completed, cancelled and in-progress documents. |
| `bulkJobs.list` | `eversign.api.bulkJobs.list` | `read` | List bulk jobs. |
| `bulkJobs.listDocuments` | `eversign.api.bulkJobs.listDocuments` | `read` | List a bulk job's documents. |
| `bulkSending.getBlankCsv` | `eversign.api.bulkSending.getBlankCsv` | `read` | A template's blank bulk-sending CSV (headers to fill). |
| `bulkSending.validateCsv` | `eversign.api.bulkSending.validateCsv` | `read` | Check a filled bulk-sending CSV; returns the rows for bulkJobs.create or the problems. |
| `businessEmails.create` | `eversign.api.businessEmails.create` | `write` | Add a custom requester email address (unverified until confirmed). |
| `businessEmails.delete` | `eversign.api.businessEmails.delete` | `destructive` | Remove a business email. |
| `businessEmails.get` | `eversign.api.businessEmails.get` | `read` | Get a business email. |
| `businessEmails.list` | `eversign.api.businessEmails.list` | `read` | List business emails (custom requester addresses) and whether they are verified. |
| `businessEmails.sendVerification` | `eversign.api.businessEmails.sendVerification` | `destructive` | Email a verification code to a business email address. |
| `businessEmails.verify` | `eversign.api.businessEmails.verify` | `write` | Submit the verification code from that email. |
| `businesses.list` | `eversign.api.businesses.list` | `read` | List the businesses on the account. |
| `documents.auditLog` | `eversign.api.documents.auditLog` | `read` | A document's audit log, oldest event first. |
| `documents.cancel` | `eversign.api.documents.cancel` | `destructive` | Cancel a pending document; signers can no longer sign it. |
| `documents.create` | `eversign.api.documents.create` | `destructive` | Create a document and send it to its signers by email (unless isDraft, or embeddedSigningEnabled without deliverEmail). Sandbox mode makes it a non-binding test; production documents count against the plan quota. |
| `documents.delete` | `eversign.api.documents.delete` | `destructive` | Delete a document or template for good. Cancel a pending one and trash a completed or draft one first. |
| `documents.downloadFinal` | `eversign.api.documents.downloadFinal` | `read` | Download the signed PDF, optionally with the audit trail, or only its URL. Fails until the document is completed. |
| `documents.downloadOriginal` | `eversign.api.documents.downloadOriginal` | `read` | Download the original PDF. |
| `documents.get` | `eversign.api.documents.get` | `read` | Get a document or template: status, signers (with embedded signing URLs), files, fields and log. |
| `documents.list` | `eversign.api.documents.list` | `read` | List documents by status: all, my_action_required, waiting_for_others, completed, drafts or cancelled. |
| `documents.reassignSigner` | `eversign.api.documents.reassignSigner` | `destructive` | Replace a signer; the owner, the old and the new signer are emailed. |
| `documents.sendReminder` | `eversign.api.documents.sendReminder` | `destructive` | Email a signer a reminder. |
| `documents.trash` | `eversign.api.documents.trash` | `destructive` | Move a document or template to the trash. |
| `documents.useTemplate` | `eversign.api.documents.useTemplate` | `destructive` | Create a document from a template and send it to the signers given for its roles. |
| `files.upload` | `eversign.api.files.upload` | `write` | Upload a file; its file_id can be used in documents for 30 days. |
| `templates.create` | `eversign.api.templates.create` | `write` | Create a template with signer roles and fields. |
| `templates.list` | `eversign.api.templates.list` | `read` | List templates, archived templates or drafts. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 13 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/eversign

## License

Apache-2.0
