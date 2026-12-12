// Generated with endpoints/operation-types.ts from Getleadsio's OpenAPI spec:
// one entry per operation in getleadsio-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { getleadsioSchemaEntry } from './openapi-schema';
import { createGetleadsioOperation as op } from './operations';

export const getleadsioEndpointsNested = {
	acquisitions: {
		list: op('acquisitions.list'),
	},
	companies: {
		count: op('companies.count'),
		getExport: op('companies.getExport'),
		listColumns: op('companies.listColumns'),
		lookup: op('companies.lookup'),
		search: op('companies.search'),
		startExport: op('companies.startExport'),
	},
	contacts: {
		batchLookupEmails: op('contacts.batchLookupEmails'),
		batchLookupPhones: op('contacts.batchLookupPhones'),
		count: op('contacts.count'),
		enrichByEmail: op('contacts.enrichByEmail'),
		enrichByName: op('contacts.enrichByName'),
		enrichByProfile: op('contacts.enrichByProfile'),
		enrichCsv: op('contacts.enrichCsv'),
		getCount: op('contacts.getCount'),
		getExport: op('contacts.getExport'),
		getHealth: op('contacts.getHealth'),
		listColleagues: op('contacts.listColleagues'),
		listColumns: op('contacts.listColumns'),
		listDecisionMakers: op('contacts.listDecisionMakers'),
		listFilterValues: op('contacts.listFilterValues'),
		lookupPersonalEmail: op('contacts.lookupPersonalEmail'),
		lookupPhone: op('contacts.lookupPhone'),
		search: op('contacts.search'),
		startExport: op('contacts.startExport'),
	},
	emailValidation: {
		download: op('emailValidation.download'),
		get: op('emailValidation.get'),
		quote: op('emailValidation.quote'),
		quoteCsv: op('emailValidation.quoteCsv'),
		resume: op('emailValidation.resume'),
		start: op('emailValidation.start'),
		startCsv: op('emailValidation.startCsv'),
	},
	engagement: {
		getSettings: op('engagement.getSettings'),
		getUsage: op('engagement.getUsage'),
		listPosts: op('engagement.listPosts'),
		replaceSettings: op('engagement.replaceSettings'),
		scrapePost: op('engagement.scrapePost'),
	},
	followers: {
		getOrder: op('followers.getOrder'),
		listOrders: op('followers.listOrders'),
		placeOrder: op('followers.placeOrder'),
		quote: op('followers.quote'),
	},
	funding: {
		list: op('funding.list'),
	},
	jobs: {
		enrich: op('jobs.enrich'),
		search: op('jobs.search'),
	},
	monitoredProfiles: {
		delete: op('monitoredProfiles.delete'),
		getJob: op('monitoredProfiles.getJob'),
		getSummary: op('monitoredProfiles.getSummary'),
		list: op('monitoredProfiles.list'),
		listLeads: op('monitoredProfiles.listLeads'),
		update: op('monitoredProfiles.update'),
	},
	places: {
		count: op('places.count'),
		getExport: op('places.getExport'),
		listCategories: op('places.listCategories'),
		listCities: op('places.listCities'),
		search: op('places.search'),
		startExport: op('places.startExport'),
	},
	profiles: {
		lookupLive: op('profiles.lookupLive'),
	},
	signals: {
		createKeyword: op('signals.createKeyword'),
		createProfile: op('signals.createProfile'),
		delete: op('signals.delete'),
		get: op('signals.get'),
		getWebhook: op('signals.getWebhook'),
		list: op('signals.list'),
		listLeads: op('signals.listLeads'),
		setWebhook: op('signals.setWebhook'),
		update: op('signals.update'),
		updateKeyword: op('signals.updateKeyword'),
	},
	usage: {
		getFairUse: op('usage.getFairUse'),
	},
} as const;

