// Generated with endpoints/operation-types.ts from Twitch's Helix reference:
// one entry per operation in twitch-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { twitchSchemaEntry } from './openapi-schema';
import { createTwitchOperation as op } from './operations';

export const twitchEndpointsNested = {
	ads: {
		getSchedule: op('ads.getSchedule'),
		snoozeNext: op('ads.snoozeNext'),
		startCommercial: op('ads.startCommercial'),
	},
	analytics: {
		getExtension: op('analytics.getExtension'),
		getGame: op('analytics.getGame'),
	},
	bits: {
		getCustomPowerUp: op('bits.getCustomPowerUp'),
		getLeaderboard: op('bits.getLeaderboard'),
		listCheermotes: op('bits.listCheermotes'),
		listExtensionTransactions: op('bits.listExtensionTransactions'),
	},
	channelPoints: {
		createCustomRewards: op('channelPoints.createCustomRewards'),
		deleteCustomReward: op('channelPoints.deleteCustomReward'),
		getCustomReward: op('channelPoints.getCustomReward'),
		getCustomRewardRedemption: op('channelPoints.getCustomRewardRedemption'),
		updateCustomReward: op('channelPoints.updateCustomReward'),
		updateRedemptionStatus: op('channelPoints.updateRedemptionStatus'),
	},
	channels: {
		getFollowed: op('channels.getFollowed'),
		list: op('channels.list'),
		listEditors: op('channels.listEditors'),
		listFollowers: op('channels.listFollowers'),
		update: op('channels.update'),
	},
	charity: {
		getCampaign: op('charity.getCampaign'),
		listCampaignDonations: op('charity.listCampaignDonations'),
	},
	chat: {
		getPinnedMessage: op('chat.getPinnedMessage'),
		getSharedSession: op('chat.getSharedSession'),
		listChannelBadges: op('chat.listChannelBadges'),
		listChannelEmotes: op('chat.listChannelEmotes'),
		listEmoteSets: op('chat.listEmoteSets'),
		listGlobalChatBadges: op('chat.listGlobalChatBadges'),
		listGlobalEmotes: op('chat.listGlobalEmotes'),
		listParticipants: op('chat.listParticipants'),
		listSettings: op('chat.listSettings'),
		listUserColors: op('chat.listUserColors'),
		listUserEmotes: op('chat.listUserEmotes'),
		pinMessage: op('chat.pinMessage'),
		sendAnnouncement: op('chat.sendAnnouncement'),
		sendMessage: op('chat.sendMessage'),
		sendShoutout: op('chat.sendShoutout'),
		unpinMessage: op('chat.unpinMessage'),
		updatePinnedMessage: op('chat.updatePinnedMessage'),
		updateSettings: op('chat.updateSettings'),
		updateUserColor: op('chat.updateUserColor'),
	},
	classificationLabels: {
		getContent: op('classificationLabels.getContent'),
	},
	clips: {
		create: op('clips.create'),
		createFromVod: op('clips.createFromVod'),
		list: op('clips.list'),
		listDownloads: op('clips.listDownloads'),
	},
	conduits: {
		create: op('conduits.create'),
		delete: op('conduits.delete'),
		list: op('conduits.list'),
		listShards: op('conduits.listShards'),
		update: op('conduits.update'),
		updateShards: op('conduits.updateShards'),
	},
	entitlements: {
		listDrops: op('entitlements.listDrops'),
		updateDrops: op('entitlements.updateDrops'),
	},
	eventSub: {
		create: op('eventSub.create'),
		delete: op('eventSub.delete'),
		list: op('eventSub.list'),
	},
	extensions: {
		getReleased: op('extensions.getReleased'),
		listLiveChannels: op('extensions.listLiveChannels'),
	},
	games: {
		getTop: op('games.getTop'),
		list: op('games.list'),
	},
	goals: {
		list: op('goals.list'),
	},
	guestStar: {
		assignSlot: op('guestStar.assignSlot'),
		createSession: op('guestStar.createSession'),
		deleteInvite: op('guestStar.deleteInvite'),
		deleteSlot: op('guestStar.deleteSlot'),
		endSession: op('guestStar.endSession'),
		getChannelSettings: op('guestStar.getChannelSettings'),
		getSession: op('guestStar.getSession'),
		listInvites: op('guestStar.listInvites'),
		sendInvite: op('guestStar.sendInvite'),
		updateChannelSettings: op('guestStar.updateChannelSettings'),
		updateSlot: op('guestStar.updateSlot'),
		updateSlotSettings: op('guestStar.updateSlotSettings'),
	},
	hypeTrain: {
		getStatus: op('hypeTrain.getStatus'),
	},
	moderation: {
		addBlockedTerm: op('moderation.addBlockedTerm'),
		addChannelModerator: op('moderation.addChannelModerator'),
		addChannelVip: op('moderation.addChannelVip'),
		addSuspiciousStatusToChatUser: op(
			'moderation.addSuspiciousStatusToChatUser',
		),
		banUser: op('moderation.banUser'),
		checkAutomodStatus: op('moderation.checkAutomodStatus'),
		deleteMessages: op('moderation.deleteMessages'),
		getShieldModeStatus: op('moderation.getShieldModeStatus'),
		listAutomodSettings: op('moderation.listAutomodSettings'),
		listBannedUsers: op('moderation.listBannedUsers'),
		listBlockedTerms: op('moderation.listBlockedTerms'),
		listModeratedChannels: op('moderation.listModeratedChannels'),
		listModerators: op('moderation.listModerators'),
		listUnbanRequests: op('moderation.listUnbanRequests'),
		listVips: op('moderation.listVips'),
		manageHeldAutomodMessages: op('moderation.manageHeldAutomodMessages'),
		removeBlockedTerm: op('moderation.removeBlockedTerm'),
		removeChannelModerator: op('moderation.removeChannelModerator'),
		removeChannelVip: op('moderation.removeChannelVip'),
		removeSuspiciousStatusFromChatUser: op(
			'moderation.removeSuspiciousStatusFromChatUser',
		),
		resolveUnbanRequests: op('moderation.resolveUnbanRequests'),
		unbanUser: op('moderation.unbanUser'),
		updateAutomodSettings: op('moderation.updateAutomodSettings'),
		updateShieldModeStatus: op('moderation.updateShieldModeStatus'),
		warnChatUser: op('moderation.warnChatUser'),
	},
	polls: {
		create: op('polls.create'),
		end: op('polls.end'),
		list: op('polls.list'),
	},
	predictions: {
		create: op('predictions.create'),
		end: op('predictions.end'),
		list: op('predictions.list'),
	},
	raids: {
		cancel: op('raids.cancel'),
		start: op('raids.start'),
	},
	schedule: {
		createSegment: op('schedule.createSegment'),
		deleteSegment: op('schedule.deleteSegment'),
		getCalendar: op('schedule.getCalendar'),
		list: op('schedule.list'),
		updateSegment: op('schedule.updateSegment'),
		updateSettings: op('schedule.updateSettings'),
	},
	search: {
		categories: op('search.categories'),
		channels: op('search.channels'),
	},
	streams: {
		createMarker: op('streams.createMarker'),
		getFollowed: op('streams.getFollowed'),
		getKey: op('streams.getKey'),
		list: op('streams.list'),
		listMarkers: op('streams.listMarkers'),
	},
	subscriptions: {
		checkUser: op('subscriptions.checkUser'),
		list: op('subscriptions.list'),
	},
	teams: {
		get: op('teams.get'),
		listForChannel: op('teams.listForChannel'),
	},
	users: {
		block: op('users.block'),
		getAuthorization: op('users.getAuthorization'),
		getBlockList: op('users.getBlockList'),
		list: op('users.list'),
		listActiveExtensions: op('users.listActiveExtensions'),
		listExtensions: op('users.listExtensions'),
		unblock: op('users.unblock'),
		update: op('users.update'),
		updateExtensions: op('users.updateExtensions'),
	},
	videos: {
		deleteMany: op('videos.deleteMany'),
		list: op('videos.list'),
	},
	whispers: {
		send: op('whispers.send'),
	},
} as const;

