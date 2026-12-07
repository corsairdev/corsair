// Generated from Zernio's OpenAPI spec (https://zernio.com/openapi.json,
// fetched 2026-12-07); zernio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type ZernioJsonValue =
	| null
	| boolean
	| number
	| string
	| ZernioJsonValue[]
	| { [key: string]: ZernioJsonValue | undefined };

export const ZERNIO_OPERATION_IDS = [
	'accounts.get',
	'accounts.getHealth',
	'accounts.list',
	'accounts.listHealth',
	'accounts.listPosts',
	'media.prepare',
	'media.presign',
	'media.upload',
	'posts.bulkUpload',
	'posts.create',
	'posts.delete',
	'posts.editPublished',
	'posts.get',
	'posts.getAuthenticity',
	'posts.list',
	'posts.listExternal',
	'posts.pin',
	'posts.retry',
	'posts.review',
	'posts.setCommentsEnabled',
	'posts.syncExternal',
	'posts.unpin',
	'posts.unpublish',
	'posts.update',
	'posts.updateMetadata',
	'profiles.create',
	'profiles.delete',
	'profiles.get',
	'profiles.limits',
	'profiles.list',
	'profiles.update',
	'queue.create',
	'queue.delete',
	'queue.list',
	'queue.nextSlot',
	'queue.preview',
	'queue.update',
	'validation.media',
	'validation.post',
	'validation.postLength',
	'validation.subreddit',
	'webhookEndpoints.create',
	'webhookEndpoints.delete',
	'webhookEndpoints.list',
	'webhookEndpoints.logs',
	'webhookEndpoints.redeliver',
	'webhookEndpoints.test',
	'webhookEndpoints.update',
] as const;

export type ZernioOperationId = (typeof ZERNIO_OPERATION_IDS)[number];

/** Bluesky post settings. Supports text posts with up to 4 images or a single video. threadItems creates a reply chain (Bluesky thread). Images exceeding 1MB are automatically compressed. Alt text supported via mediaItem properties. Use langs to tag post language for feed-generator filtering. */
export type ZernioBlueskyPlatformDataInput = {
	/** Language(s) of the post text as 1-3 BCP-47 codes (e.g. "pt", "en-US"), written to the post record's langs field. Bluesky feed generators filter on it, so posts without it never appear in language-scoped feeds. - Can only be set at creation (Bluesky has no post editing). - With threadItems, every… */
	langs?: Array<string>;
	/** Complete sequence of posts in a Bluesky thread. The first item becomes the root post, subsequent items are chained as replies. When threadItems is provided, the top-level content field is used only for display and search purposes, it is NOT published. You must include your first post as… */
	threadItems?: Array<{
		content?: string;
		mediaItems?: Array<ZernioMediaItemInput>;
	}>;
};

/** Discord message settings. - Content: plain text (2,000 chars), rich embeds (up to 10), native polls, forum posts, threads, and announcement crossposts. - Media: images (JPEG, PNG, GIF, WebP), videos (MP4), and documents (up to 10 files, 25 MB each). - Webhook identity (username + avatar):… */
export type ZernioDiscordPlatformDataInput = {
	/** Target channel snowflake ID. Determines which channel in the connected server receives the message. */
	channelId: string;
	/** Up to 10 Discord embed objects (combined max 6,000 characters across all embeds). Sent alongside or instead of plain-text content. */
	embeds?: Array<{
		/** Embed title (max 256 chars) */
		title?: string;
		/** Embed body text (max 4,096 chars) */
		description?: string;
		/** URL the title links to */
		url?: string;
		/** Embed accent color as decimal integer (e.g. 5814783 for blue). Convert hex to decimal. */
		color?: number;
		image?: {
			url?: string;
		};
		thumbnail?: {
			url?: string;
		};
		footer?: {
			/** Footer text (max 2,048 chars) */
			text?: string;
			icon_url?: string;
		};
		author?: {
			/** Author name (max 256 chars) */
			name?: string;
			url?: string;
			icon_url?: string;
		};
		/** Up to 25 fields per embed */
		fields?: Array<{
			/** Field name (max 256 chars) */
			name: string;
			/** Field value (max 1,024 chars) */
			value: string;
			/** Display fields side-by-side */
			inline?: boolean;
		}>;
	}>;
	/** Native Discord poll. Cannot be combined with media attachments in the same message. */
	poll?: {
		question?: {
			/** Poll question (max 300 chars) */
			text: string;
		};
		/** 1-10 answer options */
		answers?: Array<{
			poll_media?: {
				/** Answer text */
				text?: string;
			};
		}>;
		/** Poll duration in hours (1-768). Default 24. */
		duration?: number;
		/** Allow users to select multiple answers. Default false. */
		allow_multiselect?: boolean;
	};
	/** Auto-crosspost to every server following this announcement channel (type 5). No-op for regular text channels. */
	crosspost?: boolean;
	/** Thread title for forum channel posts (type 15). Required when posting to a forum channel. */
	forumThreadName?: string;
	/** Tag snowflake IDs to apply to forum posts. Max 5 tags. */
	forumAppliedTags?: Array<string>;
	/** Create a follow-up thread under the published message. */
	threadFromMessage?: {
		/** Thread name (1-100 chars) */
		name?: string;
		/** Auto-archive after inactivity (minutes) */
		autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
		/** Slow-mode duration in seconds (0-21600) */
		rateLimitPerUser?: number;
	};
	/** Send as text-to-speech message. Discord reads the message aloud in the channel. */
	tts?: boolean;
	/** Override the webhook display name for this post only (1-80 chars). Falls back to the account-level default set via PATCH /v1/connect/discord. */
	webhookUsername?: string;
	/** Override the webhook avatar URL for this post only. Falls back to the account-level default. */
	webhookAvatarUrl?: string;
};

/** Facebook post settings. - Feed posts: up to 20 images (no mixed video+image). - Stories: single media (24h, no captions). - Reels: a single vertical video (9:16). The Zernio API does not preflight Reel duration; Meta's Reels publishing guide documents 3-90 seconds. - Geo-restriction: a hard… */
export type ZernioFacebookPlatformDataInput = {
	/** Set to 'story' for Page Stories (24h ephemeral) or 'reel' for Reels (short vertical video). Defaults to feed post if omitted. */
	contentType?: 'story' | 'reel';
	/** Reel title (only for contentType=reel). Separate from the caption/content field. */
	title?: string;
	/** Optional first comment to post immediately after publishing (feed posts and reels, not stories). Skipped when facebookSettings.draft is true. */
	firstComment?: string;
	/** When true, Facebook shows its AI-disclosure label on the video. Set it in platformSpecificData on the facebook entry, e.g. `{"contentType": "reel", "isAiGenerated": true}`. - Forwarded as is_ai_generated on feed videos, Reels and video Stories. - Photo and text posts and photo Stories publish… */
	isAiGenerated?: boolean;
	/** Target Facebook Page ID for multi-page posting. If omitted, uses the default page. Use GET /v1/accounts/{id}/facebook-page to list pages. */
	pageId?: string;
	/** Numeric ID of the Facebook album to add the photo to. Use GET /v1/accounts/{accountId}/facebook-albums to list the albums of the default Page. The album must belong to the Page the post goes to. Only for feed posts with exactly one photo: a text, video, multi-photo, carousel, story or reel post… */
	albumId?: string;
	geoRestriction?: ZernioGeoRestrictionInput;
	/** Facebook Page IDs (numeric, up to 10 unique) to invite as collaborators. Reels only (contentType=reel), sent after the Reel is published, never for drafts. Each Page must accept. Meta allows 10 invites per Page per 24 hours; rejected invites are listed in failedCollaborators. Other values are… */
	collaborators?: Array<string>;
	facebookSettings?: ZernioFacebookSettingsInput;
};

/** Facebook options that must be nested under platformSpecificData.facebookSettings, or sent at the request root as facebookSettings. The remaining Facebook options sit directly on platformSpecificData, see FacebookPlatformData. */
export type ZernioFacebookSettingsInput = {
	/** When true, creates the post as a draft in Facebook Publishing Tools instead of publishing immediately. Supported for feed posts (text, link, image, video) and reels. Not supported for stories. Drafts expire after ~30 days. */
	draft?: boolean;
	/** Renders the post as a multi-link carousel (organic Page post). Mutually exclusive with contentType=story|reel. - mediaItems must be provided with the same length, and all items must be images (no videos). - Each cards[i] adds the click-through link and headline for the image at mediaItems[i]. -… */
	carouselCards?: Array<{
		/** Per-card click destination (required). */
		link: string;
		/** Per-card headline (optional, ~35-char display). */
		name?: string;
		/** Per-card subhead (optional, ~30-char display). */
		description?: string;
	}>;
	/** Optional top-level "See more" destination shown on the carousel end card. Defaults to the first card's link when omitted. Only used together with carouselCards. */
	carouselLink?: string;
	/** Facebook-defined preset ID that renders the post as large text on a colored background (Graph `text_format_preset_id`). Supply the raw numeric ID from Meta; we do not publish a catalog of presets and Facebook may change the available set. Pages only (ignored on personal profiles and groups), and… */
	textFormatPresetId?: string;
};

/** Country-level geo-restriction (allowlist). When set, the post is only visible to users in the specified countries. Supported on Facebook (feed posts, videos, reels), X (media-level restriction), and LinkedIn (organization pages only, min 300 targeted followers). Ignored on unsupported platforms.… */
export type ZernioGeoRestrictionInput = {
	/** ISO 3166-1 alpha-2 country codes (uppercase). Only users in these countries can see the post. Maximum 25 countries per post. Example: ["US", "CA", "GB", "ES"]. */
	countries: Array<string>;
};

/** Text and single image only (no videos). Supports STANDARD, EVENT, OFFER, and ALERT post types. Posts appear on Google Business Profile, Google Search, and Maps. Use locationId for multi-location posting. For event.schedule.startDate and endDate, pass Google date objects with year, month and day. */
export type ZernioGoogleBusinessPlatformDataInput = {
	/** Target Google Business Profile location ID (e.g. "locations/123456789"). If omitted, uses the default location. Use GET /v1/accounts/{id}/gmb-locations to list locations. */
	locationId?: string;
	/** BCP 47 language code (e.g. "en", "de", "es"). Auto-detected if omitted. Set explicitly for short or mixed-language posts. */
	languageCode?: string;
	/** Post type. STANDARD is a regular update. EVENT requires the event object. OFFER requires the offer object. Defaults to STANDARD if omitted. */
	topicType?: 'STANDARD' | 'EVENT' | 'OFFER';
	/** Optional call-to-action button displayed on the post */
	callToAction?: {
		/** Button action type: LEARN_MORE, BOOK, ORDER, SHOP, SIGN_UP, CALL */
		type: 'LEARN_MORE' | 'BOOK' | 'ORDER' | 'SHOP' | 'SIGN_UP' | 'CALL';
		/** Destination URL for the CTA button (required when callToAction is provided) */
		url: string;
	};
	/** Event details. Required when topicType is EVENT. Google returns 400 if omitted for EVENT posts. */
	event?: {
		/** Event name (displayed as the event heading on Google Search and Maps) */
		title: string;
		/** Event date/time range. Uses Google's date format (NOT ISO 8601). */
		schedule: {
			/** Event start date as { year, month, day } */
			startDate: {
				year: number;
				month: number;
				day: number;
			};
			/** Optional start time as { hours, minutes } in 24h format */
			startTime?: {
				hours?: number;
				minutes?: number;
			};
			/** Event end date as { year, month, day } */
			endDate: {
				year: number;
				month: number;
				day: number;
			};
			/** Optional end time as { hours, minutes } in 24h format */
			endTime?: {
				hours?: number;
				minutes?: number;
			};
		};
	};
	/** Offer details. Required when topicType is OFFER. All fields are optional per Google's API, but at least one is recommended. */
	offer?: {
		/** URL where the offer can be redeemed online */
		redeemOnlineUrl?: string;
		/** Terms and conditions for the offer */
		termsConditions?: string;
		/** Coupon code for the offer */
		couponCode?: string;
	};
};

/** Feed aspect ratio 0.5625-1.91, carousels up to 20 items, stories require media (no captions). User tag coordinates 0.0-1.0 from top-left. Images over 8 MB and videos over platform limits are auto-compressed. */
export type ZernioInstagramPlatformDataInput = {
	/** Set to 'story' to publish as a Story. Default posts become Reels or feed depending on media. */
	contentType?: 'story';
	/** For Reels only. When true (default), the Reel appears on both the Reels tab and your main profile feed. Set to false to post to the Reels tab only. */
	shareToFeed?: boolean;
	/** Up to 3 Instagram usernames to invite as collaborators (feed/Reels only). Collaborators are supported on Instagram and Facebook Page Reels only. TikTok, YouTube, Threads, LinkedIn, X and Pinterest do not expose collaborators in their public APIs. A collaborator Instagram rejects does not fail… */
	collaborators?: Array<string>;
	/** Optional first comment to add after the post is created (not applied to Stories) */
	firstComment?: string;
	/** Trial Reels configuration. Trial reels are shared to non-followers first and can later be graduated to regular reels manually or automatically based on performance. Only applies to Reels. */
	trialParams?: {
		/** MANUAL (graduate from Instagram app) or SS_PERFORMANCE (auto-graduate if performs well with non-followers) */
		graduationStrategy?: 'MANUAL' | 'SS_PERFORMANCE';
	};
	/** Tag Instagram users by username. The tag shape depends on the media: - Photos: require x/y coordinates. Photo tags without valid coordinates are skipped. - Reels and videos: username only (coordinates are ignored). - Stories: optional coordinates. - Carousels: use mediaIndex to target specific… */
	userTags?: Array<{
		/** Instagram username (@ symbol is optional and will be removed automatically) */
		username: string;
		/** X coordinate position from left edge (0.0 = left, 0.5 = center, 1.0 = right). Required for photos, ignored for Reels/videos, optional for stories. */
		x?: number;
		/** Y coordinate position from top edge (0.0 = top, 0.5 = center, 1.0 = bottom). Required for photos, ignored for Reels/videos, optional for stories. */
		y?: number;
		/** Zero-based index of the carousel item to tag. Defaults to 0. Tags on out-of-range indices are ignored. */
		mediaIndex?: number;
	}>;
	/** Custom name for original audio in Reels. Replaces the default "Original Audio" label. Can only be set once. Unrelated to audioConfiguration, which attaches a catalog track. */
	audioName?: string;
	/** Attach a licensed music track or original sound from the Instagram audio catalog to a Reel. Reels only (single video post, not a story or image). - Requires an Instagram account connected via Facebook Login. Classic Instagram Login accounts get a 400 (instagram_audio_requires_facebook_login). -… */
	audioConfiguration?: {
		/** Audio asset ID from the audio search endpoint. */
		audioId: string;
		/** Volume of the attached audio track, 0-100. Defaults to 100. */
		audioVolume?: number;
		/** Volume of the video's own sound, 0-100. Defaults to 100. Set 0 to mute the original video audio. */
		videoVolume?: number;
	};
	/** Publish the video without sound. Applies to Reels, Stories, and video carousel slides; ignored for images. Instagram has no mute parameter, so we strip the audio track from the file before handing it to Instagram. The published video is permanently silent, and the original audio cannot be… */
	muteAudio?: boolean;
	/** Millisecond offset from video start for the Reel cover frame. Ignored when instagramThumbnail or reelCover is provided. Defaults to 0. */
	thumbOffset?: number;
	/** Custom cover image URL for Instagram Reels (JPG or PNG, publicly accessible). Overrides thumbOffset when provided. Also accepted as reelCover (alias). The cover cannot be changed after publishing because Meta only allows comment_enabled to be updated on published Instagram media. */
	instagramThumbnail?: string;
	/** Alias for instagramThumbnail. If both are provided, instagramThumbnail takes priority. */
	reelCover?: string;
	/** When true, the post is labeled by Instagram as containing AI-generated media. Per Meta, this self-disclosure label is for AI-generated media, not AI-written captions. Applies to feed posts, Reels, Stories, and carousels. */
	isAiGenerated?: boolean;
	/** When true, Instagram shows the "Paid partnership" label on the post. Applies to feed posts, Reels, and carousels; not supported on Stories (400). Requires an Instagram account connected via Facebook Login; classic Instagram Login accounts get a 400… */
	isPaidPartnership?: boolean;
	/** Up to 2 brands to tag as sponsors, each an Instagram username (leading @ optional) or a numeric Instagram user ID. Sponsors must be professional (Business or Creator) accounts. - Usernames are resolved at publish time via the Business Discovery API on the publishing account. A sponsor that… */
	brandedContentSponsors?: Array<string>;
	/** When false, comments are turned off on the post right after it is published (Meta's comment_enabled on the media object). - Applies to feed posts, Reels and carousels; ignored for Stories, which have no comments. - Works with both Instagram connection methods. - Best-effort: if the toggle fails… */
	commentsEnabled?: boolean;
	/** Tags the post with a location: the ID of a Facebook Page that has location data (digits only), sent to Instagram as location_id. - Applies to feed posts, Reels, and the carousel as a whole. - Stories and individual carousel slides are unsupported (a Story with locationId is rejected with a 400).… */
	locationId?: string;
};

/** LinkedIn post options. - Media: up to 20 images, no multi-video. A single PDF is supported (max 100MB). Link previews are auto-generated when no media is attached. - Use organizationUrn for multi-org posting. - Geo-restriction only works for organization pages (not personal profiles) and… */
export type ZernioLinkedInPlatformDataInput = {
	/** Title displayed on LinkedIn document (PDF/carousel) posts. Required by LinkedIn for document posts. If omitted, falls back to the media item title, then the filename. */
	documentTitle?: string;
	/** Target LinkedIn Organization URN (e.g. "urn:li:organization:123456789"). If omitted, uses the default org. Use GET /v1/accounts/{id}/linkedin-organizations to list orgs. */
	organizationUrn?: string;
	/** Optional first comment to add after the post is created. Mention with @[https://www.linkedin.com/in/vanity] (resolved to LinkedIn's live name, same rules and errors as post content) or @[Name](urn:li:person|organization:ID); a hand-written name must match LinkedIn's exactly or it renders as… */
	firstComment?: string;
	/** Set to true to disable automatic link previews for URLs in the post content (default is false) */
	disableLinkPreview?: boolean;
	/** Organization pages only (Zernio rejects it on a personal profile). Audience targeting for the post (Ads Manager's "Targeted audience"), sent as LinkedIn's distribution.targetEntities: OR inside a facet, AND across facets. LinkedIn rejects the post when the targeted audience is under 300 members.… */
	audience?: {
		/** ISO 3166-1 alpha-2 codes with a built-in LinkedIn geo URN (same list as geoRestriction.countries, merged with it). Other countries and sub-country regions go in geoLocations. */
		countries?: Array<string>;
		/** LinkedIn geo URNs or ids (urn:li:geo:103644278 or 103644278): countries, states, regions, cities. */
		geoLocations?: Array<string>;
		/** Members' LinkedIn interface locale, e.g. { language: es, country: ES }. */
		interfaceLocales?: Array<{
			/** ISO 639-1, lowercase */
			language: string;
			/** ISO 3166-1 alpha-2, uppercase */
			country: string;
		}>;
		/** urn:li:industry:<id> or id. */
		industries?: Array<string>;
		/** urn:li:function:<id> or id. */
		jobFunctions?: Array<string>;
		/** urn:li:seniority:<id> or id. */
		seniorities?: Array<string>;
		/** Company size of the member's current employer. */
		staffCountRanges?: Array<
			| 'SIZE_1'
			| 'SIZE_2_TO_10'
			| 'SIZE_11_TO_50'
			| 'SIZE_51_TO_200'
			| 'SIZE_201_TO_500'
			| 'SIZE_501_TO_1000'
			| 'SIZE_1001_TO_5000'
			| 'SIZE_5001_TO_10000'
			| 'SIZE_10001_OR_MORE'
		>;
		/** urn:li:degree:<id> or id (LinkedIn standardized degrees). */
		degrees?: Array<string>;
		/** urn:li:fieldOfStudy:<id> or id (LinkedIn standardized fields of study). */
		fieldsOfStudy?: Array<string>;
		/** Schools, as urn:li:organization:<id> or id (LinkedIn's Organization Lookup). */
		organizations?: Array<string>;
	};
	/** LinkedIn post link to repost (use the post's "Copy link to post" action), or a urn:li:share / urn:li:ugcPost / urn:li:groupPost URN. Mutually exclusive with media. Works on personal profiles and organization pages. The published post is always a reshare authored by your account with the original… */
	reshareUrl?: string;
	geoRestriction?: ZernioGeoRestrictionInput;
	/** Create a LinkedIn poll with this post. Cannot be combined with media or reshareUrl. Polls cannot be edited after publishing on LinkedIn, and API-created polls are non-sponsored only (they cannot be promoted as ads). */
	poll?: {
		/** Poll question (max 140 characters) */
		question: string;
		/** Poll options (2-4 choices, max 30 characters each) */
		options: Array<string>;
		/** How long the poll accepts votes. Defaults to SEVEN_DAYS. */
		duration?: 'ONE_DAY' | 'THREE_DAYS' | 'SEVEN_DAYS' | 'FOURTEEN_DAYS';
	};
};

