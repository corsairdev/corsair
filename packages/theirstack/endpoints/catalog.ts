// Generated with endpoints/operation-types.ts from Theirstack's OpenAPI spec:
// one entry per operation in theirstack-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { theirstackSchemaEntry } from './openapi-schema';
import { createTheirstackOperation as op } from './operations';

export const theirstackEndpointsNested = {
	apiKeys: {
		getMemberUsage: op('apiKeys.getMemberUsage'),
		listUsage: op('apiKeys.listUsage'),
	},
	appUrls: {
		generate: op('appUrls.generate'),
	},
	billing: {
		getBalance: op('billing.getBalance'),
	},
	catalog: {
		listLocations: op('catalog.listLocations'),
	},
	companies: {
		count: op('companies.count'),
		listBuyingIntents: op('companies.listBuyingIntents'),
		listTechnologies: op('companies.listTechnologies'),
		search: op('companies.search'),
	},
	companyLists: {
		addByFilter: op('companyLists.addByFilter'),
		addToMany: op('companyLists.addToMany'),
		create: op('companyLists.create'),
		delete: op('companyLists.delete'),
		duplicate: op('companyLists.duplicate'),
		get: op('companyLists.get'),
		list: op('companyLists.list'),
		listCompanies: op('companyLists.listCompanies'),
		removeCompanies: op('companyLists.removeCompanies'),
		rename: op('companyLists.rename'),
	},
	credits: {
		getRevealsSummary: op('credits.getRevealsSummary'),
		getUsageFacets: op('credits.getUsageFacets'),
		listUsage: op('credits.listUsage'),
	},
	datasets: {
		createCredentials: op('datasets.createCredentials'),
		list: op('datasets.list'),
	},
	emailPreferences: {
		get: op('emailPreferences.get'),
		update: op('emailPreferences.update'),
	},
	jobs: {
		count: op('jobs.count'),
		search: op('jobs.search'),
	},
	requests: {
		count: op('requests.count'),
		getAnalytics: op('requests.getAnalytics'),
		getFacetMetrics: op('requests.getFacetMetrics'),
		list: op('requests.list'),
		listFacets: op('requests.listFacets'),
	},
	savedSearches: {
		archive: op('savedSearches.archive'),
		create: op('savedSearches.create'),
		get: op('savedSearches.get'),
		list: op('savedSearches.list'),
		update: op('savedSearches.update'),
	},
	webhookSubscriptions: {
		archive: op('webhookSubscriptions.archive'),
		create: op('webhookSubscriptions.create'),
		get: op('webhookSubscriptions.get'),
		getEventCount: op('webhookSubscriptions.getEventCount'),
		getTotalEventCount: op('webhookSubscriptions.getTotalEventCount'),
		list: op('webhookSubscriptions.list'),
		listEventTypes: op('webhookSubscriptions.listEventTypes'),
		listEvents: op('webhookSubscriptions.listEvents'),
		retryEvents: op('webhookSubscriptions.retryEvents'),
		sendTest: op('webhookSubscriptions.sendTest'),
		setStatus: op('webhookSubscriptions.setStatus'),
		update: op('webhookSubscriptions.update'),
	},
} as const;

