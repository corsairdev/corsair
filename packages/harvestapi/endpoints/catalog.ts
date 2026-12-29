// Generated with endpoints/operation-types.ts from Harvestapi's OpenAPI spec:
// one entry per operation in harvestapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { harvestapiSchemaEntry } from './openapi-schema';
import { createHarvestapiOperation as op } from './operations';

export const harvestapiEndpointsNested = {
	accounts: {
		getCurrentUser: op('accounts.getCurrentUser'),
		getInsights: op('accounts.getInsights'),
		getSearchCapacity: op('accounts.getSearchCapacity'),
		listPrivatePools: op('accounts.listPrivatePools'),
		search: op('accounts.search'),
	},
	ads: {
		get: op('ads.get'),
		search: op('ads.search'),
	},
	comments: {
		listReactions: op('comments.listReactions'),
		listReplies: op('comments.listReplies'),
	},
	companies: {
		get: op('companies.get'),
		getPeopleStats: op('companies.getPeopleStats'),
		listPosts: op('companies.listPosts'),
		search: op('companies.search'),
	},
	events: {
		get: op('events.get'),
		search: op('events.search'),
	},
	groups: {
		get: op('groups.get'),
		search: op('groups.search'),
	},
	jobs: {
		get: op('jobs.get'),
		search: op('jobs.search'),
		searchSemantic: op('jobs.searchSemantic'),
	},
	leads: {
		search: op('leads.search'),
	},
	locations: {
		search: op('locations.search'),
	},
	posts: {
		get: op('posts.get'),
		listComments: op('posts.listComments'),
		listReactions: op('posts.listReactions'),
		search: op('posts.search'),
	},
	profiles: {
		get: op('profiles.get'),
		getByEmail: op('profiles.getByEmail'),
		listComments: op('profiles.listComments'),
		listPosts: op('profiles.listPosts'),
		listReactions: op('profiles.listReactions'),
		search: op('profiles.search'),
	},
	services: {
		search: op('services.search'),
	},
	suggestions: {
		search: op('suggestions.search'),
	},
} as const;

export const harvestapiEndpointSchemas = {
	'accounts.getCurrentUser': harvestapiSchemaEntry('accounts.getCurrentUser'),
	'accounts.getInsights': harvestapiSchemaEntry('accounts.getInsights'),
	'accounts.getSearchCapacity': harvestapiSchemaEntry(
		'accounts.getSearchCapacity',
	),
	'accounts.listPrivatePools': harvestapiSchemaEntry(
		'accounts.listPrivatePools',
	),
	'accounts.search': harvestapiSchemaEntry('accounts.search'),
	'ads.get': harvestapiSchemaEntry('ads.get'),
	'ads.search': harvestapiSchemaEntry('ads.search'),
	'comments.listReactions': harvestapiSchemaEntry('comments.listReactions'),
	'comments.listReplies': harvestapiSchemaEntry('comments.listReplies'),
	'companies.get': harvestapiSchemaEntry('companies.get'),
	'companies.getPeopleStats': harvestapiSchemaEntry('companies.getPeopleStats'),
	'companies.listPosts': harvestapiSchemaEntry('companies.listPosts'),
	'companies.search': harvestapiSchemaEntry('companies.search'),
	'events.get': harvestapiSchemaEntry('events.get'),
	'events.search': harvestapiSchemaEntry('events.search'),
	'groups.get': harvestapiSchemaEntry('groups.get'),
	'groups.search': harvestapiSchemaEntry('groups.search'),
	'jobs.get': harvestapiSchemaEntry('jobs.get'),
	'jobs.search': harvestapiSchemaEntry('jobs.search'),
	'jobs.searchSemantic': harvestapiSchemaEntry('jobs.searchSemantic'),
	'leads.search': harvestapiSchemaEntry('leads.search'),
	'locations.search': harvestapiSchemaEntry('locations.search'),
	'posts.get': harvestapiSchemaEntry('posts.get'),
	'posts.listComments': harvestapiSchemaEntry('posts.listComments'),
	'posts.listReactions': harvestapiSchemaEntry('posts.listReactions'),
	'posts.search': harvestapiSchemaEntry('posts.search'),
	'profiles.get': harvestapiSchemaEntry('profiles.get'),
	'profiles.getByEmail': harvestapiSchemaEntry('profiles.getByEmail'),
	'profiles.listComments': harvestapiSchemaEntry('profiles.listComments'),
	'profiles.listPosts': harvestapiSchemaEntry('profiles.listPosts'),
	'profiles.listReactions': harvestapiSchemaEntry('profiles.listReactions'),
	'profiles.search': harvestapiSchemaEntry('profiles.search'),
	'services.search': harvestapiSchemaEntry('services.search'),
	'suggestions.search': harvestapiSchemaEntry('suggestions.search'),
} satisfies RequiredPluginEndpointSchemas<typeof harvestapiEndpointsNested>;

