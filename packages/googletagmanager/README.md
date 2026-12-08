# @corsair-dev/googletagmanager

Manage Tag Manager accounts and containers, edit workspace resources, and publish container versions.

## Install

```bash
pnpm add @corsair-dev/googletagmanager
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `googletagmanager.api.accounts.get` | `read` | Gets a GTM Account. |
| `accounts.list` | `googletagmanager.api.accounts.list` | `read` | Lists all GTM Accounts that a user has access to. |
| `accounts.update` | `googletagmanager.api.accounts.update` | `write` | Updates a GTM Account. |
| `builtInVariables.create` | `googletagmanager.api.builtInVariables.create` | `write` | Creates one or more GTM Built-In Variables. |
| `builtInVariables.delete` | `googletagmanager.api.builtInVariables.delete` | `destructive` | Deletes one or more GTM Built-In Variables. |
| `builtInVariables.list` | `googletagmanager.api.builtInVariables.list` | `read` | Lists all the enabled Built-In Variables of a GTM Container. |
| `builtInVariables.revert` | `googletagmanager.api.builtInVariables.revert` | `write` | Reverts changes to a GTM Built-In Variables in a GTM Workspace. |
| `clients.create` | `googletagmanager.api.clients.create` | `write` | Creates a GTM Client. |
| `clients.delete` | `googletagmanager.api.clients.delete` | `destructive` | Deletes a GTM Client. |
| `clients.get` | `googletagmanager.api.clients.get` | `read` | Gets a GTM Client. |
| `clients.list` | `googletagmanager.api.clients.list` | `read` | Lists all GTM Clients of a GTM container workspace. |
| `clients.revert` | `googletagmanager.api.clients.revert` | `write` | Reverts changes to a GTM Client in a GTM Workspace. |
| `clients.update` | `googletagmanager.api.clients.update` | `write` | Updates a GTM Client. |
| `containers.create` | `googletagmanager.api.containers.create` | `write` | Creates a Container. |
| `containers.delete` | `googletagmanager.api.containers.delete` | `destructive` | Deletes a Container. |
| `containers.get` | `googletagmanager.api.containers.get` | `read` | Gets a Container. |
| `containers.getSnippet` | `googletagmanager.api.containers.getSnippet` | `read` | Gets the tagging snippet for a Container. |
| `containers.list` | `googletagmanager.api.containers.list` | `read` | Lists all Containers that belongs to a GTM Account. |
| `containers.lookup` | `googletagmanager.api.containers.lookup` | `read` | Looks up a Container by destination ID or tag ID. |
| `containers.update` | `googletagmanager.api.containers.update` | `write` | Updates a Container. |
| `destinations.list` | `googletagmanager.api.destinations.list` | `read` | Lists all Destinations linked to a GTM Container. |
| `environments.create` | `googletagmanager.api.environments.create` | `write` | Creates a GTM Environment. |
| `environments.delete` | `googletagmanager.api.environments.delete` | `destructive` | Deletes a GTM Environment. |
| `environments.get` | `googletagmanager.api.environments.get` | `read` | Gets a GTM Environment. |
| `environments.list` | `googletagmanager.api.environments.list` | `read` | Lists all GTM Environments of a GTM Container. |
| `environments.reauthorize` | `googletagmanager.api.environments.reauthorize` | `destructive` | Re-generates the authorization code for a GTM Environment. |
| `environments.update` | `googletagmanager.api.environments.update` | `write` | Updates a GTM Environment. |
| `folders.create` | `googletagmanager.api.folders.create` | `write` | Creates a GTM Folder. |
| `folders.delete` | `googletagmanager.api.folders.delete` | `destructive` | Deletes a GTM Folder. |
| `folders.get` | `googletagmanager.api.folders.get` | `read` | Gets a GTM Folder. |
| `folders.list` | `googletagmanager.api.folders.list` | `read` | Lists all GTM Folders of a Container. |
| `folders.listEntities` | `googletagmanager.api.folders.listEntities` | `read` | List all entities in a GTM Folder. |
| `folders.moveEntities` | `googletagmanager.api.folders.moveEntities` | `write` | Moves entities to a GTM Folder. If {folder_id} in the request path equals 0, this will instead move entities out of the folder they currently belong to. |
| `folders.revert` | `googletagmanager.api.folders.revert` | `write` | Reverts changes to a GTM Folder in a GTM Workspace. |
| `folders.update` | `googletagmanager.api.folders.update` | `write` | Updates a GTM Folder. |
| `gtagConfig.create` | `googletagmanager.api.gtagConfig.create` | `write` | Creates a Google tag config. |
| `gtagConfig.delete` | `googletagmanager.api.gtagConfig.delete` | `destructive` | Deletes a Google tag config. |
| `gtagConfig.get` | `googletagmanager.api.gtagConfig.get` | `read` | Gets a Google tag config. |
| `gtagConfig.list` | `googletagmanager.api.gtagConfig.list` | `read` | Lists all Google tag configs in a Container. |
| `gtagConfig.update` | `googletagmanager.api.gtagConfig.update` | `write` | Updates a Google tag config. |
| `tags.create` | `googletagmanager.api.tags.create` | `write` | Creates a GTM Tag. |
| `tags.delete` | `googletagmanager.api.tags.delete` | `destructive` | Deletes a GTM Tag. |
| `tags.get` | `googletagmanager.api.tags.get` | `read` | Gets a GTM Tag. |
| `tags.list` | `googletagmanager.api.tags.list` | `read` | Lists all GTM Tags of a Container. |
| `tags.revert` | `googletagmanager.api.tags.revert` | `write` | Reverts changes to a GTM Tag in a GTM Workspace. |
| `tags.update` | `googletagmanager.api.tags.update` | `write` | Updates a GTM Tag. |
| `templates.create` | `googletagmanager.api.templates.create` | `write` | Creates a GTM Custom Template. |
| `templates.delete` | `googletagmanager.api.templates.delete` | `destructive` | Deletes a GTM Template. |
| `templates.get` | `googletagmanager.api.templates.get` | `read` | Gets a GTM Template. |
| `templates.importFromGallery` | `googletagmanager.api.templates.importFromGallery` | `write` | Imports a GTM Custom Template from Gallery. |
| `templates.list` | `googletagmanager.api.templates.list` | `read` | Lists all GTM Templates of a GTM container workspace. |
| `templates.revert` | `googletagmanager.api.templates.revert` | `write` | Reverts changes to a GTM Template in a GTM Workspace. |
| `templates.update` | `googletagmanager.api.templates.update` | `write` | Updates a GTM Template. |
| `transformations.create` | `googletagmanager.api.transformations.create` | `write` | Creates a GTM Transformation. |
| `transformations.delete` | `googletagmanager.api.transformations.delete` | `destructive` | Deletes a GTM Transformation. |
| `transformations.get` | `googletagmanager.api.transformations.get` | `read` | Gets a GTM Transformation. |
| `transformations.list` | `googletagmanager.api.transformations.list` | `read` | Lists all GTM Transformations of a GTM container workspace. |
| `transformations.revert` | `googletagmanager.api.transformations.revert` | `write` | Reverts changes to a GTM Transformation in a GTM Workspace. |
| `transformations.update` | `googletagmanager.api.transformations.update` | `write` | Updates a GTM Transformation. |
| `triggers.create` | `googletagmanager.api.triggers.create` | `write` | Creates a GTM Trigger. |
| `triggers.delete` | `googletagmanager.api.triggers.delete` | `destructive` | Deletes a GTM Trigger. |
| `triggers.get` | `googletagmanager.api.triggers.get` | `read` | Gets a GTM Trigger. |
| `triggers.list` | `googletagmanager.api.triggers.list` | `read` | Lists all GTM Triggers of a Container. |
| `triggers.revert` | `googletagmanager.api.triggers.revert` | `write` | Reverts changes to a GTM Trigger in a GTM Workspace. |
| `triggers.update` | `googletagmanager.api.triggers.update` | `write` | Updates a GTM Trigger. |
| `userPermissions.create` | `googletagmanager.api.userPermissions.create` | `destructive` | Creates a user's Account & Container access. |
| `userPermissions.delete` | `googletagmanager.api.userPermissions.delete` | `destructive` | Removes a user from the account, revoking access to it and all of its containers. |
| `userPermissions.get` | `googletagmanager.api.userPermissions.get` | `read` | Gets a user's Account & Container access. |
| `userPermissions.list` | `googletagmanager.api.userPermissions.list` | `read` | List all users that have access to the account along with Account and Container user access granted to each of them. |
| `userPermissions.update` | `googletagmanager.api.userPermissions.update` | `destructive` | Updates a user's Account & Container access. |
| `variables.create` | `googletagmanager.api.variables.create` | `write` | Creates a GTM Variable. |
| `variables.delete` | `googletagmanager.api.variables.delete` | `destructive` | Deletes a GTM Variable. |
| `variables.get` | `googletagmanager.api.variables.get` | `read` | Gets a GTM Variable. |
| `variables.list` | `googletagmanager.api.variables.list` | `read` | Lists all GTM Variables of a Container. |
| `variables.revert` | `googletagmanager.api.variables.revert` | `write` | Reverts changes to a GTM Variable in a GTM Workspace. |
| `variables.update` | `googletagmanager.api.variables.update` | `write` | Updates a GTM Variable. |
| `versionHeaders.getLatest` | `googletagmanager.api.versionHeaders.getLatest` | `read` | Gets the latest container version header |
| `versionHeaders.list` | `googletagmanager.api.versionHeaders.list` | `read` | Lists all Container Versions of a GTM Container. |
| `versions.delete` | `googletagmanager.api.versions.delete` | `destructive` | Deletes a Container Version. |
| `versions.get` | `googletagmanager.api.versions.get` | `read` | Gets a Container Version. |
| `versions.getLive` | `googletagmanager.api.versions.getLive` | `read` | Gets the live (i.e. published) container version |
| `versions.publish` | `googletagmanager.api.versions.publish` | `destructive` | Publishes a Container Version. |
| `versions.setLatest` | `googletagmanager.api.versions.setLatest` | `destructive` | Sets the latest version used for synchronization of workspaces when detecting conflicts and errors. |
| `versions.undelete` | `googletagmanager.api.versions.undelete` | `write` | Undeletes a Container Version. |
| `versions.update` | `googletagmanager.api.versions.update` | `write` | Updates a Container Version. |
| `workspaces.bulkUpdate` | `googletagmanager.api.workspaces.bulkUpdate` | `destructive` | Applies multiple entity changes to a workspace in one call. When creating new entities, their entity IDs must be unique and in correct format. That is, they must start with "new_" and followed by number, e.g. "new_1", "new_2". Example body snippet to create myNewTag under myNewFolder is: ``` "changes": [ { "folder": { "folderId": "new_1", "name": "myNewFolder", ... }, "changeStatus": "added" }, { "tag": { "tagId": "new_2", "name": "myNewTag", "parentFolderId": "new_1", ... }, "changeStatus": "added" } ] ``` |
| `workspaces.create` | `googletagmanager.api.workspaces.create` | `write` | Creates a Workspace. |
| `workspaces.createVersion` | `googletagmanager.api.workspaces.createVersion` | `destructive` | Creates a Container Version from the entities present in the workspace, deletes the workspace, and sets the base container version to the newly created version. |
| `workspaces.delete` | `googletagmanager.api.workspaces.delete` | `destructive` | Deletes a Workspace. |
| `workspaces.get` | `googletagmanager.api.workspaces.get` | `read` | Gets a Workspace. |
| `workspaces.getStatus` | `googletagmanager.api.workspaces.getStatus` | `read` | Finds conflicting and modified entities in the workspace. |
| `workspaces.list` | `googletagmanager.api.workspaces.list` | `read` | Lists all Workspaces that belong to a GTM Container. |
| `workspaces.quickPreview` | `googletagmanager.api.workspaces.quickPreview` | `read` | Quick previews a workspace by creating a fake container version from all entities in the provided workspace. |
| `workspaces.resolveConflict` | `googletagmanager.api.workspaces.resolveConflict` | `destructive` | Resolves a merge conflict for a workspace entity by updating it to the resolved entity passed in the request. |
| `workspaces.sync` | `googletagmanager.api.workspaces.sync` | `write` | Syncs a workspace to the latest container version by updating all unmodified workspace entities and displaying conflicts for modified entities. |
| `workspaces.update` | `googletagmanager.api.workspaces.update` | `write` | Updates a Workspace. |
| `zones.create` | `googletagmanager.api.zones.create` | `write` | Creates a GTM Zone. |
| `zones.delete` | `googletagmanager.api.zones.delete` | `destructive` | Deletes a GTM Zone. |
| `zones.get` | `googletagmanager.api.zones.get` | `read` | Gets a GTM Zone. |
| `zones.list` | `googletagmanager.api.zones.list` | `read` | Lists all GTM Zones of a GTM container workspace. |
| `zones.revert` | `googletagmanager.api.zones.revert` | `write` | Reverts changes to a GTM Zone in a GTM Workspace. |
| `zones.update` | `googletagmanager.api.zones.update` | `write` | Updates a GTM Zone. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googletagmanager

## License

Apache-2.0