export const theirstackEndpointSchemas = {
	'apiKeys.getMemberUsage': theirstackSchemaEntry('apiKeys.getMemberUsage'),
	'apiKeys.listUsage': theirstackSchemaEntry('apiKeys.listUsage'),
	'appUrls.generate': theirstackSchemaEntry('appUrls.generate'),
	'billing.getBalance': theirstackSchemaEntry('billing.getBalance'),
	'catalog.listLocations': theirstackSchemaEntry('catalog.listLocations'),
	'companies.count': theirstackSchemaEntry('companies.count'),
	'companies.listBuyingIntents': theirstackSchemaEntry(
		'companies.listBuyingIntents',
	),
	'companies.listTechnologies': theirstackSchemaEntry(
		'companies.listTechnologies',
	),
	'companies.search': theirstackSchemaEntry('companies.search'),
	'companyLists.addByFilter': theirstackSchemaEntry('companyLists.addByFilter'),
	'companyLists.addToMany': theirstackSchemaEntry('companyLists.addToMany'),
	'companyLists.create': theirstackSchemaEntry('companyLists.create'),
	'companyLists.delete': theirstackSchemaEntry('companyLists.delete'),
	'companyLists.duplicate': theirstackSchemaEntry('companyLists.duplicate'),
	'companyLists.get': theirstackSchemaEntry('companyLists.get'),
	'companyLists.list': theirstackSchemaEntry('companyLists.list'),
	'companyLists.listCompanies': theirstackSchemaEntry(
		'companyLists.listCompanies',
	),
	'companyLists.removeCompanies': theirstackSchemaEntry(
		'companyLists.removeCompanies',
	),
	'companyLists.rename': theirstackSchemaEntry('companyLists.rename'),
	'credits.getRevealsSummary': theirstackSchemaEntry(
		'credits.getRevealsSummary',
	),
	'credits.getUsageFacets': theirstackSchemaEntry('credits.getUsageFacets'),
	'credits.listUsage': theirstackSchemaEntry('credits.listUsage'),
	'datasets.createCredentials': theirstackSchemaEntry(
		'datasets.createCredentials',
	),
	'datasets.list': theirstackSchemaEntry('datasets.list'),
	'emailPreferences.get': theirstackSchemaEntry('emailPreferences.get'),
	'emailPreferences.update': theirstackSchemaEntry('emailPreferences.update'),
	'jobs.count': theirstackSchemaEntry('jobs.count'),
	'jobs.search': theirstackSchemaEntry('jobs.search'),
	'requests.count': theirstackSchemaEntry('requests.count'),
	'requests.getAnalytics': theirstackSchemaEntry('requests.getAnalytics'),
	'requests.getFacetMetrics': theirstackSchemaEntry('requests.getFacetMetrics'),
	'requests.list': theirstackSchemaEntry('requests.list'),
	'requests.listFacets': theirstackSchemaEntry('requests.listFacets'),
	'savedSearches.archive': theirstackSchemaEntry('savedSearches.archive'),
	'savedSearches.create': theirstackSchemaEntry('savedSearches.create'),
	'savedSearches.get': theirstackSchemaEntry('savedSearches.get'),
	'savedSearches.list': theirstackSchemaEntry('savedSearches.list'),
	'savedSearches.update': theirstackSchemaEntry('savedSearches.update'),
	'webhookSubscriptions.archive': theirstackSchemaEntry(
		'webhookSubscriptions.archive',
	),
	'webhookSubscriptions.create': theirstackSchemaEntry(
		'webhookSubscriptions.create',
	),
	'webhookSubscriptions.get': theirstackSchemaEntry('webhookSubscriptions.get'),
	'webhookSubscriptions.getEventCount': theirstackSchemaEntry(
		'webhookSubscriptions.getEventCount',
	),
	'webhookSubscriptions.getTotalEventCount': theirstackSchemaEntry(
		'webhookSubscriptions.getTotalEventCount',
	),
	'webhookSubscriptions.list': theirstackSchemaEntry(
		'webhookSubscriptions.list',
	),
	'webhookSubscriptions.listEventTypes': theirstackSchemaEntry(
		'webhookSubscriptions.listEventTypes',
	),
	'webhookSubscriptions.listEvents': theirstackSchemaEntry(
		'webhookSubscriptions.listEvents',
	),
	'webhookSubscriptions.retryEvents': theirstackSchemaEntry(
		'webhookSubscriptions.retryEvents',
	),
	'webhookSubscriptions.sendTest': theirstackSchemaEntry(
		'webhookSubscriptions.sendTest',
	),
	'webhookSubscriptions.setStatus': theirstackSchemaEntry(
		'webhookSubscriptions.setStatus',
	),
	'webhookSubscriptions.update': theirstackSchemaEntry(
		'webhookSubscriptions.update',
	),
} satisfies RequiredPluginEndpointSchemas<typeof theirstackEndpointsNested>;

