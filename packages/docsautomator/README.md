# @corsair-dev/docsautomator

Manage DocsAutomator automations, generate documents, and track signing sessions.

## Install

```bash
pnpm add @corsair-dev/docsautomator
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `automations.create` | `docsautomator.api.automations.create` | `write` | Creates a new automation with the specified data source and optional Google Doc template. PDF templates are uploaded through the DocsAutomator app. A new automation starts in test mode (`isPreview: true`): its documents are watermarked and free. To make live documents, switch it to live with `updateAutomation` and `{"isPreview": false}`. |
| `automations.delete` | `docsautomator.api.automations.delete` | `destructive` | Permanently deletes an automation and all its settings. This action cannot be undone. |
| `automations.duplicate` | `docsautomator.api.automations.duplicate` | `write` | Creates a copy of an existing automation with ' COPY' appended to the title. The copy starts in test mode (`isPreview: true`). |
| `automations.get` | `docsautomator.api.automations.get` | `read` | Retrieves a single automation by ID with full configuration details. |
| `automations.list` | `docsautomator.api.automations.list` | `read` | Retrieves all automations in the workspace with their configuration details. |
| `automations.update` | `docsautomator.api.automations.update` | `destructive` | Updates an existing automation's settings. Send only the settings you want to change. Settings you leave out keep their values. A text, number, true-or-false or list setting is replaced by the value you send. An object setting is merged: keys you send change, and keys you leave out stay. Some settings inside an object are always replaced whole; their descriptions say so. `GET /automation` returns every setting with its current value. |
| `documents.create` | `docsautomator.api.documents.create` | `destructive` | Triggers document generation from an automation template (Google Doc or PDF). Supports sync mode (waits for result) and async mode (returns a job ID for polling). The response includes PDF and optional Google Doc URLs. When the automation has e-signatures enabled and the template contains e-sign placeholders, a signing session is automatically created and included in the response. |
| `documents.getJob` | `docsautomator.api.documents.getJob` | `read` | Check the status of an async document creation job. Poll this endpoint after receiving a `jobId` from `POST /createDocument` with `async: true`. Progress values: 10% (queued) → 20% (fetching data) → 30% (processing template) → 40% (generating PDF) → 100% (complete). |
| `documents.getQueueStats` | `docsautomator.api.documents.getQueueStats` | `read` | Returns the number of your workspace's document generation jobs in each state. Every count covers your workspace only. The queue keeps completed jobs for a few hours and failed jobs for 7 days, so older jobs are not counted. |
| `email.sendTest` | `docsautomator.api.email.sendTest` | `destructive` | Sends a test email with a sample PDF attachment to verify your email configuration. Rate limited to 25 emails per hour per automation. |
| `signing.cancel` | `docsautomator.api.signing.cancel` | `destructive` | Cancels an active signing session. Cannot cancel sessions that are already completed. |
| `signing.get` | `docsautomator.api.signing.get` | `read` | Returns comprehensive signing session information including signer statuses, e-sign fields with positions, document hashes, and completion timestamps. |
| `signing.getAudit` | `docsautomator.api.signing.getAudit` | `read` | Returns the complete chronological audit trail for a signing session, including all events like invitations, views, signatures, and completions. |
| `signing.list` | `docsautomator.api.signing.list` | `read` | Retrieves signing sessions with optional filtering by status or signer email. Returns paginated results. |
| `signing.resend` | `docsautomator.api.signing.resend` | `destructive` | Resends the signing invitation email to a specific signer. Useful when the original email was missed or expired. |
| `templates.duplicate` | `docsautomator.api.templates.duplicate` | `write` | Creates a copy of the Google Doc template associated with an automation. The new template is saved to your Google Drive. |
| `templates.listPlaceholders` | `docsautomator.api.templates.listPlaceholders` | `read` | Extracts and returns all placeholders from the automation's Google Doc template. Placeholders are grouped into `main` (top-level) and line item groups (`line_items_1`, `line_items_2`, etc.). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docsautomator

## License

Apache-2.0
