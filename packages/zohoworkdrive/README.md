# @corsair-dev/zohoworkdrive

Zoho WorkDrive v1 file, folder, sharing, and team operations.

## Install

```bash
pnpm add @corsair-dev/zohoworkdrive
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.emptyMyFolderTrash` | `zohoworkdrive.api.actions.emptyMyFolderTrash` | `destructive` | Empty My Folders Trash. |
| `category.createTemplate` | `zohoworkdrive.api.category.createTemplate` | `write` | Create Category. |
| `category.files.deleteMany` | `zohoworkdrive.api.category.files.deleteMany` | `destructive` | Remove Template Category. |
| `category.files.list` | `zohoworkdrive.api.category.files.list` | `read` | Get all Templates in a Template Category. |
| `category.get` | `zohoworkdrive.api.category.get` | `read` | Get Category Info. |
| `category.update` | `zohoworkdrive.api.category.update` | `write` | Update category. |
| `category.updateTemplate` | `zohoworkdrive.api.category.updateTemplate` | `write` | Update Template Category. |
| `changes.get` | `zohoworkdrive.api.changes.get` | `read` | Get Start Token. |
| `changes.getListRecent` | `zohoworkdrive.api.changes.getListRecent` | `read` | Get list of Recent Changes. |
| `collections.create` | `zohoworkdrive.api.collections.create` | `write` | Create collections. |
| `collections.delete` | `zohoworkdrive.api.collections.delete` | `destructive` | Delete Collection. |
| `collections.get` | `zohoworkdrive.api.collections.get` | `read` | Get Collection Info. |
| `collections.submissions.list` | `zohoworkdrive.api.collections.submissions.list` | `read` | Get list of all Submissions. |
| `collections.update` | `zohoworkdrive.api.collections.update` | `write` | Update collections. |
| `comments.create` | `zohoworkdrive.api.comments.create` | `write` | Create Comments. |
| `comments.delete` | `zohoworkdrive.api.comments.delete` | `destructive` | Delete Comment. |
| `comments.get` | `zohoworkdrive.api.comments.get` | `read` | Get Comment Info. |
| `comments.update` | `zohoworkdrive.api.comments.update` | `write` | Update Comments. |
| `createzip.createZipFile` | `zohoworkdrive.api.createzip.createZipFile` | `write` | Create Multiple Files/Folders as ZIP. |
| `customFields.delete` | `zohoworkdrive.api.customFields.delete` | `destructive` | Delete Custom Field. |
| `customFields.update` | `zohoworkdrive.api.customFields.update` | `write` | Update Custom Field. |
| `customMetadata.createMultiple` | `zohoworkdrive.api.customMetadata.createMultiple` | `write` | Create custommetadata. |
| `customMetadata.delete` | `zohoworkdrive.api.customMetadata.delete` | `destructive` | Disassociate Files/Folders from Data Template. |
| `customMetadata.update` | `zohoworkdrive.api.customMetadata.update` | `write` | Update Values of Associated Files/Folders. |
| `dataTemplates.createCustomField` | `zohoworkdrive.api.dataTemplates.createCustomField` | `write` | Create Custom Field. |
| `dataTemplates.customFields.list` | `zohoworkdrive.api.dataTemplates.customFields.list` | `read` | Get List of Custom Fields. |
| `dataTemplates.delete` | `zohoworkdrive.api.dataTemplates.delete` | `destructive` | Delete Data Template. |
| `dataTemplates.update` | `zohoworkdrive.api.dataTemplates.update` | `write` | Update datatemplates. |
| `download.get` | `zohoworkdrive.api.download.get` | `read` | Download File Version. |
| `downloadprogress.downloadProgress` | `zohoworkdrive.api.downloadprogress.downloadProgress` | `read` | Multi Download Progress. |
| `files.breadcrumbs.list` | `zohoworkdrive.api.files.breadcrumbs.list` | `read` | Get File/Folder Breadcrumbs. |
| `files.comments.list` | `zohoworkdrive.api.files.comments.list` | `read` | Get File Comments. |
| `files.copyMultipleFolders` | `zohoworkdrive.api.files.copyMultipleFolders` | `write` | Copy Files Folders. |
| `files.createLink` | `zohoworkdrive.api.files.createLink` | `write` | Create Link file. |
| `files.createNative` | `zohoworkdrive.api.files.createNative` | `write` | Create Zoho format files. |
| `files.customMetadata.list` | `zohoworkdrive.api.files.customMetadata.list` | `read` | Get list of associated Data Templates. |
| `files.filequery.list` | `zohoworkdrive.api.files.filequery.list` | `read` | Get File Query. |
| `files.get` | `zohoworkdrive.api.files.get` | `read` | Fetch Files Folders. |
| `files.getList` | `zohoworkdrive.api.files.getList` | `read` | List Files/Folders inside a Folder. |
| `files.importToNative` | `zohoworkdrive.api.files.importToNative` | `write` | Convert File to Zoho Format. |
| `files.links.list` | `zohoworkdrive.api.files.links.list` | `read` | Get File/Folder External Share Links. |
| `files.listChildren` | `zohoworkdrive.api.files.listChildren` | `read` | List files and folders in a folder. |
| `files.permissions.list` | `zohoworkdrive.api.files.permissions.list` | `read` | Get Shared Users of File. |
| `files.previewinfo.list` | `zohoworkdrive.api.files.previewinfo.list` | `read` | Get Preview Meta Data. |
| `files.saveResourceAsTemplate` | `zohoworkdrive.api.files.saveResourceAsTemplate` | `write` | Save File as Template. |
| `files.startWorkflowForFolder` | `zohoworkdrive.api.files.startWorkflowForFolder` | `destructive` | Start workflow for a file/folder. |
| `files.statistics.list` | `zohoworkdrive.api.files.statistics.list` | `read` | Get File/Folder statistics. |
| `files.unZip` | `zohoworkdrive.api.files.unZip` | `write` | Unzip File. |
| `files.update` | `zohoworkdrive.api.files.update` | `write` | Update Files Folders. |
| `files.updateMany` | `zohoworkdrive.api.files.updateMany` | `write` | Update Files Folders. |
| `files.versions.list` | `zohoworkdrive.api.files.versions.list` | `read` | Get File Versions. |
| `files.workflowInstances.list` | `zohoworkdrive.api.files.workflowInstances.list` | `read` | Get Workflow Instances for a file/folder. |
| `fileSummaries.generateFileSummary` | `zohoworkdrive.api.fileSummaries.generateFileSummary` | `write` | Generate File Summary. |
| `fileSummaries.get` | `zohoworkdrive.api.fileSummaries.get` | `read` | Get File Summary. |
| `folders.create` | `zohoworkdrive.api.folders.create` | `write` | Create a folder. |
| `groupmembers.addMemberInGroup` | `zohoworkdrive.api.groupmembers.addMemberInGroup` | `write` | Add Multiple Members to Group. |
| `groupmembers.delete` | `zohoworkdrive.api.groupmembers.delete` | `destructive` | Remove Group Member. |
| `groupmembers.get` | `zohoworkdrive.api.groupmembers.get` | `read` | Get Group Member Info. |
| `groupmembers.update` | `zohoworkdrive.api.groupmembers.update` | `write` | Update Group Member Role. |
| `groups.create` | `zohoworkdrive.api.groups.create` | `write` | Create Group. |
| `groups.delete` | `zohoworkdrive.api.groups.delete` | `destructive` | Delete Group. |
| `groups.get` | `zohoworkdrive.api.groups.get` | `read` | Get Group Info. |
| `groups.groupmembers.list` | `zohoworkdrive.api.groups.groupmembers.list` | `read` | Get List of Group Members. |
| `groups.update` | `zohoworkdrive.api.groups.update` | `write` | Update Groups. |
| `labels.addResource` | `zohoworkdrive.api.labels.addResource` | `write` | Add Label to File/Folder. |
| `labels.create` | `zohoworkdrive.api.labels.create` | `write` | Create Label. |
| `labels.delete` | `zohoworkdrive.api.labels.delete` | `destructive` | Delete Label. |
| `labels.files.deleteMany` | `zohoworkdrive.api.labels.files.deleteMany` | `destructive` | Remove Label from File/Folder. |
| `labels.get` | `zohoworkdrive.api.labels.get` | `read` | Get Label. |
| `labels.update` | `zohoworkdrive.api.labels.update` | `write` | Update Labels. |
| `libraries.categories.list` | `zohoworkdrive.api.libraries.categories.list` | `read` | Get list of Categories. |
| `libraries.fetchPublic` | `zohoworkdrive.api.libraries.fetchPublic` | `read` | Get Public Templates Library ID. |
| `libraries.files.list` | `zohoworkdrive.api.libraries.files.list` | `read` | Get all Templates from a Template Library. |
| `libraries.get` | `zohoworkdrive.api.libraries.get` | `read` | Get Template Library Info. |
| `libraries.permissions.list` | `zohoworkdrive.api.libraries.permissions.list` | `read` | Get Template Library Permissions. |
| `libraries.update` | `zohoworkdrive.api.libraries.update` | `write` | Change Sort Type and Order. |
| `links.createExternalShare` | `zohoworkdrive.api.links.createExternalShare` | `destructive` | Create External Share. |
| `links.delete` | `zohoworkdrive.api.links.delete` | `destructive` | Revoke External Share Link. |
| `links.get` | `zohoworkdrive.api.links.get` | `read` | Get External Share Link Info. |
| `links.update` | `zohoworkdrive.api.links.update` | `destructive` | Update External Share. |
| `members.createTeamFolder` | `zohoworkdrive.api.members.createTeamFolder` | `write` | Create Team Folder Members. |
| `members.delete` | `zohoworkdrive.api.members.delete` | `destructive` | Delete Member from Team Folder. |
| `members.update` | `zohoworkdrive.api.members.update` | `write` | Update Member Role in Team Folder. |
| `multizip.multiDownload` | `zohoworkdrive.api.multizip.multiDownload` | `write` | Download Multiple Files/Folders as ZIP. |
| `myFolders.files.list` | `zohoworkdrive.api.myFolders.files.list` | `read` | Get Files in My Folders. |
| `myFolders.folders.list` | `zohoworkdrive.api.myFolders.folders.list` | `read` | Get Folders in My Folders. |
| `myFolders.links.list` | `zohoworkdrive.api.myFolders.links.list` | `read` | Get My Folders Links. |
| `myFolders.trashedfiles.list` | `zohoworkdrive.api.myFolders.trashedfiles.list` | `read` | Get Trashed Files in My Folders. |
| `permissions.createFilesFoldersShare` | `zohoworkdrive.api.permissions.createFilesFoldersShare` | `destructive` | Create Files Folders Share. |
| `permissions.delete` | `zohoworkdrive.api.permissions.delete` | `destructive` | Delete File/Folder Share Access. |
| `permissions.get` | `zohoworkdrive.api.permissions.get` | `read` | Get File/Folder Collaboration Info. |
| `permissions.update` | `zohoworkdrive.api.permissions.update` | `destructive` | Update Files Folders Share. |
| `resourceProperties.get` | `zohoworkdrive.api.resourceProperties.get` | `read` | Get File/Folder ResourceProperty. |
| `settings.update` | `zohoworkdrive.api.settings.update` | `write` | Enable File Conversion. |
| `settings.updateSettings` | `zohoworkdrive.api.settings.updateSettings` | `write` | Update settings. |
| `stream.chunkFileUpload` | `zohoworkdrive.api.stream.chunkFileUpload` | `write` | Large File Upload as Chunks. |
| `submissions.files.list` | `zohoworkdrive.api.submissions.files.list` | `read` | Get list of all user submissions. |
| `teamFolders.createTeamFolder` | `zohoworkdrive.api.teamFolders.createTeamFolder` | `write` | Create Team Folder. |
| `teamFolders.delete` | `zohoworkdrive.api.teamFolders.delete` | `destructive` | Delete Team Folder. |
| `teamFolders.files.list` | `zohoworkdrive.api.teamFolders.files.list` | `read` | Get Team Folder Files and Folders. |
| `teamFolders.folders.list` | `zohoworkdrive.api.teamFolders.folders.list` | `read` | Get list of Sub Folders. |
| `teamFolders.get` | `zohoworkdrive.api.teamFolders.get` | `read` | Get Team Folder Info. |
| `teamFolders.links.list` | `zohoworkdrive.api.teamFolders.links.list` | `read` | Get Team Folder Links. |
| `teamFolders.members.list` | `zohoworkdrive.api.teamFolders.members.list` | `read` | Get Team Folder Members. |
| `teamFolders.mydrafts.list` | `zohoworkdrive.api.teamFolders.mydrafts.list` | `read` | Get Team Folder MyDraft Files. |
| `teamFolders.settings.list` | `zohoworkdrive.api.teamFolders.settings.list` | `read` | Get Team Folder Settings. |
| `teamFolders.trashedfiles.list` | `zohoworkdrive.api.teamFolders.trashedfiles.list` | `read` | Get Team Folder Trashed Files. |
| `teamFolders.unreadfiles.list` | `zohoworkdrive.api.teamFolders.unreadfiles.list` | `read` | Get Team Folder Unread Files. |
| `teamFolders.update` | `zohoworkdrive.api.teamFolders.update` | `write` | Update Team Folder. |
| `teams.collections.list` | `zohoworkdrive.api.teams.collections.list` | `read` | Get list of all Collection links. |
| `teams.createDataTemplate` | `zohoworkdrive.api.teams.createDataTemplate` | `write` | Create Data Template. |
| `teams.currentuser.list` | `zohoworkdrive.api.teams.currentuser.list` | `read` | Get Current Team Member. |
| `teams.dataTemplates.list` | `zohoworkdrive.api.teams.dataTemplates.list` | `read` | Get List of Data Templates in a Team. |
| `teams.get` | `zohoworkdrive.api.teams.get` | `read` | Get Team Info. |
| `teams.groups.list` | `zohoworkdrive.api.teams.groups.list` | `read` | Get Groups in a Team. |
| `teams.libraries.list` | `zohoworkdrive.api.teams.libraries.list` | `read` | Get Org Templates Library ID. |
| `teams.list` | `zohoworkdrive.api.teams.list` | `read` | Get All Teams of User. |
| `teams.records.list` | `zohoworkdrive.api.teams.records.list` | `read` | Search Records. |
| `teams.settings.list` | `zohoworkdrive.api.teams.settings.list` | `read` | Get Team Settings. |
| `teams.teamFolders.list` | `zohoworkdrive.api.teams.teamFolders.list` | `read` | Get Team Folders in a Team. |
| `teams.update` | `zohoworkdrive.api.teams.update` | `write` | Update Teams. |
| `teams.users.list` | `zohoworkdrive.api.teams.users.list` | `read` | Get Team Members. |
| `teams.workflows.list` | `zohoworkdrive.api.teams.workflows.list` | `read` | Get All Workflows for a Team. |
| `transitions.workflowactions.list` | `zohoworkdrive.api.transitions.workflowactions.list` | `read` | Get Actions for a Transition. |
| `upload.newVersion` | `zohoworkdrive.api.upload.newVersion` | `write` | Upload New Version. |
| `uploadprogress.uploadStatus` | `zohoworkdrive.api.uploadprogress.uploadStatus` | `read` | Upload Progress. |
| `uploadSessions.chunkRevisionUploadCommitSession` | `zohoworkdrive.api.uploadSessions.chunkRevisionUploadCommitSession` | `write` | Commit Session for Revision Upload. |
| `uploadSessions.chunkRevisionUploadCreateSession` | `zohoworkdrive.api.uploadSessions.chunkRevisionUploadCreateSession` | `write` | Create Session for Revision Upload. |
| `uploadSessions.chunkUploadCommitSession` | `zohoworkdrive.api.uploadSessions.chunkUploadCommitSession` | `write` | Commit Session (Normal Upload). |
| `uploadSessions.chunkUploadCreateSession` | `zohoworkdrive.api.uploadSessions.chunkUploadCreateSession` | `write` | Create Session (Normal Upload). |
| `uploadSessions.chunkUploadStatus` | `zohoworkdrive.api.uploadSessions.chunkUploadStatus` | `read` | Upload Session Progress. |
| `users.collaborators.list` | `zohoworkdrive.api.users.collaborators.list` | `read` | Get Team Member Collaborators. |
| `users.favoritedfiles.list` | `zohoworkdrive.api.users.favoritedfiles.list` | `read` | Get Favorited Files. |
| `users.get` | `zohoworkdrive.api.users.get` | `read` | Get Team Member Info. |
| `users.groups.list` | `zohoworkdrive.api.users.groups.list` | `read` | Get Team Member's Groups. |
| `users.incomingfiles.list` | `zohoworkdrive.api.users.incomingfiles.list` | `read` | Get Files in Shared with Me. |
| `users.incomingfolders.list` | `zohoworkdrive.api.users.incomingfolders.list` | `read` | Get Folders in Shared with Me. |
| `users.inviteNew` | `zohoworkdrive.api.users.inviteNew` | `destructive` | Invite New Member to Team. |
| `users.labeledfiles.list` | `zohoworkdrive.api.users.labeledfiles.list` | `read` | Get Labeled Files. |
| `users.labels.list` | `zohoworkdrive.api.users.labels.list` | `read` | Get All Labels of the User. |
| `users.libraries.list` | `zohoworkdrive.api.users.libraries.list` | `read` | Get My Templates Library ID. |
| `users.me.list` | `zohoworkdrive.api.users.me.list` | `read` | Get User Info. |
| `users.myFolders.list` | `zohoworkdrive.api.users.myFolders.list` | `read` | Get My Folders Id. |
| `users.recentfiles.list` | `zohoworkdrive.api.users.recentfiles.list` | `read` | Get Recent Files. |
| `users.suggestedfiles.list` | `zohoworkdrive.api.users.suggestedfiles.list` | `read` | Get Suggested Files. |
| `users.update` | `zohoworkdrive.api.users.update` | `write` | Update users. |
| `users.workflowInstances.list` | `zohoworkdrive.api.users.workflowInstances.list` | `read` | Get Workflow Instances for a User. |
| `versions.delete` | `zohoworkdrive.api.versions.delete` | `destructive` | Delete Version. |
| `versions.restoreTo` | `zohoworkdrive.api.versions.restoreTo` | `write` | Restore as Top Version. |
| `workflowInstances.delete` | `zohoworkdrive.api.workflowInstances.delete` | `destructive` | Abort Workflow for a file/folder. |
| `workflowInstances.get` | `zohoworkdrive.api.workflowInstances.get` | `read` | Get Workflow Instance. |
| `workflowInstances.performTransitionForWorkflowInstance` | `zohoworkdrive.api.workflowInstances.performTransitionForWorkflowInstance` | `write` | Perform Transition for a Workflow Instance. |
| `workflowInstances.transitionusers.list` | `zohoworkdrive.api.workflowInstances.transitionusers.list` | `read` | Get Users for an Instance Transition. |
| `workflowInstances.workflowactions.list` | `zohoworkdrive.api.workflowInstances.workflowactions.list` | `read` | Get During Actions for an Instance Transition. |
| `workflows.workflowInstances.list` | `zohoworkdrive.api.workflows.workflowInstances.list` | `read` | Get Workflow Instances for a Workflow. |
| `zipprogress.zipProgressFile` | `zohoworkdrive.api.zipprogress.zipProgressFile` | `read` | Create ZIP Progress. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohoworkdrive

## License

Apache-2.0
