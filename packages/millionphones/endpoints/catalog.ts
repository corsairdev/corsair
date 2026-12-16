// Generated with endpoints/operation-types.ts from Millionphones's OpenAPI spec:
// one entry per operation in millionphones-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { millionphonesSchemaEntry } from './openapi-schema';
import { createMillionphonesOperation as op } from './operations';

export const millionphonesEndpointsNested = {
	companies: {
		find: op('companies.find'),
	},
	credits: {
		getBalance: op('credits.getBalance'),
	},
	emails: {
		find: op('emails.find'),
		verify: op('emails.verify'),
	},
	people: {
		count: op('people.count'),
		enrich: op('people.enrich'),
		listFilters: op('people.listFilters'),
		saveSearch: op('people.saveSearch'),
		search: op('people.search'),
	},
	phones: {
		find: op('phones.find'),
		submitFeedback: op('phones.submitFeedback'),
		verify: op('phones.verify'),
	},
	tables: {
		addRows: op('tables.addRows'),
		create: op('tables.create'),
		delete: op('tables.delete'),
		deleteByName: op('tables.deleteByName'),
		get: op('tables.get'),
		list: op('tables.list'),
		startEnrichment: op('tables.startEnrichment'),
	},
} as const;

export const millionphonesEndpointSchemas = {
	'companies.find': millionphonesSchemaEntry('companies.find'),
	'credits.getBalance': millionphonesSchemaEntry('credits.getBalance'),
	'emails.find': millionphonesSchemaEntry('emails.find'),
	'emails.verify': millionphonesSchemaEntry('emails.verify'),
	'people.count': millionphonesSchemaEntry('people.count'),
	'people.enrich': millionphonesSchemaEntry('people.enrich'),
	'people.listFilters': millionphonesSchemaEntry('people.listFilters'),
	'people.saveSearch': millionphonesSchemaEntry('people.saveSearch'),
	'people.search': millionphonesSchemaEntry('people.search'),
	'phones.find': millionphonesSchemaEntry('phones.find'),
	'phones.submitFeedback': millionphonesSchemaEntry('phones.submitFeedback'),
	'phones.verify': millionphonesSchemaEntry('phones.verify'),
	'tables.addRows': millionphonesSchemaEntry('tables.addRows'),
	'tables.create': millionphonesSchemaEntry('tables.create'),
	'tables.delete': millionphonesSchemaEntry('tables.delete'),
	'tables.deleteByName': millionphonesSchemaEntry('tables.deleteByName'),
	'tables.get': millionphonesSchemaEntry('tables.get'),
	'tables.list': millionphonesSchemaEntry('tables.list'),
	'tables.startEnrichment': millionphonesSchemaEntry('tables.startEnrichment'),
} satisfies RequiredPluginEndpointSchemas<typeof millionphonesEndpointsNested>;

