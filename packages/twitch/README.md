# @corsair-dev/twitch

Use the Twitch Helix API to manage channels, streams, videos, chat moderation and EventSub subscriptions across 137 operations.

## Install

```bash
pnpm add @corsair-dev/twitch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `ads.getAdSchedule` | `twitch.api.ads.getAdSchedule` | `read` | Get Ad Schedule through Twitch Helix. See Twitch's authorization rules for channel:read:ads. |
| `ads.snoozeNextAd` | `twitch.api.ads.snoozeNextAd` | `write` | Snooze Next Ad through Twitch Helix. See Twitch's authorization rules for channel:manage:ads. |
| `ads.startCommercial` | `twitch.api.ads.startCommercial` | `destructive` | Start Commercial through Twitch Helix. See Twitch's authorization rules for channel:edit:commercial. |
| `analytics.getExtension` | `twitch.api.analytics.getExtension` | `read` | Get Extension Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:extensions. |
| `analytics.getGame` | `twitch.api.analytics.getGame` | `read` | Get Game Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:games. |
| `bits.getBitsLeaderboard` | `twitch.api.bits.getBitsLeaderboard` | `read` | Get Bits Leaderboard through Twitch Helix. See Twitch's authorization rules for bits:read. |
| `bits.getCheermotes` | `twitch.api.bits.getCheermotes` | `read` | Get Cheermotes through Twitch Helix. |
| `bits.getCustomPowerUp` | `twitch.api.bits.getCustomPowerUp` | `read` | Get Custom Power-up through Twitch Helix. See Twitch's authorization rules for bits:read. |
| `bits.getExtensionTransactions` | `twitch.api.bits.getExtensionTransactions` | `read` | Get Extension Transactions through Twitch Helix. |
| `channelPoints.createCustomRewards` | `twitch.api.channelPoints.createCustomRewards` | `write` | Create Custom Rewards through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.deleteCustomReward` | `twitch.api.channelPoints.deleteCustomReward` | `destructive` | Delete Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.getCustomReward` | `twitch.api.channelPoints.getCustomReward` | `read` | Get Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions. |
| `channelPoints.getCustomRewardRedemption` | `twitch.api.channelPoints.getCustomRewardRedemption` | `read` | Get Custom Reward Redemption through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions. |
| `channelPoints.updateCustomReward` | `twitch.api.channelPoints.updateCustomReward` | `write` | Update Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channelPoints.updateRedemptionStatus` | `twitch.api.channelPoints.updateRedemptionStatus` | `destructive` | Update Redemption Status through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions. |
| `channels.getChannelEditors` | `twitch.api.channels.getChannelEditors` | `read` | Get Channel Editors through Twitch Helix. See Twitch's authorization rules for channel:read:editors. |
| `channels.getChannelFollowers` | `twitch.api.channels.getChannelFollowers` | `read` | Get Channel Followers through Twitch Helix. See Twitch's authorization rules for moderator:read:followers. |
| `channels.getChannelInformation` | `twitch.api.channels.getChannelInformation` | `read` | Get Channel Information through Twitch Helix. |
| `channels.getFollowed` | `twitch.api.channels.getFollowed` | `read` | Get Followed Channels through Twitch Helix. See Twitch's authorization rules for user:read:follows. |
| `channels.updateChannelInformation` | `twitch.api.channels.updateChannelInformation` | `write` | Modify Channel Information through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast. |
| `charity.getCharityCampaign` | `twitch.api.charity.getCharityCampaign` | `read` | Get Charity Campaign through Twitch Helix. See Twitch's authorization rules for channel:read:charity. |
| `charity.getCharityCampaignDonations` | `twitch.api.charity.getCharityCampaignDonations` | `read` | Get Charity Campaign Donations through Twitch Helix. See Twitch's authorization rules for channel:read:charity. |
| `chat.getChannelChatBadges` | `twitch.api.chat.getChannelChatBadges` | `read` | Get Channel Chat Badges through Twitch Helix. |
| `chat.getChannelEmotes` | `twitch.api.chat.getChannelEmotes` | `read` | Get Channel Emotes through Twitch Helix. |
| `chat.getChatSettings` | `twitch.api.chat.getChatSettings` | `read` | Get Chat Settings through Twitch Helix. |
| `chat.getChatters` | `twitch.api.chat.getChatters` | `read` | Get Chatters through Twitch Helix. See Twitch's authorization rules for moderator:read:chatters. |
| `chat.getEmoteSets` | `twitch.api.chat.getEmoteSets` | `read` | Get Emote Sets through Twitch Helix. |
| `chat.getGlobalChatBadges` | `twitch.api.chat.getGlobalChatBadges` | `read` | Get Global Chat Badges through Twitch Helix. |
| `chat.getGlobalEmotes` | `twitch.api.chat.getGlobalEmotes` | `read` | Get Global Emotes through Twitch Helix. |
| `chat.getPinnedChatMessage` | `twitch.api.chat.getPinnedChatMessage` | `read` | Get Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, moderator:read:chat_messages, user:bot, channel:bot. |
| `chat.getSharedChatSession` | `twitch.api.chat.getSharedChatSession` | `read` | Get Shared Chat Session through Twitch Helix. |
| `chat.getUserChatColor` | `twitch.api.chat.getUserChatColor` | `read` | Get User Chat Color through Twitch Helix. |
| `chat.getUserEmotes` | `twitch.api.chat.getUserEmotes` | `read` | Get User Emotes through Twitch Helix. See Twitch's authorization rules for user:read:emotes. |
| `chat.pinChatMessage` | `twitch.api.chat.pinChatMessage` | `destructive` | Pin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.sendChatAnnouncement` | `twitch.api.chat.sendChatAnnouncement` | `destructive` | Send Chat Announcement through Twitch Helix. See Twitch's authorization rules for moderator:manage:announcements, user:bot, channel:bot. |
| `chat.sendChatMessage` | `twitch.api.chat.sendChatMessage` | `destructive` | Send Chat Message through Twitch Helix. See Twitch's authorization rules for user:write:chat, user:bot, channel:bot. |
| `chat.sendShoutout` | `twitch.api.chat.sendShoutout` | `destructive` | Send a Shoutout through Twitch Helix. See Twitch's authorization rules for moderator:manage:shoutouts, user:bot, channel:bot. |
| `chat.unpinChatMessage` | `twitch.api.chat.unpinChatMessage` | `destructive` | Unpin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.updateChatSettings` | `twitch.api.chat.updateChatSettings` | `write` | Update Chat Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_settings. |
| `chat.updatePinnedChatMessage` | `twitch.api.chat.updatePinnedChatMessage` | `write` | Update Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot. |
| `chat.updateUserChatColor` | `twitch.api.chat.updateUserChatColor` | `write` | Update User Chat Color through Twitch Helix. See Twitch's authorization rules for user:manage:chat_color. |
| `classificationLabels.getContentClassificationLabels` | `twitch.api.classificationLabels.getContentClassificationLabels` | `read` | Get Content Classification Labels through Twitch Helix. |
| `clips.create` | `twitch.api.clips.create` | `destructive` | Create Clip through Twitch Helix. See Twitch's authorization rules for clips:edit. |
| `clips.createFromVod` | `twitch.api.clips.createFromVod` | `destructive` | Create Clip From VOD through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips. |
| `clips.getClipsDownload` | `twitch.api.clips.getClipsDownload` | `read` | Get Clips Download through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips. |
| `clips.list` | `twitch.api.clips.list` | `read` | Get Clips through Twitch Helix. |
| `conduits.createConduits` | `twitch.api.conduits.createConduits` | `write` | Create Conduits through Twitch Helix. |
| `conduits.deleteConduit` | `twitch.api.conduits.deleteConduit` | `destructive` | Delete Conduit through Twitch Helix. |
| `conduits.getConduits` | `twitch.api.conduits.getConduits` | `read` | Get Conduits through Twitch Helix. |
| `conduits.getConduitShards` | `twitch.api.conduits.getConduitShards` | `read` | Get Conduit Shards through Twitch Helix. |
| `conduits.updateConduits` | `twitch.api.conduits.updateConduits` | `write` | Update Conduits through Twitch Helix. |
| `conduits.updateConduitShards` | `twitch.api.conduits.updateConduitShards` | `write` | Update Conduit Shards through Twitch Helix. |
| `entitlements.getDrops` | `twitch.api.entitlements.getDrops` | `read` | Get Drops Entitlements through Twitch Helix. |
| `entitlements.updateDrops` | `twitch.api.entitlements.updateDrops` | `write` | Update Drops Entitlements through Twitch Helix. |
| `eventSub.create` | `twitch.api.eventSub.create` | `write` | Create EventSub Subscription through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions. |
| `eventSub.delete` | `twitch.api.eventSub.delete` | `destructive` | Delete EventSub Subscription through Twitch Helix. |
| `eventSub.list` | `twitch.api.eventSub.list` | `read` | Get EventSub Subscriptions through Twitch Helix. |
| `extensions.getExtensionLiveChannels` | `twitch.api.extensions.getExtensionLiveChannels` | `read` | Get Extension Live Channels through Twitch Helix. |
| `extensions.getReleased` | `twitch.api.extensions.getReleased` | `read` | Get Released Extensions through Twitch Helix. |
| `games.getTop` | `twitch.api.games.getTop` | `read` | Get Top Games through Twitch Helix. |
| `games.list` | `twitch.api.games.list` | `read` | Get Games through Twitch Helix. |
| `goals.getCreator` | `twitch.api.goals.getCreator` | `read` | Get Creator Goals through Twitch Helix. See Twitch's authorization rules for channel:read:goals. |
| `guestStar.assignGuestStarSlot` | `twitch.api.guestStar.assignGuestStarSlot` | `write` | Assign Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.createGuestStarSession` | `twitch.api.guestStar.createGuestStarSession` | `write` | Create Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.deleteGuestStarInvite` | `twitch.api.guestStar.deleteGuestStarInvite` | `destructive` | Delete Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.deleteGuestStarSlot` | `twitch.api.guestStar.deleteGuestStarSlot` | `destructive` | Delete Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.endGuestStarSession` | `twitch.api.guestStar.endGuestStarSession` | `destructive` | End Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.getChannelGuestStarSettings` | `twitch.api.guestStar.getChannelGuestStarSettings` | `read` | Get Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.getGuestStarInvites` | `twitch.api.guestStar.getGuestStarInvites` | `read` | Get Guest Star Invites through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.getGuestStarSession` | `twitch.api.guestStar.getGuestStarSession` | `read` | Get Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star. |
| `guestStar.sendGuestStarInvite` | `twitch.api.guestStar.sendGuestStarInvite` | `destructive` | Send Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.updateChannelGuestStarSettings` | `twitch.api.guestStar.updateChannelGuestStarSettings` | `write` | Update Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star. |
| `guestStar.updateGuestStarSlot` | `twitch.api.guestStar.updateGuestStarSlot` | `write` | Update Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `guestStar.updateGuestStarSlotSettings` | `twitch.api.guestStar.updateGuestStarSlotSettings` | `write` | Update Guest Star Slot Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star. |
| `hypeTrain.getHypeTrainStatus` | `twitch.api.hypeTrain.getHypeTrainStatus` | `read` | Get Hype Train Status through Twitch Helix. See Twitch's authorization rules for channel:read:hype_train. |
| `moderation.addBlockedTerm` | `twitch.api.moderation.addBlockedTerm` | `write` | Add Blocked Term through Twitch Helix. See Twitch's authorization rules for moderator:manage:blocked_terms. |
| `moderation.addChannelModerator` | `twitch.api.moderation.addChannelModerator` | `write` | Add Channel Moderator through Twitch Helix. See Twitch's authorization rules for channel:manage:moderators. |
| `moderation.addChannelVip` | `twitch.api.moderation.addChannelVip` | `write` | Add Channel VIP through Twitch Helix. See Twitch's authorization rules for channel:manage:vips. |
| `moderation.addSuspiciousStatusToChatUser` | `twitch.api.moderation.addSuspiciousStatusToChatUser` | `write` | Add Suspicious Status to Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:suspicious_users. |
| `moderation.banUser` | `twitch.api.moderation.banUser` | `destructive` | Ban User through Twitch Helix. See Twitch's authorization rules for moderator:manage:banned_users, user:bot. |
| `moderation.checkAutomodStatus` | `twitch.api.moderation.checkAutomodStatus` | `read` | Check AutoMod Status through Twitch Helix. See Twitch's authorization rules for moderation:read. |
| `moderation.deleteChatMessages` | `twitch.api.moderation.deleteChatMessages` | `destructive` | Delete Chat Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages. |
| `moderation.getAutomodSettings` | `twitch.api.moderation.getAutomodSettings` | `read` | Get AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:read:automod_settings, moderator:manage:automod_settings. |
| `moderation.getBannedUsers` | `twitch.api.moderation.getBannedUsers` | `read` | Get Banned Users through Twitch Helix. See Twitch's authorization rules for moderation:read, moderator:manage:banned_users. |
| `moderation.getBlockedTerms` | `twitch.api.moderation.getBlockedTerms` | `read` | Get Blocked Terms through Twitch Helix. See Twitch's authorization rules for moderator:read:blocked_terms, moderator:manage:blocked_terms. |
| `moderation.getModeratedChannels` | `twitch.api.moderation.getModeratedChannels` | `read` | Get Moderated Channels through Twitch Helix. See Twitch's authorization rules for user:read:moderated_channels. |
| `moderation.getModerators` | `twitch.api.moderation.getModerators` | `read` | Get Moderators through Twitch Helix. See Twitch's authorization rules for moderation:read, channel:manage:moderators. |
| `moderation.getShieldModeStatus` | `twitch.api.moderation.getShieldModeStatus` | `read` | Get Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:read:shield_mode, moderator:manage:shield_mode. |
| `moderation.getUnbanRequests` | `twitch.api.moderation.getUnbanRequests` | `read` | Get Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:read:unban_requests, moderator:manage:unban_requests. |
| `moderation.getVips` | `twitch.api.moderation.getVips` | `read` | Get VIPs through Twitch Helix. See Twitch's authorization rules for channel:read:vips, channel:manage:vips. |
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
| `polls.createPoll` | `twitch.api.polls.createPoll` | `write` | Create Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls. |
| `polls.endPoll` | `twitch.api.polls.endPoll` | `destructive` | End Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls. |
| `polls.getPolls` | `twitch.api.polls.getPolls` | `read` | Get Polls through Twitch Helix. See Twitch's authorization rules for channel:read:polls, channel:manage:polls. |
| `predictions.createPrediction` | `twitch.api.predictions.createPrediction` | `write` | Create Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions. |
| `predictions.endPrediction` | `twitch.api.predictions.endPrediction` | `destructive` | End Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions. |
| `predictions.getPredictions` | `twitch.api.predictions.getPredictions` | `read` | Get Predictions through Twitch Helix. See Twitch's authorization rules for channel:read:predictions, channel:manage:predictions. |
| `raids.cancelRaid` | `twitch.api.raids.cancelRaid` | `destructive` | Cancel a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids. |
| `raids.startRaid` | `twitch.api.raids.startRaid` | `destructive` | Start a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids. |
| `schedule.createChannelStreamScheduleSegment` | `twitch.api.schedule.createChannelStreamScheduleSegment` | `write` | Create Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.deleteChannelStreamScheduleSegment` | `twitch.api.schedule.deleteChannelStreamScheduleSegment` | `destructive` | Delete Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.getChannelIcalendar` | `twitch.api.schedule.getChannelIcalendar` | `read` | Get Channel iCalendar through Twitch Helix. |
| `schedule.getChannelStream` | `twitch.api.schedule.getChannelStream` | `read` | Get Channel Stream Schedule through Twitch Helix. |
| `schedule.updateChannelStream` | `twitch.api.schedule.updateChannelStream` | `write` | Update Channel Stream Schedule through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `schedule.updateChannelStreamScheduleSegment` | `twitch.api.schedule.updateChannelStreamScheduleSegment` | `write` | Update Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule. |
| `search.searchCategories` | `twitch.api.search.searchCategories` | `read` | Search Categories through Twitch Helix. |
| `search.searchChannels` | `twitch.api.search.searchChannels` | `read` | Search Channels through Twitch Helix. |
| `streams.createStreamMarker` | `twitch.api.streams.createStreamMarker` | `write` | Create Stream Marker through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast. |
| `streams.getFollowed` | `twitch.api.streams.getFollowed` | `read` | Get Followed Streams through Twitch Helix. See Twitch's authorization rules for user:read:follows. |
| `streams.getStreamKey` | `twitch.api.streams.getStreamKey` | `read` | Get Stream Key through Twitch Helix. See Twitch's authorization rules for channel:read:stream_key. |
| `streams.getStreamMarkers` | `twitch.api.streams.getStreamMarkers` | `read` | Get Stream Markers through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, channel:manage:broadcast. |
| `streams.list` | `twitch.api.streams.list` | `read` | Get Streams through Twitch Helix. |
| `subscriptions.checkUserSubscription` | `twitch.api.subscriptions.checkUserSubscription` | `read` | Check User Subscription through Twitch Helix. See Twitch's authorization rules for user:read:subscriptions. |
| `subscriptions.getBroadcaster` | `twitch.api.subscriptions.getBroadcaster` | `read` | Get Broadcaster Subscriptions through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions. |
| `teams.getChannel` | `twitch.api.teams.getChannel` | `read` | Get Channel Teams through Twitch Helix. |
| `teams.getTeams` | `twitch.api.teams.getTeams` | `read` | Get Teams through Twitch Helix. |
| `users.blockUser` | `twitch.api.users.blockUser` | `write` | Block User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users. |
| `users.getAuthorizationByUser` | `twitch.api.users.getAuthorizationByUser` | `read` | Get Authorization By User through Twitch Helix. |
| `users.getUserActiveExtensions` | `twitch.api.users.getUserActiveExtensions` | `read` | Get User Active Extensions through Twitch Helix. |
| `users.getUserBlockList` | `twitch.api.users.getUserBlockList` | `read` | Get User Block List through Twitch Helix. See Twitch's authorization rules for user:read:blocked_users, user:manage:blocked_users. |
| `users.getUserExtensions` | `twitch.api.users.getUserExtensions` | `read` | Get User Extensions through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, user:edit:broadcast, channel:manage:extensions. |
| `users.list` | `twitch.api.users.list` | `read` | Get Users through Twitch Helix. |
| `users.unblockUser` | `twitch.api.users.unblockUser` | `destructive` | Unblock User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users. |
| `users.updateUser` | `twitch.api.users.updateUser` | `write` | Update User through Twitch Helix. See Twitch's authorization rules for user:edit. |
| `users.updateUserExtensions` | `twitch.api.users.updateUserExtensions` | `write` | Update User Extensions through Twitch Helix. See Twitch's authorization rules for user:edit:broadcast, channel:manage:extensions. |
| `videos.delete` | `twitch.api.videos.delete` | `destructive` | Delete Videos through Twitch Helix. See Twitch's authorization rules for channel:manage:videos. |
| `videos.list` | `twitch.api.videos.list` | `read` | Get Videos through Twitch Helix. |
| `whispers.sendWhisper` | `twitch.api.whispers.sendWhisper` | `destructive` | Send Whisper through Twitch Helix. See Twitch's authorization rules for user:manage:whispers. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 85 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/twitch

## License

Apache-2.0
