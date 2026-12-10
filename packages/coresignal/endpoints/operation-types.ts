// Generated from Coresignal's OpenAPI spec (https://api.coresignal.com/cdapi/openapi.json,
// fetched 2026-12-09); coresignal-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Keep the manifest and these types aligned.

import type { FileOutput } from 'corsair/http';

export type CoresignalJsonValue =
	| null
	| boolean
	| number
	| string
	| CoresignalJsonValue[]
	| { [key: string]: CoresignalJsonValue | undefined };

export const CORESIGNAL_OPERATION_IDS = [
	'agenticSearch.search',
	'agenticSearch.searchAdvanced',
	'agenticSearch.searchWithClarification',
	'bulkRequests.download',
	'bulkRequests.listFiles',
	'companies.enrich',
	'companies.get',
	'companies.getBySlug',
	'companies.preview',
	'companies.previewByFilters',
	'companies.search',
	'companies.searchByFilters',
	'companies.searchSemantically',
	'companies.startByIds',
	'companies.startByQuery',
	'companyPosts.get',
	'companyPosts.search',
	'companyPosts.searchByFilters',
	'contacts.enrich',
	'employeePosts.get',
	'employeePosts.search',
	'employeePosts.searchByFilters',
	'employees.enrich',
	'employees.fetchLiveProfile',
	'employees.get',
	'employees.getBySlug',
	'employees.preview',
	'employees.previewByFilters',
	'employees.search',
	'employees.searchByFilters',
	'employees.searchSemantically',
	'employees.startByIds',
	'employees.startByQuery',
	'headcounts.get',
	'headcounts.getBySlug',
	'jobs.get',
	'jobs.preview',
	'jobs.search',
	'jobs.searchSemantically',
	'jobs.startByIds',
	'jobs.startByQuery',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.listAttempts',
	'subscriptions.renew',
	'subscriptions.update',
] as const;

export type CoresignalOperationId = (typeof CORESIGNAL_OPERATION_IDS)[number];