export const millionphonesEndpointMeta = {
	'companies.find': {
		riskLevel: 'destructive',
		description:
			'Look up companies by name and/or website domain. Each name or domain returns its matching companies (up to 10, largest first) rather than a guess — pick the right one by domain, size, industry or location, then pass its `domain` to `company_domains` on `/v1/search/people`. By name: matches the full company name, ignoring case, punctuation and legal suffixes; partial names are not matched. A name often belongs to several companies. By domain: matches a company by its website or its email domain, the same way `company_domains` does on people search. A domain that matches nothing is retried one level up and then at its main domain; such matches carry `matched_via`. Several company pages can share one domain. Cost: 0.1 credits per company returned. A company you have already received is free every time after. Anything with no match is free. Limits: up to 25 names and 100 domains per call — repeat the `name` / `domain` params. One call can return up to 10 matches per input, for up to 125 credits across 25 names and 100 domains.',
	},
	'credits.getBalance': {
		riskLevel: 'read',
		description:
			"Returns the caller's current credit balance, lifetime usage, and plan. Read-only — never charges credits.",
	},
	'emails.find': {
		riskLevel: 'read',
		description:
			'Find a work email address for a person by their social profile URL. Costs 1 credit per returned email. Requests that return no email cost nothing.',
	},
	'emails.verify': {
		riskLevel: 'read',
		description:
			'Verify the deliverability of an email address. Returns valid if the mailbox exists, invalid if the mailbox or its domain does not accept mail, catch_all if the domain accepts every address (so mailbox-level verification is impossible), or unknown if no determination could be made. Costs 0.1 credits per decisive result (valid / invalid / catch_all) — your balance is shown in whole credits, so it drops by 1 on every tenth; unknown results are free. Every call is billed, including a repeat check of the same address.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Count the matching profiles (position rows) for the given filters. Never returns the underlying rows, so the result is always free. Use `/v1/search/filters` to discover the valid filter values.',
	},
	'people.enrich': {
		riskLevel: 'read',
		description:
			"Identify a person and get their phone number and work email in one call. Identify them by `person_id` (from an earlier result here or from /v1/search/people), by `linkedin_url`, or by `first_name` + `last_name` + a company (`company_domain` or `company` name). It is one or the other: when `linkedin_url` is sent, it alone identifies the person and any name or company sent with it is ignored. One match: returns the person, their phone numbers and their work email. Several people match (common names at a large company) — free: returns up to 5 `candidates` (no phone or email) and `total_matches`, how many matched in all. Call again with the chosen candidate's `person_id`; if more than 5 matched, narrow the query, e.g. with `company_domain`. A last name given as an initial (`S.` or `S`) always returns candidates — every surname starting with it, abbreviated ones first — even when only one person fits, because an initial alone cannot confirm who the person is. Likewise a first name nobody at the company has exactly is retried as its common nickname or formal form (Matt ↔ Matthew, Jim ↔ James); those finds are returned as candidates too. No match — free. Cost of a single match: the phone is 10 credits and the email 1 credit, each only when found; `credits_charged` in the response is what the call cost. A matched person with neither phone nor email found costs 0.1 credits (repeats free). Set `phone=false` or `email=false` to skip either. Candidates and no-match answers are always free.",
	},
	'people.listFilters': {
		riskLevel: 'read',
		description:
			'Returns the valid values for every search filter dimension — pass these directly to `/v1/search/count` and `/v1/search/people`. Industry / seniority / department are plain strings; size uses the `label`; country accepts either the `name` or the `iso2` code. Free, idempotent — cache client-side. (The internal numeric IDs are no longer exposed; filter by these values.).',
	},
	'people.saveSearch': {
		riskLevel: 'destructive',
		description:
			'Resolve a people search and add the matching profiles as rows in a table — the durable sibling of `/v1/search/people`. Pass `table` (a NAME): an existing table of that name is appended to, otherwise one is created. Omit `table` to auto-create an "MCP_Search_<timestamp>" table. Charges 0.1 credits per profile saved (the same rate as results) for people your account has not received before — a person already returned by results, an earlier save, or person enrichment is free — and only for profiles that actually fit: a near-full table fills to the 100000-row cap and reports the rest as skipped_over_cap (never overcharging), and a full table is a no-op. No client pagination — the server materializes the matches directly into the list. Use `limit` to bound how many; one call saves up to 10000 profiles. Run `/v1/search/count` first (free) to size it. Filters are natural-language VALUES (industry "Fintech", country "US"); each dimension is an array (OR within, AND across). Paid plans only: a free-plan account gets 403 PAID_PLAN_REQUIRED (with billing_url) and nothing is saved or charged. One call can consume up to 1,000 credits.',
	},
	'people.search': {
		riskLevel: 'destructive',
		description:
			"Paginated profile search. Returns identity, employer, and category metadata for people matching the given filters — but never phone numbers. Use the returned `linkedin_slug` with `/v1/phone` to unlock individual phones. Free plan: rows are anonymous — title, company and category fields, but no name, `linkedin_slug` or `person_id` (`anonymous: true`), except people your account already unlocked. Anonymous rows cost nothing. Upgrade to see every row in full. Cost: 0.1 credits per person your account has not received before. A person already returned to your account — by this endpoint, by saving a search, or by person enrichment — is free, so paging back over the same results costs nothing. An empty result is free. Limits: 50 results per page by default (1..100). Hard cap of 10000 total results across all pages — once reached, `next_cursor` is null. Pagination is cursor-based (sequential). Omit `cursor` for the first page; pass the previous response's `next_cursor` to fetch the next page. `next_cursor` is null when there are no more results. A cursor is only valid for the filter set it was issued under. Result rows are per (person, current_position). A person with multiple resolved current employers appears once per role; deduplicate client-side by `person_id` if you only want distinct people. One page can consume up to 10 credits.",
	},
	'phones.find': {
		riskLevel: 'read',
		description:
			'Look up phone numbers for a social profile. Costs 10 credits per lookup that returns a number. By default returns both verified and community-tier phones; pass `verifiedOnly=true` for verified only. Already hold a number you suspect is wrong? Pass it as `existing_phone` and the lookup looks for a different one. `existing_phone_status` is `alternative` when a different number was found (charged as a normal lookup), `confirmed` when your number held up and nothing different appeared (free), `not_found` when nothing turned up either way (free). `phone_numbers` never repeats the number you supplied. No profile URL? Identify the person by `first_name` + `last_name` + `company_domain` instead of `social_url`. It is one or the other: when `social_url` is sent, it alone identifies the person and any name or domain sent with it is ignored. One match: the response adds `person` (who was matched) beside `phone_numbers`. Several people match: `phone_numbers` is empty and up to 5 `candidates` come back, free; call again with the chosen `person_id`. Nobody matches: `reason` says why, free. A matched person with no phone found costs 0.1 credits (repeats free), as on /v1/person; a found phone is 10 credits either way.',
	},
	'phones.submitFeedback': {
		riskLevel: 'destructive',
		description:
			'Tell us whether a phone number was right for a person, or how it was wrong. Identify the person by `social_url` or by `person_id` (either one; both may be sent). The feedback is recorded and used to improve data quality. Free. The response is empty and is the same whatever the number: it does not say whether the number is known, and feedback does not change what a later lookup returns or refund a past one.',
	},
	'phones.verify': {
		riskLevel: 'read',
		description:
			'Verify a phone number against a social profile. Compares the provided phone number with our verified records. Returns verified if the phone matches, invalid if it does not match, or unknown if we have no data. Costs 1 credit per verified/invalid result; unknown is free. Every call is billed, including a repeat check of the same profile.',
	},
	'tables.addRows': {
		riskLevel: 'destructive',
		description:
			"Add LinkedIn profiles as rows. Accepts URLs or slugs (normalized server-side). Rows are NOT deduplicated — the same profile may appear more than once. Up to 2500 per call, and never beyond the table's 100000-row cap (overflow is reported as skipped_over_cap). Does not enrich — call enrich for that. Free.",
	},
	'tables.create': {
		riskLevel: 'write',
		description: 'Create an empty table to collect and enrich profiles. Free.',
	},
	'tables.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a table and ALL its rows (cascades leads + any enrichment job). Cannot be undone. Free.',
	},
	'tables.deleteByName': {
		riskLevel: 'destructive',
		description:
			'Permanently delete a table by name (and ALL its rows). If more than one table shares the name, this returns 409 and deletes nothing — delete by id instead. Cannot be undone. Free.',
	},
	'tables.get': {
		riskLevel: 'read',
		description:
			'One table: its row/enriched counts, the most-recent enrichment job (poll this to track `enrich` progress), and a cursor-paginated page of rows with their phone state. Free.',
	},
	'tables.list': {
		riskLevel: 'read',
		description:
			"All of the caller's tables with row counts and any in-flight enrichment job. Free.",
	},
	'tables.startEnrichment': {
		riskLevel: 'destructive',
		description:
			'Start a background job that finds + unlocks a phone number for every un-enriched row. Returns immediately with the job; poll `GET /v1/tables/{id}` (the `active_job` field) for progress. Each successful unlock costs 10 credits; rows already enriched are skipped. If credits run out mid-run the job pauses and resumes automatically on top-up. A full 100,000-row table can consume up to 1,000,000 credits when every row is unlocked.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof millionphonesEndpointsNested
>;