export const getleadsioEndpointSchemas = {
	'acquisitions.list': getleadsioSchemaEntry('acquisitions.list'),
	'companies.count': getleadsioSchemaEntry('companies.count'),
	'companies.getExport': getleadsioSchemaEntry('companies.getExport'),
	'companies.listColumns': getleadsioSchemaEntry('companies.listColumns'),
	'companies.lookup': getleadsioSchemaEntry('companies.lookup'),
	'companies.search': getleadsioSchemaEntry('companies.search'),
	'companies.startExport': getleadsioSchemaEntry('companies.startExport'),
	'contacts.batchLookupEmails': getleadsioSchemaEntry(
		'contacts.batchLookupEmails',
	),
	'contacts.batchLookupPhones': getleadsioSchemaEntry(
		'contacts.batchLookupPhones',
	),
	'contacts.count': getleadsioSchemaEntry('contacts.count'),
	'contacts.enrichByEmail': getleadsioSchemaEntry('contacts.enrichByEmail'),
	'contacts.enrichByName': getleadsioSchemaEntry('contacts.enrichByName'),
	'contacts.enrichByProfile': getleadsioSchemaEntry('contacts.enrichByProfile'),
	'contacts.enrichCsv': getleadsioSchemaEntry('contacts.enrichCsv'),
	'contacts.getCount': getleadsioSchemaEntry('contacts.getCount'),
	'contacts.getExport': getleadsioSchemaEntry('contacts.getExport'),
	'contacts.getHealth': getleadsioSchemaEntry('contacts.getHealth'),
	'contacts.listColleagues': getleadsioSchemaEntry('contacts.listColleagues'),
	'contacts.listColumns': getleadsioSchemaEntry('contacts.listColumns'),
	'contacts.listDecisionMakers': getleadsioSchemaEntry(
		'contacts.listDecisionMakers',
	),
	'contacts.listFilterValues': getleadsioSchemaEntry(
		'contacts.listFilterValues',
	),
	'contacts.lookupPersonalEmail': getleadsioSchemaEntry(
		'contacts.lookupPersonalEmail',
	),
	'contacts.lookupPhone': getleadsioSchemaEntry('contacts.lookupPhone'),
	'contacts.search': getleadsioSchemaEntry('contacts.search'),
	'contacts.startExport': getleadsioSchemaEntry('contacts.startExport'),
	'emailValidation.download': getleadsioSchemaEntry('emailValidation.download'),
	'emailValidation.get': getleadsioSchemaEntry('emailValidation.get'),
	'emailValidation.quote': getleadsioSchemaEntry('emailValidation.quote'),
	'emailValidation.quoteCsv': getleadsioSchemaEntry('emailValidation.quoteCsv'),
	'emailValidation.resume': getleadsioSchemaEntry('emailValidation.resume'),
	'emailValidation.start': getleadsioSchemaEntry('emailValidation.start'),
	'emailValidation.startCsv': getleadsioSchemaEntry('emailValidation.startCsv'),
	'engagement.getSettings': getleadsioSchemaEntry('engagement.getSettings'),
	'engagement.getUsage': getleadsioSchemaEntry('engagement.getUsage'),
	'engagement.listPosts': getleadsioSchemaEntry('engagement.listPosts'),
	'engagement.replaceSettings': getleadsioSchemaEntry(
		'engagement.replaceSettings',
	),
	'engagement.scrapePost': getleadsioSchemaEntry('engagement.scrapePost'),
	'followers.getOrder': getleadsioSchemaEntry('followers.getOrder'),
	'followers.listOrders': getleadsioSchemaEntry('followers.listOrders'),
	'followers.placeOrder': getleadsioSchemaEntry('followers.placeOrder'),
	'followers.quote': getleadsioSchemaEntry('followers.quote'),
	'funding.list': getleadsioSchemaEntry('funding.list'),
	'jobs.enrich': getleadsioSchemaEntry('jobs.enrich'),
	'jobs.search': getleadsioSchemaEntry('jobs.search'),
	'monitoredProfiles.delete': getleadsioSchemaEntry('monitoredProfiles.delete'),
	'monitoredProfiles.getJob': getleadsioSchemaEntry('monitoredProfiles.getJob'),
	'monitoredProfiles.getSummary': getleadsioSchemaEntry(
		'monitoredProfiles.getSummary',
	),
	'monitoredProfiles.list': getleadsioSchemaEntry('monitoredProfiles.list'),
	'monitoredProfiles.listLeads': getleadsioSchemaEntry(
		'monitoredProfiles.listLeads',
	),
	'monitoredProfiles.update': getleadsioSchemaEntry('monitoredProfiles.update'),
	'places.count': getleadsioSchemaEntry('places.count'),
	'places.getExport': getleadsioSchemaEntry('places.getExport'),
	'places.listCategories': getleadsioSchemaEntry('places.listCategories'),
	'places.listCities': getleadsioSchemaEntry('places.listCities'),
	'places.search': getleadsioSchemaEntry('places.search'),
	'places.startExport': getleadsioSchemaEntry('places.startExport'),
	'profiles.lookupLive': getleadsioSchemaEntry('profiles.lookupLive'),
	'signals.createKeyword': getleadsioSchemaEntry('signals.createKeyword'),
	'signals.createProfile': getleadsioSchemaEntry('signals.createProfile'),
	'signals.delete': getleadsioSchemaEntry('signals.delete'),
	'signals.get': getleadsioSchemaEntry('signals.get'),
	'signals.getWebhook': getleadsioSchemaEntry('signals.getWebhook'),
	'signals.list': getleadsioSchemaEntry('signals.list'),
	'signals.listLeads': getleadsioSchemaEntry('signals.listLeads'),
	'signals.setWebhook': getleadsioSchemaEntry('signals.setWebhook'),
	'signals.update': getleadsioSchemaEntry('signals.update'),
	'signals.updateKeyword': getleadsioSchemaEntry('signals.updateKeyword'),
	'usage.getFairUse': getleadsioSchemaEntry('usage.getFairUse'),
} satisfies RequiredPluginEndpointSchemas<typeof getleadsioEndpointsNested>;