export const twitchEndpointSchemas = {
	'ads.getSchedule': twitchSchemaEntry('ads.getSchedule'),
	'ads.snoozeNext': twitchSchemaEntry('ads.snoozeNext'),
	'ads.startCommercial': twitchSchemaEntry('ads.startCommercial'),
	'analytics.getExtension': twitchSchemaEntry('analytics.getExtension'),
	'analytics.getGame': twitchSchemaEntry('analytics.getGame'),
	'bits.getCustomPowerUp': twitchSchemaEntry('bits.getCustomPowerUp'),
	'bits.getLeaderboard': twitchSchemaEntry('bits.getLeaderboard'),
	'bits.listCheermotes': twitchSchemaEntry('bits.listCheermotes'),
	'bits.listExtensionTransactions': twitchSchemaEntry(
		'bits.listExtensionTransactions',
	),
	'channelPoints.createCustomRewards': twitchSchemaEntry(
		'channelPoints.createCustomRewards',
	),
	'channelPoints.deleteCustomReward': twitchSchemaEntry(
		'channelPoints.deleteCustomReward',
	),
	'channelPoints.getCustomReward': twitchSchemaEntry(
		'channelPoints.getCustomReward',
	),
	'channelPoints.getCustomRewardRedemption': twitchSchemaEntry(
		'channelPoints.getCustomRewardRedemption',
	),
	'channelPoints.updateCustomReward': twitchSchemaEntry(
		'channelPoints.updateCustomReward',
	),
	'channelPoints.updateRedemptionStatus': twitchSchemaEntry(
		'channelPoints.updateRedemptionStatus',
	),
	'channels.getFollowed': twitchSchemaEntry('channels.getFollowed'),
	'channels.list': twitchSchemaEntry('channels.list'),
	'channels.listEditors': twitchSchemaEntry('channels.listEditors'),
	'channels.listFollowers': twitchSchemaEntry('channels.listFollowers'),
	'channels.update': twitchSchemaEntry('channels.update'),
	'charity.getCampaign': twitchSchemaEntry('charity.getCampaign'),
	'charity.listCampaignDonations': twitchSchemaEntry(
		'charity.listCampaignDonations',
	),
	'chat.getPinnedMessage': twitchSchemaEntry('chat.getPinnedMessage'),
	'chat.getSharedSession': twitchSchemaEntry('chat.getSharedSession'),
	'chat.listChannelBadges': twitchSchemaEntry('chat.listChannelBadges'),
	'chat.listChannelEmotes': twitchSchemaEntry('chat.listChannelEmotes'),
	'chat.listEmoteSets': twitchSchemaEntry('chat.listEmoteSets'),
	'chat.listGlobalChatBadges': twitchSchemaEntry('chat.listGlobalChatBadges'),
	'chat.listGlobalEmotes': twitchSchemaEntry('chat.listGlobalEmotes'),
	'chat.listParticipants': twitchSchemaEntry('chat.listParticipants'),
	'chat.listSettings': twitchSchemaEntry('chat.listSettings'),
	'chat.listUserColors': twitchSchemaEntry('chat.listUserColors'),
	'chat.listUserEmotes': twitchSchemaEntry('chat.listUserEmotes'),
	'chat.pinMessage': twitchSchemaEntry('chat.pinMessage'),
	'chat.sendAnnouncement': twitchSchemaEntry('chat.sendAnnouncement'),
	'chat.sendMessage': twitchSchemaEntry('chat.sendMessage'),
	'chat.sendShoutout': twitchSchemaEntry('chat.sendShoutout'),
	'chat.unpinMessage': twitchSchemaEntry('chat.unpinMessage'),
	'chat.updatePinnedMessage': twitchSchemaEntry('chat.updatePinnedMessage'),
	'chat.updateSettings': twitchSchemaEntry('chat.updateSettings'),
	'chat.updateUserColor': twitchSchemaEntry('chat.updateUserColor'),
	'classificationLabels.getContent': twitchSchemaEntry(
		'classificationLabels.getContent',
	),
	'clips.create': twitchSchemaEntry('clips.create'),
	'clips.createFromVod': twitchSchemaEntry('clips.createFromVod'),
	'clips.list': twitchSchemaEntry('clips.list'),
	'clips.listDownloads': twitchSchemaEntry('clips.listDownloads'),
	'conduits.create': twitchSchemaEntry('conduits.create'),
	'conduits.delete': twitchSchemaEntry('conduits.delete'),
	'conduits.list': twitchSchemaEntry('conduits.list'),
	'conduits.listShards': twitchSchemaEntry('conduits.listShards'),
	'conduits.update': twitchSchemaEntry('conduits.update'),
	'conduits.updateShards': twitchSchemaEntry('conduits.updateShards'),
	'entitlements.listDrops': twitchSchemaEntry('entitlements.listDrops'),
	'entitlements.updateDrops': twitchSchemaEntry('entitlements.updateDrops'),
	'eventSub.create': twitchSchemaEntry('eventSub.create'),
	'eventSub.delete': twitchSchemaEntry('eventSub.delete'),
	'eventSub.list': twitchSchemaEntry('eventSub.list'),
	'extensions.getReleased': twitchSchemaEntry('extensions.getReleased'),
	'extensions.listLiveChannels': twitchSchemaEntry(
		'extensions.listLiveChannels',
	),
	'games.getTop': twitchSchemaEntry('games.getTop'),
	'games.list': twitchSchemaEntry('games.list'),
	'goals.list': twitchSchemaEntry('goals.list'),
	'guestStar.assignSlot': twitchSchemaEntry('guestStar.assignSlot'),
	'guestStar.createSession': twitchSchemaEntry('guestStar.createSession'),
	'guestStar.deleteInvite': twitchSchemaEntry('guestStar.deleteInvite'),
	'guestStar.deleteSlot': twitchSchemaEntry('guestStar.deleteSlot'),
	'guestStar.endSession': twitchSchemaEntry('guestStar.endSession'),
	'guestStar.getChannelSettings': twitchSchemaEntry(
		'guestStar.getChannelSettings',
	),
	'guestStar.getSession': twitchSchemaEntry('guestStar.getSession'),
	'guestStar.listInvites': twitchSchemaEntry('guestStar.listInvites'),
	'guestStar.sendInvite': twitchSchemaEntry('guestStar.sendInvite'),
	'guestStar.updateChannelSettings': twitchSchemaEntry(
		'guestStar.updateChannelSettings',
	),
	'guestStar.updateSlot': twitchSchemaEntry('guestStar.updateSlot'),
	'guestStar.updateSlotSettings': twitchSchemaEntry(
		'guestStar.updateSlotSettings',
	),
	'hypeTrain.getStatus': twitchSchemaEntry('hypeTrain.getStatus'),
	'moderation.addBlockedTerm': twitchSchemaEntry('moderation.addBlockedTerm'),
	'moderation.addChannelModerator': twitchSchemaEntry(
		'moderation.addChannelModerator',
	),
	'moderation.addChannelVip': twitchSchemaEntry('moderation.addChannelVip'),
	'moderation.addSuspiciousStatusToChatUser': twitchSchemaEntry(
		'moderation.addSuspiciousStatusToChatUser',
	),
	'moderation.banUser': twitchSchemaEntry('moderation.banUser'),
	'moderation.checkAutomodStatus': twitchSchemaEntry(
		'moderation.checkAutomodStatus',
	),
	'moderation.deleteMessages': twitchSchemaEntry('moderation.deleteMessages'),
	'moderation.getShieldModeStatus': twitchSchemaEntry(
		'moderation.getShieldModeStatus',
	),
	'moderation.listAutomodSettings': twitchSchemaEntry(
		'moderation.listAutomodSettings',
	),
	'moderation.listBannedUsers': twitchSchemaEntry('moderation.listBannedUsers'),
	'moderation.listBlockedTerms': twitchSchemaEntry(
		'moderation.listBlockedTerms',
	),
	'moderation.listModeratedChannels': twitchSchemaEntry(
		'moderation.listModeratedChannels',
	),
	'moderation.listModerators': twitchSchemaEntry('moderation.listModerators'),
	'moderation.listUnbanRequests': twitchSchemaEntry(
		'moderation.listUnbanRequests',
	),
	'moderation.listVips': twitchSchemaEntry('moderation.listVips'),
	'moderation.manageHeldAutomodMessages': twitchSchemaEntry(
		'moderation.manageHeldAutomodMessages',
	),
	'moderation.removeBlockedTerm': twitchSchemaEntry(
		'moderation.removeBlockedTerm',
	),
	'moderation.removeChannelModerator': twitchSchemaEntry(
		'moderation.removeChannelModerator',
	),
	'moderation.removeChannelVip': twitchSchemaEntry(
		'moderation.removeChannelVip',
	),
	'moderation.removeSuspiciousStatusFromChatUser': twitchSchemaEntry(
		'moderation.removeSuspiciousStatusFromChatUser',
	),
	'moderation.resolveUnbanRequests': twitchSchemaEntry(
		'moderation.resolveUnbanRequests',
	),
	'moderation.unbanUser': twitchSchemaEntry('moderation.unbanUser'),
	'moderation.updateAutomodSettings': twitchSchemaEntry(
		'moderation.updateAutomodSettings',
	),
	'moderation.updateShieldModeStatus': twitchSchemaEntry(
		'moderation.updateShieldModeStatus',
	),
	'moderation.warnChatUser': twitchSchemaEntry('moderation.warnChatUser'),
	'polls.create': twitchSchemaEntry('polls.create'),
	'polls.end': twitchSchemaEntry('polls.end'),
	'polls.list': twitchSchemaEntry('polls.list'),
	'predictions.create': twitchSchemaEntry('predictions.create'),
	'predictions.end': twitchSchemaEntry('predictions.end'),
	'predictions.list': twitchSchemaEntry('predictions.list'),
	'raids.cancel': twitchSchemaEntry('raids.cancel'),
	'raids.start': twitchSchemaEntry('raids.start'),
	'schedule.createSegment': twitchSchemaEntry('schedule.createSegment'),
	'schedule.deleteSegment': twitchSchemaEntry('schedule.deleteSegment'),
	'schedule.getCalendar': twitchSchemaEntry('schedule.getCalendar'),
	'schedule.list': twitchSchemaEntry('schedule.list'),
	'schedule.updateSegment': twitchSchemaEntry('schedule.updateSegment'),
	'schedule.updateSettings': twitchSchemaEntry('schedule.updateSettings'),
	'search.categories': twitchSchemaEntry('search.categories'),
	'search.channels': twitchSchemaEntry('search.channels'),
	'streams.createMarker': twitchSchemaEntry('streams.createMarker'),
	'streams.getFollowed': twitchSchemaEntry('streams.getFollowed'),
	'streams.getKey': twitchSchemaEntry('streams.getKey'),
	'streams.list': twitchSchemaEntry('streams.list'),
	'streams.listMarkers': twitchSchemaEntry('streams.listMarkers'),
	'subscriptions.checkUser': twitchSchemaEntry('subscriptions.checkUser'),
	'subscriptions.list': twitchSchemaEntry('subscriptions.list'),
	'teams.get': twitchSchemaEntry('teams.get'),
	'teams.listForChannel': twitchSchemaEntry('teams.listForChannel'),
	'users.block': twitchSchemaEntry('users.block'),
	'users.getAuthorization': twitchSchemaEntry('users.getAuthorization'),
	'users.getBlockList': twitchSchemaEntry('users.getBlockList'),
	'users.list': twitchSchemaEntry('users.list'),
	'users.listActiveExtensions': twitchSchemaEntry('users.listActiveExtensions'),
	'users.listExtensions': twitchSchemaEntry('users.listExtensions'),
	'users.unblock': twitchSchemaEntry('users.unblock'),
	'users.update': twitchSchemaEntry('users.update'),
	'users.updateExtensions': twitchSchemaEntry('users.updateExtensions'),
	'videos.deleteMany': twitchSchemaEntry('videos.deleteMany'),
	'videos.list': twitchSchemaEntry('videos.list'),
	'whispers.send': twitchSchemaEntry('whispers.send'),
} satisfies RequiredPluginEndpointSchemas<typeof twitchEndpointsNested>;

