// Generated with endpoints/operation-types.ts from Predictleads's OpenAPI spec:
// one entry per operation in predictleads-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { predictleadsSchemaEntry } from './openapi-schema';
import { createPredictleadsOperation as op } from './operations';

export const predictleadsEndpointsNested = {
	account: {
		getUsage: op('account.getUsage'),
		listUsageLogs: op('account.listUsageLogs'),
	},
	companies: {
		discover: op('companies.discover'),
		follow: op('companies.follow'),
		get: op('companies.get'),
		unfollow: op('companies.unfollow'),
	},
	connections: {
		discoverPortfolio: op('connections.discoverPortfolio'),
		discoverPublic: op('connections.discoverPublic'),
		listForCompany: op('connections.listForCompany'),
	},
	extendedCompanies: {
		discover: op('extendedCompanies.discover'),
		get: op('extendedCompanies.get'),
	},
	extendedTechnologyDetections: {
		get: op('extendedTechnologyDetections.get'),
	},
	financingEvents: {
		discover: op('financingEvents.discover'),
		listForCompany: op('financingEvents.listForCompany'),
	},
	followings: {
		list: op('followings.list'),
	},
	githubRepositories: {
		discover: op('githubRepositories.discover'),
		listForCompany: op('githubRepositories.listForCompany'),
	},
	jobOpenings: {
		discover: op('jobOpenings.discover'),
		get: op('jobOpenings.get'),
		listForCompany: op('jobOpenings.listForCompany'),
	},
	newsEvents: {
		discover: op('newsEvents.discover'),
		get: op('newsEvents.get'),
		listForCompany: op('newsEvents.listForCompany'),
	},
	products: {
		discover: op('products.discover'),
		get: op('products.get'),
		listForCompany: op('products.listForCompany'),
	},
	secFilings: {
		get: op('secFilings.get'),
		listForCompany: op('secFilings.listForCompany'),
	},
	similarCompanies: {
		listForCompany: op('similarCompanies.listForCompany'),
	},
	startupPlatformPosts: {
		discover: op('startupPlatformPosts.discover'),
	},
	subpages: {
		listForCompany: op('subpages.listForCompany'),
	},
	technologies: {
		discoverCompanies: op('technologies.discoverCompanies'),
		get: op('technologies.get'),
		list: op('technologies.list'),
	},
	technologyDetections: {
		listForCompany: op('technologyDetections.listForCompany'),
	},
} as const;

export const predictleadsEndpointSchemas = {
	'account.getUsage': predictleadsSchemaEntry('account.getUsage'),
	'account.listUsageLogs': predictleadsSchemaEntry('account.listUsageLogs'),
	'companies.discover': predictleadsSchemaEntry('companies.discover'),
	'companies.follow': predictleadsSchemaEntry('companies.follow'),
	'companies.get': predictleadsSchemaEntry('companies.get'),
	'companies.unfollow': predictleadsSchemaEntry('companies.unfollow'),
	'connections.discoverPortfolio': predictleadsSchemaEntry(
		'connections.discoverPortfolio',
	),
	'connections.discoverPublic': predictleadsSchemaEntry(
		'connections.discoverPublic',
	),
	'connections.listForCompany': predictleadsSchemaEntry(
		'connections.listForCompany',
	),
	'extendedCompanies.discover': predictleadsSchemaEntry(
		'extendedCompanies.discover',
	),
	'extendedCompanies.get': predictleadsSchemaEntry('extendedCompanies.get'),
	'extendedTechnologyDetections.get': predictleadsSchemaEntry(
		'extendedTechnologyDetections.get',
	),
	'financingEvents.discover': predictleadsSchemaEntry(
		'financingEvents.discover',
	),
	'financingEvents.listForCompany': predictleadsSchemaEntry(
		'financingEvents.listForCompany',
	),
	'followings.list': predictleadsSchemaEntry('followings.list'),
	'githubRepositories.discover': predictleadsSchemaEntry(
		'githubRepositories.discover',
	),
	'githubRepositories.listForCompany': predictleadsSchemaEntry(
		'githubRepositories.listForCompany',
	),
	'jobOpenings.discover': predictleadsSchemaEntry('jobOpenings.discover'),
	'jobOpenings.get': predictleadsSchemaEntry('jobOpenings.get'),
	'jobOpenings.listForCompany': predictleadsSchemaEntry(
		'jobOpenings.listForCompany',
	),
	'newsEvents.discover': predictleadsSchemaEntry('newsEvents.discover'),
	'newsEvents.get': predictleadsSchemaEntry('newsEvents.get'),
	'newsEvents.listForCompany': predictleadsSchemaEntry(
		'newsEvents.listForCompany',
	),
	'products.discover': predictleadsSchemaEntry('products.discover'),
	'products.get': predictleadsSchemaEntry('products.get'),
	'products.listForCompany': predictleadsSchemaEntry('products.listForCompany'),
	'secFilings.get': predictleadsSchemaEntry('secFilings.get'),
	'secFilings.listForCompany': predictleadsSchemaEntry(
		'secFilings.listForCompany',
	),
	'similarCompanies.listForCompany': predictleadsSchemaEntry(
		'similarCompanies.listForCompany',
	),
	'startupPlatformPosts.discover': predictleadsSchemaEntry(
		'startupPlatformPosts.discover',
	),
	'subpages.listForCompany': predictleadsSchemaEntry('subpages.listForCompany'),
	'technologies.discoverCompanies': predictleadsSchemaEntry(
		'technologies.discoverCompanies',
	),
	'technologies.get': predictleadsSchemaEntry('technologies.get'),
	'technologies.list': predictleadsSchemaEntry('technologies.list'),
	'technologyDetections.listForCompany': predictleadsSchemaEntry(
		'technologyDetections.listForCompany',
	),
} satisfies RequiredPluginEndpointSchemas<typeof predictleadsEndpointsNested>;

