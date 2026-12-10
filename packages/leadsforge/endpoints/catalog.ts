// Generated with endpoints/operation-types.ts from Leadsforge's OpenAPI spec:
// one entry per operation in leadsforge-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { leadsforgeSchemaEntry } from './openapi-schema';
import { createLeadsforgeOperation as op } from './operations';

export const leadsforgeEndpointsNested = {
	account: {
		getBalance: op('account.getBalance'),
	},
	enrichment: {
		findEmail: op('enrichment.findEmail'),
		findPhone: op('enrichment.findPhone'),
		getJob: op('enrichment.getJob'),
		listJobs: op('enrichment.listJobs'),
		listResults: op('enrichment.listResults'),
		startEmails: op('enrichment.startEmails'),
		startLinkedIn: op('enrichment.startLinkedIn'),
		startPhones: op('enrichment.startPhones'),
	},
	followers: {
		getJob: op('followers.getJob'),
		listCountries: op('followers.listCountries'),
		listDepartments: op('followers.listDepartments'),
		listJobTitles: op('followers.listJobTitles'),
		listJobs: op('followers.listJobs'),
		listLevels: op('followers.listLevels'),
		listMetros: op('followers.listMetros'),
		listResults: op('followers.listResults'),
		listStates: op('followers.listStates'),
		start: op('followers.start'),
	},
	followersV2: {
		draftFilters: op('followersV2.draftFilters'),
		getJob: op('followersV2.getJob'),
		listFilters: op('followersV2.listFilters'),
		listResults: op('followersV2.listResults'),
		start: op('followersV2.start'),
	},
	lookalikes: {
		listDepartments: op('lookalikes.listDepartments'),
		listEmployeeRanges: op('lookalikes.listEmployeeRanges'),
		listFundingStages: op('lookalikes.listFundingStages'),
		listLocations: op('lookalikes.listLocations'),
		listSeniorities: op('lookalikes.listSeniorities'),
		preview: op('lookalikes.preview'),
		search: op('lookalikes.search'),
	},
	maps: {
		getJob: op('maps.getJob'),
		getOwnerJob: op('maps.getOwnerJob'),
		listCategories: op('maps.listCategories'),
		listJobs: op('maps.listJobs'),
		listOwnerJobs: op('maps.listOwnerJobs'),
		listOwnerResults: op('maps.listOwnerResults'),
		listResults: op('maps.listResults'),
		startOwnerEnrichment: op('maps.startOwnerEnrichment'),
		startSearch: op('maps.startSearch'),
	},
	salesNavigator: {
		count: op('salesNavigator.count'),
		getJob: op('salesNavigator.getJob'),
		start: op('salesNavigator.start'),
	},
	search: {
		countPeople: op('search.countPeople'),
		findPeople: op('search.findPeople'),
		listCompanyTypes: op('search.listCompanyTypes'),
		listDepartments: op('search.listDepartments'),
		listFundingTypes: op('search.listFundingTypes'),
		listIndustries: op('search.listIndustries'),
		listRevenueRanges: op('search.listRevenueRanges'),
		listSeniorities: op('search.listSeniorities'),
		suggestLocations: op('search.suggestLocations'),
	},
} as const;