export type CoresignalOperationInputs = {
	'agenticSearch.search': {
		prompt: string;
		entity?: 'employee' | 'company' | 'job' | 'auto';
		return_data?: boolean;
		threshold?: number;
	};
	'agenticSearch.searchAdvanced': {
		prompt: string;
		entity?: 'employee' | 'company' | 'job' | 'auto';
		return_data?: boolean;
		threshold?: number;
	};
	'agenticSearch.searchWithClarification': {
		prompt: string;
		entity?: 'employee' | 'company' | 'job' | 'auto';
		return_data?: boolean;
		threshold?: number;
		session_id: string;
		allow_clarification?: boolean;
	};
	'bulkRequests.download': {
		data_request_id: string;
		file_name: string;
	};
	'bulkRequests.listFiles': {
		data_request_id: string;
	};
	'companies.enrich': {
		/** Company website (full URL, domain-only, etc.). Will be shortened to domain-only */
		website?: string | null;
		/** Company social media full URL */
		social_url?: string | null;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive the whole document at the standard price. Naming bundles narrows the response and lowers the charge; `core_company_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced… */
		bundle?: Array<
			| 'company_intelligence'
			| 'core_company_data'
			| 'financial_information'
			| 'growth_signals'
			| 'workforce_intelligence'
		> | null;
	};
	'companies.get': {
		/** Company ID as mentioned in coresignal’s database */
		company_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive the whole document at the standard price. Naming bundles narrows the response and lowers the charge; `core_company_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced… */
		bundle?: Array<
			| 'company_intelligence'
			| 'core_company_data'
			| 'financial_information'
			| 'growth_signals'
			| 'workforce_intelligence'
		> | null;
	};
	'companies.getBySlug': {
		shorthand_name: string;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive the whole document at the standard price. Naming bundles narrows the response and lowers the charge; `core_company_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced… */
		bundle?: Array<
			| 'company_intelligence'
			| 'core_company_data'
			| 'financial_information'
			| 'growth_signals'
			| 'workforce_intelligence'
		> | null;
	};
	'companies.preview': {
		/** Page number to return. By default, page 1 is returned. */
		page?: number;
		/** Set to true on page 1 to get consistent pagination: the response includes an x-snapshot-token header to pass as snapshot_token on subsequent pages. */
		snapshot?: boolean;
		/** Token for consistent pagination, returned in the x-snapshot-token header when snapshot=true is requested. */
		snapshot_token?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'companies.previewByFilters': {
		/** Page number to return. By default, page 1 is returned. */
		page?: number;
		/** Set to true on page 1 to get consistent pagination: the response includes an x-snapshot-token header to pass as snapshot_token on subsequent pages. */
		snapshot?: boolean;
		/** Token for consistent pagination, returned in the x-snapshot-token header when snapshot=true is requested. */
		snapshot_token?: string | null;
		/** Company name. Searches the name, its aliases and the legal name. */
		name?: (string | Array<string>) | null;
		/** Company name, matched whole and case sensitive. */
		exact_name?: (string | Array<string>) | null;
		/** Company website. Searches the URL, its domain and known aliases. */
		website?: (string | Array<string>) | null;
		/** Company website, matched whole. */
		exact_website?: (string | Array<string>) | null;
		/** Professional network URL or shorthand name. */
		professional_network_url?: (string | Array<string>) | null;
		/** Headquarters country name. E.g.: 'United States'. Matches words within the name, so 'States' also matches United States; the `exact_` variant matches the whole name. */
		hq_country?: (string | Array<string>) | null;
		/** Headquarters country name, matched whole and case insensitive. E.g.: 'United States'. */
		exact_hq_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code of the headquarters. E.g.: 'US', ['US', 'GB']. */
		hq_country_iso2?: (string | Array<string>) | null;
		/** Headquarters city. */
		hq_city?: (string | Array<string>) | null;
		/** Headquarters state or region. */
		hq_state?: (string | Array<string>) | null;
		/** Headquarters location as a single string. */
		hq_location?: (string | Array<string>) | null;
		/** Industry. E.g.: 'Software', 'Software | Internet'. */
		industry?: (string | Array<string>) | null;
		/** Industry, matched whole and case sensitive. */
		exact_industry?: (string | Array<string>) | null;
		/** Employee size range as stored on the record. E.g.: '51-200'. */
		size_range?: (string | Array<string>) | null;
		/** Minimum employee count. */
		employees_count_gte?: number | null;
		/** Maximum employee count. */
		employees_count_lte?: number | null;
		/** Earliest founding year. Four digits. */
		founded_year_gte?: number | null;
		/** Latest founding year. Four digits. */
		founded_year_lte?: number | null;
		/** Company type. E.g.: 'Privately Held'. */
		type?: (string | Array<string>) | null;
		/** Whether the company sells to businesses. */
		is_b2b?: boolean | null;
		/** Whether the company is publicly traded. */
		is_public?: boolean | null;
		/** Whether the company sells software as a service. */
		is_saas?: boolean | null;
		/** Business model. */
		business_model?: (string | Array<string>) | null;
		/** Company description. Searches the description and its enriched variant. */
		description?: (string | Array<string>) | null;
		/** Categories and keywords. */
		categories_and_keywords?: (string | Array<string>) | null;
		/** Business areas. */
		business_areas?: (string | Array<string>) | null;
		/** Offerings. */
		offerings?: (string | Array<string>) | null;
		/** Technology used by the company. E.g.: 'Salesforce'. Matched as text, so a value contained in a longer technology name also matches. */
		technologies_used?: (string | Array<string>) | null;
		/** Minimum number of active job postings. */
		active_job_postings_count_gte?: number | null;
		/** Maximum number of active job postings. */
		active_job_postings_count_lte?: number | null;
		/** Title of an active job posting. */
		active_job_postings_title?: (string | Array<string>) | null;
		/** Minimum annual revenue. Matches if either revenue source is in range. */
		revenue_gte?: number | null;
		/** Maximum annual revenue. Matches if either revenue source is in range. */
		revenue_lte?: number | null;
		/** Type of the last funding round. E.g.: 'Series A'. Matched as text, so a value contained in a longer type also matches: 'Seed' returns Pre-Seed rounds too. */
		last_funding_round_type?: (string | Array<string>) | null;
		/** Earliest announcement date of the last funding round. */
		last_funding_round_date_gte?: string | null;
		/** Latest announcement date of the last funding round. */
		last_funding_round_date_lte?: string | null;
		/** Earliest record creation date. */
		created_at_gte?: string | null;
		/** Latest record creation date. */
		created_at_lte?: string | null;
		/** Earliest record update date. */
		last_updated_at_gte?: string | null;
		/** Latest record update date. */
		last_updated_at_lte?: string | null;
		/** External source identifier. Matched as text, so a value contained in a longer id also matches. */
		source_id?: (string | Array<string>) | null;
		/** 1 returns only deleted companies, 0 only companies that are not deleted. Leave it out to get both. */
		is_deleted?: number | null;
		/** Company name. Searches the name, its aliases and the legal name. */
		exclude_name?: (string | Array<string>) | null;
		/** Company name, matched whole and case sensitive. */
		exclude_exact_name?: (string | Array<string>) | null;
		/** Company website. Searches the URL, its domain and known aliases. */
		exclude_website?: (string | Array<string>) | null;
		/** Headquarters country name. E.g.: 'United States'. Matches words within the name, so 'States' also matches United States; the `exact_` variant matches the whole name. */
		exclude_hq_country?: (string | Array<string>) | null;
		/** Headquarters country name, matched whole and case insensitive. E.g.: 'United States'. */
		exclude_exact_hq_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code of the headquarters. E.g.: 'US', ['US', 'GB']. */
		exclude_hq_country_iso2?: (string | Array<string>) | null;
		/** Industry. E.g.: 'Software', 'Software | Internet'. */
		exclude_industry?: (string | Array<string>) | null;
		/** Industry, matched whole and case sensitive. */
		exclude_exact_industry?: (string | Array<string>) | null;
		/** Company type. E.g.: 'Privately Held'. */
		exclude_type?: (string | Array<string>) | null;
		/** Company description. Searches the description and its enriched variant. */
		exclude_description?: (string | Array<string>) | null;
		/** Categories and keywords. */
		exclude_categories_and_keywords?: (string | Array<string>) | null;
		/** Business areas. */
		exclude_business_areas?: (string | Array<string>) | null;
		/** Offerings. */
		exclude_offerings?: (string | Array<string>) | null;
		/** Technology used by the company. E.g.: 'Salesforce'. Matched as text, so a value contained in a longer technology name also matches. */
		exclude_technologies_used?: (string | Array<string>) | null;
	};
	'companies.search': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'companies.searchByFilters': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Sort results by a field, currently accepts a list with either `id` or `last_updated` value */
		sort?: string | null;
		/** Company name. Searches the name, its aliases and the legal name. */
		name?: (string | Array<string>) | null;
		/** Company name, matched whole and case sensitive. */
		exact_name?: (string | Array<string>) | null;
		/** Company website. Searches the URL, its domain and known aliases. */
		website?: (string | Array<string>) | null;
		/** Company website, matched whole. */
		exact_website?: (string | Array<string>) | null;
		/** Professional network URL or shorthand name. */
		professional_network_url?: (string | Array<string>) | null;
		/** Headquarters country name. E.g.: 'United States'. Matches words within the name, so 'States' also matches United States; the `exact_` variant matches the whole name. */
		hq_country?: (string | Array<string>) | null;
		/** Headquarters country name, matched whole and case insensitive. E.g.: 'United States'. */
		exact_hq_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code of the headquarters. E.g.: 'US', ['US', 'GB']. */
		hq_country_iso2?: (string | Array<string>) | null;
		/** Headquarters city. */
		hq_city?: (string | Array<string>) | null;
		/** Headquarters state or region. */
		hq_state?: (string | Array<string>) | null;
		/** Headquarters location as a single string. */
		hq_location?: (string | Array<string>) | null;
		/** Industry. E.g.: 'Software', 'Software | Internet'. */
		industry?: (string | Array<string>) | null;
		/** Industry, matched whole and case sensitive. */
		exact_industry?: (string | Array<string>) | null;
		/** Employee size range as stored on the record. E.g.: '51-200'. */
		size_range?: (string | Array<string>) | null;
		/** Minimum employee count. */
		employees_count_gte?: number | null;
		/** Maximum employee count. */
		employees_count_lte?: number | null;
		/** Earliest founding year. Four digits. */
		founded_year_gte?: number | null;
		/** Latest founding year. Four digits. */
		founded_year_lte?: number | null;
		/** Company type. E.g.: 'Privately Held'. */
		type?: (string | Array<string>) | null;
		/** Whether the company sells to businesses. */
		is_b2b?: boolean | null;
		/** Whether the company is publicly traded. */
		is_public?: boolean | null;
		/** Whether the company sells software as a service. */
		is_saas?: boolean | null;
		/** Business model. */
		business_model?: (string | Array<string>) | null;
		/** Company description. Searches the description and its enriched variant. */
		description?: (string | Array<string>) | null;
		/** Categories and keywords. */
		categories_and_keywords?: (string | Array<string>) | null;
		/** Business areas. */
		business_areas?: (string | Array<string>) | null;
		/** Offerings. */
		offerings?: (string | Array<string>) | null;
		/** Technology used by the company. E.g.: 'Salesforce'. Matched as text, so a value contained in a longer technology name also matches. */
		technologies_used?: (string | Array<string>) | null;
		/** Minimum number of active job postings. */
		active_job_postings_count_gte?: number | null;
		/** Maximum number of active job postings. */
		active_job_postings_count_lte?: number | null;
		/** Title of an active job posting. */
		active_job_postings_title?: (string | Array<string>) | null;
		/** Minimum annual revenue. Matches if either revenue source is in range. */
		revenue_gte?: number | null;
		/** Maximum annual revenue. Matches if either revenue source is in range. */
		revenue_lte?: number | null;
		/** Type of the last funding round. E.g.: 'Series A'. Matched as text, so a value contained in a longer type also matches: 'Seed' returns Pre-Seed rounds too. */
		last_funding_round_type?: (string | Array<string>) | null;
		/** Earliest announcement date of the last funding round. */
		last_funding_round_date_gte?: string | null;
		/** Latest announcement date of the last funding round. */
		last_funding_round_date_lte?: string | null;
		/** Earliest record creation date. */
		created_at_gte?: string | null;
		/** Latest record creation date. */
		created_at_lte?: string | null;
		/** Earliest record update date. */
		last_updated_at_gte?: string | null;
		/** Latest record update date. */
		last_updated_at_lte?: string | null;
		/** External source identifier. Matched as text, so a value contained in a longer id also matches. */
		source_id?: (string | Array<string>) | null;
		/** 1 returns only deleted companies, 0 only companies that are not deleted. Leave it out to get both. */
		is_deleted?: number | null;
		/** Company name. Searches the name, its aliases and the legal name. */
		exclude_name?: (string | Array<string>) | null;
		/** Company name, matched whole and case sensitive. */
		exclude_exact_name?: (string | Array<string>) | null;
		/** Company website. Searches the URL, its domain and known aliases. */
		exclude_website?: (string | Array<string>) | null;
		/** Headquarters country name. E.g.: 'United States'. Matches words within the name, so 'States' also matches United States; the `exact_` variant matches the whole name. */
		exclude_hq_country?: (string | Array<string>) | null;
		/** Headquarters country name, matched whole and case insensitive. E.g.: 'United States'. */
		exclude_exact_hq_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code of the headquarters. E.g.: 'US', ['US', 'GB']. */
		exclude_hq_country_iso2?: (string | Array<string>) | null;
		/** Industry. E.g.: 'Software', 'Software | Internet'. */
		exclude_industry?: (string | Array<string>) | null;
		/** Industry, matched whole and case sensitive. */
		exclude_exact_industry?: (string | Array<string>) | null;
		/** Company type. E.g.: 'Privately Held'. */
		exclude_type?: (string | Array<string>) | null;
		/** Company description. Searches the description and its enriched variant. */
		exclude_description?: (string | Array<string>) | null;
		/** Categories and keywords. */
		exclude_categories_and_keywords?: (string | Array<string>) | null;
		/** Business areas. */
		exclude_business_areas?: (string | Array<string>) | null;
		/** Offerings. */
		exclude_offerings?: (string | Array<string>) | null;
		/** Technology used by the company. E.g.: 'Salesforce'. Matched as text, so a value contained in a longer technology name also matches. */
		exclude_technologies_used?: (string | Array<string>) | null;
	};
	'companies.searchSemantically': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Minimum confidence score (0-1) for a synonym inclusion. Defaults to 0.9. Synonyms for the `business_areas` and `offerings` fields score lower than for the other fields, rarely above 0.9 even on a strong match, so those queries usually need a lower threshold. Synonyms are injected only into a… */
		threshold?: number;
		/** Score boost (0-1) added to a synonym's confidence score when its seniority level matches the original phrase. Defaults to 0.1. Applies to `active_job_postings.job_posting_title` only: `business_areas` and `offerings` carry no seniority, so the boost is accepted and has no effect on them. Must be… */
		boost?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'companies.startByIds': {
		ids: Array<number>;
	};
	'companies.startByQuery': {
		es_dsl_query: {
			query: Record<string, CoresignalJsonValue>;
			sort?: Array<string>;
		};
		limit: number;
	};
	'companyPosts.get': {
		/** Post ID in coresignal’s database */
		post_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
	};
	'companyPosts.search': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'companyPosts.searchByFilters': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Sort results by a field, currently accepts a list with either `id` or `last_updated` value */
		sort?: string | null;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** LinkedIn URL of the company that authored the post. E.g.: 'https://www.linkedin.com/company/tesla-motors' */
		company_url?: string | null;
		/** Text in the body of the company post. E.g.: 'hiring'; '(product launch) OR announcement' */
		article_body?: string | null;
		/** LinkedIn profile URL of a commenter on the post. E.g.: 'https://www.linkedin.com/in/jane-doe-5091181' */
		comments_profile_url?: string | null;
		/** Text in the body of a comment on the post. E.g.: 'congratulations'; '(great news) OR welcome' */
		comments_body?: string | null;
		/** Date when the post was published. Greater (or equal) than {value}. Format: YYYY-MM-DD. E.g.: 2021-02-26 */
		date_published_gte?: string | null;
		/** Date when the post was published. Less (or equal) than {value}. Format: YYYY-MM-DD. E.g.: 2021-02-26 */
		date_published_lte?: string | null;
	};
	'contacts.enrich': {
		member_id: number;
	};
	'employeePosts.get': {
		/** Post ID in coresignal’s database */
		post_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
	};
	'employeePosts.search': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'employeePosts.searchByFilters': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Sort results by a field, currently accepts a list with either `id` or `last_updated` value */
		sort?: string | null;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Filter posts by the author’s profile URL. Supports AND and OR. */
		author_profile_url?: string | null;
		/** Filter by text in the post. Supports AND and OR. */
		article_body?: string | null;
		/** Filter posts by the profile URL of a commenter. Supports AND and OR. */
		comments_profile_url?: string | null;
		/** Filter posts by text in their comments. Supports AND and OR. */
		comments_body?: string | null;
		/** Include posts published on or after this date, in YYYY-MM-DD format. */
		date_published_gte?: string | null;
		/** Include posts published on or before this date, in YYYY-MM-DD format. */
		date_published_lte?: string | null;
	};
	'employees.enrich': {
		/** Employee professional network profile URL. Must start with https://www.linkedin.com/in/ */
		social_url: string;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive every bundle at the standard price. Naming bundles narrows the response and lowers the charge; `core_employee_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced by… */
		bundle?: Array<
			| 'career_intelligence'
			| 'core_employee_data'
			| 'employer_information'
			| 'social_influence'
		> | null;
	};
	'employees.fetchLiveProfile': {
		url: string;
		max_age: number;
	};
	'employees.get': {
		/** Employee ID as mentioned in coresignal’s database */
		employee_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive every bundle at the standard price. Naming bundles narrows the response and lowers the charge; `core_employee_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced by… */
		bundle?: Array<
			| 'career_intelligence'
			| 'core_employee_data'
			| 'employer_information'
			| 'social_influence'
		> | null;
	};
	'employees.getBySlug': {
		shorthand_name: string;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
		/** Bundles to return and be charged for. Repeatable. Omit it to receive every bundle at the standard price. Naming bundles narrows the response and lowers the charge; `core_employee_data` is always included and always charged, so the smallest charge is 10. The other bundles are add-ons, priced by… */
		bundle?: Array<
			| 'career_intelligence'
			| 'core_employee_data'
			| 'employer_information'
			| 'social_influence'
		> | null;
	};
	'employees.preview': {
		/** Page number to return. By default, page 1 is returned. */
		page?: number;
		/** Set to true on page 1 to get consistent pagination: the response includes an x-snapshot-token header to pass as snapshot_token on subsequent pages. */
		snapshot?: boolean;
		/** Token for consistent pagination, returned in the x-snapshot-token header when snapshot=true is requested. */
		snapshot_token?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'employees.previewByFilters': {
		/** Page number to return. By default, page 1 is returned. */
		page?: number;
		/** Set to true on page 1 to get consistent pagination: the response includes an x-snapshot-token header to pass as snapshot_token on subsequent pages. */
		snapshot?: boolean;
		/** Token for consistent pagination, returned in the x-snapshot-token header when snapshot=true is requested. */
		snapshot_token?: string | null;
		/** Full name. */
		full_name?: (string | Array<string>) | null;
		/** Profile headline. */
		headline?: (string | Array<string>) | null;
		/** Profile summary. */
		summary?: (string | Array<string>) | null;
		/** Searches the summary and the description and position title of every experience; a match in any of them counts. */
		keyword?: (string | Array<string>) | null;
		/** Skills inferred from the profile. E.g.: 'Python'. */
		inferred_skills?: (string | Array<string>) | null;
		/** Professional network profile URL or shorthand name. */
		professional_network_url?: (string | Array<string>) | null;
		/** Whether the employee has a current experience. */
		is_working?: boolean | null;
		/** Whether the employee holds a decision-making position. */
		is_decision_maker?: boolean | null;
		/** Minimum total work experience in months. */
		total_experience_duration_months_gte?: number | null;
		/** Maximum total work experience in months. */
		total_experience_duration_months_lte?: number | null;
		/** Minimum median of the projected total salary, compared in the currency and period stored on the record. */
		projected_total_salary_median_gte?: number | null;
		/** Maximum median of the projected total salary, compared in the currency and period stored on the record. */
		projected_total_salary_median_lte?: number | null;
		/** Location as a single string. E.g.: 'Berlin, Germany'. */
		location_full?: (string | Array<string>) | null;
		/** Country name, matched whole and case insensitive. E.g.: 'United States'. A code such as 'US' does not match it; use `location_country_iso2` for codes. */
		location_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code. E.g.: 'US', ['US', 'GB']. */
		location_country_iso2?: (string | Array<string>) | null;
		/** City. */
		location_city?: (string | Array<string>) | null;
		/** Position title of a current experience. */
		active_experience_title?: (string | Array<string>) | null;
		/** Management level of the current position. E.g.: 'Senior', 'Director'. */
		active_experience_management_level?: (string | Array<string>) | null;
		/** Department of the current position. E.g.: 'Engineering and Technical'. */
		active_experience_department?: (string | Array<string>) | null;
		/** Company ID of the current employer. */
		active_experience_company_id?: (number | Array<number>) | null;
		/** Name of a current employer. */
		active_experience_company_name?: (string | Array<string>) | null;
		/** Industry of a current employer. */
		active_experience_company_industry?: (string | Array<string>) | null;
		/** Whether a current employer sells software as a service. */
		active_experience_company_is_saas?: boolean | null;
		/** Business model of a current employer. */
		active_experience_company_business_model?: (string | Array<string>) | null;
		/** Business areas of a current employer. */
		active_experience_company_business_areas?: (string | Array<string>) | null;
		/** true narrows the `experience_` parameters, the null ones included, to a current experience, false to a past one. */
		active_experience?: boolean | null;
		/** Position title of an experience. */
		experience_position_title?: (string | Array<string>) | null;
		/** Company name of an experience. */
		experience_company_name?: (string | Array<string>) | null;
		/** Company name of an experience, matched whole and case sensitive. */
		exact_experience_company_name?: (string | Array<string>) | null;
		/** Company website of an experience, matched on its domain. E.g.: 'coresignal.com'. */
		experience_company_website?: (string | Array<string>) | null;
		/** Company website of an experience, matched whole. */
		exact_experience_company_website?: (string | Array<string>) | null;
		/** Company professional network URL of an experience. Takes the full URL; a shorthand name does not match. */
		experience_company_professional_network_url?:
			| (string | Array<string>)
			| null;
		/** Company industry of an experience. */
		experience_company_industry?: (string | Array<string>) | null;
		/** Company size range of an experience as stored on the record. E.g.: '1000-5000'. */
		experience_company_size_range?: (string | Array<string>) | null;
		/** Company ID of an experience. */
		experience_company_id?: (number | Array<number>) | null;
		/** Minimum employee count of the company of an experience. */
		experience_company_employees_count_gte?: number | null;
		/** Maximum employee count of the company of an experience. */
		experience_company_employees_count_lte?: number | null;
		/** Earliest start of an experience, as 'YYYY' or 'Month YYYY'. E.g.: '2020', 'January 2020'. */
		experience_date_from_gte?: string | null;
		/** Latest end of an experience, as 'YYYY' or 'Month YYYY'. A current experience has no end, so it does not match. */
		experience_date_to_lte?: string | null;
		/** Description of an experience. */
		experience_description?: (string | Array<string>) | null;
		/** Institution name of an education. */
		education_institution_name?: (string | Array<string>) | null;
		/** Institution name of an education, matched whole and case sensitive. */
		exact_education_institution_name?: (string | Array<string>) | null;
		/** Institution profile URL of an education. */
		education_institution_url?: (string | Array<string>) | null;
		/** Degree of an education. E.g.: 'Bachelor of Science'. */
		education_degree?: (string | Array<string>) | null;
		/** Description of an education. */
		education_description?: (string | Array<string>) | null;
		/** Earliest start year of an education. Four digits. */
		education_date_from_year_gte?: number | null;
		/** Latest end year of an education. Four digits. */
		education_date_to_year_lte?: number | null;
		/** Title of a certification. */
		certifications_title?: (string | Array<string>) | null;
		/** Earliest record creation date. */
		created_at_gte?: string | null;
		/** Latest record creation date. */
		created_at_lte?: string | null;
		/** Earliest record update date. */
		updated_at_gte?: string | null;
		/** Latest record update date. */
		updated_at_lte?: string | null;
		/** 1 returns only deleted profiles, 0 only profiles that are not deleted. Leave it out to get both. */
		is_deleted?: number | null;
		/** Profile headline. */
		exclude_headline?: (string | Array<string>) | null;
		/** Skills inferred from the profile. E.g.: 'Python'. */
		exclude_inferred_skills?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code. E.g.: 'US', ['US', 'GB']. */
		exclude_location_country_iso2?: (string | Array<string>) | null;
		/** City. */
		exclude_location_city?: (string | Array<string>) | null;
		/** Position title of a current experience. */
		exclude_active_experience_title?: (string | Array<string>) | null;
		/** Management level of the current position. E.g.: 'Senior', 'Director'. */
		exclude_active_experience_management_level?:
			| (string | Array<string>)
			| null;
		/** Department of the current position. E.g.: 'Engineering and Technical'. */
		exclude_active_experience_department?: (string | Array<string>) | null;
		/** Company ID of the current employer. */
		exclude_active_experience_company_id?: (number | Array<number>) | null;
		/** Name of a current employer. */
		exclude_active_experience_company_name?: (string | Array<string>) | null;
		/** Industry of a current employer. */
		exclude_active_experience_company_industry?:
			| (string | Array<string>)
			| null;
	};
	'employees.search': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'employees.searchByFilters': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Sort results by a field, currently accepts a list with either `id` or `last_updated` value */
		sort?: string | null;
		/** Full name. */
		full_name?: (string | Array<string>) | null;
		/** Profile headline. */
		headline?: (string | Array<string>) | null;
		/** Profile summary. */
		summary?: (string | Array<string>) | null;
		/** Searches the summary and the description and position title of every experience; a match in any of them counts. */
		keyword?: (string | Array<string>) | null;
		/** Skills inferred from the profile. E.g.: 'Python'. */
		inferred_skills?: (string | Array<string>) | null;
		/** Professional network profile URL or shorthand name. */
		professional_network_url?: (string | Array<string>) | null;
		/** Whether the employee has a current experience. */
		is_working?: boolean | null;
		/** Whether the employee holds a decision-making position. */
		is_decision_maker?: boolean | null;
		/** Minimum total work experience in months. */
		total_experience_duration_months_gte?: number | null;
		/** Maximum total work experience in months. */
		total_experience_duration_months_lte?: number | null;
		/** Minimum median of the projected total salary, compared in the currency and period stored on the record. */
		projected_total_salary_median_gte?: number | null;
		/** Maximum median of the projected total salary, compared in the currency and period stored on the record. */
		projected_total_salary_median_lte?: number | null;
		/** Location as a single string. E.g.: 'Berlin, Germany'. */
		location_full?: (string | Array<string>) | null;
		/** Country name, matched whole and case insensitive. E.g.: 'United States'. A code such as 'US' does not match it; use `location_country_iso2` for codes. */
		location_country?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code. E.g.: 'US', ['US', 'GB']. */
		location_country_iso2?: (string | Array<string>) | null;
		/** City. */
		location_city?: (string | Array<string>) | null;
		/** Position title of a current experience. */
		active_experience_title?: (string | Array<string>) | null;
		/** Management level of the current position. E.g.: 'Senior', 'Director'. */
		active_experience_management_level?: (string | Array<string>) | null;
		/** Department of the current position. E.g.: 'Engineering and Technical'. */
		active_experience_department?: (string | Array<string>) | null;
		/** Company ID of the current employer. */
		active_experience_company_id?: (number | Array<number>) | null;
		/** Name of a current employer. */
		active_experience_company_name?: (string | Array<string>) | null;
		/** Industry of a current employer. */
		active_experience_company_industry?: (string | Array<string>) | null;
		/** Whether a current employer sells software as a service. */
		active_experience_company_is_saas?: boolean | null;
		/** Business model of a current employer. */
		active_experience_company_business_model?: (string | Array<string>) | null;
		/** Business areas of a current employer. */
		active_experience_company_business_areas?: (string | Array<string>) | null;
		/** true narrows the `experience_` parameters, the null ones included, to a current experience, false to a past one. */
		active_experience?: boolean | null;
		/** Position title of an experience. */
		experience_position_title?: (string | Array<string>) | null;
		/** Company name of an experience. */
		experience_company_name?: (string | Array<string>) | null;
		/** Company name of an experience, matched whole and case sensitive. */
		exact_experience_company_name?: (string | Array<string>) | null;
		/** Company website of an experience, matched on its domain. E.g.: 'coresignal.com'. */
		experience_company_website?: (string | Array<string>) | null;
		/** Company website of an experience, matched whole. */
		exact_experience_company_website?: (string | Array<string>) | null;
		/** Company professional network URL of an experience. Takes the full URL; a shorthand name does not match. */
		experience_company_professional_network_url?:
			| (string | Array<string>)
			| null;
		/** Company industry of an experience. */
		experience_company_industry?: (string | Array<string>) | null;
		/** Company size range of an experience as stored on the record. E.g.: '1000-5000'. */
		experience_company_size_range?: (string | Array<string>) | null;
		/** Company ID of an experience. */
		experience_company_id?: (number | Array<number>) | null;
		/** Minimum employee count of the company of an experience. */
		experience_company_employees_count_gte?: number | null;
		/** Maximum employee count of the company of an experience. */
		experience_company_employees_count_lte?: number | null;
		/** Earliest start of an experience, as 'YYYY' or 'Month YYYY'. E.g.: '2020', 'January 2020'. */
		experience_date_from_gte?: string | null;
		/** Latest end of an experience, as 'YYYY' or 'Month YYYY'. A current experience has no end, so it does not match. */
		experience_date_to_lte?: string | null;
		/** Description of an experience. */
		experience_description?: (string | Array<string>) | null;
		/** Institution name of an education. */
		education_institution_name?: (string | Array<string>) | null;
		/** Institution name of an education, matched whole and case sensitive. */
		exact_education_institution_name?: (string | Array<string>) | null;
		/** Institution profile URL of an education. */
		education_institution_url?: (string | Array<string>) | null;
		/** Degree of an education. E.g.: 'Bachelor of Science'. */
		education_degree?: (string | Array<string>) | null;
		/** Description of an education. */
		education_description?: (string | Array<string>) | null;
		/** Earliest start year of an education. Four digits. */
		education_date_from_year_gte?: number | null;
		/** Latest end year of an education. Four digits. */
		education_date_to_year_lte?: number | null;
		/** Title of a certification. */
		certifications_title?: (string | Array<string>) | null;
		/** Earliest record creation date. */
		created_at_gte?: string | null;
		/** Latest record creation date. */
		created_at_lte?: string | null;
		/** Earliest record update date. */
		updated_at_gte?: string | null;
		/** Latest record update date. */
		updated_at_lte?: string | null;
		/** 1 returns only deleted profiles, 0 only profiles that are not deleted. Leave it out to get both. */
		is_deleted?: number | null;
		/** Profile headline. */
		exclude_headline?: (string | Array<string>) | null;
		/** Skills inferred from the profile. E.g.: 'Python'. */
		exclude_inferred_skills?: (string | Array<string>) | null;
		/** Two-letter ISO 3166-1 alpha-2 country code. E.g.: 'US', ['US', 'GB']. */
		exclude_location_country_iso2?: (string | Array<string>) | null;
		/** City. */
		exclude_location_city?: (string | Array<string>) | null;
		/** Position title of a current experience. */
		exclude_active_experience_title?: (string | Array<string>) | null;
		/** Management level of the current position. E.g.: 'Senior', 'Director'. */
		exclude_active_experience_management_level?:
			| (string | Array<string>)
			| null;
		/** Department of the current position. E.g.: 'Engineering and Technical'. */
		exclude_active_experience_department?: (string | Array<string>) | null;
		/** Company ID of the current employer. */
		exclude_active_experience_company_id?: (number | Array<number>) | null;
		/** Name of a current employer. */
		exclude_active_experience_company_name?: (string | Array<string>) | null;
		/** Industry of a current employer. */
		exclude_active_experience_company_industry?:
			| (string | Array<string>)
			| null;
	};
	'employees.searchSemantically': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Minimum confidence score (0-1) for a synonym inclusion. Defaults to 0.9. Must be identical on every page of a paginated search. */
		threshold?: number;
		/** Score boost (0-1) added to a synonym's confidence score when its seniority level matches the original phrase. Defaults to 0.1. Must be identical on every page of a paginated search. */
		boost?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'employees.startByIds': {
		ids: Array<number>;
	};
	'employees.startByQuery': {
		es_dsl_query: {
			query: Record<string, CoresignalJsonValue>;
			sort?: Array<string>;
		};
		limit: number;
	};
	'headcounts.get': {
		/** Company ID as mentioned in coresignal’s database */
		company_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
	};
	'headcounts.getBySlug': {
		shorthand_name: string;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
	};
	'jobs.get': {
		/** Job ID in coresignal’s database */
		job_id: number;
		/** List of fields to return. If not specified, all fields will be returned. Fields the record does not store are left out, so a record can come back as an empty object. */
		fields?: Array<string> | null;
	};
	'jobs.preview': {
		/** Page number to return. By default, page 1 is returned. */
		page?: number;
		/** Set to true on page 1 to get consistent pagination: the response includes an x-snapshot-token header to pass as snapshot_token on subsequent pages. */
		snapshot?: boolean;
		/** Token for consistent pagination, returned in the x-snapshot-token header when snapshot=true is requested. */
		snapshot_token?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'jobs.search': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'jobs.searchSemantically': {
		/** Limit the number of results returned per page from 1 to 1000. By default, 1000 results are returned. */
		items_per_page?: number;
		/** Minimum confidence score (0-1) for a synonym inclusion. Defaults to 0.9. Must be identical on every page of a paginated search. */
		threshold?: number;
		/** Score boost (0-1) added to a synonym's confidence score when its seniority level matches the original phrase. Defaults to 0.1. Must be identical on every page of a paginated search. */
		boost?: number;
		/** Next page of IDs (see x-next-page-after in response header) */
		after?: string | null;
		/** Query written in Elasticsearch Query DSL */
		query: Record<string, CoresignalJsonValue>;
		/** Sort results by a field, currently accepts a list with either `_score` or `id` value */
		sort?: Array<string> | null;
	};
	'jobs.startByIds': {
		ids: Array<number>;
	};
	'jobs.startByQuery': {
		es_dsl_query: {
			query: Record<string, CoresignalJsonValue>;
			sort?: Array<string>;
		};
		limit: number;
	};
	'subscriptions.delete': {
		subscription_id: string;
	};
	'subscriptions.get': {
		subscription_id: string;
	};
	'subscriptions.list': {
		expired?: boolean;
		page?: number;
	};
	'subscriptions.listAttempts': {
		sent_from?: string;
		sent_to?: string;
		subscription_id?: string;
		webhook_id?: string;
		member_id?: number;
		company_id?: number;
		successful?: boolean;
		result?: 'sent' | 'timeout' | 'connection_failed' | 'error';
		http_status?: number;
		change_type?: string;
		limit?: number;
		cursor?: string;
	};
	'subscriptions.renew': {
		subscription_id: string;
	};
	'subscriptions.update': {
		subscription_id: string;
		add?: Array<number>;
		remove?: Array<number>;
	};
};

type SemanticMetadata = {
	threshold?: number | null;
	synonyms_injected?: Array<{
		field?: string | null;
		original?: string | null;
		synonym?: string | null;
		score?: number | null;
		boosted?: boolean | null;
	}> | null;
};

export type CoresignalOperationOutputs = {
	'agenticSearch.search': {
		entity?: string | null;
		query?: Record<string, CoresignalJsonValue> | null;
		reason?: string | null;
		allow_clarification?: boolean | null;
		data?: Array<{
			id?: number | null;
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		session_id?: string | null;
		clarification?: Record<string, CoresignalJsonValue> | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'agenticSearch.searchAdvanced': {
		entity?: string | null;
		query?: Record<string, CoresignalJsonValue> | null;
		reason?: string | null;
		allow_clarification?: boolean | null;
		data?: Array<{
			id?: number | null;
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		session_id?: string | null;
		clarification?: Record<string, CoresignalJsonValue> | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'agenticSearch.searchWithClarification': {
		entity?: string | null;
		query?: Record<string, CoresignalJsonValue> | null;
		reason?: string | null;
		allow_clarification?: boolean | null;
		data?: Array<{
			id?: number | null;
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		session_id?: string | null;
		clarification?: Record<string, CoresignalJsonValue> | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'bulkRequests.download': FileOutput;
	'bulkRequests.listFiles': {
		data_request_files?: Array<string> | null;
	};
	'companies.enrich': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companies.get': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companies.getBySlug': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companies.preview': {
		items?: Array<{
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		snapshotToken?: string | null;
		totalResults?: number | null;
		creditsRemaining?: number | null;
	};
	'companies.previewByFilters': {
		items?: Array<{
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		snapshotToken?: string | null;
		totalResults?: number | null;
		creditsRemaining?: number | null;
	};
	'companies.search': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'companies.searchByFilters': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'companies.searchSemantically': {
		metadata?: SemanticMetadata | SemanticMetadata[] | null;
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'companies.startByIds': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companies.startByQuery': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companyPosts.get': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'companyPosts.search': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'companyPosts.searchByFilters': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'contacts.enrich': {
		code?: number | null;
		message?: string | null;
		data?: {
			email?: string | null;
			email_status?: string | null;
			email_confidence?: number | null;
		} | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employeePosts.get': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employeePosts.search': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'employeePosts.searchByFilters': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'employees.enrich': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employees.fetchLiveProfile': {
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employees.get': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employees.getBySlug': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employees.preview': {
		items?: Array<{
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		snapshotToken?: string | null;
		totalResults?: number | null;
		creditsRemaining?: number | null;
	};
	'employees.previewByFilters': {
		items?: Array<{
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		snapshotToken?: string | null;
		totalResults?: number | null;
		creditsRemaining?: number | null;
	};
	'employees.search': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'employees.searchByFilters': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'employees.searchSemantically': {
		metadata?: SemanticMetadata | SemanticMetadata[] | null;
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'employees.startByIds': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'employees.startByQuery': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'headcounts.get': {
		items?: Array<{
			id?: string | null;
			company_id?: number | null;
			created?: string | null;
			headcount?: number | null;
			follower_count?: number | null;
		}> | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'headcounts.getBySlug': {
		items?: Array<{
			id?: string | null;
			company_id?: number | null;
			created?: string | null;
			headcount?: number | null;
			follower_count?: number | null;
		}> | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'jobs.get': {
		id?: number | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'jobs.preview': {
		items?: Array<{
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		snapshotToken?: string | null;
		totalResults?: number | null;
		creditsRemaining?: number | null;
	};
	'jobs.search': {
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'jobs.searchSemantically': {
		metadata?: SemanticMetadata | SemanticMetadata[] | null;
		items?: Array<number> | null;
		nextCursor?: string | null;
		totalResults?: number | null;
		totalPages?: number | null;
	};
	'jobs.startByIds': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'jobs.startByQuery': {
		request_id?: string | null;
		creditsRemaining?: number | null;
		creditsCharged?: number | null;
	};
	'subscriptions.delete': {
		/** Coresignal accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': {
		id?: string | null;
		status?: string | null;
		created_at?: string | null;
		expiring_at?: string | null;
		entity?: string | null;
		es_dsl_query?: Record<string, CoresignalJsonValue> | null;
		filters?: Record<string, CoresignalJsonValue> | null;
		last_webhook_sent?: string | null;
		tracked_ids_count?: number | null;
		added?: Array<number> | null;
		removed?: Array<number> | null;
		skipped?: {
			already_tracked?: Array<number> | null;
			not_tracked?: Array<number> | null;
		} | null;
	};
	'subscriptions.list': {
		items?: Array<{
			id?: string | null;
			status?: string | null;
			created_at?: string | null;
			expiring_at?: string | null;
			entity?: string | null;
			es_dsl_query?: Record<string, CoresignalJsonValue> | null;
			filters?: Record<string, CoresignalJsonValue> | null;
			last_webhook_sent?: string | null;
			tracked_ids_count?: number | null;
			added?: Array<number> | null;
			removed?: Array<number> | null;
			skipped?: {
				already_tracked?: Array<number> | null;
				not_tracked?: Array<number> | null;
			} | null;
		}> | null;
		totalSubscriptions?: number | null;
	};
	'subscriptions.listAttempts': {
		data?: Array<{
			id?: string | null;
			webhook_id?: string | null;
			subscription_id?: string | null;
			attempt?: number | null;
			member_id?: number | null;
			company_id?: number | null;
			change_type?: string | null;
			changed_fields?: Array<string> | null;
			sent_at?: string | null;
			result?: string | null;
			http_status?: number | null;
			successful?: boolean | null;
			duration_ms?: number | null;
			creditsRemaining?: number | null;
			creditsCharged?: number | null;
		}> | null;
		next_cursor?: string | null;
		sent_to?: string | null;
		has_more?: boolean | null;
	};
	'subscriptions.renew': {
		id?: string | null;
		status?: string | null;
		created_at?: string | null;
		expiring_at?: string | null;
		entity?: string | null;
		es_dsl_query?: Record<string, CoresignalJsonValue> | null;
		filters?: Record<string, CoresignalJsonValue> | null;
		last_webhook_sent?: string | null;
		tracked_ids_count?: number | null;
		added?: Array<number> | null;
		removed?: Array<number> | null;
		skipped?: {
			already_tracked?: Array<number> | null;
			not_tracked?: Array<number> | null;
		} | null;
	};
	'subscriptions.update': {
		id?: string | null;
		status?: string | null;
		created_at?: string | null;
		expiring_at?: string | null;
		entity?: string | null;
		es_dsl_query?: Record<string, CoresignalJsonValue> | null;
		filters?: Record<string, CoresignalJsonValue> | null;
		last_webhook_sent?: string | null;
		tracked_ids_count?: number | null;
		added?: Array<number> | null;
		removed?: Array<number> | null;
		skipped?: {
			already_tracked?: Array<number> | null;
			not_tracked?: Array<number> | null;
		} | null;
	};
};
