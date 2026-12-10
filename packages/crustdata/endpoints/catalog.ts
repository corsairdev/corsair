// Generated with endpoints/operation-types.ts from Crustdata's OpenAPI spec:
// one entry per operation in crustdata-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { crustdataSchemaEntry } from './openapi-schema';
import { createCrustdataOperation as op } from './operations';

export const crustdataEndpointsNested = {
	account: {
		getCredits: op('account.getCredits'),
		listEndpoints: op('account.listEndpoints'),
	},
	agentSearches: {
		cancel: op('agentSearches.cancel'),
		events: {
			list: op('agentSearches.events.list'),
		},
		get: op('agentSearches.get'),
		list: op('agentSearches.list'),
		run: op('agentSearches.run'),
	},
	batches: {
		get: op('batches.get'),
		list: op('batches.list'),
		runCompanyEnrich: op('batches.runCompanyEnrich'),
		runCompanyLiveSearch: op('batches.runCompanyLiveSearch'),
		runCompanySearch: op('batches.runCompanySearch'),
		runJobLiveSearch: op('batches.runJobLiveSearch'),
		runJobSearch: op('batches.runJobSearch'),
		runPersonContactEnrich: op('batches.runPersonContactEnrich'),
		runPersonEnrich: op('batches.runPersonEnrich'),
		runPersonIdentify: op('batches.runPersonIdentify'),
		runPersonLiveEnrich: op('batches.runPersonLiveEnrich'),
		runPersonLiveSearch: op('batches.runPersonLiveSearch'),
		runPersonSearch: op('batches.runPersonSearch'),
		runPersonVerify: op('batches.runPersonVerify'),
		runSocialPostLiveEnrich: op('batches.runSocialPostLiveEnrich'),
	},
	companies: {
		autocomplete: op('companies.autocomplete'),
		enrich: op('companies.enrich'),
		identify: op('companies.identify'),
		search: op('companies.search'),
		searchLive: op('companies.searchLive'),
	},
	developers: {
		enrich: op('developers.enrich'),
	},
	discoveryWatches: {
		create: op('discoveryWatches.create'),
		delete: op('discoveryWatches.delete'),
		get: op('discoveryWatches.get'),
		list: op('discoveryWatches.list'),
		sendTest: op('discoveryWatches.sendTest'),
		update: op('discoveryWatches.update'),
	},
	employeeReviews: {
		enrich: op('employeeReviews.enrich'),
	},
	entityWatches: {
		create: op('entityWatches.create'),
		delete: op('entityWatches.delete'),
		get: op('entityWatches.get'),
		list: op('entityWatches.list'),
		preview: op('entityWatches.preview'),
		runs: {
			get: op('entityWatches.runs.get'),
			list: op('entityWatches.runs.list'),
		},
		sendTest: op('entityWatches.sendTest'),
		update: op('entityWatches.update'),
	},
	jobs: {
		autocomplete: op('jobs.autocomplete'),
		search: op('jobs.search'),
		searchLive: op('jobs.searchLive'),
	},
	people: {
		autocomplete: op('people.autocomplete'),
		enrich: op('people.enrich'),
		enrichContacts: op('people.enrichContacts'),
		enrichLive: op('people.enrichLive'),
		identify: op('people.identify'),
		search: op('people.search'),
		searchLive: op('people.searchLive'),
	},
	professionalNetwork: {
		autocomplete: op('professionalNetwork.autocomplete'),
	},
	socialPosts: {
		enrich: op('socialPosts.enrich'),
		search: op('socialPosts.search'),
		searchLive: op('socialPosts.searchLive'),
	},
	usage: {
		events: {
			get: op('usage.events.get'),
			list: op('usage.events.list'),
		},
		getSummary: op('usage.getSummary'),
		listErrors: op('usage.listErrors'),
	},
	watches: {
		delete: op('watches.delete'),
		get: op('watches.get'),
		list: op('watches.list'),
		runs: {
			get: op('watches.runs.get'),
			list: op('watches.runs.list'),
		},
		update: op('watches.update'),
	},
	web: {
		fetch: op('web.fetch'),
		search: op('web.search'),
	},
} as const;

