# @corsair-dev/signrequest

Create and send signature requests, track documents and audit events, and manage teams, templates and callbacks.

## Install

```bash
pnpm add @corsair-dev/signrequest
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auditEvents.list` | `signrequest.api.auditEvents.list` | `read` | Retrieve a list of AuditEvents. |
| `documentAttachments.create` | `signrequest.api.documentAttachments.create` | `write` | Create a Document Attachment. |
| `documentAttachments.get` | `signrequest.api.documentAttachments.get` | `read` | Retrieve a Document Attachment. |
| `documentAttachments.list` | `signrequest.api.documentAttachments.list` | `read` | Retrieve a list of Document Attachments. |
| `documents.create` | `signrequest.api.documents.create` | `write` | Create a Document. |
| `documents.delete` | `signrequest.api.documents.delete` | `destructive` | Delete a Document. |
| `documents.get` | `signrequest.api.documents.get` | `read` | Retrieve a Document. |
| `documents.list` | `signrequest.api.documents.list` | `read` | Retrieve a list of Documents. |
| `documentsSearch.list` | `signrequest.api.documentsSearch.list` | `read` | Search documents. |
| `events.get` | `signrequest.api.events.get` | `read` | Retrieve an Event. |
| `events.list` | `signrequest.api.events.list` | `read` | Retrieve a list of Events. |
| `signrequestQuickCreate.create` | `signrequest.api.signrequestQuickCreate.create` | `destructive` | Quick create a SignRequest. |
| `signrequests.cancelSignrequest` | `signrequest.api.signrequests.cancelSignrequest` | `destructive` | Cancel a SignRequest. |
| `signrequests.create` | `signrequest.api.signrequests.create` | `destructive` | Create a SignRequest. |
| `signrequests.forwardSigner` | `signrequest.api.signrequests.forwardSigner` | `destructive` | Forward a SignRequest to a different signer by email. |
| `signrequests.get` | `signrequest.api.signrequests.get` | `read` | Retrieve a SignRequest. |
| `signrequests.list` | `signrequest.api.signrequests.list` | `read` | Retrieve a list of SignRequests. |
| `signrequests.resendSignrequestEmail` | `signrequest.api.signrequests.resendSignrequestEmail` | `destructive` | Resend a SignRequest. |
| `teamMembers.get` | `signrequest.api.teamMembers.get` | `read` | Retrieve a Team Member. |
| `teamMembers.list` | `signrequest.api.teamMembers.list` | `read` | Retrieve a list of Team Members. |
| `teams.create` | `signrequest.api.teams.create` | `write` | Create a Team. |
| `teams.delete` | `signrequest.api.teams.delete` | `destructive` | Delete a Team. |
| `teams.get` | `signrequest.api.teams.get` | `read` | Retrieve a Team. |
| `teams.inviteMember` | `signrequest.api.teams.inviteMember` | `destructive` | Invite a Team Member. |
| `teams.list` | `signrequest.api.teams.list` | `read` | Retrieve a list of Teams. |
| `teams.partialUpdate` | `signrequest.api.teams.partialUpdate` | `write` | Update a Team. |
| `templates.get` | `signrequest.api.templates.get` | `read` | Retrieve a Template. |
| `templates.list` | `signrequest.api.templates.list` | `read` | Retrieve a list of Templates. |
| `webhooks.create` | `signrequest.api.webhooks.create` | `destructive` | Create a Webhook. |
| `webhooks.delete` | `signrequest.api.webhooks.delete` | `destructive` | Delete a Webhook. |
| `webhooks.get` | `signrequest.api.webhooks.get` | `read` | Retrieve a Webhook. |
| `webhooks.list` | `signrequest.api.webhooks.list` | `read` | Retrieve a list of Webhooks. |
| `webhooks.partialUpdate` | `signrequest.api.webhooks.partialUpdate` | `destructive` | Partially update a Webhook. |
| `webhooks.update` | `signrequest.api.webhooks.update` | `destructive` | Update a Webhook. |

## Auth

Store the SignRequest API token for each connected account.

## Webhooks

Handles 17 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/signrequest

## License

Apache-2.0
