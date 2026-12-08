// Generated from Typefully's OpenAPI spec (https://api.typefully.com/v2/openapi.json,
// fetched 2026-12-08); typefully-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type TypefullyJsonValue =
	| null
	| boolean
	| number
	| string
	| TypefullyJsonValue[]
	| { [key: string]: TypefullyJsonValue | undefined };

export const TYPEFULLY_OPERATION_IDS = [
	'comments.add',
	'comments.createThread',
	'comments.delete',
	'comments.deleteThread',
	'comments.listThreads',
	'comments.resolveThread',
	'comments.update',
	'drafts.create',
	'drafts.delete',
	'drafts.get',
	'drafts.list',
	'drafts.update',
	'engagements.create',
	'engagements.detach',
	'engagements.getParent',
	'engagements.list',
	'engagements.update',
	'linkedin.resolveOrganization',
	'media.createUpload',
	'media.get',
	'media.update',
	'queue.get',
	'queue.getSchedule',
	'queue.replaceSchedule',
	'socialSets.get',
	'socialSets.list',
	'tags.create',
	'tags.list',
	'user.get',
] as const;

export type TypefullyOperationId = (typeof TYPEFULLY_OPERATION_IDS)[number];

/** Configuration for Bluesky */
export type TypefullyBlueskyPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Posts for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullyBlueskyPostInput>;
	/** Bluesky-specific settings */
	settings?: TypefullyBlueskySettingsInput | null;
};

/** Bluesky post. */
export type TypefullyBlueskyPostInput = {
	/** The text content of the post. */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** bsky.app URL (/profile/<handle>/post/<rkey>) to quote, if its author allows quoting. */
	quote_post_url?: string | null;
};

/** Settings specific to Bluesky */
export type TypefullyBlueskySettingsInput = Record<string, TypefullyJsonValue>;

/** Configuration for LinkedIn */
export type TypefullyLinkedInPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Posts for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullyLinkedInPostInput>;
	/** LinkedIn-specific settings */
	settings?: TypefullyLinkedInSettingsInput | null;
};

/** Schema for individual LinkedIn post content. */
export type TypefullyLinkedInPostInput = {
	/** The text content of the post. You can tag companies with mention syntax: @[Company Name](urn:li:organization:123456). */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** Canonical URN or full LinkedIn post URL to reshare (repost). URLs are normalized to the canonical URN in storage and responses. Use values like urn:li:share:<id>, urn:li:ugcPost:<id>, or urn:li:groupPost:<id>. */
	linkedin_reshare_target?: string | null;
};

/** Settings specific to LinkedIn */
export type TypefullyLinkedInSettingsInput = {
	/** Posted as a comment once the post publishes; null or empty removes it. */
	first_comment?: string | null;
};

/** Configuration for Mastodon */
export type TypefullyMastodonPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Posts for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullyMastodonPostInput>;
	/** Mastodon-specific settings */
	settings?: TypefullyMastodonSettingsInput | null;
};

/** Mastodon post. */
export type TypefullyMastodonPostInput = {
	/** The text content of the post. */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** Status URL on any instance to quote; your own server must support quotes and see it. */
	quote_post_url?: string | null;
};

/** Settings specific to Mastodon */
export type TypefullyMastodonSettingsInput = Record<string, TypefullyJsonValue>;

/** Schema for all platform configurations */
export type TypefullyPlatformsInput = {
	/** X (Twitter) configuration */
	x?: TypefullyXPlatformInput | null;
	/** LinkedIn configuration */
	linkedin?: TypefullyLinkedInPlatformInput | null;
	/** Mastodon configuration */
	mastodon?: TypefullyMastodonPlatformInput | null;
	/** Threads configuration */
	threads?: TypefullyThreadsPlatformInput | null;
	/** Bluesky configuration */
	bluesky?: TypefullyBlueskyPlatformInput | null;
	/** Substack Notes configuration */
	substack?: TypefullySubstackPlatformInput | null;
	/** X Article configuration. This platform is standalone: do not combine it with other platforms. */
	x_article?: TypefullyXArticlePlatformInput | null;
};

/** Single schedule rule (local time + days of week). */
export type TypefullyQueueScheduleRuleSchemaInput = {
	/** Hour in 24h clock (0-23) */
	h: number;
	/** Minute (0-59) */
	m: number;
	/** Days of week this rule applies to */
	days: Array<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'>;
};

/** Configuration for Substack Notes. Substack doesn't support threads, so `posts` must contain a single post. */
export type TypefullySubstackPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Single note for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullySubstackPostInput>;
	/** Substack-specific settings */
	settings?: TypefullySubstackSettingsInput | null;
};

/** Substack note. */
export type TypefullySubstackPostInput = {
	/** The text content of the post. */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** Substack note (/note/c-<id>) or post (/p/<slug>) URL to restack. */
	quote_post_url?: string | null;
};

/** Settings specific to Substack */
export type TypefullySubstackSettingsInput = Record<string, TypefullyJsonValue>;

/** Configuration for Threads */
export type TypefullyThreadsPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Posts for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullyThreadsPostInput>;
	/** Threads-specific settings */
	settings?: TypefullyThreadsSettingsInput | null;
};

/** Threads post. */
export type TypefullyThreadsPostInput = {
	/** The text content of the post. */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** threads.net/threads.com post URL to quote: one of your own posts, or a recent post from a public profile once your Threads connection allows looking up public profiles. */
	quote_post_url?: string | null;
};

/** Settings specific to Threads */
export type TypefullyThreadsSettingsInput = Record<string, TypefullyJsonValue>;

/** Configuration for an X Article draft. */
export type TypefullyXArticlePlatformInput = {
	/** X Article Markdown. The first non-empty block must be `# Title`; remaining blocks are body. Supports paragraphs, blockquotes, lists, `#`/`##` headings, bold, italic, strikethrough, links, fenced code with an optional single-token language, and standalone `---`/`***` dividers (`GET` returns… */
	content_markdown?: string | null;
	/** Optional media ID for the X Article cover image. Must reference an uploaded, ready, account-owned static image. Omit on PATCH to keep the current cover; send null to remove it. */
	cover_media_id?: string | null;
};

