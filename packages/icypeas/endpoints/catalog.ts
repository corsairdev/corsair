// Generated with endpoints/operation-types.ts from Icypeas's OpenAPI spec:
// one entry per operation in icypeas-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { icypeasSchemaEntry } from './openapi-schema';
import { createIcypeasOperation as op } from './operations';

export const icypeasEndpointsNested = {
	account: {
		getSubscription: op('account.getSubscription'),
	},
	bulkJobs: {
		listProgress: op('bulkJobs.listProgress'),
		start: op('bulkJobs.start'),
	},
	companies: {
		count: op('companies.count'),
		find: op('companies.find'),
		scrape: op('companies.scrape'),
	},
	companyUrls: {
		find: op('companyUrls.find'),
	},
	emails: {
		reverseLookup: op('emails.reverseLookup'),
		reverseLookupMany: op('emails.reverseLookupMany'),
		search: op('emails.search'),
		searchByDomain: op('emails.searchByDomain'),
		verify: op('emails.verify'),
	},
	people: {
		count: op('people.count'),
		find: op('people.find'),
	},
	phones: {
		search: op('phones.search'),
		searchMany: op('phones.searchMany'),
	},
	profileUrls: {
		find: op('profileUrls.find'),
	},
	profiles: {
		scrape: op('profiles.scrape'),
	},
	results: {
		list: op('results.list'),
	},
	scrapes: {
		lookupMany: op('scrapes.lookupMany'),
	},
	urls: {
		findMany: op('urls.findMany'),
	},
} as const;

export const icypeasEndpointSchemas = {
	'account.getSubscription': icypeasSchemaEntry('account.getSubscription'),
	'bulkJobs.listProgress': icypeasSchemaEntry('bulkJobs.listProgress'),
	'bulkJobs.start': icypeasSchemaEntry('bulkJobs.start'),
	'companies.count': icypeasSchemaEntry('companies.count'),
	'companies.find': icypeasSchemaEntry('companies.find'),
	'companies.scrape': icypeasSchemaEntry('companies.scrape'),
	'companyUrls.find': icypeasSchemaEntry('companyUrls.find'),
	'emails.reverseLookup': icypeasSchemaEntry('emails.reverseLookup'),
	'emails.reverseLookupMany': icypeasSchemaEntry('emails.reverseLookupMany'),
	'emails.search': icypeasSchemaEntry('emails.search'),
	'emails.searchByDomain': icypeasSchemaEntry('emails.searchByDomain'),
	'emails.verify': icypeasSchemaEntry('emails.verify'),
	'people.count': icypeasSchemaEntry('people.count'),
	'people.find': icypeasSchemaEntry('people.find'),
	'phones.search': icypeasSchemaEntry('phones.search'),
	'phones.searchMany': icypeasSchemaEntry('phones.searchMany'),
	'profileUrls.find': icypeasSchemaEntry('profileUrls.find'),
	'profiles.scrape': icypeasSchemaEntry('profiles.scrape'),
	'results.list': icypeasSchemaEntry('results.list'),
	'scrapes.lookupMany': icypeasSchemaEntry('scrapes.lookupMany'),
	'urls.findMany': icypeasSchemaEntry('urls.findMany'),
} satisfies RequiredPluginEndpointSchemas<typeof icypeasEndpointsNested>;

export const icypeasEndpointMeta = {
	'account.getSubscription': {
		riskLevel: 'read',
		description: 'Subscription & credits.',
	},
	'bulkJobs.listProgress': {
		riskLevel: 'read',
		description: 'Bulk search progress.',
	},
	'bulkJobs.start': {
		riskLevel: 'destructive',
		description: 'Start a new bulk search from the API.',
	},
	'companies.count': {
		riskLevel: 'read',
		description: 'Count matching companies (free).',
	},
	'companies.find': {
		riskLevel: 'read',
		description: 'Fetch matching companies.',
	},
	'companies.scrape': {
		riskLevel: 'read',
		description: 'Scrape one company from Icypeas.',
	},
	'companyUrls.find': {
		riskLevel: 'read',
		description: 'Find one company URL.',
	},
	'emails.reverseLookup': {
		riskLevel: 'read',
		description: 'Look up one email from Icypeas.',
	},
	'emails.reverseLookupMany': {
		riskLevel: 'read',
		description: 'Look up to 50 emails.',
	},
	'emails.search': {
		riskLevel: 'read',
		description: 'Email search from Icypeas.',
	},
	'emails.searchByDomain': {
		riskLevel: 'read',
		description: 'Domain search from Icypeas.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description: 'Email verification from Icypeas.',
	},
	'people.count': {
		riskLevel: 'read',
		description: 'Count matching people (free).',
	},
	'people.find': {
		riskLevel: 'read',
		description: 'Fetch matching people.',
	},
	'phones.search': {
		riskLevel: 'read',
		description: 'Find the phone number of one person.',
	},
	'phones.searchMany': {
		riskLevel: 'read',
		description: 'Find the phone numbers of up to 50 people.',
	},
	'profileUrls.find': {
		riskLevel: 'read',
		description: 'Find one profile URL.',
	},
	'profiles.scrape': {
		riskLevel: 'read',
		description: 'Scrape one profile from Icypeas.',
	},
	'results.list': {
		riskLevel: 'read',
		description: 'Get results from single or bulk searches.',
	},
	'scrapes.lookupMany': {
		riskLevel: 'read',
		description: 'Scrape up to 50 companies / Scrape up to 50 profiles.',
	},
	'urls.findMany': {
		riskLevel: 'read',
		description: 'Find up to 50 company URLs / Find up to 50 profile URLs.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof icypeasEndpointsNested>;
