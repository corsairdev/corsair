// Generated with endpoints/operation-types.ts from Leadmagic's OpenAPI spec:
// one entry per operation in leadmagic-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { leadmagicSchemaEntry } from './openapi-schema';
import { createLeadmagicOperation as op } from './operations';

export const leadmagicEndpointsNested = {
	ads: {
		getB2bDetails: op('ads.getB2bDetails'),
		searchB2b: op('ads.searchB2b'),
		searchGoogle: op('ads.searchGoogle'),
		searchMeta: op('ads.searchMeta'),
	},
	analytics: {
		getCredits: op('analytics.getCredits'),
		getDaily: op('analytics.getDaily'),
		getDashboard: op('analytics.getDashboard'),
		getDay: op('analytics.getDay'),
		getProducts: op('analytics.getProducts'),
		getSummary: op('analytics.getSummary'),
		getUsage: op('analytics.getUsage'),
	},
	batches: {
		get: op('batches.get'),
		list: op('batches.list'),
		previewCost: op('batches.previewCost'),
		submit: op('batches.submit'),
		update: op('batches.update'),
	},
	budgets: {
		create: op('budgets.create'),
		delete: op('budgets.delete'),
		getStatus: op('budgets.getStatus'),
		list: op('budgets.list'),
		update: op('budgets.update'),
	},
	bulkJobs: {
		download: op('bulkJobs.download'),
		get: op('bulkJobs.get'),
		getProgress: op('bulkJobs.getProgress'),
		list: op('bulkJobs.list'),
		listCapabilities: op('bulkJobs.listCapabilities'),
		listErrors: op('bulkJobs.listErrors'),
		listEvents: op('bulkJobs.listEvents'),
		listResults: op('bulkJobs.listResults'),
		pause: op('bulkJobs.pause'),
		restart: op('bulkJobs.restart'),
		resume: op('bulkJobs.resume'),
		review: op('bulkJobs.review'),
		submit: op('bulkJobs.submit'),
		submitLocalLeads: op('bulkJobs.submitLocalLeads'),
		updatePriority: op('bulkJobs.updatePriority'),
		validate: op('bulkJobs.validate'),
	},
	campaigns: {
		getMetrics: op('campaigns.getMetrics'),
	},
	clientWebhooks: {
		create: op('clientWebhooks.create'),
		delete: op('clientWebhooks.delete'),
		list: op('clientWebhooks.list'),
		sendTest: op('clientWebhooks.sendTest'),
	},
	clients: {
		create: op('clients.create'),
		getMetrics: op('clients.getMetrics'),
		list: op('clients.list'),
	},
	companies: {
		competitorsSearch: op('companies.competitorsSearch'),
		enrich: op('companies.enrich'),
		findLookalikes: op('companies.findLookalikes'),
		funding: op('companies.funding'),
		search: op('companies.search'),
		technographics: op('companies.technographics'),
	},
	credits: {
		get: op('credits.get'),
	},
	jobs: {
		exportSearch: op('jobs.exportSearch'),
		findByCompany: op('jobs.findByCompany'),
		getBoardStats: op('jobs.getBoardStats'),
		getCatalogs: op('jobs.getCatalogs'),
		getCompanies: op('jobs.getCompanies'),
		getCountry: op('jobs.getCountry'),
		getIndustry: op('jobs.getIndustry'),
		getLocations: op('jobs.getLocations'),
		getOccupationTaxonomy: op('jobs.getOccupationTaxonomy'),
		getRegions: op('jobs.getRegions'),
		getRoles: op('jobs.getRoles'),
		getSearchStats: op('jobs.getSearchStats'),
		getSearchStatsForFilters: op('jobs.getSearchStatsForFilters'),
		getTags: op('jobs.getTags'),
		getTitles: op('jobs.getTitles'),
		listCompanyTypes: op('jobs.listCompanyTypes'),
		listTypes: op('jobs.listTypes'),
		resolve: op('jobs.resolve'),
		search: op('jobs.search'),
	},
	localLeads: {
		listCategories: op('localLeads.listCategories'),
		search: op('localLeads.search'),
	},
	people: {
		b2bProfileEmail: op('people.b2bProfileEmail'),
		detectJobChange: op('people.detectJobChange'),
		emailToB2BProfile: op('people.emailToB2BProfile'),
		employeeFinder: op('people.employeeFinder'),
		findPersonalEmail: op('people.findPersonalEmail'),
		findWorkEmail: op('people.findWorkEmail'),
		mobileFinder: op('people.mobileFinder'),
		profileSearch: op('people.profileSearch'),
		roleFinder: op('people.roleFinder'),
		search: op('people.search'),
		validateEmail: op('people.validateEmail'),
	},
	providers: {
		create: op('providers.create'),
		list: op('providers.list'),
	},
	suppressionLists: {
		addEmails: op('suppressionLists.addEmails'),
		create: op('suppressionLists.create'),
		delete: op('suppressionLists.delete'),
		get: op('suppressionLists.get'),
		list: op('suppressionLists.list'),
		removeEmails: op('suppressionLists.removeEmails'),
	},
} as const;

