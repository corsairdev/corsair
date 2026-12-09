// Generated from Sumble's OpenAPI spec (https://api.sumble.com/openapi.json?version=v9,
// fetched 2026-12-09); sumble-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SumbleJsonValue =
	| null
	| boolean
	| number
	| string
	| SumbleJsonValue[]
	| { [key: string]: SumbleJsonValue | undefined };

export const SUMBLE_OPERATION_IDS = [
	'contactLists.addPeople',
	'contactLists.create',
	'contactLists.get',
	'contactLists.list',
	'conversations.get',
	'conversations.list',
	'documentation.search',
	'events.get',
	'events.search',
	'jobs.lookupTitles',
	'jobs.query',
	'locations.find',
	'organizationLists.addOrganizations',
	'organizationLists.create',
	'organizationLists.get',
	'organizationLists.list',
	'organizationLists.rename',
	'organizationLists.setDeleted',
	'organizationLists.setSignals',
	'organizations.getIntelligenceBrief',
	'organizations.getTechStack',
	'organizations.listSignals',
	'organizations.query',
	'people.enrich',
	'projects.lookup',
	'signals.getConfigHealth',
	'signals.listConfigs',
	'signals.search',
	'signals.searchPriority',
	'signals.setFeedback',
	'signals.setRelevance',
	'support.reportDataQuality',
	'support.submitRequest',
	'teams.query',
	'technologies.find',
	'technologies.lookup',
	'technologies.lookupCategories',
] as const;

export type SumbleOperationId = (typeof SUMBLE_OPERATION_IDS)[number];

export type SumbleEntitySelectionInput = {
	/** The entity type to enrich against. */
	type:
		| 'job_function'
		| 'technology'
		| 'project'
		| 'advanced_query'
		| 'technology_category';
	/** The entity term: a technology name, job function, project, category, or advanced query string. For type technology_category, use a canonical slug or a custom:<slug> from your category lookup. */
	term: string;
	/** Metric names valid for `type`, or "all". Required for every type. */
	metrics: Array<string>;
	/** `technology_category` only (required there, disallowed elsewhere). `aggregate` rolls the category up into one set of counts; `exploded` decomposes into per-component-technology counts. */
	granularity?: 'aggregate' | null;
	/** Scopes job_post_count, job_post_used_count, team_count, and people_count to activity since this date (YYYY-MM-DD). Does not affect people_count_growth_1y. No-rollup metrics are all-time only: with `since` set they are excluded from `metrics: "all"` and rejected if requested explicitly. */
	since?: string | null;
};

/** Filters on an event's people and sponsors. Filters combine with AND; values inside one filter combine with OR. An empty list is no filter. `organization_ids` and `account_list_ids` can't be combined with `speaker_organization_ids` or `sponsor_organization_ids`. */
export type SumbleEventPeopleFilterInput = {
	/** Words to find in an event's name, location, topics or sponsors, or in a person's name, title or company or the titles and abstracts of their sessions. Every word must appear in one or the other, so a word that describes the event keeps all its people. Quotes, `or` and `-` work as in web search. */
	keywords?: string | null;
	/** Sumble organization IDs. An event matches when one of them speaks at it or sponsors it, even with none of its people speaking. Keeps the people they currently employ and the sponsors that are them. Can't be combined with `speaker_organization_ids` or `sponsor_organization_ids`. */
	organization_ids?: Array<number> | null;
	/** Organization list IDs. Matches as `organization_ids` does, for the organizations on any of these lists; narrows `organization_ids` when both are set. Can't be combined with `speaker_organization_ids` or `sponsor_organization_ids`. */
	account_list_ids?: Array<number> | null;
	/** Sumble organization IDs of the people's current employers. Keeps those people and doesn't filter sponsors. */
	speaker_organization_ids?: Array<number> | null;
	/** Sumble organization IDs of the event's sponsors. Keeps those sponsors and, in search, the events they sponsor. Doesn't filter people. */
	sponsor_organization_ids?: Array<number> | null;
	/** Job function names, such as `Engineering` or `Sales`. A function matches the functions under it too. */
	job_functions?: Array<string> | null;
	/** Job level names, such as `VP` or `Director`. */
	job_levels?: Array<string> | null;
	/** The CRM account status of the people's employers: `customer`, `prospect` or `not_in_crm`, or `yours` for an employer with a CRM account you own. An employer any of them applies to matches. Needs a linked CRM; `customer` also needs the is_customer_account field mapped. Each value at most once.… */
	account_status?: Array<
		'customer' | 'prospect' | 'not_in_crm' | 'yours'
	> | null;
	/** What your CRM says about the person: `champion` (tracked as a champion), `new_lead` (became a lead recently) or `yours` (a CRM record you own). Needs a linked CRM with people matched to Sumble. Each value at most once. Returns 400 when your account can't apply it. */
	crm?: Array<'champion' | 'new_lead' | 'yours'> | null;
};

export type SumbleJobInputInput = {
	/** Job id on Sumble. */
	job_id: number;
};

export type SumbleJobPostsSelectionInput = {
	/** Job components to return per posting, or 'all' for every available component. Mirrors the unified jobs endpoint: `job_details` (title, location, posted date), `technologies`, `job_functions`, `job_level`. Never includes the full description (fetch that from the jobs endpoint with the returned… */
	components?:
		| Array<'job_details' | 'technologies' | 'job_functions' | 'job_level'>
		| 'all';
	/** Maximum job postings returned per team. */
	max_per_team?: number;
	/** Only return job postings pulled on or after this date (YYYY-MM-DD). */
	since?: string | null;
};

export type SumbleJobRelatedPeopleSelectionInput = {
	/** Person-level attributes to include for each related person, or 'all' for every attribute available here. Contact attributes (email, phone) and `person_score` are not available here; `confidence` (the inferred relationship's score breakdown) is only available here. */
	attributes?:
		| Array<
				| 'name'
				| 'email'
				| 'phone'
				| 'linkedin_url'
				| 'job_title'
				| 'job_function'
				| 'job_level'
				| 'location'
				| 'country'
				| 'current_employer'
				| 'technologies'
				| 'experience'
				| 'summary'
				| 'person_score'
				| 'confidence'
		  >
		| 'all';
	/** Maximum related people returned per job. */
	limit?: number;
	/** Only return related people whose job level is one of these (by name, e.g. 'Director', 'VP'); matching is OR across the list. When provided, this replaces the default seniority filter. When empty (the default), only likely hiring managers are returned — people at Manager level or above, and more… */
	job_levels?: Array<string>;
	/** Only return related people whose primary job function is one of these (by name, e.g. 'Engineering') or a descendant of one; matching is OR across the list and all descendants. Combined with `job_levels` as AND. Empty (the default) applies no job function filter. */
	job_functions?: Array<string>;
	/** How related people are ranked: 'score' (similarity score, the default; ties broken by seniority) or 'level' (seniority; ties broken by score). */
	sort_order?: 'score' | 'level';
	/** Direction for `sort_order`. The default 'desc' puts the highest score / most senior people first. */
	sort_direction?: 'desc' | 'asc';
};

export type SumbleJobsFilterInput = {
	/** Sumble organization ids to scope the search to. Unknown ids simply match no jobs. */
	organization_ids?: Array<number> | null;
	/** Id of one of your saved organization lists (see /organization-lists) whose organizations to search within. Combined with `organization_ids` when both are provided. */
	organization_list_id?: number | null;
	/** Advanced query narrowing the jobs returned (technologies, technology categories, job functions, countries, hiring period, ...). Cannot be combined with `search`. */
	query?: SumbleQueryInput | null;
	/** Find job posts by describing in plain language what the hiring company is doing or needs. Results are ranked by how well each post matches. `organization_ids` and `organization_list_id` narrow it to those organizations; leave them out to search every company. Cannot be combined with `query`. */
	search?: SumbleJobsSearchInput | null;
};

export type SumbleJobsSearchInput = {
	/** What the hiring company is doing and the role it is hiring, in one or two plain sentences, the way a job post would say it. Name the initiative, problem or change of vendor, the role, and the systems or titles a matching post would mention. For example: 'Platform engineers hired to roll out and… */
	query: string;
	/** Location codes from POST /locations/find, such as 'US', 'US:Texas' or 'US:Texas:Austin'. Only posts placed in one of them are searched, and a state or country code covers every city in it. Region codes are not accepted. */
	locations?: Array<string> | null;
	/** Only search posts that were still listed on or after this date (YYYY-MM-DD, UTC). Set it for current or recent hiring. Without dates every post Sumble has seen is searched, going back years, and newer posts rank higher among close matches. */
	last_seen_from?: string | null;
	/** Only search posts that were last listed on or before this date (YYYY-MM-DD, UTC). */
	last_seen_to?: string | null;
	/** Maximum job posts for the whole search, across pages. Defaults to `limit`. Set this before the first page and keep it unchanged when paging with `limit` and `offset`. */
	requested_total?: number | null;
};

export type SumbleJobsSelectInput = {
	/** Job attributes to include, or 'all' for every available attribute (including the full `description`). Off by default. Note that 'all' grows — and its cost grows — as new attributes are added to the endpoint. */
	attributes?:
		| Array<
				| 'title'
				| 'description'
				| 'location'
				| 'posted_date'
				| 'organization'
				| 'technologies'
				| 'teams'
				| 'job_functions'
				| 'job_levels'
				| 'projects'
		  >
		| 'all';
	/** Also return the people likely involved in each job's hiring — scored hiring managers and team members at the posting organization, inferred from team, job function, location and technology similarity, not actual reporting lines. Available in both modes, for at most 200 jobs per request. Each… */
	related_people?: SumbleJobRelatedPeopleSelectionInput | null;
};

export type SumbleListSignalConfigsFilterInput = {
	/** Signal config IDs to look up, including authorized deleted configs. Cannot be combined with `types` or `priorities`. IDs not visible to your account are reported in the response `message` rather than returned. */
	signal_config_ids?: Array<number> | null;
	/** Signal config types to return. */
	types?: Array<SumbleSignalTypeEnumInput> | null;
	/** Signal config priorities to return. */
	priorities?: Array<'high' | 'medium' | 'low'> | null;
};

export type SumbleMatchOrganizationInputInput = {
	/** Organization name */
	name?: string | null;
	/** Organization website URL or domain */
	url?: string | null;
	/** Organization location (country name or code) */
	location?: string | null;
	/** Organization Id on Sumble. When set, the row identifies a Sumble org directly and bypasses matching; name/url/location are not required. */
	id?: number | null;
	/** Organization slug on Sumble. When set, the row identifies a Sumble org directly and bypasses matching; name/url/location are not required. */
	slug?: string | null;
};

export type SumblePeopleFilterInput = {
	/** Sumble organization ids to search within. Provide this and/or `organization_list_id` to scope an advanced query or search. Organization scope is required unless `search` is provided. */
	organization_ids?: Array<number> | null;
	/** Id of one of your saved organization lists (see /organization-lists) whose organizations to search within. Combined with `organization_ids` when both are provided. */
	organization_list_id?: number | null;
	/** Match people using a structured query expression over job functions, technologies, job levels, locations, and more. Requires an organization scope. Cannot be combined with `search`. */
	query?: SumbleQueryInput | null;
	/** Describe who you are looking for in plain language. Results are ranked by relevance. For example: 'Own Salesforce administration and revenue operations'. Organization scope is optional; omit it to search everyone. Cannot be combined with `query`. */
	search?: string | null;
	/** When true, the organizations in scope also match people who used to work there. Requires `search`. */
	include_past_employers?: boolean;
	/** Location codes from POST /locations/find, such as 'US', 'US:Texas' or 'US:Texas:Austin'. Only people whose profile location is in one of them are searched. Region codes are not accepted. Requires `search`. */
	locations?: Array<string> | null;
};

export type SumblePeopleSelectInput = {
	/** Person-level attributes to include, or 'all' for every attribute-priced attribute. Off by default. 'all' excludes contact attributes (email, phone) and profile attributes (experience, summary), which must be requested explicitly, and includes `person_score` only when it is available (filter mode… */
	attributes?:
		| Array<
				| 'name'
				| 'email'
				| 'phone'
				| 'linkedin_url'
				| 'job_title'
				| 'job_function'
				| 'job_level'
				| 'location'
				| 'country'
				| 'current_employer'
				| 'technologies'
				| 'experience'
				| 'summary'
				| 'person_score'
				| 'confidence'
		  >
		| 'all';
};

