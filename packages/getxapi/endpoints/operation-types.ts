// Generated from Getxapi's OpenAPI spec (https://docs.getxapi.com/openapi.json,
// fetched 2026-12-12); getxapi-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type GetxapiJsonValue =
	| null
	| boolean
	| number
	| string
	| GetxapiJsonValue[]
	| { [key: string]: GetxapiJsonValue | undefined };

export const GETXAPI_OPERATION_IDS = [
	'account.get',
	'account.listPayments',
	'articles.get',
	'communities.get',
	'feedback.get',
	'feedback.list',
	'feedback.send',
	'lists.listMembers',
	'monitors.create',
	'monitors.delete',
	'monitors.getHealth',
	'monitors.list',
	'monitors.update',
	'posts.get',
	'posts.getMany',
	'posts.getThread',
	'posts.listReplies',
	'posts.listReposters',
	'posts.search',
	'posts.searchSuccessful',
	'spaces.get',
	'trends.list',
	'trends.listLocations',
	'users.checkRelationship',
	'users.get',
	'users.getAbout',
	'users.getById',
	'users.getMany',
	'users.getStatus',
	'users.listAffiliates',
	'users.listExpandedPosts',
	'users.listFollowers',
	'users.listFollowersWithMessaging',
	'users.listFollowing',
	'users.listFollowingWithMessaging',
	'users.listMedia',
	'users.listMentions',
	'users.listPosts',
	'users.listPostsAndReplies',
	'users.listVerifiedFollowers',
	'users.search',
	'webhooks.delete',
	'webhooks.list',
	'webhooks.sendTest',
] as const;

export type GetxapiOperationId = (typeof GETXAPI_OPERATION_IDS)[number];

export type GetxapiAccountInfoResponse = {
	/** Account email. */
	email?: string | null;
	/** Account name. */
	name?: string | null;
	/** Permanent top-up wallet balance in USD. Never expires. */
	credits_remaining?: number | null;
	/** Total credits spent ($). */
	credits_used?: number | null;
	/** Total API calls made. */
	total_requests?: number | null;
	/** Account registration date (ISO 8601). */
	created_at?: string | null;
	/** Active subscription plan id, or null when there is no plan. */
	plan_name?: string | null;
	/** OPENING plan-credit balance for the current cycle. A renewal stacks unused credits under the new grant, so this can exceed the plan's advertised allowance; plan_credits_total - plan_credits_remaining is spend this cycle. */
	plan_credits_total?: number | null;
	/** Plan credits left this cycle, in USD. Spent BEFORE the wallet. */
	plan_credits_remaining?: number | null;
	/** Date the plan credits lapse. Null when there is no plan. */
	plan_credits_expires_at?: string | null;
	/** True when plan credits are past expiry and no longer spendable. */
	plan_credits_expired?: boolean | null;
	/** credits_remaining plus UNEXPIRED plan_credits_remaining — what can actually be spent right now. */
	balance_total?: number | null;
};

export type GetxapiAdvancedSearchResponse = GetxapiPaginationMeta & {
	query?: string | null;
	tweet_count?: number | null;
	tweets?: Array<GetxapiTweet> | null;
};

export type GetxapiArticle = {
	id?: string | null;
	author?: GetxapiTweetAuthor | null;
	replyCount?: number | null;
	likeCount?: number | null;
	quoteCount?: number | null;
	viewCount?: number | null;
	createdAt?: string | null;
	title?: string | null;
	preview_text?: string | null;
	cover_media_img_url?: string | null;
	contents?: Array<GetxapiArticleContentBlock> | null;
	/** Wrapper tweet ID. Only returned on owner-only reads (when called with `article_id` + `auth_token`). `null` if the article is a draft. */
	tweet_id?: string | null;
	/** Article state. Only returned on owner-only reads (when called with `article_id` + `auth_token`). */
	lifecycle?: string | null;
};

/** Rich text block within an article. Type varies. */
export type GetxapiArticleContentBlock = {
	type?: string | null;
	text?: string | null;
	/** Image URL, for `image` blocks. */
	url?: string | null;
	width?: number | null;
	height?: number | null;
	inlineStyleRanges?: Array<GetxapiArticleInlineStyleRange> | null;
};

export type GetxapiArticleInlineStyleRange = {
	length?: number | null;
	offset?: number | null;
	style?: string | null;
};

