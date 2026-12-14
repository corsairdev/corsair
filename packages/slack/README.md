# @corsair-dev/slack

Slack plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/slack
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `admin.conversationsGetTeams` | `slack.api.admin.conversationsGetTeams` | `read` | Get all the workspaces a given channel is connected to |
| `admin.conversationsSearch` | `slack.api.admin.conversationsSearch` | `read` | Search for channels on an Enterprise organization |
| `admin.conversationsSetTeams` | `slack.api.admin.conversationsSetTeams` | `write` | Set the workspaces in an Enterprise grid org that connect to a channel |
| `admin.listTeams` | `slack.api.admin.listTeams` | `read` | List all teams on an Enterprise organization |
| `auth.teamsList` | `slack.api.auth.teamsList` | `read` | Obtain a full list of workspaces your org-wide app has been approved for. |
| `auth.test` | `slack.api.auth.test` | `read` | Checks authentication & identity. |
| `bookmarks.add` | `slack.api.bookmarks.add` | `write` | Add bookmark to a channel. |
| `bookmarks.edit` | `slack.api.bookmarks.edit` | `write` | Edit bookmark. |
| `bookmarks.list` | `slack.api.bookmarks.list` | `read` | List bookmark for the channel. |
| `bookmarks.remove` | `slack.api.bookmarks.remove` | `destructive` | Remove bookmark from the channel. |
| `bots.get` | `slack.api.bots.get` | `read` | Gets information about a bot user. |
| `calls.add` | `slack.api.calls.add` | `write` | Registers a new Call. |
| `calls.end` | `slack.api.calls.end` | `write` | Ends a Call. |
| `calls.get` | `slack.api.calls.get` | `read` | Returns information about a Call. |
| `calls.participantsAdd` | `slack.api.calls.participantsAdd` | `write` | Registers new participants added to a Call. |
| `calls.participantsRemove` | `slack.api.calls.participantsRemove` | `write` | Registers participants removed from a Call. |
| `calls.update` | `slack.api.calls.update` | `write` | Updates information about a Call. |
| `canvases.accessDelete` | `slack.api.canvases.accessDelete` | `destructive` | Remove access to a canvas for specified entities |
| `canvases.accessSet` | `slack.api.canvases.accessSet` | `write` | Sets the access level to a canvas for specified entities |
| `canvases.create` | `slack.api.canvases.create` | `write` | Create canvas for a user |
| `canvases.delete` | `slack.api.canvases.delete` | `destructive` | Deletes a canvas |
| `canvases.edit` | `slack.api.canvases.edit` | `write` | Update an existing canvas |
| `canvases.findSections` | `slack.api.canvases.findSections` | `read` | Find sections matching the provided criteria |
| `canvases.getContent` | `slack.api.canvases.getContent` | `read` | Get the content of a canvas as markdown (default) or HTML. |
| `channels.acceptSharedInvite` | `slack.api.channels.acceptSharedInvite` | `write` | Accepts an invitation to a Slack Connect channel. |
| `channels.approveSharedInvite` | `slack.api.channels.approveSharedInvite` | `write` | Approves an invitation to a Slack Connect channel |
| `channels.archive` | `slack.api.channels.archive` | `destructive` | Archive a Slack channel |
| `channels.close` | `slack.api.channels.close` | `write` | Close a direct message or multi-party DM |
| `channels.create` | `slack.api.channels.create` | `write` | Create a new Slack channel |
| `channels.createCanvas` | `slack.api.channels.createCanvas` | `write` | Create a channel canvas for a channel |
| `channels.declineSharedInvite` | `slack.api.channels.declineSharedInvite` | `write` | Declines a Slack Connect channel invite. |
| `channels.externalInvitePermissionsSet` | `slack.api.channels.externalInvitePermissionsSet` | `write` | Upgrade or downgrade Slack Connect channel permissions between 'can post only' and 'can post and invite'. |
| `channels.get` | `slack.api.channels.get` | `read` | Get info about a channel |
| `channels.getHistory` | `slack.api.channels.getHistory` | `read` | Top-level messages of one conversation. Thread replies are not included; use channels.getReplies. |
| `channels.getMembers` | `slack.api.channels.getMembers` | `read` | List members of a channel |
| `channels.getReplies` | `slack.api.channels.getReplies` | `read` | Messages of one thread. ts is the parent message's ts, from channels.getHistory or messages.search. |
| `channels.invite` | `slack.api.channels.invite` | `write` | Invite users to a channel |
| `channels.inviteShared` | `slack.api.channels.inviteShared` | `destructive` | Sends an invitation to a Slack Connect channel |
| `channels.join` | `slack.api.channels.join` | `write` | Join a channel |
| `channels.kick` | `slack.api.channels.kick` | `write` | Remove a user from a channel |
| `channels.leave` | `slack.api.channels.leave` | `write` | Leave a channel |
| `channels.list` | `slack.api.channels.list` | `read` | List channels the app can see. Public only unless types includes private_channel, which adds private ones the app was added to. channels.listMine lists a user's own conversations |
| `channels.listConnectInvites` | `slack.api.channels.listConnectInvites` | `read` | Lists shared channel invites that have been generated or received but have not been approved by all parties |
| `channels.listMine` | `slack.api.channels.listMine` | `read` | List the conversations the connected user is in. Public only unless types includes private_channel, mpim or im. Needs a user token; with only a bot token it lists the bot's conversations |
| `channels.markRead` | `slack.api.channels.markRead` | `write` | Sets the read cursor in a channel. Moves the person's read cursor in the conversation. |
| `channels.open` | `slack.api.channels.open` | `write` | Open a direct message or multi-party DM |
| `channels.rename` | `slack.api.channels.rename` | `write` | Rename a channel |
| `channels.requestSharedInviteApprove` | `slack.api.channels.requestSharedInviteApprove` | `write` | Approves a request to add an external user to a channel and sends them a Slack Connect invite |
| `channels.requestSharedInviteDeny` | `slack.api.channels.requestSharedInviteDeny` | `write` | Denies a request to invite an external user to a channel |
| `channels.requestSharedInviteList` | `slack.api.channels.requestSharedInviteList` | `read` | Lists requests to add external users to channels with ability to filter. |
| `channels.setPurpose` | `slack.api.channels.setPurpose` | `write` | Set the purpose of a channel |
| `channels.setTopic` | `slack.api.channels.setTopic` | `write` | Set the topic of a channel |
| `channels.unarchive` | `slack.api.channels.unarchive` | `write` | Unarchive a channel |
| `dnd.endDnd` | `slack.api.dnd.endDnd` | `write` | Ends the current user's Do Not Disturb session immediately. Needs the person's own Slack sign-in (a user token). |
| `dnd.endSnooze` | `slack.api.dnd.endSnooze` | `write` | Ends the current user's snooze mode immediately. Needs the person's own Slack sign-in (a user token). |
| `dnd.get` | `slack.api.dnd.get` | `read` | Retrieves a user's current Do Not Disturb status. |
| `dnd.getTeam` | `slack.api.dnd.getTeam` | `read` | Retrieves the Do Not Disturb status for up to 50 users on a team. |
| `dnd.setSnooze` | `slack.api.dnd.setSnooze` | `write` | Turns on Do Not Disturb mode for the current user, or changes its duration. Needs the person's own Slack sign-in (a user token). |
| `emoji.list` | `slack.api.emoji.list` | `read` | Lists custom emoji for a team. |
| `files.commentsDelete` | `slack.api.files.commentsDelete` | `destructive` | Deletes an existing comment on a file. |
| `files.delete` | `slack.api.files.delete` | `destructive` | Deletes a file. |
| `files.download` | `slack.api.files.download` | `read` | Download one file's content by id (an image, PDF or any upload). Needs a token that can see the file; private channels and DMs need the user token. |
| `files.get` | `slack.api.files.get` | `read` | Get metadata of one file by id, not its content. |
| `files.list` | `slack.api.files.list` | `read` | List file metadata, not file content. Filter by channel, user, types or ts_from/ts_to. |
| `files.remoteAdd` | `slack.api.files.remoteAdd` | `write` | Adds a file from a remote service |
| `files.remoteGet` | `slack.api.files.remoteGet` | `read` | Retrieve information about a remote file added to Slack |
| `files.remoteList` | `slack.api.files.remoteList` | `read` | Retrieve information about a remote file added to Slack |
| `files.remoteRemove` | `slack.api.files.remoteRemove` | `destructive` | Remove a remote file. |
| `files.remoteShare` | `slack.api.files.remoteShare` | `write` | Share a remote file into a channel. |
| `files.remoteUpdate` | `slack.api.files.remoteUpdate` | `write` | Updates an existing remote file. |
| `files.revokePublicURL` | `slack.api.files.revokePublicURL` | `write` | Revokes public/external sharing access for a file |
| `files.search` | `slack.api.files.search` | `read` | Searches for files matching a query. Legacy search (search:read). Needs the person's own Slack sign-in (a user token). |
| `files.sharedPublicURL` | `slack.api.files.sharedPublicURL` | `destructive` | Enables a file for public/external sharing. Needs the person's own Slack sign-in (a user token). |
| `files.upload` | `slack.api.files.upload` | `write` | Upload a file to Slack |
| `lists.accessDelete` | `slack.api.lists.accessDelete` | `destructive` | Revoke access to a List for specified entities. |
| `lists.accessSet` | `slack.api.lists.accessSet` | `write` | Set the access level to a List for specified entities. |
| `lists.create` | `slack.api.lists.create` | `write` | Create a List. |
| `lists.downloadGet` | `slack.api.lists.downloadGet` | `read` | Retrieve List download URL from an export job to download List contents. |
| `lists.downloadStart` | `slack.api.lists.downloadStart` | `read` | Initiate a job to export List contents. |
| `lists.itemsCreate` | `slack.api.lists.itemsCreate` | `write` | Add a new item to an existing List. |
| `lists.itemsDelete` | `slack.api.lists.itemsDelete` | `destructive` | Deletes an item from an existing List. |
| `lists.itemsDeleteMultiple` | `slack.api.lists.itemsDeleteMultiple` | `destructive` | Deletes multiple items from an existing List. |
| `lists.itemsGet` | `slack.api.lists.itemsGet` | `read` | Get a row from a List. |
| `lists.itemsList` | `slack.api.lists.itemsList` | `read` | Get records from a List. |
| `lists.itemsUpdate` | `slack.api.lists.itemsUpdate` | `write` | Updates cells in a List. |
| `lists.update` | `slack.api.lists.update` | `write` | Update a List. |
| `messages.delete` | `slack.api.messages.delete` | `destructive` | Delete a message. The bot can delete only its own messages; pass as_user: true to delete one the person sent. |
| `messages.deleteScheduled` | `slack.api.messages.deleteScheduled` | `destructive` | Deletes a pending scheduled message from the queue. Use the same as_user the message was scheduled with. Fails within 60 seconds of the post time. |
| `messages.getPermalink` | `slack.api.messages.getPermalink` | `read` | Get a permalink for a message |
| `messages.listScheduled` | `slack.api.messages.listScheduled` | `read` | Returns a list of scheduled messages. Only messages scheduled through the API with the same token: as_user true for ones scheduled as the person, false (default) for the bot's. Messages scheduled in the Slack app don't appear. |
| `messages.post` | `slack.api.messages.post` | `write` | Post a message to a channel or DM. Sends as the Corsair bot; with as_user: true it sends as the person, under their name, with their own Slack sign-in. |
| `messages.postEphemeral` | `slack.api.messages.postEphemeral` | `destructive` | Sends an ephemeral message to a user in a channel. Visible only to the given user, and not kept: it can't be read back or edited. |
| `messages.postMeMessage` | `slack.api.messages.postMeMessage` | `destructive` | Share a me message into a channel. |
| `messages.schedule` | `slack.api.messages.schedule` | `destructive` | Schedules a message to be sent to a channel. post_at is a Unix time in seconds, at most 120 days ahead; Slack takes at most 30 per channel per 5 minutes. messages.listScheduled and messages.deleteScheduled only see messages scheduled with the same token, so pass the same as_user to them. |
| `messages.search` | `slack.api.messages.search` | `read` | Search messages with structured fields (keywords, in, from, with, after, before, on, during, hasPin, hasReaction, isThread, ...) or a raw query in Slack search syntax; no modifier syntax needed. Needs a user token. |
| `messages.searchAll` | `slack.api.messages.searchAll` | `read` | Searches for messages and files matching a query. Legacy search (search:read). Needs the person's own Slack sign-in (a user token). |
| `messages.searchRealTime` | `slack.api.messages.searchRealTime` | `read` | Searches messages, files, channels and users across your Slack organization. Slack's Real-time Search. Slack allows it only for apps listed in the Slack Marketplace and internal apps; for other apps use messages.search. |
| `messages.update` | `slack.api.messages.update` | `write` | Edit a message. The bot can edit only its own messages; pass as_user: true to edit one the person sent. |
| `pins.add` | `slack.api.pins.add` | `write` | Pins an item to a channel. |
| `pins.list` | `slack.api.pins.list` | `read` | Lists items pinned to a channel. |
| `pins.remove` | `slack.api.pins.remove` | `destructive` | Un-pins an item from a channel. |
| `reactions.add` | `slack.api.reactions.add` | `write` | Add a reaction emoji to a message |
| `reactions.get` | `slack.api.reactions.get` | `read` | Get reactions for a message |
| `reactions.list` | `slack.api.reactions.list` | `read` | Lists reactions made by a user. |
| `reactions.remove` | `slack.api.reactions.remove` | `write` | Remove a reaction emoji from a message |
| `reminders.add` | `slack.api.reminders.add` | `write` | Creates a reminder. Creates the reminder for the person (it shows in their Later tab). time takes a Unix time, seconds from now, or natural language such as 'in 15 minutes' or 'every Thursday'. Slack retired reading, completing and deleting reminders through the API in 2023, so it can't be listed or undone here. Needs the person's own Slack sign-in (a user token). |
| `stars.add` | `slack.api.stars.add` | `write` | Star an item. Slack replaced stars with Later in 2023: this has no effect the person can see, and Slack will retire it. |
| `stars.list` | `slack.api.stars.list` | `read` | Starred items from before Slack's Later tab (2023). It doesn't show what the person saved for later, and Slack will retire it. |
| `stars.remove` | `slack.api.stars.remove` | `write` | Unstar an item. Slack replaced stars with Later in 2023: this has no effect the person can see, and Slack will retire it. |
| `team.accessLogs` | `slack.api.team.accessLogs` | `read` | Gets the access logs for the current team. Needs the person's own Slack sign-in (a user token). |
| `team.billableInfo` | `slack.api.team.billableInfo` | `read` | Gets billable users information for the current team. Needs the person's own Slack sign-in (a user token). |
| `team.billingInfo` | `slack.api.team.billingInfo` | `read` | Reads a workspace's billing plan information. |
| `team.externalTeamsDisconnect` | `slack.api.team.externalTeamsDisconnect` | `destructive` | Disconnect an external organization. |
| `team.externalTeamsList` | `slack.api.team.externalTeamsList` | `read` | Returns a list of all the external teams connected and details about the connection. |
| `team.get` | `slack.api.team.get` | `read` | Gets information about the current team. |
| `team.getProfile` | `slack.api.team.getProfile` | `read` | Retrieve a team's profile. |
| `team.integrationLogs` | `slack.api.team.integrationLogs` | `read` | Gets the integration logs for the current team. Needs the person's own Slack sign-in (a user token). |
| `team.preferencesList` | `slack.api.team.preferencesList` | `read` | Retrieve a list of a workspace's team preferences. |
| `userGroups.create` | `slack.api.userGroups.create` | `write` | Create a user group |
| `userGroups.disable` | `slack.api.userGroups.disable` | `write` | Disable a user group |
| `userGroups.enable` | `slack.api.userGroups.enable` | `write` | Enable a user group |
| `userGroups.list` | `slack.api.userGroups.list` | `read` | List user groups in the workspace |
| `userGroups.listUsers` | `slack.api.userGroups.listUsers` | `read` | List all users in a User Group. |
| `userGroups.setUsers` | `slack.api.userGroups.setUsers` | `write` | Update the list of users for a user group. |
| `userGroups.update` | `slack.api.userGroups.update` | `write` | Update a user group |
| `users.deletePhoto` | `slack.api.users.deletePhoto` | `destructive` | Delete the user profile photo Needs the person's own Slack sign-in (a user token). |
| `users.discoverableContactsLookup` | `slack.api.users.discoverableContactsLookup` | `read` | Look up an email address to see if someone is discoverable on Slack |
| `users.get` | `slack.api.users.get` | `read` | Get info about a user |
| `users.getByEmail` | `slack.api.users.getByEmail` | `read` | Find a user with an email address. |
| `users.getPresence` | `slack.api.users.getPresence` | `read` | Get the presence status of a user |
| `users.getProfile` | `slack.api.users.getProfile` | `read` | Get a user profile |
| `users.list` | `slack.api.users.list` | `read` | List workspace members, including invited, deactivated and deleted users. profile.email needs the users:read.email scope. Use users.get for a known id. |
| `users.setPresence` | `slack.api.users.setPresence` | `write` | Manually sets user presence. |
| `users.updateProfile` | `slack.api.users.updateProfile` | `write` | Update the authenticated user's profile |
| `workflows.featuredAdd` | `slack.api.workflows.featuredAdd` | `write` | Add featured workflows to a channel. |
| `workflows.featuredList` | `slack.api.workflows.featuredList` | `read` | List the featured workflows for specified channels. |
| `workflows.featuredRemove` | `slack.api.workflows.featuredRemove` | `destructive` | Remove featured workflows from a channel. |
| `workflows.featuredSet` | `slack.api.workflows.featuredSet` | `write` | Set featured workflows for a channel. |
| `workflows.triggersPermissionsAdd` | `slack.api.workflows.triggersPermissionsAdd` | `write` | Allows users to run a trigger that has its permission type set to named_entities |
| `workflows.triggersPermissionsList` | `slack.api.workflows.triggersPermissionsList` | `read` | Returns the permission type of a trigger and if applicable, includes the entities that have been granted access |
| `workflows.triggersPermissionsRemove` | `slack.api.workflows.triggersPermissionsRemove` | `destructive` | Revoke an entity's access to a trigger that has its permission type set to named_entities |
| `workflows.triggersPermissionsSet` | `slack.api.workflows.triggersPermissionsSet` | `write` | Set the permission type for who can run a trigger |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/slack

## License

Apache-2.0