/** One person to look up. Sumble tries the identifiers in this order and stops at the first that finds the person: `person_id`, then `linkedin_url`, then `name` with `company_name` or `company_domain`, then `email`. A `person_id` that finds nobody leaves the entry unmatched. */
export type SumblePersonInputInput = {
	/** Person id on Sumble. When set, it identifies the person directly and every other field is ignored. */
	person_id?: number | null;
	/** LinkedIn profile URL of the person, e.g. 'https://www.linkedin.com/in/<slug>'. Tried after `person_id`. A URL that is not a profile URL, or that Sumble doesn't know, falls through to `name` with a company. */
	linkedin_url?: string | null;
	/** Full name of the person. With `company_name` or `company_domain` it identifies the person: Sumble searches its people by name, company and `job_title`, and accepts a result only when its name agrees and, unless it is the exact top result, its employer shares a word with the company given. Tried… */
	name?: string | null;
	/** Name of the person's employer, used with `name`. When `company_domain` is also given and resolves to an organization, a result at either company is accepted. */
	company_name?: string | null;
	/** Web domain or website URL of the person's employer, e.g. 'acme.com', used with `name`. Sumble resolves it to an organization and searches with that organization's name. A domain Sumble can't resolve falls back to `company_name`, or leaves the entry unmatched without one. */
	company_domain?: string | null;
	/** The person's job title, used with `name` and a company to rank search results. Not an identifier on its own. */
	job_title?: string | null;
	/** Work email of the person, resolved via reverse enrichment. Costs 20 extra credits when it resolves to a returned person; emails that don't resolve come back unmatched, free. Tried last, and only for entries without `person_id` or `linkedin_url`, so an entry whose name and company found nobody… */
	email?: string | null;
};

export type SumbleQueryInput = {
	/** Advanced query. Canonical categories use technology_category; custom categories use custom_technology_category with a custom:<slug> value. */
	query: string;
};

/** Filters on events. People filters keep an event when any of its people match them, so they leave out an event with no matched people. */
export type SumbleSearchEventsFilterInput = {
	/** Words to find in an event's name, location, topics or sponsors, or in a person's name, title or company or the titles and abstracts of their sessions. Every word must appear in one or the other, so a word that describes the event keeps all its people. Quotes, `or` and `-` work as in web search. */
	keywords?: string | null;
	/** Sumble organization IDs. An event matches when one of them speaks at it or sponsors it, even with none of its people speaking. Keeps the people they currently employ and the sponsors that are them. Can't be combined with `speaker_organization_ids` or `sponsor_organization_ids`. */
	organization_ids?: Array<number> | null;
	/** Organization list IDs. Matches as `organization_ids` does, for the organizations on any of these lists; narrows `organization_ids` when both are set. Can't be combined with `speaker_organization_ids` or `sponsor_organization_ids`. */
	account_list_ids?: Array<number> | null;
	/** Sumble organization IDs of the people's current employers. Keeps those people and doesn't filter sponsors. */
	speaker_organization_ids?: Array<number> | null;
	/** Sumble organization IDs of the event's sponsors. Keeps those sponsors and, in search, the events they sponsor. Doesn't filter people. */
	sponsor_organization_ids?: Array<number> | null;
	/** Job function names, such as `Engineering` or `Sales`. A function matches the functions under it too. */
	job_functions?: Array<string> | null;
	/** Job level names, such as `VP` or `Director`. */
	job_levels?: Array<string> | null;
	/** The CRM account status of the people's employers: `customer`, `prospect` or `not_in_crm`, or `yours` for an employer with a CRM account you own. An employer any of them applies to matches. Needs a linked CRM; `customer` also needs the is_customer_account field mapped. Each value at most once.… */
	account_status?: Array<
		'customer' | 'prospect' | 'not_in_crm' | 'yours'
	> | null;
	/** What your CRM says about the person: `champion` (tracked as a champion), `new_lead` (became a lead recently) or `yours` (a CRM record you own). Needs a linked CRM with people matched to Sumble. Each value at most once. Returns 400 when your account can't apply it. */
	crm?: Array<'champion' | 'new_lead' | 'yours'> | null;
	/** `upcoming`, `previous` or `all` events. */
	period?: 'upcoming' | 'previous' | 'all';
	/** Location codes, such as `US`, `US:Texas` or `US:Texas:Austin`, or `VIRTUAL`. An event in any of them matches. Resolve place names to codes with `POST /locations/find`, or `SearchLocations` over MCP. */
	locations?: Array<string> | null;
	/** Event sizes: `small`, `medium` or `large`, from how many speakers, sessions and sponsors the event's Sumble page shows, as a stand-in for attendance. An event of any of them matches. An event that shows none of the three has no size and matches none. */
	sizes?: Array<'small' | 'medium' | 'large'> | null;
	/** Sumble person IDs. Keeps events any of these people appeared at, and only them among each event's people. */
	person_ids?: Array<number> | null;
};

export type SumbleSearchPrioritySignalsFilterInput = {
	/** Organization IDs to filter priority signals by. */
	organization_ids?: Array<number> | null;
	/** Sumble person IDs to filter priority signals by. */
	person_ids?: Array<number> | null;
	/** Signal IDs to filter priority signals by. */
	signal_ids?: Array<number> | null;
	/** Job post IDs to filter priority signals by. */
	job_post_ids?: Array<number> | null;
	/** Filter by your relevance feedback: true for priority signals you marked relevant, false for ones you marked not relevant. Omit to return priority signals regardless of feedback -- this does not match only unreviewed (null-feedback) signals. */
	is_relevant?: boolean | null;
	/** Filter by written feedback: true for priority signals you wrote feedback on, false for ones you didn't. Omit to return priority signals either way. */
	has_feedback?: boolean | null;
};

export type SumbleSearchSignalsFilterInput = {
	/** Organization IDs to filter signals by. */
	organization_ids?: Array<number> | null;
	/** Sumble person IDs to filter signals by. */
	person_ids?: Array<number> | null;
	/** Signal IDs to filter signals by. */
	signal_ids?: Array<number> | null;
	/** Canonical technology slugs to filter signals by, such as `kubernetes` or `salesforce`. */
	technology_slugs?: Array<string> | null;
	/** Job function names to filter signals by, such as `Engineering` or `Sales`. */
	job_functions?: Array<string> | null;
	/** Priorities to filter signals by. Matches the `priority` field returned on each signal. */
	priorities?: Array<'high' | 'medium' | 'low'> | null;
	/** Account list IDs to filter signals to accounts in those lists. */
	account_list_ids?: Array<number> | null;
	/** Signal config IDs to filter signals by. Matches the `signal_config_id` returned on each signal. */
	signal_config_ids?: Array<number> | null;
};

export type SumbleSelectInput = {
	/** Baseline company attributes to include. Off by default. */
	attributes?: Array<
		| 'id'
		| 'slug'
		| 'name'
		| 'url'
		| 'employee_count'
		| 'industry'
		| 'jobs_count'
		| 'teams_count'
		| 'jobs_count_rollup'
		| 'jobs_count_no_rollup'
		| 'teams_count_rollup'
		| 'teams_count_no_rollup'
		| 'people_count_rollup'
		| 'people_count_no_rollup'
		| 'headquarters_country'
		| 'sumble_score'
		| 'sumble_fit'
		| 'sumble_url'
		| 'linkedin_url'
		| 'parent_id'
		| 'subsidiary_ids'
		| 'tags'
		| 'status'
		| 'status_reason'
		| 'account_status'
		| 'funding_total_raised'
		| 'funding_valuation'
		| 'funding_last_round_raised'
		| 'funding_last_round_type'
		| 'funding_last_round_date'
		| 'funding_last_round_investors'
		| 'revenue'
		| 'revenue_currency'
		| 'revenue_usd'
		| 'revenue_usd_rate_year'
		| 'revenue_usd_rate_source'
		| 'revenue_basis'
		| 'revenue_as_of'
		| 'revenue_status'
		| 'revenue_source'
		| 'revenue_sources'
		| 'revenue_note'
		| 'revenue_is_floor'
		| 'revenue_annual_is_floor'
		| 'revenue_annual'
		| 'revenue_annual_status'
		| 'revenue_fiscal_year'
		| 'revenue_fiscal_year_end'
		| 'revenue_quarter'
		| 'revenue_quarter_status'
		| 'revenue_quarter_fiscal_year'
		| 'revenue_quarter_fiscal_period'
		| 'revenue_quarter_end'
		| 'revenue_growth_yoy'
		| 'revenue_annual_source'
		| 'revenue_quarter_source'
		| 'revenue_growth_sources'
		| 'revenue_attribution'
		| 'revenue_acquired_by_id'
		| 'revenue_acquired_by_name'
		| 'revenue_acquired_on'
		| 'revenue_estimate_usd'
		| 'revenue_estimate_basis'
		| 'revenue_estimate_basis_note'
		| 'revenue_estimate_low'
		| 'revenue_estimate_high'
		| 'revenue_estimate_as_of'
		| 'revenue_estimate_source'
		| 'revenue_estimate_source_url'
		| 'total_employees_status'
		| 'total_employees_basis'
		| 'total_employees_source'
		| 'total_employees_source_url'
		| 'total_employees_as_of'
	>;
	/** Per-entity metric selections. */
	entities?: Array<SumbleEntitySelectionInput>;
};

export type SumbleSignalTypeEnumInput =
	| 'project'
	| 'org_technology_first_mentions'
	| 'team_technology_first_mentions'
	| 'job_function_recent_hires'
	| 'job_function_any_mentions'
	| 'job_keyword_any_mentions'
	| 'technology_any_mentions'
	| 'technology_trends'
	| 'technology_recent_hires'
	| 'job_function_trends'
	| 'champion_alert'
	| 'funding_event'
	| 'mna_event';

export type SumbleTeamRelatedPeopleSelectionInput = {
	/** Person-level attributes to include for each related person, or 'all' for every attribute available here. Contact attributes (email, phone) and `person_score` are not available here; `confidence` (the person-team match score breakdown) is only available here. */
	attributes?:
		| Array<
				| 'name'
				| 'email'
				| 'phone'
				| 'linkedin_url'
				| 'job_title'
				| 'job_function'
				| 'job_level'
				| 'location'
				| 'country'
				| 'current_employer'
				| 'technologies'
				| 'experience'
				| 'summary'
				| 'person_score'
				| 'confidence'
		  >
		| 'all';
	/** Maximum related people returned per team. */
	max_per_team?: number;
};

export type SumbleTeamsFilterInput = {
	/** Sumble organization ids to search within. Teams are returned for these organizations only — no parent/subsidiary roll-up. Unknown ids simply match no teams. */
	organization_ids: Array<number>;
	/** Advanced query narrowing the teams returned (technologies, technology categories, job functions, hiring period). */
	query?: SumbleQueryInput | null;
	/** Only count activity (jobs_count, first/last activity) on or after this date (YYYY-MM-DD). Does not affect the aggregated technology / job-function / location lists, which are all-time. */
	since?: string | null;
};

export type SumbleTeamsSelectInput = {
	/** Team attributes to include, or 'all' for every available attribute. Off by default. 'all' includes `score` only when it is available (an ICP configured for your account) — otherwise it is skipped, not an error. Note that 'all' grows — and its cost grows — as new attributes are added to the endpoint. */
	attributes?:
		| Array<
				| 'organization'
				| 'breadcrumbs'
				| 'jobs_count'
				| 'technology_list'
				| 'job_function_list'
				| 'location_list'
				| 'first_activity'
				| 'last_activity'
				| 'score'
		  >
		| 'all';
	/** Also return the people associated with each team, with a person-team match score. Available in both modes. Each related person returned costs 1 credit. */
	related_people?: SumbleTeamRelatedPeopleSelectionInput | null;
	/** Also return the job postings mentioning each team, with composable job components. Each job posting returned costs 1 credit. */
	job_posts?: SumbleJobPostsSelectionInput | null;
};

export type SumbleAddContactsResponse = {
	url?: string | null;
	added?: number | null;
	already_on_list?: number | null;
};

export type SumbleAddOrganizationsResponse = {
	added?: Array<number> | null;
	failed_ids?: Array<number> | null;
	failed_slugs?: Array<string> | null;
};

export type SumbleAdvancedQuery = {
	operator?: string | null;
	children?: Array<SumbleAdvancedQuery> | null;
	field?: string | null;
	value?: (string | number) | null;
	values?: (Array<string> | Array<number> | Array<string | number>) | null;
};

