# @corsair-dev/zulip

Read and send Zulip messages, manage channels and topics, maintain user groups and follow event queues.

## Install

```bash
pnpm add @corsair-dev/zulip
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `bots.getBotStorage` | `zulip.api.bots.getBotStorage` | `read` | Get a bot's stored data |
| `bots.removeBotStorage` | `zulip.api.bots.removeBotStorage` | `destructive` | Remove a bot's stored data |
| `bots.updateBotStorage` | `zulip.api.bots.updateBotStorage` | `write` | Update a bot's stored data |
| `channels.addDefaultStream` | `zulip.api.channels.addDefaultStream` | `write` | Add a default channel |
| `channels.archiveStream` | `zulip.api.channels.archiveStream` | `destructive` | Archive a channel |
| `channels.createBigBlueButtonVideoCall` | `zulip.api.channels.createBigBlueButtonVideoCall` | `read` | Create BigBlueButton video call |
| `channels.createChannel` | `zulip.api.channels.createChannel` | `destructive` | Create a channel |
| `channels.createChannelFolder` | `zulip.api.channels.createChannelFolder` | `destructive` | Create a channel folder |
| `channels.createConstructorGroupsVideoCall` | `zulip.api.channels.createConstructorGroupsVideoCall` | `destructive` | Create Constructor Groups video call |
| `channels.createGoogleMeetVideoCall` | `zulip.api.channels.createGoogleMeetVideoCall` | `destructive` | Create Google Meet video call |
| `channels.createNextcloudTalkVideoCall` | `zulip.api.channels.createNextcloudTalkVideoCall` | `destructive` | Create Nextcloud Talk video call |
| `channels.createWebexVideoCall` | `zulip.api.channels.createWebexVideoCall` | `destructive` | Create Webex video call |
| `channels.deleteTopic` | `zulip.api.channels.deleteTopic` | `destructive` | Delete a topic |
| `channels.getChannelFolders` | `zulip.api.channels.getChannelFolders` | `read` | Get channel folders |
| `channels.getStreamById` | `zulip.api.channels.getStreamById` | `read` | Get a channel by ID |
| `channels.getStreamId` | `zulip.api.channels.getStreamId` | `read` | Get channel ID |
| `channels.getStreams` | `zulip.api.channels.getStreams` | `read` | Get all channels |
| `channels.getStreamTopics` | `zulip.api.channels.getStreamTopics` | `read` | Get topics in a channel |
| `channels.getSubscribers` | `zulip.api.channels.getSubscribers` | `read` | Get channel subscribers |
| `channels.getSubscriptions` | `zulip.api.channels.getSubscriptions` | `read` | Get subscribed channels |
| `channels.getSubscriptionStatus` | `zulip.api.channels.getSubscriptionStatus` | `read` | Get subscription status |
| `channels.getUserChannels` | `zulip.api.channels.getUserChannels` | `read` | Get a user's subscribed channels |
| `channels.muteTopic` | `zulip.api.channels.muteTopic` | `write` | Topic muting |
| `channels.patchChannelFolders` | `zulip.api.channels.patchChannelFolders` | `destructive` | Reorder channel folders |
| `channels.removeDefaultStream` | `zulip.api.channels.removeDefaultStream` | `destructive` | Remove a default channel |
| `channels.subscribe` | `zulip.api.channels.subscribe` | `destructive` | Subscribe to a channel |
| `channels.unsubscribe` | `zulip.api.channels.unsubscribe` | `destructive` | Unsubscribe from a channel |
| `channels.updateChannelFolder` | `zulip.api.channels.updateChannelFolder` | `destructive` | Update a channel folder |
| `channels.updateStream` | `zulip.api.channels.updateStream` | `destructive` | Update a channel |
| `channels.updateSubscriptionProperty` | `zulip.api.channels.updateSubscriptionProperty` | `write` | Update a subscription setting |
| `channels.updateSubscriptionSettings` | `zulip.api.channels.updateSubscriptionSettings` | `write` | Bulk update subscription settings |
| `channels.updateUserTopic` | `zulip.api.channels.updateUserTopic` | `write` | Update personal preferences for a topic |
| `drafts.createDrafts` | `zulip.api.drafts.createDrafts` | `write` | Create drafts |
| `drafts.createSavedSnippet` | `zulip.api.drafts.createSavedSnippet` | `write` | Create a saved snippet |
| `drafts.deleteDraft` | `zulip.api.drafts.deleteDraft` | `destructive` | Delete a draft |
| `drafts.deleteSavedSnippet` | `zulip.api.drafts.deleteSavedSnippet` | `destructive` | Delete a saved snippet |
| `drafts.editDraft` | `zulip.api.drafts.editDraft` | `write` | Edit a draft |
| `drafts.editSavedSnippet` | `zulip.api.drafts.editSavedSnippet` | `write` | Edit a saved snippet |
| `drafts.getDrafts` | `zulip.api.drafts.getDrafts` | `read` | Get drafts |
| `drafts.getSavedSnippets` | `zulip.api.drafts.getSavedSnippets` | `read` | Get all saved snippets |
| `invites.createInviteLink` | `zulip.api.invites.createInviteLink` | `destructive` | Create a reusable invitation link |
| `invites.getInvites` | `zulip.api.invites.getInvites` | `read` | Get all invitations |
| `invites.resendEmailInvite` | `zulip.api.invites.resendEmailInvite` | `destructive` | Resend an email invitation |
| `invites.revokeEmailInvite` | `zulip.api.invites.revokeEmailInvite` | `destructive` | Revoke an email invitation |
| `invites.revokeInviteLink` | `zulip.api.invites.revokeInviteLink` | `destructive` | Revoke a reusable invitation link |
| `invites.sendInvites` | `zulip.api.invites.sendInvites` | `destructive` | Send invitations |
| `messages.addReaction` | `zulip.api.messages.addReaction` | `destructive` | Add an emoji reaction |
| `messages.checkMessagesMatchNarrow` | `zulip.api.messages.checkMessagesMatchNarrow` | `read` | Check if messages match a narrow |
| `messages.checkThumbnailStatus` | `zulip.api.messages.checkThumbnailStatus` | `read` | Check thumbnail status |
| `messages.deleteMessage` | `zulip.api.messages.deleteMessage` | `destructive` | Delete a message |
| `messages.getMessage` | `zulip.api.messages.getMessage` | `read` | Fetch a single message |
| `messages.getMessageHistory` | `zulip.api.messages.getMessageHistory` | `read` | Get a message's edit history |
| `messages.getMessages` | `zulip.api.messages.getMessages` | `read` | Get messages |
| `messages.getReadReceipts` | `zulip.api.messages.getReadReceipts` | `read` | Get a message's read receipts |
| `messages.markAllAsRead` | `zulip.api.messages.markAllAsRead` | `destructive` | Mark all messages as read |
| `messages.markStreamAsRead` | `zulip.api.messages.markStreamAsRead` | `write` | Mark messages in a channel as read |
| `messages.markTopicAsRead` | `zulip.api.messages.markTopicAsRead` | `write` | Mark messages in a topic as read |
| `messages.removeReaction` | `zulip.api.messages.removeReaction` | `destructive` | Remove an emoji reaction |
| `messages.renderMessage` | `zulip.api.messages.renderMessage` | `read` | Render a message |
| `messages.reportMessage` | `zulip.api.messages.reportMessage` | `destructive` | Report a message |
| `messages.sendMessage` | `zulip.api.messages.sendMessage` | `destructive` | Send a message |
| `messages.updateMessage` | `zulip.api.messages.updateMessage` | `destructive` | Edit a message |
| `messages.updateMessageFlags` | `zulip.api.messages.updateMessageFlags` | `write` | Update personal message flags |
| `messages.updateMessageFlagsForNarrow` | `zulip.api.messages.updateMessageFlagsForNarrow` | `write` | Update personal message flags for narrow |
| `navigationViews.addNavigationView` | `zulip.api.navigationViews.addNavigationView` | `write` | Add a navigation view |
| `navigationViews.editNavigationView` | `zulip.api.navigationViews.editNavigationView` | `write` | Update the navigation view |
| `navigationViews.getNavigationViews` | `zulip.api.navigationViews.getNavigationViews` | `read` | Get all navigation views |
| `navigationViews.removeNavigationView` | `zulip.api.navigationViews.removeNavigationView` | `destructive` | Remove a navigation view |
| `realTimeEvents.deleteQueue` | `zulip.api.realTimeEvents.deleteQueue` | `destructive` | Delete an event queue |
| `realTimeEvents.getEvents` | `zulip.api.realTimeEvents.getEvents` | `read` | Get events from an event queue |
| `realTimeEvents.registerQueue` | `zulip.api.realTimeEvents.registerQueue` | `write` | Register an event queue |
| `reminders.createMessageReminder` | `zulip.api.reminders.createMessageReminder` | `destructive` | Create a message reminder |
| `reminders.deleteReminder` | `zulip.api.reminders.deleteReminder` | `destructive` | Delete a reminder |
| `reminders.getReminders` | `zulip.api.reminders.getReminders` | `read` | Get reminders |
| `scheduledMessages.createScheduledMessage` | `zulip.api.scheduledMessages.createScheduledMessage` | `destructive` | Create a scheduled message |
| `scheduledMessages.deleteScheduledMessage` | `zulip.api.scheduledMessages.deleteScheduledMessage` | `destructive` | Delete a scheduled message |
| `scheduledMessages.getScheduledMessages` | `zulip.api.scheduledMessages.getScheduledMessages` | `read` | Get scheduled messages |
| `scheduledMessages.updateScheduledMessage` | `zulip.api.scheduledMessages.updateScheduledMessage` | `destructive` | Edit a scheduled message |
| `serverAndOrganizations.addCodePlayground` | `zulip.api.serverAndOrganizations.addCodePlayground` | `write` | Add a code playground |
| `serverAndOrganizations.addLinkifier` | `zulip.api.serverAndOrganizations.addLinkifier` | `write` | Add a linkifier |
| `serverAndOrganizations.addRealmDomain` | `zulip.api.serverAndOrganizations.addRealmDomain` | `destructive` | Add an allowed domain |
| `serverAndOrganizations.createCustomProfileField` | `zulip.api.serverAndOrganizations.createCustomProfileField` | `write` | Create a custom profile field |
| `serverAndOrganizations.deactivateCustomEmoji` | `zulip.api.serverAndOrganizations.deactivateCustomEmoji` | `destructive` | Deactivate custom emoji |
| `serverAndOrganizations.deleteCustomProfileField` | `zulip.api.serverAndOrganizations.deleteCustomProfileField` | `destructive` | Delete a custom profile field |
| `serverAndOrganizations.deleteRealmDomain` | `zulip.api.serverAndOrganizations.deleteRealmDomain` | `destructive` | Remove an allowed domain |
| `serverAndOrganizations.deleteRealmExport` | `zulip.api.serverAndOrganizations.deleteRealmExport` | `destructive` | Delete a data export |
| `serverAndOrganizations.getCustomEmoji` | `zulip.api.serverAndOrganizations.getCustomEmoji` | `read` | Get all custom emoji |
| `serverAndOrganizations.getCustomProfileFields` | `zulip.api.serverAndOrganizations.getCustomProfileFields` | `read` | Get all custom profile fields |
| `serverAndOrganizations.getLinkifiers` | `zulip.api.serverAndOrganizations.getLinkifiers` | `read` | Get linkifiers |
| `serverAndOrganizations.getPresence` | `zulip.api.serverAndOrganizations.getPresence` | `read` | Get presence of all users |
| `serverAndOrganizations.getRealmDomains` | `zulip.api.serverAndOrganizations.getRealmDomains` | `read` | Get allowed domains |
| `serverAndOrganizations.getRealmExportConsents` | `zulip.api.serverAndOrganizations.getRealmExportConsents` | `read` | Get data export consent state |
| `serverAndOrganizations.getRealmExports` | `zulip.api.serverAndOrganizations.getRealmExports` | `read` | Get all data exports |
| `serverAndOrganizations.getServerSettings` | `zulip.api.serverAndOrganizations.getServerSettings` | `read` | Get server settings |
| `serverAndOrganizations.patchRealmDomain` | `zulip.api.serverAndOrganizations.patchRealmDomain` | `destructive` | Update an allowed domain |
| `serverAndOrganizations.removeCodePlayground` | `zulip.api.serverAndOrganizations.removeCodePlayground` | `destructive` | Remove a code playground |
| `serverAndOrganizations.removeLinkifier` | `zulip.api.serverAndOrganizations.removeLinkifier` | `destructive` | Remove a linkifier |
| `serverAndOrganizations.reorderCustomProfileFields` | `zulip.api.serverAndOrganizations.reorderCustomProfileFields` | `write` | Reorder custom profile fields |
| `serverAndOrganizations.reorderLinkifiers` | `zulip.api.serverAndOrganizations.reorderLinkifiers` | `write` | Reorder linkifiers |
| `serverAndOrganizations.testWelcomeBotCustomMessage` | `zulip.api.serverAndOrganizations.testWelcomeBotCustomMessage` | `destructive` | Test welcome bot custom message |
| `serverAndOrganizations.updateCustomProfileField` | `zulip.api.serverAndOrganizations.updateCustomProfileField` | `write` | Update a custom profile field |
| `serverAndOrganizations.updateLinkifier` | `zulip.api.serverAndOrganizations.updateLinkifier` | `write` | Update a linkifier |
| `serverAndOrganizations.updateRealmUserSettingsDefaults` | `zulip.api.serverAndOrganizations.updateRealmUserSettingsDefaults` | `write` | Update realm-level defaults of user settings |
| `users.addAlertWords` | `zulip.api.users.addAlertWords` | `write` | Add alert words |
| `users.createUserGroup` | `zulip.api.users.createUserGroup` | `destructive` | Create a user group |
| `users.deactivateUser` | `zulip.api.users.deactivateUser` | `destructive` | Deactivate a user |
| `users.deactivateUserGroup` | `zulip.api.users.deactivateUserGroup` | `destructive` | Deactivate a user group |
| `users.deleteAvatar` | `zulip.api.users.deleteAvatar` | `destructive` | Delete your profile picture |
| `users.getAlertWords` | `zulip.api.users.getAlertWords` | `read` | Get all alert words |
| `users.getAttachments` | `zulip.api.users.getAttachments` | `read` | Get attachments |
| `users.getIsUserGroupMember` | `zulip.api.users.getIsUserGroupMember` | `read` | Get user group membership status |
| `users.getOwnUser` | `zulip.api.users.getOwnUser` | `read` | Get own user |
| `users.getUser` | `zulip.api.users.getUser` | `read` | Get a user |
| `users.getUserByEmail` | `zulip.api.users.getUserByEmail` | `read` | Get a user by email |
| `users.getUserGroupMembers` | `zulip.api.users.getUserGroupMembers` | `read` | Get user group members |
| `users.getUserGroups` | `zulip.api.users.getUserGroups` | `read` | Get user groups |
| `users.getUserGroupSubgroups` | `zulip.api.users.getUserGroupSubgroups` | `read` | Get subgroups of a user group |
| `users.getUserPresence` | `zulip.api.users.getUserPresence` | `read` | Get a user's presence |
| `users.getUsers` | `zulip.api.users.getUsers` | `read` | Get users |
| `users.getUserStatus` | `zulip.api.users.getUserStatus` | `read` | Get a user's status |
| `users.muteUser` | `zulip.api.users.muteUser` | `write` | Mute a user |
| `users.reactivateUser` | `zulip.api.users.reactivateUser` | `destructive` | Reactivate a user |
| `users.removeAlertWords` | `zulip.api.users.removeAlertWords` | `destructive` | Remove alert words |
| `users.removeAttachment` | `zulip.api.users.removeAttachment` | `destructive` | Delete an attachment |
| `users.removeProfileData` | `zulip.api.users.removeProfileData` | `destructive` | Remove your profile data |
| `users.setTypingStatus` | `zulip.api.users.setTypingStatus` | `destructive` | Set "typing" status |
| `users.setTypingStatusForMessageEdit` | `zulip.api.users.setTypingStatusForMessageEdit` | `destructive` | Set "typing" status for message editing |
| `users.unmuteUser` | `zulip.api.users.unmuteUser` | `destructive` | Unmute a user |
| `users.updatePresence` | `zulip.api.users.updatePresence` | `write` | Update your presence |
| `users.updateProfileData` | `zulip.api.users.updateProfileData` | `write` | Update your profile data |
| `users.updateSettings` | `zulip.api.users.updateSettings` | `write` | Update settings |
| `users.updateStatus` | `zulip.api.users.updateStatus` | `write` | Update your status |
| `users.updateStatusForUser` | `zulip.api.users.updateStatusForUser` | `destructive` | Update user status |
| `users.updateUser` | `zulip.api.users.updateUser` | `write` | Update a user |
| `users.updateUserByEmail` | `zulip.api.users.updateUserByEmail` | `write` | Update a user by email |
| `users.updateUserGroup` | `zulip.api.users.updateUserGroup` | `destructive` | Update a user group |
| `users.updateUserGroupMembers` | `zulip.api.users.updateUserGroupMembers` | `destructive` | Update user group members |
| `users.updateUserGroupSubgroups` | `zulip.api.users.updateUserGroupSubgroups` | `destructive` | Update subgroups of a user group |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/zulip

## License

Apache-2.0
