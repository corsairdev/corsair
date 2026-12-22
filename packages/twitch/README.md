# @corsair-dev/twitch

Use the Twitch Helix API to manage channels, streams, videos, chat moderation and EventSub subscriptions across 137 operations.

## Install

```bash
pnpm add @corsair-dev/twitch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ads.getSchedule` | `twitch.api.ads.getSchedule` | `read` | Get Ad Schedule through Twitch Helix. See Twitch's authorization rules for channel:read:ads. |
| `ads.snoozeNext` | `twitch.api.ads.snoozeNext` | `write` | Snooze Next Ad through Twitch Helix. See Twitch's authorization rules for channel:manage:ads. |
| `ads.startCommercial` | `twitch.api.ads.startCommercial` | `destructive` | Start Commercial through Twitch Helix. See Twitch's authorization rules for channel:edit:commercial. |
| `analytics.getExtension` | `twitch.api.analytics.getExtension` | `read` | Get Extension Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:extensions. |
| `analytics.getGame` | `twitch.api.analytics.getGame` | `read` | Get Game Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:games. |
| `bits.getCustomPowerUp` | `twitch.api.bits.getCustomPowerUp` | `read` | Get Custom Power-up through Twitch Helix. See Twitch's authorization rules for bits:read. |
| `bits.getLeaderboard` | `twitch.api.bits.getLeaderboard` | `read` | Get Bits Leaderboard through Twitch Helix. See Twitch's authorization rules for bits:read. |
| `bits.listCheermotes` | `twitch.api.bits.listCheermotes` | `read` | Get Cheermotes through Twitch Helix. |
| `bits.listExtensionTransactions` | `twitch.api.bits.listExtensionTransactions` | `read` | Get Extension Transactions through Twitch Helix. |
| `channelPoints.createCustomRewards` | `twitch.api.channelPoints.createCustomRewards` | `write` | Create Custom Rewards through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.deleteCustomReward` | `twitch.api.channelPoints.deleteCustomReward` | `destructive` | Delete Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.getCustomReward` | `twitch.api.channelPoints.getCustomReward` | `read` | Get Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions. |
| `channelPoints.getCustomRewardRedemption` | `twitch.api.channelPoints.getCustomRewardRedemption` | `read` | Get Custom Reward Redemption through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions. |
| `channelPoints.updateCustomReward` | `twitch.api.channelPoints.updateCustomReward` | `write` | Update Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.updateRedemptionStatus` | `twitch.api.channelPoints.updateRedemptionStatus` | `destructive` | Update Redemption Status through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channels.getFollowed` | `twitch.api.channels.getFollowed` | `read` | Get Followed Channels through Twitch Helix. See Twitch's authorization rules for user:read:follows. |
| `channels.list` | `twitch.api.channels.list` | `read` | Get Channel Information through Twitch Helix. |
| `channels.listEditors` | `twitch.api.channels.listEditors` | `read` | Get Channel Editors through Twitch Helix. See Twitch's authorization rules for channel:read:editors. |
| `channels.listFollowers` | `twitch.api.channels.listFollowers` | `read` | Get Channel Followers through Twitch Helix. See Twitch's authorization rules for moderator:read:followers. |
| `channels.update` | `twitch.api.channels.update` | `write` | Modify Channel Information through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast. |
| `charity.getCampaign` | `twitch.api.charity.getCampaign` | `read` | Get Charity Campaign through Twitch Helix. See Twitch's authorization rules for channel:read:charity. |
| `charity.listCampaignDonations` | `twitch.api.charity.listCampaignDonations` | `read` | Get Charity Campaign Donations through Twitch Helix. See Twitch's authorization rules for channel:read:charity. |
| `chat.getPinnedMessage` | `twitch.api.chat.getPinnedMessage` | `read` | Get Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, moderator:read:chat_messages, user:bot, channel:bot. |
| `chat.getSharedSession` | `twitch.api.chat.getSharedSession` | `read` | Get Shared Chat Session through Twitch Helix. |
| `chat.listChannelBadges` | `twitch.api.chat.listChannelBadges` | `read` | Get Channel Chat Badges through Twitch Helix. |
| `chat.listChannelEmotes` | `twitch.api.chat.listChannelEmotes` | `read` | Get Channel Emotes through Twitch Helix. |
| `chat.listEmoteSets` | `twitch.api.chat.listEmoteSets` | `read` | Get Emote Sets through Twitch Helix. |
| `chat.listGlobalChatBadges` | `twitch.api.chat.listGlobalChatBadges` | `read` | Get Global Chat Badges through Twitch Helix. |
| `chat.listGlobalEmotes` | `twitch.api.chat.listGlobalEmotes` | `read` | Get Global Emotes through Twitch Helix. |
| `chat.listParticipants` | `twitch.api.chat.listParticipants` | `read` | Get Chatters through Twitch Helix. See Twitch's authorization rules for moderator:read:chatters. |
| `chat.listSettings` | `twitch.api.chat.listSettings` | `read` | Get Chat Settings through Twitch Helix. |
| `chat.listUserColors` | `twitch.api.chat.listUserColors` | `read` | Get User Chat Color through Twitch Helix. |
| `chat.listUserEmotes` | `twitch.api.chat.listUserEmotes` | `read` | Get User Emotes through Twitch Helix. See Twitch's authorization rules for user:read:emotes. |
| `chat.pinMessage` | `twitch.api.chat.pinMessage` | `destructive` | Pin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.sendAnnouncement` | `twitch.api.chat.sendAnnouncement` | `destructive` | Send Chat Announcement through Twitch Helix. See Twitch's authorization rules for moderator:manage:announcements, user:bot, channel:bot. |
| `chat.sendMessage` | `twitch.api.chat.sendMessage` | `destructive` | Send Chat Message through Twitch Helix. See Twitch's authorization rules for user:write:chat, user:bot, channel:bot. |
| `chat.sendShoutout` | `twitch.api.chat.sendShoutout` | `destructive` | Send a Shoutout through Twitch Helix. See Twitch's authorization rules for moderator:manage:shoutouts, user:bot, channel:bot. |
| `chat.unpinMessage` | `twitch.api.chat.unpinMessage` | `destructive` | Unpin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.updatePinnedMessage` | `twitch.api.chat.updatePinnedMessage` | `write` | Update Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.updateSettings` | `twitch.api.chat.updateSettings` | `write` | Update Chat Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_settings. |
| `chat.updateUserColor` | `twitch.api.chat.updateUserColor` | `write` | Update User Chat Color through Twitch Helix. See Twitch's authorization rules for user:manage:chat_color. |
| `classificationLabels.getContent` | `twitch.api.classificationLabels.getContent` | `read` | Get Content Classification Labels through Twitch Helix. |
| `clips.create` | `twitch.api.clips.create` | `destructive` | Create Clip through Twitch Helix. See Twitch's authorization rules for clips:edit. |
| `clips.createFromVod` | `twitch.api.clips.createFromVod` | `destructive` | Create Clip From VOD through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips. |
| `clips.list` | `twitch.api.clips.list` | `read` | Get Clips through Twitch Helix. |
| `clips.listDownloads` | `twitch.api.clips.listDownloads` | `read` | Get Clips Download through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips. |
| `conduits.create` | `twitch.api.conduits.create` | `write` | Create Conduits through Twitch Helix. |
| `conduits.delete` | `twitch.api.conduits.delete` | `destructive` | Delete Conduit through Twitch Helix. |
| `conduits.list` | `twitch.api.conduits.list` | `read` | Get Conduits through Twitch Helix. |
| `conduits.listShards` | `twitch.api.conduits.listShards` | `read` | Get Conduit Shards through Twitch Helix. |
| `conduits.update` | `twitch.api.conduits.update` | `destructive` | Update Conduits through Twitch Helix. |
| `conduits.updateShards` | `twitch.api.conduits.updateShards` | `write` | Update Conduit Shards through Twitch Helix. |
| `entitlements.listDrops` | `twitch.api.entitlements.listDrops` | `read` | Get Drops Entitlements through Twitch Helix. |
| `entitlements.updateDrops` | `twitch.api.entitlements.updateDrops` | `write` | Update Drops Entitlements through Twitch Helix. |
| `eventSub.create` | `twitch.api.eventSub.create` | `write` | Create EventSub Subscription through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions. |
| `eventSub.delete` | `twitch.api.eventSub.delete` | `destructive` | Delete EventSub Subscription through Twitch Helix. |
| `eventSub.list` | `twitch.api.eventSub.list` | `read` | Get EventSub Subscriptions through Twitch Helix. |
| `extensions.getReleased` | `twitch.api.extensions.getReleased` | `read` | Get Released Extensions through Twitch Helix. |
| `extensions.listLiveChannels` | `twitch.api.extensions.listLiveChannels` | `read` | Get Extension Live Channels through Twitch Helix. |
| `games.getTop` | `twitch.api.games.getTop` | `read` | Get Top Games through Twitch Helix. |
| `games.list` | `twitch.api.games.list` | `read` | Get Games through Twitch Helix. |
| `goals.list` | `twitch.api.goals.list` | `read` | Get Creator Goals through Twitch Helix. See Twitch's authorization rules for channel:read:goals. |
| `guestStar.assignSlot` | `twitch.api.guestStar.assignSlot` | `write` | Assign Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.createSession` | `twitch.api.guestStar.createSession` | `write` | Create Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.deleteInvite` | `twitch.api.guestStar.deleteInvite` | `destructive` | Delete Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.deleteSlot` | `twitch.api.guestStar.deleteSlot` | `destructive` | Delete Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.endSession` | `twitch.api.guestStar.endSession` | `destructive` | End Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.getChannelSettings` | `twitch.api.guestStar.getChannelSettings` | `read` | Get Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.getSession` | `twitch.api.guestStar.getSession` | `read` | Get Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.listInvites` | `twitch.api.guestStar.listInvites` | `read` | Get Guest Star Invites through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.sendInvite` | `twitch.api.guestStar.sendInvite` | `destructive` | Send Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.updateChannelSettings` | `twitch.api.guestStar.updateChannelSettings` | `destructive` | Update Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.updateSlot` | `twitch.api.guestStar.updateSlot` | `write` | Update Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.updateSlotSettings` | `twitch.api.guestStar.updateSlotSettings` | `write` | Update Guest Star Slot Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `hypeTrain.getStatus` | `twitch.api.hypeTrain.getStatus` | `read` | Get Hype Train Status through Twitch Helix. See Twitch's authorization rules for channel:read:hype_train. |
| `moderation.addBlockedTerm` | `twitch.api.moderation.addBlockedTerm` | `write` | Add Blocked Term through Twitch Helix. See Twitch's authorization rules for moderator:manage:blocked_terms. |
| `moderation.addChannelModerator` | `twitch.api.moderation.addChannelModerator` | `write` | Add Channel Moderator through Twitch Helix. See Twitch's authorization rules for channel:manage:moderators. |
| `moderation.addChannelVip` | `twitch.api.moderation.addChannelVip` | `write` | Add Channel VIP through Twitch Helix. See Twitch's authorization rules for channel:manage:vips. |
| `moderation.addSuspiciousStatusToChatUser` | `twitch.api.moderation.addSuspiciousStatusToChatUser` | `write` | Add Suspicious Status to Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:suspicious_users. |
| `moderation.banUser` | `twitch.api.moderation.banUser` | `destructive` | Ban User through Twitch Helix. See Twitch's authorization rules for moderator:manage:banned_users, user:bot. |
| `moderation.checkAutomodStatus` | `twitch.api.moderation.checkAutomodStatus` | `read` | Check AutoMod Status through Twitch Helix. See Twitch's authorization rules for moderation:read. |
| `moderation.deleteMessages` | `twitch.api.moderation.deleteMessages` | `destructive` | Delete Chat Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages. |
| `moderation.getShieldModeStatus` | `twitch.api.moderation.getShieldModeStatus` | `read` | Get Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:read:shield_mode, moderator:manage:shield_mode. |
| `moderation.listAutomodSettings` | `twitch.api.moderation.listAutomodSettings` | `read` | Get AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:read:automod_settings, moderator:manage:automod_settings. |
| `moderation.listBannedUsers` | `twitch.api.moderation.listBannedUsers` | `read` | Get Banned Users through Twitch Helix. See Twitch's authorization rules for moderation:read, moderator:manage:banned_users. |
| `moderation.listBlockedTerms` | `twitch.api.moderation.listBlockedTerms` | `read` | Get Blocked Terms through Twitch Helix. See Twitch's authorization rules for moderator:read:blocked_terms, moderator:manage:blocked_terms. |
| `moderation.listModeratedChannels` | `twitch.api.moderation.listModeratedChannels` | `read` | Get Moderated Channels through Twitch Helix. See Twitch's authorization rules for user:read:moderated_channels. |
| `moderation.listModerators` | `twitch.api.moderation.listModerators` | `read` | Get Moderators through Twitch Helix. See Twitch's authorization rules for moderation:read, channel:manage:moderators. |
| `moderation.listUnbanRequests` | `twitch.api.moderation.listUnbanRequests` | `read` | Get Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:read:unban_requests, moderator:manage:unban_requests. |
| `moderation.listVips` | `twitch.api.moderation.listVips` | `read` | Get VIPs through Twitch Helix. See Twitch's authorization rules for channel:read:vips, channel:manage:vips. |
| `moderation.manageHeldAutomodMessages` | `twitch.api.moderation.manageHeldAutomodMessages` | `destructive` | Manage Held AutoMod Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:automod. |
| `moderation.removeBlockedTerm` | `twitch.api.moderation.removeBlockedTerm` | `destructive` | Remove Blocked Term through Twitch Helix. See Twitch's authorization rules for moderator:manage:blocked_terms. |
| `moderation.removeChannelModerator` | `twitch.api.moderation.removeChannelModerator` | `destructive` | Remove Channel Moderator through Twitch Helix. See Twitch's authorization rules for channel:manage:moderators. |
| `moderation.removeChannelVip` | `twitch.api.moderation.removeChannelVip` | `destructive` | Remove Channel VIP through Twitch Helix. See Twitch's authorization rules for channel:manage:vips. |
| `moderation.removeSuspiciousStatusFromChatUser` | `twitch.api.moderation.removeSuspiciousStatusFromChatUser` | `destructive` | Remove Suspicious Status From Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:suspicious_users. |
| `moderation.resolveUnbanRequests` | `twitch.api.moderation.resolveUnbanRequests` | `write` | Resolve Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:manage:unban_requests. |
| `moderation.unbanUser` | `twitch.api.moderation.unbanUser` | `destructive` | Unban User through Twitch Helix. See Twitch's authorization rules for moderator:manage:banned_users, user:bot. |
| `moderation.updateAutomodSettings` | `twitch.api.moderation.updateAutomodSettings` | `write` | Update AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:automod_settings. |
| `moderation.updateShieldModeStatus` | `twitch.api.moderation.updateShieldModeStatus` | `write` | Update Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:manage:shield_mode. |
| `moderation.warnChatUser` | `twitch.api.moderation.warnChatUser` | `destructive` | Warn Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:warnings. |
| `polls.create` | `twitch.api.polls.create` | `write` | Create Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls. |
| `polls.end` | `twitch.api.polls.end` | `destructive` | End Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls. |
| `polls.list` | `twitch.api.polls.list` | `read` | Get Polls through Twitch Helix. See Twitch's authorization rules for channel:read:polls, channel:manage:polls. |
| `predictions.create` | `twitch.api.predictions.create` | `write` | Create Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions. |
| `predictions.end` | `twitch.api.predictions.end` | `destructive` | End Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions. |
| `predictions.list` | `twitch.api.predictions.list` | `read` | Get Predictions through Twitch Helix. See Twitch's authorization rules for channel:read:predictions, channel:manage:predictions. |
| `raids.cancel` | `twitch.api.raids.cancel` | `destructive` | Cancel a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids. |
| `raids.start` | `twitch.api.raids.start` | `destructive` | Start a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids. |
| `schedule.createSegment` | `twitch.api.schedule.createSegment` | `write` | Create Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.deleteSegment` | `twitch.api.schedule.deleteSegment` | `destructive` | Delete Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.getCalendar` | `twitch.api.schedule.getCalendar` | `read` | Get Channel iCalendar through Twitch Helix. |
| `schedule.list` | `twitch.api.schedule.list` | `read` | Get Channel Stream Schedule through Twitch Helix. |
| `schedule.updateSegment` | `twitch.api.schedule.updateSegment` | `write` | Update Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.updateSettings` | `twitch.api.schedule.updateSettings` | `write` | Update Channel Stream Schedule through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `search.categories` | `twitch.api.search.categories` | `read` | Search Categories through Twitch Helix. |
| `search.channels` | `twitch.api.search.channels` | `read` | Search Channels through Twitch Helix. |
| `streams.createMarker` | `twitch.api.streams.createMarker` | `write` | Create Stream Marker through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast. |
| `streams.getFollowed` | `twitch.api.streams.getFollowed` | `read` | Get Followed Streams through Twitch Helix. See Twitch's authorization rules for user:read:follows. |
| `streams.getKey` | `twitch.api.streams.getKey` | `destructive` | Get Stream Key through Twitch Helix. See Twitch's authorization rules for channel:read:stream_key. |
| `streams.list` | `twitch.api.streams.list` | `read` | Get Streams through Twitch Helix. |
| `streams.listMarkers` | `twitch.api.streams.listMarkers` | `read` | Get Stream Markers through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, channel:manage:broadcast. |
| `subscriptions.checkUser` | `twitch.api.subscriptions.checkUser` | `read` | Check User Subscription through Twitch Helix. See Twitch's authorization rules for user:read:subscriptions. |
| `subscriptions.list` | `twitch.api.subscriptions.list` | `read` | Get Broadcaster Subscriptions through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions. |
| `teams.get` | `twitch.api.teams.get` | `read` | Get Teams through Twitch Helix. |
| `teams.listForChannel` | `twitch.api.teams.listForChannel` | `read` | Get Channel Teams through Twitch Helix. |
| `users.block` | `twitch.api.users.block` | `write` | Block User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users. |
| `users.getAuthorization` | `twitch.api.users.getAuthorization` | `read` | Get Authorization By User through Twitch Helix. |
| `users.getBlockList` | `twitch.api.users.getBlockList` | `read` | Get User Block List through Twitch Helix. See Twitch's authorization rules for user:read:blocked_users, user:manage:blocked_users. |
| `users.list` | `twitch.api.users.list` | `read` | Get Users through Twitch Helix. |
| `users.listActiveExtensions` | `twitch.api.users.listActiveExtensions` | `read` | Get User Active Extensions through Twitch Helix. |
| `users.listExtensions` | `twitch.api.users.listExtensions` | `read` | Get User Extensions through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, user:edit:broadcast, channel:manage:extensions. |
| `users.unblock` | `twitch.api.users.unblock` | `destructive` | Unblock User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users. |
| `users.update` | `twitch.api.users.update` | `write` | Update User through Twitch Helix. See Twitch's authorization rules for user:edit. |
| `users.updateExtensions` | `twitch.api.users.updateExtensions` | `write` | Update User Extensions through Twitch Helix. See Twitch's authorization rules for user:edit:broadcast, channel:manage:extensions. |
| `videos.deleteMany` | `twitch.api.videos.deleteMany` | `destructive` | Delete Videos through Twitch Helix. See Twitch's authorization rules for channel:manage:videos. |
| `videos.list` | `twitch.api.videos.list` | `read` | Get Videos through Twitch Helix. |
| `whispers.send` | `twitch.api.whispers.send` | `destructive` | Send Whisper through Twitch Helix. See Twitch's authorization rules for user:manage:whispers. |

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 85 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twitch

## License

Apache-2.0
