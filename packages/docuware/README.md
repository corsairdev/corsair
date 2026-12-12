# @corsair-dev/docuware

Search, download, and manage document records in DocuWare file cabinets.

## Install

```bash
pnpm add @corsair-dev/docuware
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `annotations.list` | `docuware.api.annotations.list` | `read` | Read the annotation layers for the specified document. |
| `cabinets.countDocuments` | `docuware.api.cabinets.countDocuments` | `read` | Count documents through the specified search dialog. |
| `cabinets.get` | `docuware.api.cabinets.get` | `read` | Retrieve the file cabinet configuration and its available links. |
| `cabinets.list` | `docuware.api.cabinets.list` | `read` | List file cabinets and document trays visible to the user for the selected organization. |
| `dialogs.get` | `docuware.api.dialogs.get` | `read` | Retrieve the field definitions and metadata for a file cabinet dialog. |
| `dialogs.list` | `docuware.api.dialogs.list` | `read` | List file cabinet dialogs and optionally narrow them to a dialog type. |
| `documents.create` | `docuware.api.documents.create` | `write` | Store an index-only record in the file cabinet. |
| `documents.delete` | `docuware.api.documents.delete` | `destructive` | Remove a specified document from the file cabinet. |
| `documents.download` | `docuware.api.documents.download` | `read` | Download a document in its original file format or convert it to PDF. |
| `documents.get` | `docuware.api.documents.get` | `read` | Retrieve one document and the index field values it currently holds. |
| `documents.list` | `docuware.api.documents.list` | `read` | Retrieve a page of documents in the specified file cabinet. Use start and limit to page results. |
| `documents.search` | `docuware.api.documents.search` | `read` | Search for documents using a file cabinet search dialog and field conditions. |
| `documents.searchAcrossCabinets` | `docuware.api.documents.searchAcrossCabinets` | `read` | Search the primary cabinet and explicitly named additional cabinets in one query. |
| `documents.updateIndex` | `docuware.api.documents.updateIndex` | `write` | Set the specified document index values. |
| `groups.list` | `docuware.api.groups.list` | `read` | List organization groups and filter by active status or name. |
| `groups.listUsers` | `docuware.api.groups.listUsers` | `read` | List user records for members of the selected organization group. |
| `organizations.list` | `docuware.api.organizations.list` | `read` | List organizations available to the signed-in DocuWare user. |
| `roles.list` | `docuware.api.roles.list` | `read` | List organization roles and filter by active status, type, or name. |
| `roles.listUsers` | `docuware.api.roles.listUsers` | `read` | List users granted a role, optionally including users granted it through groups. |
| `sections.delete` | `docuware.api.sections.delete` | `destructive` | Remove the selected section from its document. |
| `sections.download` | `docuware.api.sections.download` | `read` | Download the original bytes of a document section. |
| `sections.downloadThumbnail` | `docuware.api.sections.downloadThumbnail` | `read` | Download a raster thumbnail for a page in the specified section. |
| `sections.get` | `docuware.api.sections.get` | `read` | Read the metadata for a document section. |
| `sections.list` | `docuware.api.sections.list` | `read` | List the sections that belong to a specific document. |
| `stamps.list` | `docuware.api.stamps.list` | `read` | List stamps available in the selected file cabinet. |
| `users.get` | `docuware.api.users.get` | `read` | Look up the organization user with the specified ID. |
| `users.list` | `docuware.api.users.list` | `read` | List organization users and optionally filter by name or active status. |
| `users.listGroups` | `docuware.api.users.listGroups` | `read` | List groups containing a specified user. |
| `users.listRoles` | `docuware.api.users.listRoles` | `read` | List roles assigned to the named organization user. |
| `workflows.listDocumentHistory` | `docuware.api.workflows.listDocumentHistory` | `read` | List workflows associated with a document in a file cabinet. |
| `workflows.listInstanceHistory` | `docuware.api.workflows.listInstanceHistory` | `read` | Read the recorded steps for the specified workflow instance. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/docuware

## License

Apache-2.0