/** Configuration for X (Twitter) */
export type TypefullyXPlatformInput = TypefullyJsonValue & {
	/** Required. Set true and include `posts` to publish to this platform; false (no `posts`) leaves it off. */
	enabled: boolean;
	/** Posts for this platform. Required when `enabled` is true; omit when false. */
	posts?: Array<TypefullyXPostInput>;
	/** X-specific settings */
	settings?: TypefullyXSettingsInput | null;
};

/** Schema for individual X post content. */
export type TypefullyXPostInput = {
	/** The text content of the post. */
	text: string;
	/** Media IDs to attach to the post; obtain them via the media upload endpoint. */
	media_ids?: Array<string>;
	/** Hide the link-preview card (the URL stays as plain text); when false the last URL gets a preview. Omit or send null to keep the current value (false on create). */
	hide_link_preview?: boolean | null;
	/** URL of the X post to quote in this post (equivalent to Typefully's 'convert to quote' action). Accepts x.com and twitter.com URLs containing a /status/<id> segment. */
	quote_post_url?: string | null;
	/** Visible only to paying Subscribers. Requires an X account approved for creator Subscriptions. */
	subscribers_only?: boolean;
	/** Who can reply. Null (default) means everyone. */
	reply_settings?:
		| 'following'
		| 'mentionedUsers'
		| 'subscribers'
		| 'verified'
		| null;
	/** Whether this post should be labeled as a paid partnership. */
	paid_partnership?: boolean;
	/** Whether this post should be labeled as made with AI. */
	made_with_ai?: boolean;
};

/** Settings specific to X (Twitter) */
export type TypefullyXSettingsInput = {
	/** URL of the X post to reply to. When provided, the first post in your thread will be posted as a reply. */
	reply_to_url?: string | null;
	/** ID of the X community to post to. Find the ID in the community URL (e.g., x.com/i/communities/1493446837214187523). You must have permission to post to the community, otherwise publishing will fail. */
	community_id?: string | null;
	/** When posting to a community, whether to also share the post to your timeline/followers. Defaults to true if not specified. Only has an effect when community_id is provided. */
	share_with_followers?: boolean | null;
};

/** Schema for Bluesky account data in API responses */
export type TypefullyBlueskyAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** Bluesky username/handle */
	username?: string | null;
	/** Display name for the account. Null if not available. */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public Bluesky profile */
	profile_url?: string | null;
};

/** Schema for Bluesky post content in API responses. */
export type TypefullyBlueskyPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
	/** Bluesky-only: URL of the Bluesky post quoted by this post. Null when no quoted post is configured. */
	quote_post_url?: string | null;
};

/** Settings specific to Bluesky */
export type TypefullyBlueskySettings = Record<string, TypefullyJsonValue>;

/** A single comment within a comment thread. */
export type TypefullyCommentResponse = {
	/** Unique identifier for the comment. */
	id?: string | null;
	/** Plain-text comment body. Mentioning users is not supported. */
	text?: string | null;
	/** Timestamp when the comment was created (ISO 8601 in UTC). */
	created_at?: string | null;
	/** Author of the comment. */
	user?: TypefullyCommentUserResponse | null;
};

/** Paginated list of comment threads for a draft. */
export type TypefullyCommentThreadListResponse = {
	/** Comment threads in the current page. */
	results?: Array<TypefullyCommentThreadResponse> | null;
	/** Total number of comment threads available. */
	count?: number | null;
	/** Items per page used for this request. */
	limit?: number | null;
	/** Current offset value. */
	offset?: number | null;
	/** URL for the next page (null on last page). */
	next?: string | null;
	/** URL for the previous page (null on first page). */
	previous?: string | null;
};

/** A comment thread (one root comment plus follow-up comments) on a draft. */
export type TypefullyCommentThreadResponse = {
	/** Unique identifier for the comment thread. */
	id?: string | null;
	/** Identifier of the draft this comment thread belongs to. */
	draft_id?: number | null;
	/** Platform the comment thread is anchored on. */
	platform?: string | null;
	/** Resolution status of the comment thread. */
	status?: string | null;
	/** The text the comment thread was originally anchored to. Captured when the thread was created and not re-derived afterwards, so it may not match the current post text if the post has been edited. Null for threads that were created against a whole post rather than a specific span. */
	selected_text?: string | null;
	/** Comments in the thread, ordered by `created_at`. */
	comments?: Array<TypefullyCommentResponse> | null;
};

/** Author shape attached to a comment. */
export type TypefullyCommentUserResponse = {
	/** Unique identifier for the user. */
	id?: number | null;
	/** Display name of the user. */
	name?: string | null;
	/** URL to the user's profile image. Null if not available. */
	profile_image_url?: string | null;
};

/** Shared schema for all disabled platforms */
export type TypefullyDisabledPlatform = {
	enabled?: boolean | null;
};

