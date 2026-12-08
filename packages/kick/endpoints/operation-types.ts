// Generated from Kick's OpenAPI spec (https://api.kick.com/swagger/doc.json,
// fetched 2026-12-08); kick-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type KickJsonValue =
	| null
	| boolean
	| number
	| string
	| KickJsonValue[]
	| { [key: string]: KickJsonValue | undefined };

export const KICK_OPERATION_IDS = [
	'ads.enroll',
	'ads.getBreakStatus',
	'ads.startBreak',
	'bans.create',
	'bans.delete',
	'categories.get',
	'categories.list',
	'channels.list',
	'channels.update',
	'chat.delete',
	'chat.send',
	'kicks.listLeaderboard',
	'livestreams.getStats',
	'livestreams.list',
	'rewards.create',
	'rewards.delete',
	'rewards.list',
	'rewards.redemptions.acceptMany',
	'rewards.redemptions.list',
	'rewards.redemptions.rejectMany',
	'rewards.update',
	'subscriptions.createMany',
	'subscriptions.deleteMany',
	'subscriptions.list',
	'tokens.introspect',
	'users.list',
	'users.livestreams.list',
	'webhookKeys.get',
] as const;

export type KickOperationId = (typeof KICK_OPERATION_IDS)[number];

export type KickEndpointsEventInput = {
	name: string;
	version: number;
};

export type KickEndpointsAdBreak = {
	/** Identifies this ad break in ad server requests. */
	ad_break_id?: string | null;
	id?: string | null;
	remaining_ad_breaks?: number | null;
};

export type KickEndpointsAdBreakLimits = {
	max?: number | null;
	period_seconds?: number | null;
};

export type KickEndpointsAdBreakStatus = {
	ad_breaks?: Array<KickEndpointsAdBreakStatusItem> | null;
	ads_blocked?: boolean | null;
	auto_ads_active?: boolean | null;
	limits?: KickEndpointsAdBreakLimits | null;
	opted_in?: boolean | null;
	remaining_ad_breaks?: number | null;
};

export type KickEndpointsAdBreakStatusItem = {
	/** Identifies this ad break in ad server requests. Missing until the ad break is accepted. */
	ad_break_id?: string | null;
	break_duration_seconds?: number | null;
	created_at?: string | null;
	id?: string | null;
	source?: string | null;
	status?: string | null;
};

export type KickEndpointsCategoryDetail = {
	id?: number | null;
	name?: string | null;
	tags?: Array<string> | null;
	thumbnail?: string | null;
	viewer_count?: number | null;
};

export type KickEndpointsCategoryResponse = {
	id?: number | null;
	name?: string | null;
	thumbnail?: string | null;
};

export type KickEndpointsCategoryWithTags = {
	id?: number | null;
	name?: string | null;
	tags?: Array<string> | null;
	thumbnail?: string | null;
};

export type KickEndpointsChannelReward = {
	background_color?: string | null;
	cost?: number | null;
	description?: string | null;
	id?: string | null;
	is_enabled?: boolean | null;
	is_paused?: boolean | null;
	is_user_input_required?: boolean | null;
	should_redemptions_skip_request_queue?: boolean | null;
	title?: string | null;
};

export type KickEndpointsChannelRewardRedemption = {
	id?: string | null;
	redeemed_at?: string | null;
	redeemer?: KickEndpointsUserInfo | null;
	status?: string | null;
	user_input?: string | null;
};

export type KickEndpointsChatResp = {
	is_sent?: boolean | null;
	message_id?: string | null;
};

export type KickEndpointsDeleteModerationBansResp = Record<
	string,
	KickJsonValue
>;

export type KickEndpointsFailedRedemption = {
	id?: string | null;
	reason?: string | null;
};

export type KickEndpointsGetChannel = {
	active_gifted_subscribers_count?: number | null;
	active_subscribers_count?: number | null;
	banner_picture?: string | null;
	broadcaster_user_id?: number | null;
	canceled_subscribers_count?: number | null;
	category?: KickEndpointsCategoryResponse | null;
	channel_description?: string | null;
	slug?: string | null;
	stream?: KickEndpointsStream | null;
	stream_title?: string | null;
};

