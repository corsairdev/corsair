// Generated with endpoints/operation-types.ts from Getxapi's OpenAPI spec:
// one entry per operation in getxapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { getxapiSchemaEntry } from './openapi-schema';
import { createGetxapiOperation as op } from './operations';

export const getxapiEndpointsNested = {
	account: {
		get: op('account.get'),
		listPayments: op('account.listPayments'),
	},
	articles: {
		get: op('articles.get'),
	},
	communities: {
		get: op('communities.get'),
	},
	feedback: {
		get: op('feedback.get'),
		list: op('feedback.list'),
		send: op('feedback.send'),
	},
	lists: {
		listMembers: op('lists.listMembers'),
	},
	monitors: {
		create: op('monitors.create'),
		delete: op('monitors.delete'),
		getHealth: op('monitors.getHealth'),
		list: op('monitors.list'),
		update: op('monitors.update'),
	},
	posts: {
		get: op('posts.get'),
		getMany: op('posts.getMany'),
		getThread: op('posts.getThread'),
		listReplies: op('posts.listReplies'),
		listReposters: op('posts.listReposters'),
		search: op('posts.search'),
		searchSuccessful: op('posts.searchSuccessful'),
	},
	spaces: {
		get: op('spaces.get'),
	},
	trends: {
		list: op('trends.list'),
		listLocations: op('trends.listLocations'),
	},
	users: {
		checkRelationship: op('users.checkRelationship'),
		get: op('users.get'),
		getAbout: op('users.getAbout'),
		getById: op('users.getById'),
		getMany: op('users.getMany'),
		getStatus: op('users.getStatus'),
		listAffiliates: op('users.listAffiliates'),
		listExpandedPosts: op('users.listExpandedPosts'),
		listFollowers: op('users.listFollowers'),
		listFollowersWithMessaging: op('users.listFollowersWithMessaging'),
		listFollowing: op('users.listFollowing'),
		listFollowingWithMessaging: op('users.listFollowingWithMessaging'),
		listMedia: op('users.listMedia'),
		listMentions: op('users.listMentions'),
		listPosts: op('users.listPosts'),
		listPostsAndReplies: op('users.listPostsAndReplies'),
		listVerifiedFollowers: op('users.listVerifiedFollowers'),
		search: op('users.search'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
		sendTest: op('webhooks.sendTest'),
	},
} as const;

export const getxapiEndpointSchemas = {
	'account.get': getxapiSchemaEntry('account.get'),
	'account.listPayments': getxapiSchemaEntry('account.listPayments'),
	'articles.get': getxapiSchemaEntry('articles.get'),
	'communities.get': getxapiSchemaEntry('communities.get'),
	'feedback.get': getxapiSchemaEntry('feedback.get'),
	'feedback.list': getxapiSchemaEntry('feedback.list'),
	'feedback.send': getxapiSchemaEntry('feedback.send'),
	'lists.listMembers': getxapiSchemaEntry('lists.listMembers'),
	'monitors.create': getxapiSchemaEntry('monitors.create'),
	'monitors.delete': getxapiSchemaEntry('monitors.delete'),
	'monitors.getHealth': getxapiSchemaEntry('monitors.getHealth'),
	'monitors.list': getxapiSchemaEntry('monitors.list'),
	'monitors.update': getxapiSchemaEntry('monitors.update'),
	'posts.get': getxapiSchemaEntry('posts.get'),
	'posts.getMany': getxapiSchemaEntry('posts.getMany'),
	'posts.getThread': getxapiSchemaEntry('posts.getThread'),
	'posts.listReplies': getxapiSchemaEntry('posts.listReplies'),
	'posts.listReposters': getxapiSchemaEntry('posts.listReposters'),
	'posts.search': getxapiSchemaEntry('posts.search'),
	'posts.searchSuccessful': getxapiSchemaEntry('posts.searchSuccessful'),
	'spaces.get': getxapiSchemaEntry('spaces.get'),
	'trends.list': getxapiSchemaEntry('trends.list'),
	'trends.listLocations': getxapiSchemaEntry('trends.listLocations'),
	'users.checkRelationship': getxapiSchemaEntry('users.checkRelationship'),
	'users.get': getxapiSchemaEntry('users.get'),
	'users.getAbout': getxapiSchemaEntry('users.getAbout'),
	'users.getById': getxapiSchemaEntry('users.getById'),
	'users.getMany': getxapiSchemaEntry('users.getMany'),
	'users.getStatus': getxapiSchemaEntry('users.getStatus'),
	'users.listAffiliates': getxapiSchemaEntry('users.listAffiliates'),
	'users.listExpandedPosts': getxapiSchemaEntry('users.listExpandedPosts'),
	'users.listFollowers': getxapiSchemaEntry('users.listFollowers'),
	'users.listFollowersWithMessaging': getxapiSchemaEntry(
		'users.listFollowersWithMessaging',
	),
	'users.listFollowing': getxapiSchemaEntry('users.listFollowing'),
	'users.listFollowingWithMessaging': getxapiSchemaEntry(
		'users.listFollowingWithMessaging',
	),
	'users.listMedia': getxapiSchemaEntry('users.listMedia'),
	'users.listMentions': getxapiSchemaEntry('users.listMentions'),
	'users.listPosts': getxapiSchemaEntry('users.listPosts'),
	'users.listPostsAndReplies': getxapiSchemaEntry('users.listPostsAndReplies'),
	'users.listVerifiedFollowers': getxapiSchemaEntry(
		'users.listVerifiedFollowers',
	),
	'users.search': getxapiSchemaEntry('users.search'),
	'webhooks.delete': getxapiSchemaEntry('webhooks.delete'),
	'webhooks.list': getxapiSchemaEntry('webhooks.list'),
	'webhooks.sendTest': getxapiSchemaEntry('webhooks.sendTest'),
} satisfies RequiredPluginEndpointSchemas<typeof getxapiEndpointsNested>;

export const getxapiEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Get your GetXAPI account details, credit balance, and usage summary via API. Free endpoint, 30 requests/min.',
	},
	'account.listPayments': {
		riskLevel: 'read',
		description:
			'Get your GetXAPI payment and top-up history via API. Free endpoint, 30 requests/min.',
	},
	'articles.get': {
		riskLevel: 'read',
		description:
			'Get a public article by the ID of the post that wraps it. Vendor price: $0.001 per request.',
	},
	'communities.get': {
		riskLevel: 'read',
		description:
			'Get X community details (name, banner, members, rules, admins, topic). $0.001 per call.',
	},
	'feedback.get': {
		riskLevel: 'read',
		description:
			'One report by id: its state (new, triaged, shipped, declined) and any note from us. Free, no credits used.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description:
			"Your account's reports, newest first, optionally filtered by state. Recovers an id you did not save. Free, no credits used.",
	},
	'feedback.send': {
		riskLevel: 'destructive',
		description:
			'Open a report with GetXAPI: a bug, a missing capability, or an idea. Tied to your account so we can follow up. Free, no credits used, 10 calls/min across the feedback endpoints and 50 new reports a day.',
	},
	'lists.listMembers': {
		riskLevel: 'read',
		description:
			'Get all members of a public Twitter/X list via API. $0.001 per call, ~20 users per call. GetXAPI list members endpoint documentation.',
	},
	'monitors.create': {
		riskLevel: 'destructive',
		description:
			'Start watching an X account and deliver new posts to an existing monitoring webhook. Uses a paid Monitoring plan slot.',
	},
	'monitors.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Stop watching an account and free the plan slot it occupied. This is the only way to free a slot; pausing keeps it. The webhook is not deleted. **Rate limit:** 30 requests per minute. Shared across every API key on your account.',
	},
	'monitors.getHealth': {
		riskLevel: 'read',
		description:
			'Service status plus your active and paused monitor counts and pending, delivered and failed delivery counts for the last 24 hours. **Rate limit:** 60 requests per minute. Shared across every API key on your account.',
	},
	'monitors.list': {
		riskLevel: 'read',
		description:
			'Return every monitor on your account, active and paused. Both states hold a plan slot. Includes requested_tier and effective_tier, plus a rolling 24-hour match count. **Rate limit:** 60 requests per minute. Shared across every API key on your account.',
	},
	'monitors.update': {
		riskLevel: 'destructive',
		description:
			'Pause, resume, change detection tier, toggle replies, or repoint a monitor at a different webhook. Resuming re-baselines, so tweets posted while paused are not replayed. At least one changeable field is required. **Rate limit:** 30 requests per minute, or 20 requests per minute when `action` is `resume`. Shared across every API key on your account.',
	},
	'posts.get': {
		riskLevel: 'read',
		description:
			'Get a single tweet with full author, media, and engagement data via API. $0.001 per call. GetXAPI tweet detail endpoint with response examples.',
	},
	'posts.getMany': {
		riskLevel: 'destructive',
		description:
			"Look up to 100 tweets by ID in one API call. $0.002 per request. Ids that can't be returned are listed in not_found.",
	},
	'posts.getThread': {
		riskLevel: 'read',
		description:
			'Resolve a linear self-thread from any tweet in the thread. $0.005 per call. GetXAPI tweet thread endpoint documentation.',
	},
	'posts.listReplies': {
		riskLevel: 'read',
		description:
			'Fetch all replies to a tweet via API. $0.001 per call, ~20 replies per call. GetXAPI tweet replies endpoint documentation.',
	},
	'posts.listReposters': {
		riskLevel: 'read',
		description:
			'Fetch the list of users who reposted (retweeted) a given tweet. $0.001 per call, ~20 users per call. GetXAPI tweet retweeters endpoint.',
	},
	'posts.search': {
		riskLevel: 'read',
		description:
			'Search tweets with advanced operators using GetXAPI. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 tweets. Twitter API search endpoint with code examples.',
	},
	'posts.searchSuccessful': {
		riskLevel: 'read',
		description:
			'Search posts using the alternative search transport. The vendor charges $0.0015 per successful call.',
	},
	'spaces.get': {
		riskLevel: 'read',
		description:
			'Fetch X/Twitter Space metadata (title, host, state, listener counts) via API. $0.001 per call. GetXAPI Spaces info endpoint documentation.',
	},
	'trends.list': {
		riskLevel: 'read',
		description:
			'Fetch the current top X/Twitter trends for any country or city via API. $0.001 per call. GetXAPI trends endpoint documentation.',
	},
	'trends.listLocations': {
		riskLevel: 'read',
		description:
			'List every location X/Twitter offers trends for, with WOEIDs, via API. $0.001 per call. GetXAPI trend locations endpoint documentation.',
	},
	'users.checkRelationship': {
		riskLevel: 'read',
		description:
			'Check whether the source account follows the target account. Vendor price: $0.001 per request.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Get Twitter user profiles, followers, verified status via API. $0.001 per call. GetXAPI user info endpoint documentation with examples.',
	},
	'users.getAbout': {
		riskLevel: 'read',
		description:
			'Get Twitter account metadata including creation location and username history via API. $0.001 per call. GetXAPI user about endpoint.',
	},
	'users.getById': {
		riskLevel: 'read',
		description:
			'Look up Twitter user profiles by numeric ID via API. $0.001 per call. GetXAPI user info by ID endpoint with response examples.',
	},
	'users.getMany': {
		riskLevel: 'destructive',
		description:
			'Look up to 100 Twitter user profiles by numeric ID in one API call. $0.001 per request. Suspended accounts are listed in unavailable, unknown ids in not_found.',
	},
	'users.getStatus': {
		riskLevel: 'read',
		description:
			'Check whether a Twitter account is alive, suspended, or deleted. $0.001 per call. Reliable ban/suspension check via a third-party lookup.',
	},
	'users.listAffiliates': {
		riskLevel: 'read',
		description:
			'Get affiliated accounts of a verified Twitter/X organization via API. $0.001 per call, ~20 users per call. GetXAPI affiliates endpoint with pagination.',
	},
	'users.listExpandedPosts': {
		riskLevel: 'read',
		description:
			"Fetch a Twitter user's recent tweets-and-replies timeline with self-thread expansion. $0.003 per call, 40 raw results per page. GetXAPI complete tweets endpoint.",
	},
	'users.listFollowers': {
		riskLevel: 'read',
		description:
			"Get a Twitter user's followers list with profile details via API. $0.001 per call, ~20 users per call. GetXAPI followers endpoint docs.",
	},
	'users.listFollowersWithMessaging': {
		riskLevel: 'read',
		description:
			"Get a Twitter user's followers list with up to ~70 results per page and canDm field. $0.001 per call. GetXAPI followers v2 endpoint docs.",
	},
	'users.listFollowing': {
		riskLevel: 'read',
		description:
			'Get accounts a Twitter user is following via API. $0.001 per call, ~20 users per call. GetXAPI following endpoint documentation.',
	},
	'users.listFollowingWithMessaging': {
		riskLevel: 'read',
		description:
			'Get accounts a Twitter user is following with up to ~70 results per page and canDm field. $0.001 per call. GetXAPI following v2 endpoint docs.',
	},
	'users.listMedia': {
		riskLevel: 'read',
		description:
			'Fetch tweets containing images and videos from a Twitter user via API. $0.001 per call, ~20 results per call. GetXAPI user media endpoint.',
	},
	'users.listMentions': {
		riskLevel: 'read',
		description:
			'Fetch recent tweets that mention a Twitter user via API. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 mentions. GetXAPI user mentions endpoint.',
	},
	'users.listPosts': {
		riskLevel: 'read',
		description:
			'Fetch all tweets posted by a Twitter user via API. $0.001 per call, ~20 tweets per call — just $0.05 per 1,000 tweets. GetXAPI user tweets endpoint.',
	},
	'users.listPostsAndReplies': {
		riskLevel: 'read',
		description:
			'Fetch tweets and replies posted by a Twitter user via API. $0.001 per call, ~20 results per call. GetXAPI tweets and replies endpoint.',
	},
	'users.listVerifiedFollowers': {
		riskLevel: 'read',
		description:
			"Get a user's verified (blue check) followers via API. $0.001 per call, ~20 users per call. GetXAPI verified followers endpoint docs.",
	},
	'users.search': {
		riskLevel: 'read',
		description:
			'Search for Twitter/X users by keyword, username, or topic. $0.001 per call, ~20 users per call. GetXAPI user search endpoint with pagination.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a webhook and destroy its signing secret. Accepts webhook_id in the body or as a query parameter. POST is accepted on the same route for clients that cannot send a DELETE body. **Rate limit:** 10 requests per minute, shared across the POST and DELETE verbs. Shared across every API key on your account.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Return every webhook registered on your account. Signing secrets are never included. **Rate limit:** 60 requests per minute. Shared across every API key on your account.',
	},
	'webhooks.sendTest': {
		riskLevel: 'destructive',
		description:
			"Send a real, correctly signed test payload through the live delivery path and report the HTTP status your server returned. The test payload has type 'test' and no tweet field. Not retried. **Rate limit:** 5 requests per minute. A throttled call never contacts your webhook URL. Shared across every API key on your account.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof getxapiEndpointsNested>;
