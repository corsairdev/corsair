// Generated with endpoints/operation-types.ts from BlitzApi's OpenAPI spec:
// one entry per operation in blitzapi-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { blitzapiSchemaEntry } from './openapi-schema';
import { createBlitzApiOperation as op } from './operations';

export const blitzapiEndpointsNested = {
	account: {
		getKeyInfo: op('account.getKeyInfo'),
		listChangelog: op('account.listChangelog'),
	},
	companies: {
		enrich: op('companies.enrich'),
		getCountryDistribution: op('companies.getCountryDistribution'),
		getDepartmentDistribution: op('companies.getDepartmentDistribution'),
		match: op('companies.match'),
		resolveDomain: op('companies.resolveDomain'),
		resolveLinkedIn: op('companies.resolveLinkedIn'),
		tamByJobs: op('companies.tamByJobs'),
		tamByPeople: op('companies.tamByPeople'),
	},
	feedback: {
		send: op('feedback.send'),
	},
	jobs: {
		listCompanyJobs: op('jobs.listCompanyJobs'),
		search: op('jobs.search'),
	},
	people: {
		enrich: op('people.enrich'),
		findPhone: op('people.findPhone'),
		findWorkEmail: op('people.findWorkEmail'),
		match: op('people.match'),
		resolveEmail: op('people.resolveEmail'),
		resolvePhone: op('people.resolvePhone'),
	},
	privacy: {
		listOptOuts: op('privacy.listOptOuts'),
	},
	search: {
		findCompanies: op('search.findCompanies'),
		findEmployees: op('search.findEmployees'),
		findPeople: op('search.findPeople'),
		waterfall: op('search.waterfall'),
	},
	utils: {
		getCurrentDate: op('utils.getCurrentDate'),
	},
} as const;

export const blitzapiEndpointSchemas = {
	'account.getKeyInfo': blitzapiSchemaEntry('account.getKeyInfo'),
	'account.listChangelog': blitzapiSchemaEntry('account.listChangelog'),
	'companies.enrich': blitzapiSchemaEntry('companies.enrich'),
	'companies.getCountryDistribution': blitzapiSchemaEntry(
		'companies.getCountryDistribution',
	),
	'companies.getDepartmentDistribution': blitzapiSchemaEntry(
		'companies.getDepartmentDistribution',
	),
	'companies.match': blitzapiSchemaEntry('companies.match'),
	'companies.resolveDomain': blitzapiSchemaEntry('companies.resolveDomain'),
	'companies.resolveLinkedIn': blitzapiSchemaEntry('companies.resolveLinkedIn'),
	'companies.tamByJobs': blitzapiSchemaEntry('companies.tamByJobs'),
	'companies.tamByPeople': blitzapiSchemaEntry('companies.tamByPeople'),
	'feedback.send': blitzapiSchemaEntry('feedback.send'),
	'jobs.listCompanyJobs': blitzapiSchemaEntry('jobs.listCompanyJobs'),
	'jobs.search': blitzapiSchemaEntry('jobs.search'),
	'people.enrich': blitzapiSchemaEntry('people.enrich'),
	'people.findPhone': blitzapiSchemaEntry('people.findPhone'),
	'people.findWorkEmail': blitzapiSchemaEntry('people.findWorkEmail'),
	'people.match': blitzapiSchemaEntry('people.match'),
	'people.resolveEmail': blitzapiSchemaEntry('people.resolveEmail'),
	'people.resolvePhone': blitzapiSchemaEntry('people.resolvePhone'),
	'privacy.listOptOuts': blitzapiSchemaEntry('privacy.listOptOuts'),
	'search.findCompanies': blitzapiSchemaEntry('search.findCompanies'),
	'search.findEmployees': blitzapiSchemaEntry('search.findEmployees'),
	'search.findPeople': blitzapiSchemaEntry('search.findPeople'),
	'search.waterfall': blitzapiSchemaEntry('search.waterfall'),
	'utils.getCurrentDate': blitzapiSchemaEntry('utils.getCurrentDate'),
} satisfies RequiredPluginEndpointSchemas<typeof blitzapiEndpointsNested>;