export type GetxapiArticleResponse = {
	status?: string | null;
	msg?: string | null;
	article?: GetxapiArticle | null;
};

export type GetxapiCheckFollowRelationshipResponse = {
	status?: string | null;
	msg?: string | null;
	data?: {
		sourceUserName?: string | null;
		targetUserName?: string | null;
		sourceFollowsTarget?: boolean | null;
		targetFollowsSource?: boolean | null;
		canDm?: boolean | null;
		/** true/false when authenticated as the source account; null (unknown) otherwise. */
		blocking?: boolean | null;
		/** true/false when authenticated as the source account; null (unknown) otherwise. */
		blockedBy?: boolean | null;
		/** true/false when authenticated as the source account; null (unknown) otherwise. */
		muting?: boolean | null;
		/** Present only when blocking/blockedBy/muting are null; explains how to obtain them. */
		note?: string | null;
	} | null;
};

/** Tweet entities — pre-parsed hashtags, symbols, timestamps, URLs, and mentions. Every `indices` pair points into the `text` returned with the post (t.co links already expanded). */
export type GetxapiEntities = {
	hashtags?: Array<Record<string, GetxapiJsonValue>> | null;
	symbols?: Array<Record<string, GetxapiJsonValue>> | null;
	timestamps?: Array<Record<string, GetxapiJsonValue>> | null;
	urls?: Array<GetxapiEntityUrl> | null;
	user_mentions?: Array<GetxapiEntityUserMention> | null;
	media?: Array<GetxapiEntityMedia> | null;
};

/** Where a media attachment sits in `text`: the t.co placeholder x.com hides at the end of a post. */
export type GetxapiEntityMedia = {
	id_str?: string | null;
	media_key?: string | null;
	/** `photo`, `video` or `animated_gif`. */
	type?: string | null;
	/** The t.co link in `text`. */
	url?: string | null;
	display_url?: string | null;
	expanded_url?: string | null;
	media_url_https?: string | null;
	/** [start, end) offsets into the returned `text`, in Unicode code points (as X does, not UTF-16 units). Empty when the entity is not part of `text` (e.g. the leading @reply that X leaves out of a long post). */
	indices?: Array<number> | null;
};

export type GetxapiEntityUrl = {
	url?: string | null;
	expanded_url?: string | null;
	display_url?: string | null;
	/** [start, end) offsets into the returned `text`, in Unicode code points (as X does, not UTF-16 units). Empty when the entity is not part of `text` (e.g. the leading @reply that X leaves out of a long post). */
	indices?: Array<number> | null;
};

export type GetxapiEntityUserMention = {
	id_str?: string | null;
	/** [start, end) offsets into the returned `text`, in Unicode code points (as X does, not UTF-16 units). Empty when the entity is not part of `text` (e.g. the leading @reply that X leaves out of a long post). */
	indices?: Array<number> | null;
	name?: string | null;
	screen_name?: string | null;
};

export type GetxapiFeedbackCreatedResponse = {
	/** Report id. GET /feedback lists it too if you lose it. */
	id?: string | null;
	/** Always `new` on creation. */
	status?: string | null;
	created_at?: string | null;
	/** Screenshots stored with the report: type and size only. The files themselves are private. */
	attachments?: Array<{
		content_type?: string | null;
		bytes?: number | null;
	}> | null;
};

export type GetxapiFeedbackListResponse = {
	count?: number | null;
	feedback?: Array<GetxapiFeedbackStatusResponse> | null;
};

export type GetxapiFeedbackStatusResponse = {
	id?: string | null;
	type?: string | null;
	title?: string | null;
	area?: string | null;
	/** `new`: received, not yet read. `triaged`: read and on the list. `shipped`: done, live. `declined`: not doing this one, see `response`. */
	status?: string | null;
	/** A short note from us, when there is something worth saying. */
	response?: string | null;
	created_at?: string | null;
	/** Last time the status or response changed. */
	updated_at?: string | null;
	/** Screenshots stored with the report: type and size only. The files themselves are private. */
	attachments?: Array<{
		content_type?: string | null;
		bytes?: number | null;
	}> | null;
};

export type GetxapiFollowersResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	user_count?: number | null;
	followers?: Array<GetxapiUser> | null;
};