/** MIME type of the file to upload. Rejected with a 400 (INVALID_FIELD_VALUE on contentType) when it is not one of these values, so generic types such as application/octet-stream are not accepted here. */
export type ZernioMediaContentTypeInput =
	| 'image/jpeg'
	| 'image/jpg'
	| 'image/png'
	| 'image/webp'
	| 'image/gif'
	| 'video/mp4'
	| 'video/mpeg'
	| 'video/quicktime'
	| 'video/avi'
	| 'video/x-msvideo'
	| 'video/webm'
	| 'video/x-m4v'
	| 'application/pdf'
	| 'audio/mpeg'
	| 'audio/mp4'
	| 'audio/aac'
	| 'audio/ogg'
	| 'audio/wav'
	| 'audio/webm'
	| 'audio/x-m4a'
	| 'application/x-subrip'
	| 'text/vtt';

/** Media referenced in posts. URLs must be publicly reachable over HTTPS. Use POST /v1/media/presign for uploads up to 5GB. Zernio auto-compresses images and videos that exceed platform limits (videos over 200 MB may not be compressed). */
export type ZernioMediaItemInput = {
	/** Optional when the item names a connected file (`fileId`): inferred from the file's MIME type. */
	type?: 'image' | 'video' | 'gif' | 'document';
	/** A media item with a null, missing or empty url is dropped, unless it names a connected file with `fileId` + `accountId`. A Google Drive share link is accepted here and in `thumbnail`, `instagramThumbnail`, `customMedia` and cover fields such as TikTok's `video_cover_image_url`… */
	url?: string;
	/** A file of a connected Google Drive or OneDrive account (see the Files endpoints). Requires `accountId`. The file is copied into Zernio media storage when the post is created, and the item is stored as a plain `url`. A folder, an undownloadable file or an unknown id fails the request with a 4xx… */
	fileId?: string;
	/** The connected Google or Microsoft account the `fileId` belongs to (must have the `files` area). Required with `fileId`. */
	accountId?: string;
	/** Optional title for the media item. Used as the document title for LinkedIn PDF/carousel posts. If omitted, falls back to the post title, then the filename. */
	title?: string;
	/** Accessibility alternative text for an image. Set once per image; the same value is sent to each selected platform. - Applied on: Instagram (feed images only, not Reels/Stories), Facebook, Threads, X (max 1000 chars), LinkedIn, Bluesky, Pinterest (max 500 chars). - Ignored on platforms without… */
	altText?: string;
	filename?: string;
	/** Optional file size in bytes */
	size?: number;
	/** Optional MIME type (e.g. image/jpeg, video/mp4) */
	mimeType?: string;
	/** Optional custom thumbnail/cover image URL for videos. Supported for Facebook video posts, Facebook Reels, YouTube videos and Shorts, and LinkedIn video posts. Max 50 MB on YouTube (JPEG, PNG or GIF) and 10 MB elsewhere, JPG/PNG recommended. */
	thumbnail?: string;
	/** Custom cover image URL for Instagram Reels. Can also be set via platformSpecificData.instagramThumbnail or platformSpecificData.reelCover. Resolution order: this field > platformSpecificData.instagramThumbnail > platformSpecificData.reelCover > platformSpecificData.thumbnailUrl (legacy). */
	instagramThumbnail?: string;
	/** Subtitle (closed caption) files for a video item, in SRT or WebVTT. Each language may appear once per video. Zernio downloads each file when the post is created or updated and converts it to the format each platform requires. Sent to YouTube, Facebook videos, LinkedIn, X and Bluesky; ignored… */
	subtitles?: Array<ZernioMediaSubtitleInput>;
	/** Internal flag indicating the image was resized for TikTok */
	tiktokProcessed?: boolean;
};

export type ZernioMediaSubtitleInput = {
	/** Public http(s) URL of an SRT or WebVTT file: your own host, or an upload from POST /v1/media/presign (contentType application/x-subrip or text/vtt). It must serve the file directly, since redirects are refused. */
	url: string;
	/** BCP-47 language code with a two-letter language, e.g. en, es or pt-BR. Viewers see the track labelled with the language name, e.g. English. */
	language: string;
};

export type ZernioPinterestPlatformDataInput = {
	/** Pin title. Defaults to first line of content or "Pin". Must be ≤ 100 characters. */
	title?: string;
	/** Target Pinterest board ID. If omitted, the first available board is used. */
	boardId?: string;
	/** Target section inside the board. Optional; the pin lands on the board itself when omitted. Pinterest rejects the pin if the section does not belong to boardId, so send both together. */
	boardSectionId?: string;
	/** Destination link (pin URL) */
	link?: string;
	/** Optional cover image for video pins */
	coverImageUrl?: string;
	/** Optional key frame time in seconds for derived video cover */
	coverImageKeyFrameTime?: number;
	/** When true, the Pin is created with Pinterest's AI_MODIFIED disclosure (ai_disclosures), which shows an "AI modified" label. Applies to image and video Pins. Pinterest offers no "not AI" value, so false omits the disclosure. Pinterest may still label a Pin on its own detection. */
	isAiGenerated?: boolean;
};

export type ZernioQueueSlotInput = {
	/** Day of week (0=Sunday, 6=Saturday) */
	dayOfWeek?: number;
	/** Time in HH:mm format (24-hour) */
	time?: string;
};

/** Automatic post recycling (reposting at regular intervals). After the post is published, the system creates new scheduled copies at the specified interval until expiration conditions are met. - Weekly or monthly intervals. - Maximum 10 active recycling posts per account. - YouTube and TikTok are… */
export type ZernioRecyclingConfigInput = {
	/** Set to false to disable recycling on this post */
	enabled?: boolean;
	/** Number of interval units between each repost. Required when enabling recycling. */
	gap?: number;
	/** Interval unit for the gap. Defaults to 'month'. */
	gapFreq?: 'week' | 'month';
	/** When to start the recycling cycle. Defaults to the post's scheduledFor date. */
	startDate?: string;
	/** Stop recycling after this many copies have been created. Send null on update to clear this limit. */
	expireCount?: number | null;
	/** Stop recycling after this date, regardless of count. Send null on update to clear this limit. */
	expireDate?: string | null;
	/** Content variations for recycled copies. Each recycle uses the next variation, in round-robin order. Recommended for X and Pinterest to avoid duplicate content flags. - If omitted, the original post content is used for all recycled copies. - Send an empty array [] to clear existing variations. -… */
	contentVariations?: Array<string>;
};

/** Posts are either link (with URL/media), native video (via nativeVideo), or self (text-only). Use forceSelf to override. Subreddit defaults to the account's configured one. Some subreddits require a flair. */
export type ZernioRedditPlatformDataInput = {
	/** Target subreddit name (without "r/" prefix). Overrides the default. Use GET /v1/accounts/{id}/reddit-subreddits to list options. */
	subreddit?: string;
	/** Post title. Defaults to the first line of content, truncated to 300 characters. */
	title?: string;
	/** URL for link posts. If provided (and forceSelf is not true), creates a link post instead of a text post. */
	url?: string;
	/** When true, creates a text-only self post and skips native media uploads, even when media is provided. For native video with body text, omit forceSelf and supply content plus a video mediaItem. */
	forceSelf?: boolean;
	/** Flair ID for the post. Required by some subreddits. Use GET /v1/accounts/{id}/reddit-flairs?subreddit=name to list flairs. */
	flairId?: string;
	/** Custom flair text, for subreddits that allow free-text flair. Ignored when flairId is provided (flairId wins). */
	flairText?: string;
	/** Mark the post as NSFW (Not Safe For Work / over 18). */
	nsfw?: boolean;
	/** Mark the post as a spoiler. The subreddit must have spoiler tagging enabled for this to take effect. */
	spoiler?: boolean;
	/** Whether to receive inbox replies for comments on this post. Set to false to opt out. */
	sendreplies?: boolean;
	/** Controls Reddit's native video upload flow. When true (default for video mediaItems), the video is uploaded to Reddit's CDN and submitted with kind=video, so it renders as an embedded Reddit video player. Reddit transcodes server-side (1080p/30fps cap). Set to false to explicitly publish an… */
	nativeVideo?: boolean;
	/** When true (and nativeVideo is active), submits the video as a silent videogif (kind=videogif). Use for short looping clips without audio. */
	videogif?: boolean;
	/** Optional poster/thumbnail image URL for native video posts. If omitted, the first frame of the video is extracted and used automatically. */
	videoPosterUrl?: string;
};

/** Slack message settings. Posts mrkdwn text (up to 40,000 chars; Slack truncates beyond that) to the channel fixed by the connected account. Up to 10 media files per post are uploaded via Slack's file API (the text becomes the caption). The channel is chosen at connect time (one connected account… */
export type ZernioSlackPlatformDataInput = {
	/** Parent message ts to post this message as a thread reply (e.g. "1503435956.000247"). */
	threadTs?: string;
	/** Expand links in the message into preview cards. Default true. */
	unfurlLinks?: boolean;
	/** Expand media links into inline previews. Default true. */
	unfurlMedia?: boolean;
	/** Override the bot display name for this message only (requires no setup; shown with an APP badge). Does not change the app identity in the sidebar. */
	username?: string;
	/** Override the bot avatar image URL for this message only. */
	iconUrl?: string;
};

/** Requires a Public Profile. Single media item only. Content types: story (ephemeral 24h), saved_story (permanent, title max 45 chars), spotlight (video, max 160 chars). */
export type ZernioSnapchatPlatformDataInput = {
	/** Content type: story (ephemeral 24h, default), saved_story (permanent on Public Profile), spotlight (video feed) */
	contentType?: 'story' | 'saved_story' | 'spotlight';
};

/** Text, images (up to 10), videos (up to 10), and mixed media albums. Captions up to 1024 chars for media, 4096 for text-only. */
export type ZernioTelegramPlatformDataInput = {
	/** Text formatting mode for the message (default is HTML) */
	parseMode?: 'HTML' | 'Markdown' | 'MarkdownV2';
	/** Disable link preview generation for URLs in the message */
	disableWebPagePreview?: boolean;
	/** Send the message silently (users will receive notification without sound) */
	disableNotification?: boolean;
	/** Protect message content from forwarding and saving */
	protectContent?: boolean;
	/** Forum topic (message thread) id to post into, in a supergroup with topics. */
	messageThreadId?: number;
};

/** Up to 20 images per carousel, or up to 10 items when it includes a video. Videos must be H.264/AAC MP4, max 5 min. Images JPEG/PNG, max 8 MB. Use threadItems for reply chains. */
export type ZernioThreadsPlatformDataInput = {
	/** Topic tag for post categorization and discoverability on Threads. Must be 1-50 characters, cannot contain periods (.) or ampersands (&). Overrides auto-extraction from content hashtags when provided. */
	topic_tag?: string;
	/** Optional first comment, posted right after publishing as a reply to the published post. With threadItems, it replies to the root post. Up to 500 characters (the Threads post limit). The reply is itself a Threads post, so it uses one of the 250 posts a profile may publish per 24 hours. */
	firstComment?: string;
	/** When true, Threads shows its AI info label on the post. Forwarded as is_made_with_ai on text, image, video and carousel posts, and on every post in threadItems. false adds no disclosure and does not stop Threads labeling AI content on its own. */
	isAiGenerated?: boolean;
	/** Complete sequence of posts in a Threads thread. The first item becomes the root post, subsequent items are chained as replies. When threadItems is provided, the top-level content field is used only for display and search purposes, it is NOT published. You must include your first post as… */
	threadItems?: Array<{
		content?: string;
		mediaItems?: Array<ZernioMediaItemInput>;
	}>;
};

/** Photo carousels up to 35 images. Video titles up to 2200 chars, photo titles truncated to 90 chars. privacyLevel must match creator_info options. Both camelCase and snake_case accepted. Creator Inbox (draft mode): Set draft: true to send content to the TikTok Creator Inbox instead of publishing… */
export type ZernioTikTokPlatformDataInput = {
	/** When true, sends the media to the creator's TikTok inbox (drafts) instead of publishing. The creator finishes the post in the TikTok app. Video drafts carry the video only: TikTok's video draft APIs do not apply the caption, cover, privacy or interaction settings, so the creator adds them in the… */
	draft?: boolean;
	/** One of the values returned by the TikTok creator info API for the account. Accounts connected through the TikTok for Business app publish videos as public only: a non-public value on a video post is rejected at creation unless draft is true (photo posts keep every level). */
	privacyLevel?: string;
	/** Allow comments on the post */
	allowComment?: boolean;
	/** Allow duets (required for video posts) */
	allowDuet?: boolean;
	/** Allow stitches (required for video posts) */
	allowStitch?: boolean;
	/** Type of commercial content disclosure. Sufficient on its own: "brand_organic" ("Your Brand") implies isBrandOrganicPost and "brand_content" ("Branded Content", paid partnership) implies brandPartnerPromote, so you don't need to send the boolean flags separately. Branded content cannot be posted… */
	commercialContentType?: 'none' | 'brand_organic' | 'brand_content';
	/** Whether the post promotes a brand partner (branded content / paid partnership). Only needed to disclose BOTH types at once (set it alongside commercialContentType "brand_organic"), or to override the value implied by commercialContentType. */
	brandPartnerPromote?: boolean;
	/** Whether the post promotes the creator's own brand (brand organic). Only needed to disclose BOTH types at once (set it alongside commercialContentType "brand_content"), or to override the value implied by commercialContentType. */
	isBrandOrganicPost?: boolean;
	/** User has confirmed they previewed the content */
	contentPreviewConfirmed?: boolean;
	/** User has given express consent for posting */
	expressConsentGiven?: boolean;
	/** Optional override. Defaults based on provided media items. */
	mediaType?: 'video' | 'photo';
	/** Optional for video posts. Timestamp in milliseconds to select which frame to use as thumbnail (defaults to 1000ms/1 second). Ignored when the videoCoverImageUrl image becomes the cover, and used when Zernio skips that image (see videoCoverImageUrl). */
	videoCoverTimestampMs?: number;
	/** Optional for video posts. URL of a custom thumbnail image (JPG, PNG, or WebP, max 20MB). Any downloadable URL works: we rehost it ourselves. Overrides videoCoverTimestampMs when provided. The image is stitched as a single frame at the start of the video to serve as the cover. When the image… */
	videoCoverImageUrl?: string;
	/** Optional for photo carousels. Index of image to use as cover, 0-based (defaults to 0/first image). */
	photoCoverIndex?: number;
	/** When true, TikTok may add recommended music (photos only). With the brand-organic or branded-content toggle on, TikTok allows Commercial Music Library tracks only, so this attaches nothing there; use musicSoundInfo instead. */
	autoAddMusic?: boolean;
	/** Commercial Music Library track to attach. Accounts connected through the TikTok for Business app only: a developer-app account rejects the post at publish time with a message that says so. Pick musicSoundId from GET /v1/accounts/{accountId}/tiktok/commercial-music. Ignored on drafts, where… */
	musicSoundInfo?: {
		/** The clip.id of a track from GET /v1/accounts/{accountId}/tiktok/commercial-music (its id publishes too, but viewers may see the sound as unavailable in their country; observed from Germany). TikTok fails the publish with a generic 51065 when given the commercial music id instead. */
		musicSoundId: string;
		/** Track volume. TikTok defaults an omitted volume to 0, which publishes the track silently, so we default to the app's 50. Video posts only. */
		musicSoundVolume?: number;
		/** Start point of the track in milliseconds (default 0). Video posts only. */
		musicSoundStart?: number;
		/** End point of the track in milliseconds (default: the video length). Must be greater than musicSoundStart. Video posts only. */
		musicSoundEnd?: number;
	};
	/** Volume of the video's own sound when a commercial track is attached (0 to 100). Requires musicSoundInfo. Video posts only. Omitted, TikTok keeps its API default of 0 and the video's own audio is muted under the track (the TikTok app uses 50). */
	videoOriginalSoundVolume?: number;
	/** Set true to disclose AI-generated content. Accounts connected through the TikTok for Business app carry the disclosure on video posts only. The business photo endpoint has no AI disclosure field, so true on a direct photo post is rejected at creation rather than published undisclosed. To publish… */
	videoMadeWithAi?: boolean;
	/** Location tag to attach, as the id of a result from GET /v1/accounts/{accountId}/tiktok/locations. Requires locationName. Ignored on drafts, where TikTok ignores every post_info field. Accounts connected through the TikTok for Business app and video posts only: - A developer-app account rejects… */
	locationId?: string;
	/** Display name of the location tag, as returned next to its id. Required with locationId; a locationId without it is rejected at creation. */
	locationName?: string;
	/** Set true to publish the video as an "Only show in ads" post: it is kept off the profile and exists to be used as a Spark Ad. Accounts connected through the TikTok for Business app and video posts only, with the same rejections as locationId. Ignored on drafts. */
	isAdsOnly?: boolean;
	/** Optional long-form caption for photo posts (max 4000 chars). Recommended when content exceeds 90 chars, as photo titles are auto-truncated. Falls back to the post content when omitted. */
	description?: string;
};

/** X-specific post options. The article field creates a long-form X Article and is mutually exclusive with tweet media and tweet-only options. Geo-restriction applies at the media level: media is hidden outside the specified countries while tweet text remains visible. */
export type ZernioTwitterPlatformDataInput = {
	article?: ZernioXArticleInput;
	/** ID of an existing tweet to reply to. The published tweet appears as a reply in that tweet's thread. For threads, only the first tweet replies to the target; subsequent tweets chain normally. X only permits replying to your own posts or posts you are mentioned in; replying to an arbitrary other… */
	replyToTweetId?: string;
	/** ID (or full status URL) of an existing tweet to quote-repost. The published tweet becomes a quote tweet of the target. For threads, applies to the first tweet only. - Mutually exclusive with media and poll. - X only permits quoting your own posts, or posts you are mentioned in or part of the… */
	quoteTweetId?: string;
	/** Controls who can reply to the tweet. "following" allows only people you follow, "mentionedUsers" allows only mentioned users, "subscribers" allows only subscribers, "verified" allows only verified users. Omit for default (everyone can reply). For threads, applies to the first tweet only. Cannot… */
	replySettings?: 'following' | 'mentionedUsers' | 'subscribers' | 'verified';
	/** Complete sequence of tweets in a thread. The first item becomes the root tweet, subsequent items are chained as replies. When threadItems is provided, the top-level content field is used only for display and search purposes, it is NOT published. You must include your first tweet as threadItems[0]. */
	threadItems?: Array<{
		content?: string;
		mediaItems?: Array<ZernioMediaItemInput>;
	}>;
	/** Create a poll with this tweet. Mutually exclusive with media attachments and threads. */
	poll?: {
		/** Poll options (2-4 choices, max 25 characters each) */
		options: Array<string>;
		/** Poll duration in minutes (5 min to 7 days) */
		duration_minutes: number;
	};
	/** Uploads the video with X's amplify_video media category instead of the standard tweet_video. Applied only when the connected X account has a paid X subscription; on other accounts the flag is accepted and ignored. It is not required to post long videos. The standard tweet_video path already… */
	longVideo?: boolean;
	geoRestriction?: ZernioGeoRestrictionInput;
	/** When true, the post is labeled by X as a paid partnership / paid promotion. For threads, applies to the root tweet only. Field availability may depend on your X API access tier. */
	paidPartnership?: boolean;
	/** When true, the post is labeled by X as containing AI-generated media. Per X, this label is for AI-generated media, not AI-written text. For threads, applies to the root tweet only. */
	madeWithAi?: boolean;
	/** Marks attached media with a sensitive-content warning. Applied to every media item in the post (requires media; ignored for text-only tweets). At least one flag must be true for the warning to be sent. */
	sensitiveMedia?: {
		/** Content contains adult material. */
		adultContent?: boolean;
		/** Content depicts graphic violence. */
		graphicViolence?: boolean;
		/** Content has other sensitive characteristics. */
		other?: boolean;
	};
	/** X usernames (with or without @) to tag on the photos of the post, up to 10. Photos only, not video or GIF. Applied to the media of every tweet in a thread. An unknown username fails the post. */
	mediaTaggedUsers?: Array<string>;
};

