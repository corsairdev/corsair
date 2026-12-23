// Generated with endpoints/operation-types.ts from Leadocean's OpenAPI spec:
// one entry per operation in leadocean-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { leadoceanSchemaEntry } from './openapi-schema';
import { createLeadoceanOperation as op } from './operations';

export const leadoceanEndpointsNested = {
	account: {
		get: op('account.get'),
		getUsage: op('account.getUsage'),
	},
	companies: {
		count: op('companies.count'),
		enrich: op('companies.enrich'),
		listPeople: op('companies.listPeople'),
		search: op('companies.search'),
	},
	coverage: {
		get: op('coverage.get'),
	},
	emails: {
		getWork: op('emails.getWork'),
		listPersonal: op('emails.listPersonal'),
	},
	enums: {
		get: op('enums.get'),
		list: op('enums.list'),
	},
	exports: {
		cancel: op('exports.cancel'),
		download: op('exports.download'),
		get: op('exports.get'),
		list: op('exports.list'),
		listColumns: op('exports.listColumns'),
		start: op('exports.start'),
	},
	filters: {
		list: op('filters.list'),
		listCompanies: op('filters.listCompanies'),
		listPeople: op('filters.listPeople'),
		suggest: op('filters.suggest'),
	},
	people: {
		count: op('people.count'),
		enrich: op('people.enrich'),
		reverseLookup: op('people.reverseLookup'),
		search: op('people.search'),
	},
	phones: {
		findByIdentifier: op('phones.findByIdentifier'),
		list: op('phones.list'),
	},
	viewedPeople: {
		add: op('viewedPeople.add'),
		getCount: op('viewedPeople.getCount'),
		remove: op('viewedPeople.remove'),
	},
} as const;

export const leadoceanEndpointSchemas = {
	'account.get': leadoceanSchemaEntry('account.get'),
	'account.getUsage': leadoceanSchemaEntry('account.getUsage'),
	'companies.count': leadoceanSchemaEntry('companies.count'),
	'companies.enrich': leadoceanSchemaEntry('companies.enrich'),
	'companies.listPeople': leadoceanSchemaEntry('companies.listPeople'),
	'companies.search': leadoceanSchemaEntry('companies.search'),
	'coverage.get': leadoceanSchemaEntry('coverage.get'),
	'emails.getWork': leadoceanSchemaEntry('emails.getWork'),
	'emails.listPersonal': leadoceanSchemaEntry('emails.listPersonal'),
	'enums.get': leadoceanSchemaEntry('enums.get'),
	'enums.list': leadoceanSchemaEntry('enums.list'),
	'exports.cancel': leadoceanSchemaEntry('exports.cancel'),
	'exports.download': leadoceanSchemaEntry('exports.download'),
	'exports.get': leadoceanSchemaEntry('exports.get'),
	'exports.list': leadoceanSchemaEntry('exports.list'),
	'exports.listColumns': leadoceanSchemaEntry('exports.listColumns'),
	'exports.start': leadoceanSchemaEntry('exports.start'),
	'filters.list': leadoceanSchemaEntry('filters.list'),
	'filters.listCompanies': leadoceanSchemaEntry('filters.listCompanies'),
	'filters.listPeople': leadoceanSchemaEntry('filters.listPeople'),
	'filters.suggest': leadoceanSchemaEntry('filters.suggest'),
	'people.count': leadoceanSchemaEntry('people.count'),
	'people.enrich': leadoceanSchemaEntry('people.enrich'),
	'people.reverseLookup': leadoceanSchemaEntry('people.reverseLookup'),
	'people.search': leadoceanSchemaEntry('people.search'),
	'phones.findByIdentifier': leadoceanSchemaEntry('phones.findByIdentifier'),
	'phones.list': leadoceanSchemaEntry('phones.list'),
	'viewedPeople.add': leadoceanSchemaEntry('viewedPeople.add'),
	'viewedPeople.getCount': leadoceanSchemaEntry('viewedPeople.getCount'),
	'viewedPeople.remove': leadoceanSchemaEntry('viewedPeople.remove'),
} satisfies RequiredPluginEndpointSchemas<typeof leadoceanEndpointsNested>;