export const predictleadsEndpointMeta = {
	'account.getUsage': {
		riskLevel: 'read',
		description: 'Get API access information.',
	},
	'account.listUsageLogs': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of API access log entries for the current subscription.',
	},
	'companies.discover': {
		riskLevel: 'read',
		description:
			'Returns a list of companies filtered by their location and size, ordered by last updated date.<br>**NOTE**: This endpoint returns an estimated count of all results.',
	},
	'companies.follow': {
		riskLevel: 'write',
		description: 'Follow the company from PredictLeads.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get Company from PredictLeads.',
	},
	'companies.unfollow': {
		riskLevel: 'destructive',
		description: 'Unfollow the company.',
	},
	'connections.discoverPortfolio': {
		riskLevel: 'read',
		description: 'Discover Portfolio Companies.',
	},
	'connections.discoverPublic': {
		riskLevel: 'read',
		description: 'Discover Public Companies Connections.',
	},
	'connections.listForCompany': {
		riskLevel: 'read',
		description: "Returns a list of company's Connections.",
	},
	'extendedCompanies.discover': {
		riskLevel: 'read',
		description: 'Discover Extended Companies.',
	},
	'extendedCompanies.get': {
		riskLevel: 'read',
		description: 'Get Extended Company.',
	},
	'extendedTechnologyDetections.get': {
		riskLevel: 'read',
		description: 'Get a single Extended Technology Detection by ID.',
	},
	'financingEvents.discover': {
		riskLevel: 'read',
		description: 'Discover Financing Events.',
	},
	'financingEvents.listForCompany': {
		riskLevel: 'read',
		description: 'Get Financing Events.',
	},
	'followings.list': {
		riskLevel: 'read',
		description: 'Get followed companies.',
	},
	'githubRepositories.discover': {
		riskLevel: 'read',
		description: 'Discover Github Repositories.',
	},
	'githubRepositories.listForCompany': {
		riskLevel: 'read',
		description: 'Get Github Repositories.',
	},
	'jobOpenings.discover': {
		riskLevel: 'read',
		description: 'Discover Job Openings.',
	},
	'jobOpenings.get': {
		riskLevel: 'read',
		description: 'Get a single Job Opening by ID.',
	},
	'jobOpenings.listForCompany': {
		riskLevel: 'read',
		description: "Returns a list of company's Job Openings.",
	},
	'newsEvents.discover': {
		riskLevel: 'read',
		description: 'Discover News Events.',
	},
	'newsEvents.get': {
		riskLevel: 'read',
		description: 'Get a single News Event by ID.',
	},
	'newsEvents.listForCompany': {
		riskLevel: 'read',
		description: "Returns a list of company's News Events.",
	},
	'products.discover': {
		riskLevel: 'read',
		description:
			'Returns a list of Products, optionally filtered by categories, subcategories, and company IDs or domains, ordered by last seen date.',
	},
	'products.get': {
		riskLevel: 'read',
		description: 'Get a single Product by ID.',
	},
	'products.listForCompany': {
		riskLevel: 'read',
		description: "Returns a list of company's Products.",
	},
	'secFilings.get': {
		riskLevel: 'read',
		description: 'Get a single SEC Filing by ID.',
	},
	'secFilings.listForCompany': {
		riskLevel: 'read',
		description:
			"Returns a list of company's SEC Filings, ordered by the `filed_at`, descending.",
	},
	'similarCompanies.listForCompany': {
		riskLevel: 'read',
		description: 'Get Similar Companies.',
	},
	'startupPlatformPosts.discover': {
		riskLevel: 'read',
		description: 'Discover Startup Platform Posts.',
	},
	'subpages.listForCompany': {
		riskLevel: 'read',
		description: "Returns a list of company's Subpages.",
	},
	'technologies.discoverCompanies': {
		riskLevel: 'read',
		description: 'Discover Companies using a Technology.',
	},
	'technologies.get': {
		riskLevel: 'read',
		description: 'Get a single Technology by ID or fuzzy name.',
	},
	'technologies.list': {
		riskLevel: 'read',
		description: 'Get all tracked Technologies.',
	},
	'technologyDetections.listForCompany': {
		riskLevel: 'read',
		description: 'Get Technology Detections.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof predictleadsEndpointsNested
>;
