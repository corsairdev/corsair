// Generated with endpoints/operation-types.ts from Twitterdata's OpenAPI spec:
// one entry per operation in twitterdata-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { twitterdataSchemaEntry } from './openapi-schema';
import { createTwitterdataOperation as op } from './operations';

export const twitterdataEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
	},
	analytics: {
		getMindshare: op('analytics.getMindshare'),
		getOverview: op('analytics.getOverview'),
		getSentiment: op('analytics.getSentiment'),
		listRankings: op('analytics.listRankings'),
	},
	posts: {
		getMany: op('posts.getMany'),
		listReplies: op('posts.listReplies'),
		search: op('posts.search'),
	},
	users: {
		get: op('users.get'),
		listFollowers: op('users.listFollowers'),
		listFollowing: op('users.listFollowing'),
		listPosts: op('users.listPosts'),
		listReplies: op('users.listReplies'),
		search: op('users.search'),
	},
} as const;

export const twitterdataEndpointSchemas = {
	'account.getCredits': twitterdataSchemaEntry('account.getCredits'),
	'analytics.getMindshare': twitterdataSchemaEntry('analytics.getMindshare'),
	'analytics.getOverview': twitterdataSchemaEntry('analytics.getOverview'),
	'analytics.getSentiment': twitterdataSchemaEntry('analytics.getSentiment'),
	'analytics.listRankings': twitterdataSchemaEntry('analytics.listRankings'),
	'posts.getMany': twitterdataSchemaEntry('posts.getMany'),
	'posts.listReplies': twitterdataSchemaEntry('posts.listReplies'),
	'posts.search': twitterdataSchemaEntry('posts.search'),
	'users.get': twitterdataSchemaEntry('users.get'),
	'users.listFollowers': twitterdataSchemaEntry('users.listFollowers'),
	'users.listFollowing': twitterdataSchemaEntry('users.listFollowing'),
	'users.listPosts': twitterdataSchemaEntry('users.listPosts'),
	'users.listReplies': twitterdataSchemaEntry('users.listReplies'),
	'users.search': twitterdataSchemaEntry('users.search'),
} satisfies RequiredPluginEndpointSchemas<typeof twitterdataEndpointsNested>;

export const twitterdataEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description:
			'Returns the credits currently available to the account that owns the API key. This request costs 0 credits.',
	},
	'analytics.getMindshare': {
		riskLevel: 'destructive',
		description:
			'Get mindshare time series for an X user. Category breakdown costs 5 credits per returned item (category points). Mindshare costs 100 base credits.',
	},
	'analytics.getOverview': {
		riskLevel: 'destructive',
		description:
			'Get analytics overview for an X user. Account resolution costs 100 base credits. Follower geo costs 100 base credits. Sentiment costs 100 base credits. Smart followers costs 100 base credits plus 10 credits per returned item (smart followers).',
	},
	'analytics.getSentiment': {
		riskLevel: 'read',
		description:
			'Get aggregate sentiment for an X user. Sentiment costs 100 base credits.',
	},
	'analytics.listRankings': {
		riskLevel: 'destructive',
		description:
			'Rank X users by analytics signals. Ranked users costs 100 base credits plus 20 credits per returned item (ranked users). Up to 2100 credits for a page of 100.',
	},
	'posts.getMany': {
		riskLevel: 'destructive',
		description:
			'Get tweets by ID. Tweets costs 5 credits per requested item (tweet ids) plus 10 credits per returned item (tweets) plus 15 credit minimum. Up to 1,500 credits for 100 requested IDs if all are returned.',
	},
	'posts.listReplies': {
		riskLevel: 'destructive',
		description:
			'Get replies to a tweet. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100.',
	},
	'posts.search': {
		riskLevel: 'read',
		description:
			'Search tweets. Tweets costs 100 base credits. Up to 100 credits for a page of 100.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get an X user profile. Profile costs 100 base credits.',
	},
	'users.listFollowers': {
		riskLevel: 'destructive',
		description:
			'Get followers of an X user. Users costs 100 base credits plus 3 credits per returned item (users). Up to 400 credits for a page of 100.',
	},
	'users.listFollowing': {
		riskLevel: 'destructive',
		description:
			'Get users followed by an X user. Users costs 100 base credits plus 3 credits per returned item (users). Up to 400 credits for a page of 100.',
	},
	'users.listPosts': {
		riskLevel: 'destructive',
		description:
			'Get tweets published by an X user. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100.',
	},
	'users.listReplies': {
		riskLevel: 'destructive',
		description:
			'Get replies published by an X user. Tweets costs 100 base credits plus 15 credits per returned item (tweets). Up to 1600 credits for a page of 100.',
	},
	'users.search': {
		riskLevel: 'destructive',
		description:
			'Search X users. Users costs 100 base credits plus 18 credits per returned item (users). Up to 1900 credits for a page of 100.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof twitterdataEndpointsNested
>;