export type SumbleAsyncJobError = {
	/** Why the request failed: unavailable, expired, or internal. */
	code?: string | null;
	/** What happened and what to do next. */
	message?: string | null;
	/** When set, resubmit the original request at or after this time. When not set, the failure is internal. Polling the failed request_id again returns the same failure. */
	retry_at?: string | null;
};

export type SumbleAttributes = {
	id?: number | null;
	slug?: string | null;
	name?: string | null;
	url?: string | null;
	/** The organization's total employee count, including subsidiaries: the latest count it filed (annual reports, registers, charity and tax returns, regulators), otherwise Sumble's estimate, never under the people Sumble sees, except at a few platforms whose users list them as employer (Fiverr,… */
	employee_count?: number | null;
	industry?: string | null;
	jobs_count?: number | null;
	teams_count?: number | null;
	/** Total job posts at the organization including all subsidiaries (hierarchy rollup). Consistent with the entity-metric `job_post_count` and the denominator of `job_post_concentration`. */
	jobs_count_rollup?: number | null;
	/** Job posts attributed to this organization's own records only, excluding subsidiaries. Consistent with the `job_post_count_no_rollup` entity metric. */
	jobs_count_no_rollup?: number | null;
	/** Total teams at the organization including all subsidiaries (hierarchy rollup). Consistent with the entity-metric `team_count`; use this rather than the legacy `teams_count` (own-records only, different source) as the denominator for team-share math against entity metrics. */
	teams_count_rollup?: number | null;
	/** Teams attributed to this organization's own records only, excluding subsidiaries. Consistent with the `team_count_no_rollup` entity metric. */
	teams_count_no_rollup?: number | null;
	/** People tracked by Sumble at the organization including all subsidiaries (hierarchy rollup). Consistent with the entity-metric `people_count` and the denominator of `people_concentration`. Not the same as `employee_count` (the total employee count). */
	people_count_rollup?: number | null;
	/** People attributed to this organization's own records only, excluding subsidiaries. Consistent with the `people_count_no_rollup` entity metric. */
	people_count_no_rollup?: number | null;
	headquarters_country?: string | null;
	sumble_score?: number | null;
	sumble_fit?: string | null;
	sumble_url?: string | null;
	linkedin_url?: string | null;
	parent_id?: number | null;
	subsidiary_ids?: Array<number> | null;
	tags?: Array<string> | null;
	/** Lifecycle status of the organization: 'active', or 'closed' (permanently ceased operations — shut down, dissolved, or bankrupt with no successor). Returned when requested via `select.attributes`; costs 1 credit like any other paid baseline attribute. Advanced-query filter results exclude closed… */
	status?: string | null;
	/** For a non-'active' status, the free-text reason for that determination. Null for active organizations. Returned when requested via `select.attributes`; costs 1 credit like any other paid baseline attribute. */
	status_reason?: string | null;
	/** CRM relationship between the org and the user's account: 'customer' (a customer account in the user's CRM), 'prospect' (tracked in CRM but not a customer), or 'not_in_crm' (no CRM record). Free (no credit cost). Only populated when the user's account has a linked CRM seat; omitted for other… */
	account_status?: string | null;
	/** Total funding raised across all rounds, in whole USD. LLM-extracted from SEC filings and web search; approximate, and may be unconverted for non-USD rounds. */
	funding_total_raised?: number | null;
	/** Most recent post-money valuation, in whole USD. LLM-extracted; approximate. */
	funding_valuation?: number | null;
	/** Amount raised in the latest funding round, in whole USD. LLM-extracted; approximate. */
	funding_last_round_raised?: number | null;
	/** Latest funding round type, e.g. seed, series_a, private_equity. */
	funding_last_round_type?: string | null;
	/** Date of the latest funding round (ISO YYYY-MM-DD). */
	funding_last_round_date?: string | null;
	/** Investor names in the latest funding round, lead investors first. LLM-extracted from press coverage of the round; null when the coverage named no investor. */
	funding_last_round_investors?: Array<string> | null;
	/** Latest annual revenue as the organization reported it (company filings, registers, charity and tax returns, regulators), in whole units of `revenue_currency`, rounded. See `revenue_basis` for how it was computed. Null when Sumble has no reported figure for the organization, which is most… */
	revenue?: number | null;
	/** ISO 4217 currency code that the revenue amounts are in, e.g. USD. */
	revenue_currency?: string | null;
	/** `revenue` in whole US dollars. Amounts in other currencies are converted at the average exchange rate for the year the figure covers (see `revenue_usd_rate_year` and `revenue_usd_rate_source`). Null when `revenue` is null or there is no rate for the currency. A floor in `revenue` (see there) is… */
	revenue_usd?: number | null;
	/** Year of the average exchange rate that converted `revenue_usd`. It can be up to 2 years from the figure's own year when that year's rate isn't published yet. Null for USD figures and when there is no rate. */
	revenue_usd_rate_year?: number | null;
	/** Where the rate behind `revenue_usd` came from: 'world_bank' (the World Bank's official yearly average), 'fixed_conversion' (a retired currency at its fixed euro conversion rate) or 'llm' (an estimated yearly average, used only for a currency the World Bank publishes no rate for). Null for USD… */
	revenue_usd_rate_source?: string | null;
	/** How `revenue` was computed: 'ttm' (trailing 12 months: the last fiscal year plus this year's year-to-date minus last year's), 'annual' (the latest fiscal year), 'quarter_annualized' (the latest quarter times 4, an estimate used when no fiscal year ended within a year before that quarter), 'arr'… */
	revenue_basis?: string | null;
	/** End date of the period the latest figure covers (ISO YYYY-MM-DD). Set even when `revenue` is null because the figure is hidden or the company was acquired, so it shows how old the last report is. */
	revenue_as_of?: string | null;
	/** Whether `revenue` is shown. 'current': `revenue_as_of` is at most 18 months old for a source that reports every quarter (SEC filers, US banks), 12 for a figure the company stated publicly, 24 for most that report yearly, longer for a few slow publishers. 'stale': older than that, up to 36 months… */
	revenue_status?: string | null;
	/** Data source of the revenue fields, such as 'sec_companyfacts' (US SEC filings), 'irs_990' (US nonprofits), 'uk_companies_house_accounts' or 'esef_xbrl_org' (European ESEF annual reports). New sources may be added. */
	revenue_source?: string | null;
	/** The documents `revenue` is computed from, with links. Cite them when reporting `revenue`; for a figure the company stated publicly, `quote` holds the sentence it was read from. A 'ttm' figure lists three: the fiscal year, this year's year-to-date and last year's year-to-date. Null when… */
	revenue_sources?: Array<SumbleRevenueSourceFiling> | null;
	/** One sentence on what `revenue` is when that needs saying, such as a bank's net revenue, a charity's total income, a self-reported figure, an ARR or run rate, or a floor ('At least this much: ...'). Pass it on when quoting `revenue`. Null for a plain revenue figure, and when `revenue` is null. */
	revenue_note?: string | null;
	/** True when `revenue` (and `revenue_usd`) is a floor: the company said only that revenue passed that amount ('over $50M', 'surpassed $300M ARR'), shown in the web app as $50M+. Report it as 'at least $X'. False when the figure is exact. Null when `revenue` is null. */
	revenue_is_floor?: boolean | null;
	/** True when `revenue_annual` is a floor: the company said only that its fiscal-year revenue passed that amount. It can differ from `revenue_is_floor`, as when an exact ARR headline sits next to an 'over $X' fiscal year. False when the figure is exact. Null when `revenue_annual` is null. */
	revenue_annual_is_floor?: boolean | null;
	/** Revenue for the latest full fiscal year, in whole units of `revenue_currency`. Null when `revenue_annual_status` is 'hidden'. */
	revenue_annual?: number | null;
	/** 'current', 'stale' or 'hidden' for `revenue_annual`, by the age of `revenue_fiscal_year_end`, with the thresholds of `revenue_status`. An acquisition doesn't change it. When it is 'hidden', `revenue_annual`, `revenue_fiscal_year` and `revenue_fiscal_year_end` are null. */
	revenue_annual_status?: string | null;
	/** Fiscal year of `revenue_annual`. */
	revenue_fiscal_year?: number | null;
	/** End date of the fiscal year in `revenue_annual`. */
	revenue_fiscal_year_end?: string | null;
	/** Revenue for the latest reported quarter, in whole units of `revenue_currency`. Null when `revenue_quarter_status` is 'hidden'. */
	revenue_quarter?: number | null;
	/** 'current', 'stale' or 'hidden' for `revenue_quarter`, by the age of `revenue_quarter_end`, with the thresholds of `revenue_status`. When it is 'hidden', the `revenue_quarter` fields are null. */
	revenue_quarter_status?: string | null;
	/** Fiscal year of `revenue_quarter`. */
	revenue_quarter_fiscal_year?: number | null;
	/** Fiscal quarter of `revenue_quarter`, e.g. 'Q3'. */
	revenue_quarter_fiscal_period?: string | null;
	/** End date of the quarter in `revenue_quarter`. */
	revenue_quarter_end?: string | null;
	/** Year-over-year revenue growth as a fraction (0.12 = 12%). Compares the latest quarter with the same quarter a year earlier, or the latest fiscal year with the one before when no newer quarter exists. Null when `revenue` is null and when there is no earlier figure from the same source under the… */
	revenue_growth_yoy?: number | null;
	/** The document `revenue_annual` comes from, with its link (and, for a figure the company stated publicly, the sentence it was read from in `quote`). Null when `revenue_annual` is null or `revenue_annual_status` is 'hidden'. */
	revenue_annual_source?: SumbleRevenueSourceFiling | null;
	/** The filing `revenue_quarter` comes from, with its link. Null when `revenue_quarter` is null or `revenue_quarter_status` is 'hidden'. */
	revenue_quarter_source?: SumbleRevenueSourceFiling | null;
	/** The documents `revenue_growth_yoy` compares, with links: the current and prior figures, or the sentence where the company stated its growth (`quote`, `stated_growth`). Cite them when reporting growth. Null when `revenue_growth_yoy` is null and when `revenue_status` is 'hidden' or 'acquired'. */
	revenue_growth_sources?: Array<SumbleRevenueSourceFiling> | null;
	/** The licence attribution the source of the reported figures asks for wherever they are shown, such as the Open Government Licence line for UK Companies House accounts. Show it next to any reported revenue figure you pass on. Null for a source that asks for none. */
	revenue_attribution?: string | null;
	/** Sumble organization id of the acquirer in the newest acquisition Sumble knows of for this company. Set whatever `revenue_status` is: a company that kept filing after the deal keeps its figure. */
	revenue_acquired_by_id?: number | null;
	/** Name of the acquirer in `revenue_acquired_by_id`. */
	revenue_acquired_by_name?: string | null;
	/** Announcement date of the acquisition in `revenue_acquired_by_id` (ISO YYYY-MM-DD). */
	revenue_acquired_on?: string | null;
	/** Sumble's revenue estimate in whole US dollars per year. A reported figure where one passed review (company registers, annual reports, charity returns, regulators, SEC filings, the org's own statements), converted at its fiscal year's average exchange rate; otherwise a model of revenue per… */
	revenue_estimate_usd?: number | null;
	/** Where `revenue_estimate_usd` comes from: 'reported' (a figure the org or a regulator reported), 'derived' (computed from reported figures, such as an older reported figure carried forward by headcount growth), 'adjusted' (the model, moved by a reported floor, ceiling or subsidiary figure) or… */
	revenue_estimate_basis?: string | null;
	/** One line on the figures behind `revenue_estimate_usd`, for display. When the reported figure behind a 'reported' or 'derived' estimate is a floor, it says 'at least' before the figure, and a 'derived' estimate built on a floor says it may be low. */
	revenue_estimate_basis_note?: string | null;
	/** Low end of the 80% range of `revenue_estimate_usd` in whole US dollars (10th percentile). For a 'derived', 'adjusted' or 'model' basis the range always holds the estimate. For a 'reported' basis it is the model's own range, which can sit away from the reported figure. Null when there is no range. */
	revenue_estimate_low?: number | null;
	/** High end of the 80% range of `revenue_estimate_usd` in whole US dollars (90th percentile). Null when there is no range. */
	revenue_estimate_high?: number | null;
	/** Date `revenue_estimate_usd` describes (ISO YYYY-MM-DD): for a 'reported' basis, the end of the reported figure's period; for 'derived', the date the figure was carried forward to. Null when the basis is 'model' or 'adjusted'. */
	revenue_estimate_as_of?: string | null;
	/** Source of the figure behind `revenue_estimate_usd`, such as 'uk_companies_house_accounts'. Null when the basis is 'model' or 'adjusted'. New sources may be added. */
	revenue_estimate_source?: string | null;
	/** Link to the source of the figure behind `revenue_estimate_usd`. Null when the basis is 'model' or 'adjusted', and for some sources without a lasting link. */
	revenue_estimate_source_url?: string | null;
	total_employees?: number | null;
	/** How current the filed count behind `employee_count` is: 'current', 'stale' (older, but still shown; say how old), 'hidden' (too old to show, so `employee_count` is the estimate) or 'acquired' (the organization was bought). Null when the organization has no dated filed count. */
	total_employees_status?: string | null;
	/** Where `employee_count` comes from: 'filed' (a count the organization or a regulator reported), 'updated' (a stale filed count carried forward by headcount growth), 'estimate' (Sumble's model, where there is no filed count to show) or 'people' (the people Sumble sees, where they are at least the… */
	total_employees_basis?: string | null;
	/** Source of the filed count behind `employee_count`, such as 'sec_filings'; for 'people', of the filed count it raised, if any. Null for an estimate. New sources may be added. */
	total_employees_source?: string | null;
	/** Link to the filing behind `employee_count`. Cite it when reporting a 'filed' count. For an 'updated' count it is the older filing the count was carried forward from, which doesn't contain that number. For 'people', the filed count it raised, if any. Null for an estimate and for some sources… */
	total_employees_source_url?: string | null;
	/** Date the filed count behind `employee_count` describes (ISO YYYY-MM-DD); for 'people', of the filed count it raised, if any. Null for an estimate. */
	total_employees_as_of?: string | null;
	cloud_spend_estimate_millions_usd?: number | null;
	ai_token_spend_usd?: number | null;
};

