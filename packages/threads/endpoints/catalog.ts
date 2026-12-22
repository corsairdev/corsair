// Generated with endpoints/operation-types.ts from an OpenAPI document built from Meta's Threads API reference:
// one entry per operation in threads-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { threadsSchemaEntry } from './openapi-schema';
import { createThreadsOperation as op } from './operations';

export const threadsEndpointsNested = {
	containers: {
		create: op('containers.create'),
		get: op('containers.get'),
		publish: op('containers.publish'),
	},
	insights: {
		getMedia: op('insights.getMedia'),
		getUser: op('insights.getUser'),
	},
	locations: {
		get: op('locations.get'),
		search: op('locations.search'),
	},
	oembed: {
		get: op('oembed.get'),
	},
	posts: {
		delete: op('posts.delete'),
		get: op('posts.get'),
		repost: op('posts.repost'),
		search: op('posts.search'),
	},
	profiles: {
		listPosts: op('profiles.listPosts'),
		lookup: op('profiles.lookup'),
	},
	replies: {
		list: op('replies.list'),
		listConversation: op('replies.listConversation'),
		listPending: op('replies.listPending'),
		reviewPending: op('replies.reviewPending'),
		setHidden: op('replies.setHidden'),
	},
	tokens: {
		debug: op('tokens.debug'),
	},
	users: {
		get: op('users.get'),
		getPublishingLimit: op('users.getPublishingLimit'),
		listGhostPosts: op('users.listGhostPosts'),
		listMentions: op('users.listMentions'),
		listReplies: op('users.listReplies'),
		listThreads: op('users.listThreads'),
	},
} as const;

export const threadsEndpointSchemas = {
	'containers.create': threadsSchemaEntry('containers.create'),
	'containers.get': threadsSchemaEntry('containers.get'),
	'containers.publish': threadsSchemaEntry('containers.publish'),
	'insights.getMedia': threadsSchemaEntry('insights.getMedia'),
	'insights.getUser': threadsSchemaEntry('insights.getUser'),
	'locations.get': threadsSchemaEntry('locations.get'),
	'locations.search': threadsSchemaEntry('locations.search'),
	'oembed.get': threadsSchemaEntry('oembed.get'),
	'posts.delete': threadsSchemaEntry('posts.delete'),
	'posts.get': threadsSchemaEntry('posts.get'),
	'posts.repost': threadsSchemaEntry('posts.repost'),
	'posts.search': threadsSchemaEntry('posts.search'),
	'profiles.listPosts': threadsSchemaEntry('profiles.listPosts'),
	'profiles.lookup': threadsSchemaEntry('profiles.lookup'),
	'replies.list': threadsSchemaEntry('replies.list'),
	'replies.listConversation': threadsSchemaEntry('replies.listConversation'),
	'replies.listPending': threadsSchemaEntry('replies.listPending'),
	'replies.reviewPending': threadsSchemaEntry('replies.reviewPending'),
	'replies.setHidden': threadsSchemaEntry('replies.setHidden'),
	'tokens.debug': threadsSchemaEntry('tokens.debug'),
	'users.get': threadsSchemaEntry('users.get'),
	'users.getPublishingLimit': threadsSchemaEntry('users.getPublishingLimit'),
	'users.listGhostPosts': threadsSchemaEntry('users.listGhostPosts'),
	'users.listMentions': threadsSchemaEntry('users.listMentions'),
	'users.listReplies': threadsSchemaEntry('users.listReplies'),
	'users.listThreads': threadsSchemaEntry('users.listThreads'),
} satisfies RequiredPluginEndpointSchemas<typeof threadsEndpointsNested>;

