// Generated from Theirstack's OpenAPI spec (https://api.theirstack.com/openapi.json,
// fetched 2026-12-08); theirstack-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type TheirstackJsonValue =
	| null
	| boolean
	| number
	| string
	| TheirstackJsonValue[]
	| { [key: string]: TheirstackJsonValue | undefined };

export const THEIRSTACK_OPERATION_IDS = [
	'apiKeys.getMemberUsage',
	'apiKeys.listUsage',
	'appUrls.generate',
	'billing.getBalance',
	'catalog.listLocations',
	'companies.count',
	'companies.listBuyingIntents',
	'companies.listTechnologies',
	'companies.search',
	'companyLists.addByFilter',
	'companyLists.addToMany',
	'companyLists.create',
	'companyLists.delete',
	'companyLists.duplicate',
	'companyLists.get',
	'companyLists.list',
	'companyLists.listCompanies',
	'companyLists.removeCompanies',
	'companyLists.rename',
	'credits.getRevealsSummary',
	'credits.getUsageFacets',
	'credits.listUsage',
	'datasets.createCredentials',
	'datasets.list',
	'emailPreferences.get',
	'emailPreferences.update',
	'jobs.count',
	'jobs.search',
	'requests.count',
	'requests.getAnalytics',
	'requests.getFacetMetrics',
	'requests.list',
	'requests.listFacets',
	'savedSearches.archive',
	'savedSearches.create',
	'savedSearches.get',
	'savedSearches.list',
	'savedSearches.update',
	'webhookSubscriptions.archive',
	'webhookSubscriptions.create',
	'webhookSubscriptions.get',
	'webhookSubscriptions.getEventCount',
	'webhookSubscriptions.getTotalEventCount',
	'webhookSubscriptions.list',
	'webhookSubscriptions.listEventTypes',
	'webhookSubscriptions.listEvents',
	'webhookSubscriptions.retryEvents',
	'webhookSubscriptions.sendTest',
	'webhookSubscriptions.setStatus',
	'webhookSubscriptions.update',
] as const;

export type TheirstackOperationId = (typeof THEIRSTACK_OPERATION_IDS)[number];

export type TheirstackColumnSortCompanySearchInput = {
	/** Whether to order by descending or ascending values */
	desc?: boolean;
	/** Order the results by one of these fields. Use 'relevance' (recommended) for the fastest, automatically optimized sort based on your filters. */
	field:
		| 'relevance'
		| 'name'
		| 'num_jobs'
		| 'num_jobs_last_30_days'
		| 'num_jobs_found'
		| 'employee_count'
		| 'alexa_ranking'
		| 'founded_year'
		| 'annual_revenue_usd'
		| 'total_funding_usd'
		| 'last_funding_round_date'
		| 'confidence'
		| 'jobs'
		| 'first_date_found';
};

export type TheirstackColumnSortCompanyTechDetailsInput = {
	/** Whether to order by descending or ascending values */
	desc?: boolean;
	/** Order the results by some of these fields */
	field?:
		| 'jobs'
		| 'jobs_last_7_days'
		| 'jobs_last_30_days'
		| 'jobs_last_180_days'
		| 'last_date_found'
		| 'first_date_found'
		| 'relative_occurrence_within_category'
		| 'theirstack_score'
		| 'confidence'
		| null;
};

export type TheirstackColumnSortJobSearchInput = {
	/** Whether to order by descending or ascending values */
	desc?: boolean;
	/** Field to order by */
	field?:
		| 'date_posted'
		| 'discovered_at'
		| 'salary'
		| 'job_title'
		| 'company'
		| 'num_jobs';
};

export type TheirstackCommitmentInput =
	| 'full_time'
	| 'part_time'
	| 'temporary'
	| 'internship'
	| 'contract'
	| 'freelance'
	| 'co_founder'
	| 'apprenticeship'
	| 'seasonal'
	| 'volunteer'
	| 'other';

export type TheirstackCompanySearchFiltersInputInput = {
	/** Specify technology slugs to include detailed technology usage information for each company. The response will include a 'technologies_found' field containing metrics like confidence score, ranking, and job count for each specified technology. Note: If a technology is not listed for a company, it… */
	expand_technology_slugs?: Array<string>;
	/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default */
	order_by?: Array<TheirstackColumnSortCompanySearchInput>;
	/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
	company_name_or?: Array<string>;
	/** Only return companies that match these names exactly, case-insensitively. */
	company_name_case_insensitive_or?: Array<string>;
	/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
	company_id_or?: Array<string>;
	/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
	company_id_not?: Array<string>;
	/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
	company_domain_or?: Array<string>;
	/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
	company_domain_not?: Array<string>;
	/** Only return companies that don't match these names exactly, case-sensitively. */
	company_name_not?: Array<string>;
	/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
	company_name_partial_match_or?: Array<string>;
	/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
	company_name_partial_match_not?: Array<string>;
	/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
	company_linkedin_url_or?: Array<string>;
	/** Return companies that have any of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have a domain OR a linkedin_url set. */
	property_exists_or?: Array<'domain' | 'linkedin_url'>;
	/** Return companies that have all of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have both domain AND linkedin_url set. */
	property_exists_and?: Array<'domain' | 'linkedin_url'>;
	/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
	offset?: number;
	/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
	page?: number;
	/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
	limit?: number;
	/** Cursor for pagination */
	cursor?: string | null;
	/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
	company_description_pattern_or?: Array<string>;
	/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
	company_description_pattern_not?: Array<string>;
	/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
	company_description_pattern_accent_insensitive?: boolean | null;
	/** Minimum company revenue, in USD */
	min_revenue_usd?: number | null;
	/** Maximum company revenue, in USD */
	max_revenue_usd?: number | null;
	/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
	min_revenue_usd_or_null?: number | null;
	/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
	max_revenue_usd_or_null?: number | null;
	/** Minimum number of employees in a company */
	min_employee_count?: number | null;
	/** Maximum number of employees in a company */
	max_employee_count?: number | null;
	/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
	min_employee_count_or_null?: number | null;
	/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
	max_employee_count_or_null?: number | null;
	/** Minimum company funding, in USD */
	min_funding_usd?: number | null;
	/** Maximum company funding, in USD */
	max_funding_usd?: number | null;
	/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
	funding_stage_or?: Array<string>;
	/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
	industry_or?: Array<string>;
	/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
	industry_not?: Array<string>;
	/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_or?: Array<number>;
	/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_not?: Array<number>;
	/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
	industry_id_not_or_null?: Array<number>;
	/** Return companies that match any of these keywords */
	company_tags_or?: Array<string>;
	/** Filter by company type. */
	company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
	/** Investors of the company */
	company_investors_or?: Array<string>;
	/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
	company_investors_partial_match_or?: Array<string>;
	/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_or?: Array<string>;
	/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_and?: Array<string>;
	/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
	company_technology_slug_not?: Array<string>;
	/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_or?: Array<string>;
	/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_and?: Array<string>;
	/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_not?: Array<string>;
	/** Only return YC companies */
	only_yc_companies?: boolean | null;
	/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
	company_location_pattern_or?: Array<string>;
	/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_or?: Array<string>;
	/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not?: Array<string>;
	/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not_or_null?: Array<string>;
	/** Return companies that belong to any of the company lists passed here */
	company_list_id_or?: Array<number>;
	/** Return companies that don't belong to any of the company lists passed here */
	company_list_id_not?: Array<number>;
	/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
	company_crm_status_or?: Array<string>;
	/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
	company_crm_status_not?: Array<string>;
	/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
	company_linkedin_url_exists?: boolean | null;
	/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
	revealed_company_data?: boolean | null;
	/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
	company_revealed_layers_or?: Array<
		'profile' | 'technographics' | 'buying_intents'
	>;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_gte?: string | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_lte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_gte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_lte?: string | null;
	/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
	company_revealed_within_hours?: number | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
	company_not_revealed_within_hours?: number | null;
	/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_lte?: string | null;
	/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_gte?: string | null;
	/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
	include_total_results?: boolean;
	/** Filter companies by the jobs they have posted. Takes the job filters of the job search endpoint and requires a date filter (`posted_at_max_age_days`, `posted_at_min_age_days`, `posted_at_gte`, `posted_at_lte` or a `discovered_at_*` filter). Returns companies with at least one matching job, or at… */
	job_filters?: TheirstackJobFiltersInputInput | null;
	/** Minimum number of jobs matching `job_filters` a company must have to be returned (thresholds the `num_jobs_found` count). Requires `job_filters` with a date filter, so the count is always computed over the date-bounded set of matching jobs. */
	min_num_jobs_found?: number | null;
	/** Filter by technologies and buying intent topics detected for the company */
	tech_filters?: TheirstackKeywordFiltersInput | null;
};

export type TheirstackJobExportKeyInput = {
	neg_posted_at_timestamp: number;
	url_hashed: number;
	company_name_slug: string;
};

export type TheirstackJobFiltersInputInput = {
	/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
	job_title_or?: Array<string>;
	/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
	job_title_not?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
	job_title_pattern_and?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
	job_title_pattern_or?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
	job_title_pattern_not?: Array<string>;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
	job_country_code_or?: Array<string>;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
	job_country_code_not?: Array<string>;
	/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
	posted_at_max_age_days?: number | null;
	/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
	posted_at_min_age_days?: number | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_lte?: string | null;
	/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_max_age_days?: number | null;
	/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_min_age_days?: number | null;
	/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_gte?: string | null;
	/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_lte?: string | null;
	/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
	job_description_pattern_or?: Array<string>;
	/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
	job_description_pattern_not?: Array<string>;
	/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
	job_description_pattern_and?: Array<string>;
	/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
	job_description_pattern_is_case_insensitive?: boolean | null;
	/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
	job_description_contains_or?: Array<string>;
	/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
	job_description_contains_not?: Array<string>;
	/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
	job_description_pattern_case_sensitive_or?: Array<string>;
	/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
	remote?: boolean | null;
	/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
	workplace_types_or?: Array<TheirstackWorkplaceTypeInput> | null;
	/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
	only_jobs_with_reports_to?: boolean | null;
	/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
	reports_to_exists?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
	final_url_exists?: boolean | null;
	/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	only_jobs_with_hiring_managers?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	hiring_managers_exists?: boolean | null;
	/** Get jobs with these IDs only. */
	job_id_or?: Array<number>;
	/** Exclude jobs with these IDs. */
	job_id_not?: Array<number>;
	/** Internal export lookup keys for fetching a materialized job batch. */
	job_export_key_or?: Array<TheirstackJobExportKeyInput>;
	/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
	job_ids?: Array<number>;
	/** Will return jobs where the seniority is any of the ones passed here */
	job_seniority_or?: Array<
		'c_level' | 'staff' | 'senior' | 'junior' | 'mid_level'
	>;
	/** Minimum annual salary in USD. For example, 100000 means $100,000. */
	min_salary_usd?: number | null;
	/** Maximum annual salary in USD. For example, 150000 means $150,000. */
	max_salary_usd?: number | null;
	/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
	job_technology_slug_or?: Array<string>;
	/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_not?: Array<string>;
	/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_and?: Array<string>;
	/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_or?: Array<string>;
	/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_and?: Array<string>;
	/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_not?: Array<string>;
	/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
	job_location_pattern_or?: Array<string>;
	/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
	job_location_pattern_not?: Array<string>;
	/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
	job_location_or?: Array<TheirstackJobLocationFilterInput>;
	/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
	job_location_not?: Array<TheirstackJobLocationFilterInput>;
	/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_or?: Array<string>;
	/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_not?: Array<string>;
	/** Regex patterns to match job sources. Case-insensitive. */
	scraper_name_pattern_or?: Array<string>;
	/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
	easy_apply?: boolean | null;
	/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
	easy_apply_or_null?: boolean | null;
	/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
	employment_statuses_or?: Array<TheirstackCommitmentInput> | null;
	/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
	is_closed?: boolean | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
	closed_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
	closed_at_lte?: string | null;
	/** Return jobs that have any of these fields not null. For example, if you pass ['hiring_team'], it will only return jobs that have a hiring team set. */
	property_exists_or?: Array<
		'final_url' | 'hiring_team' | 'employment_statuses'
	>;
	/** Return jobs that have all of these fields not null. For example, if you pass ['hiring_team', 'final_url'], it will only return jobs that have both a hiring team and a final_url set. */
	property_exists_and?: Array<
		'final_url' | 'hiring_team' | 'employment_statuses'
	>;
};

export type TheirstackJobLocationFilterInput = {
	/** Filter by location id. You can discover all the locations from the locations catalog endpoint [GET /v0/catalog/locations](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_locations_v0) */
	id?: number | null;
};