export type SumbleCategoryDetails = {
	slug?: string | null;
	name?: string | null;
	name_short?: string | null;
	is_custom?: boolean | null;
	/** Technologies in the category. Technologies mentioned most often in job postings appear first. */
	technologies?: Array<SumbleTechnology> | null;
};

export type SumbleContactInfoRequested = {
	email?: boolean | null;
	phone?: boolean | null;
};

/** Paid-API contact info for a contact-list person. Deliberately decoupled from the shared `ProfileContactInfo` (as `/people/enrich` already is): the shared model carries web-only fields (e.g. the async-reveal `pending` flag, SMB-2070) that must not drift into the Cadwyn-versioned paid response.… */
export type SumbleContactListContactInfo = {
	emails?: Array<string> | null;
	phone?: string | null;
	requested?: SumbleContactInfoRequested | null;
};

export type SumbleContactListPerson = {
	id?: (number | string) | null;
	url?: string | null;
	name?: string | null;
	job_title?: string | null;
	job_function_name?: string | null;
	job_function_slug?: string | null;
	linkedin_url?: string | null;
	organization_id?: number | null;
	organization_name?: string | null;
	organization_slug?: string | null;
	contact_info?: SumbleContactListContactInfo | null;
};

export type SumbleContactListResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	list_info?: SumbleContactListSummary | null;
	/** Person rows. Empty when `file` is present because the file contains these rows. */
	people?: Array<SumbleContactListPerson> | null;
};

export type SumbleContactListSummary = {
	id?: number | null;
	name?: string | null;
	people_count?: number | null;
	url?: string | null;
};

export type SumbleContactListsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Saved contact lists. Empty when `file` is present because the file contains these rows. */
	contact_lists?: Array<SumbleContactListSummary> | null;
};

export type SumbleConversationDetailResponse = {
	id?: string | null;
	title?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Open this conversation in the Sumble web app. */
	sumble_url?: string | null;
	message_count?: number | null;
	/** Number of user messages, including pending turns. */
	turn_count?: number | null;
	messages?: Array<SumbleConversationMessage> | null;
	/** Pass this as message_offset to read the rest of the transcript; null means this page reaches the last message. */
	next_message_offset?: number | null;
};

export type SumbleConversationListResponse = {
	conversations?: Array<SumbleConversationSummary> | null;
	/** Pass this as page to read more; null means there are no more results. */
	next_page?: number | null;
};

export type SumbleConversationMessage = {
	turn_id?: string | null;
	role?: string | null;
	text?: string | null;
	created_at?: string | null;
	/** Names of uploaded attachments. Their contents are not retained. */
	attachments?: Array<string> | null;
	/** Net credits charged after refunds; null if accounting is unavailable. */
	credits_charged?: number | null;
	credits_refunded?: number | null;
	elapsed_seconds?: number | null;
};

export type SumbleConversationSummary = {
	id?: string | null;
	title?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Open this conversation in the Sumble web app. */
	sumble_url?: string | null;
	message_count?: number | null;
	/** Number of user messages, including pending turns. */
	turn_count?: number | null;
};

export type SumbleCreateContactListResponse = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
};

export type SumbleCreateOrganizationListResponse = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
};

export type SumbleCurrentEmployer = {
	organization_id?: number | null;
	name?: string | null;
	/** Sumble organization slug, the key in the organization's web URL (`https://sumble.com/orgs/<slug>`) and on the organizations endpoint. */
	slug?: string | null;
	/** Start of the person's current role (YYYY-MM). */
	start_date?: string | null;
	/** Link to the organization's Sumble profile page. */
	sumble_url?: string | null;
};

export type SumbleDocumentationSearchResult = {
	path?: string | null;
	title?: string | null;
	url?: string | null;
	excerpt?: string | null;
};

export type SumbleEnrichJobsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Jobs returned by the request. Empty when `file_name` was provided; download the rows from `file` instead. */
	jobs?: Array<SumbleJobRow> | null;
	/** List mode only: how many input entries matched a Sumble job. */
	matched_count?: number | null;
	total?: number | null;
	source_data_url?: string | null;
};

export type SumbleEnrichOrganizationsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Organizations returned by the request. Empty when `file_name` was provided; download the rows from `file` instead. */
	organizations?: Array<SumbleResultRow> | null;
	matched_count?: number | null;
	total?: number | null;
	source_data_url?: string | null;
};

export type SumbleEnrichPeopleResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** (v8 only) Id of the async request. Poll POST /people with this id to retrieve the status and result. */
	request_id?: string | null;
	/** (v8 only) Request status: pending, running, succeeded, or failed. Null on the synchronous (<= v7) endpoint. */
	status?: string | null;
	/** (v8 only) Why the request failed. Set only when status is failed. */
	error?: SumbleAsyncJobError | null;
	/** People returned by the request. Empty when `file_name` was provided; download the rows from `file` instead. */
	people?: Array<SumblePersonRow> | null;
	/** List mode only: how many input entries resolved to a Sumble person. */
	matched_count?: number | null;
	total?: number | null;
	source_data_url?: string | null;
};

export type SumbleEntityResult = {
	type?: string | null;
	term?: string | null;
	job_post_count?: number | null;
	job_post_count_url?: string | null;
	/** technology only. Number of the org's job posts that list this technology as actively used (rather than merely mentioned). Scoped to the same `since` window as job_post_count when set. None for non-technology entities. */
	job_post_used_count?: number | null;
	team_count?: number | null;
	team_count_url?: string | null;
	people_count?: number | null;
	people_count_url?: string | null;
	/** advanced_query only. Fraction (0-1) of the org's job posts matching the query. Scoped to the same `since` window as job_post_count when set. None for unresolved orgs or orgs with no job posts. */
	job_post_concentration?: number | null;
	/** job_function only. Fraction (0-1) of the org's tracked people in this job function: people_count / total people in the org. Scoped to the same `since` window as people_count when set. None for unresolved orgs or orgs with no tracked people. */
	people_concentration?: number | null;
	people_count_growth_1y?: number | null;
	people_count_growth_1y_url?: string | null;
	job_post_count_growth_1y?: number | null;
	job_post_count_growth_1y_url?: string | null;
	/** technology, job_function, and project selections only. Same as `job_post_count` but excluding records attributed to subsidiaries (the organization's own records only). All-time only — not affected by `since`. */
	job_post_count_no_rollup?: number | null;
	/** technology, job_function, and project selections only. Same as `team_count` but excluding records attributed to subsidiaries. All-time only — not affected by `since`. */
	team_count_no_rollup?: number | null;
	/** technology and job_function selections only. Same as `people_count` but excluding records attributed to subsidiaries. All-time only — not affected by `since`. */
	people_count_no_rollup?: number | null;
	granularity?: string | null;
	components?: Array<SumbleEntityResult> | null;
};

export type SumbleEvent = {
	id?: number | null;
	name?: string | null;
	starts_on?: string | null;
	ends_on?: string | null;
	location?: string | null;
	official_url?: string | null;
	sumble_url?: string | null;
	/** Everyone Sumble matched to the event, before any filter. */
	people_count?: number | null;
	/** The event's people who match the filter, of whom search returns up to 2 in `people`. */
	matching_people_count?: number | null;
	people?: Array<SumbleEventPerson> | null;
	/** Every sponsor the event's site lists, before any filter. */
	sponsor_count?: number | null;
	/** The event's sponsors the filter keeps, of whom search returns up to 2 in `sponsors` and get returns all. */
	matching_sponsor_count?: number | null;
	/** In the order the event's site lists them, roughly. */
	sponsors?: Array<SumbleEventSponsor> | null;
};

/** One of your contact lists, as `GET /contact-lists` returns them, or `ListContactLists` over MCP. */
export type SumbleEventContactList = {
	/** The list's ID, which `GET /contact-lists/{list_id}` takes, or `GetContactList` over MCP. */
	id?: number | null;
	name?: string | null;
};

export type SumbleEventOrganization = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	sumble_url?: string | null;
	/** Your CRM's relationship with the organization: `customer` (one of its CRM accounts is a customer account), `prospect` (in your CRM but not a customer) or `not_in_crm`. A customer reads as `prospect` unless your CRM integration maps the is_customer_account field. Null unless you can view account… */
	account_status?: string | null;
	/** Whether you own one of its CRM accounts, which the `yours` value of the `account_status` filter matches. Null when `account_status` is. */
	account_owned_by_you?: boolean | null;
	/** Your organization lists that hold it, by name. */
	organization_lists?: Array<SumbleEventOrganizationList> | null;
};

/** One of your organization lists, as `GET /organization-lists` returns them, or `ListOrganizationLists` over MCP. */
export type SumbleEventOrganizationList = {
	/** The list's ID, which `account_list_ids` takes. */
	id?: number | null;
	name?: string | null;
};

/** A person speaking at an event. `job_title` and `company` are as the event's roster lists them; `organization` is Sumble's current employer. */
export type SumbleEventPerson = {
	person_id?: number | null;
	name?: string | null;
	job_title?: string | null;
	company?: string | null;
	/** Deprecated: use `roles`. Their role on the event's speaker pages, or their most specific session role when the speaker pages don't list them. */
	role?: string | null;
	/** Deprecated: use `roles`. The page that lists them in `role`: a speakers, agenda or session page. */
	speaker_page_url?: string | null;
	/** Every role the person has at the event: the speaker pages first, then each session they are on, by day. A session the event runs on several days appears once per day. */
	roles?: Array<SumbleEventPersonRole> | null;
	sumble_url?: string | null;
	organization?: SumbleEventOrganization | null;
	/** 0 to 1, how well the person fits your ICP. Null without an ICP. */
	relevance?: number | null;
	/** Null unless your linked CRM has people matched to Sumble. */
	crm?: SumbleEventPersonCrm | null;
	/** Your contact lists that hold the person, by name. */
	contact_lists?: Array<SumbleEventContactList> | null;
};

/** What your CRM says about the person. */
export type SumbleEventPersonCrm = {
	is_champion?: boolean | null;
	is_owned_by_you?: boolean | null;
	is_new_lead?: boolean | null;
};

