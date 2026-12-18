// Generated from an OpenAPI document built from Meta's Threads API reference (https://developers.facebook.com/documentation/threads/reference,
// fetched 2026-12-08); threads-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ThreadsJsonValue =
	| null
	| boolean
	| number
	| string
	| ThreadsJsonValue[]
	| { [key: string]: ThreadsJsonValue | undefined };

export const THREADS_OPERATION_IDS = [
	'containers.create',
	'containers.get',
	'containers.publish',
	'insights.getMedia',
	'insights.getUser',
	'locations.get',
	'locations.search',
	'oembed.get',
	'posts.delete',
	'posts.get',
	'posts.repost',
	'posts.search',
	'profiles.listPosts',
	'profiles.lookup',
	'replies.list',
	'replies.listConversation',
	'replies.listPending',
	'replies.reviewPending',
	'replies.setHidden',
	'tokens.debug',
	'users.get',
	'users.getPublishingLimit',
	'users.listGhostPosts',
	'users.listMentions',
	'users.listReplies',
	'users.listThreads',
] as const;

export type ThreadsOperationId = (typeof THREADS_OPERATION_IDS)[number];

/** A Threads media container. */
export type ThreadsContainer = {
	id?: string | null;
	/** EXPIRED, ERROR, FINISHED, IN_PROGRESS or PUBLISHED. */
	status?: string | null;
	/** Why the container failed, when status is ERROR. */
	error_message?: string | null;
};

export type ThreadsDebugToken = {
	data?: {
		type?: string | null;
		application?: string | null;
		data_access_expires_at?: number | null;
		expires_at?: number | null;
		is_valid?: boolean | null;
		issued_at?: number | null;
		scopes?: Array<string> | null;
		user_id?: string | null;
	} | null;
};

export type ThreadsDeleteResponse = {
	success?: boolean | null;
	deleted_id?: string | null;
};

export type ThreadsIdResponse = {
	id?: string | null;
};

/** Insight metrics. */
export type ThreadsInsights = {
	data?: Array<{
		name?: string | null;
		period?: string | null;
		values?: Array<{
			value?: number | null;
			end_time?: string | null;
		}> | null;
		total_value?: {
			value?: number | null;
			/** Demographic breakdowns. */
			breakdowns?: ThreadsJsonValue | null;
		} | null;
		link_total_values?: Array<{
			value?: number | null;
			link_url?: string | null;
		}> | null;
		title?: string | null;
		description?: string | null;
		id?: string | null;
	}> | null;
	paging?: ThreadsPaging | null;
};

/** A location that can be tagged in a post. */
export type ThreadsLocation = {
	id?: string | null;
	name?: string | null;
	address?: string | null;
	city?: string | null;
	country?: string | null;
	latitude?: number | null;
	longitude?: number | null;
	postal_code?: string | null;
};

export type ThreadsLocationList = {
	data?: Array<ThreadsLocation> | null;
};

/** A Threads media object (post, reply or repost). */
export type ThreadsMedia = {
	/** The media's ID. */
	id?: string | null;
	/** Surface where the media is published (`THREADS`). */
	media_product_type?: string | null;
	/** TEXT_POST, IMAGE, VIDEO, CAROUSEL_ALBUM, AUDIO or REPOST_FACADE. */
	media_type?: string | null;
	/** The post's media URL. */
	media_url?: string | null;
	/** Permanent link to the post. */
	permalink?: string | null;
	/** The Threads user who created the post (top-level posts you own). */
	owner?: {
		id?: string | null;
	} | null;
	/** Username of the post's author. */
	username?: string | null;
	/** Text of the post. */
	text?: string | null;
	/** Publish time, ISO 8601. */
	timestamp?: string | null;
	/** Shortcode of the media. */
	shortcode?: string | null;
	/** Thumbnail URL (video posts). */
	thumbnail_url?: string | null;
	/** Carousel items. */
	children?: {
		data?: Array<{
			/** Threads media ID. */
			id?: string | null;
		}> | null;
	} | null;
	/** Whether the media is a quote post. */
	is_quote_post?: boolean | null;
	quoted_post?: {
		/** Threads media ID. */
		id?: string | null;
	} | null;
	reposted_post?: {
		/** Threads media ID. */
		id?: string | null;
	} | null;
	/** Accessibility text for an image or video. */
	alt_text?: string | null;
	/** URL attached to the post. */
	link_attachment_url?: string | null;
	has_replies?: boolean | null;
	is_reply?: boolean | null;
	is_reply_owned_by_me?: boolean | null;
	root_post?: {
		/** Threads media ID. */
		id?: string | null;
	} | null;
	replied_to?: {
		/** Threads media ID. */
		id?: string | null;
	} | null;
	/** Hide status of a reply. */
	hide_status?: string | null;
	/** Who can reply to the post. */
	reply_audience?: string | null;
	/** URL of an attached GIF. */
	gif_url?: string | null;
	/** Poll attached to the post. */
	poll_attachment?: {
		option_a?: string | null;
		option_b?: string | null;
		option_c?: string | null;
		option_d?: string | null;
		option_a_votes_percentage?: number | null;
		option_b_votes_percentage?: number | null;
		option_c_votes_percentage?: number | null;
		option_d_votes_percentage?: number | null;
		total_votes?: number | null;
		expiration_timestamp?: string | null;
	} | null;
	/** Topic tag in the post's header. */
	topic_tag?: string | null;
	is_spoiler_media?: boolean | null;
	/** Spoiler ranges in the post's text. */
	text_entities?: ThreadsJsonValue | null;
	/** Long-form text attachment. */
	text_attachment?: {
		plaintext?: string | null;
		link_attachment_url?: string | null;
		text_with_styling_info?: Array<{
			offset?: number | null;
			length?: number | null;
			styling_info?: Array<string> | null;
		}> | null;
	} | null;
	/** ACTIVE or ARCHIVED (ghost posts only). */
	ghost_post_status?: string | null;
	ghost_post_expiration_timestamp?: string | null;
	/** ID of the tagged location. */
	location_id?: string | null;
	/** Whether the author's profile is verified. */
	is_verified?: boolean | null;
	/** Author's profile picture URL. */
	profile_picture_url?: string | null;
	/** Approval status of a pending reply. */
	reply_approval_status?: string | null;
};

