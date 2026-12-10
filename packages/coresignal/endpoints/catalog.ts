// Coresignal CDAPI OpenAPI and public Agentic Search, Live Profile, Contact Enrichment, Headcount and Subscription references:
// one entry per operation in coresignal-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { coresignalSchemaEntry } from './openapi-schema';
import { createCoresignalOperation as op } from './operations';

export const coresignalEndpointsNested = {
	agenticSearch: {
		search: op('agenticSearch.search'),
		searchAdvanced: op('agenticSearch.searchAdvanced'),
		searchWithClarification: op('agenticSearch.searchWithClarification'),
	},
	bulkRequests: {
		download: op('bulkRequests.download'),
		listFiles: op('bulkRequests.listFiles'),
	},
	companies: {
		enrich: op('companies.enrich'),
		get: op('companies.get'),
		getBySlug: op('companies.getBySlug'),
		preview: op('companies.preview'),
		previewByFilters: op('companies.previewByFilters'),
		search: op('companies.search'),
		searchByFilters: op('companies.searchByFilters'),
		searchSemantically: op('companies.searchSemantically'),
		startByIds: op('companies.startByIds'),
		startByQuery: op('companies.startByQuery'),
	},
	companyPosts: {
		get: op('companyPosts.get'),
		search: op('companyPosts.search'),
		searchByFilters: op('companyPosts.searchByFilters'),
	},
	contacts: {
		enrich: op('contacts.enrich'),
	},
	employeePosts: {
		get: op('employeePosts.get'),
		search: op('employeePosts.search'),
		searchByFilters: op('employeePosts.searchByFilters'),
	},
	employees: {
		enrich: op('employees.enrich'),
		fetchLiveProfile: op('employees.fetchLiveProfile'),
		get: op('employees.get'),
		getBySlug: op('employees.getBySlug'),
		preview: op('employees.preview'),
		previewByFilters: op('employees.previewByFilters'),
		search: op('employees.search'),
		searchByFilters: op('employees.searchByFilters'),
		searchSemantically: op('employees.searchSemantically'),
		startByIds: op('employees.startByIds'),
		startByQuery: op('employees.startByQuery'),
	},
	headcounts: {
		get: op('headcounts.get'),
		getBySlug: op('headcounts.getBySlug'),
	},
	jobs: {
		get: op('jobs.get'),
		preview: op('jobs.preview'),
		search: op('jobs.search'),
		searchSemantically: op('jobs.searchSemantically'),
		startByIds: op('jobs.startByIds'),
		startByQuery: op('jobs.startByQuery'),
	},
	subscriptions: {
		delete: op('subscriptions.delete'),
		get: op('subscriptions.get'),
		list: op('subscriptions.list'),
		listAttempts: op('subscriptions.listAttempts'),
		renew: op('subscriptions.renew'),
		update: op('subscriptions.update'),
	},
} as const;