export type GetxapiFollowingResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	user_count?: number | null;
	following?: Array<GetxapiUser> | null;
};

export type GetxapiListMembersResponse = GetxapiPaginationMeta & {
	listId?: string | null;
	user_count?: number | null;
	members?: Array<GetxapiUser> | null;
};

/** Media item attached to a tweet. */
export type GetxapiMedia = {
	/** Media type, e.g. `photo`, `video`, `animated_gif`. */
	type?: string | null;
	/** Media URL (image or video poster). */
	url?: string | null;
	/** Expanded URL on x.com/twitter.com. */
	expanded_url?: string | null;
	/** mp4 URL for videos and GIFs (animated_gif), else null. */
	video_url?: string | null;
	/** Media id. */
	id?: string | null;
	media_key?: string | null;
	/** The t.co link for this media in the post text. */
	short_url?: string | null;
	display_url?: string | null;
	/** Original width in pixels. */
	width?: number | null;
	/** Original height in pixels. */
	height?: number | null;
	/** Size variants (`thumb`, `small`, `medium`, `large`). */
	sizes?: Record<
		string,
		{
			w?: number | null;
			h?: number | null;
			resize?: string | null;
		}
	> | null;
	alt_text?: string | null;
	/** Videos and GIFs only: every variant with bitrate and content type, and the duration. */
	video_info?: {
		aspect_ratio?: Array<number> | null;
		duration_millis?: number | null;
		variants?: Array<{
			content_type?: string | null;
			bitrate?: number | null;
			url?: string | null;
		}> | null;
	} | null;
	/** [start, end) offsets into the returned `text`, in Unicode code points (as X does, not UTF-16 units). Empty when the entity is not part of `text` (e.g. the leading @reply that X leaves out of a long post). */
	indices?: Array<number> | null;
};

/** Standard cursor pagination fields. */
export type GetxapiPaginationMeta = {
	/** Whether another page exists. */
	has_more?: boolean | null;
	/** Cursor to pass as `cursor` on the next request. `null` when `has_more` is false. */
	next_cursor?: string | null;
};

export type GetxapiPayment = {
	/** Payment amount ($). */
	amount?: number | null;
	/** Permanent WALLET credits added. Always 0 on plan payments — a plan grants plan credits instead. */
	credits_added?: number | null;
	/** Payment status. Only `completed` grants anything: `pending` is a checkout awaiting payment (crypto creates the row up front), `partial` an underpayment, and `expired`/`failed`/`refunded` are terminal without credit. */
	status?: string | null;
	/** Payment date (ISO 8601). */
	created_at?: string | null;
	/** topup adds wallet credits; plan grants expiring plan credits; monitoring buys monitor slots. */
	type?: string | null;
	/** Plan id for plan and monitoring payments, else null. */
	plan?: string | null;
	/** Expiring PLAN credits granted, including any crypto bonus. Null when the payment did not complete, and on top-ups. */
	plan_credits_added?: number | null;
	/** True when plan_credits_added was derived from the plan tier rather than recorded at activation. Derived figures reflect current plan pricing. */
	plan_credits_added_estimated?: boolean | null;
};

export type GetxapiPaymentHistoryResponse = {
	payments?: Array<GetxapiPayment> | null;
};

/** The quoted post, with the same fields as a top-level post. `user` is kept for older integrations. A quoted post that is deleted or hidden comes back as `{ id, text: null, unavailable: true }`. */
export type GetxapiQuotedTweet = GetxapiTweet & {
	user?: GetxapiQuotedTweetUser | null;
	unavailable?: boolean | null;
};

export type GetxapiQuotedTweetUser = {
	name?: string | null;
	screen_name?: string | null;
};

export type GetxapiRetweetersResponse = GetxapiPaginationMeta & {
	tweetId?: string | null;
	user_count?: number | null;
	users?: Array<GetxapiUser> | null;
};

export type GetxapiSpaceInfoResponse = {
	status?: string | null;
	msg?: string | null;
	data?: {
		space_id?: string | null;
		title?: string | null;
		/** Running | Ended | NotStarted | TimedOut (ended by timing out; treat like Ended) */
		state?: string | null;
		host_username?: string | null;
		host_name?: string | null;
		started_at?: string | null;
		ended_at?: string | null;
		is_live?: boolean | null;
		is_replay_available?: boolean | null;
		total_live_listeners?: number | null;
		total_replay_watched?: number | null;
		/** Whether the Space's audio can be downloaded right now (true when Running, or Ended with replay enabled by the host). */
		downloadable?: boolean | null;
	} | null;
};

