# @corsair-dev/frameio

Manage Frame.io V4 workspaces, projects, media, review shares and comments.

## Install

```bash
pnpm add @corsair-dev/frameio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountProjects.list` | `frameio.api.accountProjects.list` | `read` | List all projects the authenticated user has access to within the specified account. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `accounts.list` | `frameio.api.accounts.list` | `read` | List accounts for the current user. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `accountUserRoles.list` | `frameio.api.accountUserRoles.list` | `read` | List user roles for a given account. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `accountUserRoles.update` | `frameio.api.accountUserRoles.update` | `destructive` | Update user role for the account. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `actions.delete` | `frameio.api.actions.delete` | `destructive` | Delete a custom action. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `actions.get` | `frameio.api.actions.get` | `read` | Show custom action details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `actions.list` | `frameio.api.actions.list` | `read` | List actions in a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `actions.update` | `frameio.api.actions.update` | `destructive` | Update custom action details. Rate Limits: 10 calls per 1.00 minute(s) per account_user Changes the registered action and its delivery destination. |
| `assets.search` | `frameio.api.assets.search` | `read` | Search across assets, folders, and projects within an account. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `auditLogs.list` | `frameio.api.auditLogs.list` | `read` | List audit logs with filtering capabilities via query params. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `collections.get` | `frameio.api.collections.get` | `read` | Show collection details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `collections.list` | `frameio.api.collections.list` | `read` | List collections for a project. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `comments.create` | `frameio.api.comments.create` | `write` | Create a comment on a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `comments.delete` | `frameio.api.comments.delete` | `destructive` | Delete comment from an asset. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `comments.deleteAttachment` | `frameio.api.comments.deleteAttachment` | `destructive` | Delete an attachment from a comment. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `comments.get` | `frameio.api.comments.get` | `read` | Show a single comment on a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `comments.list` | `frameio.api.comments.list` | `read` | List comments on a given asset. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `comments.update` | `frameio.api.comments.update` | `write` | Update comment on given asset. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `files.bulkCopy` | `frameio.api.files.bulkCopy` | `write` | Copy a set of files to a single destination folder. Between 1 and 100 file IDs may be provided. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `files.bulkMove` | `frameio.api.files.bulkMove` | `write` | Move a set of files to a single destination folder. Between 1 and 100 file IDs may be provided. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `files.copy` | `frameio.api.files.copy` | `write` | Copy file. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `files.createRemoteUpload` | `frameio.api.files.createRemoteUpload` | `write` | Create new file under parent folder through remote upload. Rate Limits: 5 calls per 1 second(s) per account_user This asynchronously imports media into the workspace and uses the account’s storage allowance. |
| `files.delete` | `frameio.api.files.delete` | `destructive` | Delete file by ID. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `files.get` | `frameio.api.files.get` | `read` | Show file details. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download the file then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn't supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn't completed (i.e. the file's `status` is "uploaded" rather than "transcoded"), then the link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 10 calls per 1 second(s) per account_user. |
| `files.getUploadStatus` | `frameio.api.files.getUploadStatus` | `read` | Show file upload status details. Rate Limits: 5 calls per 1 second(s) per account_user. |
| `files.importFromCloud` | `frameio.api.files.importFromCloud` | `write` | Import a file from a storage location configured on the account. Rate Limits: 5 calls per 1 second(s) per account_user This asynchronously imports media into the workspace and uses the account’s storage allowance. |
| `files.list` | `frameio.api.files.list` | `read` | List files in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user. |
| `files.move` | `frameio.api.files.move` | `write` | Move file to a folder or version_stack. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `files.update` | `frameio.api.files.update` | `write` | Update file details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `folders.bulkCopy` | `frameio.api.folders.bulkCopy` | `write` | Copy a set of folders to a single destination folder. Between 1 and 100 folder IDs may be provided. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `folders.bulkMove` | `frameio.api.folders.bulkMove` | `write` | Move a set of folders to a single destination folder. Between 1 and 100 folder IDs may be provided. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `folders.copy` | `frameio.api.folders.copy` | `write` | Copy folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `folders.create` | `frameio.api.folders.create` | `write` | Create a new folder inside the given <i>folder_id</i> path param. Rate Limits: 3 calls per 1 second(s) per account_user. |
| `folders.delete` | `frameio.api.folders.delete` | `destructive` | Delete folder by id. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `folders.get` | `frameio.api.folders.get` | `read` | Show folder details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `folders.list` | `frameio.api.folders.list` | `read` | List folders in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user. |
| `folders.listChildren` | `frameio.api.folders.listChildren` | `read` | List the children in the given folder. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download files in the corresponding project, then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn't supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn't finished (i.e. the file's `status` is "uploaded" rather than "transcoded"), then the a media link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `folders.move` | `frameio.api.folders.move` | `write` | Move folder to a folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `folders.update` | `frameio.api.folders.update` | `write` | Update folder details. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `folderUserRoles.delete` | `frameio.api.folderUserRoles.delete` | `destructive` | Remove a user from a given folder. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `folderUserRoles.list` | `frameio.api.folderUserRoles.list` | `read` | List user roles for a given folder. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `folderUserRoles.update` | `frameio.api.folderUserRoles.update` | `destructive` | Update user roles for the given folder if the user is already added to the folder. If the user is not added to the folder, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `groups.addAdobeGroupToAccount` | `frameio.api.groups.addAdobeGroupToAccount` | `destructive` | Add an Adobe User Group to the account as an account user group. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `groups.addUsers` | `frameio.api.groups.addUsers` | `destructive` | Add one or more account users to a Frame-managed access group. Adding a user who is already a member is idempotent. If any user is invalid, the request is rejected. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `groups.create` | `frameio.api.groups.create` | `destructive` | Create group for the current account. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `groups.delete` | `frameio.api.groups.delete` | `destructive` | Delete a group. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `groups.get` | `frameio.api.groups.get` | `read` | Show group details. <br>Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `groups.list` | `frameio.api.groups.list` | `read` | List groups in account. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `groups.removeMember` | `frameio.api.groups.removeMember` | `destructive` | Remove a user from a group. Rate Limits: 200 calls per 1.00 minute(s) per account_user. |
| `groups.update` | `frameio.api.groups.update` | `destructive` | Update group details. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `invitedProjects.list` | `frameio.api.invitedProjects.list` | `read` | List projects that the current user has been invited to within the specified account, but does not have workspace-level access to. These are projects where the user has project-specific collaborator access without broader team/workspace permissions. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `metadata.bulkUpdate` | `frameio.api.metadata.bulkUpdate` | `write` | Update metadata values across multiple files. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `metadata.fieldDefinitions.create` | `frameio.api.metadata.fieldDefinitions.create` | `write` | Create account level field definitions. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `metadata.fieldDefinitions.delete` | `frameio.api.metadata.fieldDefinitions.delete` | `destructive` | Delete account level custom field definitions. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `metadata.fieldDefinitions.list` | `frameio.api.metadata.fieldDefinitions.list` | `read` | List account level field definitions. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `metadata.fieldDefinitions.update` | `frameio.api.metadata.fieldDefinitions.update` | `write` | Update account level custom field definitions. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `metadata.get` | `frameio.api.metadata.get` | `read` | Show the metadata of a file. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `projectGroupRoles.delete` | `frameio.api.projectGroupRoles.delete` | `destructive` | Removes an access group's role from a project, revoking access for all members of the group. Individual users who also have direct project roles will retain those roles. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `projectGroupRoles.list` | `frameio.api.projectGroupRoles.list` | `read` | List the access groups assigned to a project, along with each group's role on the project. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `projectGroupRoles.update` | `frameio.api.projectGroupRoles.update` | `destructive` | Assigns an access group to a project with a specified role, granting all members of the group that role on the project. If the group is already assigned, this updates the group's role. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `projects.create` | `frameio.api.projects.create` | `write` | Create project in a given workspace. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `projects.delete` | `frameio.api.projects.delete` | `destructive` | Delete a project. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `projects.get` | `frameio.api.projects.get` | `read` | Show project details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `projects.list` | `frameio.api.projects.list` | `read` | List projects in a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `projects.recentlyDeleted` | `frameio.api.projects.recentlyDeleted` | `read` | List all recently deleted assets (files, folders, and version stacks) in a project. Returns a flat list ordered by deletion time (most recent first). Rate Limits: 5 calls per 1 second(s) per account_user. |
| `projects.update` | `frameio.api.projects.update` | `write` | Update project details. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `projectUserRoles.delete` | `frameio.api.projectUserRoles.delete` | `destructive` | Remove a user from a given project. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `projectUserRoles.list` | `frameio.api.projectUserRoles.list` | `read` | List user roles for a given project. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `projectUserRoles.update` | `frameio.api.projectUserRoles.update` | `destructive` | Update user roles for the given project if the user is already added to the project. If the user is not added to the project, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.addAsset` | `frameio.api.shares.addAsset` | `destructive` | Add new asset share. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.addReviewers` | `frameio.api.shares.addReviewers` | `destructive` | For secure shares, adds the specified users as reviewers. For public shares, sends email notifications to the specified recipients. Supports four identifier types: `adobe_user_id`, `email`, `user_id`, and `share_list_id`. A request can only include one identifier type parameter. `email` is the only identifier able to add reviewers to a Share who don't have a Frame account member on the account where the Share belongs. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.create` | `frameio.api.shares.create` | `destructive` | Create share. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.delete` | `frameio.api.shares.delete` | `destructive` | Delete a share. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `shares.get` | `frameio.api.shares.get` | `read` | Show a single Share. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `shares.list` | `frameio.api.shares.list` | `read` | List shares on a project. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `shares.listActivities` | `frameio.api.shares.listActivities` | `read` | List all activity events for a share. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `shares.listAssets` | `frameio.api.shares.listAssets` | `read` | List the assets included in a share as a recursively flat list. The response includes every direct member of the share's collection (files, folders, and version stacks), plus every descendant of any shared folder or version stack — expanded into its own row in the flat list. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `shares.listReviewers` | `frameio.api.shares.listReviewers` | `read` | List share reviewers. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.removeAsset` | `frameio.api.shares.removeAsset` | `destructive` | Remove an asset currently in the share from that share. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.removeReviewers` | `frameio.api.shares.removeReviewers` | `destructive` | Removes reviewers from secure Share by three identifier types: `adobe_user_id`, `email`, and `user_id`. A request can only include one identifier type parameter. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `shares.update` | `frameio.api.shares.update` | `destructive` | Update share. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `users.me` | `frameio.api.users.me` | `read` | Inspect details of the user associated with the bearer token. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `versionStacks.copy` | `frameio.api.versionStacks.copy` | `write` | Copy version stack. Rate Limits: 10 calls per 1.00 minute(s) per account_user<br><br> Currently, copying version stacks between Adobe storage backed projects is not supported. Copying individual files within a version stack and then restacking them is currently the supported method for copying version stacks for these projects. |
| `versionStacks.create` | `frameio.api.versionStacks.create` | `write` | Create a new Version Stack under the parent folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `versionStacks.get` | `frameio.api.versionStacks.get` | `read` | Show version stack details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `versionStacks.list` | `frameio.api.versionStacks.list` | `read` | List version stacks in a given folder. Rate Limits: 5 calls per 1 second(s) per account_user. |
| `versionStacks.listChildren` | `frameio.api.versionStacks.listChildren` | `read` | List the children (files) in a given version stack. Use the `include` query parameter to selectively include additional properties in the response. Note: if you include `media_links.original` and the user does not have permission to download files in the corresponding project, then this endpoint will respond with a `403 Forbidden` error. If the content is inaccessible because watermarking is required for this user and isn't supported by the requested media_links, then the request will succeed but the unsupported media links will be set to null. Similarly, if a requested transcode link does not exist for a particular file (e.g. including `media_links.video_h264_180` on a static image file) or transoding process hasn't finished (i.e. the file's `status` is "uploaded" rather than "transcoded"), then the a media link will also be set to null in the response payload. In short, the client must handle null media links gracefully. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `versionStacks.move` | `frameio.api.versionStacks.move` | `write` | Move version stack to a folder. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `versionStacks.reorder` | `frameio.api.versionStacks.reorder` | `write` | Reorder version stack children. Returns HTTP 422 if the reorder cannot be applied. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `webhookSubscriptions.delete` | `frameio.api.webhookSubscriptions.delete` | `destructive` | Delete a webhook. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `webhookSubscriptions.get` | `frameio.api.webhookSubscriptions.get` | `read` | Show webhook details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `webhookSubscriptions.list` | `frameio.api.webhookSubscriptions.list` | `read` | List webhooks for the given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `webhookSubscriptions.update` | `frameio.api.webhookSubscriptions.update` | `destructive` | Update webhook details. Rate Limits: 10 calls per 1.00 minute(s) per account_user Changes the URL or delivery settings for future workspace events. |
| `workspaceGroupRoles.delete` | `frameio.api.workspaceGroupRoles.delete` | `destructive` | Removes an access group's role from a workspace, revoking access for all members of the group. Individual users who also have direct workspace roles will retain those roles. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `workspaceGroupRoles.update` | `frameio.api.workspaceGroupRoles.update` | `destructive` | Assigns an access group to a workspace with a specified role, granting all members of the group that role on the workspace. If the group is already assigned, this updates the group's role. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `workspaces.create` | `frameio.api.workspaces.create` | `write` | Create workspace from an account. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `workspaces.delete` | `frameio.api.workspaces.delete` | `destructive` | Delete workspace from account. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `workspaces.get` | `frameio.api.workspaces.get` | `read` | Show workspace details. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `workspaces.list` | `frameio.api.workspaces.list` | `read` | List workspaces for a given account. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `workspaces.update` | `frameio.api.workspaces.update` | `write` | Update a workspace. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |
| `workspaceUserRoles.delete` | `frameio.api.workspaceUserRoles.delete` | `destructive` | Remove a user from a given workspace. Rate Limits: 60 calls per 1.00 minute(s) per account_user. |
| `workspaceUserRoles.list` | `frameio.api.workspaceUserRoles.list` | `read` | List user roles for a given workspace. Rate Limits: 100 calls per 1.00 minute(s) per account_user. |
| `workspaceUserRoles.update` | `frameio.api.workspaceUserRoles.update` | `destructive` | Update user roles for the given workspace if the user is already added to the workspace. If the user is not added to the workspace, the user will be added with the given role. Rate Limits: 10 calls per 1.00 minute(s) per account_user. |

## Auth

Auth: API key, OAuth 2.0, Managed (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 30 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/frameio

## License

Apache-2.0
