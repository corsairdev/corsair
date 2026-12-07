# @corsair-dev/zohocliq

Zoho Cliq API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/zohocliq
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `attachments.downloadFile` | `zohocliq.api.attachments.downloadFile` | `read` | Download an attachment file. |
| `attachments.edit` | `zohocliq.api.attachments.edit` | `write` | Edit an attachment in Zoho Cliq. |
| `attachments.get` | `zohocliq.api.attachments.get` | `read` | Get an attachment in Zoho Cliq. |
| `attachments.list` | `zohocliq.api.attachments.list` | `read` | List attachments in Zoho Cliq. |
| `attachments.upload` | `zohocliq.api.attachments.upload` | `write` | Upload and share attachments. |
| `autoResponses.getAutoResponsesSettings` | `zohocliq.api.autoResponses.getAutoResponsesSettings` | `read` | Get Auto Responses in Zoho Cliq. |
| `autoResponses.updateAutoResponsesSettings` | `zohocliq.api.autoResponses.updateAutoResponsesSettings` | `write` | Update Auto Responses. |
| `bots.createHandlerFor` | `zohocliq.api.bots.createHandlerFor` | `write` | Create a handler for a specific bot. |
| `bots.createNew` | `zohocliq.api.bots.createNew` | `write` | Create a bot in Zoho Cliq. |
| `bots.deleteHandlerFrom` | `zohocliq.api.bots.deleteHandlerFrom` | `destructive` | Delete a handler from a specific bot. |
| `bots.deleteSpecific` | `zohocliq.api.bots.deleteSpecific` | `destructive` | Delete a specific bot. |
| `bots.getDetailsSpecific` | `zohocliq.api.bots.getDetailsSpecific` | `read` | Retrieve details of a specific bot. |
| `bots.getDetailsSpecificHandler` | `zohocliq.api.bots.getDetailsSpecificHandler` | `read` | Get details of a specific bot handler. |
| `bots.list` | `zohocliq.api.bots.list` | `read` | List all bots in Zoho Cliq. |
| `bots.listHandlerExecutions` | `zohocliq.api.bots.listHandlerExecutions` | `read` | List execution records of a specific bot handler. |
| `bots.listSubscribers` | `zohocliq.api.bots.listSubscribers` | `read` | List all subscribers of a specific bot. |
| `bots.sendIncomingWebhookMessage` | `zohocliq.api.bots.sendIncomingWebhookMessage` | `destructive` | Send an incoming webhook message to a bot. |
| `bots.sendMessage` | `zohocliq.api.bots.sendMessage` | `destructive` | Send a bot message in Zoho Cliq. |
| `bots.triggerCalls` | `zohocliq.api.bots.triggerCalls` | `write` | Trigger Bot Calls in Zoho Cliq. |
| `bots.updateExisting` | `zohocliq.api.bots.updateExisting` | `write` | Update an existing bot. |
| `bots.updateHandlerFor` | `zohocliq.api.bots.updateHandlerFor` | `write` | Update a handler for a specific bot. |
| `channels.addBotTo` | `zohocliq.api.channels.addBotTo` | `write` | Add a bot to a channel. |
| `channels.addMembers` | `zohocliq.api.channels.addMembers` | `write` | Add members in Zoho Cliq. |
| `channels.bulkRemoveMembers` | `zohocliq.api.channels.bulkRemoveMembers` | `destructive` | Bulk remove members. |
| `channels.bulkUpdateMemberRoles` | `zohocliq.api.channels.bulkUpdateMemberRoles` | `write` | Bulk update member roles. |
| `channels.changeStatus` | `zohocliq.api.channels.changeStatus` | `write` | Change channel status. |
| `channels.create` | `zohocliq.api.channels.create` | `write` | Create a channel in Zoho Cliq. |
| `channels.delete` | `zohocliq.api.channels.delete` | `destructive` | Delete a channel in Zoho Cliq. |
| `channels.getConfigurations` | `zohocliq.api.channels.getConfigurations` | `read` | Get channel configurations. |
| `channels.getMyMembership` | `zohocliq.api.channels.getMyMembership` | `read` | Get my membership in Zoho Cliq. |
| `channels.getPermissions` | `zohocliq.api.channels.getPermissions` | `read` | Get channel permissions. |
| `channels.getSpecific` | `zohocliq.api.channels.getSpecific` | `read` | Get a specific channel. |
| `channels.join` | `zohocliq.api.channels.join` | `write` | Join a channel in Zoho Cliq. |
| `channels.leave` | `zohocliq.api.channels.leave` | `write` | Leave a channel in Zoho Cliq. |
| `channels.list` | `zohocliq.api.channels.list` | `read` | List channels in Zoho Cliq. |
| `channels.listMembers` | `zohocliq.api.channels.listMembers` | `read` | List channel members. |
| `channels.removeSingleMember` | `zohocliq.api.channels.removeSingleMember` | `destructive` | Remove a single member. |
| `channels.updateConfigurations` | `zohocliq.api.channels.updateConfigurations` | `write` | Update channel configurations. |
| `channels.updateMembershipPreference` | `zohocliq.api.channels.updateMembershipPreference` | `write` | Mute/unmute or pin/unpin a channel. |
| `channels.updateMeta` | `zohocliq.api.channels.updateMeta` | `write` | Update channel meta. |
| `channels.updatePermissions` | `zohocliq.api.channels.updatePermissions` | `write` | Update channel permissions. |
| `channels.updateSingleMemberRole` | `zohocliq.api.channels.updateSingleMemberRole` | `write` | Update a single member's role. |
| `chats.addMembersTo` | `zohocliq.api.chats.addMembersTo` | `write` | Add members to a chat. |
| `chats.bulkUpdate` | `zohocliq.api.chats.bulkUpdate` | `write` | Mark Multiple Chats as Read or Clear Unread Count. |
| `chats.create` | `zohocliq.api.chats.create` | `write` | Create chat in Zoho Cliq. |
| `chats.fork` | `zohocliq.api.chats.fork` | `write` | Fork a chat in Zoho Cliq. |
| `chats.get` | `zohocliq.api.chats.get` | `read` | Retrieve chat details. |
| `chats.getMembers` | `zohocliq.api.chats.getMembers` | `read` | Retrieve members of a chat. |
| `chats.leave` | `zohocliq.api.chats.leave` | `write` | Leave a chat in Zoho Cliq. |
| `chats.list` | `zohocliq.api.chats.list` | `read` | Retrieve all direct chats. |
| `chats.listBySearch` | `zohocliq.api.chats.listBySearch` | `read` | Search chats in Zoho Cliq. |
| `chats.mute` | `zohocliq.api.chats.mute` | `write` | Mute a chat in Zoho Cliq. |
| `chats.removeMembersFrom` | `zohocliq.api.chats.removeMembersFrom` | `destructive` | Remove members from a chat. |
| `chats.sendTypingActivity` | `zohocliq.api.chats.sendTypingActivity` | `destructive` | Send Typing Indicator. |
| `chats.unmute` | `zohocliq.api.chats.unmute` | `write` | Unmute a chat in Zoho Cliq. |
| `chats.update` | `zohocliq.api.chats.update` | `write` | Update chat title or history status. |
| `commands.createHandler` | `zohocliq.api.commands.createHandler` | `write` | Create a handler for a specific command. |
| `commands.creatingExtension` | `zohocliq.api.commands.creatingExtension` | `write` | Create a slash command. |
| `commands.deleteHandler` | `zohocliq.api.commands.deleteHandler` | `destructive` | Delete a handler from a specific command. |
| `commands.deletingExtension` | `zohocliq.api.commands.deletingExtension` | `destructive` | Delete a slash command. |
| `commands.editingExtension` | `zohocliq.api.commands.editingExtension` | `write` | Update a slash command. |
| `commands.get` | `zohocliq.api.commands.get` | `read` | Get a command in Zoho Cliq. |
| `commands.getDetailsSpecificComm` | `zohocliq.api.commands.getDetailsSpecificComm` | `read` | Get details of a specific command handler. |
| `commands.getList` | `zohocliq.api.commands.getList` | `read` | List all commands in Zoho Cliq. |
| `commands.listSlashHandlerExecutions` | `zohocliq.api.commands.listSlashHandlerExecutions` | `read` | List execution records of a specific slash command handler. |
| `commands.updateHandler` | `zohocliq.api.commands.updateHandler` | `write` | Update a handler for a specific command. |
| `customEmail.createEmailConfig` | `zohocliq.api.customEmail.createEmailConfig` | `write` | Add custom email configuration. |
| `customEmail.deleteEmailConfig` | `zohocliq.api.customEmail.deleteEmailConfig` | `destructive` | Delete custom email configuration. |
| `customEmail.getEmailConfig` | `zohocliq.api.customEmail.getEmailConfig` | `read` | Retrieve custom email configuration. |
| `customEmail.updateEmailConfig` | `zohocliq.api.customEmail.updateEmailConfig` | `write` | Update custom email configuration. |
| `datastores.addFields` | `zohocliq.api.datastores.addFields` | `write` | Add fields to a datastore. |
| `datastores.creatingForOrg` | `zohocliq.api.datastores.creatingForOrg` | `write` | Create a datastore in Zoho Cliq. |
| `datastores.delete` | `zohocliq.api.datastores.delete` | `destructive` | Delete a datastore in Zoho Cliq. |
| `datastores.deleteFields` | `zohocliq.api.datastores.deleteFields` | `destructive` | Delete fields of a datastore. |
| `datastores.deleteRecordInStorage` | `zohocliq.api.datastores.deleteRecordInStorage` | `destructive` | Delete a record from a datastore. |
| `datastores.deleteRecordsGivenIdsIn` | `zohocliq.api.datastores.deleteRecordsGivenIdsIn` | `destructive` | Delete records from a datastore. |
| `datastores.edit` | `zohocliq.api.datastores.edit` | `write` | Edit a datastore in Zoho Cliq. |
| `datastores.editFields` | `zohocliq.api.datastores.editFields` | `write` | Edit datastore fields. |
| `datastores.exportRecords` | `zohocliq.api.datastores.exportRecords` | `write` | Export datastore records. |
| `datastores.get` | `zohocliq.api.datastores.get` | `read` | Get a datastore in Zoho Cliq. |
| `datastores.getList` | `zohocliq.api.datastores.getList` | `read` | List all datastores. |
| `datastores.getRecord` | `zohocliq.api.datastores.getRecord` | `read` | Get a record from a datastore. |
| `datastores.getRecords` | `zohocliq.api.datastores.getRecords` | `read` | List records from a datastore. |
| `datastores.insertRecordInStorage` | `zohocliq.api.datastores.insertRecordInStorage` | `write` | Add records to a datastore. |
| `datastores.updateRecordInStorage` | `zohocliq.api.datastores.updateRecordInStorage` | `write` | Update a record in a datastore. |
| `datastores.updateRecordsInStorage` | `zohocliq.api.datastores.updateRecordsInStorage` | `write` | Bulk update records in a datastore. |
| `domains.createCustom` | `zohocliq.api.domains.createCustom` | `write` | Add custom domain in Zoho Cliq. |
| `domains.deleteCustom` | `zohocliq.api.domains.deleteCustom` | `destructive` | Delete custom domain. |
| `domains.getCustom` | `zohocliq.api.domains.getCustom` | `read` | Retrieve custom domain. |
| `domains.updateCustom` | `zohocliq.api.domains.updateCustom` | `write` | Activate or deactivate custom domain. |
| `doNotDisturb.getDndPreferences` | `zohocliq.api.doNotDisturb.getDndPreferences` | `read` | Get DND preferences. |
| `doNotDisturb.updateDndPreferences` | `zohocliq.api.doNotDisturb.updateDndPreferences` | `write` | Update DND preferences. |
| `extensions.addOrUpdateProper` | `zohocliq.api.extensions.addOrUpdateProper` | `write` | Add or update extension properties. |
| `extensions.createHandler` | `zohocliq.api.extensions.createHandler` | `write` | Create a handler for a specific extension. |
| `extensions.deleteHandler` | `zohocliq.api.extensions.deleteHandler` | `destructive` | Delete a handler from a specific extension. |
| `extensions.deleteProperty` | `zohocliq.api.extensions.deleteProperty` | `destructive` | Delete a specific extension property. |
| `extensions.getHandler` | `zohocliq.api.extensions.getHandler` | `read` | Get details of a specific extension handler. |
| `extensions.getProperties` | `zohocliq.api.extensions.getProperties` | `read` | Get extension properties. |
| `extensions.getProperty` | `zohocliq.api.extensions.getProperty` | `read` | Get a specific extension property. |
| `extensions.install` | `zohocliq.api.extensions.install` | `write` | Install an extension. |
| `extensions.listHandlerExecutions` | `zohocliq.api.extensions.listHandlerExecutions` | `read` | List execution records of a specific extension handler. |
| `extensions.update` | `zohocliq.api.extensions.update` | `write` | Upgrade an extension. |
| `extensions.updateHandler` | `zohocliq.api.extensions.updateHandler` | `write` | Update a handler for a specific extension. |
| `folders.createPinCategory` | `zohocliq.api.folders.createPinCategory` | `write` | Create a chat folder. |
| `folders.deletePinCategory` | `zohocliq.api.folders.deletePinCategory` | `destructive` | Delete a chat folder. |
| `folders.getPinCategories` | `zohocliq.api.folders.getPinCategories` | `read` | Retrieve chat folders. |
| `folders.pinChat` | `zohocliq.api.folders.pinChat` | `write` | Pin a chat to a chat folder. |
| `folders.removeChatsAcrossCategories` | `zohocliq.api.folders.removeChatsAcrossCategories` | `destructive` | Remove pinned chats across chat folders. |
| `folders.unpinChat` | `zohocliq.api.folders.unpinChat` | `destructive` | Unpin a chat in Zoho Cliq. |
| `folders.updatePinCategory` | `zohocliq.api.folders.updatePinCategory` | `write` | Modify a chat folder. |
| `functions.createHandler` | `zohocliq.api.functions.createHandler` | `write` | Create a handler for a specific function. |
| `functions.createNew` | `zohocliq.api.functions.createNew` | `write` | Create a new function. |
| `functions.deleteHandler` | `zohocliq.api.functions.deleteHandler` | `destructive` | Delete a handler from a specific function. |
| `functions.deleteSpecific` | `zohocliq.api.functions.deleteSpecific` | `destructive` | Delete a specific function. |
| `functions.getDetailsSpecificFunc` | `zohocliq.api.functions.getDetailsSpecificFunc` | `read` | Get details of a specific function. |
| `functions.getHandler` | `zohocliq.api.functions.getHandler` | `read` | Get details of a specific function handler. |
| `functions.list` | `zohocliq.api.functions.list` | `read` | List all functions in Zoho Cliq. |
| `functions.listHandlerExecutions` | `zohocliq.api.functions.listHandlerExecutions` | `read` | List execution records of a specific function handler. |
| `functions.updateExisting` | `zohocliq.api.functions.updateExisting` | `write` | Update an existing function. |
| `functions.updateHandler` | `zohocliq.api.functions.updateHandler` | `write` | Update a handler for a specific function. |
| `keyboardShortcuts.deleteKeyboardShortcuts` | `zohocliq.api.keyboardShortcuts.deleteKeyboardShortcuts` | `destructive` | Delete keyboard shortcuts customization. |
| `keyboardShortcuts.fetchKeyboardShortcuts` | `zohocliq.api.keyboardShortcuts.fetchKeyboardShortcuts` | `read` | Fetch all keyboard shortcuts. |
| `keyboardShortcuts.updateKeyboardShortcuts` | `zohocliq.api.keyboardShortcuts.updateKeyboardShortcuts` | `write` | Update keyboard shortcuts. |
| `mentions.list` | `zohocliq.api.mentions.list` | `read` | Retrieve Mentions and Replies. |
| `messageActions.createNewMessageAction` | `zohocliq.api.messageActions.createNewMessageAction` | `write` | Create a new message action. |
| `messageActions.deleteSpecificMessageActi` | `zohocliq.api.messageActions.deleteSpecificMessageActi` | `destructive` | Delete a specific message action. |
| `messageActions.getDetailsSpecificMess` | `zohocliq.api.messageActions.getDetailsSpecificMess` | `read` | Get details of a specific message action. |
| `messageActions.getMessageActionHandler` | `zohocliq.api.messageActions.getMessageActionHandler` | `read` | Get details of a specific message action handler. |
| `messageActions.listMessageActionHandlerExecutions` | `zohocliq.api.messageActions.listMessageActionHandlerExecutions` | `read` | List execution records of a specific message action handler. |
| `messageActions.listMessageActions` | `zohocliq.api.messageActions.listMessageActions` | `read` | List all message actions. |
| `messageActions.updateExistingMessageAct` | `zohocliq.api.messageActions.updateExistingMessageAct` | `write` | Update an existing message action. |
| `messageActions.updateMessageActionHandler` | `zohocliq.api.messageActions.updateMessageActionHandler` | `write` | Update a handler for a specific message action. |
| `messages.deleteMany` | `zohocliq.api.messages.deleteMany` | `destructive` | Delete multiple messages. |
| `messages.edit` | `zohocliq.api.messages.edit` | `destructive` | Edit a message in a chat. |
| `messages.forward` | `zohocliq.api.messages.forward` | `destructive` | Forward Messages in Zoho Cliq. |
| `messages.list` | `zohocliq.api.messages.list` | `read` | Search Messages in Zoho Cliq. |
| `messages.report` | `zohocliq.api.messages.report` | `destructive` | Report messages in a chat or channel. |
| `messages.send` | `zohocliq.api.messages.send` | `destructive` | Post message in chat. |
| `messages.sendToChannel` | `zohocliq.api.messages.sendToChannel` | `destructive` | Post message in a channel with CHANNEL_ID. |
| `messages.sendToNamedChannel` | `zohocliq.api.messages.sendToNamedChannel` | `destructive` | Post message in a channel with CHANNEL_UNIQUE_NAME. |
| `mobileSettings.getMobileSettings` | `zohocliq.api.mobileSettings.getMobileSettings` | `read` | Get mobile settings. |
| `mobileSettings.updateMobileSettings` | `zohocliq.api.mobileSettings.updateMobileSettings` | `write` | Update mobile settings. |
| `pins.addPinnedMessage` | `zohocliq.api.pins.addPinnedMessage` | `write` | Add a pinned message. |
| `pins.deletePinnedMessages` | `zohocliq.api.pins.deletePinnedMessages` | `destructive` | Delete pinned messages. |
| `pins.getPinnedMessages` | `zohocliq.api.pins.getPinnedMessages` | `read` | Get pinned messages. |
| `pins.getPrimaryPinnedMessage` | `zohocliq.api.pins.getPrimaryPinnedMessage` | `read` | Get primary pinned message. |
| `pins.reorderPinnedMessages` | `zohocliq.api.pins.reorderPinnedMessages` | `write` | Reorder pinned messages. |
| `preferences.getUser` | `zohocliq.api.preferences.getUser` | `read` | Get user preferences. |
| `preferences.updateUser` | `zohocliq.api.preferences.updateUser` | `write` | Update user preferences. |
| `reminders.batchEdit` | `zohocliq.api.reminders.batchEdit` | `write` | Batch edit reminders. |
| `reminders.getInChat` | `zohocliq.api.reminders.getInChat` | `read` | Get reminders in a chat. |
| `reminders.triggerNotification` | `zohocliq.api.reminders.triggerNotification` | `write` | Trigger reminder notification to assignees. |
| `reminders.updateStatus` | `zohocliq.api.reminders.updateStatus` | `write` | Update reminder status. |
| `scheduledMessages.bulkRescheduleScheduledMessages` | `zohocliq.api.scheduledMessages.bulkRescheduleScheduledMessages` | `write` | Bulk reschedule scheduled messages. |
| `scheduledMessages.deleteScheduledMessage` | `zohocliq.api.scheduledMessages.deleteScheduledMessage` | `destructive` | Delete a scheduled message. |
| `scheduledMessages.deleteScheduledMessagesInChat` | `zohocliq.api.scheduledMessages.deleteScheduledMessagesInChat` | `destructive` | Delete all scheduled messages in a chat. |
| `scheduledMessages.editScheduledMessage` | `zohocliq.api.scheduledMessages.editScheduledMessage` | `write` | Edit a scheduled message. |
| `scheduledMessages.listScheduledMessages` | `zohocliq.api.scheduledMessages.listScheduledMessages` | `read` | List all scheduled messages. |
| `scheduledMessages.listScheduledMessagesInChat` | `zohocliq.api.scheduledMessages.listScheduledMessagesInChat` | `read` | List scheduled messages in a chat. |
| `scheduledMessages.sendScheduledMessagesNow` | `zohocliq.api.scheduledMessages.sendScheduledMessagesNow` | `destructive` | Send scheduled messages now. |
| `schedulers.create` | `zohocliq.api.schedulers.create` | `write` | Create a scheduler in Zoho Cliq. |
| `schedulers.delete` | `zohocliq.api.schedulers.delete` | `destructive` | Delete a scheduler in Zoho Cliq. |
| `schedulers.disable` | `zohocliq.api.schedulers.disable` | `write` | Disable a scheduler. |
| `schedulers.edit` | `zohocliq.api.schedulers.edit` | `write` | Edit a scheduler in Zoho Cliq. |
| `schedulers.enable` | `zohocliq.api.schedulers.enable` | `write` | Enable a scheduler in Zoho Cliq. |
| `schedulers.get` | `zohocliq.api.schedulers.get` | `read` | Get a specific scheduler. |
| `schedulers.getDetailsSpecificSche` | `zohocliq.api.schedulers.getDetailsSpecificSche` | `read` | Get details of a specific scheduler handler. |
| `schedulers.list` | `zohocliq.api.schedulers.list` | `read` | List all schedulers. |
| `schedulers.listHandlerExecutions` | `zohocliq.api.schedulers.listHandlerExecutions` | `read` | List execution records of a specific scheduler handler. |
| `schedulers.updateHandler` | `zohocliq.api.schedulers.updateHandler` | `write` | Update a handler for a specific scheduler. |
| `stars.listStarredMessages` | `zohocliq.api.stars.listStarredMessages` | `read` | List starred messages. |
| `stars.starMessage` | `zohocliq.api.stars.starMessage` | `write` | Star a Message or Update Star Type. |
| `stars.unstarMessage` | `zohocliq.api.stars.unstarMessage` | `destructive` | Unstar a Message in Zoho Cliq. |
| `tags.follow` | `zohocliq.api.tags.follow` | `write` | Follow a hashtag in Zoho Cliq. |
| `tags.get` | `zohocliq.api.tags.get` | `read` | Get a hashtag in Zoho Cliq. |
| `tags.list` | `zohocliq.api.tags.list` | `read` | List hashtags in Zoho Cliq. |
| `tags.unfollow` | `zohocliq.api.tags.unfollow` | `write` | Unfollow a hashtag in Zoho Cliq. |
| `threads.addFollowersTo` | `zohocliq.api.threads.addFollowersTo` | `write` | Add followers to a thread. |
| `threads.getDetails` | `zohocliq.api.threads.getDetails` | `read` | Retrieve thread details. |
| `threads.getFollowers` | `zohocliq.api.threads.getFollowers` | `read` | Get thread followers. |
| `threads.getMainMessage` | `zohocliq.api.threads.getMainMessage` | `read` | Get main message of a thread. |
| `threads.getMembers` | `zohocliq.api.threads.getMembers` | `read` | Retrieve members of a thread. |
| `threads.getNonFollowers` | `zohocliq.api.threads.getNonFollowers` | `read` | Get non-followers of a thread. |
| `threads.joinFollow` | `zohocliq.api.threads.joinFollow` | `write` | Join (follow) a thread. |
| `threads.leave` | `zohocliq.api.threads.leave` | `write` | Leave a thread in Zoho Cliq. |
| `threads.leaveUnfollow` | `zohocliq.api.threads.leaveUnfollow` | `write` | Leave (unfollow) a thread. |
| `threads.list` | `zohocliq.api.threads.list` | `read` | List threads in a chat. |
| `threads.mute` | `zohocliq.api.threads.mute` | `write` | Mute a thread in Zoho Cliq. |
| `threads.removeFollowersFrom` | `zohocliq.api.threads.removeFollowersFrom` | `destructive` | Remove followers from a thread. |
| `threads.sendMessageToExisting` | `zohocliq.api.threads.sendMessageToExisting` | `destructive` | Send a message to an existing thread. |
| `threads.unmute` | `zohocliq.api.threads.unmute` | `write` | Unmute a thread in Zoho Cliq. |
| `threads.updateState` | `zohocliq.api.threads.updateState` | `write` | Update the state of a thread. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zohocliq

## License

Apache-2.0
