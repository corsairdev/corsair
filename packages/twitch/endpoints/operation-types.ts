// Generated from Twitch's Helix reference (https://dev.twitch.tv/docs/api/reference/,
// fetched 2026-12-08); twitch-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type TwitchJsonValue =
	| null
	| boolean
	| number
	| string
	| TwitchJsonValue[]
	| { [key: string]: TwitchJsonValue | undefined };

export const TWITCH_OPERATION_IDS = [
	'ads.getAdSchedule',
	'ads.snoozeNextAd',
	'ads.startCommercial',
	'analytics.getExtension',
	'analytics.getGame',
	'bits.getBitsLeaderboard',
	'bits.getCheermotes',
	'bits.getCustomPowerUp',
	'bits.getExtensionTransactions',
	'channelPoints.createCustomRewards',
	'channelPoints.deleteCustomReward',
	'channelPoints.getCustomReward',
	'channelPoints.getCustomRewardRedemption',
	'channelPoints.updateCustomReward',
	'channelPoints.updateRedemptionStatus',
	'channels.getChannelEditors',
	'channels.getChannelFollowers',
	'channels.getChannelInformation',
	'channels.getFollowed',
	'channels.updateChannelInformation',
	'charity.getCharityCampaign',
	'charity.getCharityCampaignDonations',
	'chat.getChannelChatBadges',
	'chat.getChannelEmotes',
	'chat.getChatSettings',
	'chat.getChatters',
	'chat.getEmoteSets',
	'chat.getGlobalChatBadges',
	'chat.getGlobalEmotes',
	'chat.getPinnedChatMessage',
	'chat.getSharedChatSession',
	'chat.getUserChatColor',
	'chat.getUserEmotes',
	'chat.pinChatMessage',
	'chat.sendChatAnnouncement',
	'chat.sendChatMessage',
	'chat.sendShoutout',
	'chat.unpinChatMessage',
	'chat.updateChatSettings',
	'chat.updatePinnedChatMessage',
	'chat.updateUserChatColor',
	'classificationLabels.getContentClassificationLabels',
	'clips.create',
	'clips.createFromVod',
	'clips.getClipsDownload',
	'clips.list',
	'conduits.createConduits',
	'conduits.deleteConduit',
	'conduits.getConduitShards',
	'conduits.getConduits',
	'conduits.updateConduitShards',
	'conduits.updateConduits',
	'entitlements.getDrops',
	'entitlements.updateDrops',
	'eventSub.create',
	'eventSub.delete',
	'eventSub.list',
	'extensions.getExtensionLiveChannels',
	'extensions.getReleased',
	'games.getTop',
	'games.list',
	'goals.getCreator',
	'guestStar.assignGuestStarSlot',
	'guestStar.createGuestStarSession',
	'guestStar.deleteGuestStarInvite',
	'guestStar.deleteGuestStarSlot',
	'guestStar.endGuestStarSession',
	'guestStar.getChannelGuestStarSettings',
	'guestStar.getGuestStarInvites',
	'guestStar.getGuestStarSession',
	'guestStar.sendGuestStarInvite',
	'guestStar.updateChannelGuestStarSettings',
	'guestStar.updateGuestStarSlot',
	'guestStar.updateGuestStarSlotSettings',
	'hypeTrain.getHypeTrainStatus',
	'moderation.addBlockedTerm',
	'moderation.addChannelModerator',
	'moderation.addChannelVip',
	'moderation.addSuspiciousStatusToChatUser',
	'moderation.banUser',
	'moderation.checkAutomodStatus',
	'moderation.deleteChatMessages',
	'moderation.getAutomodSettings',
	'moderation.getBannedUsers',
	'moderation.getBlockedTerms',
	'moderation.getModeratedChannels',
	'moderation.getModerators',
	'moderation.getShieldModeStatus',
	'moderation.getUnbanRequests',
	'moderation.getVips',
	'moderation.manageHeldAutomodMessages',
	'moderation.removeBlockedTerm',
	'moderation.removeChannelModerator',
	'moderation.removeChannelVip',
	'moderation.removeSuspiciousStatusFromChatUser',
	'moderation.resolveUnbanRequests',
	'moderation.unbanUser',
	'moderation.updateAutomodSettings',
	'moderation.updateShieldModeStatus',
	'moderation.warnChatUser',
	'polls.createPoll',
	'polls.endPoll',
	'polls.getPolls',
	'predictions.createPrediction',
	'predictions.endPrediction',
	'predictions.getPredictions',
	'raids.cancelRaid',
	'raids.startRaid',
	'schedule.createChannelStreamScheduleSegment',
	'schedule.deleteChannelStreamScheduleSegment',
	'schedule.getChannelIcalendar',
	'schedule.getChannelStream',
	'schedule.updateChannelStream',
	'schedule.updateChannelStreamScheduleSegment',
	'search.searchCategories',
	'search.searchChannels',
	'streams.createStreamMarker',
	'streams.getFollowed',
	'streams.getStreamKey',
	'streams.getStreamMarkers',
	'streams.list',
	'subscriptions.checkUserSubscription',
	'subscriptions.getBroadcaster',
	'teams.getChannel',
	'teams.getTeams',
	'users.blockUser',
	'users.getAuthorizationByUser',
	'users.getUserActiveExtensions',
	'users.getUserBlockList',
	'users.getUserExtensions',
	'users.list',
	'users.unblockUser',
	'users.updateUser',
	'users.updateUserExtensions',
	'videos.delete',
	'videos.list',
	'whispers.sendWhisper',
] as const;

export type TwitchOperationId = (typeof TWITCH_OPERATION_IDS)[number];