/** Response schema for draft creation and retrieval */
export type TypefullyDraftDetailResponse = {
	/** Unique identifier for the draft */
	id?: number | null;
	/** ID of the social set (account) this draft belongs to */
	social_set_id?: number | null;
	/** Deprecated: Use 'id' instead. Unique identifier for the draft. */
	draft_id?: number | null;
	/** Current status of the draft. 'draft' = saved but not scheduled. 'scheduled' = queued to auto-publish at its scheduled_date. 'planned' = dated but inert: it has a scheduled_date but will NOT auto-publish until confirmed (by setting publish_at). A planned draft whose scheduled_date has passed is… */
	status?: string | null;
	/** Async publish-progress signal, separate from `status`. null = no publish initiated; 'in_progress' = at least one platform is currently being posted; 'finished' = publishing has completed for all platforms. 'finished' means the job is done, not that it succeeded - read `status` and the… */
	publish_state?: string | null;
	/** Timestamp when the draft was created (ISO 8601 format in UTC) */
	created_at?: string | null;
	/** Timestamp when the draft was last edited (ISO 8601 format in UTC). Null if never edited. */
	updated_at?: string | null;
	/** Timestamp when the draft is scheduled to publish - or, for planned drafts, the inert planned date (ISO 8601 in UTC). Null if the draft has no date. */
	scheduled_date?: string | null;
	/** Timestamp when the draft was published on any enabled platform (ISO 8601 format in UTC). Null if not yet published. */
	published_at?: string | null;
	/** Human-readable title for the draft. This is for internal organization only and is not posted to social media. */
	draft_title?: string | null;
	/** List of tag slugs (not names) associated with this draft. Use the /tags endpoint to get available tags with their slugs. */
	tags?: Array<string> | null;
	/** Text preview of the draft, smart-trimmed with a 100-character limit */
	preview?: string | null;
	/** Public share URL for the draft. Null if the draft is not publicly shared. */
	share_url?: string | null;
	/** Private URL for accessing the draft in Typefully. Can be shared with team members without requiring public sharing. */
	private_url?: string | null;
	/** Platform configurations showing which platforms are enabled and their content */
	platforms?: TypefullyPlatformsResponse | null;
	/** URL of the published post on X (Twitter). Null if not published to X or URL not available. */
	x_published_url?: string | null;
	/** URL of the published post on LinkedIn. Null if not published to LinkedIn or URL not available. */
	linkedin_published_url?: string | null;
	/** URL of the published post on Mastodon. Null if not published to Mastodon or URL not available. */
	mastodon_published_url?: string | null;
	/** URL of the published post on Threads. Null if not published to Threads or URL not available. */
	threads_published_url?: string | null;
	/** URL of the published post on Bluesky. Null if not published to Bluesky or URL not available. */
	bluesky_published_url?: string | null;
	/** URL of the published note on Substack. Null if not published to Substack or URL not available. */
	substack_published_url?: string | null;
	/** URL of the published X Article. Null if not published or URL not available. */
	x_article_published_url?: string | null;
	/** Timestamp when the post was published to X (ISO 8601 format in UTC). Null if not published to X. */
	x_post_published_at?: string | null;
	/** Timestamp when the post was published to LinkedIn (ISO 8601 format in UTC). Null if not published to LinkedIn. */
	linkedin_post_published_at?: string | null;
	/** Timestamp when the post was published to Mastodon (ISO 8601 format in UTC). Null if not published to Mastodon. */
	mastodon_post_published_at?: string | null;
	/** Timestamp when the post was published to Threads (ISO 8601 format in UTC). Null if not published to Threads. */
	threads_post_published_at?: string | null;
	/** Timestamp when the post was published to Bluesky (ISO 8601 format in UTC). Null if not published to Bluesky. */
	bluesky_post_published_at?: string | null;
	/** Timestamp when the note was published to Substack (ISO 8601 format in UTC). Null if not published to Substack. */
	substack_post_published_at?: string | null;
	/** Timestamp when the X Article was published (ISO 8601 format in UTC). Null if not published. */
	x_article_published_at?: string | null;
	/** Plain text scratchpad notes for the draft. Formatting is stripped. */
	scratchpad_text?: string | null;
	/** Draft this engagement publishes after (its parent). Null if not an engagement. */
	parent_draft_id?: number | null;
	/** Social set of the parent draft. Null if not an engagement. */
	parent_social_set_id?: number | null;
	/** Seconds after the parent this engagement publishes. Null if not an engagement. */
	parent_offset_seconds?: number | null;
	/** 'quote' = the first post quotes the parent's post. Null if not an engagement. */
	engagement_kind?: string | null;
	/** True until the parent publishes: status and scheduled_date follow the parent (its date + offset), and schedule changes or publishing are rejected. */
	follows_parent?: boolean | null;
};

/** Schema for draft/thread data in API responses with standardized timestamp field names */
export type TypefullyDraftListResponse = {
	/** Unique identifier for the draft */
	id?: number | null;
	/** Preview of the draft content (may be null for empty drafts). */
	preview?: string | null;
	/** Scheduled or planned datetime in UTC (ISO 8601); for planned drafts the date is inert. Null if the draft has no date. */
	scheduled_date?: string | null;
	/** Internal title for the draft. Null if not set. */
	draft_title?: string | null;
	/** Whether posting to Mastodon is enabled for this draft */
	mastodon_post_enabled?: boolean | null;
	/** ID of the social set (account) this draft belongs to */
	social_set_id?: number | null;
	/** Public share URL for the draft. Null if the draft is not publicly shared. */
	share_url?: string | null;
	/** Private URL for accessing the draft in Typefully. Can be shared with team members without requiring public sharing. */
	private_url?: string | null;
	/** Current status of the draft. 'draft' = saved but not scheduled. 'scheduled' = queued to auto-publish at its scheduled_date. 'planned' = dated but inert: it has a scheduled_date but will NOT auto-publish until confirmed (by setting publish_at). A planned draft whose scheduled_date has passed is… */
	status?: string | null;
	/** List of tag slugs (not names) associated with this draft. Use the /tags endpoint to get available tags with their slugs. */
	tags?: Array<string> | null;
	/** Timestamp when the draft was created (ISO 8601 format in UTC) */
	created_at?: string | null;
	/** Timestamp when the draft was last edited (ISO 8601 format in UTC). Null if never edited. */
	updated_at?: string | null;
	/** Timestamp when the draft was published on any enabled platform (ISO 8601 format in UTC). Null if not yet published anywhere. */
	published_at?: string | null;
	/** Timestamp when the post was published to Mastodon (ISO 8601 format in UTC). Null if not published to Mastodon. */
	mastodon_post_published_at?: string | null;
	/** Timestamp when the post was published to LinkedIn (ISO 8601 format in UTC). Null if not published to LinkedIn. */
	linkedin_post_published_at?: string | null;
	/** Timestamp when the post was published to Threads (ISO 8601 format in UTC). Null if not published to Threads. */
	threads_post_published_at?: string | null;
	/** Timestamp when the post was published to Bluesky (ISO 8601 format in UTC). Null if not published to Bluesky. */
	bluesky_post_published_at?: string | null;
	/** Timestamp when the note was published to Substack (ISO 8601 format in UTC). Null if not published to Substack. */
	substack_post_published_at?: string | null;
	/** Timestamp when the post was published to X (ISO 8601 format in UTC). Null if not published to X. */
	x_post_published_at?: string | null;
	/** Whether posting to X is enabled */
	x_post_enabled?: boolean | null;
	/** Whether posting to LinkedIn is enabled */
	linkedin_post_enabled?: boolean | null;
	/** Whether posting to Threads is enabled */
	threads_post_enabled?: boolean | null;
	/** Whether posting to Bluesky is enabled */
	bluesky_post_enabled?: boolean | null;
	/** Whether posting to Substack is enabled */
	substack_post_enabled?: boolean | null;
	/** URL of the published post on X (Twitter). Null if not published to X or URL not available. */
	x_published_url?: string | null;
	/** URL of the published post on LinkedIn. Null if not published to LinkedIn or URL not available. */
	linkedin_published_url?: string | null;
	/** URL of the published post on Mastodon. Null if not published to Mastodon or URL not available. */
	mastodon_published_url?: string | null;
	/** URL of the published post on Threads. Null if not published to Threads or URL not available. */
	threads_published_url?: string | null;
	/** URL of the published post on Bluesky. Null if not published to Bluesky or URL not available. */
	bluesky_published_url?: string | null;
	/** URL of the published note on Substack. Null if not published to Substack or URL not available. */
	substack_published_url?: string | null;
	/** Draft this engagement publishes after (its parent). Null if not an engagement. */
	parent_draft_id?: number | null;
	/** Social set of the parent draft. Null if not an engagement. */
	parent_social_set_id?: number | null;
	/** Seconds after the parent this engagement publishes. Null if not an engagement. */
	parent_offset_seconds?: number | null;
	/** 'quote' = the first post quotes the parent's post. Null if not an engagement. */
	engagement_kind?: string | null;
	/** True until the parent publishes: status and scheduled_date follow the parent (its date + offset), and schedule changes or publishing are rejected. */
	follows_parent?: boolean | null;
};

