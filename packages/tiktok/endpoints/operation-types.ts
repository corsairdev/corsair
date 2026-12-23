// Generated from an OpenAPI document built from TikTok's API reference (https://developers.tiktok.com/doc/overview,
// fetched 2026-12-08); tiktok-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type TikTokJsonValue =
	| null
	| boolean
	| number
	| string
	| TikTokJsonValue[]
	| { [key: string]: TikTokJsonValue | undefined };

export const TIKTOK_OPERATION_IDS = [
	'creatorInfo.get',
	'photos.post',
	'publishes.cancel',
	'publishes.getStatus',
	'users.get',
	'videos.list',
	'videos.post',
	'videos.query',
	'videos.upload',
] as const;

export type TikTokOperationId = (typeof TIKTOK_OPERATION_IDS)[number];

export type TikTokCreatorInfo = {
	data?: {
		/** The creator's avatar URL (valid for 2 hours). */
		creator_avatar_url?: string | null;
		/** The creator's unique id. */
		creator_username?: string | null;
		/** The creator's nickname. */
		creator_nickname?: string | null;
		/** Privacy levels the creator can post with; a post's `privacy_level` must be one of them. */
		privacy_level_options?: Array<string> | null;
		/** True when the creator turned comments off for everyone. */
		comment_disabled?: boolean | null;
		/** True when the account is private or Duets are off. */
		duet_disabled?: boolean | null;
		/** True when the account is private or Stitches are off. */
		stitch_disabled?: boolean | null;
		/** The longest video, in seconds, this creator can post. */
		max_video_post_duration_sec?: number | null;
	} | null;
	error?: TikTokError | null;
};

/** Every response carries this; any code other than `ok` means the request did not succeed. */
export type TikTokError = {
	/** `ok` on success; otherwise the error category, such as access_token_invalid, scope_not_authorized, rate_limit_exceeded or invalid_params. */
	code?: string | null;
	/** Human-readable description of the error. */
	message?: string | null;
	/** Request id to quote to TikTok support. */
	log_id?: string | null;
};

export type TikTokErrorOnly = {
	error?: TikTokError | null;
};

export type TikTokPhotoInit = {
	data?: {
		/** Tracks the post. */
		publish_id?: string | null;
	} | null;
	error?: TikTokError | null;
};

export type TikTokPublishInit = {
	data?: {
		/** Tracks the post; pass it to publishes.getStatus or publishes.cancel. */
		publish_id?: string | null;
		/** For FILE_UPLOAD only: where to PUT the video file, valid for one hour. */
		upload_url?: string | null;
	} | null;
	error?: TikTokError | null;
};

export type TikTokPublishStatus = {
	data?: {
		/** Where the post is: uploading, downloading from the URL, waiting in the creator's inbox, posted, or failed. */
		status?: string | null;
		/** Why it failed, e.g. file_format_check_failed, video_pull_failed, spam_risk_too_many_posts. */
		fail_reason?: string | null;
		/** Post ids, returned only once the post is public and has passed moderation (TikTok's spelling). TikTok sends int64 numbers past 2^53, so each comes back as a string of its exact digits. */
		publicaly_available_post_id?: Array<string> | null;
		/** Bytes uploaded so far (FILE_UPLOAD). */
		uploaded_bytes?: number | null;
		/** Bytes downloaded so far (PULL_FROM_URL). */
		downloaded_bytes?: number | null;
	} | null;
	error?: TikTokError | null;
};

export type TikTokUserInfo = {
	data?: {
		user?: {
			/** The user's id within this app. */
			open_id?: string | null;
			/** The user's id across the developer's apps. */
			union_id?: string | null;
			/** Profile image. */
			avatar_url?: string | null;
			/** Profile image, 100x100. */
			avatar_url_100?: string | null;
			/** Profile image, higher resolution. */
			avatar_large_url?: string | null;
			/** Profile name. */
			display_name?: string | null;
			/** Bio (user.info.profile). */
			bio_description?: string | null;
			/** Link to the TikTok profile (user.info.profile). */
			profile_deep_link?: string | null;
			/** Whether the account has a verified badge (user.info.profile). */
			is_verified?: boolean | null;
			/** Username (user.info.profile). */
			username?: string | null;
			/** Followers (user.info.stats). */
			follower_count?: number | null;
			/** Accounts followed (user.info.stats). */
			following_count?: number | null;
			/** Likes received across all videos (user.info.stats). */
			likes_count?: number | null;
			/** Publicly posted videos (user.info.stats). */
			video_count?: number | null;
		} | null;
	} | null;
	error?: TikTokError | null;
};

