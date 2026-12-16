// Generated from Prospeo's OpenAPI spec (https://prospeo.io/api-docs,
// fetched 2026-12-08); prospeo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

export type ProspeoJsonValue =
	| null
	| boolean
	| number
	| string
	| ProspeoJsonValue[]
	| { [key: string]: ProspeoJsonValue | undefined };

export const PROSPEO_OPERATION_IDS = [
	'account.get',
	'companies.enrich',
	'companies.enrichMany',
	'companies.search',
	'filters.suggest',
	'people.enrich',
	'people.enrichMany',
	'people.search',
] as const;

export type ProspeoOperationId = (typeof PROSPEO_OPERATION_IDS)[number];

export type ProspeoCompanyFiltersInput = {
	company?: {
		names?: {
			exclude?: Array<string>;
			include?: Array<string>;
		};
		websites?: {
			include?: Array<string>;
			exclude?: Array<string>;
		};
	};
	company_location_search?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_headcount_range?: Array<string>;
	company_headcount_custom?: {
		min?: number;
		max?: number;
	};
	company_industry?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_keywords?: {
		include?: Array<string>;
		exclude?: Array<string>;
		include_all?: boolean;
		search_everywhere?: boolean;
		sources?: Array<string>;
	};
	company_attributes?: {
		b2b?: boolean;
		compliance_match_mode?: string;
		has_api?: boolean;
		has_case_studies?: boolean;
		has_chat_support?: boolean;
		has_gdpr?: boolean;
		has_iso27001?: boolean;
		has_soc2?: boolean;
		has_sso?: boolean;
		other_compliance?: Array<string>;
		uses_ai?: boolean;
	};
	company_naics?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_sics?: {
		include?: Array<number | string>;
		exclude?: Array<number | string>;
	};
	company_revenue?: {
		include_unknown_revenue?: boolean;
		max?: string;
		min?: string;
	};
	company_type?:
		| {
				status?: string;
				subtypes?: {
					include?: Array<string>;
				};
				business_model?: string;
				is_mainly_ai?: boolean;
				has_public_pricing?: boolean;
		  }
		| string;
	company_funding?: {
		accelerator_name?: string;
		funding_date?: number;
		investors?: Array<string>;
		last_funding?: {
			min?: string;
			max?: string;
		};
		stage?: Array<string>;
		total_funding?: {
			min?: string;
			max?: string;
		};
		was_in_accelerator?: boolean;
	};
	company_technology?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_founded?: {
		min?: number;
		max?: number;
		include_unknown_founded?: boolean;
	};
	company_headcount_growth?: {
		departments?: Array<string>;
		max?: number;
		min?: number;
		timeframe_month?: number;
	};
	company_job_posting_hiring_for?: {
		boolean_search?: string;
		exclude?: Array<string>;
		include?: Array<string>;
		match_type?: string;
	};
	company_job_posting_quantity?: {
		min?: number;
		max?: number;
	};
	company_headcount_by_department?: Array<{
		department?: string;
		min?: number;
		max?: number;
	}>;
	company_email_provider?: Array<string>;
	company_headcount_by_location?: {
		entries?: Array<{
			country?: string;
			min_headcount?: number;
			max_headcount?: number;
		}>;
	};
	company_news?: {
		categories?: Array<string>;
		keywords?: Array<string>;
		timeframe_days?: number;
	};
	company_intent?: {
		topic_ids?: Array<string>;
		active_research?: boolean;
		in_depth_research?: boolean;
	};
	company_key_execs?: {
		event_types?: Array<string>;
		timeframe_days?: number;
	};
	company_website_traffic?: {
		max_monthly_visits?: number;
		min_country_pct?: number | null;
		min_monthly_visits?: number;
		top_countries?: Array<string>;
		visit_change?: {
			max_change?: number | null;
			min_change?: number | null;
			period?: string;
		};
		max_country_pct?: number | null;
	};
	company_key_customers?: {
		include?: Array<string>;
	};
	company_lookalike?: {
		company_oids?: Array<string>;
		domain?: string;
		icp_text?: string;
		match_all?: boolean;
		minimum_tier?: string;
		same_language?: boolean;
	};
	company_website_search?: {
		exclude_keywords?: Array<string>;
		has_developer_docs_page?: boolean;
		has_security_page?: boolean;
		include_keywords?: Array<string>;
		match_mode?: string;
		page_scope?: Array<string>;
		search_in?: {
			page_body?: boolean;
			page_titles?: boolean;
		};
		url_contains?: string;
	};
	company_icp?: {
		company_sizes?: Array<string>;
		departments?: {
			include?: Array<string>;
			match_mode?: string;
		};
		geographic_markets?: Array<string>;
		geographic_scope?: string;
		industries?: Array<string>;
		titles_include?: Array<string>;
	};
	company_google_discovery?: {
		seo_keywords?: Array<string>;
	};
	company_products_services?: {
		products_include?: Array<string>;
		products_exclude?: Array<string>;
		products_match_all?: boolean;
		service_tags_include?: Array<string>;
		service_tags_match_all?: boolean;
	};
	company_integrations?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_awards?: {
		include?: Array<string>;
		match_mode?: string;
	};
	company_operating_languages?: {
		include?: Array<string>;
	};
};