export const leadmagicEndpointSchemas = {
	'ads.getB2bDetails': leadmagicSchemaEntry('ads.getB2bDetails'),
	'ads.searchB2b': leadmagicSchemaEntry('ads.searchB2b'),
	'ads.searchGoogle': leadmagicSchemaEntry('ads.searchGoogle'),
	'ads.searchMeta': leadmagicSchemaEntry('ads.searchMeta'),
	'analytics.getCredits': leadmagicSchemaEntry('analytics.getCredits'),
	'analytics.getDaily': leadmagicSchemaEntry('analytics.getDaily'),
	'analytics.getDashboard': leadmagicSchemaEntry('analytics.getDashboard'),
	'analytics.getDay': leadmagicSchemaEntry('analytics.getDay'),
	'analytics.getProducts': leadmagicSchemaEntry('analytics.getProducts'),
	'analytics.getSummary': leadmagicSchemaEntry('analytics.getSummary'),
	'analytics.getUsage': leadmagicSchemaEntry('analytics.getUsage'),
	'batches.get': leadmagicSchemaEntry('batches.get'),
	'batches.list': leadmagicSchemaEntry('batches.list'),
	'batches.previewCost': leadmagicSchemaEntry('batches.previewCost'),
	'batches.submit': leadmagicSchemaEntry('batches.submit'),
	'batches.update': leadmagicSchemaEntry('batches.update'),
	'budgets.create': leadmagicSchemaEntry('budgets.create'),
	'budgets.delete': leadmagicSchemaEntry('budgets.delete'),
	'budgets.getStatus': leadmagicSchemaEntry('budgets.getStatus'),
	'budgets.list': leadmagicSchemaEntry('budgets.list'),
	'budgets.update': leadmagicSchemaEntry('budgets.update'),
	'bulkJobs.download': leadmagicSchemaEntry('bulkJobs.download'),
	'bulkJobs.get': leadmagicSchemaEntry('bulkJobs.get'),
	'bulkJobs.getProgress': leadmagicSchemaEntry('bulkJobs.getProgress'),
	'bulkJobs.list': leadmagicSchemaEntry('bulkJobs.list'),
	'bulkJobs.listCapabilities': leadmagicSchemaEntry(
		'bulkJobs.listCapabilities',
	),
	'bulkJobs.listErrors': leadmagicSchemaEntry('bulkJobs.listErrors'),
	'bulkJobs.listEvents': leadmagicSchemaEntry('bulkJobs.listEvents'),
	'bulkJobs.listResults': leadmagicSchemaEntry('bulkJobs.listResults'),
	'bulkJobs.pause': leadmagicSchemaEntry('bulkJobs.pause'),
	'bulkJobs.restart': leadmagicSchemaEntry('bulkJobs.restart'),
	'bulkJobs.resume': leadmagicSchemaEntry('bulkJobs.resume'),
	'bulkJobs.review': leadmagicSchemaEntry('bulkJobs.review'),
	'bulkJobs.submit': leadmagicSchemaEntry('bulkJobs.submit'),
	'bulkJobs.submitLocalLeads': leadmagicSchemaEntry(
		'bulkJobs.submitLocalLeads',
	),
	'bulkJobs.updatePriority': leadmagicSchemaEntry('bulkJobs.updatePriority'),
	'bulkJobs.validate': leadmagicSchemaEntry('bulkJobs.validate'),
	'campaigns.getMetrics': leadmagicSchemaEntry('campaigns.getMetrics'),
	'clientWebhooks.create': leadmagicSchemaEntry('clientWebhooks.create'),
	'clientWebhooks.delete': leadmagicSchemaEntry('clientWebhooks.delete'),
	'clientWebhooks.list': leadmagicSchemaEntry('clientWebhooks.list'),
	'clientWebhooks.sendTest': leadmagicSchemaEntry('clientWebhooks.sendTest'),
	'clients.create': leadmagicSchemaEntry('clients.create'),
	'clients.getMetrics': leadmagicSchemaEntry('clients.getMetrics'),
	'clients.list': leadmagicSchemaEntry('clients.list'),
	'companies.competitorsSearch': leadmagicSchemaEntry(
		'companies.competitorsSearch',
	),
	'companies.enrich': leadmagicSchemaEntry('companies.enrich'),
	'companies.findLookalikes': leadmagicSchemaEntry('companies.findLookalikes'),
	'companies.funding': leadmagicSchemaEntry('companies.funding'),
	'companies.search': leadmagicSchemaEntry('companies.search'),
	'companies.technographics': leadmagicSchemaEntry('companies.technographics'),
	'credits.get': leadmagicSchemaEntry('credits.get'),
	'jobs.exportSearch': leadmagicSchemaEntry('jobs.exportSearch'),
	'jobs.findByCompany': leadmagicSchemaEntry('jobs.findByCompany'),
	'jobs.getBoardStats': leadmagicSchemaEntry('jobs.getBoardStats'),
	'jobs.getCatalogs': leadmagicSchemaEntry('jobs.getCatalogs'),
	'jobs.getCompanies': leadmagicSchemaEntry('jobs.getCompanies'),
	'jobs.getCountry': leadmagicSchemaEntry('jobs.getCountry'),
	'jobs.getIndustry': leadmagicSchemaEntry('jobs.getIndustry'),
	'jobs.getLocations': leadmagicSchemaEntry('jobs.getLocations'),
	'jobs.getOccupationTaxonomy': leadmagicSchemaEntry(
		'jobs.getOccupationTaxonomy',
	),
	'jobs.getRegions': leadmagicSchemaEntry('jobs.getRegions'),
	'jobs.getRoles': leadmagicSchemaEntry('jobs.getRoles'),
	'jobs.getSearchStats': leadmagicSchemaEntry('jobs.getSearchStats'),
	'jobs.getSearchStatsForFilters': leadmagicSchemaEntry(
		'jobs.getSearchStatsForFilters',
	),
	'jobs.getTags': leadmagicSchemaEntry('jobs.getTags'),
	'jobs.getTitles': leadmagicSchemaEntry('jobs.getTitles'),
	'jobs.listCompanyTypes': leadmagicSchemaEntry('jobs.listCompanyTypes'),
	'jobs.listTypes': leadmagicSchemaEntry('jobs.listTypes'),
	'jobs.resolve': leadmagicSchemaEntry('jobs.resolve'),
	'jobs.search': leadmagicSchemaEntry('jobs.search'),
	'localLeads.listCategories': leadmagicSchemaEntry(
		'localLeads.listCategories',
	),
	'localLeads.search': leadmagicSchemaEntry('localLeads.search'),
	'people.b2bProfileEmail': leadmagicSchemaEntry('people.b2bProfileEmail'),
	'people.detectJobChange': leadmagicSchemaEntry('people.detectJobChange'),
	'people.emailToB2BProfile': leadmagicSchemaEntry('people.emailToB2BProfile'),
	'people.employeeFinder': leadmagicSchemaEntry('people.employeeFinder'),
	'people.findPersonalEmail': leadmagicSchemaEntry('people.findPersonalEmail'),
	'people.findWorkEmail': leadmagicSchemaEntry('people.findWorkEmail'),
	'people.mobileFinder': leadmagicSchemaEntry('people.mobileFinder'),
	'people.profileSearch': leadmagicSchemaEntry('people.profileSearch'),
	'people.roleFinder': leadmagicSchemaEntry('people.roleFinder'),
	'people.search': leadmagicSchemaEntry('people.search'),
	'people.validateEmail': leadmagicSchemaEntry('people.validateEmail'),
	'providers.create': leadmagicSchemaEntry('providers.create'),
	'providers.list': leadmagicSchemaEntry('providers.list'),
	'suppressionLists.addEmails': leadmagicSchemaEntry(
		'suppressionLists.addEmails',
	),
	'suppressionLists.create': leadmagicSchemaEntry('suppressionLists.create'),
	'suppressionLists.delete': leadmagicSchemaEntry('suppressionLists.delete'),
	'suppressionLists.get': leadmagicSchemaEntry('suppressionLists.get'),
	'suppressionLists.list': leadmagicSchemaEntry('suppressionLists.list'),
	'suppressionLists.removeEmails': leadmagicSchemaEntry(
		'suppressionLists.removeEmails',
	),
} satisfies RequiredPluginEndpointSchemas<typeof leadmagicEndpointsNested>;