/** Enabled Bluesky platform for responses (no validation limits) */
export type TypefullyEnabledBlueskyPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullyBlueskyPostResponse> | null;
	/** Bluesky-specific settings */
	settings?: TypefullyBlueskySettings | null;
};

/** Enabled LinkedIn platform for responses (no validation limits) */
export type TypefullyEnabledLinkedInPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullyLinkedInPostResponse> | null;
	/** LinkedIn-specific settings */
	settings?: TypefullyLinkedInSettingsResponse | null;
};

/** Enabled Mastodon platform for responses (no validation limits) */
export type TypefullyEnabledMastodonPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullyMastodonPostResponse> | null;
	/** Mastodon-specific settings */
	settings?: TypefullyMastodonSettings | null;
};

/** Enabled Substack platform for responses (no validation limits) */
export type TypefullyEnabledSubstackPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullySubstackPostResponse> | null;
	/** Substack-specific settings */
	settings?: TypefullySubstackSettings | null;
};

/** Enabled Threads platform for responses (no validation limits) */
export type TypefullyEnabledThreadsPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullyThreadsPostResponse> | null;
	/** Threads-specific settings */
	settings?: TypefullyThreadsSettings | null;
};

/** Enabled X platform for responses (no validation limits) */
export type TypefullyEnabledXPlatformResponse = {
	enabled?: boolean | null;
	/** List of posts for this platform */
	posts?: Array<TypefullyXPostResponse> | null;
	/** X-specific settings */
	settings?: TypefullyXSettings | null;
};

export type TypefullyEngagementListResponse = {
	/** Every engagement of the draft, in offset order. */
	results?: Array<TypefullyEngagementResponse> | null;
};

/** One engagement: a draft that publishes a set time after the parent draft. */
export type TypefullyEngagementResponse = {
	/** ID of the engagement draft (the child). */
	draft_id?: number | null;
	/** Social set of the engagement draft. Can differ from the parent's, in any team. */
	social_set?: TypefullyEngagementSocialSet | null;
	/** 'quote' = the engagement's first post quotes the parent's post. */
	engagement_kind?: string | null;
	/** How long after the parent the engagement publishes, in seconds. */
	offset_seconds?: number | null;
	/** Status of the engagement draft (same values as draft responses). */
	status?: string | null;
	/** When the engagement publishes (UTC): the parent's date + offset until the parent publishes. */
	scheduled_date?: string | null;
	/** The engagement's first post on each platform it posts to. */
	platform_previews?: Record<string, TypefullyPlatformPreview> | null;
};

export type TypefullyEngagementSocialSet = {
	id?: number | null;
	name?: string | null;
};

/** Schema for LinkedIn account data in API responses */
export type TypefullyLinkedInAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** LinkedIn username/vanity name */
	username?: string | null;
	/** Display name for the account */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public LinkedIn profile */
	profile_url?: string | null;
};

/** Resolved LinkedIn organization metadata. */
export type TypefullyLinkedInOrganizationFromURLResponse = {
	/** LinkedIn organization ID */
	id?: string | null;
	/** LinkedIn organization URN, usable in mention syntax */
	urn?: string | null;
	/** Ready-to-use LinkedIn mention syntax to paste into post text. */
	mention_text?: string | null;
	/** Organization display name */
	name?: string | null;
	/** LinkedIn vanity name */
	vanity_name?: string | null;
	/** Organization description */
	description?: string | null;
	/** Organization website */
	website?: string | null;
	/** Organization logo URL */
	logo_url?: string | null;
	/** Public LinkedIn company URL */
	url?: string | null;
};

/** Schema for LinkedIn post content in API responses. */
export type TypefullyLinkedInPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** LinkedIn-only: canonical URN of the LinkedIn post reshared (repost) by this post. Null when no reshare is configured. */
	linkedin_reshare_urn?: string | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
};

/** LinkedIn settings in responses (no validation limits) */
export type TypefullyLinkedInSettingsResponse = {
	/** Comment posted from your LinkedIn account on the post right after it publishes. Null when not configured. */
	first_comment?: string | null;
};