export const getleadsioEndpointMeta = {
	'acquisitions.list': {
		riskLevel: 'destructive',
		description:
			'Returns recent acquisition signals. 1 credit per signal returned.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Distinct-company count for company-level filters. Free (0 credits). Person-level filters return 400.',
	},
	'companies.getExport': {
		riskLevel: 'read',
		description:
			'Poll for queued, running, completed or failed. When completed, set includeCsv to retrieve the CSV with the same account.',
	},
	'companies.listColumns': {
		riskLevel: 'read',
		description: 'Company-group catalog fields for search_companies. Free.',
	},
	'companies.lookup': {
		riskLevel: 'read',
		description:
			'Firmographic profile for one company. Pass exactly one of `domain` or `company_name`. A miss returns `found: false` and `company: null`. 1 credit if found, 0 if not.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'One row per company domain. Company-level filters only (industries, headquarters, size, domain, funding, …). Person-level filters (`job_titles`, `seniority`, …) return 400 — use `/api/v1/contacts/search` for people. Charges 1 credit per company returned. `contact_count` is the number of matching contact rows at that company. Accepts up to 5,000 rows per call.',
	},
	'companies.startExport': {
		riskLevel: 'destructive',
		description:
			'Start async CSV export of distinct companies (one row per domain). Company-level filters only. Returns `export_id` (202). Poll `GET /api/v1/companies/search/export/{export_id}`. 1 credit per company exported. Accepts up to 50,000 rows per call.',
	},
	'contacts.batchLookupEmails': {
		riskLevel: 'destructive',
		description:
			'Look up LinkedIn profiles in our database by personal (non-work) emails. 1 credit per successful match.',
	},
	'contacts.batchLookupPhones': {
		riskLevel: 'destructive',
		description:
			'Look up LinkedIn profiles in our database by cellphone. 1 credit per successful match.',
	},
	'contacts.count': {
		riskLevel: 'read',
		description:
			'Free (0 credits). Read total_matching only on HTTP 200. HTTP 202 means the count is still running even when ok is true. Wait retry_after_seconds, then GET /api/v1/contacts/search/count/{count_id} with the same account.',
	},
	'contacts.enrichByEmail': {
		riskLevel: 'destructive',
		description:
			'Look up LinkedIn profile and contact details from email addresses. 1 credit per successful enrichment.',
	},
	'contacts.enrichByName': {
		riskLevel: 'destructive',
		description:
			'Look up contact details from first name, last name, and either company name or email domain. 1 credit per successful enrichment.',
	},
	'contacts.enrichByProfile': {
		riskLevel: 'destructive',
		description:
			'Look up contact details (email, company, etc.) from LinkedIn profile URLs. 1 credit per successful enrichment.',
	},
	'contacts.enrichCsv': {
		riskLevel: 'destructive',
		description:
			'Upload a multipart CSV and return the enriched CSV. This synchronous operation takes up to 100 rows and can use up to 100 credits. The CSV must include a column header.',
	},
	'contacts.getCount': {
		riskLevel: 'read',
		description:
			'Poll the existing count. Completed results are retained for 10 minutes.',
	},
	'contacts.getExport': {
		riskLevel: 'read',
		description: 'Poll until `job_status` is `completed` or `failed`.',
	},
	'contacts.getHealth': {
		riskLevel: 'read',
		description:
			'Returns health status of the contact database and enrichment upstream.',
	},
	'contacts.listColleagues': {
		riskLevel: 'destructive',
		description:
			'Returns contacts at the same company, identified by email domain or LinkedIn company URL. 1 credit per contact returned.',
	},
	'contacts.listColumns': {
		riskLevel: 'read',
		description:
			'Catalog of fields for `columns` / `where_sql` on the active dataset (0 credits). The new database has about 85 exportable columns; Classic-only names such as NAICS, traffic, per-tech columns, and role counts are gone. A 400 from search includes `column_replacements` for those names.',
	},
	'contacts.listDecisionMakers': {
		riskLevel: 'destructive',
		description:
			'Returns VP/Director/C-level contacts at a company, identified by domain, company name, or LinkedIn URL. Requires exactly one identifier. 1 credit per contact returned.',
	},
	'contacts.listFilterValues': {
		riskLevel: 'read',
		description:
			'Returns the list of valid enum values for a given filter field (e.g. `seniority`, `industries`, `company_size`). Free (0 credits).',
	},
	'contacts.lookupPersonalEmail': {
		riskLevel: 'read',
		description:
			'Reverse lookup a LinkedIn profile in our database by personal (non-work) email. 1 credit if found.',
	},
	'contacts.lookupPhone': {
		riskLevel: 'read',
		description:
			'Reverse lookup a LinkedIn profile in our database by cellphone. 1 credit if found.',
	},
	'contacts.search': {
		riskLevel: 'destructive',
		description:
			'Paginated contact search with filters. Returns up to `limit` contacts (default 1000, max 5000). Charges 1 credit per contact returned. Zero available credits returns HTTP 402. A balance covering only part of the page returns HTTP 200 with credits_exhausted set to true. Accepts up to 5,000 rows per call.',
	},
	'contacts.startExport': {
		riskLevel: 'destructive',
		description:
			'Queues an async CSV export of matching contacts. Returns immediately with an `export_id` to poll. Credits charged on completion. Accepts up to 50,000 rows per call.',
	},
	'emailValidation.download': {
		riskLevel: 'read',
		description:
			'Download a completed verification CSV via the provider redirect without returning the signed download link.',
	},
	'emailValidation.get': {
		riskLevel: 'read',
		description:
			'Poll a wallet-funded validation job. Completed jobs report verified and billed counts. Use emailValidation.download for the CSV.',
	},
	'emailValidation.quote': {
		riskLevel: 'read',
		description:
			'Quote the wallet cost for 1–20 email addresses sent as JSON (no CSV upload). Returns cost_usd, will_verify, skipped_for_wallet, and wallet balance (exact + rounded). $0.0005 per unique address from the dollar wallet.',
	},
	'emailValidation.quoteCsv': {
		riskLevel: 'read',
		description:
			'Parse a CSV of email addresses and return the wallet quote without charging. Detects an `email` / `work_email` / `emails` column, otherwise the first column. Caps at 50,000 raw rows. Price is $0.0005 per unique address from the dollar wallet. `will_verify` never exceeds what the current balance can pay for.',
	},
	'emailValidation.resume': {
		riskLevel: 'destructive',
		description:
			'Starts a new job for only the emails the given job skipped because the wallet was short (`can_resume: true` on that job). Top up first. Emails the original job already verified are not resubmitted or charged. If the wallet still cannot cover all of them, the new job verifies what it can and reports its own `skipped_for_wallet` / `can_resume`. A job can be resumed once; calling again returns 409 with `child_job_id` (unless that child job failed, in which case it can be retried).',
	},
	'emailValidation.start': {
		riskLevel: 'destructive',
		description:
			'Submit 1–20 unique email addresses as JSON. Holds wallet cash, creates an InboxTrue order. Returns 202 with job_id. Poll GET /api/v1/email/validate/bulk/{job_id} until completed. $0.0005 per unique address from the dollar wallet. Review the corresponding wallet quote before submitting.',
	},
	'emailValidation.startCsv': {
		riskLevel: 'destructive',
		description:
			'Limits: up to 50,000 emails per file (use POST /api/v1/email/validate for up to 20 inline). A file with more than 50,000 rows is cut to the first 50,000 and the response has `truncated: true`. Caps the unique email list to what the wallet can pay and holds that amount. Returns 202 within seconds with `job_status: queued`; the provider order is created in the background. Poll GET /api/v1/email/validate/bulk/{job_id} until `job_status` is `completed` or `failed`. Billing: the hold is settled to the rows actually checked. Rows with a temporary error (`validity: temp_error`) are refunded and not charged. If the job fails, the full hold is released. Short wallet: when the wallet covers only part of the list, the covered emails are verified and the rest are skipped (`skipped_for_wallet`, `amount_needed_usd`, `can_resume: true`). Top up, then call POST /api/v1/email/validate/bulk/{job_id}/resume to verify only the skipped emails. Already-verified emails are never charged again. Zero affordable addresses returns 402 insufficient_wallet with a top-up link. Review the corresponding wallet quote before submitting.',
	},
	'engagement.getSettings': {
		riskLevel: 'read',
		description:
			'Read contact column settings for engagement leads for the authenticated GetLeads account.',
	},
	'engagement.getUsage': {
		riskLevel: 'read',
		description:
			'By default each user can have 100 profile engagement and 50 keyword engagement signals, and scrape 100 distinct posts per UTC day and 1,000 per billing month. At the daily cap automatic scrapes wait. At the monthly cap additional posts are skipped.',
	},
	'engagement.listPosts': {
		riskLevel: 'read',
		description:
			'Review discovered posts and scheduled passes for the authenticated GetLeads account.',
	},
	'engagement.replaceSettings': {
		riskLevel: 'destructive',
		description:
			'Replace contact columns for future leads or restore defaults for the authenticated GetLeads account.',
	},
	'engagement.scrapePost': {
		riskLevel: 'destructive',
		description:
			'A URL is scraped once. Selected posts are scheduled at age 3 and 10 days. A post first selected at 10 days or older gets one pass. Each pass reads up to 100 likes and 100 comments by default. The second pass uses the same monthly post slot.',
	},
	'followers.getOrder': {
		riskLevel: 'read',
		description:
			'Get follower order status for the authenticated account. Set `includeCsv` to download the file once the order provides one.',
	},
	'followers.listOrders': {
		riskLevel: 'read',
		description: 'List follower orders for the authenticated GetLeads account.',
	},
	'followers.placeOrder': {
		riskLevel: 'destructive',
		description:
			'Place an order to export LinkedIn followers. Debits from wallet balance.',
	},
	'followers.quote': {
		riskLevel: 'read',
		description:
			'Get a price quote for exporting LinkedIn followers of a company.',
	},
	'funding.list': {
		riskLevel: 'destructive',
		description:
			'Returns recent funding round signals. 1 credit per signal returned.',
	},
	'jobs.enrich': {
		riskLevel: 'destructive',
		description:
			"Bulk-enrich a LIST of companies (website domains and/or LinkedIn slugs) with their job-posting history: total / open / closed role counts, the job_functions they hire for, the latest posting date, and a page of recent postings. Historical by default (status='any'); page large employers with roles_per_company + roles_offset. Max 50 companies per call. Billed per posting returned (per matched company when include_postings=false), against the same Jobs fair-use budget as search. Returns the FULL posting body in `description`.",
	},
	'jobs.search': {
		riskLevel: 'destructive',
		description:
			"Search real job postings. Filter by full-text title/description, job_functions, country/region/city, salary, employment/workplace type, and status (open/closed) with posted_since/closed_since. Set `group_by: company` to get distinct hiring companies with role counts (each row carries the company's website domain + LinkedIn slug). Included in every plan but governed by a separate Jobs fair-use budget (1 record per unit). Max 100 per call; use `offset` to page. Unlike the MCP tool, this endpoint returns the FULL posting body in `description` (the MCP tool truncates to ~4000 chars). Accepts up to 100 rows per call.",
	},
	'monitoredProfiles.delete': {
		riskLevel: 'destructive',
		description:
			'Remove a monitored profile for the authenticated GetLeads account.',
	},
	'monitoredProfiles.getJob': {
		riskLevel: 'read',
		description: 'Get job status for the authenticated GetLeads account.',
	},
	'monitoredProfiles.getSummary': {
		riskLevel: 'read',
		description:
			'Profile monitoring account summary for the authenticated GetLeads account.',
	},
	'monitoredProfiles.list': {
		riskLevel: 'read',
		description:
			'List monitored profiles for the authenticated GetLeads account.',
	},
	'monitoredProfiles.listLeads': {
		riskLevel: 'read',
		description:
			'List profile monitoring leads for the authenticated GetLeads account.',
	},
	'monitoredProfiles.update': {
		riskLevel: 'destructive',
		description:
			'Pause or resume a monitored profile for the authenticated GetLeads account.',
	},
	'places.count': {
		riskLevel: 'read',
		description: 'Same filters as search. 0 credits.',
	},
	'places.getExport': {
		riskLevel: 'read',
		description:
			'Poll a places export until completed or failed. When completed, set includeCsv to retrieve the CSV.',
	},
	'places.listCategories': {
		riskLevel: 'read',
		description:
			'Names only, sorted by number of businesses. Page 1 (default) is the first 1,000. `page=2` and later return the next 1,000. `q` searches all categories (no intro). 0 credits.',
	},
	'places.listCities': {
		riskLevel: 'read',
		description:
			'Required `state` (FL or Florida). Names only, sorted by number of businesses. Page 1 (default) is the first 1,000. `page=2` and later return the next 1,000. `q` searches every city in the state. Use the exact name in search `cities`. `cities: ["Miami"]` does not include Miami Beach. 0 credits.',
	},
	'places.search': {
		riskLevel: 'destructive',
		description:
			'US Google Maps businesses (20.5M). No default filters (no implicit has_email). Empty body is 400. 1 credit per row returned. Restaurants in Florida: `category_contains: ["restaurant"]` and `states: ["FL"]`. Do not send only `categories: ["Restaurant"]` — that misses Chinese/Indian/etc. Roofer in the name, 4★+, 10+ reviews: `business_name: "roofer"`, `rating_min: 4`, `review_count_min: 10`. Optional `sort: "rating_desc"`. States: USPS 2-letter or full name (`TX`, `Texas`). Cities: exact stored name (resolve via GET /api/v1/places/cities). ZIPs: 5-digit or ZIP+4. Website is the URL only — no page-text search. Accepts up to 5,000 rows per call.',
	},
	'places.startExport': {
		riskLevel: 'destructive',
		description:
			'Async CSV. 1 credit per exported row. Caps at 25,000 rows per export. Poll GET …/export/{export_id}. Accepts up to 25,000 rows per call.',
	},
	'profiles.lookupLive': {
		riskLevel: 'destructive',
		description:
			'Looks up LinkedIn profiles live, at the time of the request, rather than from the GetLeads database. Switched on per account on request: for an account without it this answers 404 "Not found." and the MCP tool `getleads_enrich_profile` is not listed. Ask GetLeads to switch it on. Returns the person\'s current role, company and profile details; emails and phone numbers are usually absent (use `/api/v1/enrich/from-linkedin` for those). Paid from the prepaid wallet, not plan credits: $0.002 per profile found ($2 per 1,000). The most the batch can cost is held first; profiles not found, suppressed, timed out or failed are released, so only found profiles are charged. A profile sent twice in one request (in any spelling) is looked up and charged once. Wallet history shows these as "Profile lookup". Lookups not finished within about 40 seconds come back as `timed_out`, free of charge.',
	},
	'signals.createKeyword': {
		riskLevel: 'destructive',
		description:
			'Finds posts mentioning the keyword twice a week. By default, review and select posts manually. A relevance rule automatically queues eligible matches and takes precedence over auto_scrape. Posts are scraped once they are 3 days old. Matches already older give their first leads within about an hour, newer ones 3 days after they are published.',
	},
	'signals.createProfile': {
		riskLevel: 'destructive',
		description:
			'Watches one personal LinkedIn profile. Its new posts are found twice a week and the people who like or comment become leads. Optional backfill includes up to ten recent posts. Posts are scraped once they are 3 days old. With backfill, the first leads arrive within about an hour; without it, none until the person next posts, then 3 days.',
	},
	'signals.delete': {
		riskLevel: 'destructive',
		description:
			'Posts not yet scraped come off the queue. Leads it found are kept and still listed by its ID.',
	},
	'signals.get': {
		riskLevel: 'read',
		description: 'Get one signal for the authenticated GetLeads account.',
	},
	'signals.getWebhook': {
		riskLevel: 'read',
		description:
			"The webhook that receives, once an hour, the new leads of every signal without its own webhook_url, and of posts scraped by link. Each call is one signal's new leads, as SignalWebhookCall. The response masks configured destinations and preserves null when cleared.",
	},
	'signals.list': {
		riskLevel: 'read',
		description:
			'One signal per tracked LinkedIn profile or keyword, oldest first. Filter by type, by label (matched ignoring case) or by active. Unlimited includes engagement leads with no per-lead charge under fair use. Trial and 10k plans use plan credits. See plan_terms.credits_per_lead for the rate.',
	},
	'signals.listLeads': {
		riskLevel: 'read',
		description:
			"Each lead belongs to one signal. Filter by signal_id, by type, or by label (the labels a lead was delivered with, or the signals carrying it now). With no filter, every lead is listed, including legacy monitoring leads and posts scraped by link. A filtered page can be short or empty with a next_cursor; keep paging until next_cursor is null. Each person's details are under contact, and each post's text and author are listed once under posts, keyed by postUrl. A new signal's list can be empty at first, since posts are scraped once they are 3 days old; posts already older give leads within about an hour.",
	},
	'signals.setWebhook': {
		riskLevel: 'destructive',
		description:
			'A public https URL, or null to clear it. Leads already waiting are sent to the new one.',
	},
	'signals.update': {
		riskLevel: 'destructive',
		description:
			'labels replaces the whole list; send [] to clear it. A signal that is off is not checked. Switched back on, it keeps its schedule, checked at once only if a check fell due while it was off. Switching on a signal paused because its webhook kept failing clears that and sends the leads waiting for it.',
	},
	'signals.updateKeyword': {
		riskLevel: 'destructive',
		description:
			'Labels and on/off are changed with PATCH /api/v1/signals/{id}. A relevance_check is tried at once on the posts this signal already found and did not queue (up to 100, newest first), while the signal is on and the account can pay; those that now pass are queued, and rejudged gives the counts. Posts already judged with the same sentence are skipped; if rejudged.posts_remaining is above 0, send it again to finish them. Other changes apply from the next search.',
	},
	'usage.getFairUse': {
		riskLevel: 'read',
		description:
			'Returns fair-use caps (for unlimited plans) or remaining credits (for free plans). Free (0 credits).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof getleadsioEndpointsNested
>;