export type ProspeoPeopleFiltersInput = {
	person_search?: {
		include?: Array<string>;
		exclude?: Array<string>;
		match_mode?: string;
	};
	person_name?: {
		include?: Array<string>;
		person_oids?: Array<string>;
	};
	person_name_or_job_title?: string;
	person_job_title?: {
		boolean_search?: string;
		exclude?: Array<string>;
		include?: Array<string>;
		match_mode?: string;
	};
	person_department?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	person_seniority?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	person_location_search?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	person_contact_details?: {
		email?: Array<string>;
		mobile?: Array<string>;
		operator?: string;
		hide_people_with_details_already_revealed?: boolean;
	};
	max_person_per_company?: number;
	person_year_of_experience?: {
		min?: number;
		max?: number;
	};
	person_time_in_current_role?: {
		min?: number;
		max?: number;
	};
	person_time_in_current_company?: {
		min?: number;
		max?: number;
	};
	person_job_change?: {
		timeframe_days?: number;
		only_promotion?: boolean;
		only_new_company?: boolean;
	};
	person_education?: {
		schools?: Array<string>;
		degrees?: Array<string>;
		fields_of_study?: Array<string>;
		graduated_min?: number;
		graduated_max?: number;
	};
	person_awards_certifications?: {
		certifications?: Array<string>;
		certification_issuers?: Array<string>;
		certification_year_min?: number;
		certification_year_max?: number;
	};
	person_past_job_title?: {
		include?: Array<string>;
		match_mode?: string;
		combine_with_current?: string;
	};
	person_past_company?: {
		company_oids?: Array<string>;
		combine_with_current?: string;
	};
	company?: {
		company_oids?: {
			include?: Array<string>;
			exclude?: Array<string>;
		};
		names?: {
			exclude?: Array<string>;
			include?: Array<string>;
		};
		websites?: {
			include?: Array<string>;
			exclude?: Array<string>;
		};
	};
	company_location_search?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_headcount_range?: Array<string>;
	company_headcount_custom?: {
		min?: number;
		max?: number;
	};
	company_industry?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_keywords?: {
		include?: Array<string>;
		exclude?: Array<string>;
		include_all?: boolean;
		search_everywhere?: boolean;
		sources?: Array<string>;
	};
	company_attributes?: {
		b2b?: boolean;
		compliance_match_mode?: string;
		has_api?: boolean;
		has_case_studies?: boolean;
		has_chat_support?: boolean;
		has_gdpr?: boolean;
		has_iso27001?: boolean;
		has_soc2?: boolean;
		has_sso?: boolean;
		other_compliance?: Array<string>;
		uses_ai?: boolean;
	};
	company_naics?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_sics?: {
		include?: Array<number | string>;
		exclude?: Array<number | string>;
	};
	company_revenue?: {
		include_unknown_revenue?: boolean;
		max?: string;
		min?: string;
	};
	company_type?:
		| {
				status?: string;
				subtypes?: {
					include?: Array<string>;
				};
				business_model?: string;
				is_mainly_ai?: boolean;
				has_public_pricing?: boolean;
		  }
		| string;
	company_funding?: {
		accelerator_name?: string;
		funding_date?: number;
		investors?: Array<string>;
		last_funding?: {
			min?: string;
			max?: string;
		};
		stage?: Array<string>;
		total_funding?: {
			min?: string;
			max?: string;
		};
		was_in_accelerator?: boolean;
	};
	company_technology?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_founded?: {
		min?: number;
		max?: number;
		include_unknown_founded?: boolean;
	};
	company_headcount_growth?: {
		departments?: Array<string>;
		max?: number;
		min?: number;
		timeframe_month?: number;
	};
	company_job_posting_hiring_for?: {
		boolean_search?: string;
		exclude?: Array<string>;
		include?: Array<string>;
		match_type?: string;
	};
	company_job_posting_quantity?: {
		min?: number;
		max?: number;
	};
	company_headcount_by_department?: Array<{
		department?: string;
		min?: number;
		max?: number;
	}>;
	company_email_provider?: Array<string>;
	company_headcount_by_location?: {
		entries?: Array<{
			country?: string;
			min_headcount?: number;
			max_headcount?: number;
		}>;
	};
	company_news?: {
		categories?: Array<string>;
		keywords?: Array<string>;
		timeframe_days?: number;
	};
	company_intent?: {
		topic_ids?: Array<string>;
		active_research?: boolean;
		in_depth_research?: boolean;
	};
	company_key_execs?: {
		event_types?: Array<string>;
		timeframe_days?: number;
	};
	company_website_traffic?: {
		max_monthly_visits?: number;
		min_country_pct?: number | null;
		min_monthly_visits?: number;
		top_countries?: Array<string>;
		visit_change?: {
			max_change?: number | null;
			min_change?: number | null;
			period?: string;
		};
		max_country_pct?: number | null;
	};
	company_key_customers?: {
		include?: Array<string>;
	};
	company_lookalike?: {
		company_oids?: Array<string>;
		domain?: string;
		icp_text?: string;
		match_all?: boolean;
		minimum_tier?: string;
		same_language?: boolean;
	};
	company_website_search?: {
		exclude_keywords?: Array<string>;
		has_developer_docs_page?: boolean;
		has_security_page?: boolean;
		include_keywords?: Array<string>;
		match_mode?: string;
		page_scope?: Array<string>;
		search_in?: {
			page_body?: boolean;
			page_titles?: boolean;
		};
		url_contains?: string;
	};
	company_icp?: {
		company_sizes?: Array<string>;
		departments?: {
			include?: Array<string>;
			match_mode?: string;
		};
		geographic_markets?: Array<string>;
		geographic_scope?: string;
		industries?: Array<string>;
		titles_include?: Array<string>;
	};
	company_google_discovery?: {
		seo_keywords?: Array<string>;
	};
	company_products_services?: {
		products_include?: Array<string>;
		products_exclude?: Array<string>;
		products_match_all?: boolean;
		service_tags_include?: Array<string>;
		service_tags_match_all?: boolean;
	};
	company_integrations?: {
		include?: Array<string>;
		exclude?: Array<string>;
	};
	company_awards?: {
		include?: Array<string>;
		match_mode?: string;
	};
	company_operating_languages?: {
		include?: Array<string>;
	};
};