export const leadsforgeEndpointSchemas = {
	'account.getBalance': leadsforgeSchemaEntry('account.getBalance'),
	'enrichment.findEmail': leadsforgeSchemaEntry('enrichment.findEmail'),
	'enrichment.findPhone': leadsforgeSchemaEntry('enrichment.findPhone'),
	'enrichment.getJob': leadsforgeSchemaEntry('enrichment.getJob'),
	'enrichment.listJobs': leadsforgeSchemaEntry('enrichment.listJobs'),
	'enrichment.listResults': leadsforgeSchemaEntry('enrichment.listResults'),
	'enrichment.startEmails': leadsforgeSchemaEntry('enrichment.startEmails'),
	'enrichment.startLinkedIn': leadsforgeSchemaEntry('enrichment.startLinkedIn'),
	'enrichment.startPhones': leadsforgeSchemaEntry('enrichment.startPhones'),
	'followers.getJob': leadsforgeSchemaEntry('followers.getJob'),
	'followers.listCountries': leadsforgeSchemaEntry('followers.listCountries'),
	'followers.listDepartments': leadsforgeSchemaEntry(
		'followers.listDepartments',
	),
	'followers.listJobTitles': leadsforgeSchemaEntry('followers.listJobTitles'),
	'followers.listJobs': leadsforgeSchemaEntry('followers.listJobs'),
	'followers.listLevels': leadsforgeSchemaEntry('followers.listLevels'),
	'followers.listMetros': leadsforgeSchemaEntry('followers.listMetros'),
	'followers.listResults': leadsforgeSchemaEntry('followers.listResults'),
	'followers.listStates': leadsforgeSchemaEntry('followers.listStates'),
	'followers.start': leadsforgeSchemaEntry('followers.start'),
	'followersV2.draftFilters': leadsforgeSchemaEntry('followersV2.draftFilters'),
	'followersV2.getJob': leadsforgeSchemaEntry('followersV2.getJob'),
	'followersV2.listFilters': leadsforgeSchemaEntry('followersV2.listFilters'),
	'followersV2.listResults': leadsforgeSchemaEntry('followersV2.listResults'),
	'followersV2.start': leadsforgeSchemaEntry('followersV2.start'),
	'lookalikes.listDepartments': leadsforgeSchemaEntry(
		'lookalikes.listDepartments',
	),
	'lookalikes.listEmployeeRanges': leadsforgeSchemaEntry(
		'lookalikes.listEmployeeRanges',
	),
	'lookalikes.listFundingStages': leadsforgeSchemaEntry(
		'lookalikes.listFundingStages',
	),
	'lookalikes.listLocations': leadsforgeSchemaEntry('lookalikes.listLocations'),
	'lookalikes.listSeniorities': leadsforgeSchemaEntry(
		'lookalikes.listSeniorities',
	),
	'lookalikes.preview': leadsforgeSchemaEntry('lookalikes.preview'),
	'lookalikes.search': leadsforgeSchemaEntry('lookalikes.search'),
	'maps.getJob': leadsforgeSchemaEntry('maps.getJob'),
	'maps.getOwnerJob': leadsforgeSchemaEntry('maps.getOwnerJob'),
	'maps.listCategories': leadsforgeSchemaEntry('maps.listCategories'),
	'maps.listJobs': leadsforgeSchemaEntry('maps.listJobs'),
	'maps.listOwnerJobs': leadsforgeSchemaEntry('maps.listOwnerJobs'),
	'maps.listOwnerResults': leadsforgeSchemaEntry('maps.listOwnerResults'),
	'maps.listResults': leadsforgeSchemaEntry('maps.listResults'),
	'maps.startOwnerEnrichment': leadsforgeSchemaEntry(
		'maps.startOwnerEnrichment',
	),
	'maps.startSearch': leadsforgeSchemaEntry('maps.startSearch'),
	'salesNavigator.count': leadsforgeSchemaEntry('salesNavigator.count'),
	'salesNavigator.getJob': leadsforgeSchemaEntry('salesNavigator.getJob'),
	'salesNavigator.start': leadsforgeSchemaEntry('salesNavigator.start'),
	'search.countPeople': leadsforgeSchemaEntry('search.countPeople'),
	'search.findPeople': leadsforgeSchemaEntry('search.findPeople'),
	'search.listCompanyTypes': leadsforgeSchemaEntry('search.listCompanyTypes'),
	'search.listDepartments': leadsforgeSchemaEntry('search.listDepartments'),
	'search.listFundingTypes': leadsforgeSchemaEntry('search.listFundingTypes'),
	'search.listIndustries': leadsforgeSchemaEntry('search.listIndustries'),
	'search.listRevenueRanges': leadsforgeSchemaEntry('search.listRevenueRanges'),
	'search.listSeniorities': leadsforgeSchemaEntry('search.listSeniorities'),
	'search.suggestLocations': leadsforgeSchemaEntry('search.suggestLocations'),
} satisfies RequiredPluginEndpointSchemas<typeof leadsforgeEndpointsNested>;