export type GetxapiTrendLocationsResponse = {
	status?: string | null;
	count?: number | null;
	locations?: Array<{
		woeid?: number | null;
		name?: string | null;
		country?: string | null;
		country_code?: string | null;
		type?: string | null;
	}> | null;
};

export type GetxapiTrendsResponse = {
	status?: string | null;
	woeid?: number | null;
	location?: string | null;
	as_of?: string | null;
	trends_count?: number | null;
	trends?: Array<{
		rank?: number | null;
		name?: string | null;
		is_hashtag?: boolean | null;
		tweet_volume?: number | null;
		query?: string | null;
		search_url?: string | null;
		promoted?: boolean | null;
	}> | null;
};

/** Tweet object returned by scraping endpoints. */
export type GetxapiTweet = {
	type?: string | null;
	/** Tweet ID (snowflake). */
	id?: string | null;
	/** Canonical x.com URL. */
	url?: string | null;
	/** Canonical twitter.com URL. */
	twitterUrl?: string | null;
	/** Tweet text with `t.co` links already replaced by `expanded_url`. */
	text?: string | null;
	/** [start, end) of the part of `text` x.com displays (no leading @replies, no trailing media link), in code points. */
	display_text_range?: Array<number> | null;
	/** Client name (e.g. `Twitter for iPhone`). X no longer sends this for original posts, so it is usually null; on a repost it names the app used to repost. */
	source?: string | null;
	retweetCount?: number | null;
	replyCount?: number | null;
	likeCount?: number | null;
	quoteCount?: number | null;
	viewCount?: number | null;
	bookmarkCount?: number | null;
	/** RFC date string. */
	createdAt?: string | null;
	/** Language code. */
	lang?: string | null;
	isReply?: boolean | null;
	inReplyToId?: string | null;
	inReplyToUserId?: string | null;
	/** Handle of the user being replied to. */
	inReplyToUsername?: string | null;
	conversationId?: string | null;
	media?: Array<GetxapiMedia> | null;
	entities?: GetxapiEntities | null;
	/** Link preview shown under the post, or null. */
	card?: {
		/** Card type, e.g. summary_large_image. */
		name?: string | null;
		url?: string | null;
		title?: string | null;
		description?: string | null;
		domain?: string | null;
		image?: string | null;
	} | null;
	/** The post's poll, or null. */
	poll?: {
		options?: Array<{
			position?: number | null;
			label?: string | null;
			votes?: number | null;
		}> | null;
		totalVotes?: number | null;
		/** ISO 8601 */
		endsAt?: string | null;
		isFinal?: boolean | null;
		durationMinutes?: number | null;
		lastUpdatedAt?: string | null;
	} | null;
	author?: GetxapiTweetAuthor | null;
	quoted_tweet?: GetxapiQuotedTweet | null;
	/** For a repost, the original post with all the same fields. */
	retweeted_tweet?: GetxapiTweet | null;
};

/** Rich author object embedded inside tweets. */
export type GetxapiTweetAuthor = {
	type?: string | null;
	userName?: string | null;
	/** The user's x.com profile link. Their declared website is `website`. */
	url?: string | null;
	twitterUrl?: string | null;
	id?: string | null;
	name?: string | null;
	isVerified?: boolean | null;
	isBlueVerified?: boolean | null;
	verifiedType?: string | null;
	profilePicture?: string | null;
	coverPicture?: string | null;
	description?: string | null;
	location?: string | null;
	followers?: number | null;
	following?: number | null;
	/** Number of posts the author has made (same as `tweets` in follower and repost lists). */
	tweets?: number | null;
	/** Number of public lists the author is on. */
	listed?: number | null;
	/** Posts the user has liked. */
	favouritesCount?: number | null;
	statusesCount?: number | null;
	mediaCount?: number | null;
	canDm?: boolean | null;
	createdAt?: string | null;
	pinnedTweetIds?: Array<string> | null;
	/** The website the user set on their profile (t.co expanded), or null. */
	website?: string | null;
	protected?: boolean | null;
};