export type ProspeoCompany = {
	company_id?: string | null;
	name?: string | null;
	website?: string | null;
	domain?: string | null;
	linkedin_url?: string | null;
	industry?: string | null;
	description?: string | null;
	headcount?: number | null;
	employee_count?: number | null;
	location?: Record<string, ProspeoJsonValue> | null;
};

export type ProspeoPerson = {
	person_id?: string | null;
	first_name?: string | null;
	last_name?: string | null;
	full_name?: string | null;
	linkedin_url?: string | null;
	job_title?: string | null;
	current_job_title?: string | null;
	email?: Record<string, ProspeoJsonValue> | null;
	mobile?: Record<string, ProspeoJsonValue> | null;
	location?: Record<string, ProspeoJsonValue> | null;
};

export type ProspeoOperationInputs = {
	'account.get': Record<string, never>;
	'companies.enrich': {
		data: {
			company_website?: string;
			company_linkedin_url?: string;
			company_name?: string;
			company_id?: string;
		};
	};
	'companies.enrichMany': {
		data: Array<{
			identifier: string;
			company_website?: string;
			company_linkedin_url?: string;
			company_name?: string;
			company_id?: string;
		}>;
	};
	'companies.search': {
		filters: ProspeoCompanyFiltersInput;
		page?: number;
	};
	'filters.suggest': {
		location_search?: string;
		job_title_search?: string;
		technology_search?: string;
		industry_search?: string;
		naics_search?: string;
		sic_search?: string;
		company_operating_languages_search?: string;
		company_google_discovery_search?: string;
		company_key_customers_search?: string;
		company_integrations_search?: string;
		company_products_services_products_search?: string;
		company_products_services_services_search?: string;
		company_icp_titles_search?: string;
		company_icp_industries_search?: string;
		company_icp_geographic_markets_search?: string;
		company_icp_other_departments_search?: string;
		company_awards_search?: string;
		company_awards_compliance_search?: string;
		company_headcount_by_location_search?: string;
		company_funding_investors_search?: string;
		company_funding_accelerator_search?: string;
		company_website_traffic_countries_search?: string;
	};
	'people.enrich': {
		data: {
			first_name?: string;
			last_name?: string;
			full_name?: string;
			linkedin_url?: string;
			email?: string;
			company_name?: string;
			company_website?: string;
			company_linkedin_url?: string;
			person_id?: string;
		};
		only_verified_email?: boolean;
		enrich_mobile?: boolean;
		only_verified_mobile?: boolean;
	};
	'people.enrichMany': {
		data: Array<{
			identifier: string;
			first_name?: string;
			last_name?: string;
			full_name?: string;
			linkedin_url?: string;
			email?: string;
			company_name?: string;
			company_website?: string;
			company_linkedin_url?: string;
			person_id?: string;
		}>;
		only_verified_email?: boolean;
		enrich_mobile?: boolean;
		only_verified_mobile?: boolean;
	};
	'people.search': {
		filters: ProspeoPeopleFiltersInput;
		page?: number;
	};
};