/** One role a person has at an event, and where: the event's speaker pages, or one of its sessions. */
export type SumbleEventPersonRole = {
	/** Such as `speaker`, `keynote`, `panelist`, `moderator` or `host`. */
	role?: string | null;
	/** The session's title. Null for the speaker pages. */
	session?: string | null;
	/** The session's day, in UTC. Null for the speaker pages, and when the event shows no day for the session. */
	day?: string | null;
	/** The speaker page, or the session's own page, otherwise the event page that lists the session. Null when Sumble knows neither page for a session; the event's `official_url` is the fallback. */
	url?: string | null;
	/** The session's abstract as plain text, keeping its paragraph breaks, or the event's short description of the session until Sumble finds the abstract. Null for the speaker pages and for a session with neither. */
	abstract?: string | null;
};

/** A company the event's own site lists as a sponsor, partner or exhibitor. */
export type SumbleEventSponsor = {
	/** The Sumble organization's name when the listing matched one, otherwise the name the site lists. */
	name?: string | null;
	/** The site's own word for it, such as `sponsor`, `partner`, `exhibitor` or `media partner`. */
	role?: string | null;
	/** The level the site shows, such as `Gold`. Null when it shows none. */
	tier?: string | null;
	/** The company site the listing links to. */
	website_url?: string | null;
	/** The event page that lists the company. */
	sponsor_page_url?: string | null;
	/** Null when the listing matched no Sumble organization. */
	organization?: SumbleEventOrganization | null;
};

/** The employer behind one experience role, shaped like `CurrentEmployer`. `organization_id` and `sumble_url` are set when Sumble knows the organization (matched on the employer's LinkedIn company id); the name and LinkedIn page come from the person's profile either way. */
export type SumbleExperienceEmployer = {
	/** Sumble organization id of the employer, when Sumble has it; usable as `filter.organization_ids`. Null otherwise. */
	organization_id?: number | null;
	/** Employer name as it appears on the person's profile. */
	name?: string | null;
	/** Sumble organization slug of the employer, when Sumble has it; the key in the organization's web URL (`https://sumble.com/orgs/<slug>`) and on the organizations endpoint. Null otherwise. */
	slug?: string | null;
	/** LinkedIn page of the employer. */
	linkedin_url?: string | null;
	/** Link to the employer's Sumble profile page, when Sumble has it. */
	sumble_url?: string | null;
};

export type SumbleFindLocationsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	locations?: Array<SumbleLocationDetails> | null;
};

export type SumbleFindTeamsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	teams?: Array<SumbleTeamResultRow> | null;
	/** List mode only: how many input ids matched a Sumble team. */
	matched_count?: number | null;
	total?: number | null;
	source_data_url?: string | null;
};

export type SumbleGetEventResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** People matching the filter, across all pages. */
	total_people?: number | null;
	/** The event, with this page of its matching people and every matching sponsor. */
	event?: SumbleEvent | null;
};

export type SumbleGetTechnologiesResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Matching technologies. When `file` is present, the file contains these rows instead of including them inline. */
	technologies?: Array<SumbleAppSchemasPaidApiTechnologiesGetTechnologiesResponseTechDetails> | null;
	total_count?: number | null;
};

/** Returned with HTTP 202 when the brief is being generated. The caller should retry the same URL after the `Retry-After` header. No credits are consumed for 202 responses. */
export type SumbleIntelligenceBriefPendingResponse = {
	/** Always 'pending' for 202 responses */
	status?: string | null;
	organization_id?: number | null;
	organization_slug?: string | null;
	message?: string | null;
	retryAfterSeconds?: number | null;
};

export type SumbleIntelligenceBriefResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	organization_id?: number | null;
	organization_slug?: string | null;
	title?: string | null;
	body?: string | null;
	sumble_url?: string | null;
};

export type SumbleJobAttributes = {
	title?: string | null;
	description?: string | null;
	location?: string | null;
	posted_date?: string | null;
	organization?: SumbleJobOrganization | null;
	/** All technologies extracted from the posting; empty list when requested but none were extracted. */
	technologies?: Array<SumbleJobTechnology> | null;
	/** Teams extracted from the posting; empty list when requested but none were extracted. */
	teams?: Array<SumbleJobTeam> | null;
	/** Job functions classified from the posting; empty list when requested but none were classified. */
	job_functions?: Array<SumbleAppSchemasPaidApiJobsUnifiedJobFunction> | null;
	/** Seniority levels classified from the posting; empty list when requested but none were classified. */
	job_levels?: Array<SumbleAppSchemasPaidApiJobsUnifiedJobLevel> | null;
	/** Projects extracted from the posting; empty list when requested but none were extracted. */
	projects?: Array<SumbleJobProject> | null;
};

export type SumbleJobInput = {
	/** Job id on Sumble. */
	job_id?: number | null;
};

export type SumbleJobOrganization = {
	organization_id?: number | null;
	name?: string | null;
	domain?: string | null;
	/** Link to the organization's Sumble profile page. */
	sumble_url?: string | null;
};

export type SumbleJobProject = {
	name?: string | null;
	slug?: string | null;
	goal?: string | null;
	/** The posting organization's jobs page filtered to this project. */
	sumble_url?: string | null;
};

export type SumbleJobRow = {
	/** The input entry this row corresponds to (list mode only). */
	input?: SumbleJobInput | null;
	/** Absent when the input entry didn't match a Sumble job. */
	job_id?: number | null;
	/** Link to the job posting's Sumble page. */
	sumble_url?: string | null;
	/** The requested job attributes; absent when none are requested. */
	attributes?: SumbleJobAttributes | null;
	/** Scored hiring managers / team members for the job. Present (possibly empty) when `select.related_people` is requested and the job matched; absent otherwise. */
	related_people?: Array<SumbleRelatedPersonRow> | null;
};

export type SumbleJobTeam = {
	team_id?: number | null;
	name?: string | null;
	slug?: string | null;
	/** Link to the team's Sumble page. */
	sumble_url?: string | null;
};

export type SumbleJobTechnology = {
	name?: string | null;
	slug?: string | null;
	/** True when the posting indicates the technology is used by the team, not merely mentioned. */
	used?: boolean | null;
	/** The posting organization's jobs page filtered to this technology. */
	sumble_url?: string | null;
};

export type SumbleLocationDetails = {
	/** Use this code exactly as given in hq_location filters. Country, state, and city codes also work in country filters. Region codes work only in hq_location. For a country filter, pass the region and any returned subregions as parent to get country codes. */
	code?: string | null;
	name?: string | null;
	type?: string | null;
	/** Ancestor names, outermost first. For Austin, ['United States', 'Texas']. Empty for regions and countries. */
	path?: Array<string> | null;
	/** Whether this location has children you can list with parent. */
	expandable?: boolean | null;
	/** Organizations headquartered in this location. */
	orgs_count?: number | null;
	/** Job posts located in this location. */
	jobs_count?: number | null;
	/** People located in this location. */
	people_count?: number | null;
};

export type SumbleLookupProjectsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	matched_count?: number | null;
	/** One match per input project. When `file` is present, the file contains these rows instead of including them inline. */
	results?: Array<SumbleAppSchemasPaidApiProjectsLookupProjectsResponseLookupResult> | null;
};

export type SumbleLookupTechnologiesResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	matched_count?: number | null;
	/** One match per input technology. When `file` is present, the file contains these rows instead of including them inline. */
	results?: Array<SumbleAppSchemasPaidApiTechnologiesLookupTechnologiesResponseLookupResult> | null;
};

export type SumbleLookupTechnologyCategoriesResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	matched_count?: number | null;
	/** One match per input category. When `file` is present, the file contains these rows instead of including them inline. */
	results?: Array<SumbleAppSchemasPaidApiTechnologiesLookupTechnologyCategoriesResponseLookupResult> | null;
};

export type SumbleLookupTitlesResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	matched_count?: number | null;
	/** One classification per input title. When `file` is present, the file contains these rows instead of including them inline. */
	results?: Array<SumbleAppSchemasPaidApiJobsLookupTitlesResponseLookupResult> | null;
};

export type SumbleMatchOrganizationInput = {
	/** Organization name */
	name?: string | null;
	/** Organization website URL or domain */
	url?: string | null;
	/** Organization location (country name or code) */
	location?: string | null;
	/** Organization Id on Sumble. When set, the row identifies a Sumble org directly and bypasses matching; name/url/location are not required. */
	id?: number | null;
	/** Organization slug on Sumble. When set, the row identifies a Sumble org directly and bypasses matching; name/url/location are not required. */
	slug?: string | null;
};

export type SumbleNotRelevantReason = {
	/** The normalized reason selected for not marking a signal relevant. */
	reason?: string | null;
	/** Number of signals marked not relevant for this reason. */
	count?: number | null;
	/** Up to five most common context values for this reason, ordered by count. */
	top_values?: Array<SumbleNotRelevantReasonValue> | null;
};

export type SumbleNotRelevantReasonValue = {
	/** A context value supplied with the not-relevant reason. */
	value?: string | null;
	/** Number of not-relevant signals that included this context value. */
	count?: number | null;
};

export type SumbleOrganizationListOrganization = {
	id?: number | null;
	name?: string | null;
	slug?: string | null;
	sumble_url?: string | null;
	url?: string | null;
	employee_count?: number | null;
	account_status?: string | null;
	crm_url?: string | null;
};

export type SumbleOrganizationListResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	list_info?: SumbleOrganizationListSummary | null;
	/** Organization rows. Empty when `file` is present because the file contains these rows. */
	organizations?: Array<SumbleOrganizationListOrganization> | null;
};

export type SumbleOrganizationListSignalsResponse = {
	id?: number | null;
	include_in_signals?: boolean | null;
};

export type SumbleOrganizationListSummary = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
	organizations_count?: number | null;
	type?: SumbleOrganizationListType | null;
	read_only?: boolean | null;
	deletable?: boolean | null;
	deleted?: boolean | null;
	include_in_signals?: boolean | null;
};

export type SumbleOrganizationListType = string;

export type SumbleOrganizationListsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Saved organization lists. Empty when `file` is present because the file contains these rows. */
	organization_lists?: Array<SumbleOrganizationListSummary> | null;
};

export type SumbleOrganizationTechStackBusinessFunction = {
	business_function?: string | null;
	categories?: Array<SumbleOrganizationTechStackCategory> | null;
};

export type SumbleOrganizationTechStackCategory = {
	category_slug?: string | null;
	category_name?: string | null;
	category_name_full?: string | null;
	is_custom?: boolean | null;
	technologies?: Array<SumbleOrganizationTechStackTechnology> | null;
	evidence?: Array<SumbleOrganizationTechStackEvidenceItem> | null;
};

/** One confirmed-used technology detected in a category, with the number of job posts that confirm it (not merely mention it) is actually in use. This is the full, unfiltered list for the category — a superset of `OrganizationTechStackCategory.technologies`, which is trimmed to the top-tier… */
export type SumbleOrganizationTechStackEvidenceItem = {
	name?: string | null;
	job_post_used_count?: number | null;
};

export type SumbleOrganizationTechStackResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	organization_id?: number | null;
	organization_slug?: string | null;
	/** The confirmed-used tech stack. Empty when `file` is present because the file contains these rows. */
	business_functions?: Array<SumbleOrganizationTechStackBusinessFunction> | null;
};

/** A confirmed-used ("primary") technology within a category. */
export type SumbleOrganizationTechStackTechnology = {
	name?: string | null;
	slug?: string | null;
	job_post_used_count?: number | null;
	domain?: string | null;
};

export type SumblePersonAttributes = {
	name?: string | null;
	/** Revealed work email (match mode only). The first successful reveal per person costs 10 credits; repeat reveals while active are free. */
	email?: string | null;
	/** Revealed phone number (match mode only). The first successful reveal per person costs 80 credits; repeat reveals while active are free. */
	phone?: string | null;
	linkedin_url?: string | null;
	job_title?: string | null;
	job_function?: string | null;
	job_level?: string | null;
	location?: string | null;
	country?: string | null;
	current_employer?: SumbleCurrentEmployer | null;
	/** Technologies from the skills on the person's LinkedIn profile, normalized to Sumble's technology catalog. The slug can be used in `filter.query` (technology EQ '<slug>'). Empty when none of the profile's skills map to a known technology. */
	technologies?: Array<SumblePersonTechnology> | null;
	/** The person's LinkedIn-style role history, newest first. Each role's `employer` is shaped like `current_employer`, with the Sumble organization id and link filled in when Sumble knows the organization. At most 200 people per match-mode request. Empty when the profile lists no roles. */
	experience?: Array<SumblePersonExperienceRole> | null;
	/** The person's profile summary ('About' section), as they wrote it. At most 200 people per match-mode request. Null when the profile has none. */
	summary?: string | null;
	/** How well the person matches your ideal customer profile (ICP), 0-100, with a per-feature breakdown. Priced like other paid attributes. Filter mode only; selecting it explicitly requires the filter to resolve to exactly one organization and an ICP configured for your account (`attributes: "all"`… */
	person_score?: SumblePersonScore | null;
};