export const coresignalEndpointSchemas = {
	'agenticSearch.search': coresignalSchemaEntry('agenticSearch.search'),
	'agenticSearch.searchAdvanced': coresignalSchemaEntry(
		'agenticSearch.searchAdvanced',
	),
	'agenticSearch.searchWithClarification': coresignalSchemaEntry(
		'agenticSearch.searchWithClarification',
	),
	'bulkRequests.download': coresignalSchemaEntry('bulkRequests.download'),
	'bulkRequests.listFiles': coresignalSchemaEntry('bulkRequests.listFiles'),
	'companies.enrich': coresignalSchemaEntry('companies.enrich'),
	'companies.get': coresignalSchemaEntry('companies.get'),
	'companies.getBySlug': coresignalSchemaEntry('companies.getBySlug'),
	'companies.preview': coresignalSchemaEntry('companies.preview'),
	'companies.previewByFilters': coresignalSchemaEntry(
		'companies.previewByFilters',
	),
	'companies.search': coresignalSchemaEntry('companies.search'),
	'companies.searchByFilters': coresignalSchemaEntry(
		'companies.searchByFilters',
	),
	'companies.searchSemantically': coresignalSchemaEntry(
		'companies.searchSemantically',
	),
	'companies.startByIds': coresignalSchemaEntry('companies.startByIds'),
	'companies.startByQuery': coresignalSchemaEntry('companies.startByQuery'),
	'companyPosts.get': coresignalSchemaEntry('companyPosts.get'),
	'companyPosts.search': coresignalSchemaEntry('companyPosts.search'),
	'companyPosts.searchByFilters': coresignalSchemaEntry(
		'companyPosts.searchByFilters',
	),
	'contacts.enrich': coresignalSchemaEntry('contacts.enrich'),
	'employeePosts.get': coresignalSchemaEntry('employeePosts.get'),
	'employeePosts.search': coresignalSchemaEntry('employeePosts.search'),
	'employeePosts.searchByFilters': coresignalSchemaEntry(
		'employeePosts.searchByFilters',
	),
	'employees.enrich': coresignalSchemaEntry('employees.enrich'),
	'employees.fetchLiveProfile': coresignalSchemaEntry(
		'employees.fetchLiveProfile',
	),
	'employees.get': coresignalSchemaEntry('employees.get'),
	'employees.getBySlug': coresignalSchemaEntry('employees.getBySlug'),
	'employees.preview': coresignalSchemaEntry('employees.preview'),
	'employees.previewByFilters': coresignalSchemaEntry(
		'employees.previewByFilters',
	),
	'employees.search': coresignalSchemaEntry('employees.search'),
	'employees.searchByFilters': coresignalSchemaEntry(
		'employees.searchByFilters',
	),
	'employees.searchSemantically': coresignalSchemaEntry(
		'employees.searchSemantically',
	),
	'employees.startByIds': coresignalSchemaEntry('employees.startByIds'),
	'employees.startByQuery': coresignalSchemaEntry('employees.startByQuery'),
	'headcounts.get': coresignalSchemaEntry('headcounts.get'),
	'headcounts.getBySlug': coresignalSchemaEntry('headcounts.getBySlug'),
	'jobs.get': coresignalSchemaEntry('jobs.get'),
	'jobs.preview': coresignalSchemaEntry('jobs.preview'),
	'jobs.search': coresignalSchemaEntry('jobs.search'),
	'jobs.searchSemantically': coresignalSchemaEntry('jobs.searchSemantically'),
	'jobs.startByIds': coresignalSchemaEntry('jobs.startByIds'),
	'jobs.startByQuery': coresignalSchemaEntry('jobs.startByQuery'),
	'subscriptions.delete': coresignalSchemaEntry('subscriptions.delete'),
	'subscriptions.get': coresignalSchemaEntry('subscriptions.get'),
	'subscriptions.list': coresignalSchemaEntry('subscriptions.list'),
	'subscriptions.listAttempts': coresignalSchemaEntry(
		'subscriptions.listAttempts',
	),
	'subscriptions.renew': coresignalSchemaEntry('subscriptions.renew'),
	'subscriptions.update': coresignalSchemaEntry('subscriptions.update'),
} satisfies RequiredPluginEndpointSchemas<typeof coresignalEndpointsNested>;

