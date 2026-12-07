# @corsair-dev/microsofttodo

Connect Microsoft To Do to Corsair with 56 operations.

## Install

```bash
pnpm add @corsair-dev/microsofttodo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.create` | `microsofttodo.api.attachments.create` | `write` | Create taskFileAttachment. |
| `attachments.createForUser` | `microsofttodo.api.attachments.createForUser` | `write` | Create new navigation property to attachments for users. |
| `attachments.createUploadSession` | `microsofttodo.api.attachments.createUploadSession` | `write` | Invoke action createUploadSession. |
| `attachments.createUploadSessionForUser` | `microsofttodo.api.attachments.createUploadSessionForUser` | `write` | Invoke action createUploadSession. |
| `attachments.delete` | `microsofttodo.api.attachments.delete` | `destructive` | Delete taskFileAttachment. |
| `attachments.deleteForUser` | `microsofttodo.api.attachments.deleteForUser` | `destructive` | Delete navigation property attachments for users. |
| `attachments.download` | `microsofttodo.api.attachments.download` | `read` | List taskFileAttachments. |
| `attachments.downloadForUser` | `microsofttodo.api.attachments.downloadForUser` | `read` | Get media content for the navigation property attachments from users. |
| `attachments.get` | `microsofttodo.api.attachments.get` | `read` | Get taskFileAttachment. |
| `attachments.getForUser` | `microsofttodo.api.attachments.getForUser` | `read` | Get attachments from users. |
| `attachments.list` | `microsofttodo.api.attachments.list` | `read` | List taskFileAttachments. |
| `attachments.listForUser` | `microsofttodo.api.attachments.listForUser` | `read` | Get attachments from users. |
| `checklistItems.create` | `microsofttodo.api.checklistItems.create` | `write` | Create checklistItem. |
| `checklistItems.createForUser` | `microsofttodo.api.checklistItems.createForUser` | `write` | Create new navigation property to checklistItems for users. |
| `checklistItems.delete` | `microsofttodo.api.checklistItems.delete` | `destructive` | Delete checklistItem. |
| `checklistItems.deleteForUser` | `microsofttodo.api.checklistItems.deleteForUser` | `destructive` | Delete navigation property checklistItems for users. |
| `checklistItems.get` | `microsofttodo.api.checklistItems.get` | `read` | Get checklistItem in Microsoft To Do using the documented API. |
| `checklistItems.getForUser` | `microsofttodo.api.checklistItems.getForUser` | `read` | Get checklistItems from users. |
| `checklistItems.list` | `microsofttodo.api.checklistItems.list` | `read` | List checklistItems in Microsoft To Do using the documented API. |
| `checklistItems.listForUser` | `microsofttodo.api.checklistItems.listForUser` | `read` | Get checklistItems from users. |
| `checklistItems.update` | `microsofttodo.api.checklistItems.update` | `write` | Update checklistItem. |
| `checklistItems.updateForUser` | `microsofttodo.api.checklistItems.updateForUser` | `write` | Update the navigation property checklistItems in users. |
| `linkedResources.create` | `microsofttodo.api.linkedResources.create` | `write` | Create linkedResource. |
| `linkedResources.createForUser` | `microsofttodo.api.linkedResources.createForUser` | `write` | Create new navigation property to linkedResources for users. |
| `linkedResources.delete` | `microsofttodo.api.linkedResources.delete` | `destructive` | Delete linkedResource. |
| `linkedResources.deleteForUser` | `microsofttodo.api.linkedResources.deleteForUser` | `destructive` | Delete navigation property linkedResources for users. |
| `linkedResources.get` | `microsofttodo.api.linkedResources.get` | `read` | Get linkedResource in Microsoft To Do using the documented API. |
| `linkedResources.getForUser` | `microsofttodo.api.linkedResources.getForUser` | `read` | Get linkedResources from users. |
| `linkedResources.list` | `microsofttodo.api.linkedResources.list` | `read` | List linkedResources. |
| `linkedResources.listForUser` | `microsofttodo.api.linkedResources.listForUser` | `read` | Get linkedResources from users. |
| `linkedResources.update` | `microsofttodo.api.linkedResources.update` | `write` | Update linkedResource. |
| `linkedResources.updateForUser` | `microsofttodo.api.linkedResources.updateForUser` | `write` | Update the navigation property linkedResources in users. |
| `lists.create` | `microsofttodo.api.lists.create` | `write` | Create todoTaskList in Microsoft To Do using the documented API. |
| `lists.createForUser` | `microsofttodo.api.lists.createForUser` | `write` | Create new navigation property to lists for users. |
| `lists.delete` | `microsofttodo.api.lists.delete` | `destructive` | Delete todoTaskList in Microsoft To Do using the documented API. |
| `lists.deleteForUser` | `microsofttodo.api.lists.deleteForUser` | `destructive` | Delete navigation property lists for users. |
| `lists.delta` | `microsofttodo.api.lists.delta` | `read` | Invoke function delta. |
| `lists.deltaForUser` | `microsofttodo.api.lists.deltaForUser` | `read` | Invoke function delta. |
| `lists.get` | `microsofttodo.api.lists.get` | `read` | Get todoTaskList in Microsoft To Do using the documented API. |
| `lists.getForUser` | `microsofttodo.api.lists.getForUser` | `read` | Get lists from users. |
| `lists.list` | `microsofttodo.api.lists.list` | `read` | List lists in Microsoft To Do using the documented API. |
| `lists.listForUser` | `microsofttodo.api.lists.listForUser` | `read` | Get lists from users. |
| `lists.update` | `microsofttodo.api.lists.update` | `write` | Update todoTaskList in Microsoft To Do using the documented API. |
| `lists.updateForUser` | `microsofttodo.api.lists.updateForUser` | `write` | Update the navigation property lists in users. |
| `tasks.create` | `microsofttodo.api.tasks.create` | `write` | Create todoTask in Microsoft To Do using the documented API. |
| `tasks.createForUser` | `microsofttodo.api.tasks.createForUser` | `write` | Create new navigation property to tasks for users. |
| `tasks.delete` | `microsofttodo.api.tasks.delete` | `destructive` | Delete todoTask in Microsoft To Do using the documented API. |
| `tasks.deleteForUser` | `microsofttodo.api.tasks.deleteForUser` | `destructive` | Delete navigation property tasks for users. |
| `tasks.delta` | `microsofttodo.api.tasks.delta` | `read` | Invoke function delta. |
| `tasks.deltaForUser` | `microsofttodo.api.tasks.deltaForUser` | `read` | Invoke function delta. |
| `tasks.get` | `microsofttodo.api.tasks.get` | `read` | Get todoTask in Microsoft To Do using the documented API. |
| `tasks.getForUser` | `microsofttodo.api.tasks.getForUser` | `read` | Get tasks from users. |
| `tasks.list` | `microsofttodo.api.tasks.list` | `read` | List tasks in Microsoft To Do using the documented API. |
| `tasks.listForUser` | `microsofttodo.api.tasks.listForUser` | `read` | Get tasks from users. |
| `tasks.update` | `microsofttodo.api.tasks.update` | `write` | Update todoTask in Microsoft To Do using the documented API. |
| `tasks.updateForUser` | `microsofttodo.api.tasks.updateForUser` | `write` | Update the navigation property tasks in users. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsofttodo

## License

Apache-2.0
