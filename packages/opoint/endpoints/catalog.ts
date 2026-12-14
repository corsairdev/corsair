// Generated with endpoints/operation-types.ts from Opoint's OpenAPI spec:
// one entry per operation in opoint-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { opointSchemaEntry } from './openapi-schema';
import { createOpointOperation as op } from './operations';

export const opointEndpointsNested = {
	account: {
		getUsage: op('account.getUsage'),
	},
	safeFeeds: {
		get: op('safeFeeds.get'),
		getStats: op('safeFeeds.getStats'),
		list: op('safeFeeds.list'),
		listCheckpoints: op('safeFeeds.listCheckpoints'),
		listLogs: op('safeFeeds.listLogs'),
		pull: op('safeFeeds.pull'),
	},
	storedSearches: {
		create: op('storedSearches.create'),
		createMany: op('storedSearches.createMany'),
		delete: op('storedSearches.delete'),
		get: op('storedSearches.get'),
		list: op('storedSearches.list'),
		pull: op('storedSearches.pull'),
		replace: op('storedSearches.replace'),
		update: op('storedSearches.update'),
	},
} as const;

export const opointEndpointSchemas = {
	'account.getUsage': opointSchemaEntry('account.getUsage'),
	'safeFeeds.get': opointSchemaEntry('safeFeeds.get'),
	'safeFeeds.getStats': opointSchemaEntry('safeFeeds.getStats'),
	'safeFeeds.list': opointSchemaEntry('safeFeeds.list'),
	'safeFeeds.listCheckpoints': opointSchemaEntry('safeFeeds.listCheckpoints'),
	'safeFeeds.listLogs': opointSchemaEntry('safeFeeds.listLogs'),
	'safeFeeds.pull': opointSchemaEntry('safeFeeds.pull'),
	'storedSearches.create': opointSchemaEntry('storedSearches.create'),
	'storedSearches.createMany': opointSchemaEntry('storedSearches.createMany'),
	'storedSearches.delete': opointSchemaEntry('storedSearches.delete'),
	'storedSearches.get': opointSchemaEntry('storedSearches.get'),
	'storedSearches.list': opointSchemaEntry('storedSearches.list'),
	'storedSearches.pull': opointSchemaEntry('storedSearches.pull'),
	'storedSearches.replace': opointSchemaEntry('storedSearches.replace'),
	'storedSearches.update': opointSchemaEntry('storedSearches.update'),
} satisfies RequiredPluginEndpointSchemas<typeof opointEndpointsNested>;

export const opointEndpointMeta = {
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Read usage totals and activity for the token’s account and selected date range.',
	},
	'safeFeeds.get': {
		riskLevel: 'read',
		description:
			'Retrieve configuration and metadata for a SafeFeed that the account can access.',
	},
	'safeFeeds.getStats': {
		riskLevel: 'read',
		description:
			'Get statistics for a specific safefeed with timestamp filtering. Required query parameters: - start_time: Unix timestamp (seconds since epoch) - end_time: Unix timestamp (seconds since epoch).',
	},
	'safeFeeds.list': {
		riskLevel: 'read',
		description:
			'List the SafeFeeds available to the current account. Use an ID to fetch its articles.',
	},
	'safeFeeds.listCheckpoints': {
		riskLevel: 'read',
		description: 'Get named last ids for a specific safefeed.',
	},
	'safeFeeds.listLogs': {
		riskLevel: 'read',
		description:
			'Get logs for a specific safefeed with timestamp filtering. Required query parameters: - start_time: Unix timestamp (seconds since epoch) - end_time: Unix timestamp (seconds since epoch) Optional query parameters: - limit: Maximum number of records to return (default: 100) - offset: Number of records to skip (default: 0).',
	},
	'safeFeeds.pull': {
		riskLevel: 'read',
		description:
			'Fetch SafeFeed articles. Set lastid to ? to obtain an initial checkpoint, then use the response searchresult.search_start value as the next lastid.',
	},
	'storedSearches.create': {
		riskLevel: 'destructive',
		description:
			'Register a search that matches newly crawled articles. Backfill can collect up to 25,000 past articles.',
	},
	'storedSearches.createMany': {
		riskLevel: 'destructive',
		description:
			'Register multiple StoredSearches in a single call. Each can include up to 25,000 past articles when backfill is enabled.',
	},
	'storedSearches.delete': {
		riskLevel: 'destructive',
		description: 'Delete an existing stored search.',
	},
	'storedSearches.get': {
		riskLevel: 'read',
		description:
			'Returns full details for a single stored search including access groups.',
	},
	'storedSearches.list': {
		riskLevel: 'read',
		description: "Returns a list of the user's stored searches.",
	},
	'storedSearches.pull': {
		riskLevel: 'read',
		description:
			'Pull matching articles from stored searches within a time window. Use searchresult.next_from from the response to continue.',
	},
	'storedSearches.replace': {
		riskLevel: 'destructive',
		description:
			'Replace the configuration of a running StoredSearch. The request can backfill up to 25,000 existing articles.',
	},
	'storedSearches.update': {
		riskLevel: 'destructive',
		description:
			'Update selected attributes of a running StoredSearch. The search determines which new articles enter the feed.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof opointEndpointsNested>;
