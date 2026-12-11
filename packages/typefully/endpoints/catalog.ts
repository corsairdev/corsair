// Generated with endpoints/operation-types.ts from Typefully's OpenAPI spec:
// one entry per operation in typefully-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { typefullySchemaEntry } from './openapi-schema';
import { createTypefullyOperation as op } from './operations';

export const typefullyEndpointsNested = {
	comments: {
		add: op('comments.add'),
		createThread: op('comments.createThread'),
		delete: op('comments.delete'),
		deleteThread: op('comments.deleteThread'),
		listThreads: op('comments.listThreads'),
		resolveThread: op('comments.resolveThread'),
		update: op('comments.update'),
	},
	drafts: {
		create: op('drafts.create'),
		delete: op('drafts.delete'),
		get: op('drafts.get'),
		list: op('drafts.list'),
		update: op('drafts.update'),
	},
	engagements: {
		create: op('engagements.create'),
		detach: op('engagements.detach'),
		getParent: op('engagements.getParent'),
		list: op('engagements.list'),
		update: op('engagements.update'),
	},
	linkedin: {
		resolveOrganization: op('linkedin.resolveOrganization'),
	},
	media: {
		createUpload: op('media.createUpload'),
		get: op('media.get'),
		update: op('media.update'),
	},
	queue: {
		get: op('queue.get'),
		getSchedule: op('queue.getSchedule'),
		replaceSchedule: op('queue.replaceSchedule'),
	},
	socialSets: {
		get: op('socialSets.get'),
		list: op('socialSets.list'),
	},
	tags: {
		create: op('tags.create'),
		list: op('tags.list'),
	},
	user: {
		get: op('user.get'),
	},
} as const;

export const typefullyEndpointSchemas = {
	'comments.add': typefullySchemaEntry('comments.add'),
	'comments.createThread': typefullySchemaEntry('comments.createThread'),
	'comments.delete': typefullySchemaEntry('comments.delete'),
	'comments.deleteThread': typefullySchemaEntry('comments.deleteThread'),
	'comments.listThreads': typefullySchemaEntry('comments.listThreads'),
	'comments.resolveThread': typefullySchemaEntry('comments.resolveThread'),
	'comments.update': typefullySchemaEntry('comments.update'),
	'drafts.create': typefullySchemaEntry('drafts.create'),
	'drafts.delete': typefullySchemaEntry('drafts.delete'),
	'drafts.get': typefullySchemaEntry('drafts.get'),
	'drafts.list': typefullySchemaEntry('drafts.list'),
	'drafts.update': typefullySchemaEntry('drafts.update'),
	'engagements.create': typefullySchemaEntry('engagements.create'),
	'engagements.detach': typefullySchemaEntry('engagements.detach'),
	'engagements.getParent': typefullySchemaEntry('engagements.getParent'),
	'engagements.list': typefullySchemaEntry('engagements.list'),
	'engagements.update': typefullySchemaEntry('engagements.update'),
	'linkedin.resolveOrganization': typefullySchemaEntry(
		'linkedin.resolveOrganization',
	),
	'media.createUpload': typefullySchemaEntry('media.createUpload'),
	'media.get': typefullySchemaEntry('media.get'),
	'media.update': typefullySchemaEntry('media.update'),
	'queue.get': typefullySchemaEntry('queue.get'),
	'queue.getSchedule': typefullySchemaEntry('queue.getSchedule'),
	'queue.replaceSchedule': typefullySchemaEntry('queue.replaceSchedule'),
	'socialSets.get': typefullySchemaEntry('socialSets.get'),
	'socialSets.list': typefullySchemaEntry('socialSets.list'),
	'tags.create': typefullySchemaEntry('tags.create'),
	'tags.list': typefullySchemaEntry('tags.list'),
	'user.get': typefullySchemaEntry('user.get'),
} satisfies RequiredPluginEndpointSchemas<typeof typefullyEndpointsNested>;

