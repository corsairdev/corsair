# @corsair-dev/egnyte

Manage Egnyte files, folders, links, metadata, users, and workflows.

## Install

```bash
pnpm add @corsair-dev/egnyte
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ai.agentsAsk.create` | `egnyte.api.ai.agentsAsk.create` | `destructive` | Ask a question to an agent. |
| `ai.agentsAsk.getStatus` | `egnyte.api.ai.agentsAsk.getStatus` | `read` | Get agent execution status. |
| `ai.agentsList.list` | `egnyte.api.ai.agentsList.list` | `read` | List agents (GET /pubapi/v1/ai/agents/list). |
| `ai.assistant.getStatus` | `egnyte.api.ai.assistant.getStatus` | `read` | Get AI Assistant execution status. |
| `ai.assistantAsk.create` | `egnyte.api.ai.assistantAsk.create` | `destructive` | Ask AI Assistant a question (async). |
| `ai.documentAsk.create` | `egnyte.api.ai.documentAsk.create` | `destructive` | Ask a question about a document. |
| `ai.documentSummary.create` | `egnyte.api.ai.documentSummary.create` | `destructive` | Summarize a document. |
| `audit.etmf.create` | `egnyte.api.audit.etmf.create` | `write` | Create eTMF Audit Report. |
| `audit.files.create` | `egnyte.api.audit.files.create` | `write` | Create File Audit Report. |
| `audit.get` | `egnyte.api.audit.get` | `read` | Retrieve Audit Report. |
| `audit.groups.create` | `egnyte.api.audit.groups.create` | `destructive` | Create Group Provisioning Audit Report. |
| `audit.jobs.get` | `egnyte.api.audit.jobs.get` | `read` | Check Audit Report Generation Status. |
| `audit.logins.create` | `egnyte.api.audit.logins.create` | `write` | Create Login Audit Report. |
| `audit.permissions.create` | `egnyte.api.audit.permissions.create` | `write` | Create Permissions Audit Report. |
| `audit.qualityDocs.create` | `egnyte.api.audit.qualityDocs.create` | `write` | Create Quality Docs Audit Report. |
| `audit.qualityDocsCategories.create` | `egnyte.api.audit.qualityDocsCategories.create` | `write` | Create Quality Docs Categories Audit Report. |
| `audit.qualityDocsCourses.create` | `egnyte.api.audit.qualityDocsCourses.create` | `write` | Create Quality Docs Courses Audit Report. |
| `audit.snapshotRestore.create` | `egnyte.api.audit.snapshotRestore.create` | `write` | Create Snapshot Restore Audit Report. |
| `audit.stream` | `egnyte.api.audit.stream` | `read` | Retrieve Audit Events (stream via GET). |
| `audit.streamFiltered` | `egnyte.api.audit.streamFiltered` | `read` | Retrieve Audit Events (stream via POST). |
| `audit.uploadRequests.create` | `egnyte.api.audit.uploadRequests.create` | `destructive` | Create Upload Requests Audit Report. |
| `audit.users.create` | `egnyte.api.audit.users.create` | `destructive` | Create User Provisioning Audit Report. |
| `audit.workflows.create` | `egnyte.api.audit.workflows.create` | `destructive` | Create Workflow Audit Report. |
| `audit.workflowTemplates.create` | `egnyte.api.audit.workflowTemplates.create` | `write` | Create Workflow Templates Audit Report. |
| `audit.workgroupSettings.create` | `egnyte.api.audit.workgroupSettings.create` | `write` | Create Configuration Settings Audit Report. |
| `bookmarks.create` | `egnyte.api.bookmarks.create` | `write` | Create Bookmark (POST /pubapi/v1/bookmarks). |
| `bookmarks.delete` | `egnyte.api.bookmarks.delete` | `destructive` | Delete Bookmark (DELETE /pubapi/v1/bookmarks/{id}). |
| `bookmarks.get` | `egnyte.api.bookmarks.get` | `read` | Get Bookmark by ID (GET /pubapi/v1/bookmarks/{id}). |
| `bookmarks.list` | `egnyte.api.bookmarks.list` | `read` | List Bookmarks (GET /pubapi/v1/bookmarks). |
| `controlledDocs.assignments.import` | `egnyte.api.controlledDocs.assignments.import` | `write` | Import Training Assignments. |
| `controlledDocs.documents.import` | `egnyte.api.controlledDocs.documents.import` | `write` | Import a Document (POST /pubapi/v1/controlled-docs/documents/import). |
| `documentPortal.settings.get` | `egnyte.api.documentPortal.settings.get` | `read` | Get Document Portal Settings. |
| `documentPortal.workspaces.create` | `egnyte.api.documentPortal.workspaces.create` | `write` | Create Workspace (POST /pubapi/v1/document-portal/workspaces). |
| `documentPortal.workspaces.list` | `egnyte.api.documentPortal.workspaces.list` | `read` | List Workspaces (GET /pubapi/v1/document-portal/workspaces). |
| `egnyteSign.signatureRequests.cancel` | `egnyte.api.egnyteSign.signatureRequests.cancel` | `destructive` | Cancel Signature Request. |
| `egnyteSign.signatureRequests.create` | `egnyte.api.egnyteSign.signatureRequests.create` | `destructive` | Create Signature Request. |
| `egnyteSign.signatureRequestsMyRequests.list` | `egnyte.api.egnyteSign.signatureRequestsMyRequests.list` | `read` | List Assigned Signature Requests. |
| `egnyteSign.signatureRequestsSentRequests.list` | `egnyte.api.egnyteSign.signatureRequestsSentRequests.list` | `read` | List Sent Signature Requests. |
| `egnyteSign.templates.get` | `egnyte.api.egnyteSign.templates.get` | `read` | Get Template Details. |
| `egnyteSign.templates.list` | `egnyte.api.egnyteSign.templates.list` | `read` | List Templates (GET /pubapi/v1/egnyte-sign/templates). |
| `etmf.studies.list` | `egnyte.api.etmf.studies.list` | `read` | List Studies (GET /pubapi/v1/etmf/studies). |
| `etmf.studiesArtifacts.list` | `egnyte.api.etmf.studiesArtifacts.list` | `read` | List Artifacts and Milestones. |
| `etmf.studiesDocuments.create` | `egnyte.api.etmf.studiesDocuments.create` | `write` | Add Documents (POST /pubapi/v1/etmf/studies/{studyId}/documents). |
| `etmf.studiesDocumentsListing.create` | `egnyte.api.etmf.studiesDocumentsListing.create` | `read` | List Documents (POST /pubapi/v1/etmf/studies/{studyId}/documents/listing). |
| `etmf.studiesFilingLevels.list` | `egnyte.api.etmf.studiesFilingLevels.list` | `read` | List Filing Levels (GET /pubapi/v1/etmf/studies/{studyId}/filing-levels). |
| `events.cursor.get` | `egnyte.api.events.cursor.get` | `read` | Get a cursor for the events stream. |
| `events.list` | `egnyte.api.events.list` | `read` | List events (version 1). |
| `events.listWithDetails` | `egnyte.api.events.listWithDetails` | `read` | List events (version 2). |
| `files.delete` | `egnyte.api.files.delete` | `destructive` | Delete a file or folder. |
| `files.deleteById` | `egnyte.api.files.deleteById` | `destructive` | Delete a file or folder by ID. |
| `files.download` | `egnyte.api.files.download` | `read` | Download file content by path. |
| `files.downloadById` | `egnyte.api.files.downloadById` | `read` | Download file content by file ID. |
| `files.get` | `egnyte.api.files.get` | `read` | Retrieve file or folder metadata. |
| `files.getById` | `egnyte.api.files.getById` | `read` | Retrieve file or folder metadata by ID. |
| `files.getFolderStats` | `egnyte.api.files.getFolderStats` | `read` | Get folder statistics by ID. |
| `files.perform` | `egnyte.api.files.perform` | `write` | Perform a file or folder operation. |
| `files.performById` | `egnyte.api.files.performById` | `write` | Perform a file or folder operation by ID. |
| `files.updateOptions` | `egnyte.api.files.updateOptions` | `write` | Modify folder options. |
| `files.upload` | `egnyte.api.files.upload` | `write` | Upload file content by path. |
| `files.uploadChunk` | `egnyte.api.files.uploadChunk` | `write` | Chunked upload by path. |
| `files.uploadChunkById` | `egnyte.api.files.uploadChunkById` | `write` | Chunked upload by file ID. |
| `fs.create` | `egnyte.api.fs.create` | `write` | Perform a file or folder operation (v2). |
| `fs.get` | `egnyte.api.fs.get` | `read` | Retrieve file or folder metadata (v2). |
| `fs.idsFileProperties.get` | `egnyte.api.fs.idsFileProperties.get` | `read` | Get metadata values for a file or file version. |
| `fs.idsFileProperties.replace` | `egnyte.api.fs.idsFileProperties.replace` | `write` | Set metadata values on a file or file version. |
| `fs.idsFolderProperties.get` | `egnyte.api.fs.idsFolderProperties.get` | `read` | Get metadata values for a folder. |
| `fs.idsFolderProperties.replace` | `egnyte.api.fs.idsFolderProperties.replace` | `write` | Set metadata values on a folder. |
| `fs.trash.create` | `egnyte.api.fs.trash.create` | `destructive` | Restore or Permanently Delete Items from Trash. |
| `fs.trash.list` | `egnyte.api.fs.trash.list` | `read` | List Trash Contents (v2). |
| `fs.trashTotalcount.get` | `egnyte.api.fs.trashTotalcount.get` | `read` | Get Trash Total Count. |
| `groups.create` | `egnyte.api.groups.create` | `destructive` | Create a group (POST /pubapi/v2/groups). |
| `groups.delete` | `egnyte.api.groups.delete` | `destructive` | Delete a group (DELETE /pubapi/v2/groups/{groupId}). |
| `groups.get` | `egnyte.api.groups.get` | `read` | Get group details (GET /pubapi/v2/groups/{groupId}). |
| `groups.list` | `egnyte.api.groups.list` | `read` | List groups (GET /pubapi/v2/groups). |
| `groups.replace` | `egnyte.api.groups.replace` | `destructive` | Update a group (PUT /pubapi/v2/groups/{groupId}). |
| `groups.update` | `egnyte.api.groups.update` | `destructive` | Partially update a group. |
| `hybridSearch.create` | `egnyte.api.hybridSearch.create` | `read` | Hybrid semantic and keyword search. |
| `insights.files.list` | `egnyte.api.insights.files.list` | `read` | List recently accessed files. |
| `links.create` | `egnyte.api.links.create` | `destructive` | Create a link (POST /pubapi/v1/links). |
| `links.createWithDetails` | `egnyte.api.links.createWithDetails` | `destructive` | Create a link (v2) (POST /pubapi/v2/links). |
| `links.delete` | `egnyte.api.links.delete` | `destructive` | Delete a link (DELETE /pubapi/v1/links/{linkId}). |
| `links.get` | `egnyte.api.links.get` | `read` | Get link details (GET /pubapi/v1/links/{linkId}). |
| `links.getDetails` | `egnyte.api.links.getDetails` | `read` | Get link details (v2). |
| `links.list` | `egnyte.api.links.list` | `read` | List links (v2) (GET /pubapi/v2/links). |
| `links.listIds` | `egnyte.api.links.listIds` | `read` | List links (GET /pubapi/v1/links). |
| `notes.create` | `egnyte.api.notes.create` | `write` | Add Comment (POST /pubapi/v1/notes). |
| `notes.deleteByNoteId` | `egnyte.api.notes.deleteByNoteId` | `destructive` | Delete a comment (DELETE /pubapi/v1/notes/{noteId}). |
| `notes.deleteByUUID` | `egnyte.api.notes.deleteByUUID` | `destructive` | Delete Comment (DELETE /pubapi/v1/notes/{UUID}). |
| `notes.getByNoteId` | `egnyte.api.notes.getByNoteId` | `read` | Get comment details. |
| `notes.getByUUID` | `egnyte.api.notes.getByUUID` | `read` | Show Comment (GET /pubapi/v1/notes/{UUID}). |
| `notes.list` | `egnyte.api.notes.list` | `read` | List Comments (GET /pubapi/v1/notes). |
| `perms.create` | `egnyte.api.perms.create` | `write` | Set Folder Permissions (v2). |
| `perms.get` | `egnyte.api.perms.get` | `read` | Get Folder Permissions (v2). |
| `perms.user.get` | `egnyte.api.perms.user.get` | `read` | Get Effective Permissions for a User. |
| `procore.companyProjects.list` | `egnyte.api.procore.companyProjects.list` | `read` | List Procore projects. |
| `procore.sync.create` | `egnyte.api.procore.sync.create` | `write` | Create sync project. |
| `procore.sync.delete` | `egnyte.api.procore.sync.delete` | `destructive` | Remove sync project. |
| `procore.sync.get` | `egnyte.api.procore.sync.get` | `read` | Synced project details. |
| `procore.sync.list` | `egnyte.api.procore.sync.list` | `read` | List synced projects. |
| `procore.sync.update` | `egnyte.api.procore.sync.update` | `write` | Update sync option (PATCH /pubapi/v1/procore/sync/{syncId}). |
| `projectFolders.create` | `egnyte.api.projectFolders.create` | `write` | Mark folder as project. |
| `projectFolders.get` | `egnyte.api.projectFolders.get` | `read` | Get project details. |
| `projectFolders.list` | `egnyte.api.projectFolders.list` | `read` | List all projects (GET /pubapi/v2/project-folders). |
| `properties.namespace.create` | `egnyte.api.properties.namespace.create` | `write` | Create a namespace (POST /pubapi/v1/properties/namespace). |
| `properties.namespace.delete` | `egnyte.api.properties.namespace.delete` | `destructive` | Delete a namespace (DELETE /pubapi/v1/properties/namespace/{namespaceName}). |
| `properties.namespace.get` | `egnyte.api.properties.namespace.get` | `read` | Get namespace keys (GET /pubapi/v1/properties/namespace/{namespaceName}). |
| `properties.namespace.list` | `egnyte.api.properties.namespace.list` | `read` | List namespaces (GET /pubapi/v1/properties/namespace). |
| `properties.namespace.update` | `egnyte.api.properties.namespace.update` | `write` | Update namespace attributes. |
| `properties.namespaceKeys.create` | `egnyte.api.properties.namespaceKeys.create` | `write` | Create a metadata key. |
| `properties.namespaceKeys.delete` | `egnyte.api.properties.namespaceKeys.delete` | `destructive` | Delete a metadata key. |
| `properties.namespaceKeys.update` | `egnyte.api.properties.namespaceKeys.update` | `write` | Update a metadata key. |
| `properties.namespaceKeysData.update` | `egnyte.api.properties.namespaceKeysData.update` | `write` | Delete data for a single key. |
| `properties.namespaceKeysData.updateMany` | `egnyte.api.properties.namespaceKeysData.updateMany` | `write` | Delete data for multiple keys. |
| `properties.projectTagCustomFields.create` | `egnyte.api.properties.projectTagCustomFields.create` | `write` | Create a custom field definition. |
| `properties.projectTagCustomFields.delete` | `egnyte.api.properties.projectTagCustomFields.delete` | `destructive` | Delete a custom field definition. |
| `properties.projectTagCustomFields.list` | `egnyte.api.properties.projectTagCustomFields.list` | `read` | List all custom field definitions. |
| `properties.projectTagCustomFields.update` | `egnyte.api.properties.projectTagCustomFields.update` | `write` | Update a custom field definition. |
| `properties.projectTagCustomFieldsData.update` | `egnyte.api.properties.projectTagCustomFieldsData.update` | `write` | Delete custom field definition data. |
| `scim.groups.create` | `egnyte.api.scim.groups.create` | `write` | Create group (POST /pubapi/scim/v2/Groups). |
| `scim.groups.get` | `egnyte.api.scim.groups.get` | `read` | Get group (GET /pubapi/scim/v2/Groups/{groupId}). |
| `scim.groups.replace` | `egnyte.api.scim.groups.replace` | `write` | Replace group (PUT /pubapi/scim/v2/Groups/{groupId}). |
| `scim.groups.update` | `egnyte.api.scim.groups.update` | `write` | Update group (PATCH /pubapi/scim/v2/Groups/{groupId}). |
| `scim.users.create` | `egnyte.api.scim.users.create` | `write` | Create user (POST /pubapi/scim/v2/Users). |
| `scim.users.get` | `egnyte.api.scim.users.get` | `read` | Get user (GET /pubapi/scim/v2/Users/{userId}). |
| `scim.users.replace` | `egnyte.api.scim.users.replace` | `write` | Replace user (PUT /pubapi/scim/v2/Users/{userId}). |
| `scim.users.update` | `egnyte.api.scim.users.update` | `write` | Update user (PATCH /pubapi/scim/v2/Users/{userId}). |
| `search.list` | `egnyte.api.search.list` | `read` | Search files and folders (v1). |
| `search.query` | `egnyte.api.search.query` | `read` | Search with custom metadata (v2). |
| `search.queryBasic` | `egnyte.api.search.queryBasic` | `read` | Search metadata (POST /pubapi/v1/search). |
| `sfdc.foldermap.get` | `egnyte.api.sfdc.foldermap.get` | `read` | Get folder mapping for a Salesforce record. |
| `uploadRequests.create` | `egnyte.api.uploadRequests.create` | `destructive` | Create Upload Request. |
| `uploadRequests.templates.list` | `egnyte.api.uploadRequests.templates.list` | `read` | List Templates (GET /pubapi/v1/upload-requests/templates). |
| `users.create` | `egnyte.api.users.create` | `destructive` | Create a user (POST /pubapi/v2/users). |
| `users.delete` | `egnyte.api.users.delete` | `destructive` | Delete a user (DELETE /pubapi/v2/users/{id}). |
| `users.get` | `egnyte.api.users.get` | `read` | Get a single user (GET /pubapi/v2/users/{id}). |
| `users.getCurrent` | `egnyte.api.users.getCurrent` | `read` | Get user information for a token. |
| `users.list` | `egnyte.api.users.list` | `read` | List users (GET /pubapi/v2/users). |
| `users.update` | `egnyte.api.users.update` | `destructive` | Update a user (PATCH /pubapi/v2/users/{id}). |
| `webhooks.create` | `egnyte.api.webhooks.create` | `write` | Register a webhook (POST /pubapi/v1/webhooks). |
| `webhooks.delete` | `egnyte.api.webhooks.delete` | `destructive` | Unregister a webhook. |
| `webhooks.get` | `egnyte.api.webhooks.get` | `read` | Get webhook details. |
| `webhooks.getStatus` | `egnyte.api.webhooks.getStatus` | `read` | Get webhook status (GET /pubapi/v1/webhooks/{webhookId}/status). |
| `webhooks.list` | `egnyte.api.webhooks.list` | `read` | List registered webhooks. |
| `webhooks.replace` | `egnyte.api.webhooks.replace` | `write` | Update a webhook (PUT /pubapi/v1/webhooks/{webhookId}). |
| `webhooks.setStatus` | `egnyte.api.webhooks.setStatus` | `write` | Set webhook status (POST /pubapi/v1/webhooks/{webhookId}/status). |
| `workflows.cancel` | `egnyte.api.workflows.cancel` | `destructive` | Cancel a workflow (POST /pubapi/v1/workflows/{workflowId}/cancel). |
| `workflows.create` | `egnyte.api.workflows.create` | `destructive` | Create a workflow (POST /pubapi/v1/workflows). |
| `workflows.get` | `egnyte.api.workflows.get` | `read` | Get workflow details. |
| `workflows.list` | `egnyte.api.workflows.list` | `read` | List workflows (GET /pubapi/v1/workflows). |
| `workflows.tasks.list` | `egnyte.api.workflows.tasks.list` | `read` | List tasks assigned to the current user. |
| `workflows.tasksCompletionSignal.create` | `egnyte.api.workflows.tasksCompletionSignal.create` | `destructive` | Send completion signal for a webhook task. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/egnyte

## License

Apache-2.0