/** Long-form X Article payload. Requires an eligible X Premium+ account. Mutually exclusive with top-level/custom tweet media and with threadItems, poll, quoteTweetId, replyToTweetId, inReplyToTweetId, replySettings, sensitiveMedia, paidPartnership, and madeWithAi. Publishing normally performs two… */
export type ZernioXArticleInput = {
	title: string;
	content_state: ZernioXArticleContentStateInput;
	/** Publish creates an X Article draft and then publishes it. Draft stops after draft creation and returns the X draft ID without a public URL. */
	mode?: 'publish' | 'draft';
	cover?: {
		/** Public JPG, JPEG, PNG, or WebP URL. GIF, MP4, AVIF, extensionless URLs, and caller-supplied native media IDs are rejected. */
		url: string;
		altText?: string;
	};
};

export type ZernioXArticleBlockInput = {
	type:
		| 'unstyled'
		| 'header-one'
		| 'header-two'
		| 'header-three'
		| 'unordered-list-item'
		| 'ordered-list-item'
		| 'blockquote'
		| 'atomic';
	text: string;
	key?: string;
	data?: {
		cashtags?: Array<ZernioXArticleTextRangeInput>;
		hashtags?: Array<ZernioXArticleTextRangeInput>;
		mentions?: Array<ZernioXArticleTextRangeInput>;
		urls?: Array<ZernioXArticleTextRangeInput>;
	};
	inline_style_ranges?: Array<ZernioXArticleInlineStyleRangeInput>;
	entity_ranges?: Array<ZernioXArticleEntityRangeInput>;
};

/** X's snake_case content-state shape. Standard DraftJS camelCase fields such as entityMap, inlineStyleRanges, and entityRanges are rejected. */
export type ZernioXArticleContentStateInput = {
	blocks: Array<ZernioXArticleBlockInput>;
	entities: Array<ZernioXArticleEntityInput>;
};

/** Entity keys must be unique decimal strings matching their zero-based array index (`"0"`, `"1"`, ...). */
export type ZernioXArticleEntityInput =
	| {
			key: string;
			value: {
				type: 'post';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: {
					post_id: string;
				};
			};
	  }
	| {
			key: string;
			value: {
				type: 'link';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: {
					url: string;
				};
			};
	  }
	| {
			key: string;
			value: {
				type: 'image';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: {
					/** Public image, GIF, or MP4 URL. Zernio uploads it to X and replaces it with native media metadata. Caller-supplied media IDs are rejected. */
					url: string;
					caption?: string;
					/** Supported for image and GIF URLs; rejected for MP4 media. */
					altText?: string;
				};
			};
	  }
	| {
			key: string;
			value: {
				type: 'emoji';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: {
					entity_key: string;
				};
			};
	  }
	| {
			key: string;
			value: {
				type: 'markdown';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: {
					markdown: string;
				};
			};
	  }
	| {
			key: string;
			value: {
				type: 'divider' | 'latex';
				mutability: 'immutable' | 'mutable' | 'segmented';
				data: Record<string, ZernioJsonValue>;
			};
	  };

/** The referenced entity must exist, and offset plus length must not exceed the containing block's text length. */
export type ZernioXArticleEntityRangeInput = {
	/** Zero-based index into content_state.entities. */
	key: number;
	offset: number;
	length: number;
};

/** The offset plus length must not exceed the containing block's text length. */
export type ZernioXArticleInlineStyleRangeInput = {
	offset: number;
	length: number;
	style: 'bold' | 'italic' | 'strikethrough';
};

export type ZernioXArticleTextRangeInput = {
	/** Inclusive start index in the block text. */
	from_index: number;
	/** Exclusive end index in the block text. Must be greater than or equal to from_index and no greater than the block text length. */
	to_index: number;
	/** Text represented by this metadata range. */
	text: string;
};

/** YouTube video settings. - YouTube publishes a vertical or square video of 3 minutes or less as a Short; there is no flag. - Custom thumbnails work on regular videos and Shorts (verified on a Short on 2026-11-01). - Scheduled videos are uploaded immediately with the specified visibility. - There… */
export type ZernioYouTubePlatformDataInput = {
	/** Video title. Defaults to first line of content or "Untitled Video". Must be ≤ 100 characters. */
	title?: string;
	/** Video visibility: public (default, anyone can watch), unlisted (link only), private (invite only) */
	visibility?: 'public' | 'private' | 'unlisted';
	/** COPPA compliance flag. Set true for child-directed content (restricts comments, notifications, ad targeting). Defaults to false. YouTube may block views if not explicitly set. */
	madeForKids?: boolean;
	/** Optional first comment to post immediately after video upload. Up to 10,000 characters (YouTube's comment limit). */
	firstComment?: string;
	/** AI-generated content disclosure. Set true if the video contains synthetic content that could be mistaken for real. YouTube may add a label. */
	containsSyntheticMedia?: boolean;
	/** Set false to skip notifying subscribers about this upload (YouTube's notifySubscribers). Defaults to true. */
	notifySubscribers?: boolean;
	/** YouTube video category ID. Defaults to 22 (People & Blogs). Common: 1 (Film), 2 (Autos), 10 (Music), 15 (Pets), 17 (Sports), 20 (Gaming), 23 (Comedy), 24 (Entertainment), 25 (News), 26 (Howto), 27 (Education), 28 (Science & Tech). */
	categoryId?: string;
	/** Optional YouTube playlist ID to add the video to after upload (e.g. 'PLxxxxxxxxxxxxx'). Use GET /v1/accounts/{id}/youtube-playlists to list available playlists. Works for both immediate and scheduled uploads. Quota cost: 50 YouTube API units per call. */
	playlistId?: string;
	/** Language of the title and description (BCP-47, e.g. ko). */
	defaultLanguage?: string;
	/** Spoken language of the video (BCP-47, e.g. ko). When a video has no audio language, YouTube may set en-US once its metadata is updated. */
	defaultAudioLanguage?: string;
};

export type ZernioAccountCursorPagination = {
	limit?: number | null;
	/** Opaque cursor for the next page; pass it back as `cursor`. Null on the last page. */
	nextCursor?: string | null;
};

export type ZernioAccountsListResponse = {
	accounts?: Array<ZernioListedAccount> | null;
	/** Whether user has analytics access */
	hasAnalyticsAccess?: boolean | null;
	/** Present on a paginated request: `{ page, limit, total, pages }` with page and limit, `{ limit, nextCursor }` with cursor paging (limit alone or cursor). Also `{ limit, nextCursor }` on an unpaged API request cut at 500 accounts. */
	pagination?: (ZernioPagination | ZernioAccountCursorPagination) | null;
	/** Only when an unpaged API request was cut at 500 accounts: how to list the rest with cursor paging. */
	warning?: string | null;
	/** Only with profileIds and perProfile. Accounts matching the filters per profile ID; a profile with none is absent. */
	profileTotals?: Record<string, number> | null;
	/** Only with includeStatusCounts=true. Counts over every filter of the request except status. */
	statusCounts?: {
		/** Accounts matching the filters in any status. */
		all?: number | null;
		/** Of those, the accounts that need reconnection. */
		disconnected?: number | null;
	} | null;
};

/** X only: why no analytics sync runs for the account, so its numbers stay as of the last read (one read is made when the account connects). */
export type ZernioAnalyticsOff = {
	/** - X_ANALYTICS_NOT_ENABLED: `xCapabilities.analytics` is off on the account. It is opt-in on usage-based billing. Turn it on with `PUT /v1/accounts/{accountId}`, or in the account's X settings in the dashboard. - X_ANALYTICS_PAUSED: it was on, and the monthly X spend cap turned it off. -… */
	code?: string | null;
	/** The reason in words. X_ANALYTICS_NOT_ENABLED also says how to turn it on. */
	message?: string | null;
};

/** Google and Microsoft: what the token endpoint answered when it refused to renew the account, recorded when the refusal disconnected it. Null in account health when the account is connected or the cause is something else. */
export type ZernioAuthProviderError = {
	/** The most specific code: the first AADSTS code for Microsoft (for example AADSTS53003, blocked by Conditional Access), otherwise the OAuth error. */
	code?: string | null;
	/** The OAuth error, such as invalid_grant or interaction_required. */
	error?: string | null;
	/** The provider's error description, whitespace collapsed and cut to 500 characters. Microsoft's includes its trace and correlation IDs. */
	message?: string | null;
	/** Microsoft only: every AADSTS code in the answer, as numbers. */
	errorCodes?: Array<number> | null;
};

/** Result of a CSV bulk upload. The same shape is returned for `200` (all rows succeeded or all failed) and `207` (mixed). Per-row outcomes live in `results`; the row's success is `ok`, and failures carry machine-readable codes in `errors`. */
export type ZernioBulkUploadResult = {
	/** Number of data rows processed from the CSV */
	total?: number | null;
	/** Count of rows that succeeded (results[].ok === true) */
	valid?: number | null;
	/** Count of rows that failed (total - valid) */
	invalid?: number | null;
	/** One entry per CSV data row, in row order. */
	results?: Array<{
		/** 1-based index of the CSV data row (header excluded) */
		rowIndex?: number | null;
		/** Whether the row was created successfully */
		ok?: boolean | null;
		/** ID of the created post. Present only when `ok` is true and not a dry run. */
		createdPostId?: string | null;
		/** Machine-readable failure codes for this row. Present only when `ok` is false. Examples: `unknown_profile:<id>`, `no_account_for_platform:<platform>`, `schedule_time_missing`, `rate_limited:<platform>:@<username>:<remaining>`. */
		errors?: Array<string> | null;
	}> | null;
	/** Top-level advisory warnings, e.g. `rows_exceed_advisory_limit:500`, `unknown_columns:<a,b,c>` (comma-separated unrecognized CSV column names), or `not_added_to_caption:<columns>` (the `hashtags` and/or `mentions` column is filled: stored on the post, not added to the caption). Empty when none. */
	warnings?: Array<string> | null;
	/** Present only when one or more rows targeted an account currently in cooldown. Lets callers map `rate_limited:*` row errors back to structured metadata without parsing the error strings. */
	rateLimitedAccounts?: Array<{
		accountId?: string | null;
		platform?: string | null;
		username?: string | null;
		rateLimitedUntil?: string | null;
	}> | null;
};

/** The outcome of the latest chat history request Zernio sent Meta for a WhatsApp coexistence number, read from the account (not a live probe). */
export type ZernioCoexistenceHistorySync = {
	/** - `requested`: Meta accepted the request and has not sent history yet, which can take a while. - `imported`: Meta sent chat history to this account, including history a reconnect kept. - `declined`: the business chose not to share its chat history in Meta's window. - `already_synced`: Meta… */
	status?: string | null;
	/** The id of the last history request Meta accepted, kept across reconnects. Quote it in a Meta support case. */
	requestId?: string | null;
	/** When Meta refused the latest request. Null when it was accepted. */
	refusedAt?: string | null;
};

/** On Google, Microsoft and IMAP accounts with email access: what this mailbox provider can do, so you can branch before calling. */
export type ZernioEmailCapabilities = {
	sync?: {
		mode?: string | null;
		typicalDelaySeconds?: number | null;
	} | null;
	/** Outlook only: how mail sent from the user's own mail client reaches you (`message.sent`). `poll` while Microsoft will not give Zernio a Sent Items subscription for this mailbox; it switches back to `push` by itself. */
	sentItems?: {
		mode?: string | null;
		typicalDelaySeconds?: number | null;
	} | null;
	drafts?: {
		supported?: boolean | null;
		/** Edits the user makes in their mail client show up in the draft you read back. */
		clientEditsVisible?: boolean | null;
		/** Drafts carry a `version` for `If-Match`. */
		versioned?: boolean | null;
	} | null;
	forward?: {
		/** The provider forwards itself (Outlook's createForward); otherwise Zernio builds the forward. */
		native?: boolean | null;
		asAttachment?: boolean | null;
	} | null;
	sendAs?: {
		/** `provider`: `GET /v1/email/send-as` lists every address the provider accepts. `partial`: shared mailboxes are not listed; declare them with `POST /v1/email/send-as`. */
		list?: string | null;
		sharedMailboxes?: boolean | null;
	} | null;
	signatures?: {
		/** `read`: `appendSignature` falls back to the provider signature when no Zernio default exists. */
		provider?: string | null;
		/** Zernio-stored signatures (`/v1/email/signatures`) work on this mailbox. */
		zernio?: boolean | null;
	} | null;
	labels?: {
		model?: string | null;
	} | null;
	bounces?: {
		detection?: boolean | null;
	} | null;
	scheduledSend?: {
		holdAsDraft?: boolean | null;
	} | null;
	tracking?: boolean | null;
};

/** A post synced from a platform (published directly on the platform, not through Zernio). Returned by GET /v1/posts?source=external and POST /v1/posts/sync-external. Analytics are exposed separately via GET /v1/analytics?source=external. */
export type ZernioExternalPostSummary = {
	/** Platform the post belongs to (e.g. instagram, youtube, tiktok) */
	platform?: string | null;
	/** The platform's own post/media/video id */
	platformPostId?: string | null;
	/** Canonical URL (permalink) of the post on the platform */
	platformPostUrl?: string | null;
	/** Post caption / text */
	content?: string | null;
	/** When the post was published on the platform. For a YouTube Premiere or live stream it follows the actual start time once it airs. */
	publishedAt?: string | null;
	/** Media type (e.g. image, video, carousel) */
	mediaType?: string | null;
	/** Thumbnail URL */
	thumbnailUrl?: string | null;
	/** Per-item media (for carousels / multi-media posts) */
	mediaItems?: Array<Record<string, ZernioJsonValue>> | null;
	/** Instagram only: the platform media product type (e.g. FEED, REELS, STORY, AD). Absent when the platform did not report it. */
	mediaProductType?: string | null;
	/** Instagram only: whether Instagram labeled the media as AI-generated. Absent when the platform did not report it. */
	isAiGenerated?: boolean | null;
	/** Instagram reels only: whether the reel is also shared to the main feed. Absent when the platform did not report it. */
	isSharedToFeed?: boolean | null;
	/** Instagram only: audio type of the media (MUSIC or ORIGINAL_SOUND). Absent when the platform did not report it. */
	mediaAudioType?: string | null;
	/** YouTube only. Start time of an upcoming Premiere or scheduled live stream. Absent once it airs. While it is present, publishedAt is the upload time; after it airs, publishedAt is the time it actually started. */
	upcomingStartAt?: string | null;
	/** Pinterest: true when the account created the Pin, false when it saved it from another user; keep true to import only its own Pins. Facebook: false for a collab post by another Page. Null when unknown and for other platforms. */
	isOwner?: boolean | null;
	/** Not a source of metrics: read a post's metrics from GET /v1/analytics. - A post read from Zernio's records (the recent posts list, or a matched post that was already stored): usually `null` or only `lastUpdated`. - Archived Instagram stories and posts first synced before metrics moved to GET… */
	analytics?: {
		likes?: number | null;
		comments?: number | null;
		shares?: number | null;
		saves?: number | null;
		sends?: number | null;
		clicks?: number | null;
		views?: number | null;
		reach?: number | null;
		impressions?: number | null;
		/** Percentage, rounded to 2 decimals. Same definition as PostAnalytics.engagementRate: (likes + comments + shares + saves) / (impressions or reach or views) * 100, where the denominator is the first of the three that is non-zero. Clicks and follows are never counted. */
		engagementRate?: number | null;
		/** When these metrics were last refreshed */
		lastUpdated?: string | null;
	} | null;
};

/** When inbound messages and comments were first and last seen for the account. Only events matched to this account count. WhatsApp delivery statuses for outbound messages do not count, so the stamps of a number that only sends stay null. The stamps reset on every connect. */
export type ZernioInboundActivity = {
	/** First inbound message since the latest connect, or since tracking began for an account connected before it. Null when none yet. */
	firstMessageAt?: string | null;
	/** Latest inbound message, precise to about one hour. Null when none yet. */
	lastMessageAt?: string | null;
	/** First inbound comment since the latest connect, or since tracking began for an account connected before it. Null when none yet. */
	firstCommentAt?: string | null;
	/** Latest inbound comment, precise to about one hour. Null when none yet. */
	lastCommentAt?: string | null;
};

export type ZernioListedAccount = ZernioSocialAccount & {
	/** Present only on WhatsApp, Instagram and Facebook accounts. All four stamps are null when no inbound event has been seen since the latest connect. Null for an account connected before tracking shipped until its first inbound event or its next connect. */
	inboundActivity?: ZernioInboundActivity | null;
};

/** Media referenced in posts. URLs must be publicly reachable over HTTPS. Use POST /v1/media/presign for uploads up to 5GB. Zernio auto-compresses images and videos that exceed platform limits (videos over 200 MB may not be compressed). */
export type ZernioMediaItem = {
	/** Optional when the item names a connected file (`fileId`): inferred from the file's MIME type. */
	type?: string | null;
	/** A media item with a null, missing or empty url is dropped, unless it names a connected file with `fileId` + `accountId`. A Google Drive share link is accepted here and in `thumbnail`, `instagramThumbnail`, `customMedia` and cover fields such as TikTok's `video_cover_image_url`… */
	url?: string | null;
	/** A file of a connected Google Drive or OneDrive account (see the Files endpoints). Requires `accountId`. The file is copied into Zernio media storage when the post is created, and the item is stored as a plain `url`. A folder, an undownloadable file or an unknown id fails the request with a 4xx… */
	fileId?: string | null;
	/** The connected Google or Microsoft account the `fileId` belongs to (must have the `files` area). Required with `fileId`. */
	accountId?: string | null;
	/** Optional title for the media item. Used as the document title for LinkedIn PDF/carousel posts. If omitted, falls back to the post title, then the filename. */
	title?: string | null;
	/** Accessibility alternative text for an image. Set once per image; the same value is sent to each selected platform. - Applied on: Instagram (feed images only, not Reels/Stories), Facebook, Threads, X (max 1000 chars), LinkedIn, Bluesky, Pinterest (max 500 chars). - Ignored on platforms without… */
	altText?: string | null;
	filename?: string | null;
	/** Optional file size in bytes */
	size?: number | null;
	/** Optional MIME type (e.g. image/jpeg, video/mp4) */
	mimeType?: string | null;
	/** Optional custom thumbnail/cover image URL for videos. Supported for Facebook video posts, Facebook Reels, YouTube videos and Shorts, and LinkedIn video posts. Max 50 MB on YouTube (JPEG, PNG or GIF) and 10 MB elsewhere, JPG/PNG recommended. */
	thumbnail?: string | null;
	/** Custom cover image URL for Instagram Reels. Can also be set via platformSpecificData.instagramThumbnail or platformSpecificData.reelCover. Resolution order: this field > platformSpecificData.instagramThumbnail > platformSpecificData.reelCover > platformSpecificData.thumbnailUrl (legacy). */
	instagramThumbnail?: string | null;
	/** Subtitle (closed caption) files for a video item, in SRT or WebVTT. Each language may appear once per video. Zernio downloads each file when the post is created or updated and converts it to the format each platform requires. Sent to YouTube, Facebook videos, LinkedIn, X and Bluesky; ignored… */
	subtitles?: Array<ZernioMediaSubtitle> | null;
	/** Internal flag indicating the image was resized for TikTok */
	tiktokProcessed?: boolean | null;
};

export type ZernioMediaSubtitle = {
	/** Public http(s) URL of an SRT or WebVTT file: your own host, or an upload from POST /v1/media/presign (contentType application/x-subrip or text/vtt). It must serve the file directly, since redirects are refused. */
	url?: string | null;
	/** BCP-47 language code with a two-letter language, e.g. en, es or pt-BR. Viewers see the track labelled with the language name, e.g. English. */
	language?: string | null;
};

export type ZernioPagination = {
	page?: number | null;
	limit?: number | null;
	total?: number | null;
	pages?: number | null;
};

export type ZernioPinPostResponse = {
	success?: boolean | null;
	/** Whether the post is now pinned to the top of the Page. */
	pinned?: boolean | null;
	/** The Facebook post ID that was changed. */
	platformPostId?: string | null;
	message?: string | null;
};