/** One role from the person's LinkedIn-style experience history. */
export type SumblePersonExperienceRole = {
	title?: string | null;
	/** Role start month, YYYY-MM. */
	start_date?: string | null;
	/** Role end month, YYYY-MM; null for a current role. */
	end_date?: string | null;
	/** Role length as shown on the profile, e.g. '2 years 3 months'. */
	duration?: string | null;
	location?: string | null;
	/** The person's own description of the role, when they wrote one. */
	description?: string | null;
	employer?: SumbleExperienceEmployer | null;
};

/** One person to look up. Sumble tries the identifiers in this order and stops at the first that finds the person: `person_id`, then `linkedin_url`, then `name` with `company_name` or `company_domain`, then `email`. A `person_id` that finds nobody leaves the entry unmatched. */
export type SumblePersonInput = {
	/** Person id on Sumble. When set, it identifies the person directly and every other field is ignored. */
	person_id?: number | null;
	/** LinkedIn profile URL of the person, e.g. 'https://www.linkedin.com/in/<slug>'. Tried after `person_id`. A URL that is not a profile URL, or that Sumble doesn't know, falls through to `name` with a company. */
	linkedin_url?: string | null;
	/** Full name of the person. With `company_name` or `company_domain` it identifies the person: Sumble searches its people by name, company and `job_title`, and accepts a result only when its name agrees and, unless it is the exact top result, its employer shares a word with the company given. Tried… */
	name?: string | null;
	/** Name of the person's employer, used with `name`. When `company_domain` is also given and resolves to an organization, a result at either company is accepted. */
	company_name?: string | null;
	/** Web domain or website URL of the person's employer, e.g. 'acme.com', used with `name`. Sumble resolves it to an organization and searches with that organization's name. A domain Sumble can't resolve falls back to `company_name`, or leaves the entry unmatched without one. */
	company_domain?: string | null;
	/** The person's job title, used with `name` and a company to rank search results. Not an identifier on its own. */
	job_title?: string | null;
	/** Work email of the person, resolved via reverse enrichment. Costs 20 extra credits when it resolves to a returned person; emails that don't resolve come back unmatched, free. Tried last, and only for entries without `person_id` or `linkedin_url`, so an entry whose name and company found nobody… */
	email?: string | null;
};

export type SumblePersonRow = {
	/** The input entry this row corresponds to (list mode only). */
	input?: SumblePersonInput | null;
	/** Absent when the input entry didn't resolve to a person. */
	person_id?: number | null;
	/** Link to the person's Sumble profile page. */
	sumble_url?: string | null;
	/** The requested person-level attributes; absent when none resolve. */
	attributes?: SumblePersonAttributes | null;
	/** Requested related people (match mode with `select.related_people`). */
	related_people?: SumbleRelatedPeopleResult | null;
};

export type SumblePersonScore = {
	/** How well the person matches your ideal customer profile (ICP), 0-100. Sum of the three contributions below. */
	value?: number | null;
	/** Points from technologies the person uses that match your ICP. */
	skill_contribution?: number | null;
	/** Points from the person's job function matching your ICP. */
	job_function_contribution?: number | null;
	/** Points from the person's job level (seniority). */
	seniority_contribution?: number | null;
	/** The matched technologies and job functions behind the skill and job-function contributions, highest contribution first. */
	matched_features?: Array<SumblePersonScoreFeature> | null;
};

export type SumblePersonScoreFeature = {
	name?: string | null;
	slug?: string | null;
	match_type?: string | null;
	/** Points of the 0-100 score attributable to this feature. */
	contribution?: number | null;
};

export type SumblePersonTechnology = {
	name?: string | null;
	slug?: string | null;
};

export type SumblePrioritySignal = {
	id?: number | null;
	url?: string | null;
	headline?: string | null;
	content?: string | null;
	date?: string | null;
	signal_ids?: Array<number> | null;
	organization_ids?: Array<number> | null;
	person_ids?: Array<number> | null;
	job_post_ids?: Array<number> | null;
	/** Your relevance feedback on this priority signal: true (relevant), false (not relevant), or no feedback. When no feedback exists, the REST API omits this field and MCP returns it as null. Update it with the Update Priority Signal Relevance endpoint. */
	is_relevant?: boolean | null;
	/** Your written feedback on why this priority signal was or wasn't relevant. When there is none, the REST API omits this field and MCP returns it as null. Update it with the Update Priority Signal Feedback endpoint. */
	feedback?: string | null;
};

export type SumblePrioritySignalFeedbackResponse = {
	id?: number | null;
	feedback?: string | null;
};

export type SumblePrioritySignalRelevanceResponse = {
	id?: number | null;
	is_relevant?: boolean | null;
};

export type SumblePrioritySignalsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Matching priority signals. Empty when `file` is present because the file contains these rows. */
	priority_signals?: Array<SumblePrioritySignal> | null;
};

export type SumbleProjectDetails = {
	id?: number | null;
	slug?: string | null;
	name?: string | null;
};

export type SumbleRelatedPeopleResult = {
	/** Inferred managers; present only when requested. */
	managers?: Array<SumbleRelatedPersonRow> | null;
	/** Inferred direct reports; present only when requested. */
	direct_reports?: Array<SumbleRelatedPersonRow> | null;
};

export type SumbleRelatedPersonConfidence = {
	/** How strongly this person relates to the source person (people endpoint) or job posting (jobs endpoint), 0-1. Sum of the five contributions below. Measures similarity on shared features (technologies, job functions, teams, locations, job titles) — unrelated to the ICP-based `person_score` attribute. */
	score?: number | null;
	/** Share from technologies shared with the source. */
	technology_contribution?: number | null;
	/** Share from matching job functions. */
	job_function_contribution?: number | null;
	/** Share from shared teams. */
	team_contribution?: number | null;
	/** Share from matching locations. */
	location_contribution?: number | null;
	/** Share from semantic similarity between job titles. */
	title_similarity_contribution?: number | null;
	/** The specific matched features behind the contributions, highest contribution first. */
	matched_features?: Array<SumbleRelatedPersonConfidenceFeature> | null;
};

export type SumbleRelatedPersonConfidenceFeature = {
	match_type?: string | null;
	/** The matched feature's name; for title_similarity, the related person's own job title. */
	name?: string | null;
	/** Null for location and title_similarity matches. */
	slug?: string | null;
	/** Share of the confidence score attributable to this feature. */
	contribution?: number | null;
};

export type SumbleRelatedPersonRow = {
	person_id?: number | null;
	/** Link to the person's Sumble profile page. */
	sumble_url?: string | null;
	/** Why this person was returned: confidence score (0-1) with per-category and per-feature breakdowns. Present when the `confidence` attribute is requested. Not the ICP-based `person_score`. */
	confidence?: SumbleRelatedPersonConfidence | null;
	/** The requested person-level attributes; absent when none resolve. */
	attributes?: SumblePersonAttributes | null;
};

export type SumbleRenameOrganizationListResponse = {
	id?: number | null;
	name?: string | null;
	url?: string | null;
};

export type SumbleResultRow = {
	input?: SumbleMatchOrganizationInput | null;
	attributes?: SumbleAttributes | null;
	entities?: Array<SumbleEntityResult> | null;
};

/** One document a revenue figure or growth rate comes from: a filing, a register entry, or the page where the company stated the figure publicly. */
export type SumbleRevenueSourceFiling = {
	/** What the figure is used for. In `revenue_sources`: 'fiscal_year', 'year_to_date', 'prior_year_to_date', 'quarter', or 'statement' for an ARR or run rate the company stated publicly. In `revenue_growth_sources`: 'current' and 'prior' for the two figures compared, or 'stated' for a growth rate the… */
	role?: string | null;
	/** 'annual', 'quarterly', 'ytd' (year to date), or 'arr' for an ARR or run rate the company stated publicly. */
	period_type?: string | null;
	fiscal_year?: number | null;
	/** Fiscal period label, such as 'FY' or 'Q3'. A label ending in '+' ('FY+', 'ARR+', 'RR+') marks a floor: revenue was at least this `revenue`. */
	fiscal_period?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	/** Revenue for the period, in whole units of `revenue_currency`. */
	revenue?: number | null;
	/** Kind of filing, such as the SEC form ('10-K', '10-Q', '10-K/A'), 'ESEF' for a European annual report or '990' for a US nonprofit's return. */
	document_type?: string | null;
	/** Date the filing was published. Null for most ESEF reports. */
	filed_on?: string | null;
	/** Link to the document. Cite it when reporting the figure. */
	url?: string | null;
	/** For a figure the company stated publicly (`revenue_source` 'searched_revenue'), the sentence it was read from at `url`. Quote it as the proof when citing the figure. Null for a filing. */
	quote?: string | null;
	/** The growth rate `quote` states, as a fraction (0.12 = 12%). Null when the sentence states none. */
	stated_growth?: number | null;
};

export type SumbleSearchDocumentationResponse = {
	results?: Array<SumbleDocumentationSearchResult> | null;
};

export type SumbleSearchEventsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Whether your ICP names a persona or a technology. Without one, `relevance` order falls back to start date, soonest first for upcoming events and latest first otherwise, and people's `relevance` is null. */
	has_icp?: boolean | null;
	/** Events matching the filter, across all pages. */
	total?: number | null;
	/** Each with up to 2 of the matching people, best fit to your ICP first, and up to 2 of the matching sponsors. Get the rest from `POST /events/{event_id}`. */
	events?: Array<SumbleEvent> | null;
};

export type SumbleSearchSignalsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Matching signals. Empty when `file` is present because the file contains these rows. */
	signals?: Array<SumbleSignal> | null;
};

export type SumbleSetOrganizationListDeletedResponse = {
	id?: number | null;
	deleted?: boolean | null;
};

export type SumbleSignal = {
	signal_id?: number | null;
	title?: string | null;
	subtitle?: string | null;
	explanation?: string | null;
	sales_angle?: string | null;
	date?: string | null;
	/** Link to this signal in Sumble. */
	sumble_url?: string | null;
	display_type?: string | null;
	type?: string | null;
	matched_technologies?: Array<SumbleSignalTechnology> | null;
	organization_name?: string | null;
	organization_id?: number | null;
	job_post_id?: number | null;
	person_id?: number | null;
	/** Primary link for the person this signal is about: their Sumble profile page. Prefer it over `linkedin_url` when linking them. Present only when the signal names a person. */
	person_sumble_url?: string | null;
	/** Secondary link: the LinkedIn profile of the person this signal is about. Use `person_sumble_url` as the primary link. */
	linkedin_url?: string | null;
	location?: string | null;
	job_function?: string | null;
	priority?: string | null;
	/** The `id` of the signal config that generated this signal. Returned only when that config is visible to your account; pass it to List Signal Configs to read the full definition. */
	signal_config_id?: number | null;
	/** Display name of the signal config that generated this signal. This remains available as explanation context even when the full config is not visible to your account. */
	signal_config_name?: string | null;
	suggested_contacts?: SumbleSuggestedContacts | null;
	/** CRM relationship between the signal's organization and the calling account: 'customer' (a customer account in the calling account's CRM), 'prospect' (tracked in CRM but not a customer), or 'not_in_crm' (no CRM record). Only populated when the calling account has a linked CRM seat (Salesforce or… */
	account_status?: string | null;
};