export const leadmagicEndpointMeta = {
	'ads.getB2bDetails': {
		riskLevel: 'read',
		description:
			'Get detailed information about a specific B2B ad using its ad library URL, path, or numeric ID.',
	},
	'ads.searchB2b': {
		riskLevel: 'read',
		description:
			'Search for B2B ads by company domain or name. Charged 1 base credit plus 1 credit per ad returned (minimum 1 credit).',
	},
	'ads.searchGoogle': {
		riskLevel: 'read',
		description:
			'Search for Google Ads run by a company to understand their advertising strategy.',
	},
	'ads.searchMeta': {
		riskLevel: 'read',
		description: 'Search for Meta Ads by company domain or name.',
	},
	'analytics.getCredits': {
		riskLevel: 'read',
		description: 'Get credit consumption history with daily breakdown.',
	},
	'analytics.getDaily': {
		riskLevel: 'read',
		description: 'Get detailed daily metrics with performance data.',
	},
	'analytics.getDashboard': {
		riskLevel: 'read',
		description:
			'Get a real-time snapshot of your account including credits, rate limits, and usage statistics.',
	},
	'analytics.getDay': {
		riskLevel: 'read',
		description: 'Get per-product breakdown for a specific day.',
	},
	'analytics.getProducts': {
		riskLevel: 'read',
		description:
			'Get per-product usage with requests, credits, and success rates.',
	},
	'analytics.getSummary': {
		riskLevel: 'read',
		description: 'Get lifetime statistics for your account.',
	},
	'analytics.getUsage': {
		riskLevel: 'read',
		description:
			'Get daily usage summary with requests, credits consumed, and chargeable rates.',
	},
	'batches.get': {
		riskLevel: 'read',
		description:
			'Return status, progress, cost, and metadata for a mixed-product batch.',
	},
	'batches.list': {
		riskLevel: 'read',
		description:
			'List batches across all products for the authenticated organization.',
	},
	'batches.previewCost': {
		riskLevel: 'read',
		description:
			'Estimate the credit cost and budget impact of a batch enrichment without reserving or consuming credits. FREE dry-run.',
	},
	'batches.submit': {
		riskLevel: 'destructive',
		description: 'Submit a Mixed-Product Batch.',
	},
	'batches.update': {
		riskLevel: 'write',
		description: 'Update Batch Metadata.',
	},
	'budgets.create': {
		riskLevel: 'write',
		description: 'Create Credit Budget.',
	},
	'budgets.delete': {
		riskLevel: 'destructive',
		description: 'Delete Credit Budget.',
	},
	'budgets.getStatus': {
		riskLevel: 'read',
		description: 'Consumption status for all budgets.',
	},
	'budgets.list': {
		riskLevel: 'read',
		description: 'List all credit budgets for the authenticated account.',
	},
	'budgets.update': {
		riskLevel: 'write',
		description: 'Update Credit Budget.',
	},
	'bulkJobs.download': {
		riskLevel: 'read',
		description: 'Download Bulk Job Results as CSV.',
	},
	'bulkJobs.get': {
		riskLevel: 'read',
		description:
			'Use the workspace API key to read a bulk job by ID. For a signed progress token, use bulkJobs.getProgress with your configured workspace API key.',
	},
	'bulkJobs.getProgress': {
		riskLevel: 'read',
		description:
			'Read lightweight bulk job progress using a signed progress token and the configured workspace API key.',
	},
	'bulkJobs.list': {
		riskLevel: 'read',
		description:
			'Retrieve a paginated list of bulk jobs owned by the authenticated account, newest first.',
	},
	'bulkJobs.listCapabilities': {
		riskLevel: 'read',
		description: 'Get Bulk API Capabilities.',
	},
	'bulkJobs.listErrors': {
		riskLevel: 'read',
		description: 'Get Failed Bulk Job Rows.',
	},
	'bulkJobs.listEvents': {
		riskLevel: 'read',
		description: 'Return the append-only event log for a bulk job.',
	},
	'bulkJobs.listResults': {
		riskLevel: 'read',
		description: 'Get Bulk Job Results.',
	},
	'bulkJobs.pause': {
		riskLevel: 'write',
		description: 'Pause a queued or running bulk job.',
	},
	'bulkJobs.restart': {
		riskLevel: 'destructive',
		description:
			'Restart a bulk job in full, from failed rows, or from a specified position.',
	},
	'bulkJobs.resume': {
		riskLevel: 'destructive',
		description: 'Resume a paused bulk job.',
	},
	'bulkJobs.review': {
		riskLevel: 'destructive',
		description: 'Review Bulk Job (Cancel or Approve).',
	},
	'bulkJobs.submit': {
		riskLevel: 'destructive',
		description:
			'Submit data for bulk enrichment. Provide exactly one of rows (JSON array), csv (string), fileUrl (HTTPS URL), or scrape (browser rendering config). The job is processed asynchronously; use the returned jobId to poll status via GET /bulk/jobs/{jobId}. **Security**: fileUrl and callback.url are SSRF-validated server-side. Private/internal IP ranges, localhost, cloud metadata endpoints (169.254.169.254), and non-HTTPS protocols are rejected.',
	},
	'bulkJobs.submitLocalLeads': {
		riskLevel: 'destructive',
		description: 'Submit a Local Leads Search.',
	},
	'bulkJobs.updatePriority': {
		riskLevel: 'write',
		description: 'Update Bulk Job Priority.',
	},
	'bulkJobs.validate': {
		riskLevel: 'read',
		description: 'Validate a Bulk Submission.',
	},
	'campaigns.getMetrics': {
		riskLevel: 'read',
		description: 'Get Campaign Metrics.',
	},
	'clientWebhooks.create': {
		riskLevel: 'destructive',
		description: 'Create a Batch Client Webhook.',
	},
	'clientWebhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a client webhook.',
	},
	'clientWebhooks.list': {
		riskLevel: 'destructive',
		description: 'List Batch Client Webhooks.',
	},
	'clientWebhooks.sendTest': {
		riskLevel: 'destructive',
		description: 'Send a client webhook test delivery.',
	},
	'clients.create': {
		riskLevel: 'write',
		description: 'Create a Batch Client.',
	},
	'clients.getMetrics': {
		riskLevel: 'read',
		description: 'Get Batch Client Metrics.',
	},
	'clients.list': {
		riskLevel: 'read',
		description: 'List client records for the authenticated organization.',
	},
	'companies.competitorsSearch': {
		riskLevel: 'read',
		description:
			'Find competitors of a company by analyzing market position and industry data.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Search for companies and retrieve comprehensive company intelligence including funding, employees, industry, and more.',
	},
	'companies.findLookalikes': {
		riskLevel: 'read',
		description:
			'Find similar companies from a seed domain or description with full company output.',
	},
	'companies.funding': {
		riskLevel: 'read',
		description:
			'Provide the Company Domain or Company Name and get back the complete funding details of the company.',
	},
	'companies.search': {
		riskLevel: 'read',
		description: 'Canonical V3 company lookup with all company filters.',
	},
	'companies.technographics': {
		riskLevel: 'read',
		description: 'Company Technographics.',
	},
	'credits.get': {
		riskLevel: 'read',
		description: 'Check your current credit balance.',
	},
	'jobs.exportSearch': {
		riskLevel: 'read',
		description:
			'Bulk export of job postings using the full Job Search filter vocabulary. Returns up to 5,000 jobs per request with descriptions included by default. Credit-metered on all plans.',
	},
	'jobs.findByCompany': {
		riskLevel: 'read',
		description: "LeadMagic's Jobs Finder.",
	},
	'jobs.getBoardStats': {
		riskLevel: 'read',
		description:
			'Alias of Job Search Dataset Stats for job-board integrations. Free.',
	},
	'jobs.getCatalogs': {
		riskLevel: 'read',
		description:
			'Filter catalogs for countries, regions, job types, industries, company types, seniority, and public-safe Jobs Search stats.',
	},
	'jobs.getCompanies': {
		riskLevel: 'read',
		description: 'Job Search Companies Helper.',
	},
	'jobs.getCountry': {
		riskLevel: 'read',
		description:
			'Use this API to retrieve the country ID, which can then be used in the Jobs Finder API to filter jobs by country.',
	},
	'jobs.getIndustry': {
		riskLevel: 'read',
		description:
			'Use this API to retrieve the Industry ID, which can then be used in the Jobs Finder API to filter jobs by Industry.',
	},
	'jobs.getLocations': {
		riskLevel: 'read',
		description: 'Job Search Locations Helper.',
	},
	'jobs.getOccupationTaxonomy': {
		riskLevel: 'read',
		description: 'Job Search Occupation Taxonomy Helper.',
	},
	'jobs.getRegions': {
		riskLevel: 'read',
		description:
			'Use this API to retrieve the region ID, which can then be used in the Jobs Finder API to filter jobs by region.',
	},
	'jobs.getRoles': {
		riskLevel: 'read',
		description: 'Job Search Roles Helper.',
	},
	'jobs.getSearchStats': {
		riskLevel: 'read',
		description: 'Job Search Dataset Stats.',
	},
	'jobs.getSearchStatsForFilters': {
		riskLevel: 'read',
		description:
			'Free helper endpoint that returns cached high-level coverage, capabilities, and top dimensions for Jobs, Company, and People Search.',
	},
	'jobs.getTags': {
		riskLevel: 'read',
		description: 'Job Search Tags Helper.',
	},
	'jobs.getTitles': {
		riskLevel: 'read',
		description: 'Job Search Titles Helper.',
	},
	'jobs.listCompanyTypes': {
		riskLevel: 'read',
		description:
			'Use this API to retrieve the Company Type ID, which can then be used in the Jobs Finder API to filter jobs by Company Type.',
	},
	'jobs.listTypes': {
		riskLevel: 'read',
		description:
			'Use this API to retrieve the Job Type ID, which can then be used in the Jobs Finder API to filter jobs by Job Type.',
	},
	'jobs.resolve': {
		riskLevel: 'read',
		description: 'Resolve Job Search filters.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Search jobs with title, occupation taxonomy, company, location, tag, salary, seniority, and date filters. The endpoint resolves friendly values into normalized filter IDs before searching. Company objects do not include logo fields.',
	},
	'localLeads.listCategories': {
		riskLevel: 'read',
		description: 'List Local Lead Categories.',
	},
	'localLeads.search': {
		riskLevel: 'read',
		description:
			'Search 59 million local business listings by location, category, name or map radius.',
	},
	'people.b2bProfileEmail': {
		riskLevel: 'read',
		description: 'B2B Person Profile to Email.',
	},
	'people.detectJobChange': {
		riskLevel: 'read',
		description:
			'Monitor employee transitions and detect when someone has changed jobs. Costs 3 credits per check. The submitted company_name is authoritative; a company_domain lookup only adds matcher aliases. job_change_detected is true only when status is JOB_CHANGE_DETECTED. When the profile URL does not resolve, the response is status PROFILE_NOT_FOUND with resolution_reason PROFILE_NOT_FOUND and credits_consumed 0 — nothing is charged.',
	},
	'people.emailToB2BProfile': {
		riskLevel: 'read',
		description: 'Email Address to B2B Person Profile.',
	},
	'people.employeeFinder': {
		riskLevel: 'read',
		description:
			'Find employees at a company. Returns a list of employees with their profiles, titles, and locations. Costs 0.05 credits per employee returned — free when no employees are found.',
	},
	'people.findPersonalEmail': {
		riskLevel: 'read',
		description: 'Personal Email Finder.',
	},
	'people.findWorkEmail': {
		riskLevel: 'read',
		description:
			"Find a person's work email address using their name and company information.",
	},
	'people.mobileFinder': {
		riskLevel: 'read',
		description:
			"Find a person's mobile phone number using their profile URL or email address.",
	},
	'people.profileSearch': {
		riskLevel: 'read',
		description:
			'Retrieve comprehensive B2B person profile information including work history, education, certifications, and more.',
	},
	'people.roleFinder': {
		riskLevel: 'read',
		description:
			'Provide a job title and a company name, company domain, or company profile URL to find a matching person.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Find professional profiles by company, title, role, seniority, and recorded profile attributes. Search never returns email addresses or phone numbers; request Email Finder or Mobile Finder separately for the people you choose.',
	},
	'people.validateEmail': {
		riskLevel: 'read',
		description:
			'Validate an email address for deliverability and get company enrichment data.',
	},
	'providers.create': {
		riskLevel: 'write',
		description: 'Create an External Batch Provider.',
	},
	'providers.list': {
		riskLevel: 'read',
		description: 'List External Batch Providers.',
	},
	'suppressionLists.addEmails': {
		riskLevel: 'write',
		description: 'Add Emails to Suppression List.',
	},
	'suppressionLists.create': {
		riskLevel: 'write',
		description: 'Create Suppression List.',
	},
	'suppressionLists.delete': {
		riskLevel: 'destructive',
		description: 'Delete Suppression List.',
	},
	'suppressionLists.get': {
		riskLevel: 'read',
		description: 'Get Suppression List.',
	},
	'suppressionLists.list': {
		riskLevel: 'read',
		description: 'List Suppression Lists.',
	},
	'suppressionLists.removeEmails': {
		riskLevel: 'destructive',
		description: 'Remove Emails from Suppression List.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof leadmagicEndpointsNested
>;
