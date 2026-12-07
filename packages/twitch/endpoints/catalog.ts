// Generated with endpoints/operation-types.ts from Twitch's OpenAPI spec:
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
		getAdSchedule: op('ads.getAdSchedule'),
		snoozeNextAd: op('ads.snoozeNextAd'),
		startCommercial: op('ads.startCommercial'),
	},
	analytics: {
		getExtension: op('analytics.getExtension'),
		getGame: op('analytics.getGame'),
	},
	bits: {
		getBitsLeaderboard: op('bits.getBitsLeaderboard'),
		getCheermotes: op('bits.getCheermotes'),
		getCustomPowerUp: op('bits.getCustomPowerUp'),
		getExtensionTransactions: op('bits.getExtensionTransactions'),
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
		getChannelEditors: op('channels.getChannelEditors'),
		getChannelFollowers: op('channels.getChannelFollowers'),
		getChannelInformation: op('channels.getChannelInformation'),
		getFollowed: op('channels.getFollowed'),
		updateChannelInformation: op('channels.updateChannelInformation'),
	},
	charity: {
		getCharityCampaign: op('charity.getCharityCampaign'),
		getCharityCampaignDonations: op('charity.getCharityCampaignDonations'),
	},
	chat: {
		getChannelChatBadges: op('chat.getChannelChatBadges'),
		getChannelEmotes: op('chat.getChannelEmotes'),
		getChatSettings: op('chat.getChatSettings'),
		getChatters: op('chat.getChatters'),
		getEmoteSets: op('chat.getEmoteSets'),
		getGlobalChatBadges: op('chat.getGlobalChatBadges'),
		getGlobalEmotes: op('chat.getGlobalEmotes'),
		getPinnedChatMessage: op('chat.getPinnedChatMessage'),
		getSharedChatSession: op('chat.getSharedChatSession'),
		getUserChatColor: op('chat.getUserChatColor'),
		getUserEmotes: op('chat.getUserEmotes'),
		pinChatMessage: op('chat.pinChatMessage'),
		sendChatAnnouncement: op('chat.sendChatAnnouncement'),
		sendChatMessage: op('chat.sendChatMessage'),
		sendShoutout: op('chat.sendShoutout'),
		unpinChatMessage: op('chat.unpinChatMessage'),
		updateChatSettings: op('chat.updateChatSettings'),
		updatePinnedChatMessage: op('chat.updatePinnedChatMessage'),
		updateUserChatColor: op('chat.updateUserChatColor'),
	},
	classificationLabels: {
		getContentClassificationLabels: op(
			'classificationLabels.getContentClassificationLabels',
		),
	},
	clips: {
		create: op('clips.create'),
		createFromVod: op('clips.createFromVod'),
		getClipsDownload: op('clips.getClipsDownload'),
		list: op('clips.list'),
	},
	conduits: {
		createConduits: op('conduits.createConduits'),
		deleteConduit: op('conduits.deleteConduit'),
		getConduitShards: op('conduits.getConduitShards'),
		getConduits: op('conduits.getConduits'),
		updateConduitShards: op('conduits.updateConduitShards'),
		updateConduits: op('conduits.updateConduits'),
	},
	entitlements: {
		getDrops: op('entitlements.getDrops'),
		updateDrops: op('entitlements.updateDrops'),
	},
	eventSub: {
		create: op('eventSub.create'),
		delete: op('eventSub.delete'),
		list: op('eventSub.list'),
	},
	extensions: {
		getExtensionLiveChannels: op('extensions.getExtensionLiveChannels'),
		getReleased: op('extensions.getReleased'),
	},
	games: {
		getTop: op('games.getTop'),
		list: op('games.list'),
	},
	goals: {
		getCreator: op('goals.getCreator'),
	},
	guestStar: {
		assignGuestStarSlot: op('guestStar.assignGuestStarSlot'),
		createGuestStarSession: op('guestStar.createGuestStarSession'),
		deleteGuestStarInvite: op('guestStar.deleteGuestStarInvite'),
		deleteGuestStarSlot: op('guestStar.deleteGuestStarSlot'),
		endGuestStarSession: op('guestStar.endGuestStarSession'),
		getChannelGuestStarSettings: op('guestStar.getChannelGuestStarSettings'),
		getGuestStarInvites: op('guestStar.getGuestStarInvites'),
		getGuestStarSession: op('guestStar.getGuestStarSession'),
		sendGuestStarInvite: op('guestStar.sendGuestStarInvite'),
		updateChannelGuestStarSettings: op(
			'guestStar.updateChannelGuestStarSettings',
		),
		updateGuestStarSlot: op('guestStar.updateGuestStarSlot'),
		updateGuestStarSlotSettings: op('guestStar.updateGuestStarSlotSettings'),
	},
	hypeTrain: {
		getHypeTrainStatus: op('hypeTrain.getHypeTrainStatus'),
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
		deleteChatMessages: op('moderation.deleteChatMessages'),
		getAutomodSettings: op('moderation.getAutomodSettings'),
		getBannedUsers: op('moderation.getBannedUsers'),
		getBlockedTerms: op('moderation.getBlockedTerms'),
		getModeratedChannels: op('moderation.getModeratedChannels'),
		getModerators: op('moderation.getModerators'),
		getShieldModeStatus: op('moderation.getShieldModeStatus'),
		getUnbanRequests: op('moderation.getUnbanRequests'),
		getVips: op('moderation.getVips'),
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
		createPoll: op('polls.createPoll'),
		endPoll: op('polls.endPoll'),
		getPolls: op('polls.getPolls'),
	},
	predictions: {
		createPrediction: op('predictions.createPrediction'),
		endPrediction: op('predictions.endPrediction'),
		getPredictions: op('predictions.getPredictions'),
	},
	raids: {
		cancelRaid: op('raids.cancelRaid'),
		startRaid: op('raids.startRaid'),
	},
	schedule: {
		createChannelStreamScheduleSegment: op(
			'schedule.createChannelStreamScheduleSegment',
		),
		deleteChannelStreamScheduleSegment: op(
			'schedule.deleteChannelStreamScheduleSegment',
		),
		getChannelIcalendar: op('schedule.getChannelIcalendar'),
		getChannelStream: op('schedule.getChannelStream'),
		updateChannelStream: op('schedule.updateChannelStream'),
		updateChannelStreamScheduleSegment: op(
			'schedule.updateChannelStreamScheduleSegment',
		),
	},
	search: {
		searchCategories: op('search.searchCategories'),
		searchChannels: op('search.searchChannels'),
	},
	streams: {
		createStreamMarker: op('streams.createStreamMarker'),
		getFollowed: op('streams.getFollowed'),
		getStreamKey: op('streams.getStreamKey'),
		getStreamMarkers: op('streams.getStreamMarkers'),
		list: op('streams.list'),
	},
	subscriptions: {
		checkUserSubscription: op('subscriptions.checkUserSubscription'),
		getBroadcaster: op('subscriptions.getBroadcaster'),
	},
	teams: {
		getChannel: op('teams.getChannel'),
		getTeams: op('teams.getTeams'),
	},
	users: {
		blockUser: op('users.blockUser'),
		getAuthorizationByUser: op('users.getAuthorizationByUser'),
		getUserActiveExtensions: op('users.getUserActiveExtensions'),
		getUserBlockList: op('users.getUserBlockList'),
		getUserExtensions: op('users.getUserExtensions'),
		list: op('users.list'),
		unblockUser: op('users.unblockUser'),
		updateUser: op('users.updateUser'),
		updateUserExtensions: op('users.updateUserExtensions'),
	},
	videos: {
		delete: op('videos.delete'),
		list: op('videos.list'),
	},
	whispers: {
		sendWhisper: op('whispers.sendWhisper'),
	},
} as const;

