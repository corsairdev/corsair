// Generated from Twitterdata's OpenAPI spec (https://api.twitterdata.io/openapi.json,
// fetched 2026-12-12); twitterdata-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type TwitterdataJsonValue =
	| null
	| boolean
	| number
	| string
	| TwitterdataJsonValue[]
	| { [key: string]: TwitterdataJsonValue | undefined };

export const TWITTERDATA_OPERATION_IDS = [
	'account.getCredits',
	'analytics.getMindshare',
	'analytics.getOverview',
	'analytics.getSentiment',
	'analytics.listRankings',
	'posts.getMany',
	'posts.listReplies',
	'posts.search',
	'users.get',
	'users.listFollowers',
	'users.listFollowing',
	'users.listPosts',
	'users.listReplies',
	'users.search',
] as const;

export type TwitterdataOperationId = (typeof TWITTERDATA_OPERATION_IDS)[number];

export type TwitterdataAccount = {
	avatar?: string | null;
	name?: string | null;
	user_id?: string | null;
	username?: string | null;
};

export type TwitterdataAuthor = {
	avatar?: string | null;
	name?: string | null;
	user_id?: string | null;
	username?: string | null;
};

export type TwitterdataCategoryMindsharePoint = {
	percent?: number | null;
	timestamp?: number | null;
};

export type TwitterdataCategoryMindshareSeries = {
	category?: string | null;
	points?: Array<TwitterdataCategoryMindsharePoint> | null;
	rank?: number | null;
	share_ratio?: number | null;
};

export type TwitterdataCreditBalance = {
	credit_balance?: number | null;
};

export type TwitterdataCreditBalanceEnvelope = {
	data?: TwitterdataCreditBalance | null;
	meta?: TwitterdataCreditsMeta | null;
};

export type TwitterdataCreditsMeta = {
	credits_used?: number | null;
};

export type TwitterdataCursorMeta = {
	credits_used?: number | null;
	has_more?: boolean | null;
	limit?: number | null;
	next_cursor?: string | null;
};

export type TwitterdataFollowerGeo = {
	locations?: Array<TwitterdataFollowerGeoItem> | null;
	total_follower_count?: number | null;
};

export type TwitterdataFollowerGeoItem = {
	follower_count?: number | null;
	location?: string | null;
	percentage?: number | null;
};

export type TwitterdataMedia = {
	type?: string | null;
	url?: string | null;
};

export type TwitterdataMindshareEnvelope = {
	category_breakdown?: Array<TwitterdataCategoryMindshareSeries> | null;
	data?: Array<TwitterdataMindsharePoint> | null;
	meta?: TwitterdataOffsetMeta | null;
};

export type TwitterdataMindsharePoint = {
	timestamp?: number | null;
	value?: number | null;
};

export type TwitterdataOffsetMeta = {
	credits_used?: number | null;
	limit?: number | null;
	offset?: number | null;
	total?: number | null;
};

export type TwitterdataRankingEnvelope = {
	data?: Array<TwitterdataRankingItem> | null;
	meta?: TwitterdataRankingMeta | null;
};

export type TwitterdataRankingItem = {
	categories?: Array<string> | null;
	rank?: number | null;
	sentiment?: string | null;
	sentiment_score?: number | null;
	token?: TwitterdataRankingToken | null;
	user?: TwitterdataAccount | null;
};

export type TwitterdataRankingMeta = {
	credits_used?: number | null;
	has_more?: boolean | null;
	limit?: number | null;
	offset?: number | null;
};

export type TwitterdataRankingToken = {
	image?: string | null;
	name?: string | null;
	symbol?: string | null;
};

export type TwitterdataSentimentDetail = {
	insufficient_social_data?: boolean | null;
	score?: number | null;
	time_range?: string | null;
};

export type TwitterdataSmartFollower = {
	avatar?: string | null;
	category?: string | null;
	description?: string | null;
	followers_count?: number | null;
	name?: string | null;
	rank?: number | null;
	score?: number | null;
	user_id?: string | null;
	username?: string | null;
};

export type TwitterdataSmartFollowerGroup = {
	count?: number | null;
	followers?: Array<TwitterdataSmartFollower> | null;
};

export type TwitterdataTweet = {
	author?: TwitterdataAuthor | null;
	cover_image_url?: string | null;
	created_at?: number | null;
	lang?: string | null;
	media?: Array<TwitterdataMedia> | null;
	stats?: TwitterdataTweetStats | null;
	text?: string | null;
	title?: string | null;
	tweet_id?: string | null;
	type?: string | null;
	url?: string | null;
};

export type TwitterdataTweetCursorEnvelope = {
	data?: Array<TwitterdataTweet> | null;
	meta?: TwitterdataCursorMeta | null;
};

export type TwitterdataTweetListEnvelope = {
	data?: Array<TwitterdataTweet> | null;
	meta?: TwitterdataOffsetMeta | null;
};

export type TwitterdataTweetStats = {
	likes?: number | null;
	replies?: number | null;
	reposts?: number | null;
	views?: number | null;
};

export type TwitterdataUser = {
	avatar?: string | null;
	bio?: string | null;
	followers_count?: number | null;
	following_count?: number | null;
	name?: string | null;
	user_id?: string | null;
	username?: string | null;
};