export type ZernioPlatformTarget = {
	/** Supported values: twitter, threads, instagram, youtube, facebook, linkedin, pinterest, reddit, tiktok, bluesky, googlebusiness, telegram */
	platform?: string | null;
	accountId?: (string | ZernioSocialAccount) | null;
	/** Platform-specific text override. When set, this content is used instead of the top-level post content for this platform. Useful for tailoring captions per platform (e.g. keeping tweets under 280 characters). */
	customContent?: string | null;
	customMedia?: Array<ZernioMediaItem> | null;
	/** Optional per-platform scheduled time override (uses post.scheduledFor when omitted) */
	scheduledFor?: string | null;
	/** The platform-specific options stored on this target, echoed back as sent. Typed per platform on the way in (see the *PlatformData schemas on the request body); free-form on the way out. A response is not guaranteed to match exactly one variant, and generated clients that pick a variant by… */
	platformSpecificData?: Record<string, ZernioJsonValue> | null;
	/** Platform-specific status: pending, processing, uploading, published, failed, cancelled (removed from the platform via POST /v1/posts/{postId}/unpublish). On TikTok, uploading means TikTok is still processing the post. It can last up to 48 hours and then settles on its own. */
	status?: string | null;
	/** The native post ID on the platform (populated after successful publish) */
	platformPostId?: string | null;
	/** Public URL of the published post. Included in the response for immediate posts; for scheduled posts, fetch via GET /v1/posts/{postId} after publish time. Empty when the platform confirmed the publish without returning an id a permalink can be built from (TikTok returns a publish id for some… */
	platformPostUrl?: string | null;
	/** Timestamp when the post was published to this platform. YouTube uploads a scheduled public video up to 15 minutes early as private with YouTube's own release time, so its entry is published with this set to scheduledFor, the moment the video goes public. */
	publishedAt?: string | null;
	/** Set when a successfully published post later disappears from the platform (deleted on-platform or taken down by the platform). Absent while the post is live, and cleared if it reappears. status stays "published" (it reflects the publish outcome), so poll this field to detect post-publish… */
	removedFromPlatformAt?: string | null;
	/** Present and true only when this Instagram reel was launched as a Trial through Zernio (created with platformSpecificData.trialParams). Use it to segment trial reels in analytics. Instagram's Graph API exposes no readable trial field, so this reflects creation-time intent only: the reel STARTED… */
	isTrialReel?: boolean | null;
	/** Graduation strategy the trial reel was launched with. Present only when isTrialReel is true. */
	trialGraduationStrategy?: string | null;
	/** Number of times the publishing pipeline claimed this target to publish it since it was created or last manually retried (a manual retry resets it, except on TikTok). Not the number of retries (see publishRetries). */
	publishAttempts?: number | null;
	/** Instagram only. Automatic re-sends of media_publish on the same container that Zernio scheduled after Meta answered a transient error: 30 min, 2 h and 6 h after each failure, at most 3. Absent when none was scheduled. While the target is still processing, the latest one may not have been sent… */
	publishRetries?: number | null;
	/** Human-readable reason this target has not published yet, or why it failed. - Failed entries: why the publish failed, with the platform's error details. - Pending entries: why the publish has not gone out yet, for example the last temporary error while Zernio retries the publish automatically, or… */
	errorMessage?: string | null;
	/** Error category for programmatic handling: - `auth_expired`: token expired/revoked - `user_content`: wrong format/too long - `user_abuse`: rate limits/spam - `account_issue`: config problems - `platform_rejected`: policy violation - `platform_error`: 5xx/maintenance - `platform_rate_limit`:… */
	errorCategory?: string | null;
	/** Who caused the error: user (fix content/reconnect), platform (outage/API change), system (Zernio issue, rare) */
	errorSource?: string | null;
	platformError?: ZernioPostPlatformError | null;
};

export type ZernioPost = {
	_id?: string | null;
	userId?: (string | ZernioUser) | null;
	/** Stored on the post for reference/display only. This field is NOT used as the video title when publishing. To set a YouTube video title, use platformSpecificData.title on the youtube platform target (falls back to the first line of content when omitted). */
	title?: string | null;
	/** Null once publishing finishes when the team does not retain content. */
	content?: string | null;
	/** True when this team does not retain content, so `title`, `content` and every `customContent` are null after publishing. Identifiers and metadata stay. */
	contentNotRetained?: boolean | null;
	mediaItems?: Array<ZernioMediaItem> | null;
	platforms?: Array<ZernioPlatformTarget> | null;
	scheduledFor?: string | null;
	timezone?: string | null;
	/** `cancelled` is set by POST /v1/posts/{postId}/unpublish once every platform entry has been removed from its platform (a post with published entries left becomes `partial`); cancelled posts can be edited and rescheduled like drafts. `pending_approval` (set by `requiresApproval: true`) never… */
	status?: string | null;
	/** YouTube constraints: each tag max 100 chars, combined max 500 chars, duplicates removed. */
	tags?: Array<string> | null;
	/** Stored for reference only. Hashtags are NOT automatically appended to the caption when publishing. Include hashtags directly in the content field (platforms like Instagram only support hashtags as caption text). For YouTube keywords, use the tags field instead. */
	hashtags?: Array<string> | null;
	/** Stored for reference only. Publishing does not create mentions from this field. */
	mentions?: Array<string> | null;
	visibility?: string | null;
	metadata?: Record<string, ZernioJsonValue> | null;
	/** Your own identifier for this post, as set on create or update. Absent when unset. Not unique: filter with `GET /v1/posts?externalId=`. */
	externalId?: string | null;
	recycling?: ZernioRecyclingState | null;
	/** ID of the original post if this post was created via recycling */
	recycledFromPostId?: string | null;
	/** Profile ID if the post was scheduled via the queue */
	queuedFromProfile?: string | null;
	/** Queue ID if the post was scheduled via a specific queue */
	queueId?: string | null;
	/** Profile the post is filed under. Set only on drafts that have no platforms. */
	profileId?: string | null;
	createdAt?: string | null;
	/** Last change to the post or to any of its platforms (a publish, a failure, a resolved URL). */
	updatedAt?: string | null;
};

export type ZernioPostAuthenticity = {
	/** The external post the score belongs to */
	postId?: string | null;
	/** Higher means the view pattern looks more organic */
	score?: number | null;
	/** How much data the score rests on */
	confidence?: number | null;
	/** Each factor that lowered the score, with its weight in points */
	reasons?: Array<{
		code?: string | null;
		/** Points taken off 100. Zero for no_watch_signal, which only lowers confidence. */
		weight?: number | null;
	}> | null;
	/** Scoring model version */
	version?: string | null;
	computedAt?: string | null;
	/** Number of samples the score was computed from */
	sampleCount?: number | null;
};

export type ZernioPostCreateResponse = {
	message?: string | null;
	post?: ZernioPost | null;
	/** Advisory notices about a post that was still created: truncated media, a recycling caveat, a field outside platforms[].platformSpecificData, or another platform's name for an option (e.g. `madeWithAi` on Instagram, which reads `isAiGenerated`). Absent when there are none. */
	warnings?: Array<string> | null;
};

export type ZernioPostDeleteResponse = {
	message?: string | null;
};

export type ZernioPostGetResponse = {
	post?: ZernioPost | null;
};

/** The platform's own error for this target, so you can see what the platform said (access tokens are redacted). errorMessage stays the human-readable summary; this block is for diagnostics and support tickets. **Lifecycle**: set when the last attempt failed with an error the platform described… */
export type ZernioPostPlatformError = {
	/** Meta error code, when Meta sent one. */
	code?: number | null;
	/** Meta error_subcode, when Meta sent one. */
	subcode?: number | null;
	/** The platform's raw error message or media processing status text. */
	message?: string | null;
};

/** Body of the 207 returned by createPost and updatePost when the post was saved but the inline publish did not fully succeed. Read `post.status` to tell the three outcomes apart. */
export type ZernioPostPublishIncompleteResponse = {
	post?: ZernioPost | null;
	/** Human-readable summary of the publish outcome. */
	message?: string | null;
	/** Present when no platform published. Absent on a partial success. Informational only; the per-platform detail is in `platformResults` and in `post.platforms[]`. */
	error?: string | null;
	/** Per-platform outcome of the publish attempt. Omitted when the attempt aborted before producing per-platform results (for example the post was already being processed); read `post.platforms[]` in that case. */
	platformResults?: Array<{
		/** Platform slug, matching `post.platforms[].platform`. */
		platform?: string | null;
		/** Per-platform status: pending, processing, published, failed, cancelled, uploading. */
		status?: string | null;
		/** Failure detail for this platform, or null when it did not fail. */
		error?: string | null;
	}> | null;
	/** Advisory notices about the post that was still created. Absent when there are none. */
	warnings?: Array<string> | null;
};

export type ZernioPostRetryPlatformResult = {
	/** Platform slug, matching `post.platforms[].platform`. */
	platform?: string | null;
	/** Account id of this platform. */
	accountId?: string | null;
	/** Whether this request retried the platform. False for a platform that had already published, or one left out of `platforms`. */
	retried?: boolean | null;
	/** Status after the retry: pending, processing, published, failed, cancelled, uploading. */
	status?: string | null;
	/** Failure message for this platform, or null when it did not fail. */
	error?: string | null;
	/** Stable failure category (for example `auth_expired`, `account_issue`, `user_content`, `platform_error`), or null. */
	errorCategory?: string | null;
	/** Who caused the failure (`user`, `platform` or `system`), or null. */
	errorSource?: string | null;
	/** Error code returned by the platform, when it sent one. */
	platformErrorCode?: number | null;
};

export type ZernioPostRetryResponse = {
	message?: string | null;
	/** Present on a 207 only: summary of why the retry did not fully succeed. */
	error?: string | null;
	/** One entry per platform of the post, in `post.platforms[]` order. */
	platformResults?: Array<ZernioPostRetryPlatformResult> | null;
	post?: ZernioPost | null;
};

export type ZernioPostUpdateResponse = {
	message?: string | null;
	post?: ZernioPost | null;
	warnings?: Array<string> | null;
};

export type ZernioPostsListResponse = {
	posts?: Array<ZernioPost & ZernioExternalPostSummary> | null;
	pagination?:
		| (ZernioPagination & {
				/** Cursor for the next page in the same sortBy order. Send it back as `cursor`. Null on the last page, and always null for `sortBy=status` or `sortBy=platform`. Absent for `source=external`. */
				nextCursor?: string | null;
		  })
		| null;
};

export type ZernioProfile = {
	_id?: string | null;
	userId?: string | null;
	name?: string | null;
	description?: string | null;
	color?: string | null;
	/** IANA timezone new posts on this profile use when the request names no `timezone`. Null means UTC. */
	timezone?: string | null;
	/** Your own identifier for this profile, set on create or update. Null when none is set. */
	externalId?: string | null;
	/** This profile's own zero content retention setting. `none` stores identifiers and metadata only for this profile. Change it with `contentRetention` on update; only the team owner can. */
	contentRetention?: string | null;
	/** The mode that applies to this profile: `none` when the profile or the whole team uses zero content retention. */
	effectiveContentRetention?: string | null;
	/** Most outbound calls placed from this profile's numbers in any rolling hour. Null means only the team limits apply. */
	maxOutboundCallsPerHour?: number | null;
	/** Most billed spend, in USD, on outbound calls and calls forwarded to a phone from this profile's numbers in any rolling 24 hours. Null means only the team limits apply. */
	maxDailyCallSpendUsd?: number | null;
	/** Most minutes of inbound calls forwarded to a phone from this profile's numbers in any rolling 24 hours. Null means only the team limits apply. */
	maxForwardedMinutesPerDay?: number | null;
	isDefault?: boolean | null;
	/** Only present when includeOverLimit=true. Indicates if this profile exceeds the plan limit. */
	isOverLimit?: boolean | null;
	/** In the profile list. Connected accounts on the profile, including ones that need reconnecting; phone and SMS number internals and posting accounts hidden by an ads connect are not counted. */
	accountCount?: number | null;
	createdAt?: string | null;
};

export type ZernioProfileCallLimit = {
	/** The limit, or null when none is set at this level. */
	limit?: number | null;
	/** Used in the current window, calls still in progress included. */
	used?: number | null;
	/** What is left before the limit; null when there is no limit. */
	remaining?: number | null;
	/** `concurrent` counts calls in progress now; the rolling windows end now. */
	window?: string | null;
};

export type ZernioProfileCallLimitsResponse = {
	profileId?: string | null;
	/** The limits set on this profile. They apply inside the team limits, never above them. */
	profile?: {
		outboundCallsPerHour?: ZernioProfileCallLimit | null;
		dailyCallSpendUsd?: ZernioProfileCallLimit | null;
		forwardedMinutesPerDay?: ZernioProfileCallLimit | null;
	} | null;
	/** The limits of the whole team (every profile and member). Contact support to raise them. */
	team?: {
		concurrentCalls?: ZernioProfileCallLimit | null;
		/** Billed spend (USD) on outbound calls and calls forwarded to a phone across the team over the rolling 24 hours, in the same unit as `maxDailyCallSpendUsd`. */
		dailyCallSpendUsd?: ZernioProfileCallLimit | null;
		/** Billed spend (USD) on calls forwarded to a phone across the team over the rolling 24 hours. */
		dailyForwardSpendUsd?: ZernioProfileCallLimit | null;
		forwardedMinutesPerHour?: ZernioProfileCallLimit | null;
	} | null;
};

export type ZernioProfileCreateResponse = {
	message?: string | null;
	profile?: ZernioProfile | null;
};

export type ZernioProfileDeleteResponse = {
	message?: string | null;
};

export type ZernioProfileGetResponse = {
	profile?: ZernioProfile | null;
};

export type ZernioProfileUpdateResponse = {
	message?: string | null;
	profile?: ZernioProfile | null;
};

export type ZernioProfilesListResponse = {
	profiles?: Array<ZernioProfile> | null;
	/** Total matching profiles across all pages. Present only when limit or skip was passed. */
	total?: number | null;
	/** Offset applied. Present only when limit or skip was passed. */
	skip?: number | null;
	/** Echo of the limit query param. Present only when it was passed. */
	limit?: number | null;
};

export type ZernioQueueDeleteResponse = {
	success?: boolean | null;
	deleted?: boolean | null;
	deletedCount?: number | null;
	message?: string | null;
};

export type ZernioQueueNextSlotResponse = {
	profileId?: string | null;
	nextSlot?: string | null;
	timezone?: string | null;
	/** Queue ID this slot belongs to */
	queueId?: string | null;
	/** Queue name */
	queueName?: string | null;
};

export type ZernioQueuePreviewResponse = {
	profileId?: string | null;
	queueId?: string | null;
	queueName?: string | null;
	count?: number | null;
	slots?: Array<string> | null;
};