/** Schema for Mastodon account data in API responses */
export type TypefullyMastodonAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** Mastodon username/handle (without the server suffix) */
	username?: string | null;
	/** Display name for the account */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public Mastodon profile */
	profile_url?: string | null;
	/** Number of followers on Mastodon */
	followers_count?: number | null;
	/** Server/instance for the Mastodon account */
	server?: string | null;
};

/** Schema for Mastodon post content in API responses. */
export type TypefullyMastodonPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
	/** Mastodon-only: URL of the Mastodon status quoted by this post. Null when no quoted post is configured. */
	quote_post_url?: string | null;
};

/** Settings specific to Mastodon */
export type TypefullyMastodonSettings = Record<string, TypefullyJsonValue>;

/** Schema for media status response */
export type TypefullyMediaStatusResponse = {
	/** Unique identifier for the media file */
	media_id?: string | null;
	/** Original filename */
	file_name?: string | null;
	/** MIME type of the media file */
	mime?: string | null;
	/** Processing status: 'processing' = file is being processed, 'ready' = file is ready to use in posts, 'failed' = processing failed */
	status?: string | null;
	/** Error message if status is 'failed'. Null otherwise. */
	error_reason?: string | null;
	/** Accessibility description for the media, used as alt text when publishing. Omitted when not set. */
	alt_text?: string | null;
	/** Dictionary of media URLs. For resizable images (PNG, JPG, WEBP): includes 'small' (600px), 'medium' (1200px), 'large' (3200px), and 'original'. For non-resizable media (GIF, video, PDF): includes only 'original'. */
	media_urls?: Record<string, string> | null;
};

/** Schema for media upload response */
export type TypefullyMediaUploadResponse = {
	/** Unique identifier for the uploaded media. Use this ID when attaching media to posts. */
	media_id?: string | null;
	/** Presigned S3 URL for uploading the file. PUT the file content to this URL within 1 hour. */
	upload_url?: string | null;
};

export type TypefullyPagedDraftListResponse = {
	results?: Array<TypefullyDraftListResponse> | null;
	count?: number | null;
	limit?: number | null;
	offset?: number | null;
	next?: string | null;
	previous?: string | null;
};

export type TypefullyPagedSocialSetListResponse = {
	results?: Array<TypefullySocialSetListResponse> | null;
	count?: number | null;
	limit?: number | null;
	offset?: number | null;
	next?: string | null;
	previous?: string | null;
};

export type TypefullyPagedTagResponse = {
	results?: Array<TypefullyTagResponse> | null;
	count?: number | null;
	limit?: number | null;
	offset?: number | null;
	next?: string | null;
	previous?: string | null;
};

/** The draft an engagement publishes after, as much of it as the link shows. */
export type TypefullyParentDraftResponse = {
	/** ID of the parent draft. */
	draft_id?: number | null;
	/** Social set of the parent draft. */
	social_set?: TypefullyEngagementSocialSet | null;
	/** Status of the parent draft (same values as draft responses). */
	status?: string | null;
	/** When the parent publishes (ISO 8601, UTC); null if undated. */
	scheduled_date?: string | null;
	/** The parent's first post per platform (for a quote, where the engagement quotes it). */
	platform_previews?: Record<string, TypefullyPlatformPreview> | null;
};

export type TypefullyPlatformPreview = {
	/** Text of the draft's first post on this platform. */
	text?: string | null;
};

/** Strictly typed dictionary for platform accounts */
export type TypefullyPlatformsDict = {
	x?: TypefullyXAccount | null;
	linkedin?: TypefullyLinkedInAccount | null;
	mastodon?: TypefullyMastodonAccount | null;
	threads?: TypefullyThreadsAccount | null;
	bluesky?: TypefullyBlueskyAccount | null;
	substack?: TypefullySubstackAccount | null;
};

/** Schema for platform configurations in responses (no validation limits) */
export type TypefullyPlatformsResponse = {
	/** X (Twitter) configuration */
	x?: (TypefullyEnabledXPlatformResponse | TypefullyDisabledPlatform) | null;
	/** LinkedIn configuration */
	linkedin?:
		| (TypefullyEnabledLinkedInPlatformResponse | TypefullyDisabledPlatform)
		| null;
	/** Mastodon configuration */
	mastodon?:
		| (TypefullyEnabledMastodonPlatformResponse | TypefullyDisabledPlatform)
		| null;
	/** Threads configuration */
	threads?:
		| (TypefullyEnabledThreadsPlatformResponse | TypefullyDisabledPlatform)
		| null;
	/** Bluesky configuration */
	bluesky?:
		| (TypefullyEnabledBlueskyPlatformResponse | TypefullyDisabledPlatform)
		| null;
	/** Substack Notes configuration */
	substack?:
		| (TypefullyEnabledSubstackPlatformResponse | TypefullyDisabledPlatform)
		| null;
	/** X Article configuration */
	x_article?: TypefullyXArticlePlatformResponse | null;
};

export type TypefullyPublishingQuotaResponse = {
	/** Number of published drafts already counted in the active window. */
	used?: number | null;
	/** Remaining publish slots in the active window, or "unlimited". */
	remaining?: (number | string) | null;
	/** Timestamp when the current publishing quota window resets. */
	resets_at?: string | null;
};

/** Queue day with its queue items. */
export type TypefullyQueueDaySchema = {
	/** YYYY-MM-DD in the social set timezone */
	date?: string | null;
	/** Queue items for this day (in chronological order). */
	items?: Array<TypefullyQueueItemSchema> | null;
};

/** Queue items are time points in the queue. - `at` is an ISO8601 datetime in UTC. - `kind` differentiates schedule-generated queue slots from scheduled/planned drafts that do not occupy a slot. - `draft` is either null (free slot) or a DraftListResponse object. */
export type TypefullyQueueItemSchema = {
	/** ISO8601 datetime in UTC. */
	at?: string | null;
	/** Queue item kind. - `queue_slot`: schedule-generated queue slot time (free slot if `draft` is null) - `custom_time`: scheduled or planned draft that does not count as a slot occupant (custom-time scheduling, or collision overflow) */
	kind?: string | null;
	/** Scheduled or planned draft occupying this time (check `status` to tell them apart). Null means the slot is free. */
	draft?: TypefullyDraftListResponse | null;
};