export type TwitchOperationInputs = {
	'ads.getAdSchedule': {
		broadcaster_id: string;
	};
	'ads.snoozeNextAd': {
		broadcaster_id: string;
	};
	'ads.startCommercial': {
		broadcaster_id: string;
		length: number;
	};
	'analytics.getExtension': {
		extension_id?: string;
		type?: 'overview_v2';
		started_at?: string;
		ended_at?: string;
		first?: number;
		after?: string;
	};
	'analytics.getGame': {
		game_id?: string;
		type?: 'overview_v2';
		started_at?: string;
		ended_at?: string;
		first?: number;
		after?: string;
	};
	'bits.getBitsLeaderboard': {
		count?: number;
		period?: string;
		started_at?: string;
		user_id?: string;
	};
	'bits.getCheermotes': {
		broadcaster_id?: string;
	};
	'bits.getCustomPowerUp': {
		broadcaster_id: string;
		id?: Array<string>;
	};
	'bits.getExtensionTransactions': {
		extension_id: string;
		id?: Array<string>;
		first?: number;
		after?: string;
	};
	'channelPoints.createCustomRewards': {
		broadcaster_id: string;
		title: string;
		cost: number;
		prompt?: string;
		is_enabled?: boolean;
		background_color?: string;
		is_user_input_required?: boolean;
		is_max_per_stream_enabled?: boolean;
		max_per_stream?: number;
		is_max_per_user_per_stream_enabled?: boolean;
		max_per_user_per_stream?: number;
		is_global_cooldown_enabled?: boolean;
		global_cooldown_seconds?: number;
		should_redemptions_skip_request_queue?: boolean;
	};
	'channelPoints.deleteCustomReward': {
		broadcaster_id: string;
		id: string;
	};
	'channelPoints.getCustomReward': {
		broadcaster_id: string;
		id?: Array<string>;
		only_manageable_rewards?: boolean;
	};
	'channelPoints.getCustomRewardRedemption': {
		broadcaster_id: string;
		reward_id: string;
		status?: 'CANCELED' | 'FULFILLED' | 'UNFULFILLED';
		id?: Array<string>;
		sort?: 'OLDEST' | 'NEWEST';
		after?: string;
		first?: number;
	};
	'channelPoints.updateCustomReward': {
		broadcaster_id: string;
		id: string;
		title?: string;
		prompt?: string;
		cost?: number;
		background_color?: string;
		is_enabled?: boolean;
		is_user_input_required?: boolean;
		is_max_per_stream_enabled?: boolean;
		max_per_stream?: number;
		is_max_per_user_per_stream_enabled?: boolean;
		max_per_user_per_stream?: number;
		is_global_cooldown_enabled?: boolean;
		global_cooldown_seconds?: number;
		is_paused?: boolean;
		should_redemptions_skip_request_queue?: boolean;
	};
	'channelPoints.updateRedemptionStatus': {
		id: Array<string>;
		broadcaster_id: string;
		reward_id: string;
		status: 'CANCELED' | 'FULFILLED';
	};
	'channels.getChannelEditors': {
		broadcaster_id: string;
	};
	'channels.getChannelFollowers': {
		user_id?: string;
		broadcaster_id: string;
		first?: number;
		after?: string;
	};
	'channels.getChannelInformation': {
		broadcaster_id: Array<string>;
	};
	'channels.getFollowed': {
		user_id: string;
		broadcaster_id?: string;
		first?: number;
		after?: string;
	};
	'channels.updateChannelInformation': {
		broadcaster_id: string;
		game_id?: string;
		broadcaster_language?: string;
		title?: string;
		delay?: number;
		tags?: Array<string>;
		content_classification_labels?: Array<{
			id:
				| 'DebatedSocialIssuesAndPolitics'
				| 'DrugsIntoxication'
				| 'SexualThemes'
				| 'ViolentGraphic'
				| 'Gambling'
				| 'ProfanityVulgarity';
			is_enabled: boolean;
		}>;
		is_branded_content?: boolean;
	};
	'charity.getCharityCampaign': {
		broadcaster_id: string;
	};
	'charity.getCharityCampaignDonations': {
		broadcaster_id: string;
		first?: number;
		after?: string;
	};
	'chat.getChannelChatBadges': {
		broadcaster_id: string;
	};
	'chat.getChannelEmotes': {
		broadcaster_id: string;
	};
	'chat.getChatSettings': {
		broadcaster_id: string;
		moderator_id?: string;
	};
	'chat.getChatters': {
		broadcaster_id: string;
		moderator_id: string;
		first?: number;
		after?: string;
	};
	'chat.getEmoteSets': {
		emote_set_id: Array<string>;
	};
	'chat.getGlobalChatBadges': Record<string, never>;
	'chat.getGlobalEmotes': Record<string, never>;
	'chat.getPinnedChatMessage': {
		broadcaster_id: string;
		moderator_id: string;
	};
	'chat.getSharedChatSession': {
		broadcaster_id: string;
	};
	'chat.getUserChatColor': {
		user_id: Array<string>;
	};
	'chat.getUserEmotes': {
		user_id: string;
		after?: string;
		broadcaster_id?: string;
	};
	'chat.pinChatMessage': {
		broadcaster_id: string;
		moderator_id: string;
		message_id: string;
		duration_seconds?: number;
	};
	'chat.sendChatAnnouncement': {
		broadcaster_id: string;
		moderator_id: string;
		message: string;
		color?: 'blue' | 'green' | 'orange' | 'purple';
		for_source_only?: boolean;
	};
	'chat.sendChatMessage': {
		broadcaster_id: string;
		sender_id: string;
		message: string;
		reply_parent_message_id?: string;
		for_source_only?: boolean;
		pin?: boolean;
	};
	'chat.sendShoutout': {
		from_broadcaster_id: string;
		to_broadcaster_id: string;
		moderator_id: string;
	};
	'chat.unpinChatMessage': {
		broadcaster_id: string;
		moderator_id: string;
		message_id: string;
	};
	'chat.updateChatSettings': {
		broadcaster_id: string;
		moderator_id: string;
		emote_mode?: boolean;
		follower_mode?: boolean;
		follower_mode_duration?: number;
		non_moderator_chat_delay?: boolean;
		non_moderator_chat_delay_duration?: number;
		slow_mode?: boolean;
		slow_mode_wait_time?: number;
		subscriber_mode?: boolean;
		unique_chat_mode?: boolean;
	};
	'chat.updatePinnedChatMessage': {
		broadcaster_id: string;
		moderator_id: string;
		message_id: string;
		duration_seconds?: number;
	};
	'chat.updateUserChatColor': {
		user_id: string;
		color:
			| 'blue'
			| 'blue_violet'
			| 'cadet_blue'
			| 'chocolate'
			| 'coral'
			| 'dodger_blue'
			| 'firebrick'
			| 'golden_rod'
			| 'green'
			| 'hot_pink'
			| 'orange_red'
			| 'red'
			| 'sea_green'
			| 'spring_green'
			| 'yellow_green';
	};
	'classificationLabels.getContentClassificationLabels': {
		locale?: string;
	};
	'clips.create': {
		broadcaster_id: string;
		title?: string;
		duration?: number;
	};
	'clips.createFromVod': {
		editor_id: string;
		broadcaster_id: string;
		vod_id: string;
		vod_offset: number;
		duration?: number;
		title: string;
	};
	'clips.getClipsDownload': {
		editor_id: string;
		broadcaster_id: string;
		clip_id: Array<string>;
	};
	'clips.list': {
		broadcaster_id?: string;
		game_id?: string;
		id?: Array<string>;
		started_at?: string;
		ended_at?: string;
		first?: number;
		after?: string;
		is_featured?: boolean;
	};
	'conduits.createConduits': {
		shard_count: number;
	};
	'conduits.deleteConduit': {
		id: string;
	};
	'conduits.getConduitShards': {
		conduit_id: string;
		status?: string;
		after?: string;
	};
	'conduits.getConduits': Record<string, never>;
	'conduits.updateConduitShards': {
		conduit_id: string;
		shards: Array<{
			id: string;
			transport: {
				method: 'webhook' | 'websocket';
				callback?: string;
				secret?: string;
				session_id?: string;
			};
		}>;
	};
	'conduits.updateConduits': {
		id: string;
		shard_count: number;
	};
	'entitlements.getDrops': {
		id?: Array<string>;
		user_id?: string;
		game_id?: string;
		fulfillment_status?: 'CLAIMED' | 'FULFILLED';
		after?: string;
		first?: number;
	};
	'entitlements.updateDrops': {
		entitlement_ids: Array<string>;
		fulfillment_status: string;
	};
	'eventSub.create': {
		type: string;
		version: string;
		condition: Record<string, string>;
		transport:
			| {
					method: 'webhook';
					callback: string;
					secret: string;
			  }
			| {
					method: 'websocket';
					session_id: string;
			  }
			| {
					method: 'conduit';
					conduit_id: string;
			  };
		is_batching_enabled?: boolean;
	};
	'eventSub.delete': {
		id: string;
	};
	'eventSub.list': {
		status?: string;
		type?: string;
		user_id?: string;
		subscription_id?: string;
		conduit_id?: string;
		after?: string;
	};
	'extensions.getExtensionLiveChannels': {
		extension_id: string;
		first?: number;
		after?: string;
	};
	'extensions.getReleased': {
		extension_id: string;
		extension_version?: string;
	};
	'games.getTop': {
		first?: number;
		after?: string;
	};
	'games.list': {
		id?: Array<string>;
		name?: Array<string>;
		igdb_id?: Array<string>;
	};
	'goals.getCreator': {
		broadcaster_id: string;
	};
	'guestStar.assignGuestStarSlot': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		guest_id: string;
		slot_id: string;
	};
	'guestStar.createGuestStarSession': {
		broadcaster_id: string;
	};
	'guestStar.deleteGuestStarInvite': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		guest_id: string;
	};
	'guestStar.deleteGuestStarSlot': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		guest_id: string;
		slot_id: string;
		should_reinvite_guest?: boolean;
	};
	'guestStar.endGuestStarSession': {
		broadcaster_id: string;
		session_id: string;
	};
	'guestStar.getChannelGuestStarSettings': {
		broadcaster_id: string;
		moderator_id: string;
	};
	'guestStar.getGuestStarInvites': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
	};
	'guestStar.getGuestStarSession': {
		broadcaster_id: string;
		moderator_id: string;
	};
	'guestStar.sendGuestStarInvite': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		guest_id: string;
	};
	'guestStar.updateChannelGuestStarSettings': {
		broadcaster_id: string;
		is_moderator_send_live_enabled?: boolean;
		slot_count?: number;
		is_browser_source_audio_enabled?: boolean;
		group_layout?: string;
		regenerate_browser_sources?: boolean;
	};
	'guestStar.updateGuestStarSlot': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		source_slot_id: string;
		destination_slot_id: string;
	};
	'guestStar.updateGuestStarSlotSettings': {
		broadcaster_id: string;
		moderator_id: string;
		session_id: string;
		slot_id: string;
		is_audio_enabled?: boolean;
		is_video_enabled?: boolean;
		is_live?: boolean;
	};
	'hypeTrain.getHypeTrainStatus': {
		broadcaster_id: string;
	};
	'moderation.addBlockedTerm': {
		broadcaster_id: string;
		moderator_id: string;
		text: string;
	};
	'moderation.addChannelModerator': {
		broadcaster_id: string;
		user_id: string;
	};
	'moderation.addChannelVip': {
		user_id: string;
		broadcaster_id: string;
	};
	'moderation.addSuspiciousStatusToChatUser': {
		broadcaster_id: string;
		moderator_id: string;
		user_id: string;
		status: 'ACTIVE_MONITORING' | 'RESTRICTED';
	};
	'moderation.banUser': {
		broadcaster_id: string;
		moderator_id: string;
		data: {
			user_id: string;
			duration?: number;
			reason?: string;
		};
	};
	'moderation.checkAutomodStatus': {
		broadcaster_id: string;
		data: Array<{
			msg_id: string;
			msg_text: string;
		}>;
	};
	'moderation.deleteChatMessages': {
		broadcaster_id: string;
		moderator_id: string;
		message_id?: string;
	};
	'moderation.getAutomodSettings': {
		broadcaster_id: string;
		moderator_id: string;
	};
	'moderation.getBannedUsers': {
		broadcaster_id: string;
		user_id?: Array<string>;
		first?: number;
		after?: string;
	};
	'moderation.getBlockedTerms': {
		broadcaster_id: string;
		moderator_id: string;
		first?: number;
		after?: string;
	};
	'moderation.getModeratedChannels': {
		user_id: string;
		after?: string;
		first?: number;
	};
	'moderation.getModerators': {
		broadcaster_id: string;
		user_id?: Array<string>;
		first?: number;
		after?: string;
	};
	'moderation.getShieldModeStatus': {
		broadcaster_id: string;
		moderator_id: string;
	};
	'moderation.getUnbanRequests': {
		broadcaster_id: string;
		moderator_id: string;
		status: string;
		user_id?: string;
		after?: string;
		first?: number;
	};
	'moderation.getVips': {
		user_id?: Array<string>;
		broadcaster_id: string;
		first?: number;
		after?: string;
	};
	'moderation.manageHeldAutomodMessages': {
		user_id: string;
		msg_id: string;
		action: 'ALLOW' | 'DENY';
	};
	'moderation.removeBlockedTerm': {
		broadcaster_id: string;
		moderator_id: string;
		id: string;
	};
	'moderation.removeChannelModerator': {
		broadcaster_id: string;
		user_id: string;
	};
	'moderation.removeChannelVip': {
		user_id: string;
		broadcaster_id: string;
	};
	'moderation.removeSuspiciousStatusFromChatUser': {
		broadcaster_id: string;
		moderator_id: string;
		user_id: string;
	};
	'moderation.resolveUnbanRequests': {
		broadcaster_id: string;
		moderator_id: string;
		unban_request_id: string;
		status: string;
		resolution_text?: string;
	};
	'moderation.unbanUser': {
		broadcaster_id: string;
		moderator_id: string;
		user_id: string;
	};
	'moderation.updateAutomodSettings': {
		broadcaster_id: string;
		moderator_id: string;
		aggression?: number;
		bullying?: number;
		disability?: number;
		misogyny?: number;
		overall_level?: number;
		race_ethnicity_or_religion?: number;
		sex_based_terms?: number;
		sexuality_sex_or_gender?: number;
		swearing?: number;
	};
	'moderation.updateShieldModeStatus': {
		broadcaster_id: string;
		moderator_id: string;
		is_active: boolean;
	};
	'moderation.warnChatUser': {
		broadcaster_id: string;
		moderator_id: string;
		data: {
			user_id: string;
			reason: string;
		};
	};
	'polls.createPoll': {
		broadcaster_id: string;
		title: string;
		choices: Array<{
			title: string;
		}>;
		duration: number;
		channel_points_voting_enabled?: boolean;
		channel_points_per_vote?: number;
	};
	'polls.endPoll': {
		broadcaster_id: string;
		id: string;
		status: string;
	};
	'polls.getPolls': {
		broadcaster_id: string;
		id?: Array<string>;
		first?: number;
		after?: string;
	};
	'predictions.createPrediction': {
		broadcaster_id: string;
		title: string;
		outcomes: Array<{
			title: string;
		}>;
		prediction_window: number;
	};
	'predictions.endPrediction': {
		broadcaster_id: string;
		id: string;
		status: string;
		winning_outcome_id?: string;
	};
	'predictions.getPredictions': {
		broadcaster_id: string;
		id?: Array<string>;
		first?: number;
		after?: string;
	};
	'raids.cancelRaid': {
		broadcaster_id: string;
	};
	'raids.startRaid': {
		from_broadcaster_id: string;
		to_broadcaster_id: string;
	};
	'schedule.createChannelStreamScheduleSegment': {
		broadcaster_id: string;
		start_time: string;
		timezone: string;
		duration: number;
		is_recurring?: boolean;
		category_id?: string;
		title?: string;
	};
	'schedule.deleteChannelStreamScheduleSegment': {
		broadcaster_id: string;
		id: string;
	};
	'schedule.getChannelIcalendar': {
		broadcaster_id: string;
	};
	'schedule.getChannelStream': {
		broadcaster_id: string;
		id?: Array<string>;
		start_time?: string;
		utc_offset?: number;
		first?: number;
		after?: string;
	};
	'schedule.updateChannelStream': {
		broadcaster_id: string;
		is_vacation_enabled?: boolean;
		vacation_start_time?: string;
		vacation_end_time?: string;
		timezone?: string;
	};
	'schedule.updateChannelStreamScheduleSegment': {
		broadcaster_id: string;
		id: string;
		start_time?: string;
		duration?: number;
		category_id?: string;
		title?: string;
		is_canceled?: boolean;
		timezone?: string;
	};
	'search.searchCategories': {
		query: string;
		first?: number;
		after?: string;
	};
	'search.searchChannels': {
		query: string;
		live_only?: boolean;
		first?: number;
		after?: string;
	};
	'streams.createStreamMarker': {
		user_id: string;
		description?: string;
	};
	'streams.getFollowed': {
		user_id: string;
		first?: number;
		after?: string;
	};
	'streams.getStreamKey': {
		broadcaster_id: string;
	};
	'streams.getStreamMarkers': {
		user_id?: string;
		video_id?: string;
		first?: number;
		after?: string;
	};
	'streams.list': {
		user_id?: Array<string>;
		user_login?: Array<string>;
		game_id?: Array<string>;
		type?: 'all' | 'live';
		language?: Array<string>;
		first?: number;
		before?: string;
		after?: string;
	};
	'subscriptions.checkUserSubscription': {
		broadcaster_id: string;
		user_id: string;
	};
	'subscriptions.getBroadcaster': {
		broadcaster_id: string;
		user_id?: Array<string>;
		first?: number;
		after?: string;
		before?: string;
	};
	'teams.getChannel': {
		broadcaster_id: string;
	};
	'teams.getTeams': {
		name?: string;
		id?: string;
	};
	'users.blockUser': {
		target_user_id: string;
		source_context?: 'chat' | 'whisper';
		reason?: 'harassment' | 'spam' | 'other';
	};
	'users.getAuthorizationByUser': {
		user_id: Array<string>;
	};
	'users.getUserActiveExtensions': {
		user_id?: string;
	};
	'users.getUserBlockList': {
		broadcaster_id: string;
		user_id?: Array<string>;
		first?: number;
		after?: string;
	};
	'users.getUserExtensions': Record<string, never>;
	'users.list': {
		id?: Array<string>;
		login?: Array<string>;
	};
	'users.unblockUser': {
		target_user_id: string;
	};
	'users.updateUser': {
		description?: string;
	};
	'users.updateUserExtensions': {
		data: Record<string, TwitchJsonValue>;
	};
	'videos.delete': {
		id: Array<string>;
	};
	'videos.list': {
		id?: Array<string>;
		user_id?: string;
		game_id?: string;
		language?: string;
		period?: 'all' | 'day' | 'month' | 'week';
		sort?: string;
		type?: 'all';
		first?: number;
		after?: string;
		before?: string;
	};
	'whispers.sendWhisper': {
		from_user_id: string;
		to_user_id: string;
		message: string;
	};
};