/** A page of Threads media objects. */
export type ThreadsMediaList = {
	data?: Array<ThreadsMedia> | null;
	paging?: ThreadsPaging | null;
};

export type ThreadsOEmbed = {
	type?: string | null;
	version?: string | null;
	html?: string | null;
	provider_name?: string | null;
	provider_url?: string | null;
	width?: number | null;
};

export type ThreadsPaging = {
	cursors?: {
		before?: string | null;
		after?: string | null;
	} | null;
	next?: string | null;
	previous?: string | null;
};

/** A public Threads profile. */
export type ThreadsPublicProfile = {
	username?: string | null;
	name?: string | null;
	profile_picture_url?: string | null;
	biography?: string | null;
	is_verified?: boolean | null;
	follower_count?: number | null;
	/** Likes on the user's posts in the past 7 days. */
	likes_count?: number | null;
	quotes_count?: number | null;
	replies_count?: number | null;
	reposts_count?: number | null;
	views_count?: number | null;
};

/** Rolling 24-hour publishing quota usage. */
export type ThreadsPublishingLimit = {
	data?: Array<{
		quota_usage?: number | null;
		config?: ThreadsQuotaConfig | null;
		reply_quota_usage?: number | null;
		reply_config?: ThreadsQuotaConfig | null;
		delete_quota_usage?: number | null;
		delete_config?: ThreadsQuotaConfig | null;
		location_search_quota_usage?: number | null;
		location_search_config?: ThreadsQuotaConfig | null;
	}> | null;
};

export type ThreadsQuotaConfig = {
	quota_total?: number | null;
	quota_duration?: number | null;
};

export type ThreadsSuccessResponse = {
	success?: boolean | null;
};

/** A Threads app-scoped user's profile. */
export type ThreadsUser = {
	/** Threads user ID. */
	id?: string | null;
	username?: string | null;
	/** Display name. */
	name?: string | null;
	threads_profile_picture_url?: string | null;
	threads_biography?: string | null;
	is_verified?: boolean | null;
	/** The user's recent keyword searches. */
	recently_searched_keywords?: ThreadsJsonValue | null;
};