/** Response schema for the queue date-range view. */
export type TypefullyQueueResponse = {
	/** ID of the social set (account) this queue belongs to. */
	social_set_id?: number | null;
	/** YYYY-MM-DD in the social set timezone */
	start_date?: string | null;
	/** YYYY-MM-DD in the social set timezone */
	end_date?: string | null;
	/** Days in the requested date range (inclusive). */
	days?: Array<TypefullyQueueDaySchema> | null;
};

/** Response schema for queue schedule rules. */
export type TypefullyQueueScheduleResponse = {
	/** ID of the social set (account) this schedule belongs to. */
	social_set_id?: number | null;
	/** Timezone name for this social set. */
	timezone?: string | null;
	/** Schedule rules in local time. */
	rules?: Array<TypefullyQueueScheduleRuleSchema> | null;
};

/** Single schedule rule (local time + days of week). */
export type TypefullyQueueScheduleRuleSchema = {
	/** Hour in 24h clock (0-23) */
	h?: number | null;
	/** Minute (0-59) */
	m?: number | null;
	/** Days of week this rule applies to */
	days?: Array<string> | null;
};

/** Detailed social set response including all platform accounts */
export type TypefullySocialSetDetailResponse = {
	/** Unique identifier for the social set */
	id?: number | null;
	/** Username/handle for the social media account */
	username?: string | null;
	/** Display name of the social media account */
	name?: string | null;
	/** URL to the profile image of the social media account. Null if not available. */
	profile_image_url?: string | null;
	/** Team that owns this social set. Null if the social set is owned by an individual user. */
	team?: TypefullyTeam | null;
	/** All platform accounts configured in this social set (X, LinkedIn, Mastodon, Threads, Bluesky) */
	platforms?: TypefullyPlatformsDict | null;
	/** Shared publishing quota snapshot for this social set. */
	publishing_quota?: TypefullyPublishingQuotaResponse | null;
};

/** Details of the social set for list endpoints */
export type TypefullySocialSetListResponse = {
	/** Unique identifier for the social set */
	id?: number | null;
	/** Username/handle for the social media account */
	username?: string | null;
	/** Display name of the social media account */
	name?: string | null;
	/** URL to the profile image of the social media account. Null if not available. */
	profile_image_url?: string | null;
	/** Team that owns this social set. Null if the social set is owned by an individual user. */
	team?: TypefullyTeam | null;
};

/** Schema for Substack account data in API responses */
export type TypefullySubstackAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** Substack handle. Null if not available. */
	username?: string | null;
	/** Display name for the account. Null if not available. */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public Substack profile. Null if not available. */
	profile_url?: string | null;
};

/** Schema for Substack note content in API responses. */
export type TypefullySubstackPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
	/** Substack-only: URL of the Substack note or post restacked by this note. Null when no restack is configured. */
	quote_post_url?: string | null;
};

/** Settings specific to Substack */
export type TypefullySubstackSettings = Record<string, TypefullyJsonValue>;

/** Response schema for tag data */
export type TypefullyTagResponse = {
	/** Auto-generated URL-safe identifier from the tag name */
	slug?: string | null;
	/** Display name for the tag */
	name?: string | null;
	/** Timestamp when the tag was created (ISO 8601 format in UTC) */
	created_at?: string | null;
};

/** Details of the team that owns this social set */
export type TypefullyTeam = {
	/** Unique identifier for the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
};

/** Schema for Threads account data in API responses */
export type TypefullyThreadsAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** Threads username/handle */
	username?: string | null;
	/** Display name for the account. Null if not available. */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public Threads profile */
	profile_url?: string | null;
};

/** Schema for Threads post content in API responses. */
export type TypefullyThreadsPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
	/** Threads-only: URL of the Threads post quoted by this post. Null when no quoted post is configured. */
	quote_post_url?: string | null;
};

/** Settings specific to Threads */
export type TypefullyThreadsSettings = Record<string, TypefullyJsonValue>;

/** User details response schema */
export type TypefullyUserResponse = {
	/** Unique identifier for the user */
	id?: number | null;
	/** Name of the user */
	name?: string | null;
	/** Email address of the user */
	email?: string | null;
	/** URL to the user's profile image. Null if not available. */
	profile_image_url?: string | null;
	/** Timestamp when the user signed up (ISO 8601 format in UTC) */
	signup_date?: string | null;
	/** Label of the API key used to authenticate this request. Null if no label was set. */
	api_key_label?: string | null;
};

/** Schema for X/Twitter account data in API responses */
export type TypefullyXAccount = {
	/** Platform identifier */
	platform?: string | null;
	/** X/Twitter username/handle */
	username?: string | null;
	/** Display name for the account */
	name?: string | null;
	/** URL to the profile image. Null if not available. */
	profile_image_url?: string | null;
	/** URL to the public X/Twitter profile */
	profile_url?: string | null;
};

/** X Article platform data in responses. */
export type TypefullyXArticlePlatformResponse = {
	/** X Article Markdown. The first non-empty block must be `# Title`; remaining blocks are body. Supports paragraphs, blockquotes, lists, `#`/`##` headings, bold, italic, strikethrough, links, fenced code with an optional single-token language, and standalone `---`/`***` dividers (`GET` returns… */
	content_markdown?: string | null;
	/** Media ID for the X Article cover image, or null when no cover is configured. */
	cover_media_id?: string | null;
};

/** Schema for X post content in API responses. */
export type TypefullyXPostResponse = {
	/** The text content of the post */
	text?: string | null;
	/** List of media IDs attached to the post. */
	media_ids?: Array<string> | null;
	/** X-only: URL of the X post quoted by this post. Null when no quoted post is configured. */
	quote_post_url?: string | null;
	/** X-only: Whether this individual post is visible only to paying Subscribers. */
	subscribers_only?: boolean | null;
	/** X-only: Who can reply to this post. Null means X's default (everyone can reply). */
	reply_settings?: string | null;
	/** X-only: Whether this post is labeled as a paid partnership. */
	paid_partnership?: boolean | null;
	/** X-only: Whether this post is labeled as made with AI. */
	made_with_ai?: boolean | null;
	/** Whether the link-preview card is suppressed for this post. */
	hide_link_preview?: boolean | null;
};