/** One signal config, as the owning user sees it in the web app. */
export type SumbleSignalConfig = {
	/** The signal config's ID. Matches `signal_config_id` on the signals it generates. */
	id?: number | null;
	/** The config's display name, as shown in the web app. */
	name?: string | null;
	/** Stable slug identifying the config. */
	slug?: string | null;
	/** The kind of event this config watches for. Matches the `type` field on the signals it generates. */
	type?: string | null;
	/** Priority stamped on every signal this config generates. Matches the `priority` field on those signals. */
	priority?: string | null;
	/** Who the config belongs to: 'user' (yours alone), 'customer' (shared across your Sumble Enterprise account), or 'domain' (shared across everyone at your email domain). Only 'user' configs are yours to change. */
	scope?: string | null;
	/** Web app URL for this config's settings page. For deleted configs, whose settings page no longer exists, the REST API omits this field and MCP returns it as null. */
	sumble_url?: string | null;
	/** Whether the config has been deleted. Deleted configs are returned only for explicit `signal_config_ids` lookups. */
	deleted?: boolean | null;
	/** The config's position in the web app's signal settings list. */
	sort_order?: number | null;
	/** Lookback window, in days, over which the config evaluates matching activity. */
	days?: number | null;
	/** Job level the config restricts people-movement matches to. */
	job_level?: string | null;
	/** Free-text sales play attached to the config, shown with its signals. */
	sales_play?: string | null;
	/** For trend configs, whether it watches for an increasing (true) or decreasing (false) trend. */
	increasing?: boolean | null;
	/** How the config selects matches: 'advanced_query' (see `advanced_query`) or 'customer_people' (tracked people from your CRM). */
	filter_by?: string | null;
	/** Additional people filter applied to people-movement configs. */
	people_filter?: string | null;
	/** The config's advanced query: the filter tree deciding which organizations, technologies, job functions, and other attributes match. */
	advanced_query?: SumbleAdvancedQuery | null;
	/** How many signals this config produced in the last 7 days -- a good proxy for how much of the feed it drives. Counted the same way the web app counts it: for a 'user'-scoped config, signals delivered to you; for a shared ('customer' or 'domain') config, every signal the config generated. */
	signal_count_7d?: number | null;
};

export type SumbleSignalConfigHealth = {
	/** The signal config's ID. */
	id?: number | null;
	/** The config's display name, as shown in the web app. */
	name?: string | null;
	/** Stable slug identifying the config. */
	slug?: string | null;
	/** The kind of event this config watches for. */
	type?: string | null;
	/** Priority stamped on signals generated by this config. */
	priority?: string | null;
	/** Who owns the config: user, customer, or domain. */
	scope?: string | null;
	/** The config's position in the web app's signal settings list. */
	sort_order?: number | null;
	/** Web app URL for this config's settings page. */
	sumble_url?: string | null;
	/** Signals delivered to the audience during the requested period. */
	delivered?: number | null;
	/** Delivered signals that were clicked, favorited, or marked relevant or not relevant. */
	clicked?: number | null;
	/** Delivered signals with a positive interaction, such as a click, favorite, or relevant mark, and no not-relevant mark. */
	positive?: number | null;
	/** Delivered signals marked not relevant. */
	not_relevant?: number | null;
	/** Delivered signals marked with the 'Not my account' reason. */
	not_my_account?: number | null;
	/** Number of distinct users who received signals from this config. */
	recipients?: number | null;
	/** Clicked signals divided by delivered signals, rounded to three decimals. */
	click_rate?: number | null;
	/** Positive signals divided by delivered signals, rounded to three decimals. */
	positive_rate?: number | null;
	/** Not-relevant signals divided by delivered signals, rounded to three decimals. */
	not_relevant_rate?: number | null;
	/** This config's deliveries divided by all returned configs' deliveries, rounded to three decimals. */
	share_of_feed?: number | null;
	/** Deliveries per week, oldest first. The final value is the most recent seven days. */
	weekly_delivered?: Array<number> | null;
	/** Number of weeks with no deliveries. */
	zero_signal_weeks?: number | null;
	/** Reasons given for marking signals not relevant, with their most common context values. */
	not_relevant_reasons?: Array<SumbleNotRelevantReason> | null;
};

export type SumbleSignalConfigHealthResponse = {
	/** Number of weeks included in each config's delivery history. */
	weeks?: number | null;
	/** 'self' means metrics cover only signals delivered to you. 'customer' means they are aggregated across your customer's users. */
	audience?: string | null;
	/** Health metrics for each signal config visible to the audience. */
	signal_configs?: Array<SumbleSignalConfigHealth> | null;
	/** Explains when no signal configs are visible. Otherwise the REST API omits this field and MCP returns it as null. */
	message?: string | null;
};

export type SumbleSignalConfigsResponse = {
	/** Matching signal configs. Empty when `file` is present because the file contains these rows. */
	signal_configs?: Array<SumbleSignalConfig> | null;
	/** Explains when the account has no signal configs or a requested `signal_config_ids` value is not visible. Otherwise the REST API omits this field and MCP returns it as null. */
	message?: string | null;
};

export type SumbleSignalTechnology = {
	name?: string | null;
	slug?: string | null;
	label?: string | null;
};

export type SumbleSignalsResponse = {
	id?: string | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	/** Organization signals. Empty when `file` is present because the file contains these rows. */
	signals?: Array<SumbleSignal> | null;
};

export type SumbleSuggestedContact = {
	person_id?: number | null;
	name?: string | null;
	title?: string | null;
	/** Primary link for this person: their Sumble profile page. Prefer it over `linkedin_url` when linking them. */
	sumble_url?: string | null;
	/** Secondary link: the person's LinkedIn profile. Use `sumble_url` as the primary link. */
	linkedin_url?: string | null;
	score?: number | null;
};

export type SumbleSuggestedContacts = {
	people?: Array<SumbleSuggestedContact> | null;
	sumble_url?: string | null;
};

export type SumbleSupportRequestResponse = {
	message?: string | null;
};

export type SumbleTeamAttributes = {
	organization?: SumbleTeamOrganization | null;
	/** Parent-team chain from the root to this team. */
	breadcrumbs?: Array<SumbleTeamBreadcrumb> | null;
	jobs_count?: number | null;
	/** Technologies the team uses, aggregated from its job postings (all-time). */
	technology_list?: Array<SumbleTeamTechnology> | null;
	/** Job functions the team hires for, aggregated from its job postings (all-time). */
	job_function_list?: Array<SumbleTeamJobFunction> | null;
	/** Locations where the team operates, derived from its job postings (all-time). */
	location_list?: Array<SumbleTeamLocation> | null;
	/** Earliest job posting mentioning the team. */
	first_activity?: string | null;
	/** Latest job posting mentioning the team. */
	last_activity?: string | null;
	/** Sumble team score against your ICP, 0-100. Returned only when an ICP is configured for your account (`attributes: "all"` skips it otherwise instead of erroring). */
	score?: SumbleTeamScore | null;
};

export type SumbleTeamBreadcrumb = {
	team_id?: number | null;
	name?: string | null;
	slug?: string | null;
	/** Link to the ancestor team's Sumble page. */
	sumble_url?: string | null;
};

export type SumbleTeamJobFunction = {
	name?: string | null;
	slug?: string | null;
	/** Job postings hiring for this job function for the team. */
	jobs_count?: number | null;
};

export type SumbleTeamJobPostRow = {
	job_id?: number | null;
	/** Link to the job posting's Sumble page. */
	sumble_url?: string | null;
	/** The requested job components; absent when none are requested. */
	attributes?: SumbleJobAttributes | null;
};

export type SumbleTeamLocation = {
	name?: string | null;
	/** Job postings for the team in this location. */
	jobs_count?: number | null;
};

export type SumbleTeamMembershipConfidence = {
	/** How strongly this person relates to the team, based on shared team, job-function, technology, location and title-embedding signals. Unrelated to the ICP-based team `score` attribute. */
	score?: number | null;
	/** The specific matched features behind the score. */
	matched_features?: Array<SumbleTeamMembershipFeature> | null;
};

export type SumbleTeamMembershipFeature = {
	match_type?: string | null;
	name?: string | null;
	slug?: string | null;
	is_parent?: boolean | null;
	/** Share of the match score attributable to this feature. */
	score?: number | null;
};

export type SumbleTeamOrganization = {
	organization_id?: number | null;
	name?: string | null;
	/** Link to the organization's Sumble profile page. */
	sumble_url?: string | null;
};

export type SumbleTeamRelatedPersonRow = {
	person_id?: number | null;
	/** Link to the person's Sumble profile page. */
	sumble_url?: string | null;
	/** Why this person was returned: person-team match score with a per-feature breakdown. Present when the `confidence` attribute is requested. */
	confidence?: SumbleTeamMembershipConfidence | null;
	/** The requested person-level attributes; absent when none resolve. */
	attributes?: SumblePersonAttributes | null;
};

export type SumbleTeamResultRow = {
	/** The input team id this row corresponds to (list mode only). */
	input?: number | null;
	/** Absent when the input id didn't match a Sumble team. */
	team_id?: number | null;
	name?: string | null;
	/** Link to the team's Sumble page. */
	sumble_url?: string | null;
	/** The requested team attributes; absent when none are requested. */
	attributes?: SumbleTeamAttributes | null;
	/** People associated with the team. Present (possibly empty) when `select.related_people` is requested and the team matched; absent otherwise. */
	related_people?: Array<SumbleTeamRelatedPersonRow> | null;
	/** Job postings mentioning the team. Present (possibly empty) when `select.job_posts` is requested and the team matched; absent otherwise. */
	job_posts?: Array<SumbleTeamJobPostRow> | null;
};

export type SumbleTeamScore = {
	/** How well the team matches your ideal customer profile (ICP), 0-100. */
	value?: number | null;
	/** Qualitative fit bucket (e.g. 'Great', 'Good', 'Possible'). */
	fit?: string | null;
	/** The matched features behind the score, highest contribution first. */
	components?: Array<SumbleTeamScoreComponent> | null;
};

export type SumbleTeamScoreComponent = {
	name?: string | null;
	slug?: string | null;
	match_type?: string | null;
	/** Points of the 0-100 score attributable to this feature. */
	contribution?: number | null;
};

export type SumbleTeamTechnology = {
	name?: string | null;
	slug?: string | null;
	/** True when the team's postings indicate the technology is used, not merely mentioned. */
	used?: boolean | null;
	/** Job postings mentioning this technology for the team. */
	jobs_count?: number | null;
};

export type SumbleTechCategory = {
	slug?: string | null;
	name?: string | null;
	name_short?: string | null;
};

export type SumbleTechnology = {
	id?: number | null;
	slug?: string | null;
	name?: string | null;
};

export type SumbleAppSchemasPaidApiJobsLookupTitlesResponseJobFunction = {
	id?: number | null;
	slug?: string | null;
	name?: string | null;
};

export type SumbleAppSchemasPaidApiJobsLookupTitlesResponseJobLevel = {
	id?: number | null;
	name?: string | null;
	level_rank?: number | null;
};

export type SumbleAppSchemasPaidApiJobsLookupTitlesResponseLookupResult = {
	input?: string | null;
	job_function?: SumbleAppSchemasPaidApiJobsLookupTitlesResponseJobFunction | null;
	job_level?: SumbleAppSchemasPaidApiJobsLookupTitlesResponseJobLevel | null;
};

export type SumbleAppSchemasPaidApiJobsUnifiedJobFunction = {
	name?: string | null;
	slug?: string | null;
	/** The posting organization's jobs page filtered to this job function. */
	sumble_url?: string | null;
};

export type SumbleAppSchemasPaidApiJobsUnifiedJobLevel = {
	name?: string | null;
};

export type SumbleAppSchemasPaidApiProjectsLookupProjectsResponseLookupResult =
	{
		input?: string | null;
		project?: SumbleProjectDetails | null;
	};

export type SumbleAppSchemasPaidApiTechnologiesGetTechnologiesResponseTechDetails =
	{
		slug?: string | null;
		name?: string | null;
		count?: number | null;
	};

export type SumbleAppSchemasPaidApiTechnologiesLookupTechnologiesResponseLookupResult =
	{
		input?: string | null;
		technology?: SumbleAppSchemasPaidApiTechnologiesLookupTechnologiesResponseTechDetails | null;
	};

export type SumbleAppSchemasPaidApiTechnologiesLookupTechnologiesResponseTechDetails =
	{
		id?: number | null;
		slug?: string | null;
		name?: string | null;
		categories?: Array<SumbleTechCategory> | null;
	};

export type SumbleAppSchemasPaidApiTechnologiesLookupTechnologyCategoriesResponseLookupResult =
	{
		input?: string | null;
		category?: SumbleCategoryDetails | null;
	};