export type TwitterdataUserCursorEnvelope = {
	data?: Array<TwitterdataUser> | null;
	meta?: TwitterdataCursorMeta | null;
};

export type TwitterdataUserEnvelope = {
	data?: TwitterdataUser | null;
	meta?: TwitterdataCreditsMeta | null;
};

export type TwitterdataUserOverview = {
	follower_geo?: TwitterdataFollowerGeo | null;
	sentiment?: TwitterdataSentimentDetail | null;
	smart_followers?: TwitterdataSmartFollowerGroup | null;
	user?: TwitterdataAccount | null;
};

export type TwitterdataUserOverviewEnvelope = {
	data?: TwitterdataUserOverview | null;
	meta?: TwitterdataCreditsMeta | null;
};

export type TwitterdataUserSentiment = {
	insufficient_social_data?: boolean | null;
	sentiment_score?: number | null;
	symbol?: string | null;
	user?: TwitterdataAccount | null;
};

export type TwitterdataUserSentimentEnvelope = {
	data?: TwitterdataUserSentiment | null;
	meta?: TwitterdataCreditsMeta | null;
};

export type TwitterdataOperationInputs = {
	'account.getCredits': Record<string, never>;
	'analytics.getMindshare': {
		/** X username, with or without @. Provide exactly one user selector. */
		username?: string;
		/** X user ID. Provide exactly one user selector. */
		user_id?: string;
		/** Time-series interval. */
		interval: '5m' | '1h' | '1d' | '7d';
		/** Inclusive start time as Unix seconds or YYYY-MM-DD. */
		from?: number | string;
		/** Exclusive end time as Unix seconds or YYYY-MM-DD. */
		to?: number | string;
		/** Include per-category mindshare series. */
		include_category_breakdown?: boolean;
	};
	'analytics.getOverview': {
		/** X username, with or without @. Provide exactly one user selector. */
		username?: string;
		/** X user ID. Provide exactly one user selector. */
		user_id?: string;
		/** Detail sections to include. Defaults to all sections. */
		fields?: Array<'sentiment' | 'follower_geo' | 'smart_followers'>;
		/** Analytics time range. */
		time_range?: '24h' | '48h' | '7d' | '30d' | '3m' | '6m' | '1y';
		/** Maximum follower geography rows. */
		geo_limit?: number;
	};
	'analytics.getSentiment': {
		/** X username, with or without @. Provide exactly one user selector. */
		username?: string;
		/** X user ID. Provide exactly one user selector. */
		user_id?: string;
	};
	'analytics.listRankings': {
		/** Optional account category. */
		category?:
			| 'l1'
			| 'l2'
			| 'dex'
			| 'derivatives'
			| 'cex'
			| 'gamefi'
			| 'nft'
			| 'oracle'
			| 'prediction'
			| 'rwa'
			| 'yield'
			| 'data'
			| 'devtool'
			| 'compliance'
			| 'meme';
		/** Ranking time range. */
		time_range?: '24h' | '48h' | '7d' | '30d';
		/** Optional sentiment filter. */
		sentiment?: 'positive' | 'negative';
		/** Maximum number of records to return. */
		limit?: number;
		/** Zero-based result offset. Offset plus limit cannot exceed 10000. */
		offset?: number;
	};
	'posts.getMany': {
		/** Comma-separated tweet IDs. */
		tweet_ids: Array<string>;
	};
	'posts.listReplies': {
		/** Tweet ID. */
		tweet_id: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'posts.search': {
		/** Tweet search query. */
		query: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'users.get': {
		/** X username, with or without @. */
		username: string;
	};
	'users.listFollowers': {
		/** X username, with or without @. */
		username: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'users.listFollowing': {
		/** X username, with or without @. */
		username: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'users.listPosts': {
		/** X username, with or without @. */
		username: string;
		/** Select all tweets or original tweets only. */
		filter?: 'all' | 'original';
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'users.listReplies': {
		/** X username, with or without @. */
		username: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
	'users.search': {
		/** User name or username query. */
		query: string;
		/** Maximum number of records to return. */
		limit?: number;
		/** Opaque value from meta.next_cursor. Valid for 15 minutes. */
		cursor?: string;
	};
};

export type TwitterdataOperationOutputs = {
	'account.getCredits': TwitterdataCreditBalanceEnvelope;
	'analytics.getMindshare': TwitterdataMindshareEnvelope;
	'analytics.getOverview': TwitterdataUserOverviewEnvelope;
	'analytics.getSentiment': TwitterdataUserSentimentEnvelope;
	'analytics.listRankings': TwitterdataRankingEnvelope;
	'posts.getMany': TwitterdataTweetListEnvelope;
	'posts.listReplies': TwitterdataTweetCursorEnvelope;
	'posts.search': TwitterdataTweetCursorEnvelope;
	'users.get': TwitterdataUserEnvelope;
	'users.listFollowers': TwitterdataUserCursorEnvelope;
	'users.listFollowing': TwitterdataUserCursorEnvelope;
	'users.listPosts': TwitterdataTweetCursorEnvelope;
	'users.listReplies': TwitterdataTweetCursorEnvelope;
	'users.search': TwitterdataUserCursorEnvelope;
};