export type ZernioQueueSchedule = {
	/** Unique queue identifier */
	_id?: string | null;
	/** Profile ID this queue belongs to */
	profileId?: string | null;
	/** Queue name (e.g., "Morning Posts", "Evening Content") */
	name?: string | null;
	/** IANA timezone (e.g., America/New_York) */
	timezone?: string | null;
	slots?: Array<ZernioQueueSlot> | null;
	/** Whether the queue is active */
	active?: boolean | null;
	/** Whether this is the default queue for the profile (used when no queueId specified) */
	isDefault?: boolean | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type ZernioQueueSlot = {
	/** Day of week (0=Sunday, 6=Saturday) */
	dayOfWeek?: number | null;
	/** Time in HH:mm format (24-hour) */
	time?: string | null;
};

/** Single queue response (default behavior) */
export type ZernioQueueSlotsResponse = {
	exists?: boolean | null;
	schedule?: ZernioQueueSchedule | null;
	nextSlots?: Array<string> | null;
};

export type ZernioQueueUpdateResponse = {
	success?: boolean | null;
	schedule?: ZernioQueueSchedule | null;
	nextSlots?: Array<string> | null;
	reshuffledCount?: number | null;
	skippedDailyLimit?: number | null;
	isNewQueue?: boolean | null;
};

/** Current recycling configuration and state on a post */
export type ZernioRecyclingState = {
	/** Whether recycling is currently active */
	enabled?: boolean | null;
	/** Number of interval units between reposts */
	gap?: number | null;
	/** Interval unit (week or month) */
	gapFreq?: string | null;
	startDate?: string | null;
	expireCount?: number | null;
	expireDate?: string | null;
	/** Content variations for recycled copies (if configured) */
	contentVariations?: Array<string> | null;
	/** Current position in the content variations rotation (read-only) */
	contentVariationIndex?: number | null;
	/** How many recycled copies have been created so far (read-only) */
	recycleCount?: number | null;
	/** When the next recycled copy will be created (read-only) */
	nextRecycleAt?: string | null;
	/** When the last recycled copy was created (read-only) */
	lastRecycledAt?: string | null;
};

export type ZernioSetPostCommentsEnabledResponse = {
	success?: boolean | null;
	/** Whether comments are now on for the post. */
	commentsEnabled?: boolean | null;
	/** The Instagram media ID that was changed. */
	platformPostId?: string | null;
	/** The Zernio account whose post was changed. */
	accountId?: string | null;
	message?: string | null;
};

export type ZernioSocialAccount = {
	_id?: string | null;
	platform?: string | null;
	profileId?: (string | ZernioProfile) | null;
	username?: string | null;
	displayName?: string | null;
	capabilities?: ZernioEmailCapabilities | null;
	/** The account's id on its platform, as the platform reports it to Zernio. Stable across reconnects, so use it to match an account against your own records. - **Instagram Login accounts:** the app-scoped user id (the professional account id is in `metadata.instagramScopedId`). - **Instagram via… */
	platformUserId?: string | null;
	/** The permission areas the connect requested: the `scopes` of GET /v1/connect/{platform}, or your OAuth app's areas. Null when the connect requested every area. */
	scopeAreas?: Array<string> | null;
	/** The id of your own OAuth app this account connected through (see /v1/connect/oauth-apps); null when it uses Zernio's app. */
	oauthAppId?: string | null;
	/** TikTok accounts only. The account type TikTok reported when the account was connected. - `personal`: TikTok reported a personal account. TikTok limits Business Messaging to Business Accounts, so sends usually fail with 400 `PLATFORM_LIMITATION`; the send still goes to TikTok, which decides. The… */
	tiktokAccountType?: string | null;
	/** URL to the account's profile picture on the platform. May be null if the platform does not provide one. */
	profilePicture?: string | null;
	/** Full profile URL for the connected account on its platform. */
	profileUrl?: string | null;
	isActive?: boolean | null;
	/** The platform definitively reported the stored OAuth token as dead. While true, GET /v1/connect/{platform}/ads returns a fresh authUrl (implicit force=true) instead of alreadyConnected, so re-running the connect flow recovers the account. Cleared automatically when the account is re-authorized. */
	needsReconnection?: boolean | null;
	/** Follower count (only included if user has analytics access) */
	followersCount?: number | null;
	/** Last time follower count was updated (only included if user has analytics access) */
	followersLastUpdated?: string | null;
	/** Reference to the parent posting SocialAccount. Set for ads accounts that share or derive from a posting account's OAuth token. null for standalone ads (Google Ads) and all posting accounts. Meta ads business-login accounts also have no parent. */
	parentAccountId?: string | null;
	/** Whether the user explicitly activated this account. false means the account was created as a side effect (e.g., a posting account auto-created when the user connected ads first). - GET /v1/accounts still returns such accounts unless `excludeHidden=true` is passed. - They cannot be posted to… */
	enabled?: boolean | null;
	/** Facebook accounts only (absent on every other platform). Whether this Facebook account syncs the Meta ads of the ad accounts it reaches, the way a `metaads` connection does. Off by default; set it with `PUT /v1/accounts/{accountId}`. Synced active ads count on the managed ads meter like ads from… */
	metaAdsSyncEnabled?: boolean | null;
	/** Present (always `true`) only on a `metaads` or `googleads` account opened with `POST /v1/connect/{platform}/zernio-managed`: an ad account by Zernio, paid from your Zernio balance. It works with every `/v1/ads` endpoint, cannot be reconnected, and is not counted as a connected account on your… */
	managedByZernio?: boolean | null;
	/** End of the account's publishing cooldown. Compare it with the current time: a value in the past means the cooldown has ended (the field is cleared on the next successful publish); null means no cooldown since the last successful publish. **When it starts.** A post to the account fails with… */
	rateLimitedUntil?: string | null;
	/** Platform-specific metadata. Fields vary by platform. **WhatsApp accounts:** - qualityRating: phone number quality rating from Meta (GREEN, YELLOW, RED, or UNKNOWN). - nameStatus: display name review status (APPROVED, PENDING_REVIEW, DECLINED, or NONE). A declined or pending name does not by… */
	metadata?: Record<string, ZernioJsonValue> | null;
};

export type ZernioTikTokDryRunVerdict = {
	/** Always true on this response */
	dryRun?: boolean | null;
	/** True only when every evaluated TikTok account can publish now */
	canPublish?: boolean | null;
	/** One verdict per `tiktok` entry in the request, in request order */
	tiktok?: Array<{
		accountId?: string | null;
		canPublish?: boolean | null;
		/** Whether this account already published a Direct Post today (an account that did can keep publishing). Absent for Creator Inbox drafts and when no per-user limit applies. */
		alreadyPostedToday?: boolean | null;
		/** Human-readable explanation of the verdict */
		reason?: string | null;
	}> | null;
};

export type ZernioUser = {
	_id?: string | null;
	email?: string | null;
	name?: string | null;
	role?: string | null;
	/** Resource groups turned off for this team member. Empty for owners and unrestricted members. */
	disabledResourceGroups?: Array<string> | null;
	createdAt?: string | null;
};

/** Individual webhook configuration for receiving real-time notifications */
export type ZernioWebhook = {
	/** Unique webhook identifier */
	_id?: string | null;
	/** Webhook name (for identification) */
	name?: string | null;
	/** Webhook endpoint URL */
	url?: string | null;
	/** Secret key for HMAC-SHA256 signature verification. */
	secret?: string | null;
	/** Events subscribed to */
	events?: Array<string> | null;
	/** Whether webhook delivery is enabled */
	isActive?: boolean | null;
	/** Timestamp of the last successful webhook delivery. On a healthy endpoint it is refreshed at most once every 10 minutes, so it can trail the most recent delivery by up to 10 minutes. */
	lastFiredAt?: string | null;
	/** Consecutive terminal delivery failures. Resets to 0 on any successful delivery. Auto-disable triggers only when the endpoint has had no successful delivery within a 3-day window AND either reaches 20 consecutive terminal failures or has been failing continuously for 3 days. Any success within… */
	failureCount?: number | null;
	/** Custom headers included in webhook requests */
	customHeaders?: Record<string, string> | null;
	/** Resource groups this subscription does not receive (opt-out denylist, same vocabulary and semantics as the field on API keys). - Absent or empty: the subscription receives every event in `events` (how subscriptions created before this field behave). - An event whose group is listed is dropped… */
	disabledResourceGroups?: Array<string> | null;
	/** Profiles this subscription receives events for (allowlist). Absent or empty means every profile, which is how every subscription created before this field existed behaves. - A scoped subscription only gets events attributable to a listed profile. - An aggregate `post.*` event is attributed to… */
	profileIds?: Array<string> | null;
	/** Connected accounts this subscription receives events for (allowlist). Absent or empty means every account. - Same semantics as `profileIds`, keyed on the account: an aggregate `post.*` event is attributed to every account the post targets. - Events that name no connected account… */
	accountIds?: Array<string> | null;
};

/** A single webhook delivery attempt recorded by Zernio (30-day retention). */
export type ZernioWebhookLog = {
	/** ID of the account owner the webhook belongs to */
	userId?: string | null;
	/** ID of the webhook configuration that produced this delivery */
	webhookId?: string | null;
	/** Name of the webhook configuration at delivery time */
	webhookName?: string | null;
	/** Stable webhook event ID: the payload `id`, also sent as the X-Zernio-Event-Id header. Shared by every attempt and redelivery of the same event. */
	eventId?: string | null;
	/** Event type that triggered the delivery (e.g. post.published) */
	event?: string | null;
	/** true when the delivery was a sample fired by POST /v1/webhooks/test with an event, not a real event. Absent otherwise. */
	test?: boolean | null;
	/** Destination URL the webhook was delivered to */
	url?: string | null;
	/** Delivery outcome */
	status?: string | null;
	/** HTTP status code returned by the destination endpoint */
	statusCode?: number | null;
	/** The JSON payload sent to the destination endpoint. Empty when the team does not retain content. */
	requestPayload?: Record<string, ZernioJsonValue> | null;
	/** Response body returned by the destination endpoint. Empty when the team does not retain content. */
	responseBody?: string | null;
	/** Error message when delivery failed. When the team does not retain content it only holds `Detail not retained (<category>)`. */
	errorMessage?: string | null;
	/** Delivery attempt number (increments on retries) */
	attemptNumber?: number | null;
	/** Time taken by the destination endpoint to respond, in milliseconds */
	responseTime?: number | null;
	/** Timestamp the delivery was attempted */
	createdAt?: string | null;
};

export type ZernioOperationInputs = {
	'accounts.get': {
		accountId: string;
	};
	'accounts.getHealth': {
		/** The account ID to check */
		accountId: string;
	};
	'accounts.list': {
		/** Filter accounts by profile ID. Must be a valid ObjectId. */
		profileId?: string;
		/** Filter accounts by platform (e.g. "instagram", "twitter"). */
		platform?: string;
		/** Filter accounts by connection status. `connected` returns healthy accounts; `disconnected` returns accounts that need reconnection (per the same reconnection check surfaced in the dashboard). Omit to return accounts in any status. When combined with page/limit, pagination totals reflect the… */
		status?: 'connected' | 'disconnected';
		/** Case-insensitive match on the account username, display name or platform user id. A 24-character hexadecimal value is read as an account id and matches only that exact account. Combine with page/limit to paginate the matches. */
		search?: string;
		/** Only accounts of this kind. ads = ad accounts (Meta, Google, LinkedIn, Pinterest, TikTok, X, OpenAI, Reddit, Microsoft), communication = WhatsApp, Telegram, Discord, Slack, iMessage, LINE and WeChat, blogs = Shopify and WordPress, crm = HubSpot and Salesforce, analytics = Google Analytics,… */
		category?:
			| 'social'
			| 'ads'
			| 'communication'
			| 'blogs'
			| 'crm'
			| 'analytics';
		/** Sort an offset-paginated listing (page and limit) by account name, platform, profile name, status (accounts needing a reconnect first when ascending) or connection date. Ties keep the default order: platform, then newest first. */
		sort?: 'account' | 'platform' | 'profile' | 'status' | 'connected';
		/** Direction for `sort`. */
		order?: 'asc' | 'desc';
		/** When true, includes accounts from over-limit profiles. */
		includeOverLimit?: boolean;
		/** When true, leaves out accounts the dashboard does not show as connections: - posting accounts with `enabled: false` (ads accounts are always kept, whatever their `enabled` value); - the internal `sms` and `phone` accounts behind each phone number. Applied before pagination, so page totals and… */
		excludeHidden?: boolean;
		/** Comma-separated platforms (up to 50) to list together, the several-platform form of `platform`. Applied before pagination. */
		platforms?: string;
		/** When true, lists every ads account row, one per ad account. By default an API key or OAuth app sees each ads login once per profile and platform, as the single ads connection it had before rows per ad account: its oldest row. Only changes the result once ads are connected as one row per ad… */
		adAccountRows?: boolean;
		/** When true, also lists the accounts creators connected to your creator campaigns. They sit on creator profiles, which `GET /v1/profiles` does not list, and are left out by default. Asking for one creator profile by `profileId` lists its accounts either way. Applied before pagination. Accepts… */
		includeCreatorAccounts?: boolean;
		/** When true, appends the shared WhatsApp sandbox account and the iMessage sandbox account to the list when they are active, honouring `platform` but no other filter. Ignored on a paginated request (page, limit or cursor) and together with `perProfile`. Accepts `true` or `false` in any letter case;… */
		includeSandbox?: boolean;
		/** When true, the response carries `statusCounts`: how many accounts match every other filter of the request (with `status` lifted) in total and how many of those need a reconnection. Accepts `true` or `false` in any letter case; any other value returns 400. */
		includeStatusCounts?: boolean;
		/** Page number (1-based) for offset paging. Requires limit; omit page, limit and cursor for an unpaged listing (at most 500 accounts for an API key or OAuth app). */
		page?: number;
		/** Page size. With page, an offset page; alone or with cursor, a cursor page. */
		limit?: number;
		/** Opaque cursor from a previous response's `pagination.nextCursor`; returns the next page of `limit` accounts (500 when limit is omitted). A cursor we cannot parse returns 400. Cannot be combined with page. */
		cursor?: string;
		/** Comma-separated profile IDs (up to 50) to preview, together with perProfile. The response then also carries `profileTotals`. */
		profileIds?: string;
		/** Return a preview of each profile in profileIds: the newest account of every platform it has, topped up to at least N. Requires profileIds; cannot be combined with page, limit or cursor. */
		perProfile?: number;
	};
	'accounts.listHealth': {
		/** Filter by profile ID */
		profileId?: string;
		/** Filter by platform */
		platform?:
			| 'facebook'
			| 'instagram'
			| 'linkedin'
			| 'twitter'
			| 'tiktok'
			| 'youtube'
			| 'threads'
			| 'pinterest'
			| 'reddit'
			| 'bluesky'
			| 'googlebusiness'
			| 'telegram'
			| 'snapchat'
			| 'discord'
			| 'slack'
			| 'whatsapp'
			| 'shopify'
			| 'wordpress'
			| 'wix'
			| 'linkedinads'
			| 'metaads'
			| 'pinterestads'
			| 'tiktokads'
			| 'xads'
			| 'googleads'
			| 'openaiads'
			| 'redditads'
			| 'microsoftads'
			| 'whopads'
			| 'applovinads'
			| 'snapchatads'
			| 'taboolaads'
			| 'outbrainads'
			| 'criteoads'
			| 'spotifyads'
			| 'quoraads'
			| 'nextdoorads'
			| 'adrollads'
			| 'klaviyo'
			| 'attentive'
			| 'mailchimp'
			| 'customendpoint'
			| 'impact'
			| 'awin'
			| 'hubspot'
			| 'salesforce'
			| 'gohighlevel'
			| 'webflow'
			| 'googleanalytics'
			| 'line'
			| 'wechat'
			| 'googletagmanager'
			| 'googlesearchconsole'
			| 'stripe'
			| 'paddle'
			| 'chargebee'
			| 'campaignmanager360'
			| 'tradedeskads'
			| 'tradedeskdsp'
			| 'amazonads';
		/** Filter by health status */
		status?: 'healthy' | 'warning' | 'error';
	};
	'accounts.listPosts': {
		accountId: string;
		/** Page size. Values above the maximum return 400 rather than being clamped. */
		limit?: number;
		/** `pagination.nextCursor` of the previous page, sent back unchanged. An unreadable cursor returns 400. */
		cursor?: string;
	};
	'media.prepare': {
		/** Public http(s) URL of the image or video. */
		url: string;
		/** Where the media will be published. `twitter`, `googlebusiness` and `youtube_thumbnail` take images only; `facebook_reel` takes videos only. */
		target:
			| 'instagram'
			| 'instagram_story'
			| 'facebook'
			| 'facebook_reel'
			| 'facebook_story'
			| 'threads'
			| 'tiktok'
			| 'linkedin'
			| 'twitter'
			| 'bluesky'
			| 'pinterest'
			| 'reddit'
			| 'snapchat'
			| 'telegram'
			| 'googlebusiness'
			| 'youtube_thumbnail';
	};
	'media.presign': {
		/** Name of the file to upload */
		filename: string;
		contentType: ZernioMediaContentTypeInput;
		/** Optional file size in bytes for pre-validation (max 5GB) */
		size?: number;
	};
	'media.upload': {
		/** The file to upload (about 4.5 MB at most in practice; use POST /v1/media/presign for larger files) */
		file: FileInput;
		/** Override MIME type (e.g. "image/jpeg"). Auto-detected from file if not provided. */
		contentType?: string;
	};
	'posts.bulkUpload': {
		dryRun?: boolean;
		file: FileInput;
	};
	'posts.create': {
		/** Optional client-generated key (a UUID per logical post) that makes retries safe. Reuse it on every retry of the same post, especially after a 5xx or a timeout. - A retry with the same key within 24 hours returns the original post (HTTP 200), whatever its body. - While the original is still… */
		idempotencyKey?: string;
		/** Optional client-generated request identifier. SDKs set it automatically. A request with the same value as an earlier one within 24 hours that also matches its content fingerprint (same account, content and media URLs) returns the original post (HTTP 200) instead of a duplicate-content 409. It… */
		requestId?: string;
		/** Stored on the post for reference/display only. This field is NOT used as the video title when publishing. To set a YouTube video title, use platformSpecificData.title on the youtube platform target (falls back to the first line of content when omitted). */
		title?: string;
		/** Post caption/text. Optional when media is attached, all platforms have customContent, every platform entry is an X Article (platformSpecificData.article), or every platform entry is a LinkedIn text-free reshare (platformSpecificData.reshareUrl with no text). Required for other text-only posts. */
		content?: string;
		/** Media attached to every platform in the request (a platform entry can override it with `customMedia`). - Each entry needs a publicly reachable HTTPS `url`. - `type` (image, video, gif, document) is inferred from the URL extension when omitted; a `type` that contradicts the extension is rejected… */
		mediaItems?: Array<ZernioMediaItemInput>;
		/** Target platforms and accounts for this post. Required for non-draft posts (returns 400 if empty). Drafts can omit platforms. */
		platforms?: Array<{
			platform: string;
			accountId: string;
			/** Platform-specific text override. When set, this content is used instead of the top-level post content for this platform. Useful for tailoring captions per platform (e.g. keeping tweets under 280 characters). */
			customContent?: string;
			customMedia?: Array<ZernioMediaItemInput>;
			/** Optional per-platform scheduled time override. When omitted, the top-level scheduledFor is used. */
			scheduledFor?: string;
			platformSpecificData?:
				| ZernioTwitterPlatformDataInput
				| ZernioThreadsPlatformDataInput
				| ZernioFacebookPlatformDataInput
				| ZernioInstagramPlatformDataInput
				| ZernioLinkedInPlatformDataInput
				| ZernioPinterestPlatformDataInput
				| ZernioYouTubePlatformDataInput
				| ZernioGoogleBusinessPlatformDataInput
				| ZernioTikTokPlatformDataInput
				| ZernioTelegramPlatformDataInput
				| ZernioSnapchatPlatformDataInput
				| ZernioRedditPlatformDataInput
				| ZernioBlueskyPlatformDataInput
				| ZernioDiscordPlatformDataInput
				| ZernioSlackPlatformDataInput;
		}>;
		/** When to publish. Required unless `publishNow` is true, `queuedFromProfile` is set, or the post is a draft. Ignored when `publishNow` is true. An ISO 8601 value: - With a `Z` or offset (`2026-01-15T10:00:00Z`, `2026-01-15T11:00:00+01:00`): taken as-is. - Without one (`2026-01-15T10:00:00` or… */
		scheduledFor?: string;
		/** Publish to every platform synchronously in this request instead of scheduling; the response then carries each platform result and `platformPostUrl`, with HTTP 207 when some platforms failed. Takes precedence over `scheduledFor`; ignored when `isDraft` is true. */
		publishNow?: boolean;
		/** When true, saves the post as a draft. When none of scheduledFor, publishNow, or queuedFromProfile are provided, the post defaults to draft automatically. */
		isDraft?: boolean;
		/** When true, saves the post as pending_approval instead of scheduled. Needs scheduledFor, at the root or on every platform; cannot be combined with isDraft, publishNow, queuedFromProfile or queueId. The post publishes only after POST /v1/posts/{postId}/review approves it; approving after the… */
		requiresApproval?: boolean;
		/** TikTok only. Preview whether each `tiktok` entry in `platforms` could publish right now under the TikTok Direct Post daily limits, without creating, scheduling or publishing anything. No post is persisted and no upload slot is claimed, so it can be repeated freely. The request still goes through… */
		dryRun?: boolean;
		/** IANA timezone (`Europe/Madrid`, `America/New_York`) used to interpret a `scheduledFor` (root or per-platform) that carries no `Z` or offset. Stored on the post. No effect on values that already carry one. **When omitted:** the post takes its profile's `timezone` (the queue's profile for a queued… */
		timezone?: string;
		/** Tags/keywords. YouTube constraints: each tag max 100 chars, combined max 500 chars, duplicates auto-removed. */
		tags?: Array<string>;
		/** Stored for reference only. Hashtags are NOT automatically appended to the caption when publishing. Include hashtags directly in the content field (platforms like Instagram only support hashtags as caption text). For YouTube keywords, use the tags field instead. */
		hashtags?: Array<string>;
		/** Stored for reference only. Publishing does not create mentions from this field. */
		mentions?: Array<string>;
		/** Stored on the post and echoed back on reads. Publishing does not branch on it: every entry in `platforms` is published regardless, so treat it as a label for your own tooling. */
		crosspostingEnabled?: boolean;
		/** Free-form key/value pairs of your own, stored on the post and returned on reads and in webhook payloads. Zernio also writes the bookkeeping keys `usageCounted`, `usageRefunded` and `hidden` into this object; do not set them, and they are stripped from webhook payloads. To look posts up by one of… */
		metadata?: Record<string, ZernioJsonValue>;
		/** Your own identifier for this post (a CMS id, a job id, a campaign item). Returned on every read and filterable with `GET /v1/posts?externalId=`. Leading and trailing spaces are trimmed. Not unique: several posts can share one value (for example the same article posted twice), and the filter… */
		externalId?: string | null;
		/** Root-level TikTok settings applied to the TikTok platforms sent in the same request. Merged into each platform's platformSpecificData, with platform-specific settings taking precedence. */
		tiktokSettings?: ZernioTikTokPlatformDataInput;
		/** Root-level Facebook settings applied to the Facebook platforms sent in the same request. Merged into each platform's platformSpecificData.facebookSettings, with platform-specific settings taking precedence. */
		facebookSettings?: ZernioFacebookSettingsInput;
		recycling?: ZernioRecyclingConfigInput;
		/** Profile ID to schedule via queue. When provided without scheduledFor, the post is auto-assigned to the next available slot. Do not call /v1/queue/next-slot and use that time in scheduledFor, as that bypasses queue locking. */
		queuedFromProfile?: string;
		/** Specific queue ID to use when scheduling via queue. Only used when queuedFromProfile is also provided. If omitted, uses the profile's default queue. */
		queueId?: string;
		/** Files a draft with no platforms under this profile so it lists under ?profileId= and profile-scoped API keys. Ignored when platforms are set. When promoting the draft via PUT, send platforms, isDraft false and scheduledFor again. */
		profileId?: string;
	};
	'posts.delete': {
		postId: string;
	};
	'posts.editPublished': {
		postId: string;
		/** The platform to edit the post on. */
		platform:
			| 'twitter'
			| 'discord'
			| 'facebook'
			| 'reddit'
			| 'linkedin'
			| 'telegram'
			| 'pinterest'
			| 'googlebusiness'
			| 'youtube'
			| 'slack';
		/** The new post text content */
		content: string;
		/** Which account's copy of the post to edit when the post was published to several accounts on the same platform. Required in that case. */
		accountId?: string;
	};
	'posts.get': {
		postId: string;
	};
	'posts.getAuthenticity': {
		/** An external post id, a platform post id or a Zernio post id. */
		postId: string;
	};
	'posts.list': {
		/** Page number (1-based) */
		page?: number;
		/** Page size. Values above the maximum return 400 rather than being clamped. */
		limit?: number;
		/** Row offset. Takes precedence over page when both are sent; the response pagination.page is derived from it. */
		offset?: number;
		/** Opaque cursor from a previous response's `pagination.nextCursor`. Returns the next page in the same `sortBy` order and takes precedence over `page` and `offset`. Each cursor page costs the same however deep it is, unlike `page`/`offset`, which get slower the further you go. Prefer it to walk a… */
		cursor?: string;
		/** Comma-separated list of post fields to return. Each post then carries `_id` plus only these fields, which makes large pages much cheaper: leave out `platforms`, `content`, `mediaItems` or `metadata` when you do not need them. Accepted: `userId`, `title`, `content`, `mediaItems`, `platforms`,… */
		fields?: string;
		/** `full` returns the whole post. `summary` returns only what an agent needs to read a page of posts: - Post: `_id`, `title`, `content`, `externalId`, `status`, `scheduledFor`, `timezone`, `tags`, `createdAt`, `updatedAt`, and `contentNotRetained` when set. - Each platform: `platform`, `status`,… */
		view?: 'full' | 'summary';
		/** Return posts updated since this ISO 8601 timestamp. Start with the previous sync start time, use sortBy=created-asc and follow pagination.nextCursor. A post created behind the cursor and edited during this walk appears on the next sync. Deleted posts are omitted. Use with Zernio-authored posts. */
		updatedSince?: string;
		/** Only posts whose `externalId` equals this value exactly (case-sensitive). Returns every matching post, since `externalId` is not unique. Combines with the other filters. Not available with `source=external`. Values stored in `metadata` cannot be filtered: set `externalId` on create or update to… */
		externalId?: string;
		/** Which collection to read. `zernio` (default) returns posts authored through Zernio. `external` returns posts synced from the platform (existing/historical posts that were published outside Zernio). Combine with `accountId` and paginate via `page`/`limit` to walk the full synced history (we keep… */
		source?: 'zernio' | 'external';
		status?:
			| 'draft'
			| 'pending_approval'
			| 'scheduled'
			| 'publishing'
			| 'published'
			| 'partial'
			| 'failed'
			| 'cancelled';
		/** Filter posts to those with at least one destination on one of these platforms. Send one platform or a comma-separated list. Unknown platform names are ignored; when none is known the list is empty. */
		platform?: string;
		/** Filter posts to a specific profile (24-char hex ObjectId), including drafts filed under it without platforms. Omit it, or send `all` or an empty value, to list posts across every profile. */
		profileId?: string;
		/** Filter posts to those created by a specific team user (24-char hex ObjectId). */
		createdBy?: string;
		/** Zero-padded YYYY-MM-DD, or a full ISO 8601 datetime. An empty value means no date filter; any other malformed value returns 400. The same name the other date-window filters use (ads, analytics). */
		fromDate?: string;
		/** Zero-padded YYYY-MM-DD, or a full ISO 8601 datetime. An empty value means no date filter; any other malformed value returns 400. The same name the other date-window filters use (ads, analytics). */
		toDate?: string;
		/** Alias of fromDate, kept for existing callers */
		dateFrom?: string;
		/** Alias of toDate, kept for existing callers */
		dateTo?: string;
		includeHidden?: boolean;
		/** Search posts by text content. Not available with `source=external` (400). */
		search?: string;
		/** Comma-separated tags (at most 20). Returns only posts carrying every listed tag, matched exactly and case-sensitively against the tags set when the post was created. An empty value means no tag filter. `tag` is accepted as an alias. */
		tags?: string;
		/** Sort order for results. */
		sortBy?:
			| 'scheduled-desc'
			| 'scheduled-asc'
			| 'created-desc'
			| 'created-asc'
			| 'status'
			| 'platform';
		/** Filter posts to those published via a specific account (24-char hex ObjectId). */
		accountId?: string;
	};
	'posts.listExternal': {
		/** The connected account to list. */
		accountId: string;
		/** Page size. Values above 200 are treated as 200. */
		limit?: number;
		/** 1-based page number. */
		page?: number;
	};
	'posts.pin': {
		postId: string;
		/** Must be `facebook`. Any other value answers 400 `platform_not_supported`. */
		platform: 'facebook';
		/** Which Facebook account's copy to change when the post was published to several Facebook accounts. Required in that case. */
		accountId?: string;
	};
	'posts.retry': {
		postId: string;
		/** Retry only these platforms. Platforms not listed are left as they are, so a platform that already published is never posted twice. Each entry matches the post platforms with that `platform` and, when given, that `accountId`. */
		platforms?: Array<{
			/** Platform slug, matching `post.platforms[].platform`. */
			platform: string;
			/** Account id of the platform to retry. Needed only when the post targets the same platform on more than one account. */
			accountId?: string;
		}>;
	};
	'posts.review': {
		postId: string;
		/** approve schedules the post; reject returns it to draft. */
		decision: 'approve' | 'reject';
		/** Optional note for the post author, for example what to change. Stored as metadata.review.comment. */
		comment?: string;
	};
	'posts.setCommentsEnabled': {
		postId: string;
		/** Must be `instagram`. Any other value answers 400 `platform_not_supported`. */
		platform: string;
		/** Which Instagram account's copy to change when the post was published to several Instagram accounts. Required in that case. */
		accountId?: string;
		/** true turns comments on, false turns them off. */
		enabled: boolean;
	};
	'posts.syncExternal': {
		/** SocialAccount ID whose posts to sync. Must be connected to Zernio. */
		accountId: string;
		/** The post URL to locate. Optional. Provide `url` or `postId` to return a specific post; omit both to refresh and return the account's recent posts. */
		url?: string;
		/** The platform post/media/video id to locate, as an alternative to `url`. Optional. */
		postId?: string;
	};
	'posts.unpin': {
		postId: string;
		/** Must be `facebook`. Any other value answers 400 `platform_not_supported`. */
		platform: 'facebook';
		/** Which Facebook account's copy to change when the post was published to several Facebook accounts. Required in that case. */
		accountId?: string;
	};
	'posts.unpublish': {
		postId: string;
		/** The platform to delete the post from */
		platform:
			| 'threads'
			| 'facebook'
			| 'twitter'
			| 'linkedin'
			| 'youtube'
			| 'pinterest'
			| 'reddit'
			| 'bluesky'
			| 'googlebusiness'
			| 'telegram';
		/** Which account's copy to delete when the post was published to several accounts on this platform. Required in that case. */
		accountId?: string;
	};
	'posts.update': {
		postId: string;
		/** Stored on the post for reference/display only. This field is NOT used as the video title when publishing. To set a YouTube video title, use platformSpecificData.title on the youtube platform target (falls back to the first line of content when omitted). */
		title?: string;
		content?: string;
		mediaItems?: Array<ZernioMediaItemInput>;
		/** Target platforms and accounts for this post. Each item must include platform and accountId. */
		platforms?: Array<{
			platform: string;
			accountId: string;
			/** Platform-specific text override. */
			customContent?: string;
			/** On update, an omitted customMedia keeps the stored per-platform media; send [] to clear it. */
			customMedia?: Array<ZernioMediaItemInput>;
			/** Optional per-platform scheduled time override. With a top-level scheduledFor in the same request, the override is kept. Exception: a date sent back unchanged (same instant, or same wall-clock time in the previous timezone) that matched the post time or is already past follows the new top-level… */
			scheduledFor?: string;
			/** A <platform>Settings namespace (e.g. facebookSettings, tiktokSettings) omitted from the request is preserved from the stored post. Sending the key replaces the whole namespace; it is not deep-merged. */
			platformSpecificData?: Record<string, ZernioJsonValue>;
		}>;
		scheduledFor?: string;
		publishNow?: boolean;
		/** When omitted, the post keeps its current draft status. Send `false` to promote a draft to scheduled (combined with `scheduledFor`, `publishNow`, or a queue). */
		isDraft?: boolean;
		/** Send true on a draft to submit it for approval: it becomes pending_approval and publishes only after POST /v1/posts/{postId}/review approves it, and fires the post.pending_approval webhook. Cannot be combined with isDraft, publishNow, queuedFromProfile or queueId. Returns 409 when the post is… */
		requiresApproval?: boolean;
		timezone?: string;
		visibility?: 'public' | 'private' | 'unlisted';
		tags?: Array<string>;
		/** Stored for reference only. Hashtags are NOT automatically appended to the caption when publishing. Include hashtags directly in the content field (platforms like Instagram only support hashtags as caption text). For YouTube keywords, use the tags field instead. */
		hashtags?: Array<string>;
		mentions?: Array<string>;
		crosspostingEnabled?: boolean;
		metadata?: Record<string, ZernioJsonValue>;
		/** Your own identifier for this post (see `externalId` on create). Send `null` to clear it. Also accepted on published posts. */
		externalId?: string | null;
		/** Profile ID to schedule via queue. */
		queuedFromProfile?: string;
		/** Specific queue ID to use when scheduling via queue. */
		queueId?: string;
		/** Root-level TikTok settings applied to the TikTok platforms sent in the same request. Merged into each platform's platformSpecificData, with platform-specific settings taking precedence. Returns 400 if sent without a platforms array. */
		tiktokSettings?: ZernioTikTokPlatformDataInput;
		/** Root-level Facebook settings applied to the Facebook platforms sent in the same request. Merged into each platform's platformSpecificData.facebookSettings, with platform-specific settings taking precedence. Returns 400 if sent without a platforms array. */
		facebookSettings?: ZernioFacebookSettingsInput;
		recycling?: ZernioRecyclingConfigInput;
	};
	'posts.updateMetadata': {
		/** Zernio post ID, or "_" when using direct video ID mode */
		postId: string;
		/** The platform to update metadata on. Facebook accepts only thumbnailUrl. */
		platform: 'youtube' | 'facebook';
		/** YouTube video ID (required for direct mode, ignored for post-based mode). Not supported for Facebook. */
		videoId?: string;
		/** Zernio account ID. Required for direct mode. In post-based mode, picks which account's copy to update when the post was published to several accounts on this platform (required in that case). */
		accountId?: string;
		/** New video title (max 100 characters for YouTube) */
		title?: string;
		/** New video description */
		description?: string;
		/** Array of keyword tags (max 500 characters combined for YouTube) */
		tags?: Array<string>;
		/** YouTube video category ID */
		categoryId?: string;
		/** Video privacy setting */
		privacyStatus?: 'public' | 'private' | 'unlisted';
		/** Public URL of a custom thumbnail image. - YouTube: JPEG, PNG, or GIF, max 50 MB, recommended 1280x720. Works on any video you own, including videos not published through Zernio. The channel must be verified (phone verification) to set custom thumbnails. - Facebook: JPEG or PNG, max 5 MB, served… */
		thumbnailUrl?: string;
		/** COPPA compliance flag. Set true for child-directed content (restricts comments, notifications, ad targeting). */
		madeForKids?: boolean;
		/** AI-generated content disclosure. Set true if the video contains synthetic content that could be mistaken for real. YouTube may add a label. */
		containsSyntheticMedia?: boolean;
		/** YouTube playlist ID to add the video to (e.g. 'PLxxxxxxxxxxxxx'). Use GET /v1/accounts/{id}/youtube-playlists to list available playlists. Only playlists owned by the channel are supported. */
		playlistId?: string;
		/** Language of the title and description (BCP-47, e.g. ko). */
		defaultLanguage?: string;
		/** Spoken language of the video (BCP-47, e.g. ko). When a video has no audio language, YouTube may set en-US once its metadata is updated. */
		defaultAudioLanguage?: string;
	};
	'profiles.create': {
		/** Optional client-generated unique key (e.g. a UUID) that makes retries safe. - Same key + same body: replays the original response. - Same key + different body: 422. - Key still processing: 409. A request cut off mid-handler (e.g. by a function timeout) can leave its key in progress, answering… */
		idempotencyKey?: string;
		name: string;
		description?: string;
		color?: string;
		/** IANA timezone new posts on this profile use when they name no `timezone`. Omit to keep UTC. An unknown name returns 400. */
		timezone?: string;
		/** Your own identifier for this profile, typically the id of the tenant or client it serves in your system (1 to 255 characters, trimmed). Unique among the profiles of the user who owns the profile: a duplicate returns 409 profile_external_id_conflict. Look a profile up by it with GET… */
		externalId?: string;
		/** Set `none` to create the profile with zero content retention, so nothing of its accounts is stored from the first sync. Only the team owner can, with a session or a full-access key; anyone else gets 403. */
		contentRetention?: 'standard' | 'none';
		/** Caps outbound calls from this profile's numbers per rolling hour, inside the team limits. Omit for no profile cap. */
		maxOutboundCallsPerHour?: number;
		/** Caps billed call spend (USD) from this profile's numbers per rolling 24 hours, inside the team limits. Omit for no profile cap. */
		maxDailyCallSpendUsd?: number;
		/** Caps minutes forwarded to a phone from this profile's numbers per rolling 24 hours, inside the team limits. Omit for no profile cap. */
		maxForwardedMinutesPerDay?: number;
	};
	'profiles.delete': {
		profileId: string;
	};
	'profiles.get': {
		profileId: string;
	};
	'profiles.limits': {
		profileId: string;
	};
	'profiles.list': {
		/** When true, includes over-limit profiles (marked with isOverLimit: true). */
		includeOverLimit?: boolean;
		/** Exact-match filter on the profile name. Useful to recover a profile id after an ambiguous create (timeout followed by a 409 on retry). */
		name?: string;
		/** Exact-match filter on the externalId you set on the profile, to find the profile of one of your tenants without storing its Zernio id. Team members can each own a profile with the same externalId, so the result is a list. */
		externalId?: string;
		/** Page size. When limit or skip is present, the response includes total and skip (and echoes limit). */
		limit?: number;
		/** Number of profiles to skip, applied after sorting and filtering. */
		skip?: number;
	};
	'profiles.update': {
		profileId: string;
		name?: string;
		/** Set to null to clear the description. */
		description?: string | null;
		color?: string;
		/** IANA timezone new posts on this profile use when they name no `timezone`. Set to null to go back to UTC. An unknown name returns 400. */
		timezone?: string | null;
		/** Your own identifier for this profile (1 to 255 characters, trimmed). Set to null to clear it. A value another profile of the same owner already holds returns 409 profile_external_id_conflict. */
		externalId?: string | null;
		isDefault?: boolean;
		/** Turns zero content retention on (`none`) or off (`standard`) for this profile only, for new data within about a minute. Only the team owner can change it. `standard` answers 409 while the whole team has it on; `none` answers 409 during a WhatsApp verification of a number of this profile. */
		contentRetention?: 'standard' | 'none';
		/** Caps outbound calls from this profile's numbers per rolling hour, inside the team limits. Null clears it. */
		maxOutboundCallsPerHour?: number | null;
		/** Caps billed call spend (USD) from this profile's numbers per rolling 24 hours, inside the team limits. Null clears it. */
		maxDailyCallSpendUsd?: number | null;
		/** Caps minutes forwarded to a phone from this profile's numbers per rolling 24 hours, inside the team limits. Null clears it. */
		maxForwardedMinutesPerDay?: number | null;
	};
	'queue.create': {
		/** Profile ID */
		profileId: string;
		/** Queue name (e.g., Evening Posts) */
		name: string;
		/** IANA timezone */
		timezone: string;
		slots: Array<ZernioQueueSlotInput>;
		active?: boolean;
	};
	'queue.delete': {
		profileId: string;
		/** Queue ID to delete. Omit to delete all queues for the profile */
		queueId?: string;
	};
	'queue.list': {
		/** Profile ID to get queues for */
		profileId: string;
		/** Specific queue ID to retrieve (optional) */
		queueId?: string;
		/** Set to 'true' to list all queues for the profile */
		all?: 'true' | 'false';
	};
	'queue.nextSlot': {
		profileId: string;
		/** Specific queue ID (optional, defaults to profile's default queue) */
		queueId?: string;
	};
	'queue.preview': {
		profileId: string;
		/** Filter by specific queue ID. Omit to use the default queue. */
		queueId?: string;
		count?: number;
	};
	'queue.update': {
		profileId: string;
		/** Queue ID to update (optional) */
		queueId?: string;
		/** Queue name */
		name?: string;
		timezone: string;
		slots: Array<ZernioQueueSlotInput>;
		active?: boolean;
		/** Make this queue the default */
		setAsDefault?: boolean;
		/** Whether to reschedule existing queued posts to match new slots */
		reshuffleExisting?: boolean;
	};
	'validation.media': {
		/** Public media URL to validate */
		url: string;
	};
	'validation.post': {
		/** Post text content */
		content?: string;
		/** Target platforms (same format as POST /v1/posts) */
		platforms: Array<{
			platform:
				| 'twitter'
				| 'instagram'
				| 'tiktok'
				| 'youtube'
				| 'facebook'
				| 'linkedin'
				| 'bluesky'
				| 'threads'
				| 'reddit'
				| 'pinterest'
				| 'telegram'
				| 'snapchat'
				| 'googlebusiness'
				| 'discord'
				| 'slack';
			/** Account to validate against. For twitter, resolves X Premium status to apply the 25000 character limit instead of 280. */
			accountId?: string;
			customContent?: string;
			platformSpecificData?: Record<string, ZernioJsonValue>;
			customMedia?: Array<ZernioMediaItemInput>;
		}>;
		/** Root media items shared across platforms */
		mediaItems?: Array<ZernioMediaItemInput>;
	};
	'validation.postLength': {
		/** The post text to check */
		text: string;
	};
	'validation.subreddit': {
		/** Subreddit name (with or without "r/" prefix) */
		name: string;
		/** Reddit account ID for authenticated lookup (recommended for reliable results) */
		accountId?: string;
	};
	'webhookEndpoints.create': {
		/** Webhook name (1-50 characters) */
		name: string;
		/** Webhook endpoint URL (must be a valid URL, whitespace trimmed) */
		url: string;
		/** Secret key for HMAC-SHA256 signature verification */
		secret?: string;
		/** Events to subscribe to (at least one required) */
		events: Array<
			| 'post.scheduled'
			| 'post.pending_approval'
			| 'post.published'
			| 'post.failed'
			| 'post.partial'
			| 'post.cancelled'
			| 'post.recycled'
			| 'post.platform.published'
			| 'post.platform.failed'
			| 'post.platform.deleted'
			| 'post.tiktok.url_resolved'
			| 'post.external.created'
			| 'post.external.updated'
			| 'post.external.deleted'
			| 'account.connected'
			| 'account.disconnected'
			| 'account.permissions_changed'
			| 'account.ads.initial_sync_completed'
			| 'account.ads.sync_failed'
			| 'account.ads.sync_recovered'
			| 'account.restricted'
			| 'account.recovered'
			| 'analytics.synced'
			| 'post.tracking_completed'
			| 'post.authenticity_changed'
			| 'message.received'
			| 'conversation.started'
			| 'conversation.control_changed'
			| 'call.received'
			| 'call.ended'
			| 'call.failed'
			| 'call.permission_request'
			| 'call.transcript_segment'
			| 'call.recording_ready'
			| 'message.sent'
			| 'message.edited'
			| 'message.deleted'
			| 'message.delivered'
			| 'message.read'
			| 'message.played'
			| 'message.held'
			| 'message.failed'
			| 'reaction.received'
			| 'referral.received'
			| 'comment.received'
			| 'mention.received'
			| 'review.new'
			| 'review.updated'
			| 'review.deleted'
			| 'review.restored'
			| 'lead.received'
			| 'conversion.received'
			| 'tracking_site.ready'
			| 'ad.status_changed'
			| 'ad.created'
			| 'ad.updated'
			| 'campaign.created'
			| 'campaign.updated'
			| 'ad_set.created'
			| 'ad_set.updated'
			| 'ad.review.approved'
			| 'ad.review.rejected'
			| 'ad.delivery_issue'
			| 'campaign.budget.depleted'
			| 'ad_account.status_changed'
			| 'campaign.status_changed'
			| 'ad.video.processed'
			| 'ad_rule.triggered'
			| 'automation.check.completed'
			| 'automation.action.applied'
			| 'automation.action.failed'
			| 'automation.action.unknown'
			| 'automation.alert.opened'
			| 'automation.alert.escalated'
			| 'automation.alert.resolved'
			| 'whatsapp.template.status_updated'
			| 'whatsapp.template.category_updated'
			| 'whatsapp.account.name_status_updated'
			| 'whatsapp.account.quality_updated'
			| 'whatsapp.account.status_updated'
			| 'whatsapp.account.alert_received'
			| 'whatsapp.contact.identity_changed'
			| 'whatsapp.automatic_event'
			| 'whatsapp.number.activated'
			| 'whatsapp.number.declined'
			| 'whatsapp.number.action_required'
			| 'whatsapp.number.verification_required'
			| 'whatsapp.number.suspended'
			| 'whatsapp.number.reactivated'
			| 'whatsapp.number.released'
			| 'whatsapp.number.kyc_submitted'
			| 'phone_number.stock_available'
			| 'verification.approved'
			| 'verification.failed'
			| 'api.changelog.published'
			| 'sms.registration.action_required'
			| 'sms.registration.status_updated'
			| 'branded_calling.identity.status_updated'
			| 'branded_calling.identity.action_required'
			| 'branded_calling.number.status_updated'
			| 'rcs.agent.status_updated'
			| 'commerce.product.created'
			| 'commerce.product.updated'
			| 'commerce.product.deleted'
			| 'commerce.order.created'
			| 'commerce.order.updated'
			| 'commerce.order.refunded'
			| 'contact.tag_added'
			| 'contact.tag_removed'
			| 'contact.field_changed'
			| 'sequence.enrolled'
			| 'sequence.exited'
			| 'workflow.run.started'
			| 'workflow.run.completed'
			| 'workflow.run.failed'
			| 'support.run.completed'
			| 'support.run.failed'
			| 'campaign_submission.received'
			| 'campaign_submission.flagged'
			| 'campaign_submission.pending_review'
			| 'campaign_submission.approved'
			| 'campaign_submission.rejected'
			| 'creator_campaign.budget_exhausted'
			| 'creator_campaign.closed'
			| 'campaign_payout.payable'
			| 'campaign_payout.settled'
			| 'campaign_payout.failed'
			| 'campaign_participant.joined'
			| 'campaign_participant.suspended'
			| 'campaign_participant.removed'
			| 'balance.low'
			| 'balance.empty'
			| 'balance.charged'
			| 'billing.publishing_blocked'
			| 'billing.publishing_unblocked'
			| 'campaign_participant.pending'
			| 'campaign_participant.approved'
			| 'campaign_participant.denied'
			| 'campaign_draft.submitted'
			| 'campaign_draft.approved'
			| 'campaign_draft.revision_requested'
			| 'campaign_draft.rejected'
			| 'campaign_sample.requested'
			| 'campaign_sample.approved'
			| 'campaign_sample.shipped'
			| 'campaign_sample.declined'
			| 'notification.sent'
		>;
		/** Enable or disable webhook delivery. Defaults to `true` when omitted. */
		isActive?: boolean;
		/** Custom headers to include in webhook requests */
		customHeaders?: Record<string, string>;
		/** Resource groups this subscription does not receive (opt-out denylist). Omit or send an empty array to receive every event in `events`. - Listing a group here drops its events before delivery and on every replay path. - Set at creation, it applies to everything this subscription ever receives. -… */
		disabledResourceGroups?: Array<
			| 'publishing'
			| 'engagement'
			| 'messages'
			| 'contacts'
			| 'analytics'
			| 'ads'
			| 'telephony'
			| 'accounts'
			| 'billing'
			| 'webhooks'
			| 'commerce'
			| 'creator_campaigns'
			| 'money'
			| 'calendar'
			| 'files'
		>;
		/** Profiles this subscription receives events for. Omit or send an empty array to receive every profile. Every id must be a profile in your team, otherwise the request fails with 404 `profile_not_found` and nothing is created. Typical use is routing the profile that holds test accounts to a staging… */
		profileIds?: Array<string>;
		/** Connected accounts this subscription receives events for. Omit or send an empty array to receive every account. Every id must be an account in your team, otherwise the request fails with 404 `account_not_found` and nothing is created. Combine with `profileIds` to narrow further; both must match. */
		accountIds?: Array<string>;
	};
	'webhookEndpoints.delete': {
		/** Webhook ID to delete, the same name the other /v1/webhooks operations use (logs, redeliver, test). Required unless the deprecated `id` is sent instead. */
		webhookId?: string;
		/** Alias of webhookId, kept for existing callers */
		id?: string;
	} & ({ webhookId: string } | { id: string });
	'webhookEndpoints.list': Record<string, never>;
	'webhookEndpoints.logs': {
		/** Maximum number of logs to return */
		limit?: number;
		/** Number of logs to skip (offset-based pagination) */
		skip?: number;
		/** Filter by delivery outcome */
		status?: 'success' | 'failed';
		/** Filter by event type (e.g. post.published) */
		event?: string;
		/** Filter by webhook configuration ID */
		webhookId?: string;
		/** Filter by stable webhook event ID */
		eventId?: string;
	};
	'webhookEndpoints.redeliver': {
		/** ID of the webhook subscription that delivered the event */
		webhookId: string;
		/** Stable event ID of the delivery to replay */
		eventId: string;
	};
	'webhookEndpoints.test': {
		/** ID of the webhook to test */
		webhookId: string;
		/** Send a sample payload of this event instead of `webhook.test`. The sample is marked with `test: true`. */
		event?:
			| 'post.scheduled'
			| 'post.pending_approval'
			| 'post.published'
			| 'post.failed'
			| 'post.partial'
			| 'post.cancelled'
			| 'post.recycled'
			| 'post.platform.published'
			| 'post.platform.failed'
			| 'post.platform.deleted'
			| 'post.tiktok.url_resolved'
			| 'post.external.created'
			| 'post.external.updated'
			| 'post.external.deleted'
			| 'account.connected'
			| 'account.disconnected'
			| 'account.permissions_changed'
			| 'account.ads.initial_sync_completed'
			| 'account.ads.sync_failed'
			| 'account.ads.sync_recovered'
			| 'account.rate_limited'
			| 'account.restricted'
			| 'account.recovered'
			| 'account.privacy_request'
			| 'calendar.event.created'
			| 'calendar.event.updated'
			| 'calendar.event.deleted'
			| 'email.sent'
			| 'email.opened'
			| 'email.link_clicked'
			| 'email.thread_replied'
			| 'email.send_failed'
			| 'email.bounced'
			| 'email.updated'
			| 'email.deleted'
			| 'file.created'
			| 'file.updated'
			| 'file.deleted'
			| 'file.picked'
			| 'contact.updated'
			| 'contact.deleted'
			| 'analytics.synced'
			| 'post.tracking_completed'
			| 'post.authenticity_changed'
			| 'message.received'
			| 'message.sent'
			| 'message.edited'
			| 'message.deleted'
			| 'message.delivered'
			| 'message.read'
			| 'message.played'
			| 'message.held'
			| 'message.failed'
			| 'reaction.received'
			| 'referral.received'
			| 'conversation.started'
			| 'conversation.control_changed'
			| 'contact.tag_added'
			| 'contact.tag_removed'
			| 'contact.field_changed'
			| 'sequence.enrolled'
			| 'sequence.exited'
			| 'workflow.run.started'
			| 'workflow.run.completed'
			| 'workflow.run.failed'
			| 'support.run.completed'
			| 'support.run.failed'
			| 'campaign_submission.received'
			| 'campaign_submission.flagged'
			| 'campaign_submission.pending_review'
			| 'campaign_submission.approved'
			| 'campaign_submission.rejected'
			| 'creator_campaign.budget_exhausted'
			| 'creator_campaign.closed'
			| 'campaign_payout.payable'
			| 'campaign_payout.settled'
			| 'campaign_payout.failed'
			| 'campaign_participant.joined'
			| 'campaign_participant.pending'
			| 'campaign_participant.approved'
			| 'campaign_participant.denied'
			| 'campaign_participant.suspended'
			| 'campaign_participant.removed'
			| 'campaign_draft.submitted'
			| 'campaign_draft.approved'
			| 'campaign_draft.revision_requested'
			| 'campaign_draft.rejected'
			| 'campaign_sample.requested'
			| 'campaign_sample.approved'
			| 'campaign_sample.shipped'
			| 'campaign_sample.declined'
			| 'call.received'
			| 'call.ended'
			| 'call.failed'
			| 'call.permission_request'
			| 'call.transcript_segment'
			| 'call.recording_ready'
			| 'comment.received'
			| 'mention.received'
			| 'review.new'
			| 'review.updated'
			| 'review.deleted'
			| 'review.restored'
			| 'ad.status_changed'
			| 'ad.created'
			| 'ad.updated'
			| 'campaign.created'
			| 'campaign.updated'
			| 'ad_set.created'
			| 'ad_set.updated'
			| 'ad.review.approved'
			| 'ad.review.rejected'
			| 'ad.delivery_issue'
			| 'campaign.budget.depleted'
			| 'ad_account.status_changed'
			| 'campaign.status_changed'
			| 'ad.video.processed'
			| 'ad_rule.triggered'
			| 'automation.check.completed'
			| 'automation.action.applied'
			| 'automation.action.failed'
			| 'automation.action.unknown'
			| 'automation.alert.opened'
			| 'automation.alert.escalated'
			| 'automation.alert.resolved'
			| 'lead.received'
			| 'conversion.received'
			| 'tracking_site.ready'
			| 'whatsapp.template.status_updated'
			| 'whatsapp.template.category_updated'
			| 'whatsapp.account.name_status_updated'
			| 'whatsapp.account.quality_updated'
			| 'whatsapp.account.status_updated'
			| 'whatsapp.account.alert_received'
			| 'whatsapp.contact.identity_changed'
			| 'whatsapp.number.activated'
			| 'whatsapp.number.declined'
			| 'whatsapp.number.action_required'
			| 'whatsapp.automatic_event'
			| 'whatsapp.number.verification_required'
			| 'whatsapp.number.suspended'
			| 'whatsapp.number.reactivated'
			| 'whatsapp.number.released'
			| 'whatsapp.number.kyc_submitted'
			| 'phone_number.stock_available'
			| 'sms.registration.action_required'
			| 'sms.registration.status_updated'
			| 'branded_calling.identity.status_updated'
			| 'branded_calling.identity.action_required'
			| 'branded_calling.number.status_updated'
			| 'rcs.agent.status_updated'
			| 'verification.approved'
			| 'verification.failed'
			| 'commerce.product.created'
			| 'commerce.product.updated'
			| 'commerce.product.deleted'
			| 'commerce.order.created'
			| 'commerce.order.updated'
			| 'commerce.order.refunded'
			| 'balance.low'
			| 'balance.empty'
			| 'balance.charged'
			| 'billing.publishing_blocked'
			| 'billing.publishing_unblocked'
			| 'notification.sent'
			| 'api.changelog.published';
	};
	'webhookEndpoints.update': {
		/** Webhook ID to update. Required unless the deprecated `_id` is sent instead. */
		webhookId?: string;
		/** Alias of webhookId, kept for existing callers */
		_id?: string;
		/** Webhook name (1-50 characters). Must be non-empty if provided. */
		name?: string;
		/** Webhook endpoint URL (must be a valid URL, whitespace trimmed). Must be a valid URL if provided. */
		url?: string;
		/** Secret key for HMAC-SHA256 signature verification */
		secret?: string;
		/** Events to subscribe to. Must contain at least one event if provided. */
		events?: Array<
			| 'post.scheduled'
			| 'post.pending_approval'
			| 'post.published'
			| 'post.failed'
			| 'post.partial'
			| 'post.cancelled'
			| 'post.recycled'
			| 'post.platform.published'
			| 'post.platform.failed'
			| 'post.platform.deleted'
			| 'post.tiktok.url_resolved'
			| 'post.external.created'
			| 'post.external.updated'
			| 'post.external.deleted'
			| 'account.connected'
			| 'account.disconnected'
			| 'account.permissions_changed'
			| 'account.ads.initial_sync_completed'
			| 'account.ads.sync_failed'
			| 'account.ads.sync_recovered'
			| 'account.restricted'
			| 'account.recovered'
			| 'analytics.synced'
			| 'post.tracking_completed'
			| 'post.authenticity_changed'
			| 'message.received'
			| 'conversation.started'
			| 'conversation.control_changed'
			| 'call.received'
			| 'call.ended'
			| 'call.failed'
			| 'call.permission_request'
			| 'call.transcript_segment'
			| 'call.recording_ready'
			| 'message.sent'
			| 'message.edited'
			| 'message.deleted'
			| 'message.delivered'
			| 'message.read'
			| 'message.played'
			| 'message.held'
			| 'message.failed'
			| 'reaction.received'
			| 'referral.received'
			| 'comment.received'
			| 'mention.received'
			| 'review.new'
			| 'review.updated'
			| 'review.deleted'
			| 'review.restored'
			| 'lead.received'
			| 'conversion.received'
			| 'tracking_site.ready'
			| 'ad.status_changed'
			| 'ad.created'
			| 'ad.updated'
			| 'campaign.created'
			| 'campaign.updated'
			| 'ad_set.created'
			| 'ad_set.updated'
			| 'ad.review.approved'
			| 'ad.review.rejected'
			| 'ad.delivery_issue'
			| 'campaign.budget.depleted'
			| 'ad_account.status_changed'
			| 'campaign.status_changed'
			| 'ad.video.processed'
			| 'ad_rule.triggered'
			| 'automation.check.completed'
			| 'automation.action.applied'
			| 'automation.action.failed'
			| 'automation.action.unknown'
			| 'automation.alert.opened'
			| 'automation.alert.escalated'
			| 'automation.alert.resolved'
			| 'whatsapp.template.status_updated'
			| 'whatsapp.template.category_updated'
			| 'whatsapp.account.name_status_updated'
			| 'whatsapp.account.quality_updated'
			| 'whatsapp.account.status_updated'
			| 'whatsapp.account.alert_received'
			| 'whatsapp.contact.identity_changed'
			| 'whatsapp.automatic_event'
			| 'whatsapp.number.activated'
			| 'whatsapp.number.declined'
			| 'whatsapp.number.action_required'
			| 'whatsapp.number.verification_required'
			| 'whatsapp.number.suspended'
			| 'whatsapp.number.reactivated'
			| 'whatsapp.number.released'
			| 'whatsapp.number.kyc_submitted'
			| 'phone_number.stock_available'
			| 'verification.approved'
			| 'verification.failed'
			| 'api.changelog.published'
			| 'sms.registration.action_required'
			| 'sms.registration.status_updated'
			| 'branded_calling.identity.status_updated'
			| 'branded_calling.identity.action_required'
			| 'branded_calling.number.status_updated'
			| 'rcs.agent.status_updated'
			| 'commerce.product.created'
			| 'commerce.product.updated'
			| 'commerce.product.deleted'
			| 'commerce.order.created'
			| 'commerce.order.updated'
			| 'commerce.order.refunded'
			| 'contact.tag_added'
			| 'contact.tag_removed'
			| 'contact.field_changed'
			| 'sequence.enrolled'
			| 'sequence.exited'
			| 'workflow.run.started'
			| 'workflow.run.completed'
			| 'workflow.run.failed'
			| 'support.run.completed'
			| 'support.run.failed'
			| 'campaign_submission.received'
			| 'campaign_submission.flagged'
			| 'campaign_submission.pending_review'
			| 'campaign_submission.approved'
			| 'campaign_submission.rejected'
			| 'creator_campaign.budget_exhausted'
			| 'creator_campaign.closed'
			| 'campaign_payout.payable'
			| 'campaign_payout.settled'
			| 'campaign_payout.failed'
			| 'campaign_participant.joined'
			| 'campaign_participant.suspended'
			| 'campaign_participant.removed'
			| 'balance.low'
			| 'balance.empty'
			| 'balance.charged'
			| 'billing.publishing_blocked'
			| 'billing.publishing_unblocked'
			| 'campaign_participant.pending'
			| 'campaign_participant.approved'
			| 'campaign_participant.denied'
			| 'campaign_draft.submitted'
			| 'campaign_draft.approved'
			| 'campaign_draft.revision_requested'
			| 'campaign_draft.rejected'
			| 'campaign_sample.requested'
			| 'campaign_sample.approved'
			| 'campaign_sample.shipped'
			| 'campaign_sample.declined'
			| 'notification.sent'
		>;
		/** Enable or disable webhook delivery */
		isActive?: boolean;
		/** Custom headers to include in webhook requests */
		customHeaders?: Record<string, string>;
		/** Replaces the subscription's denylist. - Send an empty array to clear it and receive every event in `events` again. - Omit the field to leave the current denylist untouched. - Applies to events emitted after the update; already-queued events can still deliver for up to five minutes after they… */
		disabledResourceGroups?: Array<
			| 'publishing'
			| 'engagement'
			| 'messages'
			| 'contacts'
			| 'analytics'
			| 'ads'
			| 'telephony'
			| 'accounts'
			| 'billing'
			| 'webhooks'
			| 'commerce'
			| 'creator_campaigns'
			| 'money'
			| 'calendar'
			| 'files'
		>;
		/** Replaces the subscription's profile allowlist. Applies to events emitted after the update. - Empty array: receive every profile again. - Omitted: the current list is left untouched. - Every id must be a profile in your team, otherwise the request fails with 404 `profile_not_found` and nothing… */
		profileIds?: Array<string>;
		/** Replaces the subscription's account allowlist. - Send an empty array to receive every account again. - Omit the field to leave the current list untouched. - Every id must be an account in your team, otherwise the request fails with 404 `account_not_found` and nothing changes. - Sending the… */
		accountIds?: Array<string>;
	} & ({ webhookId: string } | { _id: string });
};

export type ZernioOperationOutputs = {
	'accounts.get': {
		account?: ZernioListedAccount | null;
	};
	'accounts.getHealth': {
		accountId?: string | null;
		platform?: string | null;
		/** TikTok only. The TikTok integration the account is connected through: business (TikTok for Business, Accounts API) or developer (the original integration). Absent on other platforms. */
		integrationLane?: string | null;
		/** Google and Microsoft only: today's outbound mail allowance for the mailbox. */
		sendCap?: {
			/** Today's cap: the base cap, doubled after 14 days of sending with no spam signal. */
			limit?: number | null;
			/** The cap before doubling. */
			baseLimit?: number | null;
			doubled?: boolean | null;
			/** When the cap doubles if the mailbox sends every day from now on and raises no spam signal. Null once doubled, with a manual limit, and on IMAP. */
			doublesAt?: string | null;
			used?: number | null;
			resetsAt?: string | null;
		} | null;
		/** Google and Microsoft only: state of the provider change-notification subscriptions behind `message.received` and `calendar.event.*`. `pending` means a granted area has no live subscription yet (retried every 6 hours), `failed` that renewals keep failing (reconnect the account). */
		push?: string | null;
		/** Present while the email area cannot work. `status` is also `warning`, with the reason in `issues`. - `no_mailbox` (Microsoft): the login has no Exchange Online mailbox (no Exchange license, inactive, soft-deleted or on-premises). Mail and calendar requests answer 412 `mailbox_not_available`;… */
		mailbox?: {
			status?: string | null;
			reason?: string | null;
			message?: string | null;
			/** When the provider last answered that the mailbox is unavailable. */
			detectedAt?: string | null;
		} | null;
		/** Microsoft only: how mail sent from the user's own mail client reaches `message.sent`. `poll` while Microsoft will not give Zernio a working Sent Items subscription for this mailbox (read every 5 minutes), `push` otherwise. */
		sentItemsSync?: string | null;
		username?: string | null;
		displayName?: string | null;
		/** Overall health status */
		status?: string | null;
		tokenStatus?: {
			/** Whether the token is valid */
			valid?: boolean | null;
			expiresAt?: string | null;
			/** Human-readable time until expiry */
			expiresIn?: string | null;
			/** Whether token expires within 24 hours */
			needsRefresh?: boolean | null;
		} | null;
		permissions?: {
			posting?: Array<{
				scope?: string | null;
				granted?: boolean | null;
				required?: boolean | null;
			}> | null;
			analytics?: Array<{
				scope?: string | null;
				granted?: boolean | null;
				required?: boolean | null;
			}> | null;
			optional?: Array<{
				scope?: string | null;
				granted?: boolean | null;
				required?: boolean | null;
			}> | null;
			/** Whether the granted OAuth scopes allow posting. Scopes only: for WhatsApp, whether Meta lets the number send is `platformConnection.phoneStatus` and the overall `status`. */
			canPost?: boolean | null;
			canFetchAnalytics?: boolean | null;
			/** Whether analytics is in scope for this account at all (the platform offers analytics and it was requested at connect). False means canFetchAnalytics is not a problem to fix; true with canFetchAnalytics false means analytics needs a reconnect. */
			analyticsSupported?: boolean | null;
			missingRequired?: Array<string> | null;
			/** Present when the account connected with `scopes` or through your own OAuth app: each permission area the platform splits, as granted, missing or not_requested. An area never requested does not make the account unhealthy. */
			scopeAreas?: Record<string, string> | null;
		} | null;
		/** List of issues found */
		issues?: Array<string> | null;
		/** Actionable recommendations to fix issues */
		recommendations?: Array<string> | null;
		/** User id of the profile owner, not necessarily the team member who connected the account. */
		ownerUserId?: string | null;
		/** Why the connection is broken or its token refresh is failing, from the most recent current cause. Null when the connection is healthy, including when the account is unhealthy for another reason (analytics, messaging restriction, missing analytics scopes, Meta phone status), or when no cause is… */
		disconnectReason?: string | null;
		/** intentional: deliberately disconnected by the user or by Zernio (for example a plan downgrade), not a token failure. unintentional: token expired or revoked, or an auth failure. Null when disconnectReason is null. */
		disconnectionType?: string | null;
		/** When the earliest current stored cause was recorded (the start of the outage); for an intentional disconnect, when it was disconnected. Null when the connection is healthy, including when the account is unhealthy for another reason (analytics, messaging restriction, missing analytics scopes,… */
		unhealthySince?: string | null;
		providerError?: ZernioAuthProviderError | null;
		/** Absent on platforms without analytics sync. failing: several consecutive sync attempts failed. stalled: a sync was requested over 6 hours ago and never completed. never_synced: no sync has completed yet. Failing and stalled raise the account status to at least warning. */
		analyticsSync?: {
			status?: string | null;
			/** Last successful sync. Null when never synced or the latest attempt failed. */
			lastSyncedAt?: string | null;
		} | null;
		analyticsOff?: ZernioAnalyticsOff | null;
		/** Present on WhatsApp, Instagram and Facebook accounts. An active WhatsApp number with no inbound message or comment 24 hours after its latest connect gets an entry in issues, which never changes status. Null for accounts connected before tracking shipped, until their first inbound event or next… */
		inboundActivity?: ZernioInboundActivity | null;
		/** Set when the last 3 finished publishes failed with the same account-level error (suspended, restricted, a verification check, an expired login). The next successful publish or a reconnect clears it. While set, status is at least `warning`. Null when the account publishes normally. */
		publishingRestriction?: {
			reason?: string | null;
			/** The stored error message of the last failed publish. */
			message?: string | null;
			since?: string | null;
			lastFailedAt?: string | null;
			/** True while POST /v1/posts refuses publish-now posts to this account with 422 `account_restricted` (24 hours after the last failure). Scheduled posts are always accepted. */
			blocksPublishNow?: boolean | null;
		} | null;
		/** Observed from Meta's own errors on our sends, not a live probe. It lags reality by one message in each direction. - **Facebook/Instagram:** error subcodes 2534122, 1893063, 2534029. Set on the first refused send, cleared when a later send succeeds. - **WhatsApp:** Cloud API error codes 131042… */
		messagingRestriction?: {
			/** WhatsApp Cloud API error code. Null on Facebook and Instagram. */
			code?: number | null;
			/** Meta error subcode (Facebook and Instagram). Null on WhatsApp. */
			subcode?: number | null;
			message?: string | null;
			firstSeenAt?: string | null;
			lastSeenAt?: string | null;
			/** When held automation DMs are next retried. Null when nothing is held. */
			pausedUntil?: string | null;
		} | null;
		/** WhatsApp accounts only. Null when no request ran for the current connection, and on numbers that are not in coexistence. */
		coexistenceHistorySync?: ZernioCoexistenceHistorySync | null;
		/** WhatsApp accounts only. Live probe of the Meta link behind the channel, performed at request time (the same read as GET /v1/whatsapp/number-info). */
		platformConnection?: {
			/** `connected` = Meta served the channel object. `disconnected` = Meta refused to serve it (Graph error 100, subcode 33), which is how a phone-side coexistence disconnect surfaces. `unknown` = the live read failed for another reason (timeout, transient Meta error), not evidence either way. */
			status?: string | null;
			/** When this live probe ran (always the current request; never cached) */
			checkedAt?: string | null;
			/** Meta's own `status` field from the phone-number node (for example CONNECTED), when the object was readable. Anything other than CONNECTED adds an issue and raises `status` (BANNED: error, others: warning). */
			phoneStatus?: string | null;
			/** Set only when status is `disconnected` */
			metaError?: {
				/** Meta Graph error code (100) */
				code?: number | null;
				/** Meta Graph error subcode (33) */
				subcode?: number | null;
				message?: string | null;
			} | null;
			/** From the phone number's Meta health_status, overridden to `false` when subscribing the number's WhatsApp Business Account to Zernio's webhooks failed at connect. - `false`: Meta says Zernio is not subscribed to the message webhook for this number, or the subscribe failed when the number was… */
			inboundWebhookSubscribed?: boolean | null;
			/** `true` when Meta routes this number through a WhatsApp Business Account Zernio cannot access (another provider took it): incoming messages and delivery updates go there, and only reconnecting the number in Zernio restores them. Raises `status` to `error`. */
			movedToAnotherProvider?: boolean | null;
			/** Top-level `can_send_message` from the phone number's Meta health_status: `AVAILABLE`, `LIMITED` or `BLOCKED`. `BLOCKED` adds an issue and raises `status` to at least `warning`. `null` when Meta did not report it. */
			canSendMessage?: string | null;
			/** The reasons on health_status entities that are not `AVAILABLE`. `null` when the read failed. - One item per Meta error, with calling-only signals (138024, 138025) removed. - A `LIMITED` entity also gets one item per line of its `additional_info`, where Meta writes most reasons for a limit (for… */
			messagingBlockers?: Array<{
				/** Meta entity the reason is on (for example PHONE_NUMBER, WABA, BUSINESS) */
				entityType?: string | null;
				/** That entity's state (LIMITED or BLOCKED) */
				canSendMessage?: string | null;
				/** Meta error code. `null` for an `additional_info` line. */
				code?: number | null;
				/** Meta's error description, or the `additional_info` line as Meta wrote it */
				description?: string | null;
				/** Meta's suggested fix, when it gives one */
				possibleSolution?: string | null;
			}> | null;
		} | null;
		/** LINE accounts only. Live read of the channel's webhook settings at LINE, performed at request time. Absent while the account is inactive or needs reconnecting. */
		lineWebhook?: {
			/** `false`: Webhooks are turned off in LINE Official Account Manager (LINE Developers Console: Use webhook), so LINE sends no messages to Zernio; turn it on in Settings > Response settings. `null`: LINE could not be read, not evidence either way. */
			active?: boolean | null;
			/** Where the channel's webhook URL points. - `zernio`: the URL Zernio set for this account. - `another_zernio_account`: another Zernio account connected to the same channel, which receives its events instead. - `other`: another integration's URL (reconnect the account to point it back). -… */
			destination?: string | null;
			/** When this live read ran (always the current request; never cached) */
			checkedAt?: string | null;
		} | null;
	};
	'accounts.list': ZernioAccountsListResponse;
	'accounts.listHealth': {
		summary?: {
			/** Total number of accounts */
			total?: number | null;
			/** Number of healthy accounts */
			healthy?: number | null;
			/** Number of accounts with warnings */
			warning?: number | null;
			/** Number of accounts with errors */
			error?: number | null;
			/** Number of accounts needing reconnection */
			needsReconnect?: number | null;
		} | null;
		accounts?: Array<{
			accountId?: string | null;
			platform?: string | null;
			username?: string | null;
			displayName?: string | null;
			profileId?: string | null;
			status?: string | null;
			canPost?: boolean | null;
			canFetchAnalytics?: boolean | null;
			/** Whether analytics is in scope for this account at all (the platform offers analytics and it was requested at connect). False means canFetchAnalytics is not a problem to fix; true with canFetchAnalytics false means analytics needs a reconnect. */
			analyticsSupported?: boolean | null;
			/** Present when the account connected with `scopes` or through your own OAuth app: each permission area the platform splits, as granted, missing or not_requested. An area never requested does not make the account unhealthy. */
			scopeAreas?: Record<string, string> | null;
			tokenValid?: boolean | null;
			tokenExpiresAt?: string | null;
			/** True when the token is expired or revoked, permissions are missing, the account is inactive, or the platform rejected its stored credentials (the same flag the account listing reports as needsReconnection). */
			needsReconnect?: boolean | null;
			issues?: Array<string> | null;
			/** User id of the profile owner, not necessarily the team member who connected the account. */
			ownerUserId?: string | null;
			/** Why the connection is broken or its token refresh is failing, from the most recent current cause. Null when the connection is healthy, including when the account is unhealthy for another reason (analytics, messaging restriction, missing analytics scopes), or when no cause is stored. */
			disconnectReason?: string | null;
			/** intentional: deliberately disconnected by the user or by Zernio (for example a plan downgrade), not a token failure. unintentional: token expired or revoked, or an auth failure. Null when disconnectReason is null. */
			disconnectionType?: string | null;
			/** When the earliest current stored cause was recorded (the start of the outage); for an intentional disconnect, when it was disconnected. Null when the connection is healthy, including when the account is unhealthy for another reason (analytics, messaging restriction, missing analytics scopes), or… */
			unhealthySince?: string | null;
			providerError?: ZernioAuthProviderError | null;
			/** Absent on platforms without analytics sync. failing: several consecutive sync attempts failed. stalled: a sync was requested over 6 hours ago and never completed. never_synced: no sync has completed yet. Failing and stalled raise the account status to at least warning. */
			analyticsSync?: {
				status?: string | null;
				/** Last successful sync. Null when never synced or the latest attempt failed. */
				lastSyncedAt?: string | null;
			} | null;
			analyticsOff?: ZernioAnalyticsOff | null;
			/** Present on WhatsApp, Instagram and Facebook accounts. An active WhatsApp number with no inbound message or comment 24 hours after its latest connect gets an entry in issues, which never changes status. Null for accounts connected before tracking shipped, until their first inbound event or next… */
			inboundActivity?: ZernioInboundActivity | null;
			/** WhatsApp accounts only. On `already_synced` an entry with the steps for a new import is added to `issues`, which never changes status. Null when no request ran for the current connection, and on numbers that are not in coexistence. */
			coexistenceHistorySync?: ZernioCoexistenceHistorySync | null;
			/** Set when the last 3 finished publishes failed with the same account-level error (suspended, restricted, a verification check, an expired login). The next successful publish or a reconnect clears it. While set, status is at least `warning`. Null when the account publishes normally. */
			publishingRestriction?: {
				reason?: string | null;
				/** The stored error message of the last failed publish. */
				message?: string | null;
				since?: string | null;
				lastFailedAt?: string | null;
				/** True while POST /v1/posts refuses publish-now posts to this account with 422 `account_restricted` (24 hours after the last failure). Scheduled posts are always accepted. */
				blocksPublishNow?: boolean | null;
			} | null;
			/** Observed from Meta's own errors on our sends, not a live probe. It lags reality by one message in each direction. - Facebook/Instagram: error subcodes 2534122, 1893063, 2534029. Set on the first refused send, cleared when a later send succeeds. - WhatsApp: Cloud API error codes 131042 (payment… */
			messagingRestriction?: {
				/** WhatsApp Cloud API error code. Null on Facebook and Instagram. */
				code?: number | null;
				/** Meta error subcode (Facebook and Instagram). Null on WhatsApp. */
				subcode?: number | null;
				message?: string | null;
				firstSeenAt?: string | null;
				lastSeenAt?: string | null;
				/** When held automation DMs are next retried. Null when nothing is held. */
				pausedUntil?: string | null;
			} | null;
		}> | null;
	};
	'accounts.listPosts': {
		status?: string | null;
		posts?: Array<{
			/** The platform's own post id (the video ID on YouTube) */
			id?: string | null;
			platform?: string | null;
			/** Caption or title, empty string when the post has no text */
			message?: string | null;
			createdTime?: string | null;
			/** Public URL of the post on the platform */
			permalink?: string | null;
			/** Thumbnail or media URL */
			picture?: string | null;
			mediaType?: string | null;
			commentCount?: number | null;
			likeCount?: number | null;
			/** Facebook and LinkedIn only */
			reactionCount?: number | null;
			shareCount?: number | null;
			/** Bluesky content id, required to reply to the post */
			cid?: string | null;
			/** Reddit only */
			subreddit?: string | null;
			/** Pinterest only: native Pin title */
			title?: string | null;
			/** Pinterest only: full native Pin description (Pinterest caps it at 800 characters) */
			description?: string | null;
			/** Pinterest only: destination URL of the Pin, not the Pin page (see permalink) */
			link?: string | null;
			/** Pinterest only: id of the board holding the Pin */
			boardId?: string | null;
			/** Pinterest only: username of the board owner */
			boardOwnerUsername?: string | null;
			/** Pinterest: true when the account created the Pin, false when it saved it from another user. Facebook: false for a collab post by another Page. Absent when the platform does not report it. */
			isOwner?: boolean | null;
		}> | null;
		pagination?: {
			/** True when older posts remain. */
			hasMore?: boolean | null;
			/** Send back as `cursor` for the next page; null on the last page. */
			nextCursor?: string | null;
		} | null;
		lastUpdated?: string | null;
	};
	'media.prepare': {
		target?: string | null;
		/** URL to publish: the prepared file, or the input URL when nothing needed to change. */
		url?: string | null;
		/** Whether the media was processed. */
		changed?: boolean | null;
		mediaType?: string | null;
		/** Input size in bytes, null when the host does not report it. */
		originalSize?: number | null;
		/** Size of the returned file in bytes. */
		outputSize?: number | null;
	};
	'media.presign': {
		/** Presigned URL to PUT your file to (expires in 1 hour) */
		uploadUrl?: string | null;
		/** Public URL where the file will be accessible after upload */
		publicUrl?: string | null;
		/** Storage key/path of the file */
		key?: string | null;
		/** Seconds until the presigned uploadUrl expires (always 3600) */
		expiresIn?: number | null;
	};
	'media.upload': {
		/** Publicly accessible URL for the uploaded file */
		url?: string | null;
		/** Generated unique filename */
		filename?: string | null;
		/** MIME type of the file */
		contentType?: string | null;
		/** File size in bytes */
		size?: number | null;
	};
	'posts.bulkUpload': ZernioBulkUploadResult;
	'posts.create':
		| (ZernioTikTokDryRunVerdict | ZernioPostCreateResponse)
		| ZernioPostCreateResponse
		| ZernioPostPublishIncompleteResponse;
	'posts.delete': ZernioPostDeleteResponse;
	'posts.editPublished': {
		success?: boolean | null;
		/** The platform post ID after the edit. X assigns a new ID; every other platform returns the original ID unchanged. */
		id?: string | null;
		/** URL of the edited post */
		url?: string | null;
		message?: string | null;
	};
	'posts.get': ZernioPostGetResponse;
	'posts.getAuthenticity': ZernioPostAuthenticity;
	'posts.list': ZernioPostsListResponse;
	'posts.listExternal': {
		posts?: Array<
			ZernioExternalPostSummary & {
				/** Zernio id of the synced post. */
				_id?: string | null;
				/** True when the team does not retain content, so `content` is null. */
				contentNotRetained?: boolean | null;
			}
		> | null;
		pagination?: ZernioPagination | null;
	};
	'posts.pin': ZernioPinPostResponse;
	'posts.retry': ZernioPostRetryResponse | ZernioPostPublishIncompleteResponse;
	'posts.review': ZernioPostGetResponse;
	'posts.setCommentsEnabled': ZernioSetPostCommentsEnabledResponse;
	'posts.syncExternal': {
		synced?: {
			/** Posts returned by the platform listing during the on-demand sync */
			postsFound?: number | null;
			/** Stored records this call wrote: new posts and posts whose metadata changed. On LinkedIn personal profiles and the X fallback sync, posts whose metrics were refreshed are counted too. */
			postsSynced?: number | null;
			/** True when the account was synced within the debounce window and no live fetch ran. */
			skipped?: boolean | null;
		} | null;
		/** Present only when a locator (`url`/`postId`) was provided: whether the post was found. */
		found?: boolean | null;
		/** The matched external post, or null when not found. Present only when a locator was provided. */
		post?: ZernioExternalPostSummary | null;
		/** The account's recent external posts. Present only when no locator was provided. */
		posts?: Array<ZernioExternalPostSummary> | null;
	};
	'posts.unpin': ZernioPinPostResponse;
	'posts.unpublish': {
		success?: boolean | null;
		message?: string | null;
	};
	'posts.update':
		| ZernioPostUpdateResponse
		| ZernioPostPublishIncompleteResponse;
	'posts.updateMetadata': {
		success?: boolean | null;
		message?: string | null;
		/** Only present in direct video ID mode */
		videoId?: string | null;
		updatedFields?: Array<string> | null;
	};
	'profiles.create': ZernioProfileCreateResponse;
	'profiles.delete': ZernioProfileDeleteResponse;
	'profiles.get': ZernioProfileGetResponse;
	'profiles.limits': ZernioProfileCallLimitsResponse;
	'profiles.list': ZernioProfilesListResponse;
	'profiles.update': ZernioProfileUpdateResponse;
	'queue.create': {
		success?: boolean | null;
		schedule?: ZernioQueueSchedule | null;
		nextSlots?: Array<string> | null;
	};
	'queue.delete': ZernioQueueDeleteResponse;
	'queue.list':
		| ZernioQueueSlotsResponse
		| {
				queues?: Array<ZernioQueueSchedule> | null;
				count?: number | null;
		  };
	'queue.nextSlot': ZernioQueueNextSlotResponse;
	'queue.preview': ZernioQueuePreviewResponse;
	'queue.update': ZernioQueueUpdateResponse;
	'validation.media': {
		valid?: boolean | null;
		url?: string | null;
		/** Error message if valid is false */
		error?: string | null;
		/** Stable reason when valid is false. MEDIA_UNDECODABLE: the bytes are not a valid image, video or PDF. MEDIA_URL_UNREACHABLE: HTTP error, timeout, network failure, or a web page served instead of the file. MEDIA_URL_NOT_ALLOWED: not a public HTTP(S) URL. */
		code?: string | null;
		/** Content-Type header the server sent (may disagree with the detected format) */
		contentType?: string | null;
		/** File size in bytes */
		size?: number | null;
		sizeFormatted?: string | null;
		/** Detected from the file bytes */
		type?: string | null;
		/** Detected format (jpeg, png, webp, gif, heif, mp4, mov, webm, pdf, ...) */
		format?: string | null;
		/** Image width in pixels (images only) */
		width?: number | null;
		/** Image height in pixels (images only) */
		height?: number | null;
		/** How deeply the content was verified. decoded: every pixel decoded. header: file signature and header verified (videos, PDFs, HEIC/AVIF, images over 32 MB). */
		inspection?: string | null;
		/** Per-platform size limit comparison (only present when size and type are known) */
		platformLimits?: Record<
			string,
			{
				/** Platform size limit in bytes */
				limit?: number | null;
				limitFormatted?: string | null;
				withinLimit?: boolean | null;
			}
		> | null;
	};
	'validation.post':
		| {
				valid?: boolean | null;
				message?: string | null;
				warnings?: Array<{
					platform?: string | null;
					warning?: string | null;
				}> | null;
		  }
		| {
				valid?: boolean | null;
				errors?: Array<{
					platform?: string | null;
					error?: string | null;
					/** Present on media errors. MEDIA_UNDECODABLE means the bytes at the URL are not a valid image, video or PDF. */
					code?: string | null;
				}> | null;
				warnings?: Array<{
					platform?: string | null;
					warning?: string | null;
				}> | null;
		  };
	'validation.postLength': {
		text?: string | null;
		platforms?: Record<
			string,
			{
				/** Character count for this platform */
				count?: number | null;
				/** Maximum allowed characters */
				limit?: number | null;
				/** Whether the text is within the limit */
				valid?: boolean | null;
			}
		> | null;
	};
	'validation.subreddit':
		| {
				exists?: boolean | null;
				subreddit?: {
					name?: string | null;
					title?: string | null;
					description?: string | null;
					subscribers?: number | null;
					isNSFW?: boolean | null;
					type?: string | null;
					allowImages?: boolean | null;
					allowVideos?: boolean | null;
				} | null;
		  }
		| {
				exists?: boolean | null;
				error?: string | null;
		  };
	'webhookEndpoints.create': {
		success?: boolean | null;
		webhook?: ZernioWebhook | null;
	};
	'webhookEndpoints.delete': {
		success?: boolean | null;
	};
	'webhookEndpoints.list': {
		webhooks?: Array<ZernioWebhook> | null;
	};
	'webhookEndpoints.logs': {
		logs?: Array<ZernioWebhookLog> | null;
		pagination?: {
			/** Total number of matching logs */
			total?: number | null;
			/** Maximum number of logs returned per page */
			limit?: number | null;
			/** Number of logs skipped */
			skip?: number | null;
			/** Total number of pages */
			pages?: number | null;
			/** Whether more logs are available beyond this page */
			hasMore?: boolean | null;
		} | null;
	};
	'webhookEndpoints.redeliver': {
		success?: boolean | null;
		message?: string | null;
	};
	'webhookEndpoints.test': {
		success?: boolean | null;
		message?: string | null;
	};
	'webhookEndpoints.update': {
		success?: boolean | null;
		webhook?: ZernioWebhook | null;
	};
};