export type KickEndpointsGetEventSubscription = {
	app_id?: string | null;
	broadcaster_user_id?: number | null;
	created_at?: string | null;
	event?: string | null;
	id?: string | null;
	method?: string | null;
	updated_at?: string | null;
	version?: number | null;
};

export type KickEndpointsGetPublicKeyResponse = {
	data?: KickEndpointsPublicKey | null;
	message?: string | null;
};

export type KickEndpointsGetUser = {
	email?: string | null;
	name?: string | null;
	profile_picture?: string | null;
	user_id?: number | null;
};

export type KickEndpointsKicksLeaderboard = {
	lifetime?: Array<KickEndpointsKicksLeaderboardEntry> | null;
	month?: Array<KickEndpointsKicksLeaderboardEntry> | null;
	week?: Array<KickEndpointsKicksLeaderboardEntry> | null;
};

export type KickEndpointsKicksLeaderboardEntry = {
	gifted_amount?: number | null;
	rank?: number | null;
	user_id?: number | null;
	username?: string | null;
};

export type KickEndpointsLivestreamCategory = {
	id?: number | null;
	name?: string | null;
	thumbnail?: string | null;
};

export type KickEndpointsLivestreamChannel = {
	slug?: string | null;
};

export type KickEndpointsLivestreamStats = {
	total_count?: number | null;
};

export type KickEndpointsLivestreamUser = {
	id?: number | null;
	profile_picture?: string | null;
	username?: string | null;
};

export type KickEndpointsLivestreamV2 = {
	broadcaster_user?: KickEndpointsLivestreamUser | null;
	category?: KickEndpointsLivestreamCategory | null;
	channel?: KickEndpointsLivestreamChannel | null;
	has_mature_content?: boolean | null;
	id?: string | null;
	language_code?: string | null;
	started_at?: string | null;
	tags?: Array<string> | null;
	thumbnail?: string | null;
	title?: string | null;
	viewer_count?: number | null;
};

export type KickEndpointsMinimalChannelReward = {
	/** Is true if your app can manage the reward and associated redemptions. */
	can_manage?: boolean | null;
	cost?: number | null;
	description?: string | null;
	id?: string | null;
	/** Only present if the reward has been deleted. */
	is_deleted?: boolean | null;
	title?: string | null;
};

export type KickEndpointsPaginatedResponseEndpointsCategoryWithTags = {
	data?: Array<KickEndpointsCategoryWithTags> | null;
	message?: string | null;
	pagination?: KickEndpointsPagination | null;
};

export type KickEndpointsPaginatedResponseEndpointsLivestreamV2 = {
	data?: Array<KickEndpointsLivestreamV2> | null;
	message?: string | null;
	pagination?: KickEndpointsPagination | null;
};

export type KickEndpointsPaginatedResponseEndpointsRedemptionsByReward = {
	data?: Array<KickEndpointsRedemptionsByReward> | null;
	message?: string | null;
	pagination?: KickEndpointsPagination | null;
};

export type KickEndpointsPagination = {
	next_cursor?: string | null;
};

export type KickEndpointsPostEventSubscription = {
	error?: string | null;
	name?: string | null;
	subscription_id?: string | null;
	version?: number | null;
};

export type KickEndpointsPostModerationBansResp = Record<string, KickJsonValue>;

export type KickEndpointsPostTokenIntrospectResponse = {
	active?: boolean | null;
	client_id?: string | null;
	exp?: number | null;
	scope?: string | null;
	token_type?: string | null;
};

export type KickEndpointsPublicKey = {
	public_key?: string | null;
};

export type KickEndpointsRedemptionsByReward = {
	redemptions?: Array<KickEndpointsChannelRewardRedemption> | null;
	reward?: KickEndpointsMinimalChannelReward | null;
};