export const theirstackEndpointMeta = {
	'apiKeys.getMemberUsage': {
		riskLevel: 'read',
		description: "List One Member'S Api Keys Before Removing Them.",
	},
	'apiKeys.listUsage': {
		riskLevel: 'read',
		description:
			'Every active key of the current team, with the calls it made over the usage window and whether the member who created it still belongs to the workspace. Key (token) strings are never returned.',
	},
	'appUrls.generate': {
		riskLevel: 'read',
		description:
			'Build a deep link into the TheirStack app for a given resource and return it as `{"url": ...}`. Pick the resource with the `type` field: `company_list` (view a list), `job_search` / `company_search` (open a search from the same filters a job or company search takes), `saved_search` (open a saved search), or `webhook` (view a webhook). Search links (`job_search` / `company_search`) are workspace-independent — the encoded query opens against whoever\'s session loads it, so the link is portable when shared. The other types point at a workspace-specific resource and include the workspace, which is taken from the authenticated caller, so it is never passed in.',
	},
	'billing.getBalance': {
		riskLevel: 'read',
		description:
			'Retrieve how many credits your team has, has used and has left, and when the earliest of them expire. Checking the balance costs no credits.',
	},
	'catalog.listLocations': {
		riskLevel: 'read',
		description:
			'Search for geographic locations by name or ID to retrieve standardized location data including city, region, and country. Use the location IDs in the job_location_or and job_location_not filters of a job search to filter by city or region. When you search by name, locations with more job postings in the last year come first, so the first result is usually the one to use in a job search filter. Name searches leave out third-order and smaller administrative divisions (ADM3, ADM4, ADM5, ADMD) unless you ask for them with feature_code.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Count the companies that match a search, without returning any company. It takes the same filters as [Search Companies](https://theirstack.com/en/docs/api-reference/companies/search_companies_v1), so you can size a market or check a filter before you pay for the records.',
	},
	'companies.listBuyingIntents': {
		riskLevel: 'read',
		description: 'Get Company Buying Intents.',
	},
	'companies.listTechnologies': {
		riskLevel: 'read',
		description: 'Get Company Technographics.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Search and filter companies by firmographics (industry, country, employee count, revenue), funding, the technologies they use (technographics) and hiring signals (the roles and technologies they are hiring for). Use it to find the companies that match a profile, such as the companies in a country that use a technology or are hiring for a role. Returns the matching companies along with the jobs and technology objects that matched the filters you passed.',
	},
	'companyLists.addByFilter': {
		riskLevel: 'write',
		description: 'Add Companies To List.',
	},
	'companyLists.addToMany': {
		riskLevel: 'write',
		description: 'Add Companies To Multiple Lists.',
	},
	'companyLists.create': {
		riskLevel: 'write',
		description:
			'Create an empty company list for the team. Add companies to it afterwards by their company IDs.',
	},
	'companyLists.delete': {
		riskLevel: 'destructive',
		description:
			"Permanently delete a company list by ID. Only the list goes: the companies in it, and any other list that holds them, are not affected. Only the list's owner can delete it, and the 'Companies seen' list can't be deleted.",
	},
	'companyLists.duplicate': {
		riskLevel: 'write',
		description: 'Duplicate Company List.',
	},
	'companyLists.get': {
		riskLevel: 'read',
		description:
			"Get one of the team's company lists by ID: its name, owner, type, creation date and number of companies. The companies themselves are not included.",
	},
	'companyLists.list': {
		riskLevel: 'read',
		description:
			"Retrieve all company lists for the current team including list name, company count, and creation date. Use it to find a list's ID before reading its companies, adding companies to it or renaming it.",
	},
	'companyLists.listCompanies': {
		riskLevel: 'read',
		description: 'Get Companies In A List.',
	},
	'companyLists.removeCompanies': {
		riskLevel: 'destructive',
		description: 'Remove Companies From List.',
	},
	'companyLists.rename': {
		riskLevel: 'write',
		description:
			"Give one of the team's company lists a new name. The 'Companies seen' list can't be renamed.",
	},
	'credits.getRevealsSummary': {
		riskLevel: 'read',
		description: 'Get Revealed Records Summary.',
	},
	'credits.getUsageFacets': {
		riskLevel: 'read',
		description: 'List Credit Usage Sources.',
	},
	'credits.listUsage': {
		riskLevel: 'read',
		description: 'Get Daily Credit Usage.',
	},
	'datasets.createCredentials': {
		riskLevel: 'destructive',
		description: 'Generate Dataset Credentials.',
	},
	'datasets.list': {
		riskLevel: 'read',
		description:
			'List the datasets available to your team (jobs, companies and technographics), updated daily in Parquet format, with the latest download URLs for bulk data access.',
	},
	'emailPreferences.get': {
		riskLevel: 'read',
		description: 'Get Email Preferences.',
	},
	'emailPreferences.update': {
		riskLevel: 'write',
		description: 'Update Email Preferences.',
	},
	'jobs.count': {
		riskLevel: 'read',
		description:
			'Count the jobs that match a search, and the companies they belong to, without returning any job. It takes the same filters as [Search Jobs](https://theirstack.com/en/docs/api-reference/jobs/search_jobs_v1), so you can size a market or check a filter before you pay for the records.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Search and filter job postings collected from company career sites and job boards. Filter by job title, keywords in the job description, company (name, domain or LinkedIn URL), location and country, technology and tech stack, salary, seniority, remote/hybrid, employment type, and posting date. Use it to find open roles, to see which companies are hiring for a role or a technology, or to follow the hiring of specific companies.',
	},
	'requests.count': {
		riskLevel: 'read',
		description:
			'Retrieve the daily count of API requests made by your team within a specified date range. Filter by types, exact endpoint path, origin, API key or search_pattern_key. credit_start_datetime/credit_end_datetime selects requests by charge date and suppresses request-date defaults; returned buckets still use the actual request date. credit_types selects positive API or Company credit charges. min_credits_consumed/max_credits_consumed bound the total (api + ui) credits a request consumed, matching the filter on the request list.',
	},
	'requests.getAnalytics': {
		riskLevel: 'read',
		description: 'Get Daily Request Analytics.',
	},
	'requests.getFacetMetrics': {
		riskLevel: 'read',
		description: 'Get Usage Per Request Filter Value.',
	},
	'requests.list': {
		riskLevel: 'read',
		description:
			"List your team's individual API and app requests in a time range. Each request reports how many credits it consumed (api_credits, ui_credits), its response time (duration, in seconds), HTTP status code, endpoint type and the number of records returned. Use it to inspect per-request consumption and latency. Set group_by=search_pattern to return named summaries in groups, with an empty data list. Search patterns group requests with the same stable filters and includes credits, records, company domain sends and deduplication coverage. The date range selects when requests ran. Filter by types, exact endpoint path, origin, API key or search_pattern_key. Use credit_start_datetime/credit_end_datetime to find requests charged in that window even if they ran earlier; no request-date defaults apply in charge-window mode, and metadata.total_results reports matching requests. Unlinked charges have no request to return. Otherwise defaults to the last 5 days.",
	},
	'requests.listFacets': {
		riskLevel: 'read',
		description: 'List Request Filter Values.',
	},
	'savedSearches.archive': {
		riskLevel: 'write',
		description: 'Archive Saved Search.',
	},
	'savedSearches.create': {
		riskLevel: 'write',
		description:
			'Save a job or company search so you can run it again, open it in the app or attach a webhook to it. The body takes the same filters as the job or company search. Saving costs no credits, and a name is generated from the filters when none is given.',
	},
	'savedSearches.get': {
		riskLevel: 'read',
		description:
			"Get one of the team's saved searches by ID: its name, type, filters, email alert settings and whether a webhook is active on it.",
	},
	'savedSearches.list': {
		riskLevel: 'read',
		description:
			"Retrieve all active saved searches of the current team, including search filters, type, and creation date. Archived searches are left out, and so are the ones that hold a sales signal's filters, which you can still read by ID. Filter by user IDs or search type and sort by name, created, or updated date.",
	},
	'savedSearches.update': {
		riskLevel: 'write',
		description:
			"Change a saved search's name, filters, type or email alert. Only the fields you send change. New filters also change what any webhook on this saved search delivers from then on. The saved search of a sales signal is refused; change its filters from the signal.",
	},
	'webhookSubscriptions.archive': {
		riskLevel: 'destructive',
		description:
			'Archive a webhook by its ID to permanently stop event delivery and remove it from the active webhook list. Archived webhooks and their event history are retained for reference but will no longer trigger notifications.',
	},
	'webhookSubscriptions.create': {
		riskLevel: 'destructive',
		description:
			'Create a webhook on a saved search: each new record the search matches is sent as an HTTP POST to the URL you give, and every record sent consumes credits. Use it when the user wants new matches delivered to their own system. Check the URL first with a test event.',
	},
	'webhookSubscriptions.get': {
		riskLevel: 'read',
		description:
			'Retrieve the full details of a specific webhook by its ID including configuration, status, target URL, event type, linked saved search, and creation timestamp. Use this to inspect or debug a webhook setup.',
	},
	'webhookSubscriptions.getEventCount': {
		riskLevel: 'read',
		description: 'Count Webhook Events.',
	},
	'webhookSubscriptions.getTotalEventCount': {
		riskLevel: 'read',
		description: 'Count Webhook Events Per Day.',
	},
	'webhookSubscriptions.list': {
		riskLevel: 'read',
		description:
			'Retrieve all webhooks configured for your team including their status, target URL, event type, and linked saved search. Archived webhooks are excluded unless you pass include_archived=true. Use this to monitor your webhook integrations.',
	},
	'webhookSubscriptions.listEventTypes': {
		riskLevel: 'read',
		description: 'List Webhook Event Types.',
	},
	'webhookSubscriptions.listEvents': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of all events triggered for a specific webhook including delivery status, payload, and timestamps. Filter by event status to find failed deliveries that may need to be retried.',
	},
	'webhookSubscriptions.retryEvents': {
		riskLevel: 'destructive',
		description: 'Retry Webhook Events.',
	},
	'webhookSubscriptions.sendTest': {
		riskLevel: 'destructive',
		description:
			'Send a test event to verify connectivity and payload handling. Either provide a webhook_id to test an existing webhook (with optional url/secret overrides), or provide url and event_type directly to test before creating a webhook.',
	},
	'webhookSubscriptions.setStatus': {
		riskLevel: 'destructive',
		description: 'Pause Or Resume A Webhook.',
	},
	'webhookSubscriptions.update': {
		riskLevel: 'destructive',
		description:
			"Replace a webhook's settings: target URL, saved search, description, one event per company, and daily event limit. Send every setting you want to keep, because one left out goes back to its default (no daily limit, for example), so read the webhook first. The signing secret and the event types only change when sent. To pause or resume a webhook, change its status instead.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof theirstackEndpointsNested
>;