export const leadsforgeEndpointMeta = {
	'account.getBalance': {
		riskLevel: 'read',
		description:
			"Returns the available credits, the credits currently reserved by running requests and jobs, and your account's own per-unit prices for email, phone and LinkedIn enrichment, lookalike companies, company followers, maps discovery and maps owner email and phone. Prices are set per account, so read them here rather than assuming defaults. availableCredits is capped by the API key owner's own credit limit and does not subtract reservedCredits. reservedCredits covers the whole account, so availableCredits minus reservedCredits is an estimate of what you can spend right now. Searches, counts and lookalike previews past their monthly free allowance cost a fixed price per call, not listed here.",
	},
	'enrichment.findEmail': {
		riskLevel: 'read',
		description:
			'Find one work email by person ID, LinkedIn URL or name and company. At most one emailEnrichmentPrice. No charge for a miss or a value obtained in the last 30 days.',
	},
	'enrichment.findPhone': {
		riskLevel: 'read',
		description:
			'Find one phone number by person ID, LinkedIn URL or name and company. At most one phoneNumberEnrichmentPrice. No charge for a miss or a value obtained in the last 30 days.',
	},
	'enrichment.getJob': {
		riskLevel: 'read',
		description:
			'Returns the status and counters of an enrichment job: status is in_progress, then completed, or failed when it could not finish (a job in which every person failed still ends completed). processed counts the people handled so far, succeeded those with a value found, and failed every person without a value, so people whose value was simply not found count as failed too; the status of each result tells not_found from failed. When a job fails, people it had not reached count as processed and failed but get no result and no webhook, so the results list has fewer entries than total. consumedCredits is set when the job finishes and is absent while it is 0; reservedCredits stays at the amount held at start. Poll it until the status is final, then read enrichment.listResults. Requires the job ID returned when the job was created.',
	},
	'enrichment.listJobs': {
		riskLevel: 'read',
		description:
			'Lists your enrichment jobs, most recent first. Use the filters (status, channel, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit.',
	},
	'enrichment.listResults': {
		riskLevel: 'read',
		description:
			"Pages through the per-person results of an enrichment job, each with status succeeded, failed or not_found and the echoed input. On succeeded the found value is in payload: payload.email (email jobs), payload.phoneNumber (phone jobs) or payload.linkedinURL (LinkedIn jobs); payload is absent on not_found and failed, and a failed result carries the reason in error. person holds the matched person's name, job title, company and location when known; for a person Leadsforge could not match it carries only the name and company you sent, or is absent. total counts the results recorded so far. Requires the job ID and limit (1-500).",
	},
	'enrichment.startEmails': {
		riskLevel: 'destructive',
		description:
			'Find work emails for up to 25 people. Reserves at most 25 times emailEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults.',
	},
	'enrichment.startLinkedIn': {
		riskLevel: 'destructive',
		description:
			'Find LinkedIn profiles for up to 25 people. Reserves at most 25 times linkedinEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults.',
	},
	'enrichment.startPhones': {
		riskLevel: 'destructive',
		description:
			'Find phone numbers for up to 25 people. Reserves at most 25 times phoneNumberEnrichmentPrice and charges per new match. Poll enrichment.getJob and enrichment.listResults.',
	},
	'followers.getJob': {
		riskLevel: 'read',
		description:
			'Returns the status and counters of a company followers job: status is in_progress, then completed, failed or no_results. Poll it until the status is final, then read GET /company-followers/jobs/{jobID}/results. Requires the job ID returned when the job was created.',
	},
	'followers.listCountries': {
		riskLevel: 'read',
		description:
			'Returns the country values accepted by countries on followers.start.',
	},
	'followers.listDepartments': {
		riskLevel: 'read',
		description:
			'Returns the department values accepted by departments on followers.start.',
	},
	'followers.listJobTitles': {
		riskLevel: 'read',
		description:
			'Pages through the job title values accepted by jobTitles on followers.start; search narrows the list. page starts at 1, page_size is 1-20; if page or page_size is missing, the whole list is returned unpaged.',
	},
	'followers.listJobs': {
		riskLevel: 'read',
		description:
			'Lists your company followers jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit.',
	},
	'followers.listLevels': {
		riskLevel: 'read',
		description:
			'Returns the seniority level values accepted by levels on followers.start.',
	},
	'followers.listMetros': {
		riskLevel: 'read',
		description:
			'Returns the metro area values accepted by metros on followers.start.',
	},
	'followers.listResults': {
		riskLevel: 'read',
		description:
			'Pages through the followers collected by a company followers job. Requires the job ID; limit is 1-500 and defaults to 50.',
	},
	'followers.listStates': {
		riskLevel: 'read',
		description:
			'Returns the state and region values accepted by states on followers.start.',
	},
	'followers.start': {
		riskLevel: 'destructive',
		description:
			'Collect followers for a LinkedIn company page and create a Leadsforge list. Poll followers.getJob and followers.listResults. At most 100 times the account companyFollowersPrice.',
	},
	'followersV2.draftFilters': {
		riskLevel: 'read',
		description:
			'Turn an audience description into proposed LinkedIn filters for a v2 follower search. Free.',
	},
	'followersV2.getJob': {
		riskLevel: 'read',
		description:
			'Returns the status and progress of a v2 company followers job. Poll it until the status is final, then read the results. Requires the job ID returned when the job was created.',
	},
	'followersV2.listFilters': {
		riskLevel: 'read',
		description:
			'Every filter a v2 search can use in icpFilters. Mode "free" takes any text (job titles); the other modes take values by id. Ids are LinkedIn\'s own, so a LinkedIn id that is not listed (a city, an industry) works too.',
	},
	'followersV2.listResults': {
		riskLevel: 'read',
		description:
			'Returns the followers collected by a v2 job, paginated with offset and limit (default 100, max 500). Requires the job ID returned when the job was created.',
	},
	'followersV2.start': {
		riskLevel: 'destructive',
		description:
			'Collect followers of a LinkedIn company page with the v2 filters. Poll followersV2.getJob and followersV2.listResults. At most 100 times the account companyFollowersPrice.',
	},
	'lookalikes.listDepartments': {
		riskLevel: 'read',
		description:
			'Returns the department values that search.findPeople accepts in leadDepartments (the same list as GET /search/filters/departments), to target people at lookalike companies.',
	},
	'lookalikes.listEmployeeRanges': {
		riskLevel: 'read',
		description:
			'Returns the employee range values accepted by employeeRanges on POST /lookalikes/search and POST /lookalikes/preview.',
	},
	'lookalikes.listFundingStages': {
		riskLevel: 'read',
		description:
			'Returns the funding stage values accepted by fundingStages on /lookalikes/preview and /lookalikes/search. Case is ignored and spaces and hyphens count as underscores, so "Series A" and "series-a" both mean series_a.',
	},
	'lookalikes.listLocations': {
		riskLevel: 'read',
		description:
			'Returns the country ISO 3166-1 alpha-2 codes and region IDs accepted by locations on POST /lookalikes/search and POST /lookalikes/preview; send each as {"type": "country" or "region", "id": ...}. The order of the list is not significant.',
	},
	'lookalikes.listSeniorities': {
		riskLevel: 'read',
		description:
			'Returns the seniority values that search.findPeople accepts in leadSeniorities (the same list as GET /search/filters/seniorities), to target people at lookalike companies.',
	},
	'lookalikes.preview': {
		riskLevel: 'read',
		description:
			'Preview companies similar to up to 10 domains. Uses one free monthly preview or the account’s fixed per-preview charge after the allowance.',
	},
	'lookalikes.search': {
		riskLevel: 'read',
		description:
			'Find companies similar to up to 10 domains. Reserve at most 100 times companyLookalikePrice per call and pay only for companies returned. Use a different idempotency key for each page.',
	},
	'maps.getJob': {
		riskLevel: 'read',
		description:
			'Returns the status of a local business search job: status is in_progress, then completed, failed or no_results. Requires the job ID returned when the job was created.',
	},
	'maps.getOwnerJob': {
		riskLevel: 'read',
		description:
			'Returns the status of an owner enrichment job: status is in_progress, then completed, failed or no_results. While in progress, processed counts the businesses whose owner search has finished. Requires the job ID returned when the job was created.',
	},
	'maps.listCategories': {
		riskLevel: 'read',
		description:
			'Returns the Google Maps category names accepted by categories on maps.startSearch, which restricts results to these categories. Search free text with keywords instead.',
	},
	'maps.listJobs': {
		riskLevel: 'read',
		description:
			'Lists your local business search jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit.',
	},
	'maps.listOwnerJobs': {
		riskLevel: 'read',
		description:
			'Lists your owner enrichment jobs, most recent first. Use the filters (status, clientRequestID, from/to) to recover a job whose ID you lost. Requires limit.',
	},
	'maps.listOwnerResults': {
		riskLevel: 'read',
		description:
			"Pages through the owners found for the job's businesses, each carrying the businessID it belongs to. Owners are added as each business's search finishes, so the page is readable while the job runs; email and phone statuses settle once the job status is completed. Requires the job ID; limit is up to 200 and defaults to 50.",
	},
	'maps.listResults': {
		riskLevel: 'read',
		description:
			'Pages through the businesses found by a search job. Read the results once the job status is final. Requires the job ID; limit is up to 200 and defaults to 50, offset is up to 5000. Pass businessIDs from this page to maps.startOwnerEnrichment.',
	},
	'maps.startOwnerEnrichment': {
		riskLevel: 'destructive',
		description:
			'Find owners from one Maps search. Corsair caps each call at 25 businesses. Provide wantEmail, wantPhone, or both. For fresh searches, the worst case is 25 times maxResults (up to 8) times the sum of the requested mapsOwnerEmailPrice and mapsOwnerPhonePrice. Missing email or phone for reused owners is still looked up and charged at the same prices, so consumedCredits can exceed reservedCredits. A concurrent owner job on the same search returns 409. Poll maps.getOwnerJob and maps.listOwnerResults.',
	},
	'maps.startSearch': {
		riskLevel: 'destructive',
		description:
			'Find local businesses near the coordinates and create a Leadsforge list. Poll maps.getJob and maps.listResults. At most 100 times mapsDiscoveryPrice.',
	},
	'salesNavigator.count': {
		riskLevel: 'read',
		description:
			'Count matches for a LinkedIn Sales Navigator search URL. Free.',
	},
	'salesNavigator.getJob': {
		riskLevel: 'read',
		description: 'Fetch Sales Navigator scrape job status.',
	},
	'salesNavigator.start': {
		riskLevel: 'destructive',
		description:
			'Collect leads matching a LinkedIn Sales Navigator or classic people-search URL and save a Leadsforge list. At most 100 credits, one per lead. Poll salesNavigator.getJob.',
	},
	'search.countPeople': {
		riskLevel: 'read',
		description:
			'Count people matching the requested filters. Costs one free monthly count or the account’s fixed per-count charge after its allowance. Counts can be estimated with maxContactsPerCompany.',
	},
	'search.findPeople': {
		riskLevel: 'read',
		description:
			'Start a search for people matching the requested filters, with up to 1,000 results per page. Larger pages use fewer charged page requests for the same number of results. Each successful cursor page consumes a separate search allowance unit or incurs the account’s fixed per-search charge once the allowance is used. The cursor is valid for 20 minutes, with up to 1,000 people per search.',
	},
	'search.listCompanyTypes': {
		riskLevel: 'read',
		description:
			'Returns the company type values accepted by companyTypes on search.findPeople; send the id. The list is unordered. UNKNOWN selects companies with no type on record; in exclude it keeps only companies that have one.',
	},
	'search.listDepartments': {
		riskLevel: 'read',
		description:
			'Returns the department values accepted by leadDepartments on search.findPeople.',
	},
	'search.listFundingTypes': {
		riskLevel: 'read',
		description:
			'Returns the funding type values accepted by companyFundingRounds on search.findPeople; send the id. An unknown id is rejected with 400, so take ids from this list. The list is unordered. UNKNOWN selects companies with no funding on record; in exclude it keeps only companies that have one.',
	},
	'search.listIndustries': {
		riskLevel: 'read',
		description:
			'Searches the industry values accepted by companyIndustries on search.findPeople. Use the values as returned. Requires limit (1-100); search narrows the list.',
	},
	'search.listRevenueRanges': {
		riskLevel: 'read',
		description:
			'Returns the revenue range values accepted by companyRevenueRanges on search.findPeople; send the value.',
	},
	'search.listSeniorities': {
		riskLevel: 'read',
		description:
			'Returns the seniority values accepted by leadSeniorities on search.findPeople.',
	},
	'search.suggestLocations': {
		riskLevel: 'read',
		description:
			'Resolves a location string (e.g. a foreign or misspelled region name) to location values that work in the leadLocations filter. Returns region-level suggestions ranked by relevance; only values that actually match people are returned. Use it to normalize location values before search.findPeople or search.countPeople instead of guessing a value that silently matches nothing. Send the location string in search; without it the list is empty. limit defaults to 5 and is capped at 25.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof leadsforgeEndpointsNested
>;