export type KickEndpointsStream = {
	custom_tags?: Array<string> | null;
	is_live?: boolean | null;
	is_mature?: boolean | null;
	key?: string | null;
	language?: string | null;
	start_time?: string | null;
	thumbnail?: string | null;
	url?: string | null;
	viewer_count?: number | null;
};

export type KickEndpointsUserInfo = {
	user_id?: number | null;
};

export type KickHttpxResponse = {
	data?: KickJsonValue | null;
	message?: string | null;
};

export type KickOperationInputs = {
	'ads.enroll': Record<string, never>;
	'ads.getBreakStatus': Record<string, never>;
	'ads.startBreak': {
		break_duration_seconds: number;
		id: string;
	};
	'bans.create': {
		broadcaster_user_id: number;
		/** To ban a user, don't include this field. To put a user in a timeout, include the timeout period in minutes. */
		duration?: number;
		reason?: string;
		user_id: number;
	};
	'bans.delete': {
		broadcaster_user_id: number;
		user_id: number;
	};
	'categories.get': {
		/** Category ID */
		category_id: number;
	};
	'categories.list': {
		/** Pagination cursor */
		cursor?: string;
		/** Limit */
		limit?: number;
		/** Category names */
		name?: Array<string>;
		/** Category tags */
		tag?: Array<string>;
		/** Category IDs */
		id?: Array<number>;
	};
	'channels.list': {
		/** Broadcaster User IDs (cannot be used with slug) */
		broadcaster_user_id?: Array<number>;
		/** Channel slugs (cannot be used with broadcaster_user_id) */
		slug?: Array<string>;
	};
	'channels.update': {
		category_id?: number;
		custom_tags?: Array<string>;
		stream_title?: string;
	};
	'chat.delete': {
		/** Message ID */
		message_id: string;
	};
	'chat.send': {
		broadcaster_user_id?: number;
		content: string;
		reply_to_message_id?: string;
		type: 'user' | 'bot';
	};
	'kicks.listLeaderboard': {
		/** The number of entries from the top of the leaderboard to return. For example, 10 will fetch the top 10 entries. */
		top?: number;
	};
	'livestreams.getStats': Record<string, never>;
	'livestreams.list': {
		/** Filter for livestreams in a specific category. A maximum of 25 category IDs can be provided. */
		category_id?: Array<number>;
		/** Filter for livestreams in a specific language. Language code must be a valid BCP 47 language tag. A maximum of 25 languages can be provided. */
		language_code?: Array<string>;
		/** Limit the number of results per page */
		limit?: number;
		/** Pagination cursor */
		cursor?: string;
	};
	'rewards.create': {
		background_color?: string;
		cost: number;
		description?: string;
		is_enabled?: boolean;
		is_user_input_required?: boolean;
		should_redemptions_skip_request_queue?: boolean;
		title: string;
	};
	'rewards.delete': {
		/** Reward ID */
		id: string;
	};
	'rewards.list': Record<string, never>;
	'rewards.redemptions.acceptMany': {
		/** List of redemption IDs to accept. A maximum of 25 redemptions can be accepted per request. IDs must be unique. */
		ids: Array<string>;
	};
	'rewards.redemptions.list': {
		/** Optionally provide a reward ID to list redemptions for that specific reward. */
		reward_id?: string;
		/** Optionally provide a specific status to filter by. Defaults to pending. */
		status?: 'pending' | 'accepted' | 'rejected';
		/** Optionally provide a list of redemption IDs to filter by. You cannot provide any other filters if you filter by redemption IDs. */
		id?: Array<string>;
		/** Optionally provide a cursor to paginate through the results. */
		cursor?: string;
	};
	'rewards.redemptions.rejectMany': {
		/** List of redemption IDs to reject. A maximum of 25 redemptions can be rejected per request. IDs must be unique. */
		ids: Array<string>;
	};
	'rewards.update': {
		/** Reward ID */
		id: string;
		background_color?: string;
		cost?: number;
		description?: string;
		is_enabled?: boolean;
		is_paused?: boolean;
		is_user_input_required?: boolean;
		should_redemptions_skip_request_queue?: boolean;
		title?: string;
	};
	'subscriptions.createMany': {
		/** When using a user access token, this field will be ignored and the broadcaster user ID will be inferred from the user access token. When using an app access token, this field is required. */
		broadcaster_user_id?: number;
		events: Array<KickEndpointsEventInput>;
		method?: 'webhook';
	};
	'subscriptions.deleteMany': {
		/** Event subscription IDs */
		id: Array<string>;
	};
	'subscriptions.list': {
		/** Broadcaster User ID to filter by */
		broadcaster_user_id?: number;
	};
	'tokens.introspect': Record<string, never>;
	'users.list': {
		/** User IDs */
		id?: Array<number>;
	};
	'users.livestreams.list': {
		/** Broadcaster User IDs. A maximum of 100 user IDs can be provided. */
		user_id: Array<number>;
	};
	'webhookKeys.get': Record<string, never>;
};