export type ProspeoOperationOutputs = {
	'account.get': {
		error?: boolean | null;
		response?: {
			current_plan?: string | null;
			next_quota_renewal_date?: string | null;
			current_team_members?: number | null;
			remaining_credits?: number | null;
			used_credits?: number | null;
			next_quota_renewal_days?: number | null;
		} | null;
	};
	'companies.enrich': {
		error?: boolean | null;
		free_enrichment?: boolean | null;
		company?: ProspeoCompany | null;
	};
	'companies.enrichMany': {
		error?: boolean | null;
		total_cost?: number | null;
		matched?: Array<{
			identifier?: string | null;
			company?: ProspeoCompany | null;
		}> | null;
		not_matched?: Array<string> | null;
		invalid_datapoints?: Array<string> | null;
	};
	'companies.search': {
		error?: boolean | null;
		free?: boolean | null;
		pagination?: {
			current_page?: number | null;
			per_page?: number | null;
			total_page?: number | null;
			total_count?: number | null;
		} | null;
		results?: Array<{
			company?: ProspeoCompany | null;
		}> | null;
	};
	'filters.suggest': {
		error?: boolean | null;
		location_suggestions?: Array<{
			name?: string | null;
			type?: string | null;
		}> | null;
		job_title_suggestions?: Array<string> | null;
		technology_suggestions?: Array<string> | null;
		industry_suggestions?: Array<string> | null;
		naics_suggestions?: Array<{
			code?: string | null;
			label?: string | null;
		}> | null;
		sic_suggestions?: Array<{
			code?: string | null;
			label?: string | null;
		}> | null;
		company_operating_languages_suggestions?: Array<string> | null;
		company_google_discovery_suggestions?: Array<string> | null;
		company_key_customers_suggestions?: Array<string> | null;
		company_integrations_suggestions?: Array<string> | null;
		company_products_services_products_suggestions?: Array<string> | null;
		company_products_services_services_suggestions?: Array<string> | null;
		company_icp_titles_suggestions?: Array<string> | null;
		company_icp_industries_suggestions?: Array<string> | null;
		company_icp_geographic_markets_suggestions?: Array<string> | null;
		company_icp_other_departments_suggestions?: Array<string> | null;
		company_awards_suggestions?: Array<string> | null;
		company_awards_compliance_suggestions?: Array<string> | null;
		company_headcount_by_location_suggestions?: Array<string> | null;
		company_funding_investors_suggestions?: Array<string> | null;
		company_funding_accelerator_suggestions?: Array<string> | null;
		company_website_traffic_countries_suggestions?: Array<string> | null;
	};
	'people.enrich': {
		error?: boolean | null;
		free_enrichment?: boolean | null;
		person?: ProspeoPerson | null;
		company?: ProspeoCompany | null;
	};
	'people.enrichMany': {
		error?: boolean | null;
		total_cost?: number | null;
		matched?: Array<{
			identifier?: string | null;
			person?: ProspeoPerson | null;
			company?: ProspeoCompany | null;
		}> | null;
		not_matched?: Array<string> | null;
		invalid_datapoints?: Array<string> | null;
	};
	'people.search': {
		error?: boolean | null;
		free?: boolean | null;
		pagination?: {
			current_page?: number | null;
			per_page?: number | null;
			total_page?: number | null;
			total_count?: number | null;
		} | null;
		results?: Array<{
			person?: ProspeoPerson | null;
			company?: ProspeoCompany | null;
		}> | null;
	};
};
