# @corsair-dev/zohosign

Zoho Sign API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohosign
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `zohosign.api.accounts.get` | `read` | Get the connected Zoho Sign account. |
| `documents.create` | `zohosign.api.documents.create` | `write` | Create a new document. |
| `documents.createSendingLink` | `zohosign.api.documents.createSendingLink` | `destructive` | Generate an embedded sending URL for a draft document. |
| `documents.createSigningLink` | `zohosign.api.documents.createSigningLink` | `destructive` | Generate a short-lived embedded signing URL. |
| `documents.delete` | `zohosign.api.documents.delete` | `destructive` | Deleting a document moves it to trash. |
| `documents.download` | `zohosign.api.documents.download` | `read` | Retrieve the downloadable PDF content. |
| `documents.downloadCertificate` | `zohosign.api.documents.downloadCertificate` | `read` | Retrieves the completion certificate. |
| `documents.downloadFile` | `zohosign.api.documents.downloadFile` | `read` | Retrieve the PDF content of a particular file. |
| `documents.extend` | `zohosign.api.documents.extend` | `write` | Extend document validity. |
| `documents.get` | `zohosign.api.documents.get` | `read` | Get details of particular document. |
| `documents.getFieldData` | `zohosign.api.documents.getFieldData` | `read` | Retrieve the filled field data for a particular document. |
| `documents.list` | `zohosign.api.documents.list` | `read` | Get the list of all the documents in your account. |
| `documents.markForCorrection` | `zohosign.api.documents.markForCorrection` | `write` | Correct document in Zoho Sign. |
| `documents.recall` | `zohosign.api.documents.recall` | `destructive` | Recall a document to cancel the signing process. |
| `documents.remind` | `zohosign.api.documents.remind` | `destructive` | Reminder is sent to the person who needs to sign. |
| `documents.send` | `zohosign.api.documents.send` | `destructive` | Send an existing document for signature. |
| `documents.update` | `zohosign.api.documents.update` | `write` | Update an existing document. |
| `documentTypes.create` | `zohosign.api.documentTypes.create` | `write` | Create a new document type. |
| `documentTypes.list` | `zohosign.api.documentTypes.list` | `read` | Find the document type. |
| `documentTypes.update` | `zohosign.api.documentTypes.update` | `write` | Update the existing document type. |
| `fieldTypes.list` | `zohosign.api.fieldTypes.list` | `read` | Retrieve all field types. |
| `folders.create` | `zohosign.api.folders.create` | `write` | Create a new folder. |
| `folders.list` | `zohosign.api.folders.list` | `read` | Fetch the list of folders in your account. |
| `signerGroups.create` | `zohosign.api.signerGroups.create` | `write` | Create a group of eligible signers. |
| `signerGroups.list` | `zohosign.api.signerGroups.list` | `read` | List signer groups, with an optional name filter. |
| `signerGroups.listRecipients` | `zohosign.api.signerGroups.listRecipients` | `read` | List the recipients in a signer group. |
| `signerGroups.update` | `zohosign.api.signerGroups.update` | `write` | Update a group of eligible signers. |
| `templates.create` | `zohosign.api.templates.create` | `write` | Create a template in Zoho Sign. |
| `templates.createEditingLink` | `zohosign.api.templates.createEditingLink` | `write` | Generate an embedded editing URL for a template. |
| `templates.delete` | `zohosign.api.templates.delete` | `destructive` | Delete a particular template. |
| `templates.get` | `zohosign.api.templates.get` | `read` | Get the details of particular template. |
| `templates.list` | `zohosign.api.templates.list` | `read` | Get the list of templates. |
| `templates.send` | `zohosign.api.templates.send` | `destructive` | Send an existing template for signing. |
| `templates.update` | `zohosign.api.templates.update` | `write` | Update an existing template. |
| `users.list` | `zohosign.api.users.list` | `read` | List users in the connected Zoho Sign account. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 8 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohosign

## License

Apache-2.0