export type KickOperationOutputs = {
	'ads.enroll': KickHttpxResponse;
	'ads.getBreakStatus': KickHttpxResponse & {
		data?: KickEndpointsAdBreakStatus | null;
	};
	'ads.startBreak': KickHttpxResponse & {
		data?: KickEndpointsAdBreak | null;
	};
	'bans.create': KickHttpxResponse & {
		data?: KickEndpointsPostModerationBansResp | null;
	};
	'bans.delete': KickHttpxResponse & {
		data?: KickEndpointsDeleteModerationBansResp | null;
	};
	'categories.get': KickHttpxResponse & {
		data?: KickEndpointsCategoryDetail | null;
	};
	'categories.list': KickEndpointsPaginatedResponseEndpointsCategoryWithTags;
	'channels.list': KickHttpxResponse & {
		data?: Array<KickEndpointsGetChannel> | null;
	};
	'channels.update': {
		/** Kick accepted the call; it answered with no body. */
		success: true;
	};
	'chat.delete': {
		/** Kick accepted the call; it answered with no body. */
		success: true;
	};
	'chat.send': KickHttpxResponse & {
		data?: KickEndpointsChatResp | null;
	};
	'kicks.listLeaderboard': KickHttpxResponse & {
		data?: KickEndpointsKicksLeaderboard | null;
	};
	'livestreams.getStats': KickHttpxResponse & {
		data?: KickEndpointsLivestreamStats | null;
	};
	'livestreams.list': KickEndpointsPaginatedResponseEndpointsLivestreamV2;
	'rewards.create': KickHttpxResponse & {
		data?: KickEndpointsChannelReward | null;
	};
	'rewards.delete': {
		/** Kick accepted the call; it answered with no body. */
		success: true;
	};
	'rewards.list': KickHttpxResponse & {
		data?: Array<KickEndpointsChannelReward> | null;
	};
	'rewards.redemptions.acceptMany': KickHttpxResponse & {
		data?: Array<KickEndpointsFailedRedemption> | null;
	};
	'rewards.redemptions.list': KickEndpointsPaginatedResponseEndpointsRedemptionsByReward;
	'rewards.redemptions.rejectMany': KickHttpxResponse & {
		data?: Array<KickEndpointsFailedRedemption> | null;
	};
	'rewards.update': KickHttpxResponse & {
		data?: KickEndpointsChannelReward | null;
	};
	'subscriptions.createMany': KickHttpxResponse & {
		data?: Array<KickEndpointsPostEventSubscription> | null;
	};
	'subscriptions.deleteMany': {
		/** Kick accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.list': KickHttpxResponse & {
		data?: Array<KickEndpointsGetEventSubscription> | null;
	};
	'tokens.introspect': KickHttpxResponse & {
		data?: KickEndpointsPostTokenIntrospectResponse | null;
	};
	'users.list': KickHttpxResponse & {
		data?: Array<KickEndpointsGetUser> | null;
	};
	'users.livestreams.list': KickHttpxResponse & {
		data?: Array<KickEndpointsLivestreamV2> | null;
	};
	'webhookKeys.get': KickEndpointsGetPublicKeyResponse;
};
