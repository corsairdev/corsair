# @corsair-dev/veevavault

Query Veeva Vault and manage documents, binders, object records, and workflows.

## Install

```bash
pnpm add @corsair-dev/veevavault
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getDomain` | `veevavault.api.account.getDomain` | `read` | Retrieve Domain Information. |
| `account.getVault` | `veevavault.api.account.getVault` | `read` | Retrieve Vault Information. |
| `account.listDomains` | `veevavault.api.account.listDomains` | `read` | List the domains available to the authenticated Vault user. |
| `account.listVersions` | `veevavault.api.account.listVersions` | `read` | Retrieve API Versions. |
| `attachments.create` | `veevavault.api.attachments.create` | `write` | Create Document Attachment. |
| `attachments.delete` | `veevavault.api.attachments.delete` | `destructive` | Delete Single Document Attachment. |
| `attachments.download` | `veevavault.api.attachments.download` | `read` | Download Document Attachment. Returns up to 25 MiB of file content. |
| `attachments.get` | `veevavault.api.attachments.get` | `read` | Retrieve Document Attachment Metadata. |
| `attachments.list` | `veevavault.api.attachments.list` | `read` | Retrieve Document Attachments. |
| `attachments.listForVersion` | `veevavault.api.attachments.listForVersion` | `read` | Retrieve Document Version Attachments. |
| `attachments.update` | `veevavault.api.attachments.update` | `write` | Update Document Attachment Description. |
| `binders.create` | `veevavault.api.binders.create` | `write` | Create a Vault binder with the selected document type and lifecycle. |
| `binders.delete` | `veevavault.api.binders.delete` | `destructive` | Delete the binder identified by its Vault ID. |
| `binders.get` | `veevavault.api.binders.get` | `read` | Read the binder metadata for the requested Vault ID. |
| `binders.getVersion` | `veevavault.api.binders.getVersion` | `read` | Retrieve Binder Version. |
| `binders.listVersions` | `veevavault.api.binders.listVersions` | `read` | Retrieve All Binder Versions. |
| `binders.update` | `veevavault.api.binders.update` | `write` | Update fields on the latest version of a Vault binder. |
| `documents.create` | `veevavault.api.documents.create` | `write` | Create Single Document. |
| `documents.createVersion` | `veevavault.api.documents.createVersion` | `write` | Create Single Document Version. |
| `documents.delete` | `veevavault.api.documents.delete` | `destructive` | Delete Single Document. |
| `documents.deleteVersion` | `veevavault.api.documents.deleteVersion` | `destructive` | Delete Single Document Version. |
| `documents.download` | `veevavault.api.documents.download` | `read` | Download Document File. Returns up to 25 MiB of file content. |
| `documents.downloadThumbnail` | `veevavault.api.documents.downloadThumbnail` | `read` | Download Document Version Thumbnail File. Returns up to 25 MiB of file content. |
| `documents.downloadVersion` | `veevavault.api.documents.downloadVersion` | `read` | Download Document Version File. Returns up to 25 MiB of file content. |
| `documents.get` | `veevavault.api.documents.get` | `read` | Read the latest metadata for a Vault document. |
| `documents.getLock` | `veevavault.api.documents.getLock` | `read` | Retrieve Document Lock. |
| `documents.getVersion` | `veevavault.api.documents.getVersion` | `read` | Retrieve Document Version. |
| `documents.getVersionText` | `veevavault.api.documents.getVersionText` | `read` | Retrieve Document Version Text. Returns up to 25 MiB of file content. |
| `documents.listDeleted` | `veevavault.api.documents.listDeleted` | `read` | Retrieve Deleted Document IDs. |
| `documents.listVersions` | `veevavault.api.documents.listVersions` | `read` | Retrieve Document Versions. |
| `documents.lock` | `veevavault.api.documents.lock` | `destructive` | Create Document Lock. |
| `documents.unlock` | `veevavault.api.documents.unlock` | `destructive` | Delete Document Lock. |
| `documents.update` | `veevavault.api.documents.update` | `write` | Update Single Document. |
| `documents.updateVersion` | `veevavault.api.documents.updateVersion` | `write` | Update Document Version. |
| `documentTypes.get` | `veevavault.api.documentTypes.get` | `read` | Retrieve Document Type. |
| `documentTypes.getClassification` | `veevavault.api.documentTypes.getClassification` | `read` | Retrieve Document Classification. |
| `documentTypes.getCommonFields` | `veevavault.api.documentTypes.getCommonFields` | `read` | Retrieve Common Document Fields. |
| `documentTypes.getSubtype` | `veevavault.api.documentTypes.getSubtype` | `read` | Retrieve Document Subtype. |
| `documentTypes.list` | `veevavault.api.documentTypes.list` | `read` | Retrieve All Document Types. |
| `documentTypes.listFields` | `veevavault.api.documentTypes.listFields` | `read` | Retrieve All Document Fields. |
| `jobs.cancel` | `veevavault.api.jobs.cancel` | `destructive` | Cancel the listed active Vault jobs. |
| `jobs.get` | `veevavault.api.jobs.get` | `read` | Retrieve Job Status. |
| `jobs.listHistories` | `veevavault.api.jobs.listHistories` | `read` | Retrieve Job Histories. |
| `jobs.listMonitors` | `veevavault.api.jobs.listMonitors` | `read` | Retrieve Job Monitors. |
| `jobs.listTasks` | `veevavault.api.jobs.listTasks` | `read` | Retrieve SDK Job Tasks. |
| `jobs.start` | `veevavault.api.jobs.start` | `destructive` | Start the requested Vault job definition now. |
| `objects.get` | `veevavault.api.objects.get` | `read` | Retrieve Object Metadata. |
| `objects.getField` | `veevavault.api.objects.getField` | `read` | Retrieve Object Field Metadata. |
| `objects.list` | `veevavault.api.objects.list` | `read` | Retrieve Object Collection. |
| `picklists.get` | `veevavault.api.picklists.get` | `read` | Retrieve Picklist Values. |
| `picklists.list` | `veevavault.api.picklists.list` | `read` | Retrieve All Picklists. |
| `query.getPage` | `veevavault.api.query.getPage` | `read` | Retrieve another page using the next_page or previous_page link returned by Vault. |
| `query.run` | `veevavault.api.query.run` | `read` | Submit a VQL query using a form-encoded request. |
| `recordAttachments.create` | `veevavault.api.recordAttachments.create` | `write` | Create Object Record Attachment. |
| `recordAttachments.delete` | `veevavault.api.recordAttachments.delete` | `destructive` | Delete Object Record Attachment. |
| `recordAttachments.download` | `veevavault.api.recordAttachments.download` | `read` | Download Object Record Attachment File. Returns up to 25 MiB of file content. |
| `recordAttachments.get` | `veevavault.api.recordAttachments.get` | `read` | Retrieve Object Record Attachment Metadata. |
| `recordAttachments.list` | `veevavault.api.recordAttachments.list` | `read` | Retrieve Object Record Attachments. |
| `recordAttachments.update` | `veevavault.api.recordAttachments.update` | `write` | Update Object Record Attachment Description. |
| `records.delete` | `veevavault.api.records.delete` | `destructive` | Delete Object Records. |
| `records.get` | `veevavault.api.records.get` | `read` | Retrieve Object Record. |
| `records.listDeleted` | `veevavault.api.records.listDeleted` | `read` | Retrieve Deleted Object Record ID. |
| `records.update` | `veevavault.api.records.update` | `write` | Update Object Records. |
| `records.upsert` | `veevavault.api.records.upsert` | `write` | Create & Upsert Object Records. |
| `renditions.download` | `veevavault.api.renditions.download` | `read` | Download Document Rendition File. Returns up to 25 MiB of file content. |
| `renditions.downloadVersion` | `veevavault.api.renditions.downloadVersion` | `read` | Download Document Version Rendition File. Returns up to 25 MiB of file content. |
| `renditions.list` | `veevavault.api.renditions.list` | `read` | Retrieve Document Renditions. |
| `renditions.listForVersion` | `veevavault.api.renditions.listForVersion` | `read` | Retrieve Document Version Renditions. |
| `users.get` | `veevavault.api.users.get` | `read` | Retrieve a Vault user by the user ID. |
| `users.getMetadata` | `veevavault.api.users.getMetadata` | `read` | Retrieve User Metadata. |
| `users.getMyPermissions` | `veevavault.api.users.getMyPermissions` | `read` | Retrieve My User Permissions. |
| `users.list` | `veevavault.api.users.list` | `read` | List Vault users, optionally filtered by membership. |
| `users.validate` | `veevavault.api.users.validate` | `read` | Validate Session User. |
| `workflows.get` | `veevavault.api.workflows.get` | `read` | Retrieve Workflow Details. |
| `workflows.getDocumentWorkflow` | `veevavault.api.workflows.getDocumentWorkflow` | `read` | Retrieve Document Workflow Details. |
| `workflows.getTask` | `veevavault.api.workflows.getTask` | `read` | Retrieve Workflow Task Details. |
| `workflows.list` | `veevavault.api.workflows.list` | `read` | List workflows visible to the authenticated Vault user. |
| `workflows.listDocumentWorkflows` | `veevavault.api.workflows.listDocumentWorkflows` | `read` | Retrieve All Document Workflows. |
| `workflows.listTasks` | `veevavault.api.workflows.listTasks` | `read` | Retrieve Workflow Tasks. |
| `workflows.startDocument` | `veevavault.api.workflows.startDocument` | `destructive` | Initiate Document Workflow. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/veevavault

## License

Apache-2.0