export const crustdataEndpointSchemas = {
	'account.getCredits': crustdataSchemaEntry('account.getCredits'),
	'account.listEndpoints': crustdataSchemaEntry('account.listEndpoints'),
	'agentSearches.cancel': crustdataSchemaEntry('agentSearches.cancel'),
	'agentSearches.events.list': crustdataSchemaEntry(
		'agentSearches.events.list',
	),
	'agentSearches.get': crustdataSchemaEntry('agentSearches.get'),
	'agentSearches.list': crustdataSchemaEntry('agentSearches.list'),
	'agentSearches.run': crustdataSchemaEntry('agentSearches.run'),
	'batches.get': crustdataSchemaEntry('batches.get'),
	'batches.list': crustdataSchemaEntry('batches.list'),
	'batches.runCompanyEnrich': crustdataSchemaEntry('batches.runCompanyEnrich'),
	'batches.runCompanyLiveSearch': crustdataSchemaEntry(
		'batches.runCompanyLiveSearch',
	),
	'batches.runCompanySearch': crustdataSchemaEntry('batches.runCompanySearch'),
	'batches.runJobLiveSearch': crustdataSchemaEntry('batches.runJobLiveSearch'),
	'batches.runJobSearch': crustdataSchemaEntry('batches.runJobSearch'),
	'batches.runPersonContactEnrich': crustdataSchemaEntry(
		'batches.runPersonContactEnrich',
	),
	'batches.runPersonEnrich': crustdataSchemaEntry('batches.runPersonEnrich'),
	'batches.runPersonIdentify': crustdataSchemaEntry(
		'batches.runPersonIdentify',
	),
	'batches.runPersonLiveEnrich': crustdataSchemaEntry(
		'batches.runPersonLiveEnrich',
	),
	'batches.runPersonLiveSearch': crustdataSchemaEntry(
		'batches.runPersonLiveSearch',
	),
	'batches.runPersonSearch': crustdataSchemaEntry('batches.runPersonSearch'),
	'batches.runPersonVerify': crustdataSchemaEntry('batches.runPersonVerify'),
	'batches.runSocialPostLiveEnrich': crustdataSchemaEntry(
		'batches.runSocialPostLiveEnrich',
	),
	'companies.autocomplete': crustdataSchemaEntry('companies.autocomplete'),
	'companies.enrich': crustdataSchemaEntry('companies.enrich'),
	'companies.identify': crustdataSchemaEntry('companies.identify'),
	'companies.search': crustdataSchemaEntry('companies.search'),
	'companies.searchLive': crustdataSchemaEntry('companies.searchLive'),
	'developers.enrich': crustdataSchemaEntry('developers.enrich'),
	'discoveryWatches.create': crustdataSchemaEntry('discoveryWatches.create'),
	'discoveryWatches.delete': crustdataSchemaEntry('discoveryWatches.delete'),
	'discoveryWatches.get': crustdataSchemaEntry('discoveryWatches.get'),
	'discoveryWatches.list': crustdataSchemaEntry('discoveryWatches.list'),
	'discoveryWatches.sendTest': crustdataSchemaEntry(
		'discoveryWatches.sendTest',
	),
	'discoveryWatches.update': crustdataSchemaEntry('discoveryWatches.update'),
	'employeeReviews.enrich': crustdataSchemaEntry('employeeReviews.enrich'),
	'entityWatches.create': crustdataSchemaEntry('entityWatches.create'),
	'entityWatches.delete': crustdataSchemaEntry('entityWatches.delete'),
	'entityWatches.get': crustdataSchemaEntry('entityWatches.get'),
	'entityWatches.list': crustdataSchemaEntry('entityWatches.list'),
	'entityWatches.preview': crustdataSchemaEntry('entityWatches.preview'),
	'entityWatches.runs.get': crustdataSchemaEntry('entityWatches.runs.get'),
	'entityWatches.runs.list': crustdataSchemaEntry('entityWatches.runs.list'),
	'entityWatches.sendTest': crustdataSchemaEntry('entityWatches.sendTest'),
	'entityWatches.update': crustdataSchemaEntry('entityWatches.update'),
	'jobs.autocomplete': crustdataSchemaEntry('jobs.autocomplete'),
	'jobs.search': crustdataSchemaEntry('jobs.search'),
	'jobs.searchLive': crustdataSchemaEntry('jobs.searchLive'),
	'people.autocomplete': crustdataSchemaEntry('people.autocomplete'),
	'people.enrich': crustdataSchemaEntry('people.enrich'),
	'people.enrichContacts': crustdataSchemaEntry('people.enrichContacts'),
	'people.enrichLive': crustdataSchemaEntry('people.enrichLive'),
	'people.identify': crustdataSchemaEntry('people.identify'),
	'people.search': crustdataSchemaEntry('people.search'),
	'people.searchLive': crustdataSchemaEntry('people.searchLive'),
	'professionalNetwork.autocomplete': crustdataSchemaEntry(
		'professionalNetwork.autocomplete',
	),
	'socialPosts.enrich': crustdataSchemaEntry('socialPosts.enrich'),
	'socialPosts.search': crustdataSchemaEntry('socialPosts.search'),
	'socialPosts.searchLive': crustdataSchemaEntry('socialPosts.searchLive'),
	'usage.events.get': crustdataSchemaEntry('usage.events.get'),
	'usage.events.list': crustdataSchemaEntry('usage.events.list'),
	'usage.getSummary': crustdataSchemaEntry('usage.getSummary'),
	'usage.listErrors': crustdataSchemaEntry('usage.listErrors'),
	'watches.delete': crustdataSchemaEntry('watches.delete'),
	'watches.get': crustdataSchemaEntry('watches.get'),
	'watches.list': crustdataSchemaEntry('watches.list'),
	'watches.runs.get': crustdataSchemaEntry('watches.runs.get'),
	'watches.runs.list': crustdataSchemaEntry('watches.runs.list'),
	'watches.update': crustdataSchemaEntry('watches.update'),
	'web.fetch': crustdataSchemaEntry('web.fetch'),
	'web.search': crustdataSchemaEntry('web.search'),
} satisfies RequiredPluginEndpointSchemas<typeof crustdataEndpointsNested>;