export const twitchEndpointSchemas = {
	'ads.getAdSchedule': twitchSchemaEntry('ads.getAdSchedule'),
	'ads.snoozeNextAd': twitchSchemaEntry('ads.snoozeNextAd'),
	'ads.startCommercial': twitchSchemaEntry('ads.startCommercial'),
	'analytics.getExtension': twitchSchemaEntry('analytics.getExtension'),
	'analytics.getGame': twitchSchemaEntry('analytics.getGame'),
	'bits.getBitsLeaderboard': twitchSchemaEntry('bits.getBitsLeaderboard'),
	'bits.getCheermotes': twitchSchemaEntry('bits.getCheermotes'),
	'bits.getCustomPowerUp': twitchSchemaEntry('bits.getCustomPowerUp'),
	'bits.getExtensionTransactions': twitchSchemaEntry(
		'bits.getExtensionTransactions',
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
	'channels.getChannelEditors': twitchSchemaEntry('channels.getChannelEditors'),
	'channels.getChannelFollowers': twitchSchemaEntry(
		'channels.getChannelFollowers',
	),
	'channels.getChannelInformation': twitchSchemaEntry(
		'channels.getChannelInformation',
	),
	'channels.getFollowed': twitchSchemaEntry('channels.getFollowed'),
	'channels.updateChannelInformation': twitchSchemaEntry(
		'channels.updateChannelInformation',
	),
	'charity.getCharityCampaign': twitchSchemaEntry('charity.getCharityCampaign'),
	'charity.getCharityCampaignDonations': twitchSchemaEntry(
		'charity.getCharityCampaignDonations',
	),
	'chat.getChannelChatBadges': twitchSchemaEntry('chat.getChannelChatBadges'),
	'chat.getChannelEmotes': twitchSchemaEntry('chat.getChannelEmotes'),
	'chat.getChatSettings': twitchSchemaEntry('chat.getChatSettings'),
	'chat.getChatters': twitchSchemaEntry('chat.getChatters'),
	'chat.getEmoteSets': twitchSchemaEntry('chat.getEmoteSets'),
	'chat.getGlobalChatBadges': twitchSchemaEntry('chat.getGlobalChatBadges'),
	'chat.getGlobalEmotes': twitchSchemaEntry('chat.getGlobalEmotes'),
	'chat.getPinnedChatMessage': twitchSchemaEntry('chat.getPinnedChatMessage'),
	'chat.getSharedChatSession': twitchSchemaEntry('chat.getSharedChatSession'),
	'chat.getUserChatColor': twitchSchemaEntry('chat.getUserChatColor'),
	'chat.getUserEmotes': twitchSchemaEntry('chat.getUserEmotes'),
	'chat.pinChatMessage': twitchSchemaEntry('chat.pinChatMessage'),
	'chat.sendChatAnnouncement': twitchSchemaEntry('chat.sendChatAnnouncement'),
	'chat.sendChatMessage': twitchSchemaEntry('chat.sendChatMessage'),
	'chat.sendShoutout': twitchSchemaEntry('chat.sendShoutout'),
	'chat.unpinChatMessage': twitchSchemaEntry('chat.unpinChatMessage'),
	'chat.updateChatSettings': twitchSchemaEntry('chat.updateChatSettings'),
	'chat.updatePinnedChatMessage': twitchSchemaEntry(
		'chat.updatePinnedChatMessage',
	),
	'chat.updateUserChatColor': twitchSchemaEntry('chat.updateUserChatColor'),
	'classificationLabels.getContentClassificationLabels': twitchSchemaEntry(
		'classificationLabels.getContentClassificationLabels',
	),
	'clips.create': twitchSchemaEntry('clips.create'),
	'clips.createFromVod': twitchSchemaEntry('clips.createFromVod'),
	'clips.getClipsDownload': twitchSchemaEntry('clips.getClipsDownload'),
	'clips.list': twitchSchemaEntry('clips.list'),
	'conduits.createConduits': twitchSchemaEntry('conduits.createConduits'),
	'conduits.deleteConduit': twitchSchemaEntry('conduits.deleteConduit'),
	'conduits.getConduitShards': twitchSchemaEntry('conduits.getConduitShards'),
	'conduits.getConduits': twitchSchemaEntry('conduits.getConduits'),
	'conduits.updateConduitShards': twitchSchemaEntry(
		'conduits.updateConduitShards',
	),
	'conduits.updateConduits': twitchSchemaEntry('conduits.updateConduits'),
	'entitlements.getDrops': twitchSchemaEntry('entitlements.getDrops'),
	'entitlements.updateDrops': twitchSchemaEntry('entitlements.updateDrops'),
	'eventSub.create': twitchSchemaEntry('eventSub.create'),
	'eventSub.delete': twitchSchemaEntry('eventSub.delete'),
	'eventSub.list': twitchSchemaEntry('eventSub.list'),
	'extensions.getExtensionLiveChannels': twitchSchemaEntry(
		'extensions.getExtensionLiveChannels',
	),
	'extensions.getReleased': twitchSchemaEntry('extensions.getReleased'),
	'games.getTop': twitchSchemaEntry('games.getTop'),
	'games.list': twitchSchemaEntry('games.list'),
	'goals.getCreator': twitchSchemaEntry('goals.getCreator'),
	'guestStar.assignGuestStarSlot': twitchSchemaEntry(
		'guestStar.assignGuestStarSlot',
	),
	'guestStar.createGuestStarSession': twitchSchemaEntry(
		'guestStar.createGuestStarSession',
	),
	'guestStar.deleteGuestStarInvite': twitchSchemaEntry(
		'guestStar.deleteGuestStarInvite',
	),
	'guestStar.deleteGuestStarSlot': twitchSchemaEntry(
		'guestStar.deleteGuestStarSlot',
	),
	'guestStar.endGuestStarSession': twitchSchemaEntry(
		'guestStar.endGuestStarSession',
	),
	'guestStar.getChannelGuestStarSettings': twitchSchemaEntry(
		'guestStar.getChannelGuestStarSettings',
	),
	'guestStar.getGuestStarInvites': twitchSchemaEntry(
		'guestStar.getGuestStarInvites',
	),
	'guestStar.getGuestStarSession': twitchSchemaEntry(
		'guestStar.getGuestStarSession',
	),
	'guestStar.sendGuestStarInvite': twitchSchemaEntry(
		'guestStar.sendGuestStarInvite',
	),
	'guestStar.updateChannelGuestStarSettings': twitchSchemaEntry(
		'guestStar.updateChannelGuestStarSettings',
	),
	'guestStar.updateGuestStarSlot': twitchSchemaEntry(
		'guestStar.updateGuestStarSlot',
	),
	'guestStar.updateGuestStarSlotSettings': twitchSchemaEntry(
		'guestStar.updateGuestStarSlotSettings',
	),
	'hypeTrain.getHypeTrainStatus': twitchSchemaEntry(
		'hypeTrain.getHypeTrainStatus',
	),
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
	'moderation.deleteChatMessages': twitchSchemaEntry(
		'moderation.deleteChatMessages',
	),
	'moderation.getAutomodSettings': twitchSchemaEntry(
		'moderation.getAutomodSettings',
	),
	'moderation.getBannedUsers': twitchSchemaEntry('moderation.getBannedUsers'),
	'moderation.getBlockedTerms': twitchSchemaEntry('moderation.getBlockedTerms'),
	'moderation.getModeratedChannels': twitchSchemaEntry(
		'moderation.getModeratedChannels',
	),
	'moderation.getModerators': twitchSchemaEntry('moderation.getModerators'),
	'moderation.getShieldModeStatus': twitchSchemaEntry(
		'moderation.getShieldModeStatus',
	),
	'moderation.getUnbanRequests': twitchSchemaEntry(
		'moderation.getUnbanRequests',
	),
	'moderation.getVips': twitchSchemaEntry('moderation.getVips'),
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
	'polls.createPoll': twitchSchemaEntry('polls.createPoll'),
	'polls.endPoll': twitchSchemaEntry('polls.endPoll'),
	'polls.getPolls': twitchSchemaEntry('polls.getPolls'),
	'predictions.createPrediction': twitchSchemaEntry(
		'predictions.createPrediction',
	),
	'predictions.endPrediction': twitchSchemaEntry('predictions.endPrediction'),
	'predictions.getPredictions': twitchSchemaEntry('predictions.getPredictions'),
	'raids.cancelRaid': twitchSchemaEntry('raids.cancelRaid'),
	'raids.startRaid': twitchSchemaEntry('raids.startRaid'),
	'schedule.createChannelStreamScheduleSegment': twitchSchemaEntry(
		'schedule.createChannelStreamScheduleSegment',
	),
	'schedule.deleteChannelStreamScheduleSegment': twitchSchemaEntry(
		'schedule.deleteChannelStreamScheduleSegment',
	),
	'schedule.getChannelIcalendar': twitchSchemaEntry(
		'schedule.getChannelIcalendar',
	),
	'schedule.getChannelStream': twitchSchemaEntry('schedule.getChannelStream'),
	'schedule.updateChannelStream': twitchSchemaEntry(
		'schedule.updateChannelStream',
	),
	'schedule.updateChannelStreamScheduleSegment': twitchSchemaEntry(
		'schedule.updateChannelStreamScheduleSegment',
	),
	'search.searchCategories': twitchSchemaEntry('search.searchCategories'),
	'search.searchChannels': twitchSchemaEntry('search.searchChannels'),
	'streams.createStreamMarker': twitchSchemaEntry('streams.createStreamMarker'),
	'streams.getFollowed': twitchSchemaEntry('streams.getFollowed'),
	'streams.getStreamKey': twitchSchemaEntry('streams.getStreamKey'),
	'streams.getStreamMarkers': twitchSchemaEntry('streams.getStreamMarkers'),
	'streams.list': twitchSchemaEntry('streams.list'),
	'subscriptions.checkUserSubscription': twitchSchemaEntry(
		'subscriptions.checkUserSubscription',
	),
	'subscriptions.getBroadcaster': twitchSchemaEntry(
		'subscriptions.getBroadcaster',
	),
	'teams.getChannel': twitchSchemaEntry('teams.getChannel'),
	'teams.getTeams': twitchSchemaEntry('teams.getTeams'),
	'users.blockUser': twitchSchemaEntry('users.blockUser'),
	'users.getAuthorizationByUser': twitchSchemaEntry(
		'users.getAuthorizationByUser',
	),
	'users.getUserActiveExtensions': twitchSchemaEntry(
		'users.getUserActiveExtensions',
	),
	'users.getUserBlockList': twitchSchemaEntry('users.getUserBlockList'),
	'users.getUserExtensions': twitchSchemaEntry('users.getUserExtensions'),
	'users.list': twitchSchemaEntry('users.list'),
	'users.unblockUser': twitchSchemaEntry('users.unblockUser'),
	'users.updateUser': twitchSchemaEntry('users.updateUser'),
	'users.updateUserExtensions': twitchSchemaEntry('users.updateUserExtensions'),
	'videos.delete': twitchSchemaEntry('videos.delete'),
	'videos.list': twitchSchemaEntry('videos.list'),
	'whispers.sendWhisper': twitchSchemaEntry('whispers.sendWhisper'),
} satisfies RequiredPluginEndpointSchemas<typeof twitchEndpointsNested>;

export const twitchEndpointMeta = {
	'ads.getAdSchedule': {
		riskLevel: 'read',
		description:
			"Get Ad Schedule through Twitch Helix. See Twitch's authorization rules for channel:read:ads.",
	},
	'ads.snoozeNextAd': {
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
	'bits.getBitsLeaderboard': {
		riskLevel: 'read',
		description:
			"Get Bits Leaderboard through Twitch Helix. See Twitch's authorization rules for bits:read.",
	},
	'bits.getCheermotes': {
		riskLevel: 'read',
		description: 'Get Cheermotes through Twitch Helix.',
	},
	'bits.getCustomPowerUp': {
		riskLevel: 'read',
		description:
			"Get Custom Power-up through Twitch Helix. See Twitch's authorization rules for bits:read.",
	},
	'bits.getExtensionTransactions': {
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
	'channels.getChannelEditors': {
		riskLevel: 'read',
		description:
			"Get Channel Editors through Twitch Helix. See Twitch's authorization rules for channel:read:editors.",
	},
	'channels.getChannelFollowers': {
		riskLevel: 'read',
		description:
			"Get Channel Followers through Twitch Helix. See Twitch's authorization rules for moderator:read:followers.",
	},
	'channels.getChannelInformation': {
		riskLevel: 'read',
		description: 'Get Channel Information through Twitch Helix.',
	},
	'channels.getFollowed': {
		riskLevel: 'read',
		description:
			"Get Followed Channels through Twitch Helix. See Twitch's authorization rules for user:read:follows.",
	},
	'channels.updateChannelInformation': {
		riskLevel: 'write',
		description:
			"Modify Channel Information through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast.",
	},
	'charity.getCharityCampaign': {
		riskLevel: 'read',
		description:
			"Get Charity Campaign through Twitch Helix. See Twitch's authorization rules for channel:read:charity.",
	},
	'charity.getCharityCampaignDonations': {
		riskLevel: 'read',
		description:
			"Get Charity Campaign Donations through Twitch Helix. See Twitch's authorization rules for channel:read:charity.",
	},
	'chat.getChannelChatBadges': {
		riskLevel: 'read',
		description: 'Get Channel Chat Badges through Twitch Helix.',
	},
	'chat.getChannelEmotes': {
		riskLevel: 'read',
		description: 'Get Channel Emotes through Twitch Helix.',
	},
	'chat.getChatSettings': {
		riskLevel: 'read',
		description: 'Get Chat Settings through Twitch Helix.',
	},
	'chat.getChatters': {
		riskLevel: 'read',
		description:
			"Get Chatters through Twitch Helix. See Twitch's authorization rules for moderator:read:chatters.",
	},
	'chat.getEmoteSets': {
		riskLevel: 'read',
		description: 'Get Emote Sets through Twitch Helix.',
	},
	'chat.getGlobalChatBadges': {
		riskLevel: 'read',
		description: 'Get Global Chat Badges through Twitch Helix.',
	},
	'chat.getGlobalEmotes': {
		riskLevel: 'read',
		description: 'Get Global Emotes through Twitch Helix.',
	},
	'chat.getPinnedChatMessage': {
		riskLevel: 'read',
		description:
			"Get Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, moderator:read:chat_messages, user:bot, channel:bot.",
	},
	'chat.getSharedChatSession': {
		riskLevel: 'read',
		description: 'Get Shared Chat Session through Twitch Helix.',
	},
	'chat.getUserChatColor': {
		riskLevel: 'read',
		description: 'Get User Chat Color through Twitch Helix.',
	},
	'chat.getUserEmotes': {
		riskLevel: 'read',
		description:
			"Get User Emotes through Twitch Helix. See Twitch's authorization rules for user:read:emotes.",
	},
	'chat.pinChatMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Pin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.sendChatAnnouncement': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Chat Announcement through Twitch Helix. See Twitch's authorization rules for moderator:manage:announcements, user:bot, channel:bot.",
	},
	'chat.sendChatMessage': {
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
	'chat.unpinChatMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unpin Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.updateChatSettings': {
		riskLevel: 'write',
		description:
			"Update Chat Settings through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_settings.",
	},
	'chat.updatePinnedChatMessage': {
		riskLevel: 'write',
		description:
			"Update Pinned Chat Message through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages, user:bot, channel:bot.",
	},
	'chat.updateUserChatColor': {
		riskLevel: 'write',
		description:
			"Update User Chat Color through Twitch Helix. See Twitch's authorization rules for user:manage:chat_color.",
	},
	'classificationLabels.getContentClassificationLabels': {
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
	'clips.getClipsDownload': {
		riskLevel: 'read',
		description:
			"Get Clips Download through Twitch Helix. See Twitch's authorization rules for editor:manage:clips, channel:manage:clips.",
	},
	'clips.list': {
		riskLevel: 'read',
		description: 'Get Clips through Twitch Helix.',
	},
	'conduits.createConduits': {
		riskLevel: 'write',
		description: 'Create Conduits through Twitch Helix.',
	},
	'conduits.deleteConduit': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Conduit through Twitch Helix.',
	},
	'conduits.getConduitShards': {
		riskLevel: 'read',
		description: 'Get Conduit Shards through Twitch Helix.',
	},
	'conduits.getConduits': {
		riskLevel: 'read',
		description: 'Get Conduits through Twitch Helix.',
	},
	'conduits.updateConduitShards': {
		riskLevel: 'write',
		description: 'Update Conduit Shards through Twitch Helix.',
	},
	'conduits.updateConduits': {
		riskLevel: 'write',
		description: 'Update Conduits through Twitch Helix.',
	},
	'entitlements.getDrops': {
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
	'extensions.getExtensionLiveChannels': {
		riskLevel: 'read',
		description: 'Get Extension Live Channels through Twitch Helix.',
	},
	'extensions.getReleased': {
		riskLevel: 'read',
		description: 'Get Released Extensions through Twitch Helix.',
	},
	'games.getTop': {
		riskLevel: 'read',
		description: 'Get Top Games through Twitch Helix.',
	},
	'games.list': {
		riskLevel: 'read',
		description: 'Get Games through Twitch Helix.',
	},
	'goals.getCreator': {
		riskLevel: 'read',
		description:
			"Get Creator Goals through Twitch Helix. See Twitch's authorization rules for channel:read:goals.",
	},
	'guestStar.assignGuestStarSlot': {
		riskLevel: 'write',
		description:
			"Assign Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.createGuestStarSession': {
		riskLevel: 'write',
		description:
			"Create Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.deleteGuestStarInvite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.deleteGuestStarSlot': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.endGuestStarSession': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.getChannelGuestStarSettings': {
		riskLevel: 'read',
		description:
			"Get Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.getGuestStarInvites': {
		riskLevel: 'read',
		description:
			"Get Guest Star Invites through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.getGuestStarSession': {
		riskLevel: 'read',
		description:
			"Get Guest Star Session through Twitch Helix. See Twitch's authorization rules for channel:read:guest_star, channel:manage:guest_star, moderator:read:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.sendGuestStarInvite': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Guest Star Invite through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.updateChannelGuestStarSettings': {
		riskLevel: 'write',
		description:
			"Update Channel Guest Star Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star.",
	},
	'guestStar.updateGuestStarSlot': {
		riskLevel: 'write',
		description:
			"Update Guest Star Slot through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'guestStar.updateGuestStarSlotSettings': {
		riskLevel: 'write',
		description:
			"Update Guest Star Slot Settings through Twitch Helix. See Twitch's authorization rules for channel:manage:guest_star, moderator:manage:guest_star.",
	},
	'hypeTrain.getHypeTrainStatus': {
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
	'moderation.deleteChatMessages': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Chat Messages through Twitch Helix. See Twitch's authorization rules for moderator:manage:chat_messages.",
	},
	'moderation.getAutomodSettings': {
		riskLevel: 'read',
		description:
			"Get AutoMod Settings through Twitch Helix. See Twitch's authorization rules for moderator:read:automod_settings, moderator:manage:automod_settings.",
	},
	'moderation.getBannedUsers': {
		riskLevel: 'read',
		description:
			"Get Banned Users through Twitch Helix. See Twitch's authorization rules for moderation:read, moderator:manage:banned_users.",
	},
	'moderation.getBlockedTerms': {
		riskLevel: 'read',
		description:
			"Get Blocked Terms through Twitch Helix. See Twitch's authorization rules for moderator:read:blocked_terms, moderator:manage:blocked_terms.",
	},
	'moderation.getModeratedChannels': {
		riskLevel: 'read',
		description:
			"Get Moderated Channels through Twitch Helix. See Twitch's authorization rules for user:read:moderated_channels.",
	},
	'moderation.getModerators': {
		riskLevel: 'read',
		description:
			"Get Moderators through Twitch Helix. See Twitch's authorization rules for moderation:read, channel:manage:moderators.",
	},
	'moderation.getShieldModeStatus': {
		riskLevel: 'read',
		description:
			"Get Shield Mode Status through Twitch Helix. See Twitch's authorization rules for moderator:read:shield_mode, moderator:manage:shield_mode.",
	},
	'moderation.getUnbanRequests': {
		riskLevel: 'read',
		description:
			"Get Unban Requests through Twitch Helix. See Twitch's authorization rules for moderator:read:unban_requests, moderator:manage:unban_requests.",
	},
	'moderation.getVips': {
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
	'polls.createPoll': {
		riskLevel: 'write',
		description:
			"Create Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls.",
	},
	'polls.endPoll': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Poll through Twitch Helix. See Twitch's authorization rules for channel:manage:polls.",
	},
	'polls.getPolls': {
		riskLevel: 'read',
		description:
			"Get Polls through Twitch Helix. See Twitch's authorization rules for channel:read:polls, channel:manage:polls.",
	},
	'predictions.createPrediction': {
		riskLevel: 'write',
		description:
			"Create Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions.",
	},
	'predictions.endPrediction': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"End Prediction through Twitch Helix. See Twitch's authorization rules for channel:manage:predictions.",
	},
	'predictions.getPredictions': {
		riskLevel: 'read',
		description:
			"Get Predictions through Twitch Helix. See Twitch's authorization rules for channel:read:predictions, channel:manage:predictions.",
	},
	'raids.cancelRaid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Cancel a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids.",
	},
	'raids.startRaid': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Start a raid through Twitch Helix. See Twitch's authorization rules for channel:manage:raids.",
	},
	'schedule.createChannelStreamScheduleSegment': {
		riskLevel: 'write',
		description:
			"Create Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.deleteChannelStreamScheduleSegment': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.getChannelIcalendar': {
		riskLevel: 'read',
		description: 'Get Channel iCalendar through Twitch Helix.',
	},
	'schedule.getChannelStream': {
		riskLevel: 'read',
		description: 'Get Channel Stream Schedule through Twitch Helix.',
	},
	'schedule.updateChannelStream': {
		riskLevel: 'write',
		description:
			"Update Channel Stream Schedule through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'schedule.updateChannelStreamScheduleSegment': {
		riskLevel: 'write',
		description:
			"Update Channel Stream Schedule Segment through Twitch Helix. See Twitch's authorization rules for channel:manage:schedule.",
	},
	'search.searchCategories': {
		riskLevel: 'read',
		description: 'Search Categories through Twitch Helix.',
	},
	'search.searchChannels': {
		riskLevel: 'read',
		description: 'Search Channels through Twitch Helix.',
	},
	'streams.createStreamMarker': {
		riskLevel: 'write',
		description:
			"Create Stream Marker through Twitch Helix. See Twitch's authorization rules for channel:manage:broadcast, user:edit:broadcast.",
	},
	'streams.getFollowed': {
		riskLevel: 'read',
		description:
			"Get Followed Streams through Twitch Helix. See Twitch's authorization rules for user:read:follows.",
	},
	'streams.getStreamKey': {
		riskLevel: 'read',
		description:
			"Get Stream Key through Twitch Helix. See Twitch's authorization rules for channel:read:stream_key.",
	},
	'streams.getStreamMarkers': {
		riskLevel: 'read',
		description:
			"Get Stream Markers through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, channel:manage:broadcast.",
	},
	'streams.list': {
		riskLevel: 'read',
		description: 'Get Streams through Twitch Helix.',
	},
	'subscriptions.checkUserSubscription': {
		riskLevel: 'read',
		description:
			"Check User Subscription through Twitch Helix. See Twitch's authorization rules for user:read:subscriptions.",
	},
	'subscriptions.getBroadcaster': {
		riskLevel: 'read',
		description:
			"Get Broadcaster Subscriptions through Twitch Helix. See Twitch's authorization rules for channel:read:subscriptions.",
	},
	'teams.getChannel': {
		riskLevel: 'read',
		description: 'Get Channel Teams through Twitch Helix.',
	},
	'teams.getTeams': {
		riskLevel: 'read',
		description: 'Get Teams through Twitch Helix.',
	},
	'users.blockUser': {
		riskLevel: 'write',
		description:
			"Block User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users.",
	},
	'users.getAuthorizationByUser': {
		riskLevel: 'read',
		description: 'Get Authorization By User through Twitch Helix.',
	},
	'users.getUserActiveExtensions': {
		riskLevel: 'read',
		description: 'Get User Active Extensions through Twitch Helix.',
	},
	'users.getUserBlockList': {
		riskLevel: 'read',
		description:
			"Get User Block List through Twitch Helix. See Twitch's authorization rules for user:read:blocked_users, user:manage:blocked_users.",
	},
	'users.getUserExtensions': {
		riskLevel: 'read',
		description:
			"Get User Extensions through Twitch Helix. See Twitch's authorization rules for user:read:broadcast, user:edit:broadcast, channel:manage:extensions.",
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get Users through Twitch Helix.',
	},
	'users.unblockUser': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Unblock User through Twitch Helix. See Twitch's authorization rules for user:manage:blocked_users.",
	},
	'users.updateUser': {
		riskLevel: 'write',
		description:
			"Update User through Twitch Helix. See Twitch's authorization rules for user:edit.",
	},
	'users.updateUserExtensions': {
		riskLevel: 'write',
		description:
			"Update User Extensions through Twitch Helix. See Twitch's authorization rules for user:edit:broadcast, channel:manage:extensions.",
	},
	'videos.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete Videos through Twitch Helix. See Twitch's authorization rules for channel:manage:videos.",
	},
	'videos.list': {
		riskLevel: 'read',
		description: 'Get Videos through Twitch Helix.',
	},
	'whispers.sendWhisper': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Send Whisper through Twitch Helix. See Twitch's authorization rules for user:manage:whispers.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof twitchEndpointsNested>;