export type SumbleOperationInputs = {
	'contactLists.addPeople': {
		list_id: number;
		people_ids: Array<number>;
	};
	'contactLists.create': {
		name: string;
	};
	'contactLists.get': {
		list_id: number;
	};
	'contactLists.list': Record<string, never>;
	'conversations.get': {
		conversation_id: string;
		message_offset?: number;
	};
	'conversations.list': {
		page?: number;
	};
	'documentation.search': {
		/** Words or a short question to search for. Uses BM25 and bag of words. */
		query: string;
		limit?: number;
	};
	'events.get': {
		event_id: number;
		filter?: SumbleEventPeopleFilterInput;
		/** Maximum number of people to return. 0 returns only the event and its sponsors, at no cost. */
		limit?: number;
		/** Number of people to skip. */
		offset?: number;
	};
	'events.search': {
		filter?: SumbleSearchEventsFilterInput;
		/** `relevance` puts events with the most people who fit your ICP first. `date` puts the soonest start first. */
		order_by_column?: 'relevance' | 'date';
		/** Reverses `order_by_column` when it differs from that column's own direction: DESC for `relevance`, ASC for `date`. */
		order_by_direction?: 'ASC' | 'DESC' | null;
		limit?: number;
		offset?: number;
	};
	'jobs.lookupTitles': {
		/** List of job titles to look up */
		titles: Array<string>;
	};
	'jobs.query': {
		/** List of jobs to enrich by id. One result row per entry, in input order. Mutually exclusive with `filter`. */
		jobs?: Array<SumbleJobInputInput> | null;
		/** Query selecting the jobs to return. Mutually exclusive with `jobs`. */
		filter?: SumbleJobsFilterInput | null;
		/** Dictates exactly which attributes are returned. */
		select: SumbleJobsSelectInput;
		/** Maximum number of jobs to return (filter mode only; ignored when `jobs` is provided). */
		limit?: number;
		/** Number of results to skip (filter mode only; ignored when `jobs` is provided). */
		offset?: number;
	};
	'locations.find': {
		/** Search country, state, and city names and aliases, such as 'austin'. Omit parent when using query. */
		query?: string | null;
		/** List children of a region, country, or state code, such as 'EMEA', 'US', or 'US:Texas'. Omit query when using parent. Omit both fields to list top-level regions and countries. Codes are case-sensitive. An unknown code or a city code returns a 400 error. */
		parent?: string | null;
	};
	'organizationLists.addOrganizations': {
		list_id: number;
		organization_ids?: Array<number>;
		organization_slugs?: Array<string>;
	};
	'organizationLists.create': {
		name: string;
	};
	'organizationLists.get': {
		list_id: number;
		include_deleted?: boolean;
	};
	'organizationLists.list': {
		include_deleted?: boolean;
	};
	'organizationLists.rename': {
		list_id: number;
		name: string;
	};
	'organizationLists.setDeleted': {
		list_id: number;
		deleted: boolean;
	};
	'organizationLists.setSignals': {
		list_id: number;
		include_in_signals: boolean;
	};
	'organizations.getIntelligenceBrief': {
		organization_id: number;
	};
	'organizations.getTechStack': {
		organization_id: number;
		/** Custom category slugs to add to the tech stack, such as custom:cloud. */
		custom_technology_categories?: Array<string> | null;
	};
	'organizations.listSignals': {
		organization_id: number;
		/** Technology slugs to filter signals by. Repeat this query parameter to filter by multiple technologies. Use POST /technologies/lookup to resolve technology names, slugs, or aliases to canonical slugs; use POST /technologies/find to search for matching technologies. */
		technology_slugs?: Array<string> | null;
	};
	'organizations.query': {
		/** List of organizations to resolve and enrich. Mutually exclusive with `filter`. */
		organizations?: Array<SumbleMatchOrganizationInputInput> | null;
		/** Advanced query selecting the organizations to return. Mutually exclusive with `organizations`. */
		filter?: SumbleQueryInput | null;
		/** Filter mode only: include organizations marked permanently closed (`status` = 'closed') in the results — they are excluded by default. Request the `status` / `status_reason` attributes to identify which results are closed. Not valid with `organizations` (direct lookups always resolve closed… */
		include_closed?: boolean;
		/** Dictates exactly which columns are returned. */
		select: SumbleSelectInput;
		/** Maximum number of results to return. */
		limit?: number;
		/** Number of results to skip. */
		offset?: number;
		/** Column to order by (filter mode only). Parameterized sorts (this endpoint only): `people_concentration` and `people_count_growth_1y` sort by the named job function's people metrics — the all-time fraction of the org's tracked people in it, and its current YoY people growth % (latest month vs.… */
		order_by_column?:
			| (
					| 'industry'
					| 'employee_count'
					| 'employee_count_int'
					| 'first_activity_time'
					| 'last_activity_time'
					| 'jobs_count'
					| 'teams_count'
					| 'people_count'
					| 'jobs_count_growth_6mo'
					| 'cloud_spend_estimate_millions_usd'
					| 'ai_token_spend_usd'
					| 'account_score'
					| 'people_concentration'
					| 'people_count_growth_1y'
					| 'job_post_concentration'
			  )
			| null;
		/** Direction to order by (filter mode only). */
		order_by_direction?: 'ASC' | 'DESC' | null;
		/** Job function whose people metrics drive the sort. Required with (and only valid with) `order_by_column="people_concentration"` or `order_by_column="people_count_growth_1y"`. */
		order_by_job_function?: string | null;
		/** Advanced query whose matching job posts form the sort numerator. Required with (and only valid with) `order_by_column="job_post_concentration"`. Allowed fields: technology, technology_category, job_function, project, job_level, country. Both the matching and total job counts are all-time. */
		order_by_advanced_query?: string | null;
		/** Filter mode only. Which evidence an organization may match the `filter` on. `any` (default) matches on either job posts or its employees' LinkedIn/Coresignal profiles: the skills they list, and where they are based. `job_post` restricts matches to job-post evidence only, so an org that matches… */
		match_source?: 'any' | 'job_post';
	};
	'people.enrich': {
		/** List of people to resolve and enrich. One result row per entry, in input order. Mutually exclusive with `filter`. */
		people?: Array<SumblePersonInputInput> | null;
		/** Organization scope and an advanced `query` or plain-language `search` to select people. Scope is optional with `search`. Mutually exclusive with `people`. */
		filter?: SumblePeopleFilterInput | null;
		/** Dictates exactly which attributes are returned. */
		select?: SumblePeopleSelectInput;
		/** Maximum number of people to return (filter mode only; ignored when `people` is provided). */
		limit?: number;
		/** Number of results to skip (filter mode only; ignored when `people` is provided). */
		offset?: number;
		/** Maximum people for the whole search, across pages. Only available with `filter.search`; defaults to `limit`. Set this before the first page and keep it unchanged when paging with `limit` and `offset`. */
		requested_total?: number | null;
		/** Column to order by (filter mode only): `start_date` (current role start), `job_level` (seniority rank), or `person_score`. `person_score` sorts people by how well they match your ideal customer profile (ICP) and includes — and charges for — the `person_score` attribute on every row; it requires… */
		order_by_column?: 'person_score' | 'start_date' | 'job_level' | null;
		/** Sort direction; DESC when omitted. */
		order_by_direction?: 'ASC' | 'DESC' | null;
		/** (v8 only) Id of a previously started async request (returned by the kickoff call). Provide this alone to poll for the status and result. */
		request_id?: string | null;
	};
	'projects.lookup': {
		/** List of project names or slugs to look up */
		projects: Array<string>;
	};
	'signals.getConfigHealth': {
		/** Number of weeks of delivery and engagement history to include. */
		weeks?: number;
	};
	'signals.listConfigs': {
		/** Filter criteria for the signal configs listing. */
		filter?: SumbleListSignalConfigsFilterInput;
	};
	'signals.search': {
		/** Filter criteria for signals search. */
		filter?: SumbleSearchSignalsFilterInput;
		/** Maximum number of signals to return. */
		limit?: number;
		/** Number of signals to skip. */
		offset?: number;
	};
	'signals.searchPriority': {
		/** Filter criteria for priority signals search. */
		filter?: SumbleSearchPrioritySignalsFilterInput;
		/** Maximum number of priority signals to return. */
		limit?: number;
		/** Number of priority signals to skip. */
		offset?: number;
	};
	'signals.setFeedback': {
		item_id: number;
		/** Why this priority signal was or wasn't relevant, in your own words. Replaces any earlier feedback. Pass null or an empty string to clear it. */
		feedback: string | null;
	};
	'signals.setRelevance': {
		item_id: number;
		/** Whether this priority signal is relevant (true) or not relevant (false). Pass null to clear previously-set feedback. */
		is_relevant: boolean | null;
	};
	'support.reportDataQuality': {
		message: string;
		url?: string | null;
		page_title?: string | null;
	};
	'support.submitRequest': {
		message: string;
		url?: string | null;
	};
	'teams.query': {
		/** List of Sumble team ids to retrieve and enrich. One result row per entry, in input order. Mutually exclusive with `filter`. */
		teams?: Array<number> | null;
		/** Query selecting the teams to return. Mutually exclusive with `teams`. */
		filter?: SumbleTeamsFilterInput | null;
		/** Dictates exactly which attributes are returned. */
		select: SumbleTeamsSelectInput;
		/** Maximum number of teams to return (filter mode only; ignored when `teams` is provided). */
		limit?: number;
		/** Number of results to skip (filter mode only; ignored when `teams` is provided). */
		offset?: number;
		/** Column to order by (filter mode only): `jobs_count`, `first_activity` or `last_activity`. Default: jobs_count. */
		order_by_column?:
			| 'jobs_count'
			| 'first_activity'
			| 'last_activity'
			| 'score'
			| null;
		/** Sort direction; DESC when omitted. */
		order_by_direction?: 'ASC' | 'DESC' | null;
	};
	'technologies.find': {
		query: string;
	};
	'technologies.lookup': {
		/** List of technology names, slugs, or aliases to look up */
		technologies: Array<string>;
	};
	'technologies.lookupCategories': {
		/** List of technology category slugs or names to look up */
		technology_categories: Array<string>;
	};
};

export type SumbleOperationOutputs = {
	'contactLists.addPeople': SumbleAddContactsResponse;
	'contactLists.create': SumbleCreateContactListResponse;
	'contactLists.get': SumbleContactListResponse;
	'contactLists.list': SumbleContactListsResponse;
	'conversations.get': SumbleConversationDetailResponse;
	'conversations.list': SumbleConversationListResponse;
	'documentation.search': SumbleSearchDocumentationResponse;
	'events.get': SumbleGetEventResponse;
	'events.search': SumbleSearchEventsResponse;
	'jobs.lookupTitles': SumbleLookupTitlesResponse;
	'jobs.query': SumbleEnrichJobsResponse;
	'locations.find': SumbleFindLocationsResponse;
	'organizationLists.addOrganizations': SumbleAddOrganizationsResponse;
	'organizationLists.create': SumbleCreateOrganizationListResponse;
	'organizationLists.get': SumbleOrganizationListResponse;
	'organizationLists.list': SumbleOrganizationListsResponse;
	'organizationLists.rename': SumbleRenameOrganizationListResponse;
	'organizationLists.setDeleted': SumbleSetOrganizationListDeletedResponse;
	'organizationLists.setSignals': SumbleOrganizationListSignalsResponse;
	'organizations.getIntelligenceBrief':
		| (SumbleIntelligenceBriefResponse | SumbleIntelligenceBriefPendingResponse)
		| SumbleIntelligenceBriefPendingResponse;
	'organizations.getTechStack': SumbleOrganizationTechStackResponse;
	'organizations.listSignals': SumbleSignalsResponse;
	'organizations.query': SumbleEnrichOrganizationsResponse;
	'people.enrich': SumbleEnrichPeopleResponse;
	'projects.lookup': SumbleLookupProjectsResponse;
	'signals.getConfigHealth': SumbleSignalConfigHealthResponse;
	'signals.listConfigs': SumbleSignalConfigsResponse;
	'signals.search': SumbleSearchSignalsResponse;
	'signals.searchPriority': SumblePrioritySignalsResponse;
	'signals.setFeedback': SumblePrioritySignalFeedbackResponse;
	'signals.setRelevance': SumblePrioritySignalRelevanceResponse;
	'support.reportDataQuality': SumbleSupportRequestResponse;
	'support.submitRequest': SumbleSupportRequestResponse;
	'teams.query': SumbleFindTeamsResponse;
	'technologies.find': SumbleGetTechnologiesResponse;
	'technologies.lookup': SumbleLookupTechnologiesResponse;
	'technologies.lookupCategories': SumbleLookupTechnologyCategoriesResponse;
};