export type TwitchOperationOutputs = {
	'ads.getAdSchedule': {
		data?: Array<{
			snooze_count?: number | null;
			snooze_refresh_at?: number | null;
			next_ad_at?: number | null;
			duration?: number | null;
			last_ad_at?: number | null;
			preroll_free_time?: number | null;
		}> | null;
	};
	'ads.snoozeNextAd': {
		data?: Array<{
			snooze_count?: number | null;
			snooze_refresh_at?: number | null;
			next_ad_at?: number | null;
		}> | null;
	};
	'ads.startCommercial': {
		data?: Array<{
			length?: number | null;
			message?: string | null;
			retry_after?: number | null;
		}> | null;
	};
	'analytics.getExtension': {
		data?: Array<{
			extension_id?: string | null;
			URL?: string | null;
			type?: string | null;
			date_range?: {
				started_at?: string | null;
				ended_at?: string | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'analytics.getGame': {
		data?: Array<{
			game_id?: string | null;
			URL?: string | null;
			type?: string | null;
			date_range?: {
				started_at?: string | null;
				ended_at?: string | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'bits.getBitsLeaderboard': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			rank?: number | null;
			score?: number | null;
		}> | null;
		date_range?: {
			started_at?: string | null;
			ended_at?: string | null;
		} | null;
		total?: number | null;
	};
	'bits.getCheermotes': {
		data?: Array<{
			prefix?: string | null;
			tiers?: Array<{
				min_bits?: number | null;
				id?: string | null;
				color?: string | null;
				images?: {
					dark?: {
						animated?: {
							'1'?: string | null;
							'2'?: string | null;
							'3'?: string | null;
							'4'?: string | null;
						} | null;
						static?: {
							'1'?: string | null;
							'2'?: string | null;
							'3'?: string | null;
							'4'?: string | null;
						} | null;
					} | null;
					light?: {
						animated?: {
							'1'?: string | null;
							'2'?: string | null;
							'3'?: string | null;
							'4'?: string | null;
						} | null;
						static?: {
							'1'?: string | null;
							'2'?: string | null;
							'3'?: string | null;
							'4'?: string | null;
						} | null;
					} | null;
				} | null;
				can_cheer?: boolean | null;
				show_in_bits_card?: boolean | null;
			}> | null;
			type?: string | null;
			order?: number | null;
			last_updated?: string | null;
			is_charitable?: boolean | null;
		}> | null;
	};
	'bits.getCustomPowerUp': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			title?: string | null;
			prompt?: string | null;
			bits?: number | null;
			image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			default_image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			background_color?: string | null;
			is_enabled?: boolean | null;
			is_user_input_required?: boolean | null;
			max_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_stream?: number | null;
			} | null;
			max_per_user_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_user_per_stream?: number | null;
			} | null;
			global_cooldown_setting?: {
				is_enabled?: boolean | null;
				global_cooldown_seconds?: number | null;
			} | null;
			is_paused?: boolean | null;
			is_in_stock?: boolean | null;
			redemptions_redeemed_current_stream?: number | null;
			cooldown_expires_at?: string | null;
		}> | null;
	};
	'bits.getExtensionTransactions': {
		data?: Array<{
			id?: string | null;
			timestamp?: string | null;
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			product_type?: string | null;
			product_data?: {
				sku?: string | null;
				domain?: string | null;
				cost?: {
					amount?: number | null;
					type?: string | null;
				} | null;
				inDevelopment?: boolean | null;
				displayName?: string | null;
				expiration?: string | null;
				broadcast?: boolean | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'channelPoints.createCustomRewards': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			title?: string | null;
			prompt?: string | null;
			cost?: number | null;
			image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			default_image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			background_color?: string | null;
			is_enabled?: boolean | null;
			is_user_input_required?: boolean | null;
			max_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_stream?: number | null;
			} | null;
			max_per_user_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_user_per_stream?: number | null;
			} | null;
			global_cooldown_setting?: {
				is_enabled?: boolean | null;
				global_cooldown_seconds?: number | null;
			} | null;
			is_paused?: boolean | null;
			is_in_stock?: boolean | null;
			should_redemptions_skip_request_queue?: boolean | null;
			redemptions_redeemed_current_stream?: number | null;
			cooldown_expires_at?: string | null;
		}> | null;
	};
	'channelPoints.deleteCustomReward': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'channelPoints.getCustomReward': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			title?: string | null;
			prompt?: string | null;
			cost?: number | null;
			image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			default_image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			background_color?: string | null;
			is_enabled?: boolean | null;
			is_user_input_required?: boolean | null;
			max_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_stream?: number | null;
			} | null;
			max_per_user_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_user_per_stream?: number | null;
			} | null;
			global_cooldown_setting?: {
				is_enabled?: boolean | null;
				global_cooldown_seconds?: number | null;
			} | null;
			is_paused?: boolean | null;
			is_in_stock?: boolean | null;
			should_redemptions_skip_request_queue?: boolean | null;
			redemptions_redeemed_current_stream?: number | null;
			cooldown_expires_at?: string | null;
		}> | null;
	};
	'channelPoints.getCustomRewardRedemption': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			user_login?: string | null;
			user_id?: string | null;
			user_name?: string | null;
			user_input?: string | null;
			status?: string | null;
			redeemed_at?: string | null;
			reward?: {
				id?: string | null;
				title?: string | null;
				prompt?: string | null;
				cost?: number | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'channelPoints.updateCustomReward': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			title?: string | null;
			prompt?: string | null;
			cost?: number | null;
			image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			default_image?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			background_color?: string | null;
			is_enabled?: boolean | null;
			is_user_input_required?: boolean | null;
			max_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_stream?: number | null;
			} | null;
			max_per_user_per_stream_setting?: {
				is_enabled?: boolean | null;
				max_per_user_per_stream?: number | null;
			} | null;
			global_cooldown_setting?: {
				is_enabled?: boolean | null;
				global_cooldown_seconds?: number | null;
			} | null;
			is_paused?: boolean | null;
			is_in_stock?: boolean | null;
			should_redemptions_skip_request_queue?: boolean | null;
			redemptions_redeemed_current_stream?: number | null;
			cooldown_expires_at?: string | null;
		}> | null;
	};
	'channelPoints.updateRedemptionStatus': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			id?: string | null;
			user_id?: string | null;
			user_name?: string | null;
			user_login?: string | null;
			reward?: {
				id?: string | null;
				title?: string | null;
				prompt?: string | null;
				cost?: number | null;
			} | null;
			user_input?: string | null;
			status?: string | null;
			redeemed_at?: string | null;
		}> | null;
	};
	'channels.getChannelEditors': {
		data?: Array<{
			user_id?: string | null;
			user_name?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'channels.getChannelFollowers': {
		data?: Array<{
			followed_at?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
		total?: number | null;
	};
	'channels.getChannelInformation': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			broadcaster_language?: string | null;
			game_name?: string | null;
			game_id?: string | null;
			title?: string | null;
			delay?: number | null;
			tags?: Array<string> | null;
			content_classification_labels?: Array<string> | null;
			is_branded_content?: boolean | null;
		}> | null;
	};
	'channels.getFollowed': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			followed_at?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
		total?: number | null;
	};
	'channels.updateChannelInformation': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'charity.getCharityCampaign': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			charity_name?: string | null;
			charity_description?: string | null;
			charity_logo?: string | null;
			charity_website?: string | null;
			current_amount?: {
				value?: number | null;
				decimal_places?: number | null;
				currency?: string | null;
			} | null;
			target_amount?: {
				value?: number | null;
				decimal_places?: number | null;
				currency?: string | null;
			} | null;
		}> | null;
	};
	'charity.getCharityCampaignDonations': {
		data?: Array<{
			id?: string | null;
			campaign_id?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			amount?: {
				value?: number | null;
				decimal_places?: number | null;
				currency?: string | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'chat.getChannelChatBadges': {
		data?: Array<{
			set_id?: string | null;
			versions?: Array<{
				id?: string | null;
				image_url_1x?: string | null;
				image_url_2x?: string | null;
				image_url_4x?: string | null;
				title?: string | null;
				description?: string | null;
				click_action?: string | null;
				click_url?: string | null;
			}> | null;
		}> | null;
	};
	'chat.getChannelEmotes': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			images?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			tier?: string | null;
			emote_type?: string | null;
			emote_set_id?: string | null;
			format?: Array<string> | null;
			scale?: Array<string> | null;
			theme_mode?: Array<string> | null;
		}> | null;
		template?: string | null;
	};
	'chat.getChatSettings': {
		data?: Array<{
			broadcaster_id?: string | null;
			emote_mode?: boolean | null;
			follower_mode?: boolean | null;
			follower_mode_duration?: number | null;
			moderator_id?: string | null;
			non_moderator_chat_delay?: boolean | null;
			non_moderator_chat_delay_duration?: number | null;
			slow_mode?: boolean | null;
			slow_mode_wait_time?: number | null;
			subscriber_mode?: boolean | null;
			unique_chat_mode?: boolean | null;
		}> | null;
	};
	'chat.getChatters': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
		total?: number | null;
	};
	'chat.getEmoteSets': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			images?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			emote_type?: string | null;
			emote_set_id?: string | null;
			owner_id?: string | null;
			format?: Array<string> | null;
			scale?: Array<string> | null;
			theme_mode?: Array<string> | null;
		}> | null;
		template?: string | null;
	};
	'chat.getGlobalChatBadges': {
		data?: Array<{
			set_id?: string | null;
			versions?: Array<{
				id?: string | null;
				image_url_1x?: string | null;
				image_url_2x?: string | null;
				image_url_4x?: string | null;
				title?: string | null;
				description?: string | null;
				click_action?: string | null;
				click_url?: string | null;
			}> | null;
		}> | null;
	};
	'chat.getGlobalEmotes': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			images?: {
				url_1x?: string | null;
				url_2x?: string | null;
				url_4x?: string | null;
			} | null;
			format?: Array<string> | null;
			scale?: Array<string> | null;
			theme_mode?: Array<string> | null;
		}> | null;
		template?: string | null;
	};
	'chat.getPinnedChatMessage': {
		data?: Array<{
			message_id?: string | null;
			broadcaster_id?: string | null;
			sender_user_id?: string | null;
			sender_user_login?: string | null;
			sender_user_name?: string | null;
			pinned_by_user_id?: string | null;
			pinned_by_user_login?: string | null;
			pinned_by_user_name?: string | null;
			message?: {
				text?: string | null;
				fragments?: Array<{
					type?: string | null;
					text?: string | null;
					cheermote?: {
						prefix?: string | null;
						bits?: number | null;
						tier?: number | null;
					} | null;
					emote?: {
						id?: string | null;
						emote_set_id?: string | null;
						owner_id?: string | null;
						format?: Array<string> | null;
					} | null;
					mention?: {
						user_id?: string | null;
						user_login?: string | null;
						user_name?: string | null;
					} | null;
				}> | null;
			} | null;
			starts_at?: string | null;
			ends_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'chat.getSharedChatSession': {
		data?: Array<{
			session_id?: string | null;
			host_broadcaster_id?: string | null;
			participants?: Array<{
				broadcaster_id?: string | null;
			}> | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	};
	'chat.getUserChatColor': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			color?: string | null;
		}> | null;
	};
	'chat.getUserEmotes': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			emote_type?: string | null;
			emote_set_id?: string | null;
			owner_id?: string | null;
			format?: Array<string> | null;
			scale?: Array<string> | null;
			theme_mode?: Array<string> | null;
		}> | null;
		template?: string | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'chat.pinChatMessage': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'chat.sendChatAnnouncement': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'chat.sendChatMessage': {
		data?: Array<{
			message_id?: string | null;
			is_sent?: boolean | null;
			drop_reason?: {
				code?: string | null;
				message?: string | null;
			} | null;
		}> | null;
	};
	'chat.sendShoutout': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'chat.unpinChatMessage': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'chat.updateChatSettings': {
		data?: Array<{
			broadcaster_id?: string | null;
			emote_mode?: boolean | null;
			follower_mode?: boolean | null;
			follower_mode_duration?: number | null;
			moderator_id?: string | null;
			non_moderator_chat_delay?: boolean | null;
			non_moderator_chat_delay_duration?: number | null;
			slow_mode?: boolean | null;
			slow_mode_wait_time?: number | null;
			subscriber_mode?: boolean | null;
			unique_chat_mode?: boolean | null;
		}> | null;
	};
	'chat.updatePinnedChatMessage': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'chat.updateUserChatColor': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'classificationLabels.getContentClassificationLabels': {
		data?: Array<{
			id?: string | null;
			description?: string | null;
			name?: string | null;
		}> | null;
	};
	'clips.create': {
		data?: Array<{
			id?: string | null;
			edit_url?: string | null;
		}> | null;
	};
	'clips.createFromVod': {
		data?: Array<{
			id?: string | null;
			edit_url?: string | null;
		}> | null;
	};
	'clips.getClipsDownload': {
		data?: Array<{
			clip_id?: string | null;
			landscape_download_url?: string | null;
			portrait_download_url?: string | null;
		}> | null;
	};
	'clips.list': {
		data?: Array<{
			id?: string | null;
			url?: string | null;
			embed_url?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			creator_id?: string | null;
			creator_name?: string | null;
			video_id?: string | null;
			game_id?: string | null;
			language?: string | null;
			title?: string | null;
			view_count?: number | null;
			created_at?: string | null;
			thumbnail_url?: string | null;
			duration?: number | null;
			vod_offset?: number | null;
			is_featured?: boolean | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'conduits.createConduits': {
		data?: Array<{
			id?: string | null;
			shard_count?: number | null;
		}> | null;
	};
	'conduits.deleteConduit': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'conduits.getConduitShards': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			transport?: {
				method?: string | null;
				callback?: string | null;
				session_id?: string | null;
				connected_at?: string | null;
				disconnected_at?: string | null;
			} | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'conduits.getConduits': {
		data?: Array<{
			id?: string | null;
			shard_count?: number | null;
		}> | null;
	};
	'conduits.updateConduitShards': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			transport?: {
				method?: string | null;
				callback?: string | null;
				session_id?: string | null;
				connected_at?: string | null;
				disconnected_at?: string | null;
			} | null;
		}> | null;
		errors?: Array<{
			id?: string | null;
			message?: string | null;
			code?: string | null;
		}> | null;
	};
	'conduits.updateConduits': {
		data?: Array<{
			id?: string | null;
			shard_count?: number | null;
		}> | null;
	};
	'entitlements.getDrops': {
		data?: Array<{
			id?: string | null;
			benefit_id?: string | null;
			timestamp?: string | null;
			user_id?: string | null;
			game_id?: string | null;
			fulfillment_status?: string | null;
			last_updated?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'entitlements.updateDrops': {
		data?: Array<{
			status?: string | null;
			ids?: Array<string> | null;
		}> | null;
	};
	'eventSub.create': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			type?: string | null;
			version?: string | null;
			condition?: {
				user_id?: string | null;
			} | null;
			created_at?: string | null;
			transport?: {
				method?: string | null;
				callback?: string | null;
				session_id?: string | null;
				connected_at?: string | null;
				conduit_id?: string | null;
			} | null;
			cost?: number | null;
			is_batching_enabled?: boolean | null;
		}> | null;
		total?: number | null;
		total_cost?: number | null;
		max_total_cost?: number | null;
	};
	'eventSub.delete': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'eventSub.list': {
		data?: Array<{
			id?: string | null;
			status?: string | null;
			type?: string | null;
			version?: string | null;
			condition?: {
				broadcaster_user_id?: string | null;
			} | null;
			created_at?: string | null;
			transport?: {
				method?: string | null;
				callback?: string | null;
				session_id?: string | null;
				connected_at?: string | null;
				disconnected_at?: string | null;
				conduit_id?: string | null;
			} | null;
			cost?: number | null;
			is_batching_enabled?: boolean | null;
		}> | null;
		total?: number | null;
		total_cost?: number | null;
		max_total_cost?: number | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'extensions.getExtensionLiveChannels': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			game_name?: string | null;
			game_id?: string | null;
			title?: string | null;
		}> | null;
		pagination?: string | null;
	};
	'extensions.getReleased': {
		data?: Array<{
			author_name?: string | null;
			bits_enabled?: boolean | null;
			can_install?: boolean | null;
			configuration_location?: string | null;
			description?: string | null;
			eula_tos_url?: string | null;
			has_chat_support?: boolean | null;
			icon_url?: string | null;
			icon_urls?: TwitchJsonValue | null;
			id?: string | null;
			name?: string | null;
			privacy_policy_url?: string | null;
			request_identity_link?: boolean | null;
			screenshot_urls?: Array<string> | null;
			state?: string | null;
			subscriptions_support_level?: string | null;
			summary?: string | null;
			support_email?: string | null;
			version?: string | null;
			viewer_summary?: string | null;
			views?: {
				mobile?: {
					viewer_url?: string | null;
				} | null;
				panel?: {
					viewer_url?: string | null;
					height?: number | null;
					can_link_external_content?: boolean | null;
				} | null;
				video_overlay?: {
					viewer_url?: string | null;
					can_link_external_content?: boolean | null;
				} | null;
				component?: {
					viewer_url?: string | null;
					aspect_width?: number | null;
					aspect_height?: number | null;
					aspect_ratio_x?: number | null;
					aspect_ratio_y?: number | null;
					autoscale?: boolean | null;
					scale_pixels?: number | null;
					target_height?: number | null;
					size?: number | null;
					zoom?: boolean | null;
					zoom_pixels?: number | null;
					can_link_external_content?: boolean | null;
				} | null;
				config?: {
					viewer_url?: string | null;
					can_link_external_content?: boolean | null;
				} | null;
				live_config?: {
					viewer_url?: string | null;
					can_link_external_content?: boolean | null;
				} | null;
			} | null;
			allowlisted_config_urls?: Array<string> | null;
			allowlisted_panel_urls?: Array<string> | null;
		}> | null;
	};
	'games.getTop': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			box_art_url?: string | null;
			igdb_id?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'games.list': {
		data?: Array<{
			id?: string | null;
			name?: string | null;
			box_art_url?: string | null;
			igdb_id?: string | null;
		}> | null;
	};
	'goals.getCreator': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			type?: string | null;
			description?: string | null;
			current_amount?: number | null;
			target_amount?: number | null;
			created_at?: string | null;
		}> | null;
	};
	'guestStar.assignGuestStarSlot': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.createGuestStarSession': {
		data?: Array<{
			id?: string | null;
			guests?: Array<{
				slot_id?: string | null;
				is_live?: boolean | null;
				user_id?: string | null;
				volume?: number | null;
				assigned_at?: string | null;
				audio?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
				video?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
			}> | null;
		}> | null;
	};
	'guestStar.deleteGuestStarInvite': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.deleteGuestStarSlot': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.endGuestStarSession': {
		data?: Array<{
			id?: string | null;
			guests?: Array<{
				slot_id?: string | null;
				is_live?: boolean | null;
				user_id?: string | null;
				volume?: number | null;
				assigned_at?: string | null;
				audio?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
				video?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
			}> | null;
		}> | null;
	};
	'guestStar.getChannelGuestStarSettings': {
		data?: Array<{
			is_moderator_send_live_enabled?: boolean | null;
			slot_count?: number | null;
			is_browser_source_audio_enabled?: boolean | null;
			group_layout?: string | null;
			browser_source_token?: string | null;
		}> | null;
	};
	'guestStar.getGuestStarInvites': {
		data?: Array<{
			user_id?: string | null;
			invited_at?: string | null;
			status?: string | null;
			is_video_enabled?: boolean | null;
			is_audio_enabled?: boolean | null;
			is_video_available?: boolean | null;
			is_audio_available?: boolean | null;
		}> | null;
	};
	'guestStar.getGuestStarSession': {
		data?: Array<{
			id?: string | null;
			guests?: Array<{
				slot_id?: string | null;
				is_live?: boolean | null;
				user_id?: string | null;
				volume?: number | null;
				assigned_at?: string | null;
				audio?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
				video?: {
					is_host_enabled?: boolean | null;
					is_guest_enabled?: boolean | null;
					is_available?: boolean | null;
				} | null;
			}> | null;
		}> | null;
	};
	'guestStar.sendGuestStarInvite': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.updateChannelGuestStarSettings': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.updateGuestStarSlot': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'guestStar.updateGuestStarSlotSettings': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'hypeTrain.getHypeTrainStatus': {
		data?: Array<{
			current?: {
				id?: string | null;
				broadcaster_user_id?: string | null;
				broadcaster_user_login?: string | null;
				broadcaster_user_name?: string | null;
				level?: number | null;
				total?: number | null;
				progress?: number | null;
				goal?: number | null;
				top_contributions?: Array<{
					user_id?: string | null;
					user_login?: string | null;
					user_name?: string | null;
					type?: string | null;
					total?: number | null;
				}> | null;
				shared_train_participants?: Array<{
					broadcaster_user_id?: string | null;
					broadcaster_user_login?: string | null;
					broadcaster_user_name?: string | null;
				}> | null;
				started_at?: string | null;
				expires_at?: string | null;
				type?: string | null;
				is_shared_train?: boolean | null;
			} | null;
			all_time_high?: {
				level?: number | null;
				total?: number | null;
				achieved_at?: string | null;
			} | null;
			shared_all_time_high?: {
				level?: number | null;
				total?: number | null;
				achieved_at?: string | null;
			} | null;
		}> | null;
	};
	'moderation.addBlockedTerm': {
		data?: Array<{
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			id?: string | null;
			text?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			expires_at?: string | null;
		}> | null;
	};
	'moderation.addChannelModerator': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.addChannelVip': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.addSuspiciousStatusToChatUser': {
		data?: Array<{
			user_id?: string | null;
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			updated_at?: string | null;
			status?: string | null;
			types?: Array<string> | null;
		}> | null;
	};
	'moderation.banUser': {
		data?: Array<{
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			user_id?: string | null;
			created_at?: string | null;
			end_time?: string | null;
		}> | null;
	};
	'moderation.checkAutomodStatus': {
		data?: Array<{
			msg_id?: string | null;
			is_permitted?: boolean | null;
		}> | null;
	};
	'moderation.deleteChatMessages': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.getAutomodSettings': {
		data?: Array<{
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			overall_level?: number | null;
			disability?: number | null;
			aggression?: number | null;
			sexuality_sex_or_gender?: number | null;
			misogyny?: number | null;
			bullying?: number | null;
			swearing?: number | null;
			race_ethnicity_or_religion?: number | null;
			sex_based_terms?: number | null;
		}> | null;
	};
	'moderation.getBannedUsers': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			expires_at?: string | null;
			created_at?: string | null;
			reason?: string | null;
			moderator_id?: string | null;
			moderator_login?: string | null;
			moderator_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.getBlockedTerms': {
		data?: Array<{
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			id?: string | null;
			text?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			expires_at?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.getModeratedChannels': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.getModerators': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.getShieldModeStatus': {
		data?: Array<{
			is_active?: boolean | null;
			moderator_id?: string | null;
			moderator_login?: string | null;
			moderator_name?: string | null;
			last_activated_at?: string | null;
		}> | null;
	};
	'moderation.getUnbanRequests': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			moderator_id?: string | null;
			moderator_login?: string | null;
			moderator_name?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			text?: string | null;
			status?: string | null;
			created_at?: string | null;
			resolved_at?: string | null;
			resolution_text?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.getVips': {
		data?: Array<{
			user_id?: string | null;
			user_name?: string | null;
			user_login?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'moderation.manageHeldAutomodMessages': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.removeBlockedTerm': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.removeChannelModerator': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.removeChannelVip': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.removeSuspiciousStatusFromChatUser': {
		data?: Array<{
			user_id?: string | null;
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			updated_at?: string | null;
			status?: string | null;
			types?: Array<string> | null;
		}> | null;
	};
	'moderation.resolveUnbanRequests': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			moderator_id?: string | null;
			moderator_login?: string | null;
			moderator_name?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			text?: string | null;
			status?: string | null;
			created_at?: string | null;
			resolved_at?: string | null;
			resolution_text?: string | null;
		}> | null;
	};
	'moderation.unbanUser': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'moderation.updateAutomodSettings': {
		data?: Array<{
			broadcaster_id?: string | null;
			moderator_id?: string | null;
			overall_level?: number | null;
			disability?: number | null;
			aggression?: number | null;
			sexuality_sex_or_gender?: number | null;
			misogyny?: number | null;
			bullying?: number | null;
			swearing?: number | null;
			race_ethnicity_or_religion?: number | null;
			sex_based_terms?: number | null;
		}> | null;
	};
	'moderation.updateShieldModeStatus': {
		data?: Array<{
			is_active?: boolean | null;
			moderator_id?: string | null;
			moderator_login?: string | null;
			moderator_name?: string | null;
			last_activated_at?: string | null;
		}> | null;
	};
	'moderation.warnChatUser': {
		data?: Array<{
			broadcaster_id?: string | null;
			user_id?: string | null;
			moderator_id?: string | null;
			reason?: string | null;
		}> | null;
	};
	'polls.createPoll': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			choices?: Array<{
				id?: string | null;
				title?: string | null;
				votes?: number | null;
				channel_points_votes?: number | null;
			}> | null;
			channel_points_voting_enabled?: boolean | null;
			channel_points_per_vote?: number | null;
			status?: string | null;
			duration?: number | null;
			started_at?: string | null;
			ended_at?: string | null;
		}> | null;
	};
	'polls.endPoll': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			choices?: Array<{
				id?: string | null;
				title?: string | null;
				votes?: number | null;
				channel_points_votes?: number | null;
			}> | null;
			channel_points_voting_enabled?: boolean | null;
			channel_points_per_vote?: number | null;
			status?: string | null;
			duration?: number | null;
			started_at?: string | null;
			ended_at?: string | null;
		}> | null;
	};
	'polls.getPolls': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			choices?: Array<{
				id?: string | null;
				title?: string | null;
				votes?: number | null;
				channel_points_votes?: number | null;
			}> | null;
			channel_points_voting_enabled?: boolean | null;
			channel_points_per_vote?: number | null;
			status?: string | null;
			duration?: number | null;
			started_at?: string | null;
			ended_at?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'predictions.createPrediction': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			winning_outcome_id?: string | null;
			outcomes?: Array<{
				id?: string | null;
				title?: string | null;
				users?: number | null;
				channel_points?: number | null;
				top_predictors?: Array<{
					user_id?: string | null;
					user_name?: string | null;
					user_login?: string | null;
					channel_points_used?: number | null;
					channel_points_won?: number | null;
				}> | null;
				color?: string | null;
			}> | null;
			prediction_window?: number | null;
			status?: string | null;
			created_at?: string | null;
			ended_at?: string | null;
			locked_at?: string | null;
		}> | null;
	};
	'predictions.endPrediction': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			winning_outcome_id?: string | null;
			outcomes?: Array<{
				id?: string | null;
				title?: string | null;
				users?: number | null;
				channel_points?: number | null;
				top_predictors?: Array<{
					user_id?: string | null;
					user_name?: string | null;
					user_login?: string | null;
					channel_points_used?: number | null;
					channel_points_won?: number | null;
				}> | null;
				color?: string | null;
			}> | null;
			prediction_window?: number | null;
			status?: string | null;
			created_at?: string | null;
			ended_at?: string | null;
			locked_at?: string | null;
		}> | null;
	};
	'predictions.getPredictions': {
		data?: Array<{
			id?: string | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			title?: string | null;
			winning_outcome_id?: string | null;
			outcomes?: Array<{
				id?: string | null;
				title?: string | null;
				users?: number | null;
				channel_points?: number | null;
				top_predictors?: Array<{
					user_id?: string | null;
					user_name?: string | null;
					user_login?: string | null;
					channel_points_used?: number | null;
					channel_points_won?: number | null;
				}> | null;
				color?: string | null;
			}> | null;
			prediction_window?: number | null;
			status?: string | null;
			created_at?: string | null;
			ended_at?: string | null;
			locked_at?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'raids.cancelRaid': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'raids.startRaid': {
		data?: Array<{
			created_at?: string | null;
			is_mature?: boolean | null;
		}> | null;
	};
	'schedule.createChannelStreamScheduleSegment': {
		data?: {
			segments?: Array<{
				id?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				title?: string | null;
				canceled_until?: string | null;
				category?: {
					id?: string | null;
					name?: string | null;
				} | null;
				is_recurring?: boolean | null;
			}> | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			vacation?: {
				start_time?: string | null;
				end_time?: string | null;
			} | null;
		} | null;
	};
	'schedule.deleteChannelStreamScheduleSegment': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'schedule.getChannelIcalendar': {
		/** The response body as text. */
		text: string;
		/** The content type Twitch answered with. */
		contentType: string | null;
	};
	'schedule.getChannelStream': {
		data?: {
			segments?: Array<{
				id?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				title?: string | null;
				canceled_until?: string | null;
				category?: {
					id?: string | null;
					name?: string | null;
				} | null;
				is_recurring?: boolean | null;
			}> | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			vacation?: {
				start_time?: string | null;
				end_time?: string | null;
			} | null;
		} | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'schedule.updateChannelStream': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'schedule.updateChannelStreamScheduleSegment': {
		data?: {
			segments?: Array<{
				id?: string | null;
				start_time?: string | null;
				end_time?: string | null;
				title?: string | null;
				canceled_until?: string | null;
				category?: {
					id?: string | null;
					name?: string | null;
				} | null;
				is_recurring?: boolean | null;
			}> | null;
			broadcaster_id?: string | null;
			broadcaster_name?: string | null;
			broadcaster_login?: string | null;
			vacation?: {
				start_time?: string | null;
				end_time?: string | null;
			} | null;
		} | null;
	};
	'search.searchCategories': {
		data?: Array<{
			box_art_url?: string | null;
			name?: string | null;
			id?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'search.searchChannels': {
		data?: Array<{
			broadcaster_language?: string | null;
			broadcaster_login?: string | null;
			display_name?: string | null;
			game_id?: string | null;
			game_name?: string | null;
			id?: string | null;
			is_live?: boolean | null;
			tag_ids?: Array<string> | null;
			tags?: Array<string> | null;
			thumbnail_url?: string | null;
			title?: string | null;
			started_at?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'streams.createStreamMarker': {
		data?: Array<{
			id?: string | null;
			created_at?: string | null;
			position_seconds?: number | null;
			description?: string | null;
		}> | null;
	};
	'streams.getFollowed': {
		data?: Array<{
			id?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			game_id?: string | null;
			game_name?: string | null;
			type?: string | null;
			title?: string | null;
			viewer_count?: number | null;
			started_at?: string | null;
			language?: string | null;
			thumbnail_url?: string | null;
			tag_ids?: Array<string> | null;
			tags?: Array<string> | null;
			is_mature?: boolean | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'streams.getStreamKey': {
		data?: Array<{
			stream_key?: string | null;
		}> | null;
	};
	'streams.getStreamMarkers': {
		data?: Array<{
			user_id?: string | null;
			user_name?: string | null;
			user_login?: string | null;
			videos?: Array<{
				video_id?: string | null;
				markers?: Array<{
					id?: string | null;
					created_at?: string | null;
					description?: string | null;
					position_seconds?: number | null;
					URL?: string | null;
				}> | null;
			}> | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'streams.list': {
		data?: Array<{
			id?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			game_id?: string | null;
			game_name?: string | null;
			type?: string | null;
			title?: string | null;
			tags?: Array<string> | null;
			viewer_count?: number | null;
			started_at?: string | null;
			language?: string | null;
			thumbnail_url?: string | null;
			tag_ids?: Array<string> | null;
			is_mature?: boolean | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'subscriptions.checkUserSubscription': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			gifter_id?: string | null;
			gifter_login?: string | null;
			gifter_name?: string | null;
			is_gift?: boolean | null;
			tier?: string | null;
		}> | null;
	};
	'subscriptions.getBroadcaster': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			gifter_id?: string | null;
			gifter_login?: string | null;
			gifter_name?: string | null;
			is_gift?: boolean | null;
			plan_name?: string | null;
			tier?: string | null;
			user_id?: string | null;
			user_name?: string | null;
			user_login?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
		points?: number | null;
		total?: number | null;
	};
	'teams.getChannel': {
		data?: Array<{
			broadcaster_id?: string | null;
			broadcaster_login?: string | null;
			broadcaster_name?: string | null;
			background_image_url?: string | null;
			banner?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			info?: string | null;
			thumbnail_url?: string | null;
			team_name?: string | null;
			team_display_name?: string | null;
			id?: string | null;
		}> | null;
	};
	'teams.getTeams': {
		data?: Array<{
			users?: Array<{
				user_id?: string | null;
				user_login?: string | null;
				user_name?: string | null;
			}> | null;
			background_image_url?: string | null;
			banner?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			info?: string | null;
			thumbnail_url?: string | null;
			team_name?: string | null;
			team_display_name?: string | null;
			id?: string | null;
		}> | null;
	};
	'users.blockUser': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'users.getAuthorizationByUser': {
		data?: Array<{
			user_id?: string | null;
			user_name?: string | null;
			user_login?: string | null;
			scopes?: Array<string> | null;
			has_authorized?: boolean | null;
		}> | null;
	};
	'users.getUserActiveExtensions': {
		data?: {
			panel?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
			} | null;
			overlay?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
			} | null;
			component?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
				x?: number | null;
				y?: number | null;
			} | null;
		} | null;
	};
	'users.getUserBlockList': {
		data?: Array<{
			user_id?: string | null;
			user_login?: string | null;
			display_name?: string | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'users.getUserExtensions': {
		data?: Array<{
			id?: string | null;
			version?: string | null;
			name?: string | null;
			can_activate?: boolean | null;
			type?: Array<string> | null;
		}> | null;
	};
	'users.list': {
		data?: Array<{
			id?: string | null;
			login?: string | null;
			display_name?: string | null;
			type?: string | null;
			broadcaster_type?: string | null;
			description?: string | null;
			profile_image_url?: string | null;
			offline_image_url?: string | null;
			view_count?: number | null;
			email?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'users.unblockUser': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
	'users.updateUser': {
		data?: Array<{
			id?: string | null;
			login?: string | null;
			display_name?: string | null;
			type?: string | null;
			broadcaster_type?: string | null;
			description?: string | null;
			profile_image_url?: string | null;
			offline_image_url?: string | null;
			view_count?: number | null;
			email?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'users.updateUserExtensions': {
		data?: {
			panel?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
			} | null;
			overlay?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
			} | null;
			component?: {
				active?: boolean | null;
				id?: string | null;
				version?: string | null;
				name?: string | null;
				x?: number | null;
				y?: number | null;
			} | null;
		} | null;
	};
	'videos.delete': {
		data?: Array<string> | null;
	};
	'videos.list': {
		data?: Array<{
			id?: string | null;
			stream_id?: string | null;
			user_id?: string | null;
			user_login?: string | null;
			user_name?: string | null;
			title?: string | null;
			description?: string | null;
			created_at?: string | null;
			published_at?: string | null;
			url?: string | null;
			thumbnail_url?: string | null;
			viewable?: string | null;
			view_count?: number | null;
			language?: string | null;
			type?: string | null;
			duration?: string | null;
			muted_segments?: Array<{
				duration?: number | null;
				offset?: number | null;
			}> | null;
		}> | null;
		pagination?: {
			cursor?: string | null;
		} | null;
	};
	'whispers.sendWhisper': {
		/** Twitch accepted the call; it answered with no body. */
		success: true;
	};
};