export const coresignalEndpointMeta = {
	'agenticSearch.search': {
		riskLevel: 'read',
		description:
			'Build an Elasticsearch query from a natural-language prompt. A successful request costs 20 credits. Set return_data to also return up to 20 matches.',
	},
	'agenticSearch.searchAdvanced': {
		riskLevel: 'read',
		description:
			'Build an Elasticsearch query from a natural-language prompt. A successful request costs 20 credits. Set return_data to also return up to 20 matches.',
	},
	'agenticSearch.searchWithClarification': {
		riskLevel: 'read',
		description:
			'Build an Elasticsearch query from a natural-language prompt. Creating a query costs 100 credits. Clarification turns are free. Generate a UUID v4 session_id for the first request and reuse it for any follow-up. Set return_data to return up to 20 matches. This endpoint allows 10 requests per hour.',
	},
	'bulkRequests.download': {
		riskLevel: 'destructive',
		description:
			'Download a completed bulk export in JSON.gz format. Files are available for 30 days after job submission.',
	},
	'bulkRequests.listFiles': {
		riskLevel: 'read',
		description:
			'List the files produced by a bulk export. A pending request can return an empty file list.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Collect company data from website or professional-profile URL. A full record costs 20 credits.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Collect a company record by Coresignal ID. A full record costs 20 credits.',
	},
	'companies.getBySlug': {
		riskLevel: 'read',
		description:
			'Collect a company record by profile shorthand name. A full record costs 20 credits.',
	},
	'companies.preview': {
		riskLevel: 'read',
		description:
			'Preview up to 20 matching company records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages.',
	},
	'companies.previewByFilters': {
		riskLevel: 'read',
		description:
			'Preview up to 20 matching company records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Find company IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'companies.searchByFilters': {
		riskLevel: 'read',
		description:
			'Find company IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'companies.searchSemantically': {
		riskLevel: 'read',
		description:
			'Find company IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'companies.startByIds': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of company records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'companies.startByQuery': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of company records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'companyPosts.get': {
		riskLevel: 'read',
		description:
			'Collect a company post record by Coresignal ID. A full record costs 1 credit.',
	},
	'companyPosts.search': {
		riskLevel: 'read',
		description:
			'Find company post IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'companyPosts.searchByFilters': {
		riskLevel: 'read',
		description:
			'Find company post IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'contacts.enrich': {
		riskLevel: 'read',
		description:
			'Find work contact information by Coresignal member ID. A successful lookup costs 10 credits. Matches can be verified or catch-all. Code 1 means no match and code 2 means the contact is unavailable under local privacy restrictions.',
	},
	'employeePosts.get': {
		riskLevel: 'read',
		description:
			'Collect an employee post record by Coresignal ID. A full record costs 1 credit.',
	},
	'employeePosts.search': {
		riskLevel: 'read',
		description:
			'Find employee post IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'employeePosts.searchByFilters': {
		riskLevel: 'read',
		description:
			'Find employee post IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'employees.enrich': {
		riskLevel: 'read',
		description:
			'Collect employee data from professional-profile URL. A full record costs 20 credits.',
	},
	'employees.fetchLiveProfile': {
		riskLevel: 'read',
		description:
			'Fetch an employee profile by professional-network URL. A successful lookup costs 12 credits. Set max_age to zero to request fresh data. A blocked URL returns 453. A missing or private profile returns 454 without charge.',
	},
	'employees.get': {
		riskLevel: 'read',
		description:
			'Collect an employee record by Coresignal ID. A full record costs 20 credits.',
	},
	'employees.getBySlug': {
		riskLevel: 'read',
		description:
			'Collect an employee record by profile shorthand name. A full record costs 20 credits.',
	},
	'employees.preview': {
		riskLevel: 'read',
		description:
			'Preview up to 20 matching employee records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages.',
	},
	'employees.previewByFilters': {
		riskLevel: 'read',
		description:
			'Preview up to 20 matching employee records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages.',
	},
	'employees.search': {
		riskLevel: 'read',
		description:
			'Find employee IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'employees.searchByFilters': {
		riskLevel: 'read',
		description:
			'Find employee IDs using named filters. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'employees.searchSemantically': {
		riskLevel: 'read',
		description:
			'Find employee IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'employees.startByIds': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of employee records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'employees.startByQuery': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of employee records. Each request can collect up to 100 records at up to 20 credits apiece, for a maximum of 2000 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'headcounts.get': {
		riskLevel: 'read',
		description:
			'Collect the monthly historical company headcount series by Coresignal ID. A full record costs 10 credits.',
	},
	'headcounts.getBySlug': {
		riskLevel: 'read',
		description:
			'Collect the monthly historical company headcount series by profile shorthand name. A full record costs 10 credits.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description:
			'Collect a job record by Coresignal ID. A full record costs 1 credit.',
	},
	'jobs.preview': {
		riskLevel: 'read',
		description:
			'Preview up to 20 matching job records per page for 20 credits. Set snapshot on page 1 and pass the returned snapshotToken as snapshot_token on later pages.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Find job IDs using Elasticsearch Query DSL. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'jobs.searchSemantically': {
		riskLevel: 'read',
		description:
			'Find job IDs using semantic matching. Search is free. Pass nextCursor as after to advance to the next page.',
	},
	'jobs.startByIds': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of job records. Each request can collect up to 100 records at up to 1 credit apiece, for a maximum of 100 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'jobs.startByQuery': {
		riskLevel: 'destructive',
		description:
			'Start a paid export of job records. Each request can collect up to 100 records at up to 1 credit apiece, for a maximum of 100 credits. An identical request returns 409 while the first is running. Submitting again after completion starts a new paid job. Poll bulkRequests.listFiles for completion.',
	},
	'subscriptions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deactivate a webhook subscription and stop its notifications.',
	},
	'subscriptions.get': {
		riskLevel: 'read',
		description:
			'Read an existing webhook subscription, including its status and expiry date.',
	},
	'subscriptions.list': {
		riskLevel: 'read',
		description:
			'List webhook subscriptions. Use page to retrieve another page and set expired to include expired subscriptions.',
	},
	'subscriptions.listAttempts': {
		riskLevel: 'read',
		description:
			'List recent delivery attempts for an existing webhook subscription. Use next_cursor to continue. Destination URLs are removed.',
	},
	'subscriptions.renew': {
		riskLevel: 'destructive',
		description:
			'Renew a webhook subscription for another 91 days, subject to the one-year renewal limit.',
	},
	'subscriptions.update': {
		riskLevel: 'destructive',
		description:
			'Add or remove tracked profile IDs on an existing ID-list subscription. Added profiles can generate future notifications.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof coresignalEndpointsNested
>;