export const blitzapiEndpointMeta = {
	'account.getKeyInfo': {
		riskLevel: 'read',
		description:
			'Check API key validity, remaining records, rate limit per endpoint, result limits of the search endpoints, allowed endpoints, and active subscription plans. The key itself is never returned. Costs 0 records.',
	},
	'account.listChangelog': {
		riskLevel: 'read',
		description:
			'Public endpoint: no API key required. Returns changelog entries newest-first: breaking changes, new features, improvements, fixes, deprecations, and announcements. Use `days` to limit to recent changes and `limit` to cap the number of entries (default 50). Costs 0 records.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Retrieve a full company profile from a LinkedIn company URL. `company.mx` lists the MX records of the company domain, each with a `priority` and a `host`, lowest priority first, at most 10. It is `null` when the domain has no MX data yet and an empty list when the domain takes no mail. Costs 1 record on success and 0 when found is false.',
	},
	'companies.getCountryDistribution': {
		riskLevel: 'read',
		description:
			"Returns the distribution of a company's employees grouped by ISO 3166-1 alpha-2 country code. Counts people, not jobs: a person with several jobs at the company is counted once. When the company is unknown or has no current employees, `found` is `false` and the call costs 0 records. Costs 1 record on success and 0 when found is false.",
	},
	'companies.getDepartmentDistribution': {
		riskLevel: 'read',
		description:
			'Returns the distribution of a company\'s employees grouped by department. It counts current jobs, not people: a person with two current jobs at the company counts twice, so `total_employees` can be higher than on [Company Distribution by Country](https://docs.blitz-api.ai/api-reference/utilities/company-employment-distribution). Employees with no classified department are counted under "Other". When the company is unknown or has no current employees, `found` is `false` and the call costs 0 records. Costs 1 record on success and 0 when found is false.',
	},
	'companies.match': {
		riskLevel: 'read',
		description:
			'Finds the company with the given name, domain or LinkedIn page URL; give at least one of the three. The domain is the most reliable field. Keywords and a location tell apart companies with the same name. Returns one record: `matched` with the company retained, `ambiguous` with up to 10 plausible candidates, or `not_found`. The confidence is a calibrated probability, and the thresholds are fixed: a match needs a confidence of 0.7 and a lead of 0.5 on the next candidate. Cost: 1 record when the answer is `matched` or `ambiguous`. No charge for `not_found`.',
	},
	'companies.resolveDomain': {
		riskLevel: 'read',
		description:
			'Convert a website domain into a Company LinkedIn URL. Uses one record for a match.',
	},
	'companies.resolveLinkedIn': {
		riskLevel: 'read',
		description:
			'Get the email domain associated with a Company LinkedIn URL. Uses one record for a match.',
	},
	'companies.tamByJobs': {
		riskLevel: 'read',
		description:
			'Returns the distinct companies hiring for the matching jobs (deduplicated), each with its matched-jobs count. Optional job.min_per_company floors that count; when it filters heavily, a page may be partial, so keep paging until cursor is null. Cost: 1 record per result (max = max_results). Corsair caps each call at 100 results.',
	},
	'companies.tamByPeople': {
		riskLevel: 'read',
		description:
			'Returns the distinct companies whose current employees match the people and firmographic filters (deduplicated), each with its matched-people count. Takes the same filters as [Find People](https://docs.blitz-api.ai/api-reference/people-search/find-people), except `people.include_active_jobs` and `people.include_past_jobs`, which return 422 here since only current jobs count; `people.linkedin_url` and `people.min_per_company` are accepted here only. Optional people.min_per_company floors that count; when it filters heavily, a page may be partial, so keep paging until cursor is null. Cost: 1 record per result (max = max_results). Corsair caps each call at 100 results.',
	},
	'feedback.send': {
		riskLevel: 'destructive',
		description:
			'Send feedback, a bug report, a feature request, or praise directly to the Blitz team, about the Blitz API, data quality, the docs, or the MCP server. Every API key can call it, whatever routes the key has access to. Returns a confirmation that the feedback was recorded; it returns no ticket id and no reply. Cost: 0 records',
	},
	'jobs.listCompanyJobs': {
		riskLevel: 'read',
		description:
			'List job postings at a single company from its LinkedIn company URL, with optional job-level filters. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'jobs.search': {
		riskLevel: 'read',
		description:
			'Search job postings across companies by job attributes, location, and company firmographics. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			"Retrieve a professional's full profile and entire career history from their LinkedIn profile URL. Costs 1 record on success and 0 when found is false.",
	},
	'people.findPhone': {
		riskLevel: 'read',
		description:
			'Retrieve one phone number from a LinkedIn profile URL: the mobile number if there is one, taken from the first job in profile order that has either (current or past). Costs 1 record on success and 0 when found is false. US only. Mobile and direct phone lookup requires a paid plan.',
	},
	'people.findWorkEmail': {
		riskLevel: 'read',
		description:
			'Retrieve a verified work email address from a LinkedIn profile URL. Costs 1 record on success and 0 when found is false.',
	},
	'people.match': {
		riskLevel: 'read',
		description:
			'Finds the person with the given last name. Each field that you add (first name, company, job title, keywords, location) makes the answer more exact; the company fields help the most. Returns one record: `matched` with the person retained, `ambiguous` with up to 10 plausible candidates, or `not_found`. The confidence is a calibrated probability, and the thresholds are fixed: a match needs a confidence of 0.8 and a lead of 0.5 on the next candidate. Past jobs are always searched. Cost: 1 record when the answer is `matched` or `ambiguous`. No charge for `not_found`.',
	},
	'people.resolveEmail': {
		riskLevel: 'read',
		description:
			'Identify a professional and retrieve their full profile starting from a verified work email address. Costs 1 record on success and 0 when found is false.',
	},
	'people.resolvePhone': {
		riskLevel: 'read',
		description:
			'Identify a professional and retrieve their full profile from a verified phone number. Costs 1 record on success and 0 when found is false. US numbers only. Phone numbers without a country code are interpreted as US numbers.',
	},
	'privacy.listOptOuts': {
		riskLevel: 'read',
		description:
			'The people that your account received from Blitz, who asked to have their data deleted or not sold or shared, and who were removed in the last 90 days. Only the people your account received, and only the values your account received of each one. Each opt-out gives its `id`, the day the person made the request (`requested_at`), and the `action` you must take: `delete_and_suppress`, that is, delete the person\'s data that you received, and add these identifiers to your suppression list so that they do not come back into your CRM and your other systems. It gives no reason and nothing the person wrote. Blitz keeps a record of the opt-outs sent to your account, with when and how many times they were sent. Newest first. Read the next page with the `cursor` of the response, until it is null. Each opt-out keeps its `id`: store the ids you applied and skip them on the next call. LinkedIn URLs come as they are. Emails and phones come only as hashes: SHA-256 of the value, in lower-case hex. - Email: remove the spaces at the start and the end, put it in lower case, then hash. " Jane.Doe@Example.com " becomes "jane.doe@example.com", hash 86e0b9e56c17cc4d12387e1949b85053fbe73bc3ce5a1188713a9d300cc6133d. - Phone: write it in E.164 (+, country code, number, no space or sign), then hash. "+33 6 12 34 56 78" becomes "+33612345678", hash 42d573cfc315801d4cd8eddd5416b416a0bf298b9b9e12d6b07442c91db42bd8. A few numbers were sent without a country code, as digits only, and are hashed as digits only, so hash those contacts as the digits you received too. To match your CRM, hash each contact the same way and look for the hash. In Node.js: `crypto.createHash("sha256").update(email.trim().toLowerCase()).digest("hex")`. In Python: `hashlib.sha256(email.strip().lower().encode()).hexdigest()`. Cost: 0 records. Every API key can call it.',
	},
	'search.findCompanies': {
		riskLevel: 'read',
		description:
			'Find companies matching ICP criteria (industry, size, location, keywords). Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'search.findEmployees': {
		riskLevel: 'read',
		description:
			'Search all employees at a single company by job title, job description, job level, department, and location. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'search.findPeople': {
		riskLevel: 'read',
		description:
			'Search decision-makers across many companies in a single call. Each result is one person, and `experiences[]` holds only the position that matched your filters: a current or past job depending on `people.include_active_jobs` and `people.include_past_jobs`, as `job_is_current` says. The `headline` is built from that same position. For the full career, use people.enrich. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'search.waterfall': {
		riskLevel: 'read',
		description:
			'Find the best decision-maker at a target company using a prioritized cascade hierarchy. Corsair caps each call at 100 results. Costs 1 record per result, up to 100 records per call.',
	},
	'utils.getCurrentDate': {
		riskLevel: 'read',
		description: 'Get the current server date and time. Costs zero records.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof blitzapiEndpointsNested>;