export type GetxapiTweetBatchResponse = {
	status?: string | null;
	msg?: string | null;
	data?: {
		/** Found tweets, in request order. Same fields as tweet/detail. */
		tweets?: Array<GetxapiTweet> | null;
		/** Requested ids that could not be returned (deleted, protected, suspended author, or never existed). */
		not_found?: Array<string> | null;
	} | null;
};

export type GetxapiTweetDetailResponse = {
	status?: string | null;
	msg?: string | null;
	data?: GetxapiTweet | null;
};

export type GetxapiTweetRepliesResponse = GetxapiPaginationMeta & {
	tweetId?: string | null;
	reply_count?: number | null;
	replies?: Array<GetxapiTweet> | null;
};

export type GetxapiTweetThreadResponse = {
	conversationId?: string | null;
	author?: GetxapiTweetAuthor | null;
	thread_length?: number | null;
	/** False only when the internal pagination cap is reached before all replies are scanned. */
	complete?: boolean | null;
	tweets?: Array<GetxapiTweet> | null;
};

/** Simpler user object returned by list/search endpoints. */
export type GetxapiUser = {
	type?: string | null;
	id?: string | null;
	userName?: string | null;
	name?: string | null;
	url?: string | null;
	isVerified?: boolean | null;
	isBlueVerified?: boolean | null;
	/** True for protected (private) accounts. */
	protected?: boolean | null;
	profilePicture?: string | null;
	coverPicture?: string | null;
	description?: string | null;
	location?: string | null;
	followers?: number | null;
	following?: number | null;
	tweets?: number | null;
	listed?: number | null;
	createdAt?: string | null;
	canDm?: boolean | null;
};

export type GetxapiUserAbout = {
	id?: string | null;
	userName?: string | null;
	name?: string | null;
	profilePicture?: string | null;
	createdAt?: string | null;
	isVerified?: boolean | null;
	isBlueVerified?: boolean | null;
	isIdentityVerified?: boolean | null;
	verifiedSince?: string | null;
	accountBasedIn?: string | null;
	/** Signup source (Web, iOS, Android). */
	createdVia?: string | null;
	usernameChanges?: {
		count?: number | null;
		lastChangedAt?: string | null;
	} | null;
};

export type GetxapiUserAboutResponse = {
	status?: string | null;
	msg?: string | null;
	data?: GetxapiUserAbout | null;
};

export type GetxapiUserAffiliatesResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	user_count?: number | null;
	affiliates?: Array<GetxapiUser> | null;
};

export type GetxapiUserBatchResponse = {
	status?: string | null;
	msg?: string | null;
	data?: {
		/** Found users, in request order. Same fields as user/info_by_id. */
		users?: Array<GetxapiUserFull> | null;
		/** Suspended or otherwise unavailable accounts. */
		unavailable?: Array<{
			id?: string | null;
			/** e.g. suspended */
			reason?: string | null;
			message?: string | null;
		}> | null;
		/** Requested ids that don't belong to any account. */
		not_found?: Array<string> | null;
	} | null;
};

/** Full user profile returned by `/twitter/user/info` and `/twitter/user/info_by_id`. */
export type GetxapiUserFull = {
	id?: string | null;
	name?: string | null;
	userName?: string | null;
	location?: string | null;
	url?: string | null;
	description?: string | null;
	protected?: boolean | null;
	isVerified?: boolean | null;
	isBlueVerified?: boolean | null;
	verifiedType?: string | null;
	followers?: number | null;
	following?: number | null;
	favouritesCount?: number | null;
	statusesCount?: number | null;
	mediaCount?: number | null;
	/** Number of public lists the account is on. null if X didn't return it. */
	listedCount?: number | null;
	/** ISO 8601 date. */
	createdAt?: string | null;
	coverPicture?: string | null;
	profilePicture?: string | null;
	canDm?: boolean | null;
	pinnedTweetIds?: Array<string> | null;
	/** Present and true when the account is suspended or deactivated. Then only the id or userName you asked for, `reason` and `message` are returned, no profile fields. */
	unavailable?: boolean | null;
	/** Why the account is unavailable, lowercase (e.g. `suspended`). Only with `unavailable: true`. */
	reason?: string | null;
	/** X's message for the unavailable account (e.g. `User is suspended`). Only with `unavailable: true`. */
	message?: string | null;
};

export type GetxapiUserFullResponse = {
	status?: string | null;
	msg?: string | null;
	data?: GetxapiUserFull | null;
};