/** A TikTok video; only the fields named in `fields` are returned. */
export type TikTokVideo = {
	/** The video's id (also called "item_id"). */
	id?: string | null;
	/** When the video was posted, UTC Unix seconds. */
	create_time?: number | null;
	/** CDN link to the static cover image; it expires after 6 hours. */
	cover_image_url?: string | null;
	/** Shareable link to the video. */
	share_url?: string | null;
	/** The creator's description (up to 150 characters). */
	video_description?: string | null;
	/** Duration in seconds. */
	duration?: number | null;
	/** Video height. */
	height?: number | null;
	/** Video width. */
	width?: number | null;
	/** Video title (up to 150 characters). */
	title?: string | null;
	/** HTML that embeds the video. */
	embed_html?: string | null;
	/** tiktok.com embed link. */
	embed_link?: string | null;
	/** Number of likes. */
	like_count?: number | null;
	/** Number of comments. */
	comment_count?: number | null;
	/** Number of shares. */
	share_count?: number | null;
	/** Number of views. */
	view_count?: number | null;
	/** True when the video is labelled as AI-generated. */
	is_aigc?: boolean | null;
};

export type TikTokVideoList = {
	data?: {
		videos?: Array<TikTokVideo> | null;
		/** Pass back as `cursor` for the next page: a UTC Unix timestamp in milliseconds. */
		cursor?: number | null;
		/** Whether more videos follow. */
		has_more?: boolean | null;
	} | null;
	error?: TikTokError | null;
};

export type TikTokVideoQuery = {
	data?: {
		videos?: Array<TikTokVideo> | null;
	} | null;
	error?: TikTokError | null;
};