export const harvestapiEndpointMeta = {
	'accounts.getCurrentUser': {
		riskLevel: 'read',
		description:
			'Get details about the API user associated with the provided API key.',
	},
	'accounts.getInsights': {
		riskLevel: 'destructive',
		description:
			'Get in-depth insights about a LinkedIn company: company profile and revenue, AI-generated summaries (business model, strategic priorities, challenges, competitors), key people, headcount and hiring charts, job openings, suggested people to reach out to, and the latest alerts. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'accounts.getSearchCapacity': {
		riskLevel: 'read',
		description:
			'How much of the general system capacity for lead search, account search and account insights is already used in the current hour and in the current day (UTC), in percent.',
	},
	'accounts.listPrivatePools': {
		riskLevel: 'read',
		description:
			'Get details about the private pools of resources associated with the API user.',
	},
	'accounts.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn companies by advanced filters (headcount and its growth, revenue, department headcount, hiring, recent activities, Fortune lists) with inclusion and exclusion criteria. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'ads.get': {
		riskLevel: 'read',
		description:
			'Retrieve detailed information about a specific LinkedIn Ad using its unique ID.',
	},
	'ads.search': {
		riskLevel: 'destructive',
		description:
			'Retrieve a list of LinkedIn Ads matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'comments.listReactions': {
		riskLevel: 'destructive',
		description:
			'Get reactions of LinkedIn post comment by comment URL. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'comments.listReplies': {
		riskLevel: 'destructive',
		description:
			'Get replies of LinkedIn post comment by comment URL. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get the LinkedIn company.',
	},
	'companies.getPeopleStats': {
		riskLevel: 'read',
		description:
			'Get the People statistics of a LinkedIn company page: where the employees are located, where they studied, etc.',
	},
	'companies.listPosts': {
		riskLevel: 'destructive',
		description:
			'Get LinkedIn company posts by company URL, ID, or universal name. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Retrieve a list of LinkedIn companies matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Get a LinkedIn event by its URL or ID: its description, exact start and end, place, organizer, speakers and the post that announces it.',
	},
	'events.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn events by keywords. Each page holds 50 events, sometimes a few more. LinkedIn lets a search be paged only so far: `pagination.totalElements` may count more events than the pages reach, and a page past the last event comes back empty. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get the LinkedIn group.',
	},
	'groups.search': {
		riskLevel: 'destructive',
		description:
			'Retrieve a list of LinkedIn Groups matching the specified search criteria. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Get the LinkedIn job details by job ID or URL.',
	},
	'jobs.search': {
		riskLevel: 'destructive',
		description:
			'Search jobs by title, company, location and filters. Use jobs.searchSemantic for consistent filtering across semantic search results. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'jobs.searchSemantic': {
		riskLevel: 'destructive',
		description:
			'Search jobs by meaning and apply workplace, employment, experience and date filters to every result. Reuse the sessionId when paging and check pagination.hasNextPage for more results. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'leads.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn profile leads by filters with advanced inclusion and exclusion criteria. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'locations.search': {
		riskLevel: 'read',
		description: 'Search LinkedIn Geo ID by location text.',
	},
	'posts.get': {
		riskLevel: 'read',
		description: 'Get LinkedIn post details by post URL.',
	},
	'posts.listComments': {
		riskLevel: 'destructive',
		description:
			'Get comments of LinkedIn post by post URL. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'posts.listReactions': {
		riskLevel: 'destructive',
		description:
			'Get reactions of LinkedIn post by post URL. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'posts.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn posts by keywords, author, date range, and more. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Get the LinkedIn profile of the user.',
	},
	'profiles.getByEmail': {
		riskLevel: 'read',
		description:
			'Find the LinkedIn profile of the person behind a work email address (reverse email lookup) and get their main profile.',
	},
	'profiles.listComments': {
		riskLevel: 'destructive',
		description:
			'List comments made by the supplied LinkedIn profile. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'profiles.listPosts': {
		riskLevel: 'destructive',
		description:
			'Get LinkedIn profile posts by profile URL, ID, or public identifier. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'profiles.listReactions': {
		riskLevel: 'destructive',
		description:
			'Get reactions of LinkedIn profile by profile URL. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'profiles.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn profiles by name, company, location, and more. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'services.search': {
		riskLevel: 'destructive',
		description:
			'Search LinkedIn profile services by name keywords and location. Marked destructive for approval in clients that enforce operation permissions.',
	},
	'suggestions.search': {
		riskLevel: 'read',
		description:
			"Get the suggestions LinkedIn's search bar gives for a text: companies, schools, members and suggested searches, usually up to 8, in LinkedIn's order, with names in lower case. With `type`, the suggestions of companies, schools or profiles only: 100 a page, up to 20 pages, with names as written.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof harvestapiEndpointsNested
>;