export const threadsEndpointMeta = {
	'containers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a media container for a text, image, video or carousel post, a reply (`reply_to_id`) or a quote (`quote_post_id`), with optional polls, spoilers, text attachments, GIFs, topic tags, location tags and reply controls. Publish it with containers.publish; with `auto_publish_text` a text post is published at once. Each type needs its payload: `text` for TEXT, `image_url` for IMAGE, `video_url` for VIDEO and `children` (2 to 20 item containers) for CAROUSEL. `crossreshare_to_ig` needs threads_share_to_instagram, which is not in the default scopes.',
	},
	'containers.get': {
		riskLevel: 'read',
		description:
			"Reads a media container's publishing status: IN_PROGRESS, FINISHED, PUBLISHED, ERROR (with `error_message`) or EXPIRED (not published within 24 hours). Meta recommends checking once a minute for no more than 5 minutes.",
	},
	'containers.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Publishes a media container created with containers.create and returns the new post's id. Profiles can publish 250 posts and 1,000 replies in a rolling 24-hour window (users.getPublishingLimit reads the usage); Meta suggests waiting about 30 seconds after creating a container before publishing it. Needs threads_content_publish.",
	},
	'insights.getMedia': {
		riskLevel: 'read',
		description:
			"Reads a post's metrics: views, likes, replies, reposts, quotes and shares (`metric`, comma-separated).",
	},
	'insights.getUser': {
		riskLevel: 'read',
		description:
			"Reads the user's account metrics: views, likes, replies, reposts, quotes, clicks, followers_count and follower demographics (100 followers or more), optionally between `since` and `until`.",
	},
	'locations.get': {
		riskLevel: 'read',
		description:
			'Reads a location by id: name, address, city, country, postal code and coordinates.',
	},
	'locations.search': {
		riskLevel: 'read',
		description:
			'Searches locations to tag in a post by text (`q`), by `latitude` and `longitude` together, or both. A profile can run 500 location searches in a rolling 24-hour window. Needs threads_location_tagging; with standard access Meta answers a fixed search ("Menlo Park") instead of the query.',
	},
	'oembed.get': {
		riskLevel: 'read',
		description:
			'Returns embed HTML for a public Threads post or profile URL (`https://www.threads.com/@{username}/post/{shortcode}` or the profile link), with an optional `maxwidth` between 320 and 658 pixels.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes one of the user's posts and returns `{ success, deleted_id }`. A profile can delete 100 posts in a rolling 24-hour window. Needs threads_delete.",
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Reads one Threads post, reply or repost by id: text, media type and URL, permalink, owner, timestamp, quote and reply flags, poll, topic tag, location and the other fields named in `fields`.',
	},
	'posts.repost': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Reposts a Threads post to the user's profile and returns the repost's id. Needs threads_content_publish; without advanced access an app can only act for its Threads testers.",
	},
	'posts.search': {
		riskLevel: 'read',
		description:
			"Searches public Threads posts by keyword (`search_mode=KEYWORD`) or topic tag (`TAG`), ranked by `search_type` TOP or RECENT, optionally filtered by media type, author username or date range. Search results leave out `owner`. A user can send 2,200 queries in a rolling 24-hour window. Needs threads_keyword_search; under standard access it only returns the user's own posts.",
	},
	'profiles.listPosts': {
		riskLevel: 'read',
		description:
			'Lists the public posts of a Threads profile by username, with cursor paging and an optional date range. Needs threads_profile_discovery; under standard access it only reads official Meta accounts such as @meta and @threads.',
	},
	'profiles.lookup': {
		riskLevel: 'read',
		description:
			'Looks up a public Threads profile by username: name, biography, verification, follower count and engagement totals. A user can send 1,000 profile discovery requests in a rolling 24-hour window. Needs threads_profile_discovery; under standard access it only reads official Meta accounts such as @meta and @threads.',
	},
	'replies.list': {
		riskLevel: 'read',
		description:
			'Lists the top-level replies to a post, newest first (`reverse=false` for oldest first), with cursor paging: send `before` or `after`, not both.',
	},
	'replies.listConversation': {
		riskLevel: 'read',
		description:
			"Lists every reply in a post's conversation, nested replies included, as one flattened list with cursor paging: send `before` or `after`, not both.",
	},
	'replies.listPending': {
		riskLevel: 'read',
		description:
			'Lists the pending and ignored replies on a post created with `enable_reply_approvals`, each with its `reply_approval_status`. `approval_status` keeps only one kind. Page with `before` or `after`, not both.',
	},
	'replies.reviewPending': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Approves (`approve: true`) a pending reply, which makes it public, or ignores it (`approve: false`).',
	},
	'replies.setHidden': {
		riskLevel: 'write',
		description:
			"Hides (`hide: true`) or unhides (`hide: false`) a reply to one of the user's posts.",
	},
	'tokens.debug': {
		riskLevel: 'read',
		description:
			"Inspects an access token issued by the same app: whether it is an app or user token, the app, validity, scopes, user id, and when the token and the app's data access expire.",
	},
	'users.get': {
		riskLevel: 'read',
		description:
			"Reads the connected user's Threads profile: id, username, name, profile picture, biography and verification. Only the app-scoped user (the token's owner, or `me`) can be read; use profiles.lookup for other public profiles.",
	},
	'users.getPublishingLimit': {
		riskLevel: 'read',
		description:
			"Reads the user's usage against Threads' rolling 24-hour quotas: posts (`quota_usage`/`config`), replies, deletes and location searches, each with its total and window.",
	},
	'users.listGhostPosts': {
		riskLevel: 'read',
		description:
			"Lists the user's ghost posts (text posts archived automatically after 24 hours) with their `ghost_post_status`, ACTIVE or ARCHIVED.",
	},
	'users.listMentions': {
		riskLevel: 'read',
		description:
			'Lists public posts that mention the user, with cursor paging and an optional date range. Under standard access it only returns mentions by Threads testers of the app.',
	},
	'users.listReplies': {
		riskLevel: 'read',
		description:
			'Lists the replies the user wrote, newest first, with cursor paging and an optional date range.',
	},
	'users.listThreads': {
		riskLevel: 'read',
		description:
			'Lists the posts the user created, newest first, with cursor paging (`before`/`after`), an optional `since`/`until` date range and `limit` (default 25, max 100). `fields` picks the media fields returned.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof threadsEndpointsNested>;