export const typefullyEndpointMeta = {
	'comments.add': {
		riskLevel: 'write',
		description:
			'Adds a comment to an existing comment thread on a draft and returns the whole thread. Needs WRITE access to the social set.',
	},
	'comments.createThread': {
		riskLevel: 'write',
		description:
			"Create a new comment thread on a draft. A comment thread is the anchored discussion container; comments are the messages inside the thread. For post platforms (`x`, `linkedin`, `mastodon`, `threads`, `bluesky`, `substack`), provide `post_index` and anchor to a substring of that post's visible text using `selected_text`. Use `occurrence` to disambiguate when the same substring appears more than once; omit it to anchor on the first match.",
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a comment from a comment thread. If `comment_id` identifies the *root* (oldest) comment, the entire thread is deleted and the corresponding comment markers are removed from the text. Required permission: Authorship of the comment or WRITE access on the social set.',
	},
	'comments.deleteThread': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a comment thread with all its comments and removes its markers from the draft's text. Needs authorship of the thread or WRITE access to the social set.",
	},
	'comments.listThreads': {
		riskLevel: 'read',
		description:
			'Retrieve comment threads attached to a draft, ordered by creation time. Each thread includes the original `selected_text` snapshot and the full ordered list of comments. By default this endpoint returns only unresolved threads (`status=unresolved`). Use `status=resolved` to list resolved threads or `status=all` to list both unresolved and resolved threads.',
	},
	'comments.resolveThread': {
		riskLevel: 'write',
		description:
			"Resolves a comment thread on a draft and removes its markers from the draft's text. Needs authorship of the thread or WRITE access to the social set.",
	},
	'comments.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes the plain text of one of your comments and returns the whole thread. Only the comment's author can edit it.",
	},
	'drafts.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a draft for one or more platforms (X, LinkedIn, Mastodon, Threads, Bluesky, Substack Notes, or an X Article on its own). Without `publish_at` or `plan_at` it stays a draft; `plan_at` dates it without publishing; `publish_at` schedules it or, with "now", publishes it at once. `share: true` makes a public share URL. The account\'s Auto-Retweet, Auto-Plug and Natural Posting Time settings apply. Scheduling and publishing need PUBLISH access.',
	},
	'drafts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a draft in any status (draft, error, scheduled, published, publishing); deleting a scheduled draft cancels its post. Needs WRITE access to the social set.',
	},
	'drafts.get': {
		riskLevel: 'read',
		description:
			"Returns a draft with its content for every platform, status and dates. If it has comment threads, `posts[*].text` (and an X Article's `content_markdown`) carries Typefully's comment-thread markers: keep them exactly when sending the text back with drafts.update, or pass `exclude_comment_markers=true` for display only.",
	},
	'drafts.list': {
		riskLevel: 'read',
		description:
			"Lists a social set's drafts, most recently edited first, filtered by `status` or `tag`. Statuses: 'draft' (saved), 'planned' (dated, never auto-publishes until confirmed), 'scheduled' (auto-publishes at its `scheduled_date`), 'publishing', 'published' and 'error' (publishing failed). One page per call: pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null.",
	},
	'drafts.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates a draft: only the fields sent change. `plan_at` plans it or turns a scheduled draft back into a plan, `publish_at` schedules it or, with "now", publishes it at once, and an explicit null clears the date. Text must keep the comment-thread markers from drafts.get (409 COMMENTS_MARKER_MISMATCH otherwise) unless `force_overwrite_comments` resolves those threads. Scheduled drafts, scheduling and publishing need PUBLISH access.',
	},
	'engagements.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Makes another unpublished draft (`engagement_draft_id`, in any social set you can publish to) publish `offset_seconds` after this one (`draft_id`, the parent) and quote its post (`engagement_kind: quote`). If this draft already published, the engagement is scheduled for now plus the offset. Needs PUBLISH access to the engagement draft's social set.",
	},
	'engagements.detach': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Detaches an engagement so it no longer publishes after this draft. The engagement draft is kept: planned at its date if that is in the future, otherwise undated.',
	},
	'engagements.getParent': {
		riskLevel: 'read',
		description:
			"Returns the draft this engagement publishes after, with its first post per platform, even without access to the parent's social set.",
	},
	'engagements.list': {
		riskLevel: 'read',
		description:
			"Lists a draft's engagements: the drafts, in any social set, that publish a set time after this one and quote its post.",
	},
	'engagements.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes how long after this draft an engagement publishes (`offset_seconds`). Refused once this draft has published. Needs PUBLISH access to the engagement draft's social set.",
	},
	'linkedin.resolveOrganization': {
		riskLevel: 'read',
		description:
			"Resolves a LinkedIn company or school page URL into the organization's name and URN, to mention it in a LinkedIn post as `@[Company Name](urn:li:organization:123456)`. It resolves one URL; it is not a search.",
	},
	'media.createUpload': {
		riskLevel: 'write',
		description:
			'Starts a media upload (jpg, jpeg, png, webp, gif, mp4, mov or pdf) and returns a `media_id` and a presigned `upload_url`. PUT the raw file bytes to that URL with no other headers (any header breaks the signature, 403 SignatureDoesNotMatch) within an hour, poll media.get until it is ready, then use the `media_id` in a draft.',
	},
	'media.get': {
		riskLevel: 'read',
		description:
			"Returns an uploaded file's processing status. Poll it after the upload until the file is ready to use in drafts; media whose file never arrives within the upload URL's hour becomes 'failed'.",
	},
	'media.update': {
		riskLevel: 'write',
		description:
			"Sets or clears an uploaded file's `alt_text`. Alt text is copied into a draft when the media is attached, so set it before using the media; for media already in a draft, update it here and send the draft's content again with drafts.update.",
	},
	'queue.get': {
		riskLevel: 'read',
		description:
			"Returns the queue's slots between `start_date` and `end_date` (inclusive, in the social set's timezone, at most 62 days) with the scheduled and planned drafts in them. 'scheduled' drafts auto-publish at their date; 'planned' ones don't until confirmed.",
	},
	'queue.getSchedule': {
		riskLevel: 'read',
		description:
			"Returns a social set's queue schedule: the weekly posting slots (day, hour and minute rules) that `next-free-slot` uses. The schedule is created with defaults on first read.",
	},
	'queue.replaceSchedule': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Replaces all of a social set's queue slot rules at once (`h` 0-23, `m` 0-59, `days` mon-sun, no duplicate day and time); `rules=[]` empties the schedule. Needs ADMIN access to the social set.",
	},
	'socialSets.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a social set, including every configured social media platform (X, LinkedIn, Mastodon, Threads, Bluesky) with account details and profile information. Required permission: READ access to the social set.',
	},
	'socialSets.list': {
		riskLevel: 'read',
		description:
			"Lists the social sets (accounts) you can access, one page per call: the ones you own and the ones of teams you belong to. Pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null.",
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a new tag for a social set. The slug is automatically generated from the tag name, which must be unique per social set. Required permission: WRITE access to the social set.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			"Lists a social set's tags, ordered by slug, one page per call. Pass `limit` (up to 50, default 10) and `offset`, and fetch again with the next offset while the response's `next` is not null. Required permission: READ access to the social set.",
	},
	'user.get': {
		riskLevel: 'read',
		description:
			"Returns the Typefully user the API key belongs to: id, name, email, sign-up date and the key's label.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof typefullyEndpointsNested
>;
