# @corsair-dev/retool

Manage users, groups, permissions, apps, folders, resources, environments, workflows, source control and usage of a Retool organization.

## Install

```bash
pnpm add @corsair-dev/retool
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRequests.decide` | `retool.api.accessRequests.decide` | `destructive` | Approve or deny a request to join. Approving lets the person into the organization. |
| `accessRequests.get` | `retool.api.accessRequests.get` | `read` | Read one request to join. |
| `accessRequests.list` | `retool.api.accessRequests.list` | `read` | List requests to join the organization. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `accessTokens.get` | `retool.api.accessTokens.get` | `read` | Read the name and scopes of one API token. |
| `accessTokens.list` | `retool.api.accessTokens.list` | `read` | List API tokens with name, scopes and last 4 characters. The tokens themselves are never shown. |
| `apps.clone` | `retool.api.apps.clone` | `destructive` | Copy an app into a folder. People who can use the folder can open the copy. |
| `apps.delete` | `retool.api.apps.delete` | `destructive` | Delete an app. To be able to restore it, use apps.trash. |
| `apps.get` | `retool.api.apps.get` | `read` | Read one app. |
| `apps.list` | `retool.api.apps.list` | `read` | List apps with folder, address and live release. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `apps.trash` | `retool.api.apps.trash` | `destructive` | Move an app to the Trash. Nobody can use it, and its public links and shortlinks are removed. An admin can restore the app in Retool. |
| `dataSecurity.getPolicy` | `retool.api.dataSecurity.getPolicy` | `read` | Read one data security policy. |
| `dataSecurity.listPolicies` | `retool.api.dataSecurity.listPolicies` | `read` | List data security policies with status and groups. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `dataSecurity.listPolicyUsers` | `retool.api.dataSecurity.listPolicyUsers` | `read` | List the users a policy applies to. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `environments.create` | `retool.api.environments.create` | `write` | Create an environment. |
| `environments.delete` | `retool.api.environments.delete` | `destructive` | Delete an environment. Production cannot be deleted. Retool does not say what happens to its connection settings and variable values, so read resourceConfigurations.list and variables.list first. |
| `environments.get` | `retool.api.environments.get` | `read` | Read one environment. |
| `environments.list` | `retool.api.environments.list` | `read` | List environments, such as staging and production. |
| `environments.update` | `retool.api.environments.update` | `write` | Change the name, description or color of an environment. |
| `folders.create` | `retool.api.folders.create` | `write` | Create a folder. |
| `folders.delete` | `retool.api.folders.delete` | `destructive` | Delete a folder. With recursive true, everything inside it goes too, which Retool supports for app folders only. |
| `folders.get` | `retool.api.folders.get` | `read` | Read one folder. |
| `folders.list` | `retool.api.folders.list` | `read` | List the folders for apps, workflows, resources and agents. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `folders.move` | `retool.api.folders.move` | `destructive` | Move a folder into another one. Who can open its contents can change with the new place. |
| `folders.rename` | `retool.api.folders.rename` | `write` | Give a folder another name. |
| `groups.addInvites` | `retool.api.groups.addInvites` | `destructive` | Add invited people to a group, which they join when they accept. |
| `groups.addMembers` | `retool.api.groups.addMembers` | `destructive` | Add users to a group. For users who are already in it, only is_group_admin changes. |
| `groups.create` | `retool.api.groups.create` | `destructive` | Create a permission group. Its members get the access you set for every app, resource, workflow and shared query, present and future. All four levels are asked for, because Retool names no default. Every switch you leave out is sent as false. |
| `groups.delete` | `retool.api.groups.delete` | `destructive` | Delete a permission group. Its members lose the access that came from it. They can also see more: a data security policy that limits them through this group no longer does. And workflows that run as the group lose the user they run as, so their runs can fail. Read dataSecurity.listPolicies and workflows.list first and say what is affected. |
| `groups.get` | `retool.api.groups.get` | `read` | Read one permission group. |
| `groups.list` | `retool.api.groups.list` | `read` | List the permission groups with their members and what they can reach. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `groups.removeInvite` | `retool.api.groups.removeInvite` | `destructive` | Take an invited person out of a group. The invite stays. |
| `groups.removeMember` | `retool.api.groups.removeMember` | `destructive` | Remove a user from a group. They lose the access that came from it. A data security policy that limits them through this group no longer does, so they can also see more: read dataSecurity.listPolicies first. |
| `groups.update` | `retool.api.groups.update` | `destructive` | Change the name of a group or what all its members can reach. Fields you leave out stay. |
| `manifests.delete` | `retool.api.manifests.delete` | `destructive` | Push a branch to Git that deletes a release manifest. |
| `manifests.get` | `retool.api.manifests.get` | `read` | Read one release manifest. |
| `manifests.list` | `retool.api.manifests.list` | `read` | List the release manifests in the Git repository. A manifest says which release of each app an instance uses. |
| `manifests.removeElement` | `retool.api.manifests.removeElement` | `destructive` | Push a branch to Git that takes one app or workflow out of a manifest. |
| `manifests.replace` | `retool.api.manifests.replace` | `destructive` | Push a branch to Git that creates a release manifest or replaces all of it: an app or workflow you do not name is no longer in it. Read manifests.get first. It counts after someone merges the branch. |
| `manifests.setRelease` | `retool.api.manifests.setRelease` | `destructive` | Push a branch to Git that sets the release of one app or workflow in a manifest. It counts after someone merges the branch. |
| `organization.getIpAllowlist` | `retool.api.organization.getIpAllowlist` | `read` | Read the addresses that Retool Cloud connects from, by region, for a firewall. |
| `organization.getSettings` | `retool.api.organization.getSettings` | `read` | Read the advanced settings of the organization. |
| `organization.logoutEveryone` | `retool.api.organization.logoutEveryone` | `destructive` | End every session of every user, yours included. Everyone has to sign in again. |
| `organization.updateSettings` | `retool.api.organization.updateSettings` | `destructive` | Change settings for everyone in the organization, such as whether two-factor sign-in is required. Fields you leave out stay. |
| `permissions.getAccessList` | `retool.api.permissions.getAccessList` | `read` | Read which users and groups can reach one app, folder, resource, workflow or agent, and why. |
| `permissions.grant` | `retool.api.permissions.grant` | `destructive` | Give a group or user access to one object. A level that is there already is replaced, also by a lower one. For a folder it also covers everything directly inside it, where it replaces levels too, but not its subfolders. |
| `permissions.listObjects` | `retool.api.permissions.listObjects` | `read` | List what one group or user can reach. include_inherited_access adds what comes from folders and groups: without it the list can miss access the person has. has_more true means that the list is cut, and this call has no way to read on: say so, and use permissions.getAccessList for a single object. |
| `permissions.revoke` | `retool.api.permissions.revoke` | `destructive` | Take away the access of a group or user to one object. For a folder it also covers everything directly inside it, but not its subfolders. Access from another group stays. |
| `releases.create` | `retool.api.releases.create` | `destructive` | Create a release of an app or workflow. It pushes a branch to Git, or for a new kind of app a tag. It does not change the version people use. |
| `releases.list` | `retool.api.releases.list` | `read` | List the releases of one app or workflow. |
| `resourceConfigurations.create` | `retool.api.resourceConfigurations.create` | `destructive` | Add the connection settings of a resource for one more environment, with its credentials. |
| `resourceConfigurations.delete` | `retool.api.resourceConfigurations.delete` | `destructive` | Delete the connection settings of a resource for one environment. Apps can no longer use the resource there. |
| `resourceConfigurations.get` | `retool.api.resourceConfigurations.get` | `read` | Read the connection settings of a resource in one environment. Credentials, headers and user names are left out. |
| `resourceConfigurations.list` | `retool.api.resourceConfigurations.list` | `read` | List the connection settings of resources for each environment. Credentials, headers and user names are left out. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `resourceConfigurations.listImpactedUsers` | `retool.api.resourceConfigurations.listImpactedUsers` | `read` | List the users whose data on this resource is limited by data security policies. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `resourceConfigurations.replaceOptions` | `retool.api.resourceConfigurations.replaceOptions` | `destructive` | Replace all connection settings of a resource in one environment. Reading shows only part of them, so give every setting again, with the credentials. What is missing is gone, and apps can stop working. |
| `resources.create` | `retool.api.resources.create` | `destructive` | Connect a database or an API, with its credentials. Groups with access to all resources can query it at once. |
| `resources.delete` | `retool.api.resources.delete` | `destructive` | Delete a resource. Apps and workflows that use it stop working. deleteUnderlyingDB true also deletes the database behind it, with its data. |
| `resources.get` | `retool.api.resources.get` | `read` | Read one resource, without its connection settings. resourceConfigurations.list has those. |
| `resources.list` | `retool.api.resources.list` | `read` | List the databases and APIs that apps connect to. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `resources.rename` | `retool.api.resources.rename` | `write` | Give a resource another display name. |
| `roles.create` | `retool.api.roles.create` | `destructive` | Create a role. It gives nobody access until roles.grant assigns it. |
| `roles.delete` | `retool.api.roles.delete` | `destructive` | Delete a role with all its grants, at once: everyone who has it loses that access. This cannot be undone. Default roles cannot be deleted. roles.listGrants shows who has it. |
| `roles.grant` | `retool.api.roles.grant` | `destructive` | Give a role to a group, user or invited person. Without object_type and object_id it counts for the whole organization, all present and future objects included. |
| `roles.list` | `retool.api.roles.list` | `read` | List roles with their scopes. |
| `roles.listGrants` | `retool.api.roles.listGrants` | `read` | List who has which role, and on what. A grant without object_type counts for the whole organization. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `roles.revokeFromSubject` | `retool.api.roles.revokeFromSubject` | `destructive` | Take a role away from a group, user or invited person. To end one grant, use roles.revokeGrant. Without an object, Retool removes every grant of this role for the subject, on all objects, so that needs allGrants true. With an object, its guide says that only the grant on that object ends, while its reference says that grants on objects are deleted as well: read roles.listGrants before and after. |
| `roles.revokeGrant` | `retool.api.roles.revokeGrant` | `destructive` | Take one role grant away, by its ID from roles.listGrants. |
| `roles.update` | `retool.api.roles.update` | `destructive` | Change a role. Everyone who has it gets or loses that access at once. A list of scopes replaces the old list. Default roles cannot be changed. |
| `sourceControl.createBranch` | `retool.api.sourceControl.createBranch` | `write` | Create a Retool branch, empty or with one app, query, workflow or agent. |
| `sourceControl.deploy` | `retool.api.sourceControl.deploy` | `destructive` | Deploy the latest changes from Git to this Retool instance. Users get the new apps. It runs in the background: sourceControl.getDeployment shows the outcome. When the reply has no ID, take the newest of sourceControl.listDeployments, and do not deploy again. |
| `sourceControl.getDeployment` | `retool.api.sourceControl.getDeployment` | `read` | Read the status of one deployment. PARTIAL_SUCCESS means that some apps failed. |
| `sourceControl.getSettings` | `retool.api.sourceControl.getSettings` | `read` | Read the source control settings. |
| `sourceControl.listDeployments` | `retool.api.sourceControl.listDeployments` | `read` | List deployments with their status, newest first. |
| `sourceControl.replaceSettings` | `retool.api.sourceControl.replaceSettings` | `destructive` | Replace all source control settings. Read sourceControl.getSettings first and give every one back: Retool overwrites what is there, and sets what is missing to its default, which can let it delete branches by itself. All six switches are asked for. |
| `sourceControl.resetBranch` | `retool.api.sourceControl.resetBranch` | `destructive` | Throw away the changes that are only on a Retool app branch, and load the branch from Git again. |
| `sourceControl.testConnection` | `retool.api.sourceControl.testConnection` | `read` | Check whether Retool can reach the Git provider. data.success has the answer. |
| `sourceControl.testDeploy` | `retool.api.sourceControl.testDeploy` | `read` | Try a commit without making permanent changes, to see whether it can be deployed. data has the answer. |
| `spaces.copyElements` | `retool.api.spaces.copyElements` | `destructive` | Copy apps, queries, resources and workflows to another space, with everything they depend on. |
| `spaces.create` | `retool.api.spaces.create` | `destructive` | Create a space with its own users, apps and address. Retool sends its creator an invite unless create_admin_user is true. |
| `spaces.delete` | `retool.api.spaces.delete` | `destructive` | Delete a space with its apps, users and settings. |
| `spaces.get` | `retool.api.spaces.get` | `read` | Read one space. |
| `spaces.list` | `retool.api.spaces.list` | `read` | List the child spaces of this space. |
| `spaces.update` | `retool.api.spaces.update` | `destructive` | Change the name and the address of a space. Links with the old address stop working. Give both values. |
| `themes.delete` | `retool.api.themes.delete` | `destructive` | Delete an app theme. Retool does not say what apps that use it look like afterwards. |
| `themes.get` | `retool.api.themes.get` | `read` | Read one app theme. |
| `themes.list` | `retool.api.themes.list` | `read` | List app themes. |
| `usage.getApp` | `retool.api.usage.getApp` | `read` | Read the views and saves of one app in a period, by user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `usage.getSummary` | `retool.api.usage.getSummary` | `read` | Read saves, views and active users of a period, and their growth. A self-hosted Retool needs USAGE_API_TOKEN set for this. |
| `usage.getUser` | `retool.api.usage.getUser` | `read` | Read which apps one user viewed and saved in a period. A self-hosted Retool needs USAGE_API_TOKEN set for this. |
| `usage.listAiCredits` | `retool.api.usage.listAiCredits` | `read` | List the Retool AI credits used per day, by model and user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns 50. |
| `usage.listAiTokens` | `retool.api.usage.listAiTokens` | `read` | List the AI tokens used per day with your own provider keys, by model and user. A self-hosted Retool needs USAGE_API_TOKEN set for this. Pass next_token of the reply for the next part, with the same limit. Without limit it returns 50. |
| `usage.listApps` | `retool.api.usage.listApps` | `read` | List how often each app was viewed and saved in a period, with the number of editors and viewers. A self-hosted Retool needs USAGE_API_TOKEN set for this. |
| `usage.listOrganizations` | `retool.api.usage.listOrganizations` | `read` | List the organizations whose usage this token can read. A self-hosted Retool needs USAGE_API_TOKEN set for this. |
| `usage.listUsers` | `retool.api.usage.listUsers` | `read` | List what each user viewed and edited in a period, with email and last activity. A self-hosted Retool needs USAGE_API_TOKEN set for this. |
| `userAttributes.create` | `retool.api.userAttributes.create` | `write` | Create an attribute for users. |
| `userAttributes.delete` | `retool.api.userAttributes.delete` | `destructive` | Delete an attribute. With update_existing_users true, its value is also removed from every user. |
| `userAttributes.list` | `retool.api.userAttributes.list` | `read` | List the attributes that users can have. |
| `userInvites.create` | `retool.api.userInvites.create` | `destructive` | Invite someone. The reply has their sign-up link, which works for 7 days for anyone who has it. Give it to that person only. It is not shown again. Retool does not say whether it also emails the person. The person takes a seat, internalUser unless seatType says another, which can cost money. |
| `userInvites.delete` | `retool.api.userInvites.delete` | `destructive` | Delete an invite. |
| `userInvites.deleteAttribute` | `retool.api.userInvites.deleteAttribute` | `destructive` | Remove one attribute from an invite. |
| `userInvites.get` | `retool.api.userInvites.get` | `read` | Read one invite. |
| `userInvites.list` | `retool.api.userInvites.list` | `read` | List invites with who they are for and when they expire. |
| `userInvites.setAttribute` | `retool.api.userInvites.setAttribute` | `destructive` | Set one attribute that the person gets when they accept. |
| `users.create` | `retool.api.users.create` | `destructive` | Create a user, who can sign in at once and takes a seat, which can cost money. Without seat_type it is the default seat type that the organization has set for people who join by themselves. |
| `users.deleteAttribute` | `retool.api.users.deleteAttribute` | `destructive` | Remove the value of one attribute from a user. When the attribute has a default value, the user gets that one again. |
| `users.disable` | `retool.api.users.disable` | `destructive` | Disable a user, who can no longer sign in. The user is not deleted: users.setAccess turns the account on again. |
| `users.get` | `retool.api.users.get` | `read` | Read one user. |
| `users.list` | `retool.api.users.list` | `read` | List the users of the organization with email, seat, last activity and whether they are active. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `users.logout` | `retool.api.users.logout` | `destructive` | End every Retool session of a user. They can sign in again. |
| `users.resetTwoFactor` | `retool.api.users.resetTwoFactor` | `destructive` | Turn off every two-factor method of a user. Until they set one up again, only the password or single sign-on protects the account. |
| `users.setAccess` | `retool.api.users.setAccess` | `destructive` | Turn a user on or off, or change the seat. A user who is off can no longer sign in. Turning one on again can take a paid seat. |
| `users.setAttribute` | `retool.api.users.setAttribute` | `destructive` | Set one attribute of a user. Apps can use attributes to decide what someone sees. The attribute has to exist: see userAttributes.list. |
| `users.update` | `retool.api.users.update` | `destructive` | Change the name or the metadata of a user. |
| `userTasks.cancel` | `retool.api.userTasks.cancel` | `destructive` | Cancel a task in the name of a user. Nobody can complete it any more. |
| `userTasks.list` | `retool.api.userTasks.list` | `read` | List tasks that workflows wait for people to do. Pass next_token of the reply for the next part, with the same limit. Without limit it returns the first part. |
| `userTasks.reassign` | `retool.api.userTasks.reassign` | `destructive` | Give a task to other people or groups. |
| `userTasks.submit` | `retool.api.userTasks.submit` | `destructive` | Complete a task in the name of a user. The workflow goes on with the output you give. |
| `variables.create` | `retool.api.variables.create` | `write` | Create a configuration variable that apps and resources can use. |
| `variables.delete` | `retool.api.variables.delete` | `destructive` | Delete a configuration variable with its values. Apps that use it stop getting a value. |
| `variables.get` | `retool.api.variables.get` | `read` | Read one configuration variable. Values of a secret one come back as ---encrypted-on-server---. |
| `variables.list` | `retool.api.variables.list` | `read` | List configuration variables with a value for each environment. Values of secret ones come back as ---encrypted-on-server---. |
| `variables.replace` | `retool.api.variables.replace` | `destructive` | Replace a configuration variable with its value for every environment. Apps use the new values. Give all values again, also the secret ones, which a read does not show. |
| `workflows.addTrigger` | `retool.api.workflows.addTrigger` | `write` | Add a schedule or a webhook trigger to a workflow. It starts disabled: someone turns it on in Retool. A workflow has one webhook trigger at most. |
| `workflows.delete` | `retool.api.workflows.delete` | `destructive` | Delete a workflow and the results of its runs for good. It does not go to the Trash. |
| `workflows.get` | `retool.api.workflows.get` | `read` | Read one workflow. |
| `workflows.getRun` | `retool.api.workflows.getRun` | `read` | Read the status of one workflow run and the tasks people have in it. |
| `workflows.list` | `retool.api.workflows.list` | `read` | List workflows with schedule and whether they are on. An admin sees all of them, others only what they can open. Pass next_token of the reply for the next part, with the same limit. Without limit it returns all of them. |
| `workflows.update` | `retool.api.workflows.update` | `destructive` | Change the memory limit of a workflow, or the group it runs as, which decides what its runs can reach. null clears a value. A new group counts at once when the workflow has no published release, otherwise once this version is published. You have to belong to the group. |

## Auth

An API access token that an admin creates under Settings, Retool API, and the address you open Retool at.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/retool

## License

Apache-2.0
