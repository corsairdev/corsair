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
		description: 'Create a Threads media container.',
	},
	'containers.get': {
		riskLevel: 'read',
		description: "Get a media container's publishing status.",
	},
	'containers.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Publish a Threads media container.',
	},
	'insights.getMedia': {
		riskLevel: 'read',
		description: "Get a post's insights.",
	},
	'insights.getUser': {
		riskLevel: 'read',
		description: "Get a user's insights.",
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get a location in Threads.',
	},
	'locations.search': {
		riskLevel: 'read',
		description: 'Search locations to tag.',
	},
	'oembed.get': {
		riskLevel: 'read',
		description: 'Get embed HTML for a post or profile.',
	},
	'posts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Threads post.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Get a Threads media object.',
	},
	'posts.repost': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Repost a Threads post.',
	},
	'posts.search': {
		riskLevel: 'read',
		description: 'Search public Threads posts by keyword or topic tag.',
	},
	'profiles.listPosts': {
		riskLevel: 'read',
		description: "List a public profile's posts.",
	},
	'profiles.lookup': {
		riskLevel: 'read',
		description: 'Look up a public Threads profile.',
	},
	'replies.list': {
		riskLevel: 'read',
		description: 'List top-level replies to a post.',
	},
	'replies.listConversation': {
		riskLevel: 'read',
		description: 'List all replies to a post, flattened.',
	},
	'replies.listPending': {
		riskLevel: 'read',
		description: 'List pending replies to a post.',
	},
	'replies.reviewPending': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Approve or ignore a pending reply.',
	},
	'replies.setHidden': {
		riskLevel: 'write',
		description: 'Hide or unhide a reply.',
	},
	'tokens.debug': {
		riskLevel: 'read',
		description: 'Inspect an access token.',
	},
	'users.get': {
		riskLevel: 'read',
		description: "Get a Threads user's profile.",
	},
	'users.getPublishingLimit': {
		riskLevel: 'read',
		description: "Get a user's publishing quota usage.",
	},
	'users.listGhostPosts': {
		riskLevel: 'read',
		description: "List a user's ghost posts.",
	},
	'users.listMentions': {
		riskLevel: 'read',
		description: 'List posts that mention a user.',
	},
	'users.listReplies': {
		riskLevel: 'read',
		description: "List a user's replies.",
	},
	'users.listThreads': {
		riskLevel: 'read',
		description: "List a user's Threads posts.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof threadsEndpointsNested>;