/** Settings specific to X (Twitter) */
export type TypefullyXSettings = {
	/** URL of the X post to reply to. When provided, the first post in your thread will be posted as a reply. */
	reply_to_url?: string | null;
	/** ID of the X community to post to. Find the ID in the community URL (e.g., x.com/i/communities/1493446837214187523). You must have permission to post to the community, otherwise publishing will fail. */
	community_id?: string | null;
	/** When posting to a community, whether to also share the post to your timeline/followers. Defaults to true if not specified. Only has an effect when community_id is provided. */
	share_with_followers?: boolean | null;
};

export type TypefullyOperationInputs = {
	'comments.add': {
		social_set_id: number;
		draft_id: number;
		comment_thread_id: string;
		/** Plain-text comment body. The server derives the stored rich_text from this. */
		text: string;
	};
	'comments.createThread': {
		social_set_id: number;
		draft_id: number;
		post_index?: number | number | null;
		platform?:
			| 'x'
			| 'linkedin'
			| 'mastodon'
			| 'threads'
			| 'bluesky'
			| 'substack'
			| null
			| 'x_article';
		selected_text: string;
		occurrence?: number;
		/** Plain-text comment body. The server derives the stored rich_text from this. */
		text: string;
	};
	'comments.delete': {
		social_set_id: number;
		draft_id: number;
		comment_thread_id: string;
		comment_id: string;
	};
	'comments.deleteThread': {
		social_set_id: number;
		draft_id: number;
		comment_thread_id: string;
	};
	'comments.listThreads': {
		social_set_id: number;
		draft_id: number;
		/** Optional platform filter. */
		platform?:
			| 'x'
			| 'linkedin'
			| 'mastodon'
			| 'threads'
			| 'bluesky'
			| 'substack'
			| 'x_article'
			| null;
		/** Resolution filter. Defaults to `unresolved`, so resolved threads are omitted unless you request `resolved` or `all`. */
		status?: 'unresolved' | 'resolved' | 'all';
		limit?: number;
		offset?: number;
	};
	'comments.resolveThread': {
		social_set_id: number;
		draft_id: number;
		comment_thread_id: string;
	};
	'comments.update': {
		social_set_id: number;
		draft_id: number;
		comment_thread_id: string;
		comment_id: string;
		/** Plain-text comment body. The server derives the stored rich_text from this. */
		text: string;
	};
	'drafts.create': {
		social_set_id: number;
		/** Platform configurations for each social media platform */
		platforms: TypefullyPlatformsInput;
		/** Draft title, for internal organization only; not posted to social media. */
		draft_title?: string | null;
		/** Plain text scratchpad notes for the draft. Formatting is stripped. */
		scratchpad_text?: string | null;
		/** Tag slugs (not names). Tags must already exist in the social set - list them via /tags. */
		tags?: Array<string>;
		/** Whether to generate a public share URL for this draft. When true, anyone with the URL can view the draft content. */
		share?: boolean;
		/** When to publish: "now" (immediate), "next-free-slot" (next available posting slot), or a future ISO 8601 datetime with timezone. Omit to save as a draft. Mutually exclusive with `plan_at`. "now" is asynchronous: the response returns `publish_state`="in_progress" while `status` stays "draft" and… */
		publish_at?: (string | 'now' | 'next-free-slot') | null;
		/** When to plan the draft. A planned draft is dated but inert: it shows on the queue and calendar at its date but never auto-publishes until confirmed by later setting `publish_at`. Accepts "next-free-slot" or a future ISO 8601 datetime with timezone ("now" is not valid). Mutually exclusive with… */
		plan_at?: (string | 'next-free-slot') | null;
	};
	'drafts.delete': {
		social_set_id: number;
		draft_id: number;
	};
	'drafts.get': {
		social_set_id: number;
		draft_id: number;
		/** When true, render `posts[*].text` as plain user-visible text without `<typ:comment-thread>` markers, and render X Article `content_markdown` without comment markers. Use only for read-only flows (LLM context windows, exports). The default (false) emits markers so a round-trip back to PATCH… */
		exclude_comment_markers?: boolean;
	};
	'drafts.list': {
		social_set_id: number;
		/** Filter by draft status. 'draft' = saved but not scheduled. 'scheduled' = queued to auto-publish at its scheduled_date. 'planned' = dated but inert: it has a scheduled_date but will NOT auto-publish until confirmed (by setting publish_at). A planned draft whose scheduled_date has passed is NOT… */
		status?:
			| 'draft'
			| 'published'
			| 'scheduled'
			| 'planned'
			| 'error'
			| 'publishing'
			| null;
		tag?: Array<string> | null;
		order_by?:
			| 'created_at'
			| '-created_at'
			| 'updated_at'
			| '-updated_at'
			| 'scheduled_date'
			| '-scheduled_date'
			| 'published_at'
			| '-published_at';
		/** Maximum number of items to return per page */
		limit?: number | null;
		/** Number of items to skip from the beginning */
		offset?: number;
	};
	'drafts.update': {
		social_set_id: number;
		draft_id: number;
		/** Render the response's `posts[*].text` as plain text without `<typ:comment-thread>` markers, and render X Article `content_markdown` without comment markers. Render-only — does not affect request-body validation. */
		exclude_comment_markers?: boolean;
		/** Platform configurations. Only provided platforms will be updated; omitted platforms remain unchanged. */
		platforms?: TypefullyPlatformsInput | null;
		/** Draft title, for internal organization only; not posted to social media. Omit to keep unchanged. */
		draft_title?: string | null;
		/** Plain text scratchpad notes for the draft. Formatting is stripped. Omit to keep unchanged. */
		scratchpad_text?: string | null;
		/** Tag slugs (not names). Tags must already exist in the social set - list them via /tags. Omit to keep unchanged. */
		tags?: Array<string> | null;
		/** Whether to generate a public share URL. Omit to keep unchanged. */
		share?: boolean | null;
		/** When to publish: "now" (immediate), "next-free-slot", or a future ISO 8601 datetime with timezone. On a planned draft, a datetime or "next-free-slot" confirms it into a real schedule (echo its `scheduled_date` to keep the date); "now" publishes it immediately. Explicit null returns it to plain… */
		publish_at?: (string | 'now' | 'next-free-slot') | null;
		/** When to plan. A planned draft is dated but inert: on the queue and calendar but never auto-publishing until confirmed via `publish_at`. A future datetime with timezone or "next-free-slot" plans a plain draft, replans a planned one, or unschedules a scheduled one into a plan (requires publish… */
		plan_at?: (string | 'next-free-slot') | null;
		/** Comment-thread anchor preservation toggle. When false (the default), submitting `posts[*].text` or X Article `content_markdown` whose `<typ:comment-thread>` markers don't match the draft's stored comment threads is rejected with `409 COMMENTS_MARKER_MISMATCH`; re-include the missing markers and… */
		force_overwrite_comments?: boolean;
	};
	'engagements.create': {
		social_set_id: number;
		draft_id: number;
		/** Unpublished draft to publish after this one, in any social set where you have PUBLISH access. A draft following another parent moves to this one. */
		engagement_draft_id: number;
		/** How long after this draft publishes the engagement publishes, in seconds (at most 365 days). */
		offset_seconds: number;
		/** 'quote' = the engagement's first post quotes this draft's post on each platform. */
		engagement_kind: 'quote';
	};
	'engagements.detach': {
		social_set_id: number;
		draft_id: number;
		/** ID of the engagement: the engagement draft's own `draft_id`, as engagements.create and engagements.list return it. */
		engagement_id: number;
	};
	'engagements.getParent': {
		social_set_id: number;
		draft_id: number;
	};
	'engagements.list': {
		social_set_id: number;
		draft_id: number;
	};
	'engagements.update': {
		social_set_id: number;
		draft_id: number;
		/** ID of the engagement: the engagement draft's own `draft_id`, as engagements.create and engagements.list return it. */
		engagement_id: number;
		/** New delay after the parent, in seconds (at most 365 days), while the parent hasn't published. */
		offset_seconds: number;
	};
	'linkedin.resolveOrganization': {
		social_set_id: number;
		/** Public LinkedIn organization URL (company or school profile). */
		organization_url: string;
	};
	'media.createUpload': {
		social_set_id: number;
		/** Original filename with extension (e.g., 'image.jpg', 'video.mp4'). Used for MIME type detection and display. Allowed characters: letters, numbers, hyphens, underscores, periods, parentheses. Allowed extensions: .jpg, .jpeg, .png, .webp, .gif, .mp4, .mov, .pdf */
		file_name: string;
		/** Accessibility description for the media, used as alt text when publishing. Can also be set later with PATCH /media/{media_id}. Platform-specific character limits are validated when the media is attached to a draft. */
		alt_text?: string | null;
	};
	'media.get': {
		social_set_id: number;
		media_id: string;
	};
	'media.update': {
		social_set_id: number;
		media_id: string;
		/** Accessibility description for the media, used as alt text when publishing. Pass null to clear it. If omitted, the current value is kept. */
		alt_text?: string | null;
	};
	'queue.get': {
		social_set_id: number;
		start_date: string;
		end_date: string;
	};
	'queue.getSchedule': {
		social_set_id: number;
	};
	'queue.replaceSchedule': {
		social_set_id: number;
		/** New schedule rules (full replacement). */
		rules: Array<TypefullyQueueScheduleRuleSchemaInput>;
	};
	'socialSets.get': {
		social_set_id: number;
	};
	'socialSets.list': {
		/** Maximum number of items to return per page */
		limit?: number | null;
		/** Number of items to skip from the beginning */
		offset?: number;
	};
	'tags.create': {
		social_set_id: number;
		/** Display name for the tag. The slug will be auto-generated from this name. */
		name: string;
	};
	'tags.list': {
		social_set_id: number;
		/** Maximum number of items to return per page */
		limit?: number | null;
		/** Number of items to skip from the beginning */
		offset?: number;
	};
	'user.get': Record<string, never>;
};