export type ThreadsOperationInputs = {
	'containers.create': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Container type. */
		media_type: 'TEXT' | 'IMAGE' | 'VIDEO' | 'CAROUSEL';
		/** Post text. Required for text-only posts. */
		text?: string;
		/** Public URL of the image (media_type IMAGE). */
		image_url?: string;
		/** Public URL of the video (media_type VIDEO). */
		video_url?: string;
		/** Show the AI info label. */
		is_made_with_ai?: boolean;
		/** True when this container is a carousel item. */
		is_carousel_item?: boolean;
		/** Comma-separated container IDs of the carousel items (media_type CAROUSEL). */
		children?: string;
		/** ID of the post to reply to. */
		reply_to_id?: string;
		/** Who can reply. */
		reply_control?:
			| 'everyone'
			| 'accounts_you_follow'
			| 'mentioned_only'
			| 'parent_post_author_only'
			| 'followers_only';
		/** ISO 3166-1 alpha-2 codes where the post is shown. */
		allowlisted_country_codes?: Array<string>;
		/** Accessibility text for the image or video (max 1,000 characters). */
		alt_text?: string;
		/** URL attached to the post. */
		link_attachment?: string;
		/** ID of the post to quote. */
		quote_post_id?: string;
		/** Poll options (2-4, 1-25 characters each; text posts only). */
		poll_attachment?: {
			option_a: string;
			option_b: string;
			option_c?: string;
			option_d?: string;
		};
		/** Publish a text post right away, without threads_publish. */
		auto_publish_text?: boolean;
		/** Topic tag (no periods or ampersands). */
		topic_tag?: string;
		/** Mark the image or video as a spoiler. */
		is_spoiler_media?: boolean;
		/** Spoiler ranges in the text (max 10). */
		text_entities?: Array<{
			entity_type: string;
			offset: number;
			length: number;
		}>;
		/** Long-form text attachment (up to 10,000 characters). */
		text_attachment?: {
			plaintext: string;
			link_attachment_url?: string;
			text_with_styling_info?: Array<{
				offset?: number;
				length?: number;
				styling_info?: Array<string>;
			}>;
		};
		/** GIF to attach. */
		gif_attachment?: {
			gif_id: string;
			provider: string;
		};
		/** Create a ghost post. */
		is_ghost_post?: boolean;
		/** Hold replies for approval. */
		enable_reply_approvals?: boolean;
		/** Also share to the linked Instagram account as a Story. */
		crossreshare_to_ig?: boolean;
		/** Use dark mode for that Story. */
		crossreshare_to_ig_dark_mode?: boolean;
		/** ID of the location to tag (see locations.search). */
		location_id?: string;
	};
	'containers.get': {
		/** Media container ID. */
		threads_container_id: string;
		/** Comma-separated fields to return. Default: id, status, error_message. Values: id, status, error_message. */
		fields?: string;
	};
	'containers.publish': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** ID of the media container to publish. */
		creation_id: string;
	};
	'insights.getMedia': {
		/** Threads media ID. */
		threads_media_id: string;
		/** Comma-separated metrics: views, likes, replies, reposts, quotes, shares. */
		metric: string;
	};
	'insights.getUser': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated metrics: views, likes, replies, reposts, quotes, clicks, followers_count, follower_demographics. */
		metric: string;
		/** Breakdown for follower_demographics. */
		breakdown?: 'country' | 'city' | 'age' | 'gender';
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
	};
	'locations.get': {
		/** Threads location ID. */
		location_id: string;
		/** Comma-separated fields to return. Default: id, name, address, city, country, latitude, longitude, postal_code. Values: id, name, address, city, country, latitude, longitude, postal_code. */
		fields?: string;
	};
	'locations.search': {
		/** Text to search for (required unless latitude and longitude are given). */
		q?: string;
		/** Latitude (with longitude; both or neither). */
		latitude?: number;
		/** Longitude (with latitude; both or neither). */
		longitude?: number;
		/** Comma-separated fields to return. Default: id, name, address, city, country, latitude, longitude, postal_code. Values: id, name, address, city, country, latitude, longitude, postal_code. */
		fields?: string;
	};
	'oembed.get': {
		/** Permanent link to the Threads post or profile. */
		url: string;
		/** Maximum width in pixels (320-658). */
		maxwidth?: number;
		/** Display mode. */
		theme?: 'light' | 'dark' | 'auto';
	};
	'posts.delete': {
		/** Threads media ID. */
		threads_media_id: string;
	};
	'posts.get': {
		/** Threads media ID. */
		threads_media_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies. Values: id, media_product_type, media_type, media_url, permalink, owner, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post, alt_text,… */
		fields?: string;
	};
	'posts.repost': {
		/** Threads media ID. */
		threads_media_id: string;
	};
	'posts.search': {
		/** Keyword or keywords to search for. */
		q: string;
		/** TOP (default) or RECENT. */
		search_type?: 'TOP' | 'RECENT';
		/** KEYWORD (default) or TAG. */
		search_mode?: 'KEYWORD' | 'TAG';
		/** Only this media type. */
		media_type?: 'TEXT' | 'IMAGE' | 'VIDEO';
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post, alt_text,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Only posts by this username (no @). */
		author_username?: string;
	};
	'profiles.listPosts': {
		/** Exact Threads username. */
		username: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post, alt_text,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Cursor for the previous page. */
		before?: string;
		/** Cursor for the next page. */
		after?: string;
	};
	'profiles.lookup': {
		/** Exact Threads username. */
		username: string;
	};
	'replies.list': {
		/** Threads media ID. */
		threads_media_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, has_replies, replied_to, hide_status. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post,… */
		fields?: string;
		/** Reverse chronological order (default true). */
		reverse?: boolean;
		/** Cursor for the previous page (not with `after`). */
		before?: string;
		/** Cursor for the next page (not with `before`). */
		after?: string;
	};
	'replies.listConversation': {
		/** Threads media ID. */
		threads_media_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, has_replies, replied_to, hide_status. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post,… */
		fields?: string;
		/** Reverse chronological order (default true). */
		reverse?: boolean;
		/** Cursor for the previous page (not with `after`). */
		before?: string;
		/** Cursor for the next page (not with `before`). */
		after?: string;
	};
	'replies.listPending': {
		/** Threads media ID. */
		threads_media_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, has_replies, replied_to, hide_status, reply_approval_status. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children,… */
		fields?: string;
		/** Only pending or only ignored replies (default: both). */
		approval_status?: 'pending' | 'ignored';
		/** Reverse chronological order (default true). */
		reverse?: boolean;
		/** Cursor for the previous page (not with `after`). */
		before?: string;
		/** Cursor for the next page (not with `before`). */
		after?: string;
	};
	'replies.reviewPending': {
		/** Media ID of the reply. */
		threads_reply_id: string;
		/** true approves the reply, false ignores it. */
		approve: boolean;
	};
	'replies.setHidden': {
		/** Media ID of the reply. */
		threads_reply_id: string;
		/** true hides the reply, false unhides it. */
		hide: boolean;
	};
	'tokens.debug': {
		/** The access token to inspect. */
		input_token: string;
	};
	'users.get': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: id, username, name, threads_profile_picture_url, threads_biography, is_verified. Values: id, username, name, threads_profile_picture_url, threads_biography, is_verified, recently_searched_keywords. */
		fields?: string;
	};
	'users.getPublishingLimit': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: quota_usage, config. Values: quota_usage, config, reply_quota_usage, reply_config, delete_quota_usage, delete_config, location_search_quota_usage, location_search_config. */
		fields?: string;
	};
	'users.listGhostPosts': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies, ghost_post_status, ghost_post_expiration_timestamp. Values: id, media_product_type, media_type, media_url, permalink, owner, username, text, timestamp, shortcode,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Cursor for the previous page. */
		before?: string;
		/** Cursor for the next page. */
		after?: string;
	};
	'users.listMentions': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies. Values: id, media_product_type, media_type, media_url, permalink, owner, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post, alt_text,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Cursor for the previous page. */
		before?: string;
		/** Cursor for the next page. */
		after?: string;
	};
	'users.listReplies': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, has_replies, replied_to, hide_status. Values: id, media_product_type, media_type, media_url, permalink, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Cursor for the previous page. */
		before?: string;
		/** Cursor for the next page. */
		after?: string;
	};
	'users.listThreads': {
		/** Threads user ID, or `me` for the connected user. */
		threads_user_id: string;
		/** Comma-separated fields to return. Default: id, username, text, timestamp, media_type, media_url, permalink, is_quote_post, has_replies. Values: id, media_product_type, media_type, media_url, permalink, owner, username, text, timestamp, shortcode, thumbnail_url, children, is_quote_post, alt_text,… */
		fields?: string;
		/** Start of the range: Unix timestamp or date (YYYY-MM-DD). */
		since?: string;
		/** End of the range: Unix timestamp or date (YYYY-MM-DD). */
		until?: string;
		/** Records per page (default 25, max 100). */
		limit?: number;
		/** Cursor for the previous page. */
		before?: string;
		/** Cursor for the next page. */
		after?: string;
	};
};