export type TheirstackJobSearchFiltersInputInput = {
	/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
	order_by?: Array<TheirstackColumnSortJobSearchInput>;
	/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
	offset?: number;
	/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
	page?: number;
	/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
	limit?: number;
	/** Cursor for pagination */
	cursor?: string | null;
	/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
	job_title_or?: Array<string>;
	/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
	job_title_not?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
	job_title_pattern_and?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
	job_title_pattern_or?: Array<string>;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
	job_title_pattern_not?: Array<string>;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
	job_country_code_or?: Array<string>;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
	job_country_code_not?: Array<string>;
	/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
	posted_at_max_age_days?: number | null;
	/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
	posted_at_min_age_days?: number | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_lte?: string | null;
	/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_max_age_days?: number | null;
	/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_min_age_days?: number | null;
	/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_gte?: string | null;
	/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_lte?: string | null;
	/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
	job_description_pattern_or?: Array<string>;
	/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
	job_description_pattern_not?: Array<string>;
	/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
	job_description_pattern_and?: Array<string>;
	/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
	job_description_pattern_is_case_insensitive?: boolean | null;
	/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
	job_description_contains_or?: Array<string>;
	/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
	job_description_contains_not?: Array<string>;
	/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
	job_description_pattern_case_sensitive_or?: Array<string>;
	/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
	remote?: boolean | null;
	/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
	workplace_types_or?: Array<TheirstackWorkplaceTypeInput> | null;
	/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
	only_jobs_with_reports_to?: boolean | null;
	/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
	reports_to_exists?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
	final_url_exists?: boolean | null;
	/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	only_jobs_with_hiring_managers?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	hiring_managers_exists?: boolean | null;
	/** Get jobs with these IDs only. */
	job_id_or?: Array<number>;
	/** Exclude jobs with these IDs. */
	job_id_not?: Array<number>;
	/** Internal export lookup keys for fetching a materialized job batch. */
	job_export_key_or?: Array<TheirstackJobExportKeyInput>;
	/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
	job_ids?: Array<number>;
	/** Will return jobs where the seniority is any of the ones passed here */
	job_seniority_or?: Array<
		'c_level' | 'staff' | 'senior' | 'junior' | 'mid_level'
	>;
	/** Minimum annual salary in USD. For example, 100000 means $100,000. */
	min_salary_usd?: number | null;
	/** Maximum annual salary in USD. For example, 150000 means $150,000. */
	max_salary_usd?: number | null;
	/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
	job_technology_slug_or?: Array<string>;
	/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_not?: Array<string>;
	/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_and?: Array<string>;
	/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_or?: Array<string>;
	/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_and?: Array<string>;
	/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_not?: Array<string>;
	/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
	job_location_pattern_or?: Array<string>;
	/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
	job_location_pattern_not?: Array<string>;
	/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
	job_location_or?: Array<TheirstackJobLocationFilterInput>;
	/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
	job_location_not?: Array<TheirstackJobLocationFilterInput>;
	/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_or?: Array<string>;
	/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_not?: Array<string>;
	/** Regex patterns to match job sources. Case-insensitive. */
	scraper_name_pattern_or?: Array<string>;
	/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
	easy_apply?: boolean | null;
	/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
	easy_apply_or_null?: boolean | null;
	/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
	employment_statuses_or?: Array<TheirstackCommitmentInput> | null;
	/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
	is_closed?: boolean | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
	closed_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
	closed_at_lte?: string | null;
	/** Return jobs that have any of these fields not null. For example, if you pass ['final_url'], it will return jobs that have a final_url set. This field also supports chaining of fields. For example, if you pass ['company_object.domain', 'company_object.linkedin_url'], it will return jobs that have… */
	property_exists_or?: Array<
		| 'company_object.domain'
		| 'company_object.linkedin_url'
		| 'final_url'
		| 'hiring_team'
		| 'employment_statuses'
	>;
	/** Return jobs that have all of these fields not null. For example, if you pass ['company_object.domain', 'final_url'], it will only return jobs that have both a company domain and a final_url set. */
	property_exists_and?: Array<
		| 'company_object.domain'
		| 'company_object.linkedin_url'
		| 'final_url'
		| 'hiring_team'
		| 'employment_statuses'
	>;
	/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
	company_name_or?: Array<string>;
	/** Only return companies that match these names exactly, case-insensitively. */
	company_name_case_insensitive_or?: Array<string>;
	/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
	company_id_or?: Array<string>;
	/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
	company_id_not?: Array<string>;
	/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
	company_domain_or?: Array<string>;
	/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
	company_domain_not?: Array<string>;
	/** Only return companies that don't match these names exactly, case-sensitively. */
	company_name_not?: Array<string>;
	/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
	company_name_partial_match_or?: Array<string>;
	/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
	company_name_partial_match_not?: Array<string>;
	/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
	company_linkedin_url_or?: Array<string>;
	/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
	company_description_pattern_or?: Array<string>;
	/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
	company_description_pattern_not?: Array<string>;
	/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
	company_description_pattern_accent_insensitive?: boolean | null;
	/** Minimum company revenue, in USD */
	min_revenue_usd?: number | null;
	/** Maximum company revenue, in USD */
	max_revenue_usd?: number | null;
	/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
	min_revenue_usd_or_null?: number | null;
	/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
	max_revenue_usd_or_null?: number | null;
	/** Minimum number of employees in a company */
	min_employee_count?: number | null;
	/** Maximum number of employees in a company */
	max_employee_count?: number | null;
	/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
	min_employee_count_or_null?: number | null;
	/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
	max_employee_count_or_null?: number | null;
	/** Minimum company funding, in USD */
	min_funding_usd?: number | null;
	/** Maximum company funding, in USD */
	max_funding_usd?: number | null;
	/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
	funding_stage_or?: Array<string>;
	/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
	industry_or?: Array<string>;
	/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
	industry_not?: Array<string>;
	/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_or?: Array<number>;
	/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_not?: Array<number>;
	/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
	industry_id_not_or_null?: Array<number>;
	/** Return companies that match any of these keywords */
	company_tags_or?: Array<string>;
	/** Filter by company type. */
	company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
	/** Investors of the company */
	company_investors_or?: Array<string>;
	/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
	company_investors_partial_match_or?: Array<string>;
	/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_or?: Array<string>;
	/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_and?: Array<string>;
	/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
	company_technology_slug_not?: Array<string>;
	/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_or?: Array<string>;
	/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_and?: Array<string>;
	/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_not?: Array<string>;
	/** Only return YC companies */
	only_yc_companies?: boolean | null;
	/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
	company_location_pattern_or?: Array<string>;
	/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_or?: Array<string>;
	/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not?: Array<string>;
	/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not_or_null?: Array<string>;
	/** Return companies that belong to any of the company lists passed here */
	company_list_id_or?: Array<number>;
	/** Return companies that don't belong to any of the company lists passed here */
	company_list_id_not?: Array<number>;
	/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
	company_crm_status_or?: Array<string>;
	/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
	company_crm_status_not?: Array<string>;
	/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
	company_linkedin_url_exists?: boolean | null;
	/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
	revealed_company_data?: boolean | null;
	/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
	company_revealed_layers_or?: Array<
		'profile' | 'technographics' | 'buying_intents'
	>;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_gte?: string | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_lte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_gte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_lte?: string | null;
	/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
	company_revealed_within_hours?: number | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
	company_not_revealed_within_hours?: number | null;
	/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_lte?: string | null;
	/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_gte?: string | null;
	/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
	include_total_results?: boolean;
	/** Filter jobs by whether the caller's team holds them revealed now. `true` returns only the jobs revealed in the last 90 days; `false` returns only the ones it does not hold. Unlike `revealed_company_data`, which filters jobs by their company, this looks at the job itself. Only for accounts on one… */
	job_revealed?: boolean | null;
	/** Return only jobs the caller's team revealed at or after this ISO-8601 timestamp, including reveals that have expired, which cost a credit to see again. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only… */
	job_revealed_at_gte?: string | null;
	/** Return only jobs the caller's team revealed at or before this ISO-8601 timestamp. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only for accounts on one credit balance: on any other account it fails. A job… */
	job_revealed_at_lte?: string | null;
	/** Exclude jobs the caller's team revealed at or after this ISO-8601 timestamp. Combine with `job_not_revealed_at_lte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
	job_not_revealed_at_gte?: string | null;
	/** Exclude jobs the caller's team revealed at or before this ISO-8601 timestamp. Combine with `job_not_revealed_at_gte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
	job_not_revealed_at_lte?: string | null;
};

/** Filter by technologies and buying intent topics detected for a company. */
export type TheirstackKeywordFiltersInput = {
	/** Return companies that have mentioned any of these keywords (technologies or buying intent topics) in their jobs. Case sensitive. Pass slugs. Check out all keywords at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	keyword_slug_or?: Array<string>;
	/** Return companies that have mentioned any keyword from any of these categories in their jobs. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
	keyword_category_slug_or?: Array<string>;
	/** Return companies that have mentioned any keyword from any of these parent categories in their jobs. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
	keyword_parent_category_slug_or?: Array<string>;
	/** Deprecated: use `keyword_slug_or` instead. Will return companies that have mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. */
	technology_slug_or?: Array<string>;
	/** Deprecated: use `keyword_category_slug_or` instead. Will return companies that have mentioned any keyword from any of these categories in their jobs. Case sensitive. Pass slugs. */
	technology_category_slug_or?: Array<string>;
	/** Deprecated: use `keyword_parent_category_slug_or` instead. Will return companies that have mentioned any keyword from any of these parent categories in their jobs. Case sensitive. Pass slugs. */
	technology_parent_category_slug_or?: Array<string>;
	/** The rank measures how common a keyword (technology or buying intent topic) is within its category for a company. The keyword most mentioned among similar ones by a company has a rank of 1, the second 2, etc. Useful to keep only the primary technology or topic of each category. */
	max_rank?: number | null;
	/** Minimum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
	min_jobs?: number | null;
	/** Maximum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
	max_jobs?: number | null;
	/** Minimum value of relative_occurrence_within_category for each keyword (technology or buying intent topic). Higher values increase the probability that the company actually uses the technology or cares about the topic, because a higher share of the mentions within that category are of this keyword. */
	min_relative_occurrence?: number | null;
	/** Only return keywords (technologies or buying intent topics) where the first time they were found was after or on this date. Format: "YYYY-MM-DD" */
	first_date_found_gte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the first time they were found was before or on this date. Format: "YYYY-MM-DD" */
	first_date_found_lte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the last time they were found was after or on this date. Format: "YYYY-MM-DD" */
	last_date_found_gte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the last time they were found was before or on this date. Format: "YYYY-MM-DD" */
	last_date_found_lte?: string | null;
	/** Only return keywords (technologies or buying intent topics) detected with any of these confidence levels. Available values: "high", "medium", "low" */
	confidence_or?: Array<'low' | 'medium' | 'high'>;
};

export type TheirstackRequestCreditTypeInput = 'api' | 'ui';

export type TheirstackRequestSourceInput =
	| 'api'
	| 'app'
	| 'web'
	| 'mcp'
	| 'admin_mcp'
	| 'cli';

export type TheirstackRequestTypeInput = 'jobs' | 'companies' | 'technologies';

export type TheirstackSavedSearchTypeInput = 'companies' | 'jobs';

export type TheirstackUsageOriginInput =
	| TheirstackRequestSourceInput
	| 'unassigned'
	| 'webhook';

/** Dated version of the payloads a webhook receives. */
export type TheirstackWebhookApiVersionInput =
	| '2026-11-30'
	| '2026-12-01'
	| '2026-12-03';

export type TheirstackWebhookEventStatusInput =
	| 'IN_PROGRESS'
	| 'SUCCESS'
	| 'FAILED'
	| 'NOT_TRIGGERED';

export type TheirstackWebhookEventTypeInput =
	| 'job_new'
	| 'company_new'
	| 'job_closed';

export type TheirstackWebhookGroupByInput =
	| 'status'
	| 'webhook_id'
	| 'event_type';

export type TheirstackWorkplaceTypeInput = 'on_site' | 'hybrid' | 'remote';

/** One API key, with enough context to decide whether to revoke it. */
export type TheirstackApiKeyWithUsage = {
	id?: string | null;
	name?: string | null;
	created_by?: number | null;
	created_by_email?: string | null;
	created_at?: string | null;
	/** Last request made with this key, ever. Read from the key row, not from the request events, so it stays true for a key last used before event collection began. */
	last_used_at?: string | null;
	/** Requests made with this key inside the usage window. */
	calls_in_window?: number | null;
	/** One point per day of the window, oldest first, quiet days included as zeros so the series can be charted as-is. */
	daily_calls?: Array<TheirstackDailyCallCount> | null;
	/** False once the creator has been removed from the workspace. Such a key keeps working, and whoever left may still know its value, so the UI asks the team to replace it. */
	created_by_is_active_member?: boolean | null;
};

export type TheirstackAppUrlResponseV0 = {
	/** Full workspace-scoped URL into the TheirStack app */
	url?: string | null;
};

export type TheirstackBaseMetadata = {
	/** Total number of results */
	total_results?: number | null;
};

export type TheirstackBucketCredentials = {
	/** The access key id for the temporary credential */
	access_key_id?: string | null;
	/** The secret access key for the temporary credential */
	secret_access_key?: string | null;
	/** The session token for the temporary credential */
	session_token?: string | null;
	/** The expiration date of the temporary credential */
	expiration?: string | null;
	/** Storage configuration including bucket name and endpoint URL */
	storage?: TheirstackStorageConfig | null;
};

export type TheirstackColumnSortCompanySearch = {
	/** Whether to order by descending or ascending values */
	desc?: boolean | null;
	/** Order the results by one of these fields. Use 'relevance' (recommended) for the fastest, automatically optimized sort based on your filters. */
	field?: string | null;
};

export type TheirstackColumnSortJobSearch = {
	/** Whether to order by descending or ascending values */
	desc?: boolean | null;
	/** Field to order by */
	field?: string | null;
};

export type TheirstackCommitment = string;

export type TheirstackCompanyKeywordsResponse = {
	data?: Array<TheirstackKeywordFoundV1> | null;
	metadata?: TheirstackMetadata | null;
};

export type TheirstackCompanyList = {
	/** Name of the company list */
	name?: string | null;
	id?: number | null;
	created_at?: string | null;
	/** Whether the list can be deleted */
	deletable?: boolean | null;
	/** Number of companies in the list */
	companies_count?: number | null;
	/** User ID of the list owner */
	user_id?: number | null;
	/** Type of the list: MANUAL_CREATION, WEBHOOK_TRIGGERED, REVEALED_COMPANIES */
	type?: TheirstackCompanyListType | null;
	/** Webhook ID of the list */
	webhook_id?: number | null;
	/** CRM connection that keeps this list in sync (CUSTOMER_CRM_SYNC lists) */
	customer_crm_connection_id?: number | null;
};

export type TheirstackCompanyListItem = {
	company_name?: string | null;
	/** Date when the company was added to the list. */
	added_at?: string | null;
	/** Date when the company was revealed. */
	revealed_at?: string | null;
	/** Company */
	company_object?: TheirstackCompanyWithTechnologySlugs | null;
	/** What the team holds of the company now: its profile, tech stack (technographics) or buying intents. Only in the Companies seen list of an account with one credit balance; empty once every layer has expired. */
	revealed_layers?: Array<TheirstackUnlockLayer> | null;
	/** When the last layer the team holds stops being free to see and export again. Only in the Companies seen list of an account with one credit balance; null once it has expired. */
	free_until?: string | null;
};

/** Named for v1 so what this version promises can outlive a change to the schema. */
export type TheirstackCompanyListResponseV1 = {
	/** Name of the company list */
	name?: string | null;
	id?: number | null;
	created_at?: string | null;
	/** Whether the list can be deleted */
	deletable?: boolean | null;
	/** Number of companies in the list */
	companies_count?: number | null;
	/** User ID of the list owner */
	user_id?: number | null;
	/** Type of the list: MANUAL_CREATION, WEBHOOK_TRIGGERED, REVEALED_COMPANIES */
	type?: TheirstackCompanyListType | null;
	/** Webhook ID of the list */
	webhook_id?: number | null;
	/** CRM connection that keeps this list in sync (CUSTOMER_CRM_SYNC lists) */
	customer_crm_connection_id?: number | null;
};

export type TheirstackCompanyListType = string;

export type TheirstackCompanySearchFiltersOutput = {
	/** Specify technology slugs to include detailed technology usage information for each company. The response will include a 'technologies_found' field containing metrics like confidence score, ranking, and job count for each specified technology. Note: If a technology is not listed for a company, it… */
	expand_technology_slugs?: Array<string> | null;
	/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default */
	order_by?: Array<TheirstackColumnSortCompanySearch> | null;
	/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
	company_name_or?: Array<string> | null;
	/** Only return companies that match these names exactly, case-insensitively. */
	company_name_case_insensitive_or?: Array<string> | null;
	/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
	company_id_or?: Array<string> | null;
	/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
	company_id_not?: Array<string> | null;
	/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
	company_domain_or?: Array<string> | null;
	/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
	company_domain_not?: Array<string> | null;
	/** Only return companies that don't match these names exactly, case-sensitively. */
	company_name_not?: Array<string> | null;
	/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
	company_name_partial_match_or?: Array<string> | null;
	/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
	company_name_partial_match_not?: Array<string> | null;
	/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
	company_linkedin_url_or?: Array<string> | null;
	/** Return companies that have any of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have a domain OR a linkedin_url set. */
	property_exists_or?: Array<string> | null;
	/** Return companies that have all of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have both domain AND linkedin_url set. */
	property_exists_and?: Array<string> | null;
	/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
	offset?: number | null;
	/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
	page?: number | null;
	/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
	limit?: number | null;
	/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
	company_description_pattern_or?: Array<string> | null;
	/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
	company_description_pattern_not?: Array<string> | null;
	/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
	company_description_pattern_accent_insensitive?: boolean | null;
	/** Minimum company revenue, in USD */
	min_revenue_usd?: number | null;
	/** Maximum company revenue, in USD */
	max_revenue_usd?: number | null;
	/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
	min_revenue_usd_or_null?: number | null;
	/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
	max_revenue_usd_or_null?: number | null;
	/** Minimum number of employees in a company */
	min_employee_count?: number | null;
	/** Maximum number of employees in a company */
	max_employee_count?: number | null;
	/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
	min_employee_count_or_null?: number | null;
	/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
	max_employee_count_or_null?: number | null;
	/** Minimum company funding, in USD */
	min_funding_usd?: number | null;
	/** Maximum company funding, in USD */
	max_funding_usd?: number | null;
	/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
	funding_stage_or?: Array<string> | null;
	/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
	industry_or?: Array<string> | null;
	/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
	industry_not?: Array<string> | null;
	/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_or?: Array<number> | null;
	/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_not?: Array<number> | null;
	/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
	industry_id_not_or_null?: Array<number> | null;
	/** Return companies that match any of these keywords */
	company_tags_or?: Array<string> | null;
	/** Filter by company type. */
	company_type?: string | null;
	/** Investors of the company */
	company_investors_or?: Array<string> | null;
	/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
	company_investors_partial_match_or?: Array<string> | null;
	/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_or?: Array<string> | null;
	/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_and?: Array<string> | null;
	/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
	company_technology_slug_not?: Array<string> | null;
	/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_or?: Array<string> | null;
	/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_and?: Array<string> | null;
	/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_not?: Array<string> | null;
	/** Only return YC companies */
	only_yc_companies?: boolean | null;
	/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
	company_location_pattern_or?: Array<string> | null;
	/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_or?: Array<string> | null;
	/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not?: Array<string> | null;
	/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not_or_null?: Array<string> | null;
	/** Return companies that belong to any of the company lists passed here */
	company_list_id_or?: Array<number> | null;
	/** Return companies that don't belong to any of the company lists passed here */
	company_list_id_not?: Array<number> | null;
	/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
	company_crm_status_or?: Array<string> | null;
	/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
	company_crm_status_not?: Array<string> | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
	company_linkedin_url_exists?: boolean | null;
	/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
	revealed_company_data?: boolean | null;
	/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
	company_revealed_layers_or?: Array<string> | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_gte?: string | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_lte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_gte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_lte?: string | null;
	/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
	company_revealed_within_hours?: number | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
	company_not_revealed_within_hours?: number | null;
	/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_lte?: string | null;
	/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_gte?: string | null;
	/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
	include_total_results?: boolean | null;
	/** Filter companies by the jobs they have posted. Takes the job filters of the job search endpoint and requires a date filter (`posted_at_max_age_days`, `posted_at_min_age_days`, `posted_at_gte`, `posted_at_lte` or a `discovered_at_*` filter). Returns companies with at least one matching job, or at… */
	job_filters?: TheirstackJobFiltersOutput | null;
	/** Minimum number of jobs matching `job_filters` a company must have to be returned (thresholds the `num_jobs_found` count). Requires `job_filters` with a date filter, so the count is always computed over the date-bounded set of matching jobs. */
	min_num_jobs_found?: number | null;
	/** Filter by technologies and buying intent topics detected for the company */
	tech_filters?: TheirstackKeywordFilters | null;
};

export type TheirstackCompanySearchResponse = {
	metadata?: TheirstackMetadata | null;
	data?: Array<TheirstackCompanyWithTechnologiesAndJobs> | null;
};

export type TheirstackCompanyWithTechnologiesAndJobs = {
	/** Company ID */
	id?: string | null;
	/** Company name */
	name?: string | null;
	/** Company domain */
	domain?: string | null;
	/** Industry of the company */
	industry?: string | null;
	/** Country of the company's HQ */
	country?: string | null;
	/** ISO2 country code. E.g. "US" */
	country_code?: string | null;
	/** Number of employees of the company */
	employee_count?: number | null;
	/** Stable CDN-hosted company logo URL suitable for display in applications */
	logo?: string | null;
	/** Number of jobs from this company in our database */
	num_jobs?: number | null;
	/** Number of technologies mentioned in the jobs of this company */
	num_technologies?: number | null;
	/** Number of distinct keywords (technologies + buying intent topics) found in this company's jobs */
	num_keywords?: number | null;
	/** Number of distinct buying intent topic keywords found in this company's jobs */
	num_buying_intent_topics?: number | null;
	/** List of possible domains for the company */
	possible_domains?: Array<string> | null;
	/** Company domain. Same as the "domain" field. Will be deprecated in the future. */
	url?: string | null;
	/** Code of the industry. One of LinkedIn's Industry Codes V2 from https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2 */
	industry_id?: number | null;
	linkedin_url?: string | null;
	/** Number of jobs from this company in our database posted in the last 30 days */
	num_jobs_last_30_days?: number | null;
	/** When filtering companies by jobs, number of jobs found for this company */
	num_jobs_found?: number | null;
	/** If the company went through YC, this is its batch */
	yc_batch?: string | null;
	/** ID of the company in Apollo */
	apollo_id?: string | null;
	/** ID of the company in LinkedIn */
	linkedin_id?: string | null;
	/** Source of the company URL */
	url_source?: string | null;
	/** Is a recruiting agency */
	is_recruiting_agency?: boolean | null;
	/** Year the company was founded */
	founded_year?: number | null;
	/** Annual revenue of the company in USD */
	annual_revenue_usd?: number | null;
	/** Annual revenue of the company in USD, formated as an easily readable string */
	annual_revenue_usd_readable?: string | null;
	/** Funding of the company in USD */
	total_funding_usd?: number | null;
	/** Date of the last funding round of the company */
	last_funding_round_date?: string | null;
	/** Amount of the last funding round of the company, formated as an easily readable string */
	last_funding_round_amount_readable?: string | null;
	/** Number range of employees at the company */
	employee_count_range?: string | null;
	/** Short description of the company */
	long_description?: string | null;
	/** SEO description of the company, extracted from their website */
	seo_description?: string | null;
	/** City of the company's HQ */
	city?: string | null;
	/** Postal code of the company's HQ */
	postal_code?: string | null;
	/** Company keywords, related to what the company does. Deprecated: use company_tags instead. */
	company_keywords?: Array<string> | null;
	/** Company keywords, related to what the company does */
	company_tags?: Array<string> | null;
	/** Alexa ranking */
	alexa_ranking?: number | null;
	publicly_traded_symbol?: string | null;
	publicly_traded_exchange?: string | null;
	/** List of investors in this company */
	investors?: Array<string> | null;
	/** Latest funding stage of the company */
	funding_stage?: TheirstackFundingStage | null;
	/** Whether the returned object has company identifiable data blurred or not */
	has_blurred_data?: boolean | null;
	/** Slugs of all keywords (technologies and buying intent topics) found in this company's jobs */
	keyword_slugs?: Array<string> | null;
	/** Slugs of the technologies found in this company's jobs. This is a subset of keyword_slugs filtered to only technology-type keywords. */
	technology_slugs?: Array<string> | null;
	/** Names of the technologies found to be used by the company */
	technology_names?: Array<string> | null;
	/** List of technologies found to be used by the company, relevant to the current search */
	technologies_found?: Array<TheirstackKeywordFoundV0> | null;
	/** List of the last 5 jobs posted by the company, relevant to the current search */
	jobs_found?: Array<TheirstackJobBaseOut> | null;
	/** List of buying intent keywords and technologies found in this company's jobs, relevant to the current search */
	keywords_found?: Array<TheirstackKeywordFoundV0> | null;
};

export type TheirstackCompanyWithTechnologySlugs = {
	/** Company ID */
	id?: string | null;
	/** Company name */
	name?: string | null;
	/** Company domain */
	domain?: string | null;
	/** Industry of the company */
	industry?: string | null;
	/** Country of the company's HQ */
	country?: string | null;
	/** ISO2 country code. E.g. "US" */
	country_code?: string | null;
	/** Number of employees of the company */
	employee_count?: number | null;
	/** Stable CDN-hosted company logo URL suitable for display in applications */
	logo?: string | null;
	/** Number of jobs from this company in our database */
	num_jobs?: number | null;
	/** Number of technologies mentioned in the jobs of this company */
	num_technologies?: number | null;
	/** Number of distinct keywords (technologies + buying intent topics) found in this company's jobs */
	num_keywords?: number | null;
	/** Number of distinct buying intent topic keywords found in this company's jobs */
	num_buying_intent_topics?: number | null;
	/** List of possible domains for the company */
	possible_domains?: Array<string> | null;
	/** Company domain. Same as the "domain" field. Will be deprecated in the future. */
	url?: string | null;
	/** Code of the industry. One of LinkedIn's Industry Codes V2 from https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2 */
	industry_id?: number | null;
	linkedin_url?: string | null;
	/** Number of jobs from this company in our database posted in the last 30 days */
	num_jobs_last_30_days?: number | null;
	/** When filtering companies by jobs, number of jobs found for this company */
	num_jobs_found?: number | null;
	/** If the company went through YC, this is its batch */
	yc_batch?: string | null;
	/** ID of the company in Apollo */
	apollo_id?: string | null;
	/** ID of the company in LinkedIn */
	linkedin_id?: string | null;
	/** Source of the company URL */
	url_source?: string | null;
	/** Is a recruiting agency */
	is_recruiting_agency?: boolean | null;
	/** Year the company was founded */
	founded_year?: number | null;
	/** Annual revenue of the company in USD */
	annual_revenue_usd?: number | null;
	/** Annual revenue of the company in USD, formated as an easily readable string */
	annual_revenue_usd_readable?: string | null;
	/** Funding of the company in USD */
	total_funding_usd?: number | null;
	/** Date of the last funding round of the company */
	last_funding_round_date?: string | null;
	/** Amount of the last funding round of the company, formated as an easily readable string */
	last_funding_round_amount_readable?: string | null;
	/** Number range of employees at the company */
	employee_count_range?: string | null;
	/** Short description of the company */
	long_description?: string | null;
	/** SEO description of the company, extracted from their website */
	seo_description?: string | null;
	/** City of the company's HQ */
	city?: string | null;
	/** Postal code of the company's HQ */
	postal_code?: string | null;
	/** Company keywords, related to what the company does. Deprecated: use company_tags instead. */
	company_keywords?: Array<string> | null;
	/** Company keywords, related to what the company does */
	company_tags?: Array<string> | null;
	/** Alexa ranking */
	alexa_ranking?: number | null;
	publicly_traded_symbol?: string | null;
	publicly_traded_exchange?: string | null;
	/** List of investors in this company */
	investors?: Array<string> | null;
	/** Latest funding stage of the company */
	funding_stage?: TheirstackFundingStage | null;
	/** Whether the returned object has company identifiable data blurred or not */
	has_blurred_data?: boolean | null;
	/** Slugs of all keywords (technologies and buying intent topics) found in this company's jobs */
	keyword_slugs?: Array<string> | null;
	/** Slugs of the technologies found in this company's jobs. This is a subset of keyword_slugs filtered to only technology-type keywords. */
	technology_slugs?: Array<string> | null;
	/** Names of the technologies found to be used by the company */
	technology_names?: Array<string> | null;
};

/** Slim count response without the revealed/unrevealed split. Used by `/v1/companies/search/count` so the UI can show "X companies found" progressively without paying for the PG lookup of revealed slugs. */
export type TheirstackCountOnly = {
	count?: number | null;
};

export type TheirstackCreditConsumptionFacets = {
	endpoints?: Array<string> | null;
	origins?: Array<string> | null;
};

export type TheirstackCreditsBalanceResponseV1 = {
	/** Credits available to the team. A team still on company and API credits gets its API credits here, which pay for the API, webhooks and MCP; its company credits are in `GET /v0/billing/credit-balance`. */
	credits?: number | null;
	/** Credits used in the current billing cycle */
	used_credits?: number | null;
	/** Credits left to spend: `credits - used_credits` */
	credits_left?: number | null;
	/** Earliest expiration date among invoices with remaining credits */
	earliest_expiration?: string | null;
};

export type TheirstackCreditsConsumption = {
	/** Key of the selected grouping dimension: search pattern hash, endpoint path or origin. */
	group_key?: string | null;
	/** Display name for the selected grouping dimension. */
	group_name?: string | null;
	/** Canonical identity filters when grouped by search pattern. */
	search_pattern_filters?: Record<string, TheirstackJsonValue> | null;
	/** Distinct request URL paths without host/query; unassigned marks missing paths. */
	endpoints?: Array<string> | null;
	/** Recorded request origins, webhook only when a webhook event is linked, or unassigned when attribution is missing. */
	origins?: Array<string> | null;
	/** Start of the period. */
	period_start?: string | null;
	/** Number of API credits consumed. */
	api_credits_consumed?: number | null;
	/** Number of UI credits consumed. */
	ui_credits_consumed?: number | null;
	/** Search type when grouped by search pattern; null for other usage. */
	search_type?: string | null;
	/** Stable search pattern key when grouped by search pattern. */
	search_pattern_key?: string | null;
	/** Search summary naming this search pattern. */
	search_pattern_name?: string | null;
};

/** Calls made on one day, for the sparkline behind a key's recent usage. */
export type TheirstackDailyCallCount = {
	day?: string | null;
	calls?: number | null;
};

export type TheirstackDatasetGroup = {
	/** Dataset type */
	type?: string | null;
	/** Human-readable dataset type name */
	name?: string | null;
	/** Description of the dataset */
	description?: string | null;
	/** Is this dataset accessible for the user based on their paid plan? */
	is_accessible?: boolean | null;
	/** Options of the dataset */
	options?: Array<TheirstackDatasetOption> | null;
};

/** Dataset option for v1 API. Extends base config with runtime fields. */
export type TheirstackDatasetOption = {
	/** ID of the dataset option */
	id?: string | null;
	/** Description of the dataset option */
	description?: string | null;
	/** Type of the dataset option. If it is a folder, it means that the dataset is a folder and the path is the path of the folder. In this case, path will have a value and dataset_url will be null. If it is a file, it means that the dataset is a file and the dataset_url will have a value, and path… */
	item_type?: string | null;
	/** Format of the dataset */
	format?: string | null;
	/** Update frequency of the dataset */
	frequency?: TheirstackDatasetUpdateFrequency | null;
	/** Version of the dataset */
	version?: string | null;
	/** Is this dataset deprecated? If yes, it means that this dataset is no longer available for download. */
	is_deprecated?: boolean | null;
	/** S3/R2 path prefix URL for listing and accessing datasets (for use with temporary credentials to list files) */
	dataset_prefix?: string | null;
	/** URL of the dataset */
	dataset_url?: string | null;
	/** URL of the dictionary */
	dictionary_url?: string | null;
	/** URL of the sample dataset */
	sample_dataset_url?: string | null;
	/** URL of the sample dataset as CSV, which every dataset has, even the ones published only in Parquet */
	sample_dataset_csv_url?: string | null;
	/** Last updated date of the dataset */
	last_updated?: string | null;
	/** Size of the dataset in bytes */
	size?: number | null;
};

export type TheirstackDatasetUpdateFrequency = string;

export type TheirstackEmailPreferencesResponseV0 = {
	schema?: Record<string, TheirstackJsonValue> | null;
	form_data?: Record<string, Record<string, boolean>> | null;
};

export type TheirstackFundingStage = string;

export type TheirstackGeonameCatalogResponse = {
	/** The unique identifier for the location, is based on the geonameid field from the geonames database */
	id?: number | null;
	/** The name of the location */
	name?: string | null;
	/** The name of the first-level administrative division (e.g., state or province) of the location */
	admin1_name?: string | null;
	/** The ISO 3166-1 alpha-2 code of the country of the location */
	country_code?: string | null;
	/** The feature code of the location */
	feature_code?: string | null;
	/** The feature class of the location (see https://www.geonames.org/export/codes.html) */
	feature_name?: TheirstackGeonameType | null;
	display_name?: string | null;
	country_name?: string | null;
};

export type TheirstackGeonameType = string;

export type TheirstackJobBaseOut = {
	/** ID of the job */
	id?: number | null;
	/** Job title */
	job_title?: string | null;
	/** URL of the job post */
	url?: string | null;
	/** Original source URL of the job post (e.g. job board URL) */
	source_url?: string | null;
	/** Date when the job was posted */
	date_posted?: string | null;
	/** Whether the returned object has company identifiable data blurred or not */
	has_blurred_data?: boolean | null;
	/** Company name */
	company?: string | null;
};

export type TheirstackJobClosedPayload = {
	/** ID of the job */
	id?: number | null;
	/** When TheirStack detected the job was closed by its source */
	closed_at?: string | null;
};

export type TheirstackJobFiltersOutput = {
	/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
	job_title_or?: Array<string> | null;
	/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
	job_title_not?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
	job_title_pattern_and?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
	job_title_pattern_or?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
	job_title_pattern_not?: Array<string> | null;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
	job_country_code_or?: Array<string> | null;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
	job_country_code_not?: Array<string> | null;
	/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
	posted_at_max_age_days?: number | null;
	/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
	posted_at_min_age_days?: number | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_lte?: string | null;
	/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_max_age_days?: number | null;
	/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_min_age_days?: number | null;
	/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_gte?: string | null;
	/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_lte?: string | null;
	/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
	job_description_pattern_or?: Array<string> | null;
	/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
	job_description_pattern_not?: Array<string> | null;
	/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
	job_description_pattern_and?: Array<string> | null;
	/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
	job_description_pattern_is_case_insensitive?: boolean | null;
	/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
	job_description_contains_or?: Array<string> | null;
	/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
	job_description_contains_not?: Array<string> | null;
	/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
	job_description_pattern_case_sensitive_or?: Array<string> | null;
	/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
	remote?: boolean | null;
	/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
	workplace_types_or?: Array<TheirstackWorkplaceType> | null;
	/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
	only_jobs_with_reports_to?: boolean | null;
	/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
	reports_to_exists?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
	final_url_exists?: boolean | null;
	/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	only_jobs_with_hiring_managers?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	hiring_managers_exists?: boolean | null;
	/** Get jobs with these IDs only. */
	job_id_or?: Array<number> | null;
	/** Exclude jobs with these IDs. */
	job_id_not?: Array<number> | null;
	/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
	job_ids?: Array<number> | null;
	/** Will return jobs where the seniority is any of the ones passed here */
	job_seniority_or?: Array<string> | null;
	/** Minimum annual salary in USD. For example, 100000 means $100,000. */
	min_salary_usd?: number | null;
	/** Maximum annual salary in USD. For example, 150000 means $150,000. */
	max_salary_usd?: number | null;
	/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
	job_technology_slug_or?: Array<string> | null;
	/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_not?: Array<string> | null;
	/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_and?: Array<string> | null;
	/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_or?: Array<string> | null;
	/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_and?: Array<string> | null;
	/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_not?: Array<string> | null;
	/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
	job_location_pattern_or?: Array<string> | null;
	/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
	job_location_pattern_not?: Array<string> | null;
	/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
	job_location_or?: Array<TheirstackJobLocationFilter> | null;
	/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
	job_location_not?: Array<TheirstackJobLocationFilter> | null;
	/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_or?: Array<string> | null;
	/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_not?: Array<string> | null;
	/** Regex patterns to match job sources. Case-insensitive. */
	scraper_name_pattern_or?: Array<string> | null;
	/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
	easy_apply?: boolean | null;
	/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
	easy_apply_or_null?: boolean | null;
	/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
	employment_statuses_or?: Array<TheirstackCommitment> | null;
	/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
	is_closed?: boolean | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
	closed_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
	closed_at_lte?: string | null;
	/** Return jobs that have any of these fields not null. For example, if you pass ['hiring_team'], it will only return jobs that have a hiring team set. */
	property_exists_or?: Array<string> | null;
	/** Return jobs that have all of these fields not null. For example, if you pass ['hiring_team', 'final_url'], it will only return jobs that have both a hiring team and a final_url set. */
	property_exists_and?: Array<string> | null;
};

export type TheirstackJobLocation = {
	/** The unique identifier for the location, is based on the geonameid field from the geonames database */
	id?: number | null;
	/** The name of the location. If it's a city, it will be the city name; if it's a country, it will be the country name; if it's a region, it will be the region name, etc */
	name?: string | null;
	/** The type of the location */
	type?: TheirstackGeonameType | null;
	/** GeoNames feature code (e.g., 'PPL' for populated place, 'ADM1' for first-order administrative division, 'PCLI' for country). Check all the possible feature codes in the GeoNames documentation */
	feature_code?: string | null;
	/** ISO 3166-1 alpha-2 country code of the location */
	country_code?: string | null;
	/** The first level administrative division name of the location */
	admin1_name?: string | null;
	/** The first level administrative division code of the location */
	admin1_code?: string | null;
	/** The second level administrative division name of the location (e.g., county or district) */
	admin2_name?: string | null;
	/** The second level administrative division code of the location */
	admin2_code?: string | null;
	/** Continent code of the location */
	continent?: string | null;
	/** Geographic latitude coordinate for precise mapping */
	latitude?: number | null;
	/** Geographic longitude coordinate for precise mapping */
	longitude?: number | null;
	/** The city of the location (Deprecated): Use 'name' field when 'type' is 'city' */
	city?: string | null;
	/** Address of the location (Deprecated): This field has been removed. Use the location fields (name, admin1_name, country_code, etc.) to construct addresses as needed */
	address?: null;
	/** Postal code of the location (Deprecated): Only present on a handful of jobs whose location was never resolved against GeoNames */
	postal_code?: string | null;
	/** State of the location (Deprecated): Use 'admin1_name' instead */
	state?: string | null;
	/** State code of the location (Deprecated): Use 'admin1_code' instead */
	state_code?: string | null;
	/** A human-readable display name for the location, constructed from available location fields */
	display_name?: string | null;
	/** The full country name derived from the country_code */
	country_name?: string | null;
};

export type TheirstackJobLocationFilter = {
	/** Filter by location id. You can discover all the locations from the locations catalog endpoint [GET /v0/catalog/locations](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_locations_v0) */
	id?: number | null;
};

export type TheirstackJobSearchFiltersOutput = {
	/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
	order_by?: Array<TheirstackColumnSortJobSearch> | null;
	/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
	offset?: number | null;
	/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
	page?: number | null;
	/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
	limit?: number | null;
	/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
	job_title_or?: Array<string> | null;
	/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
	job_title_not?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
	job_title_pattern_and?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
	job_title_pattern_or?: Array<string> | null;
	/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
	job_title_pattern_not?: Array<string> | null;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
	job_country_code_or?: Array<string> | null;
	/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
	job_country_code_not?: Array<string> | null;
	/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
	posted_at_max_age_days?: number | null;
	/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
	posted_at_min_age_days?: number | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
	posted_at_lte?: string | null;
	/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_max_age_days?: number | null;
	/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_min_age_days?: number | null;
	/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
	discovered_at_gte?: string | null;
	/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
	discovered_at_lte?: string | null;
	/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
	job_description_pattern_or?: Array<string> | null;
	/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
	job_description_pattern_not?: Array<string> | null;
	/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
	job_description_pattern_and?: Array<string> | null;
	/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
	job_description_pattern_is_case_insensitive?: boolean | null;
	/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
	job_description_contains_or?: Array<string> | null;
	/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
	job_description_contains_not?: Array<string> | null;
	/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
	job_description_pattern_case_sensitive_or?: Array<string> | null;
	/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
	remote?: boolean | null;
	/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
	workplace_types_or?: Array<TheirstackWorkplaceType> | null;
	/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
	only_jobs_with_reports_to?: boolean | null;
	/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
	reports_to_exists?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
	final_url_exists?: boolean | null;
	/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	only_jobs_with_hiring_managers?: boolean | null;
	/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
	hiring_managers_exists?: boolean | null;
	/** Get jobs with these IDs only. */
	job_id_or?: Array<number> | null;
	/** Exclude jobs with these IDs. */
	job_id_not?: Array<number> | null;
	/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
	job_ids?: Array<number> | null;
	/** Will return jobs where the seniority is any of the ones passed here */
	job_seniority_or?: Array<string> | null;
	/** Minimum annual salary in USD. For example, 100000 means $100,000. */
	min_salary_usd?: number | null;
	/** Maximum annual salary in USD. For example, 150000 means $150,000. */
	max_salary_usd?: number | null;
	/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
	job_technology_slug_or?: Array<string> | null;
	/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_not?: Array<string> | null;
	/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
	job_technology_slug_and?: Array<string> | null;
	/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_or?: Array<string> | null;
	/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_and?: Array<string> | null;
	/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	job_keyword_slug_not?: Array<string> | null;
	/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
	job_location_pattern_or?: Array<string> | null;
	/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
	job_location_pattern_not?: Array<string> | null;
	/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
	job_location_or?: Array<TheirstackJobLocationFilter> | null;
	/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
	job_location_not?: Array<TheirstackJobLocationFilter> | null;
	/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_or?: Array<string> | null;
	/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
	url_domain_not?: Array<string> | null;
	/** Regex patterns to match job sources. Case-insensitive. */
	scraper_name_pattern_or?: Array<string> | null;
	/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
	easy_apply?: boolean | null;
	/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
	easy_apply_or_null?: boolean | null;
	/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
	employment_statuses_or?: Array<TheirstackCommitment> | null;
	/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
	is_closed?: boolean | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
	closed_at_gte?: string | null;
	/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
	closed_at_lte?: string | null;
	/** Return jobs that have any of these fields not null. For example, if you pass ['final_url'], it will return jobs that have a final_url set. This field also supports chaining of fields. For example, if you pass ['company_object.domain', 'company_object.linkedin_url'], it will return jobs that have… */
	property_exists_or?: Array<string> | null;
	/** Return jobs that have all of these fields not null. For example, if you pass ['company_object.domain', 'final_url'], it will only return jobs that have both a company domain and a final_url set. */
	property_exists_and?: Array<string> | null;
	/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
	company_name_or?: Array<string> | null;
	/** Only return companies that match these names exactly, case-insensitively. */
	company_name_case_insensitive_or?: Array<string> | null;
	/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
	company_id_or?: Array<string> | null;
	/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
	company_id_not?: Array<string> | null;
	/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
	company_domain_or?: Array<string> | null;
	/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
	company_domain_not?: Array<string> | null;
	/** Only return companies that don't match these names exactly, case-sensitively. */
	company_name_not?: Array<string> | null;
	/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
	company_name_partial_match_or?: Array<string> | null;
	/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
	company_name_partial_match_not?: Array<string> | null;
	/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
	company_linkedin_url_or?: Array<string> | null;
	/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
	company_description_pattern_or?: Array<string> | null;
	/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
	company_description_pattern_not?: Array<string> | null;
	/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
	company_description_pattern_accent_insensitive?: boolean | null;
	/** Minimum company revenue, in USD */
	min_revenue_usd?: number | null;
	/** Maximum company revenue, in USD */
	max_revenue_usd?: number | null;
	/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
	min_revenue_usd_or_null?: number | null;
	/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
	max_revenue_usd_or_null?: number | null;
	/** Minimum number of employees in a company */
	min_employee_count?: number | null;
	/** Maximum number of employees in a company */
	max_employee_count?: number | null;
	/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
	min_employee_count_or_null?: number | null;
	/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
	max_employee_count_or_null?: number | null;
	/** Minimum company funding, in USD */
	min_funding_usd?: number | null;
	/** Maximum company funding, in USD */
	max_funding_usd?: number | null;
	/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
	funding_stage_or?: Array<string> | null;
	/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
	industry_or?: Array<string> | null;
	/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
	industry_not?: Array<string> | null;
	/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_or?: Array<number> | null;
	/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
	industry_id_not?: Array<number> | null;
	/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
	industry_id_not_or_null?: Array<number> | null;
	/** Return companies that match any of these keywords */
	company_tags_or?: Array<string> | null;
	/** Filter by company type. */
	company_type?: string | null;
	/** Investors of the company */
	company_investors_or?: Array<string> | null;
	/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
	company_investors_partial_match_or?: Array<string> | null;
	/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_or?: Array<string> | null;
	/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
	company_technology_slug_and?: Array<string> | null;
	/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
	company_technology_slug_not?: Array<string> | null;
	/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_or?: Array<string> | null;
	/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_and?: Array<string> | null;
	/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	company_keyword_slug_not?: Array<string> | null;
	/** Only return YC companies */
	only_yc_companies?: boolean | null;
	/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
	company_location_pattern_or?: Array<string> | null;
	/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_or?: Array<string> | null;
	/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not?: Array<string> | null;
	/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
	company_country_code_not_or_null?: Array<string> | null;
	/** Return companies that belong to any of the company lists passed here */
	company_list_id_or?: Array<number> | null;
	/** Return companies that don't belong to any of the company lists passed here */
	company_list_id_not?: Array<number> | null;
	/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
	company_crm_status_or?: Array<string> | null;
	/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
	company_crm_status_not?: Array<string> | null;
	/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
	company_linkedin_url_exists?: boolean | null;
	/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
	revealed_company_data?: boolean | null;
	/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
	company_revealed_layers_or?: Array<string> | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_gte?: string | null;
	/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
	company_revealed_at_lte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_gte?: string | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
	company_not_revealed_at_lte?: string | null;
	/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
	company_revealed_within_hours?: number | null;
	/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
	company_not_revealed_within_hours?: number | null;
	/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_lte?: string | null;
	/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
	last_funding_round_date_gte?: string | null;
	/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
	include_total_results?: boolean | null;
	/** Filter jobs by whether the caller's team holds them revealed now. `true` returns only the jobs revealed in the last 90 days; `false` returns only the ones it does not hold. Unlike `revealed_company_data`, which filters jobs by their company, this looks at the job itself. Only for accounts on one… */
	job_revealed?: boolean | null;
	/** Return only jobs the caller's team revealed at or after this ISO-8601 timestamp, including reveals that have expired, which cost a credit to see again. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only… */
	job_revealed_at_gte?: string | null;
	/** Return only jobs the caller's team revealed at or before this ISO-8601 timestamp. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only for accounts on one credit balance: on any other account it fails. A job… */
	job_revealed_at_lte?: string | null;
	/** Exclude jobs the caller's team revealed at or after this ISO-8601 timestamp. Combine with `job_not_revealed_at_lte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
	job_not_revealed_at_gte?: string | null;
	/** Exclude jobs the caller's team revealed at or before this ISO-8601 timestamp. Combine with `job_not_revealed_at_gte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
	job_not_revealed_at_lte?: string | null;
};

export type TheirstackJobSearchResponse = {
	metadata?: TheirstackMetadata | null;
	data?: Array<TheirstackJobWithMatchingPhrasesResponse> | null;
};

export type TheirstackJobSearchTotalCountResponse = {
	total_jobs?: number | null;
	total_companies?: number | null;
};

export type TheirstackJobWithMatchingPhrasesResponse = {
	/** ID of the job */
	id?: number | null;
	/** Job title */
	job_title?: string | null;
	/** URL of the job post */
	url?: string | null;
	/** Date when the job was posted */
	date_posted?: string | null;
	/** Whether the returned object has company identifiable data blurred or not */
	has_blurred_data?: boolean | null;
	/** Company name. This field is deprecated, please don't use it */
	company?: string | null;
	/** Is the URL of the job in the career page of the company. */
	final_url?: string | null;
	/** Is the url TheirStack used to get the job data. */
	source_url?: string | null;
	/** This is the city of the job. */
	location?: string | null;
	/** It's a combination of the city and the state of the job. */
	short_location?: string | null;
	/** It's a combination of the city, the state and the postal code of the job. */
	long_location?: string | null;
	/** The state code of the job. */
	state_code?: string | null;
	/** The latitude of the job. */
	latitude?: number | null;
	/** The longitude of the job. */
	longitude?: number | null;
	/** The postal code of the job. */
	postal_code?: string | null;
	/** If the job is remote. */
	remote?: boolean | null;
	/** If the job is hybrid. A hybrid position is a job that combines remote and in-office work. */
	hybrid?: boolean | null;
	/** The salary in a format of ours, made from `min_annual_salary`, `max_annual_salary` and `salary_currency`: <min_annual_salary> <currency> - <max_annual_salary> <currency> per year, or <currency> <min_annual_salary> - <currency> <max_annual_salary> per year for the currencies whose symbol goes… */
	salary_string?: string | null;
	/** The salary exactly as the job source wrote it, of any length, or null when the source gave none. It can hold a salary we could not parse into amounts. */
	salary_string_raw?: string | null;
	/** The minimum annual salary of the job in the local currency. */
	min_annual_salary?: number | null;
	/** The minimum annual salary of the job in USD. */
	min_annual_salary_usd?: number | null;
	/** The maximum annual salary of the job in the local currency. */
	max_annual_salary?: number | null;
	/** The maximum annual salary of the job in USD. */
	max_annual_salary_usd?: number | null;
	/** This property calculates the average annual salary for a job in USD, based on the available minimum and maximum annual salary values (both already converted to USD): If both min_annual_salary_usd and max_annual_salary_usd are missing or zero, it returns None. If only the minimum is missing, it… */
	avg_annual_salary_usd?: number | null;
	/** The currency of the salary of the job. */
	salary_currency?: string | null;
	/** The pay period the job source published the salary in: `hour`, `day`, `week`, `biweek` (every two weeks), `month`, `quarter` or `year`. `min_salary` and `max_salary` are in this period. Null when the source does not state one. Only set for jobs discovered since October 2026. */
	salary_period?: TheirstackSalaryPeriod | null;
	/** The minimum salary as the job source published it, in `salary_period` and `salary_currency`. It is not annualized; `min_annual_salary` has the yearly figure. */
	min_salary?: number | null;
	/** The maximum salary as the job source published it, in `salary_period` and `salary_currency`. It is not annualized; `max_annual_salary` has the yearly figure. */
	max_salary?: number | null;
	/** Countries of the job */
	countries?: Array<string> | null;
	/** Country name of the job */
	country?: string | null;
	/** Two-letter country codes (ISO 3166-1 alpha-2) representing the job's locations. */
	country_codes?: Array<string | null> | null;
	/** Two-letter country code (ISO 3166-1 alpha-2) representing the job's location. If the job has multiple locations, the first one is returned. */
	country_code?: string | null;
	/** Cities of the job */
	cities?: Array<string> | null;
	/** Continents of the job */
	continents?: Array<string> | null;
	/** Seniority level of the job */
	seniority?: TheirstackSeniority | null;
	/** Date when the job was discovered by TheirStack */
	discovered_at?: string | null;
	/** Datetime (UTC) at which TheirStack detected the job posting was closed by the source. `null` means the job is still considered open (or we don't know yet). */
	closed_at?: string | null;
	/** Company website domain */
	company_domain?: string | null;
	/** Hiring team who posted the job */
	hiring_team?: Array<TheirstackPersonBase> | null;
	/** Indicates whether the employer has republished this job posting. */
	reposted?: boolean | null;
	/** Date when the job was reposted */
	date_reposted?: string | null;
	/** Employment statuses of the job */
	employment_statuses?: Array<TheirstackCommitment> | null;
	/** Whether the candidate applies inside the job board with their profile there, like LinkedIn Easy Apply or Indeed Apply (true), or on the company's website or ATS (false, also for jobs published on the company's own ATS). null when the source doesn't say. */
	easy_apply?: boolean | null;
	/** Slugs of the technologies found in the job title, description, or URL. This is a subset of keyword_slugs filtered to only technology-type keywords. */
	technology_slugs?: Array<string> | null;
	/** Slugs of all keywords (technologies and buying intent topics) found in the job title, description, or URL. */
	keyword_slugs?: Array<string> | null;
	/** Job description in markdown format */
	description?: string | null;
	/** Company object */
	company_object?: TheirstackCompanyWithTechnologySlugs | null;
	/** All possible locations of the job with coordinates, city, state, state_code, country_code, etc. */
	locations?: Array<TheirstackJobLocation> | null;
	normalized_title?: string | null;
	/** Roles of the person or people found in the job description to be the managers of the hired person. Can be useful to infer who's the decision maker for the technologies mentioned in the job post. */
	manager_roles?: Array<string> | null;
	/** Phrases from the job description that match the pattern passed */
	matching_phrases?: Array<string | null> | null;
	/** Words from the job description that match the pattern passed */
	matching_words?: Array<string | null> | null;
	/** Exact original-text segments for each matching phrase. Render matched segments directly instead of searching matching_words within the phrase. */
	matching_phrase_segments?: Record<
		string,
		Array<TheirstackMatchingPhraseSegment>
	> | null;
};

export type TheirstackKeywordExtended = {
	name?: string | null;
	/** Category of the keyword */
	category?: string | null;
	/** Type of the keyword (e.g. technology, operational_activity) */
	type?: TheirstackKeywordType | null;
	/** Slug of the keyword */
	slug?: string | null;
	/** Slug of the category of the keyword */
	category_slug?: string | null;
	/** Parent category of the keyword */
	parent_category?: string | null;
	/** Slug of the parent category of the keyword */
	parent_category_slug?: string | null;
	/** Logo of the keyword */
	logo?: string | null;
	/** Thumbnail of the keyword */
	logo_thumbnail?: string | null;
};

/** Filter by technologies and buying intent topics detected for a company. */
export type TheirstackKeywordFilters = {
	/** Return companies that have mentioned any of these keywords (technologies or buying intent topics) in their jobs. Case sensitive. Pass slugs. Check out all keywords at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
	keyword_slug_or?: Array<string> | null;
	/** Return companies that have mentioned any keyword from any of these categories in their jobs. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
	keyword_category_slug_or?: Array<string> | null;
	/** Return companies that have mentioned any keyword from any of these parent categories in their jobs. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
	keyword_parent_category_slug_or?: Array<string> | null;
	/** Deprecated: use `keyword_slug_or` instead. Will return companies that have mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. */
	technology_slug_or?: Array<string> | null;
	/** Deprecated: use `keyword_category_slug_or` instead. Will return companies that have mentioned any keyword from any of these categories in their jobs. Case sensitive. Pass slugs. */
	technology_category_slug_or?: Array<string> | null;
	/** Deprecated: use `keyword_parent_category_slug_or` instead. Will return companies that have mentioned any keyword from any of these parent categories in their jobs. Case sensitive. Pass slugs. */
	technology_parent_category_slug_or?: Array<string> | null;
	/** The rank measures how common a keyword (technology or buying intent topic) is within its category for a company. The keyword most mentioned among similar ones by a company has a rank of 1, the second 2, etc. Useful to keep only the primary technology or topic of each category. */
	max_rank?: number | null;
	/** Minimum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
	min_jobs?: number | null;
	/** Maximum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
	max_jobs?: number | null;
	/** Minimum value of relative_occurrence_within_category for each keyword (technology or buying intent topic). Higher values increase the probability that the company actually uses the technology or cares about the topic, because a higher share of the mentions within that category are of this keyword. */
	min_relative_occurrence?: number | null;
	/** Only return keywords (technologies or buying intent topics) where the first time they were found was after or on this date. Format: "YYYY-MM-DD" */
	first_date_found_gte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the first time they were found was before or on this date. Format: "YYYY-MM-DD" */
	first_date_found_lte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the last time they were found was after or on this date. Format: "YYYY-MM-DD" */
	last_date_found_gte?: string | null;
	/** Only return keywords (technologies or buying intent topics) where the last time they were found was before or on this date. Format: "YYYY-MM-DD" */
	last_date_found_lte?: string | null;
	/** Only return keywords (technologies or buying intent topics) detected with any of these confidence levels. Available values: "high", "medium", "low" */
	confidence_or?: Array<string> | null;
};

/** Response schema for /companies/technologies (includes deprecated fields). */
export type TheirstackKeywordFoundV0 = {
	/** Technology object */
	technology?: TheirstackKeywordExtended | null;
	/** How confident we are that the company uses this technology */
	confidence?: string | null;
	/** Number of jobs found mentioning this technology */
	jobs?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 7 days */
	jobs_last_7_days?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 30 days */
	jobs_last_30_days?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 180 days */
	jobs_last_180_days?: number | null;
	/** Date when the keyword was first mentioned by the company in a job post */
	first_date_found?: string | null;
	/** Date when the keyword was last mentioned by the company in a job post */
	last_date_found?: string | null;
	/** Measures how common this technology is among the company's jobs, compared to other technologies in the same category. The most mentioned technology in its category will have a rank of 1. This helps you infer which is the technology the company is most likely to be using, when they mention… */
	rank_within_category?: number | null;
	/** Measures the relative occurance of this technology among other technologies in the same category, in jobs by this company. If there are 10 jobs where a company mentions 3 categories, and they appear in 8, 3 and 2 jobs respectively, its relative occurrences will be 0.8, 0.3 and 0.2. This helps… */
	relative_occurrence_within_category?: number | null;
	/** [DEPRECATED] This is a score we assign to every technology used by each company to assess how likely it is that they're using it, combining the value of `jobs` and `relative_occurrence_within_category`. The higher this value is, the higher the chances that the company uses this technology.… */
	theirstack_score?: number | null;
	/** Company name. This field is deprecated, please don't use it */
	company_name?: string | null;
};

/** Response schema for /companies/keywords (no deprecated fields). */
export type TheirstackKeywordFoundV1 = {
	/** Technology object */
	technology?: TheirstackKeywordExtended | null;
	/** How confident we are that the company uses this technology */
	confidence?: string | null;
	/** Number of jobs found mentioning this technology */
	jobs?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 7 days */
	jobs_last_7_days?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 30 days */
	jobs_last_30_days?: number | null;
	/** Number of jobs from the given company mentioning this technology in the last 180 days */
	jobs_last_180_days?: number | null;
	/** Date when the keyword was first mentioned by the company in a job post */
	first_date_found?: string | null;
	/** Date when the keyword was last mentioned by the company in a job post */
	last_date_found?: string | null;
	/** Measures how common this technology is among the company's jobs, compared to other technologies in the same category. The most mentioned technology in its category will have a rank of 1. This helps you infer which is the technology the company is most likely to be using, when they mention… */
	rank_within_category?: number | null;
	/** Measures the relative occurance of this technology among other technologies in the same category, in jobs by this company. If there are 10 jobs where a company mentions 3 categories, and they appear in 8, 3 and 2 jobs respectively, its relative occurrences will be 0.8, 0.3 and 0.2. This helps… */
	relative_occurrence_within_category?: number | null;
};

export type TheirstackKeywordType = string;

export type TheirstackListRequestResponse = {
	data?: Array<TheirstackRequest> | null;
	groups?: Array<TheirstackSearchPatternGroup> | null;
	metadata?: TheirstackBaseMetadata | null;
};

export type TheirstackMatchingPhraseSegment = {
	text?: string | null;
	is_match?: boolean | null;
};

/** Every key one member created for a team, for the removal decision. An empty `keys` list is the common case and the one that matters most: it is what lets the caller leave the removal flow exactly as it was for the vast majority of removals, which have no integration behind them at all. */
export type TheirstackMemberApiKeys = {
	user_id?: number | null;
	window_days?: number | null;
	keys?: Array<TheirstackApiKeyWithUsage> | null;
};

export type TheirstackMetadata = {
	/** Total number of results */
	total_results?: number | null;
	/** Number of results that were not returned because the user doesn't have enough credits to fetch them all the possible results the API could have returned */
	truncated_results?: number | null;
	/** Number of companies that were not returned because the user doesn't have enough credits to fetch all the possible results the API could have returned */
	truncated_companies?: number | null;
	/** Total number of companies */
	total_companies?: number | null;
};

export type TheirstackObservedFilter = {
	/** Filter name; a nested company-search filter is `job_filters.<name>`. */
	filter?: string | null;
	/** Requests of the pattern that sent this filter. */
	requests?: number | null;
	/** Distinct values sent; array filters count each element. */
	distinct_values?: number | null;
	/** The most used values, by requests, capped. */
	values?: Array<TheirstackObservedFilterValue> | null;
};

export type TheirstackObservedFilterValue = {
	value?: TheirstackJsonValue | null;
	requests?: number | null;
};

export type TheirstackPersonBase = {
	/** First name of the person */
	first_name?: string | null;
	/** Full name of the person */
	full_name?: string | null;
	/** LinkedIn URL of the person */
	linkedin_url?: string | null;
	/** Role of the person */
	role?: string | null;
	/** Image URL of the person */
	image_url?: string | null;
	/** Thumbnail URL of the person */
	thumbnail_url?: string | null;
};

export type TheirstackRecordType = string;

export type TheirstackRequest = {
	/** ID of the request */
	id?: number | null;
	/** Name of the request */
	name?: string | null;
	/** Datetime when the request was made */
	start_datetime?: string | null;
	/** Duration of the request in seconds. If the request didn't complete or timed out, the value will be None. */
	duration?: number | null;
	/** ID of the user who made the request */
	user_id?: number | null;
	/** User who made the request */
	user?: TheirstackUser | null;
	/** URL of the request */
	url?: string | null;
	/** HTTP method of the request */
	method?: string | null;
	/** Body of the request. Null when the request had no body or when it was too large to include in a list response (see body_too_large). */
	body?: Record<string, TheirstackJsonValue> | null;
	/** True when the request body exceeded the maximum size list responses include inline, so body is null. */
	body_too_large?: boolean | null;
	/** Type of the request */
	type?: string | null;
	/** Number of companies returned */
	num_returned_companies?: number | null;
	/** Number of jobs returned */
	num_returned_jobs?: number | null;
	/** Whether the request has completed */
	completed?: boolean | null;
	/** Status code of the request */
	status_code?: number | null;
	/** IP address of the request */
	ip_address?: string | null;
	/** If true, request was made from the origin app. If false, request was made from the API. */
	is_origin_app?: boolean | null;
	/** Origin of the request (api, app, web, mcp). */
	origin?: TheirstackRequestSource | null;
	/** ID of the API key used for the request, if any. */
	api_key_id?: string | null;
	/** Number of API credits consumed */
	api_credits?: number | null;
	/** Number of UI credits consumed */
	ui_credits?: number | null;
};

export type TheirstackRequestAnalytics = {
	period_start?: string | null;
	number_of_requests?: number | null;
	api_credits_consumed?: number | null;
	ui_credits_consumed?: number | null;
	group_key?: string | null;
	group_name?: string | null;
	search_type?: string | null;
};

export type TheirstackRequestCount = {
	/** Start of the period. */
	period_start?: string | null;
	/** Number of requests. */
	number_of_requests?: number | null;
};

export type TheirstackRequestFacetMetric = {
	value?: string | null;
	number_of_requests?: number | null;
	api_credits_consumed?: number | null;
	ui_credits_consumed?: number | null;
};

/** How much each value is used, plus the search patterns, whose keys are derived the same expensive way the totals are. Served apart so the dropdowns never wait for it. */
export type TheirstackRequestFacetMetrics = {
	metrics?: Record<string, Array<TheirstackRequestFacetMetric>> | null;
	search_patterns?: Array<TheirstackRequestSearchPatternFacet> | null;
	search_pattern_keys?: Array<string> | null;
};

/** Which values exist, and nothing else: the payload the filter dropdowns need first. */
export type TheirstackRequestFacetValues = {
	origins?: Array<string> | null;
	endpoints?: Array<string> | null;
	status_codes?: Array<number> | null;
	api_key_ids?: Array<string> | null;
};

export type TheirstackRequestSearchPatternFacet = {
	key?: string | null;
	name?: string | null;
};

export type TheirstackRequestSource = string;

export type TheirstackRevealedCount = {
	/** How many the team holds now, free to see and export again in the app, exports and the MCP. */
	revealed?: number | null;
	/** How many of them stop being free within the next 7 days. */
	expiring_soon?: number | null;
};

/** What a team on one credit balance holds now, per kind of record. */
export type TheirstackRevealsSummary = {
	jobs?: TheirstackRevealedCount | null;
	/** Companies the team holds, through their profile, tech stack or buying intents; one expires when the last of them does. */
	companies?: TheirstackRevealedCount | null;
	/** Companies whose tech stack the team holds. */
	technographics?: TheirstackRevealedCount | null;
	/** Companies whose buying intents the team holds. */
	buying_intents?: TheirstackRevealedCount | null;
};

/** The pay period the source published the salary in. */
export type TheirstackSalaryPeriod = string;

export type TheirstackSavedSearch = {
	/** ID of the saved search */
	id?: number | null;
	/** Name of the saved search */
	name?: string | null;
	/** Type of the saved search. */
	type?: TheirstackSavedSearchType | null;
	/** Filters. CompanySearchFilters if type is 'companies', JobSearchFilters if type is 'jobs' */
	body?:
		| (TheirstackCompanySearchFiltersOutput | TheirstackJobSearchFiltersOutput)
		| null;
	/** Is the alert active */
	is_alert_active?: boolean | null;
	/** Owner of the saved search */
	user_id?: number | null;
	/** Team of the saved search */
	team_id?: number | null;
	/** Date and time when the saved search was created */
	created_at?: string | null;
	/** Date and time when the saved search was last updated */
	updated_at?: string | null;
	/** Query of the request */
	query?: string | null;
	/** Path of the request */
	path?: string | null;
	/** Dictionary containing the querystring parameters of the request. */
	querystring_params?: Record<string, TheirstackJsonValue> | null;
	/** User who created the saved search */
	creator?: TheirstackUserSimple | null;
	/** Is the saved search archived */
	is_archived?: boolean | null;
	/** Has active webhooks */
	has_active_webhooks?: boolean | null;
	/** `manual` for the team's own searches, `signal` for the search that holds a sales signal's filters, which only the signal can change */
	origin?: TheirstackSavedSearchOrigin | null;
	/** Frequency of emails alerts sent. */
	frequency?: TheirstackSavedSearchFrequency | null;
	/** The creator's email, recorded when the saved search was created. Alerts are sent to the creator. */
	emails_subscribed?: Array<string> | null;
};

export type TheirstackSavedSearchFrequency = string;

export type TheirstackSavedSearchOrigin = string;

export type TheirstackSavedSearchResponseV0 = {
	/** ID of the saved search */
	id?: number | null;
	/** Name of the saved search */
	name?: string | null;
	/** Type of the saved search. */
	type?: TheirstackSavedSearchType | null;
	/** Filters. CompanySearchFilters if type is 'companies', JobSearchFilters if type is 'jobs' */
	body?:
		| (TheirstackCompanySearchFiltersOutput | TheirstackJobSearchFiltersOutput)
		| null;
	/** Is the alert active */
	is_alert_active?: boolean | null;
	/** Owner of the saved search */
	user_id?: number | null;
	/** Team of the saved search */
	team_id?: number | null;
	/** Date and time when the saved search was created */
	created_at?: string | null;
	/** Date and time when the saved search was last updated */
	updated_at?: string | null;
	/** Query of the request */
	query?: string | null;
	/** Path of the request */
	path?: string | null;
	/** Dictionary containing the querystring parameters of the request. */
	querystring_params?: Record<string, TheirstackJsonValue> | null;
	/** User who created the saved search */
	creator?: TheirstackUserSimple | null;
	/** Is the saved search archived */
	is_archived?: boolean | null;
	/** Has active webhooks */
	has_active_webhooks?: boolean | null;
	/** `manual` for the team's own searches, `signal` for the search that holds a sales signal's filters, which only the signal can change */
	origin?: TheirstackSavedSearchOrigin | null;
	/** Frequency of emails alerts sent. */
	frequency?: TheirstackSavedSearchFrequency | null;
	/** The creator's email, recorded when the saved search was created. Alerts are sent to the creator. */
	emails_subscribed?: Array<string> | null;
};

export type TheirstackSavedSearchType = string;

export type TheirstackSearchPatternGroup = {
	/** Stable key for the search type and canonical identity filters. */
	key?: string | null;
	/** Every filter the requests sent, with its value, except pagination, response options, job_id_not dedupe lists, date windows and per-company lists. Those last two are in observed_filters. */
	filters?: Record<string, TheirstackJsonValue> | null;
	type?: string | null;
	/** Date windows and per-company lists the pattern's requests sent. They split patterns only by name, so their values live here: which period the customer pulled and which companies it enumerated. Date windows come first. */
	observed_filters?: Array<TheirstackObservedFilter> | null;
	/** Distinct observed request URL paths, without host or query string. */
	endpoints?: Array<string> | null;
	/** Distinct charge-attributed origins, falling back to recorded request origin for uncharged requests; missing origins use unassigned. */
	origins?: Array<string> | null;
	/** Distinct origins the requests were sent from (app, api, mcp, cli…). It differs from origins when a request was paid for elsewhere: a unified workspace holds what it paid for in the app when its agent asks for it again. */
	request_origins?: Array<string> | null;
	name?: string | null;
	requests?: number | null;
	/** Requests with a nonempty company_domain_or array. */
	batches?: number | null;
	api_credits?: number | null;
	ui_credits?: number | null;
	records?: number | null;
	days_run?: number | null;
	/** Distinct company domains enumerated in company_domain_or. */
	entities_enumerated?: number | null;
	/** Total company_domain_or entries across requests, including pagination. */
	entity_sends?: number | null;
	/** Company domain sends beyond the first occurrence of each domain. */
	repeat_sends?: number | null;
	/** Requests with a nonempty discovered_at_gte or job_id_not filter. */
	dedupe_requests?: number | null;
	/** Share of requests with deduplication filters, from 0 to 1. */
	dedupe_coverage?: number | null;
	/** Paid requests that filled their limit and have no successful next page in the selected date range. These requests may have more results to fetch. */
	truncated_requests?: number | null;
	first_request_at?: string | null;
	last_request_at?: string | null;
	/** Requests per day (YYYY-MM-DD in the requested timezone), for the days the search pattern actually ran. Days with no request are absent, which is what makes the gaps between runs readable. */
	requests_per_day?: Record<string, number> | null;
};

export type TheirstackSeniority = string;

export type TheirstackStorageConfig = {
	/** The S3/R2 bucket name where the datasets are stored */
	bucket_name?: string | null;
	/** The S3-compatible endpoint URL to use for accessing the bucket */
	endpoint_url?: string | null;
	/** The prefixes to use for the temporary credential */
	prefixes?: Array<string> | null;
};

/** What a unified team pays for per company, each for 90 days. */
export type TheirstackUnlockLayer = string;

export type TheirstackUser = {
	/** ID of the user */
	id?: number | null;
	/** First name of the user */
	first_name?: string | null;
	/** Last name of the user */
	last_name?: string | null;
	/** Email of the user */
	email?: string | null;
};

export type TheirstackUserSimple = {
	id?: number | null;
	/** The user's email address */
	email?: string | null;
	/** The user's first name */
	first_name?: string | null;
	/** The user's last name */
	last_name?: string | null;
	/** Avatar URL from the user's identity provider. Null when the user signed up with a password or has not logged in since we started capturing it; render initials as a fallback, the URL can also 404 once the user deletes the photo. */
	picture_url?: string | null;
};

export type TheirstackWebhookEvent = {
	id?: number | null;
	webhook_id?: number | null;
	job_id?: number | null;
	company_name?: string | null;
	event_type?: string | null;
	triggered_at?: string | null;
	status?: TheirstackWebhookEventStatus | null;
	/** Payload version the event is delivered in. The payload below is stored in the oldest shape: from 2026-12-01 deliveries leave out the company's technology_names. */
	api_version?: string | null;
	payload?:
		| (
				| TheirstackJobWithMatchingPhrasesResponse
				| TheirstackCompanyWithTechnologiesAndJobs
				| TheirstackJobClosedPayload
		  )
		| null;
	created_at?: string | null;
	updated_at?: string | null;
	response_status_code?: number | null;
	response_body?: string | null;
};

export type TheirstackWebhookEventCount = {
	/** Start of the period. */
	period_start?: string | null;
	/** Actual ledger credits for these events, bucketed by event creation date. Includes later charges; not an estimate from event type. */
	api_credits_consumed?: number | null;
	/** Number of events. */
	number_of_events?: number | null;
	/** Status of the webhook event. */
	status?: TheirstackWebhookEventStatus | null;
	/** ID of the webhook. */
	webhook_id?: number | null;
	/** Event type of the webhook event. */
	event_type?: string | null;
	/** Deprecated: use number_of_events. */
	number_of_executions?: number | null;
};

export type TheirstackWebhookEventStatus = string;

export type TheirstackWebhookEventType = string;

export type TheirstackWebhookEventTypeInfo = {
	type?: TheirstackWebhookEventType | null;
	public_name?: string | null;
	description?: string | null;
	details?: string | null;
	credits_per_event?: number | null;
	record_type?: TheirstackRecordType | null;
	example_payload?: Record<string, TheirstackJsonValue> | null;
};

export type TheirstackWebhookResponseV0 = {
	/** URL of the webhook */
	url?: string | null;
	/** ID of the search that the webhook is listening to. */
	search_id?: number | null;
	/** Description of the webhook */
	description?: string | null;
	/** Date when the webhook started listening for events. If listening_start_time is None, the webhook will listen to all events matching the search query regardless of when they occurred. */
	listening_start_time?: string | null;
	/** Only for webhook type ='job.new'. If true, Company A with 5 jobs → 1 event triggered. If false, Company A with 5 jobs → 5 events triggered */
	trigger_once_per_company?: boolean | null;
	active_event_types?: Array<TheirstackWebhookEventType> | null;
	/** Most new records the webhook takes on per UTC day, or null for no cap. A job webhook counts jobs: each can send its job.new and, when it closes, its job.closed, so a job costs at most two credits. Records over it are dropped, never sent, charged or queued for the next day. Minimum 1: to send… */
	max_events_per_day?: number | null;
	id?: number | null;
	user_id?: number | null;
	team_id?: number | null;
	is_active?: boolean | null;
	is_archived?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	search_name?: string | null;
	webhook_type?: string | null;
	/** Dated version of the payloads this webhook receives. A webhook keeps its version until you change it; new webhooks get the latest. Each delivery carries it in the TheirStack-Version header. 2026-11-30: the original payload. 2026-12-01: companies no longer include the deprecated technology_names… */
	api_version?: string | null;
	/** Scanning frequency for the webhook */
	scanning_frequency?: string | null;
	has_secret?: boolean | null;
	/** Deprecated: use active_event_types. Primary event type derived from webhook_type. */
	event_type?: TheirstackWebhookEventType | null;
};

export type TheirstackWebhookTestResponse = {
	status?: number | null;
	message?: string | null;
	signature?: string | null;
};

export type TheirstackWorkplaceType = string;

export type TheirstackOperationInputs = {
	'apiKeys.getMemberUsage': {
		user_id: number;
		window_days?: number;
	};
	'apiKeys.listUsage': {
		window_days?: number;
	};
	'appUrls.generate': {
		type:
			| 'company_list'
			| 'job_search'
			| 'company_search'
			| 'saved_search'
			| 'webhook';
		/** ID of the company list to open */
		list_id?: number;
		filters?: Record<string, TheirstackJsonValue>;
		/** ID of the saved search to open */
		saved_search_id?: number;
		/** Whether the saved search is a jobs or a companies search */
		search_type?: 'jobs' | 'companies';
		/** ID of the webhook to open */
		webhook_id?: number;
	};
	'billing.getBalance': Record<string, never>;
	'catalog.listLocations': {
		/** The ids of the locations */
		id?: (number | Array<number>) | null;
		/** Search value for the location, this will be used to filter the locations by name */
		name?: string | null;
		/** The country code of the location, all the returned locations will be filtered by this country code */
		country_code?: string | null;
		/** GeoNames feature code(s) to filter by location type (e.g. PPL=populated place, ADM1=first-order admin division). See https://www.geonames.org/export/codes.html */
		feature_code?: (string | Array<string>) | null;
		/** The offset of the results */
		offset?: number;
		/** The limit of the results */
		limit?: number;
	};
	'companies.count': {
		/** Specify technology slugs to include detailed technology usage information for each company. The response will include a 'technologies_found' field containing metrics like confidence score, ranking, and job count for each specified technology. Note: If a technology is not listed for a company, it… */
		expand_technology_slugs?: Array<string>;
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default */
		order_by?: Array<TheirstackColumnSortCompanySearchInput>;
		/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
		company_name_or?: Array<string>;
		/** Only return companies that match these names exactly, case-insensitively. */
		company_name_case_insensitive_or?: Array<string>;
		/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
		company_id_or?: Array<string>;
		/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
		company_id_not?: Array<string>;
		/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
		company_domain_or?: Array<string>;
		/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain_not?: Array<string>;
		/** Only return companies that don't match these names exactly, case-sensitively. */
		company_name_not?: Array<string>;
		/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
		company_name_partial_match_or?: Array<string>;
		/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
		company_name_partial_match_not?: Array<string>;
		/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
		company_linkedin_url_or?: Array<string>;
		/** Return companies that have any of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have a domain OR a linkedin_url set. */
		property_exists_or?: Array<'domain' | 'linkedin_url'>;
		/** Return companies that have all of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have both domain AND linkedin_url set. */
		property_exists_and?: Array<'domain' | 'linkedin_url'>;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
		offset?: number;
		/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
		page?: number;
		/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string | null;
		/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
		company_description_pattern_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
		company_description_pattern_not?: Array<string>;
		/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
		company_description_pattern_accent_insensitive?: boolean | null;
		/** Minimum company revenue, in USD */
		min_revenue_usd?: number | null;
		/** Maximum company revenue, in USD */
		max_revenue_usd?: number | null;
		/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
		min_revenue_usd_or_null?: number | null;
		/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
		max_revenue_usd_or_null?: number | null;
		/** Minimum number of employees in a company */
		min_employee_count?: number | null;
		/** Maximum number of employees in a company */
		max_employee_count?: number | null;
		/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
		min_employee_count_or_null?: number | null;
		/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
		max_employee_count_or_null?: number | null;
		/** Minimum company funding, in USD */
		min_funding_usd?: number | null;
		/** Maximum company funding, in USD */
		max_funding_usd?: number | null;
		/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
		funding_stage_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
		industry_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
		industry_not?: Array<string>;
		/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_or?: Array<number>;
		/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_not?: Array<number>;
		/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
		industry_id_not_or_null?: Array<number>;
		/** Return companies that match any of these keywords */
		company_tags_or?: Array<string>;
		/** Filter by company type. */
		company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
		/** Investors of the company */
		company_investors_or?: Array<string>;
		/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
		company_investors_partial_match_or?: Array<string>;
		/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
		company_technology_slug_not?: Array<string>;
		/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_not?: Array<string>;
		/** Only return YC companies */
		only_yc_companies?: boolean | null;
		/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
		company_location_pattern_or?: Array<string>;
		/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_or?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not_or_null?: Array<string>;
		/** Return companies that belong to any of the company lists passed here */
		company_list_id_or?: Array<number>;
		/** Return companies that don't belong to any of the company lists passed here */
		company_list_id_not?: Array<number>;
		/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
		company_crm_status_or?: Array<string>;
		/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
		company_crm_status_not?: Array<string>;
		/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
		company_linkedin_url_exists?: boolean | null;
		/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
		revealed_company_data?: boolean | null;
		/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
		company_revealed_layers_or?: Array<
			'profile' | 'technographics' | 'buying_intents'
		>;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_gte?: string | null;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_lte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_gte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_lte?: string | null;
		/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
		company_revealed_within_hours?: number | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
		company_not_revealed_within_hours?: number | null;
		/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_lte?: string | null;
		/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_gte?: string | null;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean;
		/** Filter companies by the jobs they have posted. Takes the job filters of the job search endpoint and requires a date filter (`posted_at_max_age_days`, `posted_at_min_age_days`, `posted_at_gte`, `posted_at_lte` or a `discovered_at_*` filter). Returns companies with at least one matching job, or at… */
		job_filters?: TheirstackJobFiltersInputInput | null;
		/** Minimum number of jobs matching `job_filters` a company must have to be returned (thresholds the `num_jobs_found` count). Requires `job_filters` with a date filter, so the count is always computed over the date-bounded set of matching jobs. */
		min_num_jobs_found?: number | null;
		/** Filter by technologies and buying intent topics detected for the company */
		tech_filters?: TheirstackKeywordFiltersInput | null;
	};
	'companies.listBuyingIntents': {
		/** Only return companies that match this TheirStack Company ID exactly. This ID is temporary and internal and will change in the future and become stable. Until then, it is only meant to be used internally by our UI (app.theirstack.com). For deduplication logic, use company_domain or… */
		company_id?: string | null;
		/** Only return companies that match this name exactly, case-sensitively. */
		company_name?: string | null;
		/** Only return companies that match this domain exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain?: string | null;
		/** Return companies whose LinkedIn URL matches this URL exactly. */
		company_linkedin_url?: string | null;
		/** Only return companies that match these names exactly, case-sensitively. Deprecated, use the `company_name` filter instead. */
		company_name_or?: Array<string>;
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
		order_by?: Array<TheirstackColumnSortCompanyTechDetailsInput>;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean | null;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		offset?: number | null;
		/** Page number. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		page?: number | null;
		/** Number of results per page */
		limit?: number | null;
		/** Only return these keywords (technologies or buying intent topics). Case sensitive. Pass slugs. Check out all keywords at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		keyword_slug_or?: Array<string>;
		/** Only return keywords from any of these categories. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
		keyword_category_slug_or?: Array<string>;
		/** Only return keywords from any of these parent categories. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
		keyword_parent_category_slug_or?: Array<string>;
		/** Deprecated: use `keyword_slug_or` instead. Only return these technologies. Case sensitive. Pass slugs. */
		technology_slug_or?: Array<string>;
		/** Deprecated: use `keyword_category_slug_or` instead. Only return keywords from any of these categories. Case sensitive. Pass slugs. */
		technology_category_slug_or?: Array<string>;
		/** Deprecated: use `keyword_parent_category_slug_or` instead. Only return keywords from any of these parent categories. Case sensitive. Pass slugs. */
		technology_parent_category_slug_or?: Array<string>;
		/** The rank measures how common a keyword (technology or buying intent topic) is within its category for a company. The keyword most mentioned among similar ones by a company has a rank of 1, the second 2, etc. Useful to keep only the primary technology or topic of each category. */
		max_rank?: number | null;
		/** Minimum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
		min_jobs?: number | null;
		/** Maximum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
		max_jobs?: number | null;
		/** Minimum value of relative_occurrence_within_category for each keyword (technology or buying intent topic). Higher values increase the probability that the company actually uses the technology or cares about the topic, because a higher share of the mentions within that category are of this keyword. */
		min_relative_occurrence?: number | null;
		/** Only return keywords (technologies or buying intent topics) where the first time they were found was after or on this date. Format: "YYYY-MM-DD" */
		first_date_found_gte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the first time they were found was before or on this date. Format: "YYYY-MM-DD" */
		first_date_found_lte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the last time they were found was after or on this date. Format: "YYYY-MM-DD" */
		last_date_found_gte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the last time they were found was before or on this date. Format: "YYYY-MM-DD" */
		last_date_found_lte?: string | null;
		/** Only return keywords (technologies or buying intent topics) detected with any of these confidence levels. Available values: "high", "medium", "low" */
		confidence_or?: Array<'low' | 'medium' | 'high'>;
	};
	'companies.listTechnologies': {
		/** Only return companies that match this TheirStack Company ID exactly. This ID is temporary and internal and will change in the future and become stable. Until then, it is only meant to be used internally by our UI (app.theirstack.com). For deduplication logic, use company_domain or… */
		company_id?: string | null;
		/** Only return companies that match this name exactly, case-sensitively. */
		company_name?: string | null;
		/** Only return companies that match this domain exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain?: string | null;
		/** Return companies whose LinkedIn URL matches this URL exactly. */
		company_linkedin_url?: string | null;
		/** Only return companies that match these names exactly, case-sensitively. Deprecated, use the `company_name` filter instead. */
		company_name_or?: Array<string>;
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
		order_by?: Array<TheirstackColumnSortCompanyTechDetailsInput>;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean | null;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		offset?: number | null;
		/** Page number. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		page?: number | null;
		/** Number of results per page */
		limit?: number | null;
		/** Only return these keywords (technologies or buying intent topics). Case sensitive. Pass slugs. Check out all keywords at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		keyword_slug_or?: Array<string>;
		/** Only return keywords from any of these categories. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
		keyword_category_slug_or?: Array<string>;
		/** Only return keywords from any of these parent categories. Case sensitive. Pass slugs. Check out all keyword categories at [GET /v1/catalog/keywords/categories](https://theirstack.com/en/docs/api-reference/catalog/list_keyword_categories_v1) */
		keyword_parent_category_slug_or?: Array<string>;
		/** Deprecated: use `keyword_slug_or` instead. Only return these technologies. Case sensitive. Pass slugs. */
		technology_slug_or?: Array<string>;
		/** Deprecated: use `keyword_category_slug_or` instead. Only return keywords from any of these categories. Case sensitive. Pass slugs. */
		technology_category_slug_or?: Array<string>;
		/** Deprecated: use `keyword_parent_category_slug_or` instead. Only return keywords from any of these parent categories. Case sensitive. Pass slugs. */
		technology_parent_category_slug_or?: Array<string>;
		/** The rank measures how common a keyword (technology or buying intent topic) is within its category for a company. The keyword most mentioned among similar ones by a company has a rank of 1, the second 2, etc. Useful to keep only the primary technology or topic of each category. */
		max_rank?: number | null;
		/** Minimum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
		min_jobs?: number | null;
		/** Maximum number of jobs in which each company mentions the keyword (technology or buying intent topic) */
		max_jobs?: number | null;
		/** Minimum value of relative_occurrence_within_category for each keyword (technology or buying intent topic). Higher values increase the probability that the company actually uses the technology or cares about the topic, because a higher share of the mentions within that category are of this keyword. */
		min_relative_occurrence?: number | null;
		/** Only return keywords (technologies or buying intent topics) where the first time they were found was after or on this date. Format: "YYYY-MM-DD" */
		first_date_found_gte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the first time they were found was before or on this date. Format: "YYYY-MM-DD" */
		first_date_found_lte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the last time they were found was after or on this date. Format: "YYYY-MM-DD" */
		last_date_found_gte?: string | null;
		/** Only return keywords (technologies or buying intent topics) where the last time they were found was before or on this date. Format: "YYYY-MM-DD" */
		last_date_found_lte?: string | null;
		/** Only return keywords (technologies or buying intent topics) detected with any of these confidence levels. Available values: "high", "medium", "low" */
		confidence_or?: Array<'low' | 'medium' | 'high'>;
	};
	'companies.search': {
		/** Specify technology slugs to include detailed technology usage information for each company. The response will include a 'technologies_found' field containing metrics like confidence score, ranking, and job count for each specified technology. Note: If a technology is not listed for a company, it… */
		expand_technology_slugs?: Array<string>;
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default */
		order_by?: Array<TheirstackColumnSortCompanySearchInput>;
		/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
		company_name_or?: Array<string>;
		/** Only return companies that match these names exactly, case-insensitively. */
		company_name_case_insensitive_or?: Array<string>;
		/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
		company_id_or?: Array<string>;
		/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
		company_id_not?: Array<string>;
		/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
		company_domain_or?: Array<string>;
		/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain_not?: Array<string>;
		/** Only return companies that don't match these names exactly, case-sensitively. */
		company_name_not?: Array<string>;
		/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
		company_name_partial_match_or?: Array<string>;
		/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
		company_name_partial_match_not?: Array<string>;
		/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
		company_linkedin_url_or?: Array<string>;
		/** Return companies that have any of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have a domain OR a linkedin_url set. */
		property_exists_or?: Array<'domain' | 'linkedin_url'>;
		/** Return companies that have all of these fields not null. For example, if you pass ['domain', 'linkedin_url'], it will return companies that have both domain AND linkedin_url set. */
		property_exists_and?: Array<'domain' | 'linkedin_url'>;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
		offset?: number;
		/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
		page?: number;
		/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string | null;
		/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
		company_description_pattern_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
		company_description_pattern_not?: Array<string>;
		/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
		company_description_pattern_accent_insensitive?: boolean | null;
		/** Minimum company revenue, in USD */
		min_revenue_usd?: number | null;
		/** Maximum company revenue, in USD */
		max_revenue_usd?: number | null;
		/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
		min_revenue_usd_or_null?: number | null;
		/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
		max_revenue_usd_or_null?: number | null;
		/** Minimum number of employees in a company */
		min_employee_count?: number | null;
		/** Maximum number of employees in a company */
		max_employee_count?: number | null;
		/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
		min_employee_count_or_null?: number | null;
		/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
		max_employee_count_or_null?: number | null;
		/** Minimum company funding, in USD */
		min_funding_usd?: number | null;
		/** Maximum company funding, in USD */
		max_funding_usd?: number | null;
		/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
		funding_stage_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
		industry_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
		industry_not?: Array<string>;
		/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_or?: Array<number>;
		/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_not?: Array<number>;
		/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
		industry_id_not_or_null?: Array<number>;
		/** Return companies that match any of these keywords */
		company_tags_or?: Array<string>;
		/** Filter by company type. */
		company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
		/** Investors of the company */
		company_investors_or?: Array<string>;
		/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
		company_investors_partial_match_or?: Array<string>;
		/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
		company_technology_slug_not?: Array<string>;
		/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_not?: Array<string>;
		/** Only return YC companies */
		only_yc_companies?: boolean | null;
		/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
		company_location_pattern_or?: Array<string>;
		/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_or?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not_or_null?: Array<string>;
		/** Return companies that belong to any of the company lists passed here */
		company_list_id_or?: Array<number>;
		/** Return companies that don't belong to any of the company lists passed here */
		company_list_id_not?: Array<number>;
		/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
		company_crm_status_or?: Array<string>;
		/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
		company_crm_status_not?: Array<string>;
		/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
		company_linkedin_url_exists?: boolean | null;
		/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
		revealed_company_data?: boolean | null;
		/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
		company_revealed_layers_or?: Array<
			'profile' | 'technographics' | 'buying_intents'
		>;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_gte?: string | null;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_lte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_gte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_lte?: string | null;
		/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
		company_revealed_within_hours?: number | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
		company_not_revealed_within_hours?: number | null;
		/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_lte?: string | null;
		/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_gte?: string | null;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean;
		/** Filter companies by the jobs they have posted. Takes the job filters of the job search endpoint and requires a date filter (`posted_at_max_age_days`, `posted_at_min_age_days`, `posted_at_gte`, `posted_at_lte` or a `discovered_at_*` filter). Returns companies with at least one matching job, or at… */
		job_filters?: TheirstackJobFiltersInputInput | null;
		/** Minimum number of jobs matching `job_filters` a company must have to be returned (thresholds the `num_jobs_found` count). Requires `job_filters` with a date filter, so the count is always computed over the date-bounded set of matching jobs. */
		min_num_jobs_found?: number | null;
		/** Filter by technologies and buying intent topics detected for the company */
		tech_filters?: TheirstackKeywordFiltersInput | null;
	};
	'companyLists.addByFilter': {
		list_id: number;
		/** Company IDs to add, the `id` of each company in a company search result */
		company_ids: Array<string>;
	};
	'companyLists.addToMany': {
		/** IDs of the company lists to add the companies to */
		list_ids?: Array<number>;
		/** Company IDs to add, the `id` of each company in a company search result */
		company_ids?: Array<string>;
	};
	'companyLists.create': {
		/** Name of the company list */
		name: string;
	};
	'companyLists.delete': {
		list_id: number;
	};
	'companyLists.duplicate': {
		list_id: number;
	};
	'companyLists.get': {
		list_id: number;
	};
	'companyLists.list': Record<string, never>;
	'companyLists.listCompanies': {
		list_id: number;
		/** Order by field */
		order_by?: 'revealed_at' | 'name';
		/** Order direction */
		order_direction?: 'asc' | 'desc';
		/** Pass a partial company name to filter the list of companies */
		company_name_partial?: string;
		/** Number of results per page */
		limit?: number;
		/** Page number. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		page?: number;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). */
		offset?: number;
	};
	'companyLists.removeCompanies': {
		list_id: number;
		/** Company IDs to remove, the `id` of each company in a company search result */
		company_ids?: Array<string>;
	};
	'companyLists.rename': {
		list_id: number;
		/** New name of the company list */
		new_name: string;
	};
	'credits.getRevealsSummary': Record<string, never>;
	'credits.getUsageFacets': {
		start_datetime?: string | null;
		end_datetime?: string | null;
	};
	'credits.listUsage': {
		/** Start datetime in ISO format (e.g., 2023-01-01T00:00:00) */
		start_datetime?: string | null;
		/** End datetime in ISO format (e.g., 2023-01-01T23:59:59) */
		end_datetime?: string | null;
		group_by?: 'search_pattern' | 'endpoint' | 'origin' | null;
		/** Only charges associated with this canonical search pattern. */
		search_pattern_key?: string | null;
		is_origin_app?: boolean | null;
		origin?: TheirstackRequestSourceInput | null;
		api_key_id?: string | null;
		/** Filter by search type. */
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Match any exact request URL path; unassigned selects charges without a recorded endpoint. Intersects the singular endpoint filter. */
		endpoints?: Array<string> | null;
		/** Match any HTTP response status code. */
		status_codes?: Array<number> | null;
		/** Match any recorded origin; webhook requires a linked webhook event and unassigned selects missing attribution. Intersects the singular origin filter. */
		origins?: Array<TheirstackUsageOriginInput> | null;
		/** Exact request URL path, e.g. /v1/jobs/search; host and query string are ignored. */
		endpoint?: string | null;
		/** IANA timezone, such as Europe/Madrid. */
		timezone?: string;
	};
	'datasets.createCredentials': Record<string, never>;
	'datasets.list': Record<string, never>;
	'emailPreferences.get': Record<string, never>;
	'emailPreferences.update': {
		usage?: {
			/** Receive emails as your credit usage approaches or reaches the limit (70%, 90%, depleted) */
			credit_usage_alerts?: boolean;
		};
		alerts?: {
			/** Receive emails when your searches/exports have new matching records */
			export_reengage?: boolean;
			/** Receive an email with the download link when an export finishes */
			export_notifications?: boolean;
		};
		onboarding?: {
			/** Welcome emails and product tips during your first days using TheirStack */
			onboarding_emails?: boolean;
		};
	};
	'jobs.count': {
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
		order_by?: Array<TheirstackColumnSortJobSearchInput>;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
		offset?: number;
		/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
		page?: number;
		/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string | null;
		/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
		job_title_or?: Array<string>;
		/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
		job_title_not?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
		job_title_pattern_and?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
		job_title_pattern_or?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
		job_title_pattern_not?: Array<string>;
		/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
		job_country_code_or?: Array<string>;
		/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
		job_country_code_not?: Array<string>;
		/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
		posted_at_max_age_days?: number | null;
		/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
		posted_at_min_age_days?: number | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
		posted_at_gte?: string | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
		posted_at_lte?: string | null;
		/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
		discovered_at_max_age_days?: number | null;
		/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
		discovered_at_min_age_days?: number | null;
		/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
		discovered_at_gte?: string | null;
		/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
		discovered_at_lte?: string | null;
		/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
		job_description_pattern_or?: Array<string>;
		/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
		job_description_pattern_not?: Array<string>;
		/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
		job_description_pattern_and?: Array<string>;
		/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
		job_description_pattern_is_case_insensitive?: boolean | null;
		/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
		job_description_contains_or?: Array<string>;
		/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
		job_description_contains_not?: Array<string>;
		/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
		job_description_pattern_case_sensitive_or?: Array<string>;
		/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
		remote?: boolean | null;
		/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
		workplace_types_or?: Array<TheirstackWorkplaceTypeInput> | null;
		/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
		only_jobs_with_reports_to?: boolean | null;
		/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
		reports_to_exists?: boolean | null;
		/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
		final_url_exists?: boolean | null;
		/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
		only_jobs_with_hiring_managers?: boolean | null;
		/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
		hiring_managers_exists?: boolean | null;
		/** Get jobs with these IDs only. */
		job_id_or?: Array<number>;
		/** Exclude jobs with these IDs. */
		job_id_not?: Array<number>;
		/** Internal export lookup keys for fetching a materialized job batch. */
		job_export_key_or?: Array<TheirstackJobExportKeyInput>;
		/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
		job_ids?: Array<number>;
		/** Will return jobs where the seniority is any of the ones passed here */
		job_seniority_or?: Array<
			'c_level' | 'staff' | 'senior' | 'junior' | 'mid_level'
		>;
		/** Minimum annual salary in USD. For example, 100000 means $100,000. */
		min_salary_usd?: number | null;
		/** Maximum annual salary in USD. For example, 150000 means $150,000. */
		max_salary_usd?: number | null;
		/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
		job_technology_slug_or?: Array<string>;
		/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
		job_technology_slug_not?: Array<string>;
		/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
		job_technology_slug_and?: Array<string>;
		/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_or?: Array<string>;
		/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_and?: Array<string>;
		/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_not?: Array<string>;
		/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
		job_location_pattern_or?: Array<string>;
		/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
		job_location_pattern_not?: Array<string>;
		/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
		job_location_or?: Array<TheirstackJobLocationFilterInput>;
		/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
		job_location_not?: Array<TheirstackJobLocationFilterInput>;
		/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
		url_domain_or?: Array<string>;
		/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
		url_domain_not?: Array<string>;
		/** Regex patterns to match job sources. Case-insensitive. */
		scraper_name_pattern_or?: Array<string>;
		/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
		easy_apply?: boolean | null;
		/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
		easy_apply_or_null?: boolean | null;
		/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
		employment_statuses_or?: Array<TheirstackCommitmentInput> | null;
		/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
		is_closed?: boolean | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
		closed_at_gte?: string | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
		closed_at_lte?: string | null;
		/** Return jobs that have any of these fields not null. For example, if you pass ['final_url'], it will return jobs that have a final_url set. This field also supports chaining of fields. For example, if you pass ['company_object.domain', 'company_object.linkedin_url'], it will return jobs that have… */
		property_exists_or?: Array<
			| 'company_object.domain'
			| 'company_object.linkedin_url'
			| 'final_url'
			| 'hiring_team'
			| 'employment_statuses'
		>;
		/** Return jobs that have all of these fields not null. For example, if you pass ['company_object.domain', 'final_url'], it will only return jobs that have both a company domain and a final_url set. */
		property_exists_and?: Array<
			| 'company_object.domain'
			| 'company_object.linkedin_url'
			| 'final_url'
			| 'hiring_team'
			| 'employment_statuses'
		>;
		/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
		company_name_or?: Array<string>;
		/** Only return companies that match these names exactly, case-insensitively. */
		company_name_case_insensitive_or?: Array<string>;
		/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
		company_id_or?: Array<string>;
		/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
		company_id_not?: Array<string>;
		/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
		company_domain_or?: Array<string>;
		/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain_not?: Array<string>;
		/** Only return companies that don't match these names exactly, case-sensitively. */
		company_name_not?: Array<string>;
		/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
		company_name_partial_match_or?: Array<string>;
		/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
		company_name_partial_match_not?: Array<string>;
		/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
		company_linkedin_url_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
		company_description_pattern_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
		company_description_pattern_not?: Array<string>;
		/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
		company_description_pattern_accent_insensitive?: boolean | null;
		/** Minimum company revenue, in USD */
		min_revenue_usd?: number | null;
		/** Maximum company revenue, in USD */
		max_revenue_usd?: number | null;
		/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
		min_revenue_usd_or_null?: number | null;
		/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
		max_revenue_usd_or_null?: number | null;
		/** Minimum number of employees in a company */
		min_employee_count?: number | null;
		/** Maximum number of employees in a company */
		max_employee_count?: number | null;
		/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
		min_employee_count_or_null?: number | null;
		/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
		max_employee_count_or_null?: number | null;
		/** Minimum company funding, in USD */
		min_funding_usd?: number | null;
		/** Maximum company funding, in USD */
		max_funding_usd?: number | null;
		/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
		funding_stage_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
		industry_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
		industry_not?: Array<string>;
		/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_or?: Array<number>;
		/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_not?: Array<number>;
		/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
		industry_id_not_or_null?: Array<number>;
		/** Return companies that match any of these keywords */
		company_tags_or?: Array<string>;
		/** Filter by company type. */
		company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
		/** Investors of the company */
		company_investors_or?: Array<string>;
		/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
		company_investors_partial_match_or?: Array<string>;
		/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
		company_technology_slug_not?: Array<string>;
		/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_not?: Array<string>;
		/** Only return YC companies */
		only_yc_companies?: boolean | null;
		/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
		company_location_pattern_or?: Array<string>;
		/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_or?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not_or_null?: Array<string>;
		/** Return companies that belong to any of the company lists passed here */
		company_list_id_or?: Array<number>;
		/** Return companies that don't belong to any of the company lists passed here */
		company_list_id_not?: Array<number>;
		/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
		company_crm_status_or?: Array<string>;
		/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
		company_crm_status_not?: Array<string>;
		/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
		company_linkedin_url_exists?: boolean | null;
		/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
		revealed_company_data?: boolean | null;
		/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
		company_revealed_layers_or?: Array<
			'profile' | 'technographics' | 'buying_intents'
		>;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_gte?: string | null;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_lte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_gte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_lte?: string | null;
		/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
		company_revealed_within_hours?: number | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
		company_not_revealed_within_hours?: number | null;
		/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_lte?: string | null;
		/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_gte?: string | null;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean;
		/** Filter jobs by whether the caller's team holds them revealed now. `true` returns only the jobs revealed in the last 90 days; `false` returns only the ones it does not hold. Unlike `revealed_company_data`, which filters jobs by their company, this looks at the job itself. Only for accounts on one… */
		job_revealed?: boolean | null;
		/** Return only jobs the caller's team revealed at or after this ISO-8601 timestamp, including reveals that have expired, which cost a credit to see again. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only… */
		job_revealed_at_gte?: string | null;
		/** Return only jobs the caller's team revealed at or before this ISO-8601 timestamp. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only for accounts on one credit balance: on any other account it fails. A job… */
		job_revealed_at_lte?: string | null;
		/** Exclude jobs the caller's team revealed at or after this ISO-8601 timestamp. Combine with `job_not_revealed_at_lte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
		job_not_revealed_at_gte?: string | null;
		/** Exclude jobs the caller's team revealed at or before this ISO-8601 timestamp. Combine with `job_not_revealed_at_gte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
		job_not_revealed_at_lte?: string | null;
	};
	'jobs.search': {
		/** List of column objects. You can pass several columns to order by, in order of priority. Only `field` is required, `desc` is True by default. */
		order_by?: Array<TheirstackColumnSortJobSearchInput>;
		/** Number of results to skip. Required for [offset-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns the first 5 pages only, so the offset must stay below 5 times `limit`; paid plans have no cap. */
		offset?: number;
		/** Page number, starting at 0. Required when using [page-based pagination](https://theirstack.com/en/docs/api-reference/pagination). In search, the free plan returns pages 0 to 4 only; paid plans have no cap. */
		page?: number;
		/** Number of results per page. In search, up to 25 on the free plan and 500 on paid plans. To get only the totals, use the count endpoint (`POST /v1/jobs/search/count` or `POST /v1/companies/search/count`) instead of a search. */
		limit?: number;
		/** Cursor for pagination */
		cursor?: string | null;
		/** Keyword-based patterns to match job titles. Case-insensitive. Returns jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` matches titles such as `VP of Marketing` or `Marketing VP, EMEA`. Passing `["software engineer", "data scientist"]`… */
		job_title_or?: Array<string>;
		/** Keyword-based patterns to exclude job titles. Case-insensitive. Excludes jobs whose title contains all the words in any of the patterns, in any order. For example, `marketing vp` excludes titles such as `VP of Marketing` or `Marketing VP, EMEA`. A value with a comma returns a 422: remove the… */
		job_title_not?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Only jobs with title that match all of these patterns will be returned. */
		job_title_pattern_and?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title matches any of the patterns will be returned. */
		job_title_pattern_or?: Array<string>;
		/** Regex patterns to match job titles. Case-insensitive. Jobs whose job title doesn't match any of the patterns will be returned. */
		job_title_pattern_not?: Array<string>;
		/** 2-letter ISO country code of the location of the job. Can pass more than 1 */
		job_country_code_or?: Array<string>;
		/** 2-letter ISO country code of the location of the job. Can pass more than 1. Will exclude jobs from these countries */
		job_country_code_not?: Array<string>;
		/** Date posted max age in days. If 0, only return jobs posted today. If 1, from today and yesterday, etc. */
		posted_at_max_age_days?: number | null;
		/** Date posted min age in days. If 1, only return jobs posted until yesterday. If 30, until 30 days ago, etc. Combine it with `posted_at_max_age_days` for a range that moves with today: `posted_at_max_age_days: 90` and `posted_at_min_age_days: 30` return jobs posted between 90 and 30 days ago. */
		posted_at_min_age_days?: number | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or after will be returned. A datetime is accepted too and only its date in UTC is used. */
		posted_at_gte?: string | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only jobs published in this date or before will be returned. A datetime is accepted too and only its date in UTC is used. */
		posted_at_lte?: string | null;
		/** If 0, only return jobs added to our database in the current day. If 1, from today and yesterday, etc. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
		discovered_at_max_age_days?: number | null;
		/** If 1, only return jobs discovered by TheirStack until yesterday. If 2, until 2 days ago, etc. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
		discovered_at_min_age_days?: number | null;
		/** Only jobs discovered by TheirStack on this date or datetime or after will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we only search jobs posted up to 90 days before this window starts. Jobs are stored by posting date, so a search needs a… */
		discovered_at_gte?: string | null;
		/** Only jobs discovered by TheirStack on this date or datetime or before will be returned. In UTC timezone. Counts as the required date filter. Without a `posted_at_*` filter, we also limit the posting date to the same day, since a job is never posted after we find it. */
		discovered_at_lte?: string | null;
		/** Regex patterns to look for in job descriptions. Matches jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: for literal… */
		job_description_pattern_or?: Array<string>;
		/** Regex patterns to exclude from job descriptions. Excludes jobs whose description matches ANY pattern. Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows: to exclude… */
		job_description_pattern_not?: Array<string>;
		/** Regex patterns that must ALL match the job description (AND logic). Case-sensitive; start a pattern with (?i) for case-insensitive matching. Regex description searches do not use the word/phrase text index and are slower across large posting windows. For literal whole words or phrases, prefer… */
		job_description_pattern_and?: Array<string>;
		/** Deprecated. Has no effect. For new description searches, use job_description_contains_or with literal whole words or phrases. */
		job_description_pattern_is_case_insensitive?: boolean | null;
		/** Recommended filter for searching job descriptions. Pass literal whole words or phrases, not regex. Matches ANY entry (OR); words within a phrase must be adjacent and in order. Whole words only: 'quality' does not match 'inequality'. Uses the word/phrase text index when indexed description search… */
		job_description_contains_or?: Array<string>;
		/** Exclude jobs whose descriptions contain ANY of these literal whole words or phrases. Uses the same word/phrase matching as job_description_contains_or, including adjacent words in order. Pass plain text, not regex. Uses the indexed description representation when enabled; exclusions alone can… */
		job_description_contains_not?: Array<string>;
		/** Deprecated. For new searches, use job_description_contains_or with literal whole words or phrases. Retained for existing integrations as a case-sensitive regex filter, equivalent to job_description_pattern_or. Regex description searches do not use the word/phrase text index. */
		job_description_pattern_case_sensitive_or?: Array<string>;
		/** Deprecated. Use workplace_types_or instead. True: only show remote jobs. False: only show non-remote jobs. None: show all jobs. */
		remote?: boolean | null;
		/** Filter jobs by workplace type. Returns jobs that match any of the specified workplace types. `on_site` matches jobs that are neither hybrid nor remote. If no values are provided or an empty list is sent, jobs are not filtered by workplace type. */
		workplace_types_or?: Array<TheirstackWorkplaceTypeInput> | null;
		/** Only return jobs where we identified the role the hired person would report to. Deprecated field, use reports_to_exists instead. */
		only_jobs_with_reports_to?: boolean | null;
		/** Only return jobs where we identified the role the hired person would report to. If True, only return jobs where we identified the role the hired person would report to. If False, only return jobs where we didn't identify the role the hired person would report to. If None, return all jobs. */
		reports_to_exists?: boolean | null;
		/** (Use `property_exists_or / property_exists_and` instead) Only return jobs with a final URL. Typically jobs that were originally posted on an ATS. If True, only return jobs with a final URL. If False, only return jobs without a final URL. If None, return all jobs. */
		final_url_exists?: boolean | null;
		/** Only return jobs with a hiring manager. If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
		only_jobs_with_hiring_managers?: boolean | null;
		/** (Use `property_exists_or / property_exists_and` instead) If True, only return jobs with a hiring manager. If False, only return jobs without a hiring manager. If None, return all jobs. */
		hiring_managers_exists?: boolean | null;
		/** Get jobs with these IDs only. */
		job_id_or?: Array<number>;
		/** Exclude jobs with these IDs. */
		job_id_not?: Array<number>;
		/** Internal export lookup keys for fetching a materialized job batch. */
		job_export_key_or?: Array<TheirstackJobExportKeyInput>;
		/** Get jobs with these IDs only. Deprecated parameter, use job_id_or instead. */
		job_ids?: Array<number>;
		/** Will return jobs where the seniority is any of the ones passed here */
		job_seniority_or?: Array<
			'c_level' | 'staff' | 'senior' | 'junior' | 'mid_level'
		>;
		/** Minimum annual salary in USD. For example, 100000 means $100,000. */
		min_salary_usd?: number | null;
		/** Maximum annual salary in USD. For example, 150000 means $150,000. */
		max_salary_usd?: number | null;
		/** Will return jobs where any of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. If you pass more than one… */
		job_technology_slug_or?: Array<string>;
		/** Will return jobs where none of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
		job_technology_slug_not?: Array<string>;
		/** Will return jobs where all of these technologies appear. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology`. */
		job_technology_slug_and?: Array<string>;
		/** Will return jobs where any of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_or?: Array<string>;
		/** Will return jobs where all of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_and?: Array<string>;
		/** Will return jobs where none of these keyword slugs appear. Case sensitive. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		job_keyword_slug_not?: Array<string>;
		/** Regex patterns to match job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be returned. WARNING: Deprecated parameter. Use… */
		job_location_pattern_or?: Array<string>;
		/** Regex patterns to exclude job locations. Case-insensitive. Searches both the location field and the enhanced locations array (using normalized city and state name fields within each location element). Jobs matching ANY of the provided patterns will be EXCLUDED from results. WARNING: Deprecated… */
		job_location_pattern_not?: Array<string>;
		/** Filter jobs by location. Returns jobs whose locations match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the [locations… */
		job_location_or?: Array<TheirstackJobLocationFilterInput>;
		/** Filter jobs by location. Returns jobs whose locations DO NOT match ANY of the specified location criteria. Each location criteria is specified using a JobLocationFilter object such as `{"id": 5128581}`; a bare id (`5128581`) is accepted too. Location names are not: find the ids with the… */
		job_location_not?: Array<TheirstackJobLocationFilterInput>;
		/** Include jobs only if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will match URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
		url_domain_or?: Array<string>;
		/** Exclude jobs if their URL domain (from `url` or `source_url`) is in the provided case-insensitive list. For example, ['greenhouse.io', 'workable.com'] will exclude URLs containing 'greenhouse.io' or 'workable.com'. Refer to our list of sources at https://theirstack.com/en/docs/data/job/sources. */
		url_domain_not?: Array<string>;
		/** Regex patterns to match job sources. Case-insensitive. */
		scraper_name_pattern_or?: Array<string>;
		/** If True, only return jobs where the candidate applies inside the job board with their profile there (LinkedIn Easy Apply, Indeed Apply). If False, only return jobs that send the candidate to the company's website or ATS, including jobs published on the company's own ATS. Jobs whose source… */
		easy_apply?: boolean | null;
		/** Same as easy_apply, but also returns jobs whose source doesn't say how to apply. */
		easy_apply_or_null?: boolean | null;
		/** Filter jobs by employment status. Returns jobs that match any of the specified employment types. If no values are provided or an empty list is sent, all jobs regardless of employment status will be returned. */
		employment_statuses_or?: Array<TheirstackCommitmentInput> | null;
		/** If True, only return closed jobs (jobs where TheirStack detected the posting was closed). If False, only return open jobs whose date_posted is within the last 200 days: older jobs are no longer checked and most of them are closed at the source. If None, return all jobs regardless of closure status. */
		is_closed?: boolean | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or after. */
		closed_at_gte?: string | null;
		/** ISO 8601 date string (yyyy-mm-dd). Only return jobs closed on this date or before. */
		closed_at_lte?: string | null;
		/** Return jobs that have any of these fields not null. For example, if you pass ['final_url'], it will return jobs that have a final_url set. This field also supports chaining of fields. For example, if you pass ['company_object.domain', 'company_object.linkedin_url'], it will return jobs that have… */
		property_exists_or?: Array<
			| 'company_object.domain'
			| 'company_object.linkedin_url'
			| 'final_url'
			| 'hiring_team'
			| 'employment_statuses'
		>;
		/** Return jobs that have all of these fields not null. For example, if you pass ['company_object.domain', 'final_url'], it will only return jobs that have both a company domain and a final_url set. */
		property_exists_and?: Array<
			| 'company_object.domain'
			| 'company_object.linkedin_url'
			| 'final_url'
			| 'hiring_team'
			| 'employment_statuses'
		>;
		/** Only return companies that match these names exactly, case-sensitively. This filter acts as an OR filter, so if you pass more than one company name, it will return companies that match any of the names. */
		company_name_or?: Array<string>;
		/** Only return companies that match these names exactly, case-insensitively. */
		company_name_case_insensitive_or?: Array<string>;
		/** Only return companies that match these IDs exactly. This filter acts as an OR filter, so if you pass more than one company ID, it will return companies that match any of the IDs. */
		company_id_or?: Array<string>;
		/** Exclude companies that match these IDs. This filter acts as a NOT filter, so if you pass more than one company ID, it will exclude companies that match any of the IDs. */
		company_id_not?: Array<string>;
		/** Only return companies that match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). This filter acts as an OR filter, so if you pass more than one company domain, it will return companies that match any of the domains. */
		company_domain_or?: Array<string>;
		/** Only return companies that don't match these domains exactly. It accepts full urls (https://www.google.com/) and emails (andrew@stripe.com). */
		company_domain_not?: Array<string>;
		/** Only return companies that don't match these names exactly, case-sensitively. */
		company_name_not?: Array<string>;
		/** Company names. Will return companies whose name contains any of the substrings passed here, case-insensitively. For example, if you pass "google", it will return "Google", "Google LLC", "Google Inc", etc. */
		company_name_partial_match_or?: Array<string>;
		/** Company names. Will return companies whose name doesn't contain any of the substrings passed here, case-insensitively. For example, if you pass 'google', it will exclude 'Google', 'Google LLC', 'Google Inc', etc. */
		company_name_partial_match_not?: Array<string>;
		/** Return companies whose LinkedIn page matches any of the values passed here. Both forms of LinkedIn company URL work — the vanity slug (`https://www.linkedin.com/company/google/`) and the numeric company ID (`https://www.linkedin.com/company/1038`) — as do a bare slug (`google`) and a bare… */
		company_linkedin_url_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will return companies that match any of the patterns. */
		company_description_pattern_or?: Array<string>;
		/** Case-insensitive patterns to match in the company description. Will exclude companies that match any of the patterns. */
		company_description_pattern_not?: Array<string>;
		/** Set to True to make company description searches accent insensitive. For example, "á" will match "a" as well. */
		company_description_pattern_accent_insensitive?: boolean | null;
		/** Minimum company revenue, in USD */
		min_revenue_usd?: number | null;
		/** Maximum company revenue, in USD */
		max_revenue_usd?: number | null;
		/** Minimum company revenue, in USD. Also returns companies with unknown revenue. */
		min_revenue_usd_or_null?: number | null;
		/** Maximum company revenue, in USD. Also returns companies with unknown revenue. */
		max_revenue_usd_or_null?: number | null;
		/** Minimum number of employees in a company */
		min_employee_count?: number | null;
		/** Maximum number of employees in a company */
		max_employee_count?: number | null;
		/** Minimum number of employees in a company. If we don't have company size information, we will return it as well. */
		min_employee_count_or_null?: number | null;
		/** Maximum number of employees in a company. If we don't have company size information, we will return it as well. */
		max_employee_count_or_null?: number | null;
		/** Minimum company funding, in USD */
		min_funding_usd?: number | null;
		/** Maximum company funding, in USD */
		max_funding_usd?: number | null;
		/** Funding stages of companies returned. Possible values: ['angel', 'convertible_note', 'debt_financing', 'equity_crowdfunding', 'other', 'private_equity', 'seed', 'series_a', 'series_b', 'series_c', 'series_d', 'series_e', 'series_f', 'series_g', 'series_h', 'venture_round_not_specified',… */
		funding_stage_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will only include companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated… */
		industry_or?: Array<string>;
		/** Names of industries, case-insensitive. Results will exclude companies that belong to any of the industries specified in this parameter. Available values: [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) WARNING: Deprecated parameter.… */
		industry_not?: Array<string>;
		/** Industry codes. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_or?: Array<number>;
		/** Industry ids to exclude. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET /v0/catalog/industries](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_industries_v0) */
		industry_id_not?: Array<number>;
		/** Industry ids to exclude. Companies whose industry we don't know are returned as well. You can use any of [LinkedIn's Industry Codes V2](https://learn.microsoft.com/en-us/linkedin/shared/references/reference-tables/industry-codes-v2) or [GET… */
		industry_id_not_or_null?: Array<number>;
		/** Return companies that match any of these keywords */
		company_tags_or?: Array<string>;
		/** Filter by company type. */
		company_type?: 'recruiting_agency' | 'direct_employer' | 'all' | null;
		/** Investors of the company */
		company_investors_or?: Array<string>;
		/** Investors of the company. Will return companies for which any of their investors contains any of the substrings passed here. For example, if you pass 'andree', all funds that match it (like 'Andreessen Horowitz', 'Andreessen Horowitz LLC', etc). */
		company_investors_partial_match_or?: Array<string>;
		/** Return results from companies that have mentioned any of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these technologies in their jobs (in job searches, not necessarily in the jobs returned). Case sensitive. Pass slugs. Check out all the technologies we track at [GET… */
		company_technology_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these technologies in their jobs. Case sensitive. Pass slugs. Check out all the technologies we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) with `keyword_type=technology` */
		company_technology_slug_not?: Array<string>;
		/** Return results from companies that have mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_or?: Array<string>;
		/** Return results from companies that have mentioned all of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_and?: Array<string>;
		/** Return results from companies that haven't mentioned any of these keywords in their jobs. Case sensitive. Pass slugs. Check out all the keywords we track at [GET /v0/catalog/keywords](https://theirstack.com/en/docs/api-reference/catalog/get_catalog_keywords_v0) */
		company_keyword_slug_not?: Array<string>;
		/** Only return YC companies */
		only_yc_companies?: boolean | null;
		/** Return companies whose city matches any of the patterns passed here. Case insensitive. For example, if you pass 'san francisco', it will return companies whose city is 'San Francisco', 'San Francisco Bay Area', etc. */
		company_location_pattern_or?: Array<string>;
		/** Return companies whose HQ country code is any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_or?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not?: Array<string>;
		/** Return companies whose HQ country code is not any of the ones passed here. Companies whose country we don't know are returned as well. Pass ISO 3166-1 alpha-2 codes, e.g. US, GB. */
		company_country_code_not_or_null?: Array<string>;
		/** Return companies that belong to any of the company lists passed here */
		company_list_id_or?: Array<number>;
		/** Return companies that don't belong to any of the company lists passed here */
		company_list_id_not?: Array<number>;
		/** Return companies with any of these statuses in the CRM connected to your workspace: the keys of your own statuses (`customer`, `open_deal` and `former_customer` to start with), `in_crm` for any other company the CRM holds, and `no_crm_match` for companies it doesn't. A status your workspace no… */
		company_crm_status_or?: Array<string>;
		/** Return companies with none of these statuses in the CRM connected to your workspace. Takes the same values as `company_crm_status_or`. Webhooks and sales signals can't use this filter yet. */
		company_crm_status_not?: Array<string>;
		/** (Use `property_exists_or / property_exists_and` instead) Only return companies with a LinkedIn URL */
		company_linkedin_url_exists?: boolean | null;
		/** Filter companies (or jobs by their company) by whether the caller's team has them revealed. A company counts as revealed for 90 days after the team reveals it. `true` returns only revealed companies; `false` returns only companies the team has not revealed in the last 90 days, including the ones… */
		revealed_company_data?: boolean | null;
		/** Filter companies (or jobs by their company) to the ones whose tech stack (`technographics`) or buying intents (`buying_intents`) the caller's team holds now, any of the layers given. `profile` is any company the team holds. A company stays held for 90 days after the team reveals it, in the app,… */
		company_revealed_layers_or?: Array<
			'profile' | 'technographics' | 'buying_intents'
		>;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or after this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_gte?: string | null;
		/** Filter companies (or jobs by their company) by when the company was revealed in the caller's account. Returns only companies revealed at or before this ISO-8601 timestamp. Scoped to the caller's team — has no effect for companies the team has never revealed. */
		company_revealed_at_lte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or after this ISO-8601 timestamp. Combine with `company_not_revealed_at_lte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_gte?: string | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account at or before this ISO-8601 timestamp. Combine with `company_not_revealed_at_gte` to exclude a window. Companies the team never revealed are kept. */
		company_not_revealed_at_lte?: string | null;
		/** Return only companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` is the last 7 days. Saved searches and webhooks resolve the window on every run. It counts every reveal in the window: with N above 90 days (2160… */
		company_revealed_within_hours?: number | null;
		/** Exclude companies (or jobs by their company) revealed in the caller's account in the last N hours, counted back from when the search runs. `168` hides what the team revealed in the last 7 days; companies revealed earlier, or never, are kept. Viewing an already-revealed company again does not… */
		company_not_revealed_within_hours?: number | null;
		/** Only return companies whose last funding round date is before or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_lte?: string | null;
		/** Only return companies whose last funding round date is after or on this date. Format: 'YYYY-MM-DD' */
		last_funding_round_date_gte?: string | null;
		/** When enabled, calculates and returns `total_results` and `total_companies` fields in the response. WARNING: This significantly slows down responses as it requires reading the entire dataset. Recommended usage: enable only for the initial request to get totals, then disable for subsequent… */
		include_total_results?: boolean;
		/** Filter jobs by whether the caller's team holds them revealed now. `true` returns only the jobs revealed in the last 90 days; `false` returns only the ones it does not hold. Unlike `revealed_company_data`, which filters jobs by their company, this looks at the job itself. Only for accounts on one… */
		job_revealed?: boolean | null;
		/** Return only jobs the caller's team revealed at or after this ISO-8601 timestamp, including reveals that have expired, which cost a credit to see again. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only… */
		job_revealed_at_gte?: string | null;
		/** Return only jobs the caller's team revealed at or before this ISO-8601 timestamp. A window reaches back about 120 days: a job reveal is kept until 30 days after it expires, and revealing it again moves its reveal date. Only for accounts on one credit balance: on any other account it fails. A job… */
		job_revealed_at_lte?: string | null;
		/** Exclude jobs the caller's team revealed at or after this ISO-8601 timestamp. Combine with `job_not_revealed_at_lte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
		job_not_revealed_at_gte?: string | null;
		/** Exclude jobs the caller's team revealed at or before this ISO-8601 timestamp. Combine with `job_not_revealed_at_gte` to exclude a window. Jobs the team never revealed are kept. Only for accounts on one credit balance: on any other account it fails. A job counts as revealed for 90 days after the… */
		job_not_revealed_at_lte?: string | null;
	};
	'requests.count': {
		/** Start datetime in ISO format (e.g., 2023-01-01T00:00:00) */
		start_datetime?: string | null;
		/** End datetime in ISO format (e.g., 2023-01-01T23:59:59) */
		end_datetime?: string | null;
		/** Filter by origin app or api */
		is_origin_app?: boolean | null;
		/** Filter by request origin (api, app, web, mcp) */
		origin?: TheirstackRequestSourceInput | null;
		/** Filter by API key id */
		api_key_id?: string | null;
		search_pattern_key?: string | null;
		/** Exact request URL path, e.g. /v1/jobs/search; host and query string are ignored. */
		endpoint?: string | null;
		/** Start of the charge-date window (inclusive), independent of when requests ran. */
		credit_start_datetime?: string | null;
		/** End of the charge-date window (inclusive). */
		credit_end_datetime?: string | null;
		/** Only requests with positive charges of these types in the charge window: api or ui (Company credits). Returned credit totals use the same window and selected types. */
		credit_types?: Array<TheirstackRequestCreditTypeInput> | null;
		/** Filter by search type. */
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Match any exact request URL path; unassigned selects charges without a recorded endpoint. Intersects the singular endpoint filter. */
		endpoints?: Array<string> | null;
		/** Match any HTTP response status code. */
		status_codes?: Array<number> | null;
		/** Match any recorded origin; webhook requires a linked webhook event and unassigned selects missing attribution. Intersects the singular origin filter. */
		origins?: Array<TheirstackUsageOriginInput> | null;
		/** Only requests whose total (api + ui) credits consumed are at least this. */
		min_credits_consumed?: number | null;
		/** Only requests whose total (api + ui) credits consumed are at most this. */
		max_credits_consumed?: number | null;
		/** IANA timezone, such as Europe/Madrid. */
		timezone?: string;
	};
	'requests.getAnalytics': {
		group_by?: 'search_pattern' | 'endpoint' | 'origin' | 'status' | null;
		start_datetime?: string | null;
		end_datetime?: string | null;
		origins?: Array<TheirstackUsageOriginInput> | null;
		endpoints?: Array<string> | null;
		status_codes?: Array<number> | null;
		api_key_id?: string | null;
		search_pattern_key?: string | null;
		endpoint?: string | null;
		origin?: TheirstackRequestSourceInput | null;
		is_origin_app?: boolean | null;
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Only requests whose total (api + ui) credits consumed are at least this. */
		min_credits_consumed?: number | null;
		/** Only requests whose total (api + ui) credits consumed are at most this. */
		max_credits_consumed?: number | null;
		/** IANA timezone, such as Europe/Madrid. */
		timezone?: string;
	};
	'requests.getFacetMetrics': {
		start_datetime?: string | null;
		end_datetime?: string | null;
		origins?: Array<TheirstackUsageOriginInput> | null;
		endpoints?: Array<string> | null;
		status_codes?: Array<number> | null;
		api_key_id?: string | null;
		search_pattern_key?: string | null;
		endpoint?: string | null;
		origin?: TheirstackRequestSourceInput | null;
		is_origin_app?: boolean | null;
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Only requests whose total (api + ui) credits consumed are at least this. */
		min_credits_consumed?: number | null;
		/** Only requests whose total (api + ui) credits consumed are at most this. */
		max_credits_consumed?: number | null;
	};
	'requests.list': {
		/** Start datetime in ISO format (e.g., 2023-01-01T00:00:00). Defaults to 5 days ago. */
		start_datetime?: string | null;
		/** End datetime in ISO format (e.g., 2023-01-01T23:59:59). Defaults to now. */
		end_datetime?: string | null;
		/** Return only these request ids. When set, the date range is ignored, so a single request can be addressed without knowing when it ran. */
		request_id_or?: Array<number> | null;
		/** The page number of the results */
		page?: number;
		/** Return at most this many results */
		limit?: number;
		group_by?: 'search_pattern' | null;
		/** Only requests from this search pattern key. */
		search_pattern_key?: string | null;
		/** Start of the charge-date window (inclusive), independent of when requests ran. */
		credit_start_datetime?: string | null;
		/** End of the charge-date window (inclusive). */
		credit_end_datetime?: string | null;
		/** Only requests with positive charges of these types in the charge window: api or ui (Company credits). Returned credit totals use the same window and selected types. */
		credit_types?: Array<TheirstackRequestCreditTypeInput> | null;
		/** Filter by origin app or api */
		is_origin_app?: boolean | null;
		/** Filter by request origin (api, app, web, mcp) */
		origin?: TheirstackRequestSourceInput | null;
		/** Filter by API key id */
		api_key_id?: string | null;
		/** Filter by search type. */
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Match any exact request URL path; unassigned selects charges without a recorded endpoint. Intersects the singular endpoint filter. */
		endpoints?: Array<string> | null;
		/** Match any HTTP response status code. */
		status_codes?: Array<number> | null;
		/** Match any recorded origin; webhook requires a linked webhook event and unassigned selects missing attribution. Intersects the singular origin filter. */
		origins?: Array<TheirstackUsageOriginInput> | null;
		/** Exact request URL path, e.g. /v1/jobs/search; host and query string are ignored. */
		endpoint?: string | null;
		/** Only requests whose total (api + ui) credits consumed are at least this. */
		min_credits_consumed?: number | null;
		/** Only requests whose total (api + ui) credits consumed are at most this. */
		max_credits_consumed?: number | null;
		/** IANA timezone, such as Europe/Madrid. */
		timezone?: string;
	};
	'requests.listFacets': {
		start_datetime?: string | null;
		end_datetime?: string | null;
		origins?: Array<TheirstackUsageOriginInput> | null;
		endpoints?: Array<string> | null;
		status_codes?: Array<number> | null;
		api_key_id?: string | null;
		search_pattern_key?: string | null;
		endpoint?: string | null;
		origin?: TheirstackRequestSourceInput | null;
		is_origin_app?: boolean | null;
		types?: Array<TheirstackRequestTypeInput> | null;
		/** Only requests whose total (api + ui) credits consumed are at least this. */
		min_credits_consumed?: number | null;
		/** Only requests whose total (api + ui) credits consumed are at most this. */
		max_credits_consumed?: number | null;
	};
	'savedSearches.archive': {
		/** The ID of the saved search */
		search_id: number;
	};
	'savedSearches.create': {
		/** Name of the saved search */
		name?: string | null;
		/** Filters. CompanySearchFilters if type is 'companies', JobSearchFilters if type is 'jobs' */
		body:
			| TheirstackCompanySearchFiltersInputInput
			| TheirstackJobSearchFiltersInputInput;
		/** Type of the saved search. */
		type: TheirstackSavedSearchTypeInput;
		/** Email new results to the creator of the saved search, weekly by default. */
		is_alert_active?: boolean;
	};
	'savedSearches.get': {
		/** The ID of the saved search */
		search_id: number;
	};
	'savedSearches.list': {
		/** Get saved searches from users with these IDs. The IDs must be from people in the current users' team. */
		user_ids?: Array<number>;
		/** Filter by type of search */
		types?: Array<TheirstackSavedSearchTypeInput> | null;
		/** Order by field */
		order_by?: 'name' | 'created_at' | 'updated_at';
		/** Order direction */
		order_direction?: 'asc' | 'desc';
	};
	'savedSearches.update': {
		/** The ID of the saved search */
		search_id: number;
		/** Name of the saved search */
		name?: string | null;
		/** Filters. CompanySearchFilters if type is 'companies', JobSearchFilters if type is 'jobs' */
		body?:
			| (
					| TheirstackCompanySearchFiltersInputInput
					| TheirstackJobSearchFiltersInputInput
			  )
			| null;
		/** Type of the saved search. */
		type?: TheirstackSavedSearchTypeInput | null;
		/** Email new results to the creator of the saved search. Alerts only go to the creator. */
		is_alert_active?: boolean | null;
		/** How often the alert email is sent. */
		frequency?: 'daily' | 'weekly' | null;
	};
	'webhookSubscriptions.archive': {
		/** ID of the webhook */
		webhook_id: number;
	};
	'webhookSubscriptions.create': {
		/** URL of the webhook */
		url: string;
		/** ID of the search that the webhook is listening to. */
		search_id: number;
		/** Description of the webhook */
		description?: string | null;
		/** Date when the webhook started listening for events. If listening_start_time is None, the webhook will listen to all events matching the search query regardless of when they occurred. */
		listening_start_time?: string | null;
		/** Only for webhook type ='job.new'. If true, Company A with 5 jobs → 1 event triggered. If false, Company A with 5 jobs → 5 events triggered */
		trigger_once_per_company?: boolean;
		/** Event types this webhook subscribes to. If None, defaults to the search type's primary event (job_new for jobs, company_new for companies). */
		active_event_types?: Array<TheirstackWebhookEventTypeInput> | null;
		/** Most new records the webhook takes on per UTC day, or null for no cap. A job webhook counts jobs: each can send its job.new and, when it closes, its job.closed, so a job costs at most two credits. Records over it are dropped, never sent, charged or queued for the next day. Minimum 1: to send… */
		max_events_per_day?: number | null;
		/** Secret used to sign webhook payloads with HMAC-SHA256. If set, deliveries include an X-TheirStack-Signature-256 header. */
		secret?: string | null;
		/** Dated version of the payloads this webhook receives. A webhook keeps its version until you change it; new webhooks get the latest. Each delivery carries it in the TheirStack-Version header. 2026-11-30: the original payload. 2026-12-01: companies no longer include the deprecated technology_names… */
		api_version?: TheirstackWebhookApiVersionInput | null;
	};
	'webhookSubscriptions.get': {
		/** ID of the webhook */
		webhook_id: number;
	};
	'webhookSubscriptions.getEventCount': {
		/** ID of the webhook */
		webhook_id: number;
		/** Status of the webhook events to filter by */
		status?: TheirstackWebhookEventStatusInput | null;
	};
	'webhookSubscriptions.getTotalEventCount': {
		/** Start of the range, in ISO format (e.g. 2023-01-01T00:00:00). Defaults to 30 days before the end. */
		start_datetime?: string | null;
		/** End of the range, in ISO format (e.g. 2023-01-01T23:59:59). Defaults to now. */
		end_datetime?: string | null;
		/** IANA timezone string (e.g., 'Europe/Madrid', 'America/New_York') */
		timezone?: string;
		/** Webhook ID */
		webhook_id?: number | null;
		/** Dimensions to split each day's count by: delivery status, webhook or event type. Several can be combined. */
		group_by?: Array<TheirstackWebhookGroupByInput> | null;
	};
	'webhookSubscriptions.list': {
		/** Include archived webhooks in the response. They no longer deliver events, but their event history is retained and their name is needed to label past events. */
		include_archived?: boolean;
	};
	'webhookSubscriptions.listEventTypes': {
		/** Filter event types by search type: 'jobs' or 'companies' */
		search_type?: 'jobs' | 'companies' | null;
	};
	'webhookSubscriptions.listEvents': {
		/** ID of the webhook */
		webhook_id: number;
		/** Status of the webhook events to filter by */
		status?: TheirstackWebhookEventStatusInput | null;
		/** Number of results to skip */
		offset?: number;
		/** Number of results per page */
		limit?: number;
	};
	'webhookSubscriptions.retryEvents': {
		/** IDs of the webhook events to retry. */
		webhook_event_ids: Array<number>;
	};
	'webhookSubscriptions.sendTest': {
		/** ID of an existing webhook to test. When provided, url and event_type are loaded from the stored webhook. Body fields (url, secret) can override stored values. */
		webhook_id?: number | null;
		/** URL to send the test event to. Required when webhook_id is not provided. */
		url?: string | null;
		/** Type of event to simulate. Required when webhook_id is not provided. */
		event_type?: TheirstackWebhookEventTypeInput | null;
		/** Secret used to sign webhook payloads with HMAC-SHA256. If set, deliveries include an X-TheirStack-Signature-256 header. */
		secret?: string | null;
		/** Payload version to send the test event in, to try a version before moving the webhook to it. Defaults to the webhook's version, or the latest when webhook_id is not provided. */
		api_version?: TheirstackWebhookApiVersionInput | null;
	};
	'webhookSubscriptions.setStatus': {
		/** ID of the webhook */
		webhook_id: number;
		is_active: boolean;
		/** What happens to records matched while the webhook was disabled. Only read when enabling a disabled webhook (is_active=true). False (default): they are delivered and charged on the first scan after enabling. True: the feed starts from the moment the webhook is enabled, so records matched while it… */
		skip_events_while_inactive?: boolean;
	};
	'webhookSubscriptions.update': {
		/** ID of the webhook */
		webhook_id: number;
		/** URL of the webhook */
		url: string;
		/** ID of the search that the webhook is listening to. */
		search_id: number;
		/** Description of the webhook */
		description?: string | null;
		/** Date when the webhook started listening for events. If listening_start_time is None, the webhook will listen to all events matching the search query regardless of when they occurred. */
		listening_start_time?: string | null;
		/** Only for webhook type ='job.new'. If true, Company A with 5 jobs → 1 event triggered. If false, Company A with 5 jobs → 5 events triggered */
		trigger_once_per_company?: boolean;
		/** Event types this webhook subscribes to. If None, defaults to the search type's primary event (job_new for jobs, company_new for companies). */
		active_event_types?: Array<TheirstackWebhookEventTypeInput> | null;
		/** Most new records the webhook takes on per UTC day, or null for no cap. A job webhook counts jobs: each can send its job.new and, when it closes, its job.closed, so a job costs at most two credits. Records over it are dropped, never sent, charged or queued for the next day. Minimum 1: to send… */
		max_events_per_day?: number | null;
		/** Secret used to sign webhook payloads with HMAC-SHA256. If set, deliveries include an X-TheirStack-Signature-256 header. Omit to keep current value; set to null to remove. */
		secret?: string | null;
		/** Dated version of the payloads this webhook receives. A webhook keeps its version until you change it; new webhooks get the latest. Each delivery carries it in the TheirStack-Version header. 2026-11-30: the original payload. 2026-12-01: companies no longer include the deprecated technology_names… */
		api_version?: TheirstackWebhookApiVersionInput | null;
	};
};

export type TheirstackOperationOutputs = {
	'apiKeys.getMemberUsage': TheirstackMemberApiKeys;
	'apiKeys.listUsage': Array<TheirstackApiKeyWithUsage>;
	'appUrls.generate': TheirstackAppUrlResponseV0;
	'billing.getBalance': TheirstackCreditsBalanceResponseV1;
	'catalog.listLocations': Array<TheirstackGeonameCatalogResponse>;
	'companies.count': TheirstackCountOnly;
	'companies.listBuyingIntents': TheirstackCompanyKeywordsResponse;
	'companies.listTechnologies': TheirstackCompanyKeywordsResponse;
	'companies.search': TheirstackCompanySearchResponse;
	'companyLists.addByFilter': TheirstackCompanyListResponseV1;
	'companyLists.addToMany': TheirstackJsonValue;
	'companyLists.create': TheirstackCompanyList;
	'companyLists.delete': TheirstackJsonValue;
	'companyLists.duplicate': TheirstackCompanyList;
	'companyLists.get': TheirstackCompanyList;
	'companyLists.list': Array<TheirstackCompanyList>;
	'companyLists.listCompanies': Array<TheirstackCompanyListItem>;
	'companyLists.removeCompanies': TheirstackCompanyList;
	'companyLists.rename': TheirstackCompanyList;
	'credits.getRevealsSummary': TheirstackRevealsSummary;
	'credits.getUsageFacets': TheirstackCreditConsumptionFacets;
	'credits.listUsage': Array<TheirstackCreditsConsumption>;
	'datasets.createCredentials': TheirstackBucketCredentials;
	'datasets.list': Array<TheirstackDatasetGroup>;
	'emailPreferences.get': TheirstackEmailPreferencesResponseV0;
	'emailPreferences.update': TheirstackEmailPreferencesResponseV0;
	'jobs.count': TheirstackJobSearchTotalCountResponse;
	'jobs.search': TheirstackJobSearchResponse;
	'requests.count': Array<TheirstackRequestCount>;
	'requests.getAnalytics': Array<TheirstackRequestAnalytics>;
	'requests.getFacetMetrics': TheirstackRequestFacetMetrics;
	'requests.list': TheirstackListRequestResponse;
	'requests.listFacets': TheirstackRequestFacetValues;
	'savedSearches.archive': Record<string, string>;
	'savedSearches.create': TheirstackSavedSearch;
	'savedSearches.get': TheirstackSavedSearchResponseV0;
	'savedSearches.list': Array<TheirstackSavedSearchResponseV0>;
	'savedSearches.update': TheirstackSavedSearch;
	'webhookSubscriptions.archive': TheirstackWebhookResponseV0;
	'webhookSubscriptions.create': TheirstackWebhookResponseV0;
	'webhookSubscriptions.get': TheirstackWebhookResponseV0;
	'webhookSubscriptions.getEventCount': number;
	'webhookSubscriptions.getTotalEventCount': Array<TheirstackWebhookEventCount>;
	'webhookSubscriptions.list': Array<TheirstackWebhookResponseV0>;
	'webhookSubscriptions.listEventTypes': Array<TheirstackWebhookEventTypeInfo>;
	'webhookSubscriptions.listEvents': Array<TheirstackWebhookEvent>;
	'webhookSubscriptions.retryEvents': TheirstackJsonValue;
	'webhookSubscriptions.sendTest': TheirstackWebhookTestResponse;
	'webhookSubscriptions.setStatus': TheirstackWebhookResponseV0;
	'webhookSubscriptions.update': TheirstackWebhookResponseV0;
};