export type TikTokOperationInputs = {
	'creatorInfo.get': Record<string, never>;
	'photos.post': {
		/** Only PHOTO. */
		media_type: 'PHOTO';
		/** DIRECT_POST publishes; MEDIA_UPLOAD sends a draft to the user's inbox. */
		post_mode: 'DIRECT_POST' | 'MEDIA_UPLOAD';
		post_info: {
			/** Post title, up to 90 UTF-16 characters. */
			title?: string;
			/** Post description, up to 4,000 UTF-16 characters. */
			description?: string;
			/** Required for DIRECT_POST: one of the creator's privacy_level_options. */
			privacy_level?:
				| 'PUBLIC_TO_EVERYONE'
				| 'MUTUAL_FOLLOW_FRIENDS'
				| 'FOLLOWER_OF_CREATOR'
				| 'SELF_ONLY';
			/** DIRECT_POST only: turn comments off. */
			disable_comment?: boolean;
			/** DIRECT_POST only: add recommended music. */
			auto_add_music?: boolean;
			/** DIRECT_POST only: paid partnership promoting a third party. */
			brand_content_toggle?: boolean;
			/** DIRECT_POST only: promotes the creator's own business. */
			brand_organic_toggle?: boolean;
		};
		source_info: {
			/** Only PULL_FROM_URL. */
			source: 'PULL_FROM_URL';
			/** Up to 35 public image URLs on a URL prefix verified for the app. */
			photo_images: Array<string>;
			/** Index (from 0) of the cover photo. */
			photo_cover_index: number;
		};
		/** Label the photos as AI-generated. */
		is_aigc?: boolean;
	};
	'publishes.cancel': {
		/** The post to cancel. */
		publish_id: string;
	};
	'publishes.getStatus': {
		/** From videos.post, videos.upload or photos.post. */
		publish_id: string;
	};
	'users.get': {
		/** Comma-separated user fields: open_id, union_id, avatar_url, avatar_url_100, avatar_large_url, display_name (user.info.basic); bio_description, profile_deep_link, is_verified, username (user.info.profile); follower_count, following_count, likes_count, video_count (user.info.stats). */
		fields: string;
	};
	'videos.list': {
		/** Comma-separated video fields: id, create_time, cover_image_url, share_url, video_description, duration, height, width, title, embed_html, embed_link, like_count, comment_count, share_count, view_count, is_aigc. */
		fields: string;
		/** From the previous page's `cursor` (Unix milliseconds), or a timestamp to list videos posted before it. */
		cursor?: number;
		/** Videos per page, up to 20 (default 10). */
		max_count?: number;
	};
	'videos.post': {
		post_info: {
			/** One of the creator's privacy_level_options from creatorInfo.get. */
			privacy_level:
				| 'PUBLIC_TO_EVERYONE'
				| 'MUTUAL_FOLLOW_FRIENDS'
				| 'FOLLOWER_OF_CREATOR'
				| 'SELF_ONLY';
			/** The caption; hashtags (#) and mentions (@) are matched. Up to 2,200 UTF-16 characters. */
			title?: string;
			/** Stop others from making Duets with the post. */
			disable_duet?: boolean;
			/** Stop others from making Stitches with the post. */
			disable_stitch?: boolean;
			/** Turn comments off. */
			disable_comment?: boolean;
			/** Frame, in milliseconds, to use as the cover (default: the first frame). */
			video_cover_timestamp_ms?: number;
			/** True for a paid partnership promoting a third-party business. */
			brand_content_toggle?: boolean;
			/** True when the post promotes the creator's own business. */
			brand_organic_toggle?: boolean;
			/** Label the video as AI-generated. */
			is_aigc?: boolean;
		};
		/** The video itself: a public URL to an MP4, MOV or WebM file, or { url } or { base64 }. The plugin uploads it to TikTok (up to 100 MB), so the URL needs no verified domain. Use this or `source_info`. */
		video?: FileInput;
		/** Instead of `video`: a URL TikTok downloads itself, or an upload you send yourself. */
		source_info?: {
			/** PULL_FROM_URL (TikTok downloads `video_url`) or FILE_UPLOAD (you PUT the file to the returned `upload_url`). */
			source: 'PULL_FROM_URL' | 'FILE_UPLOAD';
			/** Public URL of the video on a URL prefix verified for the app (PULL_FROM_URL). */
			video_url?: string;
			/** File size in bytes (FILE_UPLOAD). */
			video_size?: number;
			/** Chunk size in bytes (FILE_UPLOAD). */
			chunk_size?: number;
			/** Number of chunks (FILE_UPLOAD). */
			total_chunk_count?: number;
		};
	};
	'videos.query': {
		/** Comma-separated video fields: id, create_time, cover_image_url, share_url, video_description, duration, height, width, title, embed_html, embed_link, like_count, comment_count, share_count, view_count, is_aigc. */
		fields: string;
		filters: {
			/** Up to 20 video ids. */
			video_ids: Array<string>;
		};
	};
	'videos.upload': {
		/** The video itself: a public URL to an MP4, MOV or WebM file, or { url } or { base64 }. The plugin uploads it to TikTok (up to 100 MB), so the URL needs no verified domain. Use this or `source_info`. */
		video?: FileInput;
		/** Instead of `video`: a URL TikTok downloads itself, or an upload you send yourself. */
		source_info?: {
			/** PULL_FROM_URL (TikTok downloads `video_url`) or FILE_UPLOAD (you PUT the file to the returned `upload_url`). */
			source: 'PULL_FROM_URL' | 'FILE_UPLOAD';
			/** Public URL of the video on a URL prefix verified for the app (PULL_FROM_URL). */
			video_url?: string;
			/** File size in bytes (FILE_UPLOAD). */
			video_size?: number;
			/** Chunk size in bytes (FILE_UPLOAD). */
			chunk_size?: number;
			/** Number of chunks (FILE_UPLOAD). */
			total_chunk_count?: number;
		};
	};
};

export type TikTokOperationOutputs = {
	'creatorInfo.get': TikTokCreatorInfo;
	'photos.post': TikTokPhotoInit;
	'publishes.cancel': TikTokErrorOnly;
	'publishes.getStatus': TikTokPublishStatus;
	'users.get': TikTokUserInfo;
	'videos.list': TikTokVideoList;
	'videos.post': TikTokPublishInit;
	'videos.query': TikTokVideoQuery;
	'videos.upload': TikTokPublishInit;
};