export const crustdataEndpointMeta = {
	'account.getCredits': {
		riskLevel: 'read',
		description: 'Get account credit balance.',
	},
	'account.listEndpoints': {
		riskLevel: 'read',
		description: 'List endpoint permissions and rate limits.',
	},
	'agentSearches.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel an agent search.',
	},
	'agentSearches.events.list': {
		riskLevel: 'read',
		description: 'Read the events of an agent search.',
	},
	'agentSearches.get': {
		riskLevel: 'read',
		description: 'Read an agent search.',
	},
	'agentSearches.list': {
		riskLevel: 'read',
		description: 'List your agent searches.',
	},
	'agentSearches.run': {
		riskLevel: 'destructive',
		description: 'Start an agent search.',
	},
	'batches.get': {
		riskLevel: 'destructive',
		description: 'Get the status and download URLs for a batch job.',
	},
	'batches.list': {
		riskLevel: 'read',
		description: 'List batch jobs for the authenticated account.',
	},
	'batches.runCompanyEnrich': {
		riskLevel: 'destructive',
		description: 'Submit a batch company enrichment job.',
	},
	'batches.runCompanyLiveSearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch live company search job.',
	},
	'batches.runCompanySearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch company database search job.',
	},
	'batches.runJobLiveSearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch live job-listings search job.',
	},
	'batches.runJobSearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch job-listings search job.',
	},
	'batches.runPersonContactEnrich': {
		riskLevel: 'destructive',
		description: 'Submit a batch person contact enrichment job.',
	},
	'batches.runPersonEnrich': {
		riskLevel: 'destructive',
		description: 'Submit a batch person enrichment job.',
	},
	'batches.runPersonIdentify': {
		riskLevel: 'destructive',
		description: 'Submit a batch person identify (reverse email lookup) job.',
	},
	'batches.runPersonLiveEnrich': {
		riskLevel: 'destructive',
		description: 'Submit a batch live person enrichment job.',
	},
	'batches.runPersonLiveSearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch live person search job.',
	},
	'batches.runPersonSearch': {
		riskLevel: 'destructive',
		description: 'Submit a batch person database search job.',
	},
	'batches.runPersonVerify': {
		riskLevel: 'destructive',
		description: 'Submit a batch person verification job.',
	},
	'batches.runSocialPostLiveEnrich': {
		riskLevel: 'destructive',
		description: 'Submit a batch social posts job.',
	},
	'companies.autocomplete': {
		riskLevel: 'read',
		description: 'Get autocomplete suggestions for company search fields.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description: 'Get full company enrichment.',
	},
	'companies.identify': {
		riskLevel: 'read',
		description: 'Identify a company from name, domain, ID, or profile URL.',
	},
	'companies.search': {
		riskLevel: 'read',
		description: 'Search companies with indexed fields only.',
	},
	'companies.searchLive': {
		riskLevel: 'read',
		description: 'Search companies in real time.',
	},
	'developers.enrich': {
		riskLevel: 'read',
		description: 'Enrich a person with dev platform profile data.',
	},
	'discoveryWatches.create': {
		riskLevel: 'destructive',
		description: 'Create a discovery watch.',
	},
	'discoveryWatches.delete': {
		riskLevel: 'destructive',
		description: 'Cancel a discovery watch.',
	},
	'discoveryWatches.get': {
		riskLevel: 'read',
		description: 'Get one discovery watch.',
	},
	'discoveryWatches.list': {
		riskLevel: 'read',
		description: 'List your discovery watches.',
	},
	'discoveryWatches.sendTest': {
		riskLevel: 'destructive',
		description: 'Send a test notification from a discovery watch.',
	},
	'discoveryWatches.update': {
		riskLevel: 'destructive',
		description: 'Pause, resume, or reconfigure a discovery watch.',
	},
	'employeeReviews.enrich': {
		riskLevel: 'read',
		description: 'Enrich a company with employee review data.',
	},
	'entityWatches.create': {
		riskLevel: 'destructive',
		description: 'Create an entity watch.',
	},
	'entityWatches.delete': {
		riskLevel: 'destructive',
		description: 'Delete an entity watch.',
	},
	'entityWatches.get': {
		riskLevel: 'read',
		description: 'Get one entity watch.',
	},
	'entityWatches.list': {
		riskLevel: 'read',
		description: 'List your entity watches.',
	},
	'entityWatches.preview': {
		riskLevel: 'destructive',
		description:
			'Preview or deliver a sample notification before creating an entity watch.',
	},
	'entityWatches.runs.get': {
		riskLevel: 'read',
		description: 'Get one run with the records it delivered.',
	},
	'entityWatches.runs.list': {
		riskLevel: 'read',
		description: "List a watch's runs through the Crustdata API.",
	},
	'entityWatches.sendTest': {
		riskLevel: 'destructive',
		description: 'Send a test notification from an entity watch.',
	},
	'entityWatches.update': {
		riskLevel: 'destructive',
		description:
			'Edit the watched list, pause, or reconfigure an entity watch.',
	},
	'jobs.autocomplete': {
		riskLevel: 'read',
		description: 'Autocomplete values for a job search field.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description: 'Search the indexed job dataset.',
	},
	'jobs.searchLive': {
		riskLevel: 'read',
		description: 'Fetch job listings in real time for a given company.',
	},
	'people.autocomplete': {
		riskLevel: 'read',
		description: 'Get autocomplete suggestions for person search fields.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description: 'Enrich person profiles from cached dataset.',
	},
	'people.enrichContacts': {
		riskLevel: 'read',
		description: 'Enrich only person contact data from cached dataset.',
	},
	'people.enrichLive': {
		riskLevel: 'read',
		description:
			'Live enrich person data when cached data is missing or stale.',
	},
	'people.identify': {
		riskLevel: 'read',
		description:
			'Identify people from profile URLs, emails or Google Scholar profile URLs.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Search people using filters, sorting, and natural-language queries.',
	},
	'people.searchLive': {
		riskLevel: 'read',
		description: 'Search people in real time.',
	},
	'professionalNetwork.autocomplete': {
		riskLevel: 'read',
		description: 'Get suggestions for live search filter values.',
	},
	'socialPosts.enrich': {
		riskLevel: 'read',
		description: 'Fetch social posts by person, post URL, or company.',
	},
	'socialPosts.search': {
		riskLevel: 'read',
		description: 'Search the social post dataset.',
	},
	'socialPosts.searchLive': {
		riskLevel: 'read',
		description: 'Search social posts by keyword and filters.',
	},
	'usage.events.get': {
		riskLevel: 'read',
		description: 'Get one usage event through the Crustdata API.',
	},
	'usage.events.list': {
		riskLevel: 'read',
		description: 'List usage events through the Crustdata API.',
	},
	'usage.getSummary': {
		riskLevel: 'read',
		description: 'Get a usage summary through the Crustdata API.',
	},
	'usage.listErrors': {
		riskLevel: 'read',
		description: 'List usage errors through the Crustdata API.',
	},
	'watches.delete': {
		riskLevel: 'destructive',
		description: 'Cancel a watch by id, whatever kind it is.',
	},
	'watches.get': {
		riskLevel: 'read',
		description: 'Get one watch by id, whatever kind it is.',
	},
	'watches.list': {
		riskLevel: 'read',
		description: 'List every watch you have, whatever its kind or dataset.',
	},
	'watches.runs.get': {
		riskLevel: 'read',
		description:
			"Get one run's summary by watch id, without naming its dataset.",
	},
	'watches.runs.list': {
		riskLevel: 'read',
		description: "List a watch's runs by id, without naming its dataset.",
	},
	'watches.update': {
		riskLevel: 'destructive',
		description: 'Update a watch by id, whatever kind it is.',
	},
	'web.fetch': {
		riskLevel: 'read',
		description: 'Web Fetch through the Crustdata API.',
	},
	'web.search': {
		riskLevel: 'read',
		description: 'Web Search through the Crustdata API.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof crustdataEndpointsNested
>;