export const twitchEndpointMeta = {
	'ads.getSchedule': {
		riskLevel: 'read',
		description:
			"Get Ad Schedule through Twitch Helix. See Twitch's authorization rules for channel:read:ads.",
	},
	'ads.snoozeNext': {
		riskLevel: 'write',
		description:
			"Snooze Next Ad through Twitch Helix. See Twitch's authorization rules for channel:manage:ads.",
	},
	'ads.startCommercial': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Start Commercial through Twitch Helix. See Twitch's authorization rules for channel:edit:commercial.",
	},
	'analytics.getExtension': {
		riskLevel: 'read',
		description:
			"Get Extension Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:extensions.",
	},
	'analytics.getGame': {
		riskLevel: 'read',
		description:
			"Get Game Analytics through Twitch Helix. See Twitch's authorization rules for analytics:read:games.",
	},
	'bits.getCustomPowerUp': {
		riskLevel: 'read',
		description:
			"Get Custom Power-up through Twitch Helix. See Twitch's authorization rules for bits:read.",
	},
	'bits.getLeaderboard': {
		riskLevel: 'read',
		description:
			"Get Bits Leaderboard through Twitch Helix. See Twitch's authorization rules for bits:read.",
	},
	'bits.listCheermotes': {
		riskLevel: 'read',
		description: 'Get Cheermotes through Twitch Helix.',
	},
	'bits.listExtensionTransactions': {
		riskLevel: 'read',
		description: 'Get Extension Transactions through Twitch Helix.',
	},
	'channelPoints.createCustomRewards': {
		riskLevel: 'write',
		description:
			"Create Custom Rewards through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions.",
	},
	'channelPoints.deleteCustomReward': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions.",
	},
	'channelPoints.getCustomReward': {
		riskLevel: 'read',
		description:
			"Get Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions.",
	},
	'channelPoints.getCustomRewardRedemption': {
		riskLevel: 'read',
		description:
			"Get Custom Reward Redemption through Twitch Helix. See Twitch's authorization rules for channel:read:redemptions, channel:manage:redemptions.",
	},
	'channelPoints.updateCustomReward': {
		riskLevel: 'write',
		description:
			"Update Custom Reward through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions.",
	},
	'channelPoints.updateRedemptionStatus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update Redemption Status through Twitch Helix. See Twitch's authorization rules for channel:manage:redemptions.",
	},
	'channels.getFollowed': {
		riskLevel: 'read',
		description:
			"Get Followed Channels through Twitch Helix. See Twitch's authorization rules for user:read:follows.",
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'Get Channel Information through Twitch Helix.',
	},
	'channels.listEditors': {
		riskLevel: 'read',
		description:
			"Get Channel Editors through Twitch Helix. See Twitch's authorization rules for channel:read:editors.",
	},
	'channels.listFollowers': {
		riskLevel: 'read',
		description:
			"Get Channel Followers through Twitch Helix. See Twitch's authorization rules for moderator:read:followers.",
	},
	'channels.update': {
		riskLevel: 'write',
		description:
			"Modify Channel Information through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast.",
	},
	'charity.getCampaign': {
		riskLevel: 'read',
		description:
			"Get Charity Campaign through Twitch Helix. See Twitch's authorization rules for channel:read:charity.",
	},
	'charity.listCampaignDonations': {
		riskLevel: 'read',
		description:
			"Get Charity Campaign Donations through Twitch Helix. See Twitch's authorization rules for channel:read:charity.",
	},
	'chat.getPinnedMessage': {
		riskLevel: 'read',
		description:
			"Get Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, moderator:read:chat_messages, user:bot, channel:bot.",
	},
	'chat.getSharedSession': {
		riskLevel: 'read',
		description: 'Get Shared Chat Session through Twitch Helix.',
	},
	'chat.listChannelBadges': {
		riskLevel: 'read',
		description: 'Get Channel Chat Badges through Twitch Helix.',
	},
	'chat.listChannelEmotes': {
		riskLevel: 'read',
		description: 'Get Channel Emotes through Twitch Helix.',
	},
	'chat.listEmoteSets': {
		riskLevel: 'read',
		description: 'Get Emote Sets through Twitch Helix.',
	},
	'chat.listGlobalChatBadges': {
		riskLevel: 'read',
		description: 'Get Global Chat Badges through Twitch Helix.',
	},
	'chat.listGlobalEmotes': {
		riskLevel: 'read',
		description: 'Get Global Emotes through Twitch Helix.',
	},
	'chat.listParticipants': {
		riskLevel: 'read',
		description:
			"Get Chatters through Twitch Helix. See Twitch's authorization rules for moderator:read:chatters.",
	},
	'chat.listSettings': {
		riskLevel: 'read',
		description: 'Get Chat Settings through Twitch Helix.',
	},
	'chat.listUserColors': {
		riskLevel: 'read',
		description: 'Get User Chat Color through Twitch Helix.',
	},
	'chat.listUserEmotes': {
		riskLevel: 'read',
		description:
			"Get User Emotes through Twitch Helix. See Twitch's authorization rules for user:read:emotes.",
	},
	'chat.pinMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Pin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.sendAnnouncement': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Chat Announcement through Twitch Helix. See Twitch's authorization rules for moderator:manage:announcements, user:bot, channel:bot.",
	},
	'chat.sendMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Chat Message through Twitch Helix. See Twitch's authorization rules for user:write:chat, user:bot, channel:bot.",
	},
	'chat.sendShoutout': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send a Shoutout through Twitch Helix. See Twitch's authorization rules for moderator:manage:shoutouts, user:bot, channel:bot.",
	},
	'chat.unpinMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unpin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.updatePinnedMessage': {
		riskLevel: 'write',
		description:
			"Update Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.updateSettings': {
		riskLevel: 'write',
		description:
			"Update Chat Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_settings.",
	},
	'chat.updateUserColor': {
		riskLevel: 'write',
		description:
			"Update User Chat Color through Twitch Helix. See Twitch's authorization rules for user:manage:chat_color.",
	},
	'classificationLabels.getContent': {
		riskLevel: 'read',
		description: 'Get Content Classification Labels through Twitch Helix.',
	},
	'clips.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create Clip through Twitch Helix. See Twitch's authorization rules for clips:edit.",
	},
	'clips.createFromVod': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Create Clip From VOD through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips.",
	},
	'clips.list': {
		riskLevel: 'read',
		description: 'Get Clips through Twitch Helix.',
	},
	'clips.listDownloads': {
		riskLevel: 'read',
		description:
			"Get Clips Download through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips.",
	},
	'conduits.create': {
		riskLevel: 'write',
		description: 'Create Conduits through Twitch Helix.',
	},
	'conduits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Conduit through Twitch Helix.',
	},
	'conduits.list': {
		riskLevel: 'read',
		description: 'Get Conduits through Twitch Helix.',
	},
	'conduits.listShards': {
		riskLevel: 'read',
		description: 'Get Conduit Shards through Twitch Helix.',
	},
	'conduits.update': {
		riskLevel: 'destructive',
		description: 'Update Conduits through Twitch Helix.',
	},
	'conduits.updateShards': {
		riskLevel: 'write',
		description: 'Update Conduit Shards through Twitch Helix.',
	},
	'entitlements.listDrops': {
		riskLevel: 'read',
		description: 'Get Drops Entitlements through Twitch Helix.',
	},
	'entitlements.updateDrops': {
		riskLevel: 'write',
		description: 'Update Drops Entitlements through Twitch Helix.',
	},
	'eventSub.create': {
		riskLevel: 'write',
		description:
			"Create EventSub Subscription through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions.",
	},
	'eventSub.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete EventSub Subscription through Twitch Helix.',
	},
	'eventSub.list': {
		riskLevel: 'read',
		description: 'Get EventSub Subscriptions through Twitch Helix.',
	},
	'extensions.getReleased': {
		riskLevel: 'read',
		description: 'Get Released Extensions through Twitch Helix.',
	},
	'extensions.listLiveChannels': {
		riskLevel: 'read',
		description: 'Get Extension Live Channels through Twitch Helix.',
	},
	'games.getTop': {
		riskLevel: 'read',
		description: 'Get Top Games through Twitch Helix.',
	},
	'games.list': {
		riskLevel: 'read',
		description: 'Get Games through Twitch Helix.',
	},
	'goals.list': {
		riskLevel: 'read',
		description:
			"Get Creator Goals through Twitch Helix. See Twitch's authorization rules for channel:read:goals.",
	},
	'guestStar.assignSlot': {
		riskLevel: 'write',
		description:
			"Assign Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.createSession': {
		riskLevel: 'write',
		description:
			"Create Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.deleteInvite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.deleteSlot': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.endSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.getChannelSettings': {
		riskLevel: 'read',
		description:
			"Get Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.getSession': {
		riskLevel: 'read',
		description:
			"Get Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.listInvites': {
		riskLevel: 'read',
		description:
			"Get Guest Star Invites through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.sendInvite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.updateChannelSettings': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Update Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.updateSlot': {
		riskLevel: 'write',
		description:
			"Update Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.updateSlotSettings': {
		riskLevel: 'write',
		description:
			"Update Guest Star Slot Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'hypeTrain.getStatus': {
		riskLevel: 'read',
		description:
			"Get Hype Train Status through Twitch Helix. See Twitch's authorization rules for channel:read:hype_train.",
	},
	'moderation.addBlockedTerm': {
		riskLevel: 'write',
		description:
			"Add Blocked Term through Twitch Helix. See Twitch's authorization rules for moderator:manage:blocked_terms.",
	},
	'moderation.addChannelModerator': {
		riskLevel: 'write',
		description:
			"Add Channel Moderator through Twitch Helix. See Twitch's authorization rules for channel:manage:moderators.",
	},
	'moderation.addChannelVip': {
		riskLevel: 'write',
		description:
			"Add Channel VIP through Twitch Helix. See Twitch's authorization rules for channel:manage:vips.",
	},
	'moderation.addSuspiciousStatusToChatUser': {
		riskLevel: 'write',
		description:
			"Add Suspicious Status to Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:suspicious_users.",
	},
	'moderation.banUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Ban User through Twitch Helix. See Twitch's authorization rules for moderator:manage:banned_users, user:bot.",
	},
	'moderation.checkAutomodStatus': {
		riskLevel: 'read',
		description:
			"Check AutoMod Status through Twitch Helix. See Twitch's authorization rules for moderation:read.",
	},
	'moderation.deleteMessages': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Chat Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages.",
	},
	'moderation.getShieldModeStatus': {
		riskLevel: 'read',
		description:
			"Get Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:read:shield_mode, moderator:manage:shield_mode.",
	},
	'moderation.listAutomodSettings': {
		riskLevel: 'read',
		description:
			"Get AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:read:automod_settings, moderator:manage:automod_settings.",
	},
	'moderation.listBannedUsers': {
		riskLevel: 'read',
		description:
			"Get Banned Users through Twitch Helix. See Twitch's authorization rules for moderation:read, moderator:manage:banned_users.",
	},
	'moderation.listBlockedTerms': {
		riskLevel: 'read',
		description:
			"Get Blocked Terms through Twitch Helix. See Twitch's authorization rules for moderator:read:blocked_terms, moderator:manage:blocked_terms.",
	},
	'moderation.listModeratedChannels': {
		riskLevel: 'read',
		description:
			"Get Moderated Channels through Twitch Helix. See Twitch's authorization rules for user:read:moderated_channels.",
	},
	'moderation.listModerators': {
		riskLevel: 'read',
		description:
			"Get Moderators through Twitch Helix. See Twitch's authorization rules for moderation:read, channel:manage:moderators.",
	},
	'moderation.listUnbanRequests': {
		riskLevel: 'read',
		description:
			"Get Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:read:unban_requests, moderator:manage:unban_requests.",
	},
	'moderation.listVips': {
		riskLevel: 'read',
		description:
			"Get VIPs through Twitch Helix. See Twitch's authorization rules for channel:read:vips, channel:manage:vips.",
	},
	'moderation.manageHeldAutomodMessages': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Manage Held AutoMod Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:automod.",
	},
	'moderation.removeBlockedTerm': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove Blocked Term through Twitch Helix. See Twitch's authorization rules for moderator:manage:blocked_terms.",
	},
	'moderation.removeChannelModerator': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove Channel Moderator through Twitch Helix. See Twitch's authorization rules for channel:manage:moderators.",
	},
	'moderation.removeChannelVip': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove Channel VIP through Twitch Helix. See Twitch's authorization rules for channel:manage:vips.",
	},
	'moderation.removeSuspiciousStatusFromChatUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Remove Suspicious Status From Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:suspicious_users.",
	},
	'moderation.resolveUnbanRequests': {
		riskLevel: 'write',
		description:
			"Resolve Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:manage:unban_requests.",
	},
	'moderation.unbanUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unban User through Twitch Helix. See Twitch's authorization rules for moderator:manage:banned_users, user:bot.",
	},
	'moderation.updateAutomodSettings': {
		riskLevel: 'write',
		description:
			"Update AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:automod_settings.",
	},
	'moderation.updateShieldModeStatus': {
		riskLevel: 'write',
		description:
			"Update Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:manage:shield_mode.",
	},
	'moderation.warnChatUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Warn Chat User through Twitch Helix. See Twitch's authorization rules for moderator:manage:warnings.",
	},
	'polls.create': {
		riskLevel: 'write',
		description:
			"Create Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls.",
	},
	'polls.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls.",
	},
	'polls.list': {
		riskLevel: 'read',
		description:
			"Get Polls through Twitch Helix. See Twitch's authorization rules for channel:read:polls, channel:manage:polls.",
	},
	'predictions.create': {
		riskLevel: 'write',
		description:
			"Create Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions.",
	},
	'predictions.end': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions.",
	},
	'predictions.list': {
		riskLevel: 'read',
		description:
			"Get Predictions through Twitch Helix. See Twitch's authorization rules for channel:read:predictions, channel:manage:predictions.",
	},
	'raids.cancel': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids.",
	},
	'raids.start': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Start a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids.",
	},
	'schedule.createSegment': {
		riskLevel: 'write',
		description:
			"Create Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.deleteSegment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.getCalendar': {
		riskLevel: 'read',
		description: 'Get Channel iCalendar through Twitch Helix.',
	},
	'schedule.list': {
		riskLevel: 'read',
		description: 'Get Channel Stream Schedule through Twitch Helix.',
	},
	'schedule.updateSegment': {
		riskLevel: 'write',
		description:
			"Update Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.updateSettings': {
		riskLevel: 'write',
		description:
			"Update Channel Stream Schedule through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'search.categories': {
		riskLevel: 'read',
		description: 'Search Categories through Twitch Helix.',
	},
	'search.channels': {
		riskLevel: 'read',
		description: 'Search Channels through Twitch Helix.',
	},
	'streams.createMarker': {
		riskLevel: 'write',
		description:
			"Create Stream Marker through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast.",
	},
	'streams.getFollowed': {
		riskLevel: 'read',
		description:
			"Get Followed Streams through Twitch Helix. See Twitch's authorization rules for user:read:follows.",
	},
	'streams.getKey': {
		riskLevel: 'destructive',
		description:
			"Get Stream Key through Twitch Helix. See Twitch's authorization rules for channel:read:stream_key.",
	},
	'streams.list': {
		riskLevel: 'read',
		description: 'Get Streams through Twitch Helix.',
	},
	'streams.listMarkers': {
		riskLevel: 'read',
		description:
			"Get Stream Markers through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, channel:manage:broadcast.",
	},
	'subscriptions.checkUser': {
		riskLevel: 'read',
		description:
			"Check User Subscription through Twitch Helix. See Twitch's authorization rules for user:read:subscriptions.",
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			"Get Broadcaster Subscriptions through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions.",
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get Teams through Twitch Helix.',
	},
	'teams.listForChannel': {
		riskLevel: 'read',
		description: 'Get Channel Teams through Twitch Helix.',
	},
	'users.block': {
		riskLevel: 'write',
		description:
			"Block User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users.",
	},
	'users.getAuthorization': {
		riskLevel: 'read',
		description: 'Get Authorization By User through Twitch Helix.',
	},
	'users.getBlockList': {
		riskLevel: 'read',
		description:
			"Get User Block List through Twitch Helix. See Twitch's authorization rules for user:read:blocked_users, user:manage:blocked_users.",
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get Users through Twitch Helix.',
	},
	'users.listActiveExtensions': {
		riskLevel: 'read',
		description: 'Get User Active Extensions through Twitch Helix.',
	},
	'users.listExtensions': {
		riskLevel: 'read',
		description:
			"Get User Extensions through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, user:edit:broadcast, channel:manage:extensions.",
	},
	'users.unblock': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unblock User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users.",
	},
	'users.update': {
		riskLevel: 'write',
		description:
			"Update User through Twitch Helix. See Twitch's authorization rules for user:edit.",
	},
	'users.updateExtensions': {
		riskLevel: 'write',
		description:
			"Update User Extensions through Twitch Helix. See Twitch's authorization rules for user:edit:broadcast, channel:manage:extensions.",
	},
	'videos.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Videos through Twitch Helix. See Twitch's authorization rules for channel:manage:videos.",
	},
	'videos.list': {
		riskLevel: 'read',
		description: 'Get Videos through Twitch Helix.',
	},
	'whispers.send': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Whisper through Twitch Helix. See Twitch's authorization rules for user:manage:whispers.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof twitchEndpointsNested>;