export type ThreadsOperationOutputs = {
	'containers.create': ThreadsIdResponse;
	'containers.get': ThreadsContainer;
	'containers.publish': ThreadsIdResponse;
	'insights.getMedia': ThreadsInsights;
	'insights.getUser': ThreadsInsights;
	'locations.get': ThreadsLocation;
	'locations.search': ThreadsLocationList;
	'oembed.get': ThreadsOEmbed;
	'posts.delete': ThreadsDeleteResponse;
	'posts.get': ThreadsMedia;
	'posts.repost': ThreadsIdResponse;
	'posts.search': ThreadsMediaList;
	'profiles.listPosts': ThreadsMediaList;
	'profiles.lookup': ThreadsPublicProfile;
	'replies.list': ThreadsMediaList;
	'replies.listConversation': ThreadsMediaList;
	'replies.listPending': ThreadsMediaList;
	'replies.reviewPending': ThreadsSuccessResponse;
	'replies.setHidden': ThreadsSuccessResponse;
	'tokens.debug': ThreadsDebugToken;
	'users.get': ThreadsUser;
	'users.getPublishingLimit': ThreadsPublishingLimit;
	'users.listGhostPosts': ThreadsMediaList;
	'users.listMentions': ThreadsMediaList;
	'users.listReplies': ThreadsMediaList;
	'users.listThreads': ThreadsMediaList;
};
