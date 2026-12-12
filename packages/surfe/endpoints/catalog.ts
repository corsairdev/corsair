// Generated with endpoints/operation-types.ts from Surfe's OpenAPI spec:
// one entry per operation in surfe-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { surfeSchemaEntry } from './openapi-schema';
import { createSurfeOperation as op } from './operations';

export const surfeEndpointsNested = {
	companies: {
		getEnrichment: op('companies.getEnrichment'),
		getLeadershipChanges: op('companies.getLeadershipChanges'),
		search: op('companies.search'),
		startEnrichment: op('companies.startEnrichment'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
	},
	people: {
		getEnrichment: op('people.getEnrichment'),
		getFilters: op('people.getFilters'),
		search: op('people.search'),
		startEnrichment: op('people.startEnrichment'),
		startReverseLookup: op('people.startReverseLookup'),
	},
	recommendations: {
		getProfile: op('recommendations.getProfile'),
		list: op('recommendations.list'),
		saveProfile: op('recommendations.saveProfile'),
	},
} as const;

export const surfeEndpointSchemas = {
	'companies.getEnrichment': surfeSchemaEntry('companies.getEnrichment'),
	'companies.getLeadershipChanges': surfeSchemaEntry(
		'companies.getLeadershipChanges',
	),
	'companies.search': surfeSchemaEntry('companies.search'),
	'companies.startEnrichment': surfeSchemaEntry('companies.startEnrichment'),
	'credits.getBalance': surfeSchemaEntry('credits.getBalance'),
	'people.getEnrichment': surfeSchemaEntry('people.getEnrichment'),
	'people.getFilters': surfeSchemaEntry('people.getFilters'),
	'people.search': surfeSchemaEntry('people.search'),
	'people.startEnrichment': surfeSchemaEntry('people.startEnrichment'),
	'people.startReverseLookup': surfeSchemaEntry('people.startReverseLookup'),
	'recommendations.getProfile': surfeSchemaEntry('recommendations.getProfile'),
	'recommendations.list': surfeSchemaEntry('recommendations.list'),
	'recommendations.saveProfile': surfeSchemaEntry(
		'recommendations.saveProfile',
	),
} satisfies RequiredPluginEndpointSchemas<typeof surfeEndpointsNested>;

export const surfeEndpointMeta = {
	'companies.getEnrichment': {
		riskLevel: 'read',
		description:
			'Retrieve company results and status for the requested enrichment job.',
	},
	'companies.getLeadershipChanges': {
		riskLevel: 'destructive',
		description:
			'Find recent leadership changes at a company domain, with optional pagination and leadership filters. Changes count toward the people search quota. With search credits enabled, each request costs one credit per ten changes returned, rounded up.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Search companies by location, size, funding, hiring and other filters. Use the nextPageToken to continue. Search normally uses the plan allowance. With search credit charging enabled, each page consumes one credit per ten returned results, rounded up.',
	},
	'companies.startEnrichment': {
		riskLevel: 'destructive',
		description:
			'Submit company domains for asynchronous enrichment. Use the returned enrichmentID to retrieve results. Each submitted domain counts against your company quota.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description:
			'Check totals for email, mobile, and search credits on the connected account.',
	},
	'people.getEnrichment': {
		riskLevel: 'read',
		description:
			'Retrieve statuses and results from a submitted people enrichment job.',
	},
	'people.getFilters': {
		riskLevel: 'read',
		description: 'List the filter vocabularies accepted by People Search.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Search people by profile and company filters. Follow nextPageToken with the same search. Search normally uses the plan allowance. With search credit charging enabled, each page consumes one credit per ten returned results, rounded up.',
	},
	'people.startEnrichment': {
		riskLevel: 'destructive',
		description:
			'Submit up to 10,000 people for asynchronous enrichment. Requested work emails cost one credit per match, personal emails two and mobile matches one mobile credit. Wait for the webhook or poll people.getEnrichment.',
	},
	'people.startReverseLookup': {
		riskLevel: 'destructive',
		description:
			'Submit email addresses for asynchronous reverse lookup. Charges apply to each matched result. Poll people.getEnrichment with the returned ID or provide an HTTPS webhook.',
	},
	'recommendations.getProfile': {
		riskLevel: 'read',
		description:
			'Retrieve the ideal customer profile filters stored for an external user.',
	},
	'recommendations.list': {
		riskLevel: 'read',
		description:
			'Fetch the saved profile’s current recommendations for people and companies. Pass from and to to page through results.',
	},
	'recommendations.saveProfile': {
		riskLevel: 'destructive',
		description:
			'Create or replace an ideal customer profile for an external user. Surfe refreshes matching recommendations on its scheduled cycle.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof surfeEndpointsNested>;