export type GetxapiUserMediaResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	userId?: string | null;
	tweet_count?: number | null;
	media?: Array<GetxapiTweet> | null;
};

export type GetxapiUserMentionsResponse = {
	userName?: string | null;
	tweet_count?: number | null;
	has_more?: boolean | null;
	next_cursor?: string | null;
	tweets?: Array<GetxapiTweet> | null;
};

export type GetxapiUserSearchResponse = GetxapiPaginationMeta & {
	query?: string | null;
	user_count?: number | null;
	users?: Array<GetxapiUser> | null;
};

export type GetxapiUserTweetsCompleteResponse = GetxapiUserTweetsResponse & {
	/** Number of self-threads expanded into this page. */
	expanded_threads?: number | null;
	/** False if the self-thread expansion cap was reached or an expansion could not finish. */
	complete?: boolean | null;
};

export type GetxapiUserTweetsResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	userId?: string | null;
	tweet_count?: number | null;
	tweets?: Array<GetxapiTweet> | null;
};

export type GetxapiVerifiedFollowersResponse = GetxapiPaginationMeta & {
	userName?: string | null;
	user_count?: number | null;
	verified_followers?: Array<GetxapiUser> | null;
};

export type GetxapiOperationInputs = {
	'account.get': Record<string, never>;
	'account.listPayments': Record<string, never>;
	'articles.get': {
		/** Wrapper tweet ID of the article (public read). Provide either `id` OR `article_id` — not both. */
		id: string;
	};
	'communities.get': {
		/** Numeric community ID (from x.com/i/communities/<id>). */
		communityId: string;
	};
	'feedback.get': {
		/** Feedback id returned by POST /feedback. */
		id: string;
	};
	'feedback.list': {
		/** Only reports in this state. */
		status?: 'new' | 'triaged' | 'shipped' | 'declined';
		/** Max reports to return, 1-50. */
		limit?: number;
	};
	'feedback.send': {
		/** `bug` when an existing endpoint misbehaves. `missing_capability` when you need data or an action GetXAPI does not expose. `idea` for anything else. */
		type: 'bug' | 'idea' | 'missing_capability';
		/** A single line, up to 120 characters. Say what is wrong. */
		title: string;
		/** Up to 8000 characters. The exact request, the response you got, the response you expected, and how often it happens. No secrets. */
		details: string;
		/** Which endpoint or feature, e.g. `user/followers` or `monitoring`. */
		area?: string;
		/** A small JSON object of identifiers we can look up: tweet ids, user ids, status codes, timestamps, client version. 4 KB max. Never credentials. */
		evidence?: Record<string, GetxapiJsonValue>;
		/** The tool sending the report, e.g. `getxapi-mcp/0.1.1` or `acme-crawler/3.2`. */
		client?: string;
		/** Up to 3 screenshots, inline. Each item is `{ "data": "<base64>" }` (a `data:image/...;base64,` URL is accepted too). PNG, JPEG, WebP, or GIF, 2 MB each, detected from the file bytes. 30 MB per account per day. */
		images?: Array<{
			/** Base64 of the image file. */
			data: string;
			/** Optional hint; the stored type comes from the file bytes. */
			content_type?: string;
		}>;
	};
	'lists.listMembers': {
		/** Twitter list ID. */
		listId: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'monitors.create': {
		/** X handle without @, e.g. elonmusk */
		userName: string;
		/** An existing webhook UUID. Provide this or webhook_url, not both. */
		webhook_id: string;
		/** standard is ~10s detection, fast is ~1s */
		tier?: 'standard' | 'fast';
		/** Also deliver the account's replies. Default false. */
		include_replies?: boolean;
	};
	'monitors.delete': {
		/** UUID of the monitor to remove */
		monitor_id: string;
	};
	'monitors.getHealth': Record<string, never>;
	'monitors.list': Record<string, never>;
	'monitors.update': {
		/** UUID of the monitor to change */
		monitor_id: string;
		/** Pause or resume delivery */
		action?: 'pause' | 'resume';
		tier?: 'standard' | 'fast';
		/** Repoint deliveries to a different webhook */
		webhook_id?: string;
		/** Turn reply delivery on or off */
		include_replies?: boolean;
	};
	'posts.get': {
		/** Tweet ID (snowflake). */
		id: string;
	};
	'posts.getMany': {
		/** Provide one numeric post ID or X post URL per array entry. */
		tweet_ids: Array<string>;
	};
	'posts.getThread': {
		/** Numeric tweet ID. Can be the root tweet or any tweet in the thread. */
		id: string;
	};
	'posts.listReplies': {
		/** Tweet ID whose replies to fetch. */
		id: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'posts.listReposters': {
		/** Tweet ID whose retweeters to fetch (numeric). */
		id: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'posts.search': {
		/** Search query (supports Twitter advanced search operators). */
		q: string;
		/** Search product filter. `Latest` sorts by recency; `Top` by relevance/engagement. */
		product?: 'Latest' | 'Top';
		/** Pagination cursor from the previous response's `next_cursor`. */
		cursor?: string;
	};
	'posts.searchSuccessful': {
		/** Search query (supports Twitter advanced search operators). */
		q: string;
		/** Search product filter. `Latest` sorts by recency; `Top` by relevance/engagement. */
		product?: 'Latest' | 'Top';
		/** Pagination cursor from the previous response's `next_cursor`. */
		cursor?: string;
	};
	'spaces.get': {
		/** A Space URL or ID, e.g. https://x.com/i/spaces/1mrGmBvwaBqJy */
		space_url: string;
	};
	'trends.list': {
		/** A location name (country or city) or ISO country code, e.g. US, india, tokyo, london. ~530 locations resolvable. Defaults to worldwide. */
		country?: string;
		/** Numeric Yahoo WOEID (1 = worldwide, 23424977 = USA). Overrides country when both are given. */
		woeid?: string;
		/** Cap the number of trends returned (X returns up to 50). */
		count?: number;
	};
	'trends.listLocations': Record<string, never>;
	'users.checkRelationship': {
		/** Screen name of the source user (without @). */
		source_user_name: string;
		/** Screen name of the target user (without @). */
		target_user_name: string;
	};
	'users.get': {
		/** Screen name (without @). */
		userName: string;
	};
	'users.getAbout': {
		/** Screen name (without @). */
		userName: string;
	};
	'users.getById': {
		/** Numeric Twitter user ID. */
		userId: string;
	};
	'users.getMany': {
		/** Provide one numeric user ID per array entry. */
		user_ids: Array<string>;
	};
	'users.getStatus': {
		/** Screen name (without @). */
		userName: string;
	};
	'users.listAffiliates': {
		/** Username of the organization. */
		userName: string;
		/** Pagination cursor. */
		cursor?: string;
	};
	'users.listExpandedPosts': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listFollowers': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listFollowersWithMessaging': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listFollowing': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listFollowingWithMessaging': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listMedia': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listMentions': {
		/** Screen name (without @) — fetches tweets that mention this user. */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listPosts': {
		/** Screen name (without @). Required if `userId` is not provided. */
		userName?: string;
		/** Numeric Twitter user ID. Required if `userName` is not provided. Faster than `userName`. */
		userId?: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listPostsAndReplies': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.listVerifiedFollowers': {
		/** Screen name (without @). */
		userName: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'users.search': {
		/** Search query (username, keyword, or topic). */
		q: string;
		/** Pagination cursor from previous response. */
		cursor?: string;
	};
	'webhooks.delete': {
		/** UUID of the webhook to delete. Body is also accepted. */
		webhook_id: string;
	};
	'webhooks.list': Record<string, never>;
	'webhooks.sendTest': {
		/** UUID of the webhook to test */
		webhook_id: string;
	};
};

export type GetxapiOperationOutputs = {
	'account.get': GetxapiAccountInfoResponse;
	'account.listPayments': GetxapiPaymentHistoryResponse;
	'articles.get': GetxapiArticleResponse;
	'communities.get': {
		status?: string | null;
		msg?: string | null;
		data?: {
			id?: string | null;
			name?: string | null;
			description?: string | null;
			createdAt?: string | null;
			memberCount?: number | null;
			moderatorCount?: number | null;
			bannerUrl?: string | null;
			joinPolicy?: string | null;
			invitesPolicy?: string | null;
			isNsfw?: boolean | null;
			role?: string | null;
			primaryTopic?: string | null;
			rules?: Array<{
				name?: string | null;
				description?: string | null;
			}> | null;
			searchTags?: Array<string> | null;
			question?: string | null;
			admin?: Record<string, GetxapiJsonValue> | null;
			creator?: Record<string, GetxapiJsonValue> | null;
		} | null;
	};
	'feedback.get': GetxapiFeedbackStatusResponse;
	'feedback.list': GetxapiFeedbackListResponse;
	'feedback.send':
		| GetxapiFeedbackCreatedResponse
		| { ok: true; status: number; body?: unknown };
	'lists.listMembers': GetxapiListMembersResponse;
	'monitors.create':
		| {
				monitor_id?: string | null;
				target_user_id?: string | null;
				current_username?: string | null;
				requested_tier?: string | null;
				effective_tier?: string | null;
				include_replies?: boolean | null;
				status?: string | null;
				webhook_id?: string | null;
				last_tweet_id?: string | null;
				match_count_24h?: number | null;
				created_at?: string | null;
				userName?: string | null;
				tier?: string | null;
				reactivated?: boolean | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'monitors.delete':
		| {
				status?: string | null;
				monitor_id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'monitors.getHealth': Record<string, GetxapiJsonValue>;
	'monitors.list': {
		monitors?: Array<{
			monitor_id?: string | null;
			target_user_id?: string | null;
			current_username?: string | null;
			requested_tier?: string | null;
			effective_tier?: string | null;
			include_replies?: boolean | null;
			status?: string | null;
			webhook_id?: string | null;
			last_tweet_id?: string | null;
			match_count_24h?: number | null;
			created_at?: string | null;
		}> | null;
	};
	'monitors.update':
		| {
				monitor_id?: string | null;
				status?: string | null;
				requested_tier?: string | null;
				include_replies?: boolean | null;
				webhook_id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'posts.get': GetxapiTweetDetailResponse;
	'posts.getMany': GetxapiTweetBatchResponse;
	'posts.getThread': GetxapiTweetThreadResponse;
	'posts.listReplies': GetxapiTweetRepliesResponse;
	'posts.listReposters': GetxapiRetweetersResponse;
	'posts.search': GetxapiAdvancedSearchResponse;
	'posts.searchSuccessful': GetxapiAdvancedSearchResponse;
	'spaces.get': GetxapiSpaceInfoResponse;
	'trends.list': GetxapiTrendsResponse;
	'trends.listLocations': GetxapiTrendLocationsResponse;
	'users.checkRelationship': GetxapiCheckFollowRelationshipResponse;
	'users.get': GetxapiUserFullResponse;
	'users.getAbout': GetxapiUserAboutResponse;
	'users.getById': GetxapiUserFullResponse;
	'users.getMany': GetxapiUserBatchResponse;
	'users.getStatus': {
		status?: string | null;
		msg?: string | null;
		data?: {
			/** The screen name that was checked. */
			userName?: string | null;
			/** Account state. */
			status?: string | null;
			/** User ID (present when alive). */
			id?: string | null;
			/** Unavailability reason from Twitter (e.g. Suspended), else null. */
			reason?: string | null;
		} | null;
	};
	'users.listAffiliates': GetxapiUserAffiliatesResponse;
	'users.listExpandedPosts': GetxapiUserTweetsCompleteResponse;
	'users.listFollowers': GetxapiFollowersResponse;
	'users.listFollowersWithMessaging': GetxapiFollowersResponse;
	'users.listFollowing': GetxapiFollowingResponse;
	'users.listFollowingWithMessaging': GetxapiFollowingResponse;
	'users.listMedia': GetxapiUserMediaResponse;
	'users.listMentions': GetxapiUserMentionsResponse;
	'users.listPosts': GetxapiUserTweetsResponse;
	'users.listPostsAndReplies': GetxapiUserTweetsResponse;
	'users.listVerifiedFollowers': GetxapiVerifiedFollowersResponse;
	'users.search': GetxapiUserSearchResponse;
	'webhooks.delete':
		| {
				status?: string | null;
				webhook_id?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
	'webhooks.list': {
		webhooks?: Array<{
			webhook_id?: string | null;
			url?: string | null;
			status?: string | null;
			created_at?: string | null;
		}> | null;
	};
	'webhooks.sendTest':
		| {
				delivered?: boolean | null;
				http_status?: number | null;
				error?: string | null;
		  }
		| { ok: true; status: number; body?: unknown };
};