export type TypefullyOperationOutputs = {
	'comments.add': TypefullyCommentThreadResponse;
	'comments.createThread': TypefullyCommentThreadResponse;
	'comments.delete': {
		/** Typefully accepted the call; it answered with no body. */
		success: true;
	};
	'comments.deleteThread': {
		/** Typefully accepted the call; it answered with no body. */
		success: true;
	};
	'comments.listThreads': TypefullyCommentThreadListResponse;
	'comments.resolveThread': TypefullyCommentThreadResponse;
	'comments.update': TypefullyCommentThreadResponse;
	'drafts.create': TypefullyDraftDetailResponse;
	'drafts.delete': {
		/** Typefully accepted the call; it answered with no body. */
		success: true;
	};
	'drafts.get': TypefullyDraftDetailResponse;
	'drafts.list': TypefullyPagedDraftListResponse;
	'drafts.update': TypefullyDraftDetailResponse;
	'engagements.create': TypefullyEngagementResponse;
	'engagements.detach': {
		/** Typefully accepted the call; it answered with no body. */
		success: true;
	};
	'engagements.getParent': TypefullyParentDraftResponse;
	'engagements.list': TypefullyEngagementListResponse;
	'engagements.update': TypefullyEngagementResponse;
	'linkedin.resolveOrganization': TypefullyLinkedInOrganizationFromURLResponse;
	'media.createUpload': TypefullyMediaUploadResponse;
	'media.get': TypefullyMediaStatusResponse;
	'media.update': TypefullyMediaStatusResponse;
	'queue.get': TypefullyQueueResponse;
	'queue.getSchedule': TypefullyQueueScheduleResponse;
	'queue.replaceSchedule': TypefullyQueueScheduleResponse;
	'socialSets.get': TypefullySocialSetDetailResponse;
	'socialSets.list': TypefullyPagedSocialSetListResponse;
	'tags.create': TypefullyTagResponse;
	'tags.list': TypefullyPagedTagResponse;
	'user.get': TypefullyUserResponse;
};