export const leadoceanEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Free. With a key or a session. Composed from the same functions as the dashboard, so the API and the app cannot disagree. Billing here is the subscription STATE only — invoices and payment details stay behind sign-in.',
	},
	'account.getUsage': {
		riskLevel: 'read',
		description:
			'Get records used this billing period and daily totals, without consuming records.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Count companies matching your filters with breakdowns for industry, size, headquarters country and state, and NAICS. This operation is free.',
	},
	'companies.enrich': {
		riskLevel: 'read',
		description:
			'Get one company by website domain or LinkedIn URL. Returns fields such as company size, industry and detected technologies. Consumes one record.',
	},
	'companies.listPeople': {
		riskLevel: 'destructive',
		description:
			'Thin records, one record billed per person returned. Contact points are not included — enrich a person for those. Page with the cursor from meta.nextCursor. BEHAVIOUR CHANGE, 2026-09-19: this roster is now subject to the same depth cap and the same signed cursors as search, where before it paged without any limit and passed its cursor through unsigned. A roster deeper than the cap stops issuing cursors, with meta.depthCapped true on the last page, and a cursor issued before that date is refused with 400 "Invalid cursor" — restart the walk. Rosters are bounded by company size, so almost none reach the cap. One search pages through at most 10,000 rows by default; past that no further cursor is issued and meta.depthCapped is true. The figure is per account — support can raise it for a genuine large export, so ask rather than working around it. It counts rows paged through and is not the monthly records allowance, which is separate. The answer to a capped walk is to narrow the filters and run several smaller searches; paging harder returns no more cursors. A walk of the WHOLE result set is order=stable: id order, on the snapshot the first page read (a 410 means that snapshot was retired mid-walk — start again without a cursor); an account enabled for unlimited walks pages it to its end, up to 200 rows a page, while every other account keeps the depth above and 100 rows. Each result consumes one record. The request can return at most 100 people.',
	},
	'companies.search': {
		riskLevel: 'destructive',
		description:
			'Browse companies matching your filters. Follow meta.nextCursor with the same filters and order. Each result consumes one record, up to 100 per page or 200 with an eligible stable search.',
	},
	'coverage.get': {
		riskLevel: 'read',
		description:
			'People, and how many of them carry a work email (a `work` or `work_other` address), a personal email and a phone number, for the whole index and for every country grouped into the four sales regions (NORAM, EMEA, APAC, LATAM; Antarctica, the uninhabited territories and people with no country under Other). Free, no key, no record. Computed at most once a day — read computedAt. Percentages are yours to take: fill.work / people. 202 with data null only before the first computation has landed.',
	},
	'emails.getWork': {
		riskLevel: 'read',
		description:
			'Returns ONE address, or `data: null`. STABLE — the shape, the prices and the rules behind the data are all promises now. Returns only addresses at the person\'s CURRENT employer\'s domain (email type `work`) whose deliverability was actually checked (`verified`), whose mailbox we confirmed on a catch-all domain (`catch_all_valid`), or whose domain accepts everything (`catch_all`). A former employer\'s address (`work_other`) is never returned here, and neither is an address nobody has tested — so `data: null` means "none that qualify", not "no work email" — this door has no `found` field, and no `meta`, so `at_current_employer` is not reported; Each address carries verified_batch_date, the run we checked it in; null there means the check was not ours, NOT that it is unverified. This endpoint returns `data` and NO `meta` object. The price is unchanged at one record per call but is not reported per call - read GET /v1/usage for it. There is NO exception, including for a throttled account: the throttle is reported in headers on every response (X-Quota-State, X-Quota-Reset, X-Quota-Contact, X-RateLimit-Limit), so no meta key is needed to carry it. /v2/people/reverse still returns meta. Costs one record, the same as an enrichment, because it is the same lookup — including when the answer is found:false. Asking whether a person HAS a deliverable address is free: a people-search row publishes has_email, email_status and email_type as flags, and sizing a search spends nothing however often you ask. This door, the other v2 doors and /v1/people/enrich all resolve to the same cached record, so a person looked up once is answered from cache by all of them.',
	},
	'emails.listPersonal': {
		riskLevel: 'read',
		description:
			'Returns a LIST, with no status field. STABLE — the shape is a promise. Every personal address (webmail and similar) we hold and do not know to be bad. A verified-only door would return almost nothing here while looking as though it had searched — our verifier has never tested a personal address, not one. The status is APPLIED rather than published: invalid, spam_trap, abuse, disposable, risky, role and shared are WITHHELD, because a door with no status field leaves a caller nothing to be careful with. Each address carries `email` and `verified_batch_date`, and nothing else. This endpoint returns `data` and NO `meta` object. The price is unchanged at one record per call but is not reported per call - read GET /v1/usage for it. There is NO exception, including for a throttled account: the throttle is reported in headers on every response (X-Quota-State, X-Quota-Reset, X-Quota-Contact, X-RateLimit-Limit), so no meta key is needed to carry it. /v2/people/reverse still returns meta. Costs one record, the same as an enrichment, because it is the same lookup — including when the answer is found:false. Asking whether a person HAS a deliverable address is free: a people-search row publishes has_email, email_status and email_type as flags, and sizing a search spends nothing however often you ask. This door, the other v2 doors and /v1/people/enrich all resolve to the same cached record, so a person looked up once is answered from cache by all of them.',
	},
	'enums.get': {
		riskLevel: 'read',
		description:
			'Get the values and display labels for a named search enum. Use q to filter the values.',
	},
	'enums.list': {
		riskLevel: 'read',
		description:
			'List every filter enumeration with its size and which filters accept it.',
	},
	'exports.cancel': {
		riskLevel: 'destructive',
		description:
			'A queued export never runs and releases its reservation. A running one stops at its next checkpoint; rows written stay billed and downloadable.',
	},
	'exports.download': {
		riskLevel: 'read',
		description:
			'Download a completed CSV export with the account API key. Files remain available for seven days.',
	},
	'exports.get': {
		riskLevel: 'read',
		description:
			'Get export status, rows written and records billed. Wait for a completed status before calling exports.download.',
	},
	'exports.list': {
		riskLevel: 'read',
		description:
			'List your exports, newest first, with the status and usage for each. Use exports.download with a completed export ID.',
	},
	'exports.listColumns': {
		riskLevel: 'read',
		description:
			'Every column an export can carry: id, group, whether the thin search row already has it (`search: true` — one record per row) or an enrichment is needed (`reveal`), and for numbered blocks (emails, phones, past roles, education, certifications, awards) the cap key and default cap. Plus the account-independent ceilings.',
	},
	'exports.start': {
		riskLevel: 'destructive',
		description:
			"Admitted or refused on the spot; a worker does the walk. RESERVES up to `limit` records on the account at once (times 2 when a column needs the full record) and bills each row written. Ceilings per account: 50,000 rows per export, 500,000 per day, 10,000,000 per period — on top of the records quota. On Solo the rows draw from the weekly enrichment allowance (50,000, shared with API enrichments): one file is at most what the week has left — a larger `limit` is trimmed (the 202 carries `week: { weekLimit, weekLeft, trimmedFrom, resetsAt }`) and an empty week is refused. On other paced plans the rows draw on the account's fair-use windows: an export with contact points (`reveal`) counts one enrichment lookup per row, found or not, on the enrichment windows; any other export counts its rows on the search windows. A `limit` above what the tightest of those windows has left is trimmed to it (the 202 carries `pace: { kind, window, windowLabel, limit, left, resetsAt, trimmedFrom }`), a used-up window is refused (429 limit_reached, with window and resetsAt), and a window filled while the file is written stops it at the next checkpoint (failed, limit_reached; the rows written are kept and billed). At least one filter that narrows who is exported is required: a body with none is refused (400 export_needs_filters, naming the arguments that did arrive) before anything is counted, and a key that is neither an export field nor a filter is refused (400 unknown_argument, with the nearest known name), never dropped. The 202 echoes `filters` as applied. `estimatedTotal` is null when the audience could not be counted in time; the export runs all the same. Refusals: 400 export_needs_filters / unknown_argument / export_limit_rows / export_filter_unsupported, 429 export_limit_daily / export_limit_monthly / export_limit_week (with remaining, resetsAt), 402 quota (with remaining, perRow), 403 when contact columns are asked without the enrich scope, 503 when storage is off. One export runs per account at a time; others queue. Poll GET /v1/exports/{id}; when done, GET /v1/exports/{id}/download. A single export can reserve up to 100,000 records when full-record columns are requested.",
	},
	'filters.list': {
		riskLevel: 'read',
		description:
			'List the common search filter contract and enum index for people and companies.',
	},
	'filters.listCompanies': {
		riskLevel: 'read',
		description:
			'List the built-in company filters, their input types and the matching enumeration names. This operation is free.',
	},
	'filters.listPeople': {
		riskLevel: 'read',
		description:
			'List the built-in people filters, their input types and the matching enumeration names. This operation is free.',
	},
	'filters.suggest': {
		riskLevel: 'read',
		description:
			'Values that exist in the index for a free-entry filter, suggested as a person types: technology, naics, sic, state, hq_city, company. A filter entry in /v1/filters names its list in `suggest`. Needs an API key or a session (401 without one); FREE — no records are spent and nothing is metered; limited to 300 requests a minute per account; answers are cached for an hour (the NAICS list for a day). The filters themselves accept any value, suggested or not.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Count matching people using the search filters. The plugin sends count=true and limit=1 for a free count with no records returned.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			'Get one profile by LinkedIn URL, work email, phone or person ID. Reveal work contact data with the documented reveal flags. Consumes one record.',
	},
	'people.reverseLookup': {
		riskLevel: 'read',
		description:
			'STABLE — the shape is a promise. The reverse of the three lookups above: send an email address or a phone number and get the person who holds it, plus that point\'s own type, status and check date. Returns the identity rather than the full profile — for everything we know about the person, call /v1/people/enrich, which is the same price and answers from the very same cached record this call populates. matched_in_record distinguishes "the record echoes this exact point back" from "the record was matched on it upstream but does not list it", so a null matched is never read as "nobody found". Costs one record, the same as an enrichment, because it is the same lookup — including when the answer is found:false. Asking whether a person HAS a deliverable address is free: a people-search row publishes has_email, email_status and email_type as flags, and sizing a search spends nothing however often you ask.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			'Browse people matching your filters. Follow meta.nextCursor with the same filters and order. Each result consumes one record, up to 100 per page or 200 with an eligible stable search.',
	},
	'phones.findByIdentifier': {
		riskLevel: 'read',
		description:
			'Find the phone numbers for one person identified by LinkedIn URL, email, phone or person ID. Consumes one record.',
	},
	'phones.list': {
		riskLevel: 'read',
		description:
			"STABLE — the shape is a promise. Every number we hold for the person, best first; the position in the array is the priority. Each number is just `phone` and `type` (mobile, direct, office). v2 does NOT publish `dnc`: it is unpopulated at source, and a field that looks like a compliance answer while carrying none is a trap either way — its absence here is not clearance any more than v1's null was. To find people who have a number before spending anything, search with hasPhone=true. This endpoint returns `data` and NO `meta` object. The price is unchanged at one record per call but is not reported per call - read GET /v1/usage for it. There is NO exception, including for a throttled account: the throttle is reported in headers on every response (X-Quota-State, X-Quota-Reset, X-Quota-Contact, X-RateLimit-Limit), so no meta key is needed to carry it. /v2/people/reverse still returns meta. Costs one record, the same as an enrichment, because it is the same lookup — including when the answer is found:false. Asking whether a person HAS a deliverable address is free: a people-search row publishes has_email, email_status and email_type as flags, and sizing a search spends nothing however often you ask. This door, the other v2 doors and /v1/people/enrich all resolve to the same cached record, so a person looked up once is answered from cache by all of them.",
	},
	'viewedPeople.add': {
		riskLevel: 'write',
		description:
			'FREE (no records). Adds person_ids to a viewed list kept on the ACCOUNT (not the key), so a later people search, count or export with excludeViewed=true leaves them out. Idempotent. Up to 10,000 ids per call; a list per end client via `set` (default "default"). 409 viewed_limit past the account limit, which is set by plan: Free 10,000, Solo 100,000, Agency 1,000,000, Platform 50,000,000 people across all lists.',
	},
	'viewedPeople.getCount': {
		riskLevel: 'read',
		description:
			'FREE. Counts only, never the ids. With ?set=, that list’s total; without, the account total, the number of lists, the limit and the 100 largest lists.',
	},
	'viewedPeople.remove': {
		riskLevel: 'destructive',
		description:
			'FREE. With ids, forgets those; without ids, clears the whole list.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof leadoceanEndpointsNested
>;
