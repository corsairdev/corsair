// Generated from FullEnrich's API reference (https://docs.fullenrich.com/api/v2/reference/openapi.yaml,
// fetched 2026-12-08); fullenrich-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FullEnrichJsonValue =
	| null
	| boolean
	| number
	| string
	| FullEnrichJsonValue[]
	| { [key: string]: FullEnrichJsonValue | undefined };

export const FULLENRICH_OPERATION_IDS = [
	'account.getCredits',
	'account.verifyKey',
	'companies.lookup',
	'companies.search',
	'contacts.cancelEnrichment',
	'contacts.enrich',
	'contacts.getEnrichment',
	'contacts.getReverseLookup',
	'contacts.reverseLookup',
	'people.lookup',
	'people.search',
	'subAccounts.create',
	'subAccounts.get',
	'subAccounts.list',
	'subAccounts.update',
] as const;

export type FullEnrichOperationId = (typeof FULLENRICH_OPERATION_IDS)[number];

export type FullEnrichRequestPostContactBulkEnrichContactInput = {
	first_name?: string;
	last_name?: string;
	domain?: string;
	company_name?: string;
	/** Supports standard LinkedIn profile URLs (e.g., https://www.linkedin.com/in/demoge) as well as LinkedIn Sales Navigator URLs (e.g., https://www.linkedin.com/in/ACwAACLLwaIBKi655883b). */
	linkedin_url?: string;
	enrich_fields?: Array<
		'contact.work_emails' | 'contact.phones' | 'contact.personal_emails'
	>;
	/** Returned in the enrichment result. Use it to identify a user, a CRM contact, or to pass any other information. All values must be strings. Limited to 20 entries. */
	custom?: Record<string, string>;
};

export type FullEnrichOperationInputs = {
	'account.getCredits': Record<string, never>;
	'account.verifyKey': Record<string, never>;
	'companies.lookup': {
		/** Company domain to look up. */
		domain?: string;
		/** Professional network URL of the company. */
		professional_network_url?: string;
		/** Professional network ID of the company. */
		professional_network_id?: number;
	};
	'companies.search': {
		/** Number of companies to skip (use this for pagination). Maximum value is 10,000. To paginate beyond 10,000 results, use search_after instead. */
		offset?: number;
		/** Number of companies to return (default: 10, max: 100) */
		limit?: number;
		/** Cursor-based pagination. Pass the search_after value from the previous response to get the next page. Works at any point in the result set, but is required to access results beyond the 10,000 offset limit. The search_after token does not have any expiration date. However, when the database is… */
		search_after?: string;
		/** Filter by company names. Use exact_match for precise company name matching. */
		names?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company domains (e.g., 'google.com', 'microsoft.com'). Exact match recommended. */
		domains?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by professional network IDs. */
		professional_network_ids?: Array<{
			/** The integer value to filter by */
			value?: number;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the exact term must appear within the value, but can still be part of a longer string. When false (default), matching is flexible and tolerates slight variations such as missing or extra words. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by professional network URLs. */
		professional_network_urls?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by description of company */
		keywords?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by specialties of company */
		specialties?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by technologies used by the company (e.g., 'Notion', 'Fullenrich', 'AWS'). */
		technologies?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company industries (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Housing and Community Development', 'Warehousing', 'Financial Services'). See [Industries](https://docs.fullenrich.com/api/v2/general/enums#company-industry) for the full list. */
		industries?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company types (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency'). See [Company Types](https://docs.fullenrich.com/api/v2/general/enums#company-type) for the full list. */
		types?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by headquarters locations (city names, regions, or countries) */
		headquarters_locations?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by founding years. Useful for targeting startups (recent years) or established companies. */
		founded_years?: Array<{
			/** Minimum founding year (inclusive) */
			min?: number;
			/** Maximum founding year (inclusive) */
			max?: number;
			/** If true, excludes companies founded in this range */
			exclude?: boolean;
		}>;
		/** Filter by company headcounts (number of employees). Use ranges to target specific company sizes (e.g., startups: 1-50, mid-size: 50-500, enterprise: 1000+). */
		headcounts?: Array<{
			/** Minimum number of employees (inclusive) */
			min?: number;
			/** Maximum number of employees (inclusive) */
			max?: number;
			/** If true, excludes companies in this range */
			exclude?: boolean;
		}>;
		/** Filter by company annual revenue brackets. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of accepted values. */
		revenue_ranges?: Array<{
			/** The revenue bracket to filter by. Must be one of the accepted values (e.g., '<$1M', '$10M-$50M', '>$1B'). */
			value?:
				| '<$1M'
				| '$1M-$10M'
				| '$10M-$50M'
				| '$50M-$100M'
				| '$100M-$500M'
				| '$500M-$1B'
				| '>$1B';
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
		}>;
		/** Filter by specific company IDs */
		company_ids?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
	};
	'contacts.cancelEnrichment': {
		/** The unique identifier returned when the enrichment was started */
		enrichment_id: string;
		/** Run the call in a sub-account's scope (its id from subAccounts.list). A job started for a sub-account is read and cancelled with the same id; without it the call is a workspace call. */
		subAccountId?: string;
	};
	'contacts.enrich': {
		/** Default = False. When true, a contact with invalid or missing input data (professional network URL, domain, name) is skipped instead of failing the whole request. Skipped contacts are returned in the results without enrichment data. */
		silentFail?: boolean;
		/** Run the call in a sub-account's scope (its id from subAccounts.list). A job started for a sub-account is read and cancelled with the same id; without it the call is a workspace call. */
		subAccountId?: string;
		/** A readable name for this enrichment (visible in your dashboard) */
		name: string;
		data: Array<FullEnrichRequestPostContactBulkEnrichContactInput>;
	};
	'contacts.getEnrichment': {
		/** The unique identifier returned when the enrichment was started */
		enrichment_id: string;
		/** Default = False. This parameter forces the API to return what has been found so far, even if the enrichment is not finished. This may result in missing information and is not recommended for regular use. */
		forceResults?: boolean;
		/** Run the call in a sub-account's scope (its id from subAccounts.list). A job started for a sub-account is read and cancelled with the same id; without it the call is a workspace call. */
		subAccountId?: string;
	};
	'contacts.getReverseLookup': {
		/** The unique identifier returned when the reverse lookup was started */
		enrichment_id: string;
		/** Run the call in a sub-account's scope (its id from subAccounts.list). A job started for a sub-account is read and cancelled with the same id; without it the call is a workspace call. */
		subAccountId?: string;
	};
	'contacts.reverseLookup': {
		/** Default = False. When true, a contact with an empty or invalid email is skipped instead of failing the whole request. Skipped contacts are returned in the results without a profile. */
		silentFail?: boolean;
		/** Run the call in a sub-account's scope (its id from subAccounts.list). A job started for a sub-account is read and cancelled with the same id; without it the call is a workspace call. */
		subAccountId?: string;
		/** A readable name for this reverse lookup (visible in your dashboard) */
		name: string;
		data: Array<{
			/** Email address to perform reverse lookup on */
			email: string;
			/** Custom fields returned in the result (max 10 keys, 100 chars per value) */
			custom?: Record<string, string>;
		}>;
	};
	'people.lookup': {
		/** Full name of the person to look up. */
		person_name?: string;
		/** Professional network profile URL of the person. */
		person_professional_network_url?: string;
		/** Professional network profile ID of the person. */
		person_professional_network_id?: number;
		/** Professional network URL of the company the person works for. Used to disambiguate when looking up by name. */
		company_professional_network_url?: string;
		/** Professional network ID of the company the person works for. Used to disambiguate when looking up by name. */
		company_professional_network_id?: number;
		/** Domain of the company the person works for. Used to disambiguate when looking up by name. */
		company_domain?: string;
	};
	'people.search': {
		/** Number of people to skip (use this for pagination). Maximum value is 10,000. To paginate beyond 10,000 results, use search_after instead. */
		offset?: number;
		/** Number of people to return (default: 10, max: 100) */
		limit?: number;
		/** Cursor-based pagination. Pass the search_after value from the previous response to get the next page. Works at any point in the result set, but is required to access results beyond the 10,000 offset limit. The search_after token does not have any expiration date. However, when the database is… */
		search_after?: string;
		/** Filter by current company names. Use exact_match for precise company name matching. */
		current_company_names?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current company domains (e.g., 'google.com', 'microsoft.com'). Exact match recommended for domains. */
		current_company_domains?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current company professional network IDs. */
		current_company_professional_network_ids?: Array<{
			/** The integer value to filter by */
			value?: number;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the exact term must appear within the value, but can still be part of a longer string. When false (default), matching is flexible and tolerates slight variations such as missing or extra words. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current company professional network URLs. */
		current_company_professional_network_urls?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current company specialties. */
		current_company_specialties?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company industries (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Housing and Community Development', 'Warehousing'). See [Industries](https://docs.fullenrich.com/api/v2/general/enums#company-industry) for the full list. */
		current_company_industries?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by technologies used by the current company (e.g., 'Notion', 'Salesforce', 'AWS'). */
		current_company_technologies?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by past company names. Useful for finding people with specific work history. */
		past_company_names?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by past company domains */
		past_company_domains?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company types (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency'). See [Company Types](https://docs.fullenrich.com/api/v2/general/enums#company-type) for the full list. */
		current_company_types?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company headquarters locations (city names, regions, or countries) */
		current_company_headquarters?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by company size (number of employees). Use ranges to target specific company sizes. */
		current_company_headcounts?: Array<{
			/** Minimum number of employees (inclusive) */
			min?: number;
			/** Maximum number of employees (inclusive) */
			max?: number;
			/** If true, excludes companies in this range */
			exclude?: boolean;
		}>;
		/** Filter by the current company's annual revenue brackets. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of accepted values. */
		current_company_revenue_ranges?: Array<{
			/** The revenue bracket to filter by. Must be one of the accepted values (e.g., '<$1M', '$10M-$50M', '>$1B'). */
			value?:
				| '<$1M'
				| '$1M-$10M'
				| '$10M-$50M'
				| '$50M-$100M'
				| '$100M-$500M'
				| '$500M-$1B'
				| '>$1B';
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
		}>;
		/** Filter by company founding year. Useful for targeting startups or established companies. */
		current_company_founded_years?: Array<{
			/** Minimum founding year (inclusive) */
			min?: number;
			/** Maximum founding year (inclusive) */
			max?: number;
			/** If true, excludes companies founded in this range */
			exclude?: boolean;
		}>;
		/** Filter by specific company IDs */
		current_company_ids?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by specific person IDs */
		person_ids?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by person names (first name, last name, or full name) */
		person_names?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by person professional network IDs. */
		person_professional_network_ids?: Array<{
			/** The integer value to filter by */
			value?: number;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the exact term must appear within the value, but can still be part of a longer string. When false (default), matching is flexible and tolerates slight variations such as missing or extra words. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by person professional network URLs. */
		person_professional_network_urls?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by person locations (city, region, or country) */
		person_locations?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by languages spoken by the person */
		person_languages?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by skills (e.g., 'JavaScript', 'Python', 'Project Management') */
		person_skills?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by person seniority levels (e.g., 'Owner', 'Founder', 'C-level', 'Partner', 'VP', 'Head', 'Director', 'Senior', 'Manager'). See [Seniority Levels](https://docs.fullenrich.com/api/v2/general/enums#seniority) for the full list. */
		current_position_seniority_level?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current job functions (e.g., 'Administrative', 'Sales', 'Software & Data', ...). See [Functions & Subfunctions](https://docs.fullenrich.com/api/v2/general/enums#functions-and-subfunctions) for the full list. */
		current_position_job_functions?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current sub functions (e.g., 'Data Entry & Clerical', 'Account Management', 'Backend Engineering'). See [Functions & Subfunctions](https://docs.fullenrich.com/api/v2/general/enums#functions-and-subfunctions) for the full list. */
		current_position_sub_functions?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by current job titles (e.g., 'Software Engineer', 'Product Manager', 'CEO') */
		current_position_titles?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by past job titles. Useful for finding people who held specific roles. */
		past_position_titles?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by years spent in current position. Useful for targeting people new in role or experienced. */
		current_position_years_in?: Array<{
			/** Minimum years in current position (inclusive) */
			min?: number;
			/** Maximum years in current position (inclusive) */
			max?: number;
			/** If true, excludes people in this range */
			exclude?: boolean;
		}>;
		/** Filter by years at current company (tenure). Useful for targeting new hires or long-term employees. */
		current_company_years_at?: Array<{
			/** Minimum years at current company (inclusive) */
			min?: number;
			/** Maximum years at current company (inclusive) */
			max?: number;
			/** If true, excludes people in this range */
			exclude?: boolean;
		}>;
		/** Filter by universities attended (e.g., 'Stanford University', 'MIT', 'Harvard') */
		person_universities?: Array<{
			/** The string value to filter by */
			value?: string;
			/** If true, excludes results matching this value. If false or omitted (default), includes only matching results. */
			exclude?: boolean;
			/** When true, the value must match exactly as stored (case-insensitive), with no tolerance for variations. When false (default), the API tolerates minor differences such as missing words, extra words, or slight reordering. Matching is never case-sensitive. */
			exact_match?: boolean;
		}>;
		/** Filter by days since last job change. Useful for finding people who recently changed jobs. */
		current_company_days_since_last_job_change?: Array<{
			/** Minimum days since last job change (inclusive) */
			min?: number;
			/** Maximum days since last job change (inclusive) */
			max?: number;
			/** If true, excludes people in this range */
			exclude?: boolean;
		}>;
	};
	'subAccounts.create': {
		/** A unique name for the sub-account. Leading and trailing whitespace is removed before storage. */
		name: string;
	};
	'subAccounts.get': {
		/** The sub-account ID. */
		sub_account_id: string;
	};
	'subAccounts.list': {
		/** Whether to include archived sub-accounts in addition to active sub-accounts. */
		archived?: boolean;
	};
	'subAccounts.update': {
		/** The sub-account ID. */
		sub_account_id: string;
		/** A new unique name for the sub-account. Leading and trailing whitespace is removed before storage. */
		name?: string;
		/** Set to true to archive the sub-account or false to restore it. */
		archived?: boolean;
	};
};

export type FullEnrichOperationOutputs = {
	'account.getCredits': {
		/** Number of credits you can currently spend with this API key. Equals the workspace credit balance, or the credits remaining under the consumption limit set on the key if that is lower. Never negative. */
		balance?: FullEnrichJsonValue | null;
	};
	'account.verifyKey': {
		/** The workspace ID associated with this API key */
		workspace_id?: FullEnrichJsonValue | null;
	};
	'companies.lookup': {
		/** Array containing the matching company. Returns an empty array if no match is found. */
		companies?: Array<{
			/** Unique company identifier */
			id?: FullEnrichJsonValue | null;
			/** Company name */
			name?: FullEnrichJsonValue | null;
			/** Company domain */
			domain?: FullEnrichJsonValue | null;
			/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
			website?: FullEnrichJsonValue | null;
			/** Company description */
			description?: FullEnrichJsonValue | null;
			/** Year the company was founded. Returns 0 when unknown. */
			year_founded?: FullEnrichJsonValue | null;
			/** Exact number of employees. May return 0 even when headcount_range is available. */
			headcount?: FullEnrichJsonValue | null;
			/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
			headcount_range?: FullEnrichJsonValue | null;
			/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
			company_type?: FullEnrichJsonValue | null;
			/** Company location information */
			locations?: {
				headquarters?: {
					/** Address line 1 (street address) */
					line1?: FullEnrichJsonValue | null;
					/** Address line 2 (full location string including city, region, postal code, and country code) */
					line2?: FullEnrichJsonValue | null;
					/** City name */
					city?: FullEnrichJsonValue | null;
					/** State or region */
					region?: FullEnrichJsonValue | null;
					/** Country name */
					country?: FullEnrichJsonValue | null;
					/** ISO country code */
					country_code?: FullEnrichJsonValue | null;
				} | null;
				/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
				offices?: Array<{
					/** Street address */
					line1?: FullEnrichJsonValue | null;
					/** Full location string (city, region, postal code, country code) */
					line2?: FullEnrichJsonValue | null;
				}> | null;
			} | null;
			social_profiles?: {
				/** Professional network profile information */
				professional_network?: {
					/** Professional network profile ID */
					id?: FullEnrichJsonValue | null;
					/** Full professional network profile URL */
					url?: FullEnrichJsonValue | null;
					/** Professional network profile handle/username */
					handle?: FullEnrichJsonValue | null;
					/** Number of professional network followers */
					connection_count?: FullEnrichJsonValue | null;
				} | null;
			} | null;
			/** Specialties associated with the company */
			specialties?: Array<FullEnrichJsonValue> | null;
			/** Technologies used by the company */
			technologies?: Array<{
				/** Technology name */
				name?: FullEnrichJsonValue | null;
				/** URL of the technology logo */
				logo_url?: FullEnrichJsonValue | null;
			}> | null;
			/** Company industry information */
			industry?: {
				/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare', 'Retail') */
				main_industry?: FullEnrichJsonValue | null;
			} | null;
			/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
			logo_url?: FullEnrichJsonValue | null;
			/** Estimated annual revenue of the company. Omitted when unknown. */
			revenue?: {
				/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
				range?: FullEnrichJsonValue | null;
				/** Confidence level of the revenue estimate. Omitted when unknown. */
				confidence?: FullEnrichJsonValue | null;
			} | null;
		}> | null;
		metadata?: {
			/** Total number of credits consumed */
			credits?: FullEnrichJsonValue | null;
		} | null;
	};
	'companies.search': {
		/** Array of companies matching the search criteria. Returns empty array if no results found. */
		companies?: Array<{
			/** Unique company identifier */
			id?: FullEnrichJsonValue | null;
			/** Company name */
			name?: FullEnrichJsonValue | null;
			/** Company domain */
			domain?: FullEnrichJsonValue | null;
			/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
			website?: FullEnrichJsonValue | null;
			/** Company description */
			description?: FullEnrichJsonValue | null;
			/** Year the company was founded. Returns 0 when unknown. */
			year_founded?: FullEnrichJsonValue | null;
			/** Exact number of employees. May return 0 even when headcount_range is available. */
			headcount?: FullEnrichJsonValue | null;
			/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
			headcount_range?: FullEnrichJsonValue | null;
			/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
			company_type?: FullEnrichJsonValue | null;
			/** Company location information */
			locations?: {
				headquarters?: {
					/** Address line 1 (street address) */
					line1?: FullEnrichJsonValue | null;
					/** Address line 2 (full location string including city, region, postal code, and country code) */
					line2?: FullEnrichJsonValue | null;
					/** City name */
					city?: FullEnrichJsonValue | null;
					/** State or region */
					region?: FullEnrichJsonValue | null;
					/** Country name */
					country?: FullEnrichJsonValue | null;
					/** ISO country code */
					country_code?: FullEnrichJsonValue | null;
				} | null;
				/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
				offices?: Array<{
					/** Street address */
					line1?: FullEnrichJsonValue | null;
					/** Full location string (city, region, postal code, country code) */
					line2?: FullEnrichJsonValue | null;
				}> | null;
			} | null;
			social_profiles?: {
				/** Professional network profile information */
				professional_network?: {
					/** Professional network profile ID */
					id?: FullEnrichJsonValue | null;
					/** Full professional network profile URL */
					url?: FullEnrichJsonValue | null;
					/** Professional network profile handle/username */
					handle?: FullEnrichJsonValue | null;
					/** Number of professional network followers */
					connection_count?: FullEnrichJsonValue | null;
				} | null;
			} | null;
			/** Specialties associated with the company */
			specialties?: Array<FullEnrichJsonValue> | null;
			/** Technologies used by the company */
			technologies?: Array<{
				/** Technology name */
				name?: FullEnrichJsonValue | null;
				/** URL of the technology logo */
				logo_url?: FullEnrichJsonValue | null;
			}> | null;
			/** Company industry information */
			industry?: {
				/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare', 'Retail') */
				main_industry?: FullEnrichJsonValue | null;
			} | null;
			/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
			logo_url?: FullEnrichJsonValue | null;
			/** Estimated annual revenue of the company. Omitted when unknown. */
			revenue?: {
				/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
				range?: FullEnrichJsonValue | null;
				/** Confidence level of the revenue estimate. Omitted when unknown. */
				confidence?: FullEnrichJsonValue | null;
			} | null;
		}> | null;
		metadata?: {
			/** Total number of results matching the search criteria */
			total?: FullEnrichJsonValue | null;
			/** Total number of credits consumed */
			credits?: FullEnrichJsonValue | null;
			/** Number of results skipped (for pagination) */
			offset?: FullEnrichJsonValue | null;
			/** The cursor value returned by the previous page. Use this to paginate through the results. */
			search_after?: FullEnrichJsonValue | null;
		} | null;
	};
	'contacts.cancelEnrichment': {
		id?: FullEnrichJsonValue | null;
		name?: FullEnrichJsonValue | null;
		/** Always CANCELED on success. */
		status?: FullEnrichJsonValue | null;
		cost?: {
			/** Number of credits consumed for this enrichment */
			credits?: FullEnrichJsonValue | null;
		} | null;
	};
	'contacts.enrich': {
		/** The job id, read with the matching get operation. */
		enrichment_id?: string | null;
	};
	'contacts.getEnrichment': {
		id?: FullEnrichJsonValue | null;
		name?: FullEnrichJsonValue | null;
		status?: FullEnrichJsonValue | null;
		data?: Array<{
			/** The input data originally provided for this contact enrichment */
			input?: {
				/** First name of the contact */
				first_name?: FullEnrichJsonValue | null;
				/** Last name of the contact */
				last_name?: FullEnrichJsonValue | null;
				/** Full name of the contact */
				full_name?: FullEnrichJsonValue | null;
				/** Domain of the contact's company */
				company_domain?: FullEnrichJsonValue | null;
				/** Name of the contact's company */
				company_name?: FullEnrichJsonValue | null;
				/** Professional network profile URL of the contact */
				professional_network_url?: FullEnrichJsonValue | null;
			} | null;
			/** Custom fields passed during enrichment request, returned unchanged */
			custom?: Record<string, FullEnrichJsonValue> | null;
			/** Contact information found during enrichment */
			contact_info?: {
				most_probable_work_email?: {
					email?: FullEnrichJsonValue | null;
					/** UNVERIFIED applies only to an email found with a BYOK key that has verify set to false. */
					status?: FullEnrichJsonValue | null;
					/** Provider identifier. Case-insensitive in requests; responses use lowercase. */
					byok_provider?: FullEnrichJsonValue | null;
					/** true when the email comes from the FullEnrich cache. Omitted otherwise. */
					from_cache?: FullEnrichJsonValue | null;
				} | null;
				most_probable_personal_email?: {
					email?: FullEnrichJsonValue | null;
					/** UNVERIFIED applies only to an email found with a BYOK key that has verify set to false. */
					status?: FullEnrichJsonValue | null;
					/** Provider identifier. Case-insensitive in requests; responses use lowercase. */
					byok_provider?: FullEnrichJsonValue | null;
					/** true when the email comes from the FullEnrich cache. Omitted otherwise. */
					from_cache?: FullEnrichJsonValue | null;
				} | null;
				most_probable_phone?: FullEnrichJsonValue | null;
				/** All work emails found */
				work_emails?: Array<{
					email?: FullEnrichJsonValue | null;
					/** UNVERIFIED applies only to an email found with a BYOK key that has verify set to false. */
					status?: FullEnrichJsonValue | null;
					/** Provider identifier. Case-insensitive in requests; responses use lowercase. */
					byok_provider?: FullEnrichJsonValue | null;
					/** true when the email comes from the FullEnrich cache. Omitted otherwise. */
					from_cache?: FullEnrichJsonValue | null;
				}> | null;
				/** All personal emails found */
				personal_emails?: Array<{
					email?: FullEnrichJsonValue | null;
					/** UNVERIFIED applies only to an email found with a BYOK key that has verify set to false. */
					status?: FullEnrichJsonValue | null;
					/** Provider identifier. Case-insensitive in requests; responses use lowercase. */
					byok_provider?: FullEnrichJsonValue | null;
					/** true when the email comes from the FullEnrich cache. Omitted otherwise. */
					from_cache?: FullEnrichJsonValue | null;
				}> | null;
				/** All phone candidates found. May include landline, VoIP, inactive, and ownership-mismatch numbers that are not eligible for most_probable_phone. */
				phones?: Array<{
					/** Phone number formatted for international display */
					number?: FullEnrichJsonValue | null;
					/** ISO 3166-1 alpha-2 country code where the phone number is registered (e.g., FR for France, US for United States) */
					region?: FullEnrichJsonValue | null;
					/** Detected line type. Always present; UNKNOWN means no reliable type was available. */
					line_type?: FullEnrichJsonValue | null;
					/** Detected service status. Always present; UNKNOWN means no provider returned a reliable status. UNVERIFIED applies only to a phone found with a BYOK key that has verify set to false. */
					line_status?: FullEnrichJsonValue | null;
					/** Ownership verdict for US and Canadian numbers. Omitted outside US/Canada or when no verdict is available. */
					ownership_match?: FullEnrichJsonValue | null;
					/** Confidence for a confirmed US or Canadian mobile number. Omitted unless ownership_match is CONFIRMED and the line is not inactive. */
					ownership_match_confidence?: FullEnrichJsonValue | null;
					/** Pickup-probability bucket for an active US or Canadian mobile number without an ownership mismatch. Omitted when unavailable or inapplicable. */
					connect_rate?: FullEnrichJsonValue | null;
					/** Provider identifier. Case-insensitive in requests; responses use lowercase. */
					byok_provider?: FullEnrichJsonValue | null;
					/** true when the phone comes from the FullEnrich cache. Omitted otherwise. */
					from_cache?: FullEnrichJsonValue | null;
				}> | null;
			} | null;
			profile?: {
				/** Unique person identifier */
				id?: FullEnrichJsonValue | null;
				/** Person's full name */
				full_name?: FullEnrichJsonValue | null;
				/** Person's first name */
				first_name?: FullEnrichJsonValue | null;
				/** Person's last name */
				last_name?: FullEnrichJsonValue | null;
				/** Short professional tagline written by the person on their professional network profile */
				headline?: FullEnrichJsonValue | null;
				/** Free-text summary written by the person in the about section of their professional network profile. Omitted when not available. */
				description?: FullEnrichJsonValue | null;
				/** Person's location information */
				location?: {
					/** Country name */
					country?: FullEnrichJsonValue | null;
					/** ISO country code */
					country_code?: FullEnrichJsonValue | null;
					/** City name */
					city?: FullEnrichJsonValue | null;
					/** Region or state */
					region?: FullEnrichJsonValue | null;
				} | null;
				social_profiles?: {
					/** Professional network profile information */
					professional_network?: {
						/** Professional network profile ID */
						id?: FullEnrichJsonValue | null;
						/** Full professional network profile URL */
						url?: FullEnrichJsonValue | null;
						/** Professional network profile handle/username */
						handle?: FullEnrichJsonValue | null;
						/** Number of professional network connections */
						connection_count?: FullEnrichJsonValue | null;
					} | null;
				} | null;
				/** Person's education history */
				educations?: Array<{
					/** Name of the educational institution */
					school_name?: FullEnrichJsonValue | null;
					/** Degree or qualification obtained */
					degree?: FullEnrichJsonValue | null;
					/** Start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** End date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					end_at?: FullEnrichJsonValue | null;
				}> | null;
				/** Languages spoken by the person */
				languages?: Array<{
					/** Language name */
					language?: FullEnrichJsonValue | null;
					/** Proficiency level in the language (e.g., 'NATIVE_OR_BILINGUAL', 'FULL_PROFESSIONAL', 'PROFESSIONAL_WORKING', 'LIMITED_WORKING', 'ELEMENTARY') */
					proficiency?: FullEnrichJsonValue | null;
				}> | null;
				/** Person's professional skills */
				skills?: Array<FullEnrichJsonValue> | null;
				/** Person's employment history */
				employment?: {
					current?: {
						/** Job title or position */
						title?: FullEnrichJsonValue | null;
						/** Seniority level of the person in the company */
						seniority?: FullEnrichJsonValue | null;
						/** Job functions of the person in the company */
						job_functions?: Array<{
							/** Job function */
							function?: FullEnrichJsonValue | null;
							/** Sub function of the job function */
							sub_function?: FullEnrichJsonValue | null;
						}> | null;
						/** Description of the role and responsibilities. Not always present. */
						description?: FullEnrichJsonValue | null;
						company?: {
							/** Unique company identifier */
							id?: FullEnrichJsonValue | null;
							/** Company name */
							name?: FullEnrichJsonValue | null;
							/** Company domain */
							domain?: FullEnrichJsonValue | null;
							/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
							website?: FullEnrichJsonValue | null;
							/** Company description */
							description?: FullEnrichJsonValue | null;
							/** Year the company was founded. Returns 0 when unknown. */
							year_founded?: FullEnrichJsonValue | null;
							/** Exact number of employees. May return 0 even when headcount_range is available. */
							headcount?: FullEnrichJsonValue | null;
							/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
							headcount_range?: FullEnrichJsonValue | null;
							/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
							company_type?: FullEnrichJsonValue | null;
							/** Specialties associated with the company */
							specialties?: Array<FullEnrichJsonValue> | null;
							/** Technologies used by the company */
							technologies?: Array<{
								/** Technology name */
								name?: FullEnrichJsonValue | null;
								/** URL of the technology logo */
								logo_url?: FullEnrichJsonValue | null;
							}> | null;
							/** Company location information */
							locations?: {
								headquarters?: {
									/** Address line 1 (street address) */
									line1?: FullEnrichJsonValue | null;
									/** Address line 2 (full location string including city, region, postal code, and country code) */
									line2?: FullEnrichJsonValue | null;
									/** City name */
									city?: FullEnrichJsonValue | null;
									/** State or region */
									region?: FullEnrichJsonValue | null;
									/** Country name */
									country?: FullEnrichJsonValue | null;
									/** ISO country code */
									country_code?: FullEnrichJsonValue | null;
								} | null;
								/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
								offices?: Array<{
									/** Street address */
									line1?: FullEnrichJsonValue | null;
									/** Full location string (city, region, postal code, country code) */
									line2?: FullEnrichJsonValue | null;
								}> | null;
							} | null;
							/** Company industry information */
							industry?: {
								/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
								main_industry?: FullEnrichJsonValue | null;
							} | null;
							social_profiles?: {
								/** Professional network profile information */
								professional_network?: {
									/** Professional network profile ID */
									id?: FullEnrichJsonValue | null;
									/** Full professional network profile URL */
									url?: FullEnrichJsonValue | null;
									/** Professional network profile handle/username */
									handle?: FullEnrichJsonValue | null;
									/** Number of professional network followers */
									connection_count?: FullEnrichJsonValue | null;
								} | null;
							} | null;
							/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
							logo_url?: FullEnrichJsonValue | null;
							/** Estimated annual revenue of the company. Omitted when unknown. */
							revenue?: {
								/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
								range?: FullEnrichJsonValue | null;
								/** Confidence level of the revenue estimate. Omitted when unknown. */
								confidence?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** Whether this is the current employment */
						is_current?: FullEnrichJsonValue | null;
						/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
						start_at?: FullEnrichJsonValue | null;
						/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
						end_at?: FullEnrichJsonValue | null;
					} | null;
					/** All employment history (current and past) */
					all?: Array<{
						/** Job title or position */
						title?: FullEnrichJsonValue | null;
						/** Seniority level of the person in the company */
						seniority?: FullEnrichJsonValue | null;
						/** Job functions of the person in the company */
						job_functions?: Array<{
							/** Job function */
							function?: FullEnrichJsonValue | null;
							/** Sub function of the job function */
							sub_function?: FullEnrichJsonValue | null;
						}> | null;
						/** Description of the role and responsibilities. Not always present. */
						description?: FullEnrichJsonValue | null;
						company?: {
							/** Unique company identifier */
							id?: FullEnrichJsonValue | null;
							/** Company name */
							name?: FullEnrichJsonValue | null;
							/** Company domain */
							domain?: FullEnrichJsonValue | null;
							/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
							website?: FullEnrichJsonValue | null;
							/** Company description */
							description?: FullEnrichJsonValue | null;
							/** Year the company was founded. Returns 0 when unknown. */
							year_founded?: FullEnrichJsonValue | null;
							/** Exact number of employees. May return 0 even when headcount_range is available. */
							headcount?: FullEnrichJsonValue | null;
							/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
							headcount_range?: FullEnrichJsonValue | null;
							/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
							company_type?: FullEnrichJsonValue | null;
							/** Specialties associated with the company */
							specialties?: Array<FullEnrichJsonValue> | null;
							/** Technologies used by the company */
							technologies?: Array<{
								/** Technology name */
								name?: FullEnrichJsonValue | null;
								/** URL of the technology logo */
								logo_url?: FullEnrichJsonValue | null;
							}> | null;
							/** Company location information */
							locations?: {
								headquarters?: {
									/** Address line 1 (street address) */
									line1?: FullEnrichJsonValue | null;
									/** Address line 2 (full location string including city, region, postal code, and country code) */
									line2?: FullEnrichJsonValue | null;
									/** City name */
									city?: FullEnrichJsonValue | null;
									/** State or region */
									region?: FullEnrichJsonValue | null;
									/** Country name */
									country?: FullEnrichJsonValue | null;
									/** ISO country code */
									country_code?: FullEnrichJsonValue | null;
								} | null;
								/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
								offices?: Array<{
									/** Street address */
									line1?: FullEnrichJsonValue | null;
									/** Full location string (city, region, postal code, country code) */
									line2?: FullEnrichJsonValue | null;
								}> | null;
							} | null;
							/** Company industry information */
							industry?: {
								/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
								main_industry?: FullEnrichJsonValue | null;
							} | null;
							social_profiles?: {
								/** Professional network profile information */
								professional_network?: {
									/** Professional network profile ID */
									id?: FullEnrichJsonValue | null;
									/** Full professional network profile URL */
									url?: FullEnrichJsonValue | null;
									/** Professional network profile handle/username */
									handle?: FullEnrichJsonValue | null;
									/** Number of professional network followers */
									connection_count?: FullEnrichJsonValue | null;
								} | null;
							} | null;
							/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
							logo_url?: FullEnrichJsonValue | null;
							/** Estimated annual revenue of the company. Omitted when unknown. */
							revenue?: {
								/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
								range?: FullEnrichJsonValue | null;
								/** Confidence level of the revenue estimate. Omitted when unknown. */
								confidence?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** Whether this is the current employment */
						is_current?: FullEnrichJsonValue | null;
						/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
						start_at?: FullEnrichJsonValue | null;
						/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
						end_at?: FullEnrichJsonValue | null;
					}> | null;
				} | null;
			} | null;
		}> | null;
		cost?: {
			/** Number of credits consumed for this enrichment */
			credits?: FullEnrichJsonValue | null;
		} | null;
	};
	'contacts.getReverseLookup': {
		id?: FullEnrichJsonValue | null;
		name?: FullEnrichJsonValue | null;
		status?: FullEnrichJsonValue | null;
		data?: Array<{
			input?: {
				email?: FullEnrichJsonValue | null;
			} | null;
			custom?: Record<string, FullEnrichJsonValue> | null;
			profile?: {
				/** Unique person identifier */
				id?: FullEnrichJsonValue | null;
				/** Person's full name */
				full_name?: FullEnrichJsonValue | null;
				/** Person's first name */
				first_name?: FullEnrichJsonValue | null;
				/** Person's last name */
				last_name?: FullEnrichJsonValue | null;
				/** Short professional tagline written by the person on their professional network profile */
				headline?: FullEnrichJsonValue | null;
				/** Free-text summary written by the person in the about section of their professional network profile. Omitted when not available. */
				description?: FullEnrichJsonValue | null;
				/** Person's location information */
				location?: {
					/** Country name */
					country?: FullEnrichJsonValue | null;
					/** ISO country code */
					country_code?: FullEnrichJsonValue | null;
					/** City name */
					city?: FullEnrichJsonValue | null;
					/** Region or state */
					region?: FullEnrichJsonValue | null;
				} | null;
				social_profiles?: {
					/** Professional network profile information */
					professional_network?: {
						/** Professional network profile ID */
						id?: FullEnrichJsonValue | null;
						/** Full professional network profile URL */
						url?: FullEnrichJsonValue | null;
						/** Professional network profile handle/username */
						handle?: FullEnrichJsonValue | null;
						/** Number of professional network connections */
						connection_count?: FullEnrichJsonValue | null;
					} | null;
				} | null;
				/** Person's education history */
				educations?: Array<{
					/** Name of the educational institution */
					school_name?: FullEnrichJsonValue | null;
					/** Degree or qualification obtained */
					degree?: FullEnrichJsonValue | null;
					/** Start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** End date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					end_at?: FullEnrichJsonValue | null;
				}> | null;
				/** Languages spoken by the person */
				languages?: Array<{
					/** Language name */
					language?: FullEnrichJsonValue | null;
					/** Proficiency level in the language (e.g., 'NATIVE_OR_BILINGUAL', 'FULL_PROFESSIONAL', 'PROFESSIONAL_WORKING', 'LIMITED_WORKING', 'ELEMENTARY') */
					proficiency?: FullEnrichJsonValue | null;
				}> | null;
				/** Person's professional skills */
				skills?: Array<FullEnrichJsonValue> | null;
				/** Person's employment history */
				employment?: {
					current?: {
						/** Job title or position */
						title?: FullEnrichJsonValue | null;
						/** Seniority level of the person in the company */
						seniority?: FullEnrichJsonValue | null;
						/** Job functions of the person in the company */
						job_functions?: Array<{
							/** Job function */
							function?: FullEnrichJsonValue | null;
							/** Sub function of the job function */
							sub_function?: FullEnrichJsonValue | null;
						}> | null;
						/** Description of the role and responsibilities. Not always present. */
						description?: FullEnrichJsonValue | null;
						company?: {
							/** Unique company identifier */
							id?: FullEnrichJsonValue | null;
							/** Company name */
							name?: FullEnrichJsonValue | null;
							/** Company domain */
							domain?: FullEnrichJsonValue | null;
							/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
							website?: FullEnrichJsonValue | null;
							/** Company description */
							description?: FullEnrichJsonValue | null;
							/** Year the company was founded. Returns 0 when unknown. */
							year_founded?: FullEnrichJsonValue | null;
							/** Exact number of employees. May return 0 even when headcount_range is available. */
							headcount?: FullEnrichJsonValue | null;
							/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
							headcount_range?: FullEnrichJsonValue | null;
							/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
							company_type?: FullEnrichJsonValue | null;
							/** Specialties associated with the company */
							specialties?: Array<FullEnrichJsonValue> | null;
							/** Technologies used by the company */
							technologies?: Array<{
								/** Technology name */
								name?: FullEnrichJsonValue | null;
								/** URL of the technology logo */
								logo_url?: FullEnrichJsonValue | null;
							}> | null;
							/** Company location information */
							locations?: {
								headquarters?: {
									/** Address line 1 (street address) */
									line1?: FullEnrichJsonValue | null;
									/** Address line 2 (full location string including city, region, postal code, and country code) */
									line2?: FullEnrichJsonValue | null;
									/** City name */
									city?: FullEnrichJsonValue | null;
									/** State or region */
									region?: FullEnrichJsonValue | null;
									/** Country name */
									country?: FullEnrichJsonValue | null;
									/** ISO country code */
									country_code?: FullEnrichJsonValue | null;
								} | null;
								/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
								offices?: Array<{
									/** Street address */
									line1?: FullEnrichJsonValue | null;
									/** Full location string (city, region, postal code, country code) */
									line2?: FullEnrichJsonValue | null;
								}> | null;
							} | null;
							/** Company industry information */
							industry?: {
								/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
								main_industry?: FullEnrichJsonValue | null;
							} | null;
							social_profiles?: {
								/** Professional network profile information */
								professional_network?: {
									/** Professional network profile ID */
									id?: FullEnrichJsonValue | null;
									/** Full professional network profile URL */
									url?: FullEnrichJsonValue | null;
									/** Professional network profile handle/username */
									handle?: FullEnrichJsonValue | null;
									/** Number of professional network followers */
									connection_count?: FullEnrichJsonValue | null;
								} | null;
							} | null;
							/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
							logo_url?: FullEnrichJsonValue | null;
							/** Estimated annual revenue of the company. Omitted when unknown. */
							revenue?: {
								/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
								range?: FullEnrichJsonValue | null;
								/** Confidence level of the revenue estimate. Omitted when unknown. */
								confidence?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** Whether this is the current employment */
						is_current?: FullEnrichJsonValue | null;
						/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
						start_at?: FullEnrichJsonValue | null;
						/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
						end_at?: FullEnrichJsonValue | null;
					} | null;
					/** All employment history (current and past) */
					all?: Array<{
						/** Job title or position */
						title?: FullEnrichJsonValue | null;
						/** Seniority level of the person in the company */
						seniority?: FullEnrichJsonValue | null;
						/** Job functions of the person in the company */
						job_functions?: Array<{
							/** Job function */
							function?: FullEnrichJsonValue | null;
							/** Sub function of the job function */
							sub_function?: FullEnrichJsonValue | null;
						}> | null;
						/** Description of the role and responsibilities. Not always present. */
						description?: FullEnrichJsonValue | null;
						company?: {
							/** Unique company identifier */
							id?: FullEnrichJsonValue | null;
							/** Company name */
							name?: FullEnrichJsonValue | null;
							/** Company domain */
							domain?: FullEnrichJsonValue | null;
							/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
							website?: FullEnrichJsonValue | null;
							/** Company description */
							description?: FullEnrichJsonValue | null;
							/** Year the company was founded. Returns 0 when unknown. */
							year_founded?: FullEnrichJsonValue | null;
							/** Exact number of employees. May return 0 even when headcount_range is available. */
							headcount?: FullEnrichJsonValue | null;
							/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
							headcount_range?: FullEnrichJsonValue | null;
							/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
							company_type?: FullEnrichJsonValue | null;
							/** Specialties associated with the company */
							specialties?: Array<FullEnrichJsonValue> | null;
							/** Technologies used by the company */
							technologies?: Array<{
								/** Technology name */
								name?: FullEnrichJsonValue | null;
								/** URL of the technology logo */
								logo_url?: FullEnrichJsonValue | null;
							}> | null;
							/** Company location information */
							locations?: {
								headquarters?: {
									/** Address line 1 (street address) */
									line1?: FullEnrichJsonValue | null;
									/** Address line 2 (full location string including city, region, postal code, and country code) */
									line2?: FullEnrichJsonValue | null;
									/** City name */
									city?: FullEnrichJsonValue | null;
									/** State or region */
									region?: FullEnrichJsonValue | null;
									/** Country name */
									country?: FullEnrichJsonValue | null;
									/** ISO country code */
									country_code?: FullEnrichJsonValue | null;
								} | null;
								/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
								offices?: Array<{
									/** Street address */
									line1?: FullEnrichJsonValue | null;
									/** Full location string (city, region, postal code, country code) */
									line2?: FullEnrichJsonValue | null;
								}> | null;
							} | null;
							/** Company industry information */
							industry?: {
								/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
								main_industry?: FullEnrichJsonValue | null;
							} | null;
							social_profiles?: {
								/** Professional network profile information */
								professional_network?: {
									/** Professional network profile ID */
									id?: FullEnrichJsonValue | null;
									/** Full professional network profile URL */
									url?: FullEnrichJsonValue | null;
									/** Professional network profile handle/username */
									handle?: FullEnrichJsonValue | null;
									/** Number of professional network followers */
									connection_count?: FullEnrichJsonValue | null;
								} | null;
							} | null;
							/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
							logo_url?: FullEnrichJsonValue | null;
							/** Estimated annual revenue of the company. Omitted when unknown. */
							revenue?: {
								/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
								range?: FullEnrichJsonValue | null;
								/** Confidence level of the revenue estimate. Omitted when unknown. */
								confidence?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** Whether this is the current employment */
						is_current?: FullEnrichJsonValue | null;
						/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
						start_at?: FullEnrichJsonValue | null;
						/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
						end_at?: FullEnrichJsonValue | null;
					}> | null;
				} | null;
			} | null;
		}> | null;
		cost?: {
			/** Number of credits consumed for this enrichment */
			credits?: FullEnrichJsonValue | null;
		} | null;
	};
	'contacts.reverseLookup': {
		/** The job id, read with the matching get operation. */
		enrichment_id?: string | null;
	};
	'people.lookup': {
		/** Array containing the matching person. Returns an empty array if no match is found. */
		people?: Array<{
			/** Unique person identifier */
			id?: FullEnrichJsonValue | null;
			/** Person's full name */
			full_name?: FullEnrichJsonValue | null;
			/** Person's first name */
			first_name?: FullEnrichJsonValue | null;
			/** Person's last name */
			last_name?: FullEnrichJsonValue | null;
			/** Short professional tagline written by the person on their professional network profile */
			headline?: FullEnrichJsonValue | null;
			/** Free-text summary written by the person in the about section of their professional network profile. Omitted when not available. */
			description?: FullEnrichJsonValue | null;
			/** Person's location information */
			location?: {
				/** Country name */
				country?: FullEnrichJsonValue | null;
				/** ISO country code */
				country_code?: FullEnrichJsonValue | null;
				/** City name */
				city?: FullEnrichJsonValue | null;
				/** Region or state */
				region?: FullEnrichJsonValue | null;
			} | null;
			social_profiles?: {
				/** Professional network profile information */
				professional_network?: {
					/** Professional network profile ID */
					id?: FullEnrichJsonValue | null;
					/** Full professional network profile URL */
					url?: FullEnrichJsonValue | null;
					/** Professional network profile handle/username */
					handle?: FullEnrichJsonValue | null;
					/** Number of professional network connections */
					connection_count?: FullEnrichJsonValue | null;
				} | null;
			} | null;
			/** Person's education history */
			educations?: Array<{
				/** Name of the educational institution */
				school_name?: FullEnrichJsonValue | null;
				/** Degree or qualification obtained */
				degree?: FullEnrichJsonValue | null;
				/** Start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
				start_at?: FullEnrichJsonValue | null;
				/** End date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
				end_at?: FullEnrichJsonValue | null;
			}> | null;
			/** Languages spoken by the person */
			languages?: Array<{
				/** Language name */
				language?: FullEnrichJsonValue | null;
				/** Proficiency level in the language (e.g., 'NATIVE_OR_BILINGUAL', 'FULL_PROFESSIONAL', 'PROFESSIONAL_WORKING', 'LIMITED_WORKING', 'ELEMENTARY') */
				proficiency?: FullEnrichJsonValue | null;
			}> | null;
			/** Person's professional skills */
			skills?: Array<FullEnrichJsonValue> | null;
			/** Person's employment history */
			employment?: {
				current?: {
					/** Job title or position */
					title?: FullEnrichJsonValue | null;
					/** Seniority level of the person in the company */
					seniority?: FullEnrichJsonValue | null;
					/** Job functions of the person in the company */
					job_functions?: Array<{
						/** Job function */
						function?: FullEnrichJsonValue | null;
						/** Sub function of the job function */
						sub_function?: FullEnrichJsonValue | null;
					}> | null;
					/** Description of the role and responsibilities. Not always present. */
					description?: FullEnrichJsonValue | null;
					company?: {
						/** Unique company identifier */
						id?: FullEnrichJsonValue | null;
						/** Company name */
						name?: FullEnrichJsonValue | null;
						/** Company domain */
						domain?: FullEnrichJsonValue | null;
						/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
						website?: FullEnrichJsonValue | null;
						/** Company description */
						description?: FullEnrichJsonValue | null;
						/** Year the company was founded. Returns 0 when unknown. */
						year_founded?: FullEnrichJsonValue | null;
						/** Exact number of employees. May return 0 even when headcount_range is available. */
						headcount?: FullEnrichJsonValue | null;
						/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
						headcount_range?: FullEnrichJsonValue | null;
						/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
						company_type?: FullEnrichJsonValue | null;
						/** Specialties associated with the company */
						specialties?: Array<FullEnrichJsonValue> | null;
						/** Technologies used by the company */
						technologies?: Array<{
							/** Technology name */
							name?: FullEnrichJsonValue | null;
							/** URL of the technology logo */
							logo_url?: FullEnrichJsonValue | null;
						}> | null;
						/** Company location information */
						locations?: {
							headquarters?: {
								/** Address line 1 (street address) */
								line1?: FullEnrichJsonValue | null;
								/** Address line 2 (full location string including city, region, postal code, and country code) */
								line2?: FullEnrichJsonValue | null;
								/** City name */
								city?: FullEnrichJsonValue | null;
								/** State or region */
								region?: FullEnrichJsonValue | null;
								/** Country name */
								country?: FullEnrichJsonValue | null;
								/** ISO country code */
								country_code?: FullEnrichJsonValue | null;
							} | null;
							/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
							offices?: Array<{
								/** Street address */
								line1?: FullEnrichJsonValue | null;
								/** Full location string (city, region, postal code, country code) */
								line2?: FullEnrichJsonValue | null;
							}> | null;
						} | null;
						/** Company industry information */
						industry?: {
							/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
							main_industry?: FullEnrichJsonValue | null;
						} | null;
						social_profiles?: {
							/** Professional network profile information */
							professional_network?: {
								/** Professional network profile ID */
								id?: FullEnrichJsonValue | null;
								/** Full professional network profile URL */
								url?: FullEnrichJsonValue | null;
								/** Professional network profile handle/username */
								handle?: FullEnrichJsonValue | null;
								/** Number of professional network followers */
								connection_count?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
						logo_url?: FullEnrichJsonValue | null;
						/** Estimated annual revenue of the company. Omitted when unknown. */
						revenue?: {
							/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
							range?: FullEnrichJsonValue | null;
							/** Confidence level of the revenue estimate. Omitted when unknown. */
							confidence?: FullEnrichJsonValue | null;
						} | null;
					} | null;
					/** Whether this is the current employment */
					is_current?: FullEnrichJsonValue | null;
					/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
					end_at?: FullEnrichJsonValue | null;
				} | null;
				/** All employment history (current and past) */
				all?: Array<{
					/** Job title or position */
					title?: FullEnrichJsonValue | null;
					/** Seniority level of the person in the company */
					seniority?: FullEnrichJsonValue | null;
					/** Job functions of the person in the company */
					job_functions?: Array<{
						/** Job function */
						function?: FullEnrichJsonValue | null;
						/** Sub function of the job function */
						sub_function?: FullEnrichJsonValue | null;
					}> | null;
					/** Description of the role and responsibilities. Not always present. */
					description?: FullEnrichJsonValue | null;
					company?: {
						/** Unique company identifier */
						id?: FullEnrichJsonValue | null;
						/** Company name */
						name?: FullEnrichJsonValue | null;
						/** Company domain */
						domain?: FullEnrichJsonValue | null;
						/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
						website?: FullEnrichJsonValue | null;
						/** Company description */
						description?: FullEnrichJsonValue | null;
						/** Year the company was founded. Returns 0 when unknown. */
						year_founded?: FullEnrichJsonValue | null;
						/** Exact number of employees. May return 0 even when headcount_range is available. */
						headcount?: FullEnrichJsonValue | null;
						/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
						headcount_range?: FullEnrichJsonValue | null;
						/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
						company_type?: FullEnrichJsonValue | null;
						/** Specialties associated with the company */
						specialties?: Array<FullEnrichJsonValue> | null;
						/** Technologies used by the company */
						technologies?: Array<{
							/** Technology name */
							name?: FullEnrichJsonValue | null;
							/** URL of the technology logo */
							logo_url?: FullEnrichJsonValue | null;
						}> | null;
						/** Company location information */
						locations?: {
							headquarters?: {
								/** Address line 1 (street address) */
								line1?: FullEnrichJsonValue | null;
								/** Address line 2 (full location string including city, region, postal code, and country code) */
								line2?: FullEnrichJsonValue | null;
								/** City name */
								city?: FullEnrichJsonValue | null;
								/** State or region */
								region?: FullEnrichJsonValue | null;
								/** Country name */
								country?: FullEnrichJsonValue | null;
								/** ISO country code */
								country_code?: FullEnrichJsonValue | null;
							} | null;
							/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
							offices?: Array<{
								/** Street address */
								line1?: FullEnrichJsonValue | null;
								/** Full location string (city, region, postal code, country code) */
								line2?: FullEnrichJsonValue | null;
							}> | null;
						} | null;
						/** Company industry information */
						industry?: {
							/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
							main_industry?: FullEnrichJsonValue | null;
						} | null;
						social_profiles?: {
							/** Professional network profile information */
							professional_network?: {
								/** Professional network profile ID */
								id?: FullEnrichJsonValue | null;
								/** Full professional network profile URL */
								url?: FullEnrichJsonValue | null;
								/** Professional network profile handle/username */
								handle?: FullEnrichJsonValue | null;
								/** Number of professional network followers */
								connection_count?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
						logo_url?: FullEnrichJsonValue | null;
						/** Estimated annual revenue of the company. Omitted when unknown. */
						revenue?: {
							/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
							range?: FullEnrichJsonValue | null;
							/** Confidence level of the revenue estimate. Omitted when unknown. */
							confidence?: FullEnrichJsonValue | null;
						} | null;
					} | null;
					/** Whether this is the current employment */
					is_current?: FullEnrichJsonValue | null;
					/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
					end_at?: FullEnrichJsonValue | null;
				}> | null;
			} | null;
		}> | null;
		metadata?: {
			/** Total number of credits consumed */
			credits?: FullEnrichJsonValue | null;
		} | null;
	};
	'people.search': {
		/** Array of people matching the search criteria. Returns empty array if no results found. */
		people?: Array<{
			/** Unique person identifier */
			id?: FullEnrichJsonValue | null;
			/** Person's full name */
			full_name?: FullEnrichJsonValue | null;
			/** Person's first name */
			first_name?: FullEnrichJsonValue | null;
			/** Person's last name */
			last_name?: FullEnrichJsonValue | null;
			/** Short professional tagline written by the person on their professional network profile */
			headline?: FullEnrichJsonValue | null;
			/** Free-text summary written by the person in the about section of their professional network profile. Omitted when not available. */
			description?: FullEnrichJsonValue | null;
			/** Person's location information */
			location?: {
				/** Country name */
				country?: FullEnrichJsonValue | null;
				/** ISO country code */
				country_code?: FullEnrichJsonValue | null;
				/** City name */
				city?: FullEnrichJsonValue | null;
				/** Region or state */
				region?: FullEnrichJsonValue | null;
			} | null;
			social_profiles?: {
				/** Professional network profile information */
				professional_network?: {
					/** Professional network profile ID */
					id?: FullEnrichJsonValue | null;
					/** Full professional network profile URL */
					url?: FullEnrichJsonValue | null;
					/** Professional network profile handle/username */
					handle?: FullEnrichJsonValue | null;
					/** Number of professional network connections */
					connection_count?: FullEnrichJsonValue | null;
				} | null;
			} | null;
			/** Person's education history */
			educations?: Array<{
				/** Name of the educational institution */
				school_name?: FullEnrichJsonValue | null;
				/** Degree or qualification obtained */
				degree?: FullEnrichJsonValue | null;
				/** Start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
				start_at?: FullEnrichJsonValue | null;
				/** End date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
				end_at?: FullEnrichJsonValue | null;
			}> | null;
			/** Languages spoken by the person */
			languages?: Array<{
				/** Language name */
				language?: FullEnrichJsonValue | null;
				/** Proficiency level in the language (e.g., 'NATIVE_OR_BILINGUAL', 'FULL_PROFESSIONAL', 'PROFESSIONAL_WORKING', 'LIMITED_WORKING', 'ELEMENTARY') */
				proficiency?: FullEnrichJsonValue | null;
			}> | null;
			/** Person's professional skills */
			skills?: Array<FullEnrichJsonValue> | null;
			/** Person's employment history */
			employment?: {
				current?: {
					/** Job title or position */
					title?: FullEnrichJsonValue | null;
					/** Seniority level of the person in the company */
					seniority?: FullEnrichJsonValue | null;
					/** Job functions of the person in the company */
					job_functions?: Array<{
						/** Job function */
						function?: FullEnrichJsonValue | null;
						/** Sub function of the job function */
						sub_function?: FullEnrichJsonValue | null;
					}> | null;
					/** Description of the role and responsibilities. Not always present. */
					description?: FullEnrichJsonValue | null;
					company?: {
						/** Unique company identifier */
						id?: FullEnrichJsonValue | null;
						/** Company name */
						name?: FullEnrichJsonValue | null;
						/** Company domain */
						domain?: FullEnrichJsonValue | null;
						/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
						website?: FullEnrichJsonValue | null;
						/** Company description */
						description?: FullEnrichJsonValue | null;
						/** Year the company was founded. Returns 0 when unknown. */
						year_founded?: FullEnrichJsonValue | null;
						/** Exact number of employees. May return 0 even when headcount_range is available. */
						headcount?: FullEnrichJsonValue | null;
						/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
						headcount_range?: FullEnrichJsonValue | null;
						/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
						company_type?: FullEnrichJsonValue | null;
						/** Specialties associated with the company */
						specialties?: Array<FullEnrichJsonValue> | null;
						/** Technologies used by the company */
						technologies?: Array<{
							/** Technology name */
							name?: FullEnrichJsonValue | null;
							/** URL of the technology logo */
							logo_url?: FullEnrichJsonValue | null;
						}> | null;
						/** Company location information */
						locations?: {
							headquarters?: {
								/** Address line 1 (street address) */
								line1?: FullEnrichJsonValue | null;
								/** Address line 2 (full location string including city, region, postal code, and country code) */
								line2?: FullEnrichJsonValue | null;
								/** City name */
								city?: FullEnrichJsonValue | null;
								/** State or region */
								region?: FullEnrichJsonValue | null;
								/** Country name */
								country?: FullEnrichJsonValue | null;
								/** ISO country code */
								country_code?: FullEnrichJsonValue | null;
							} | null;
							/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
							offices?: Array<{
								/** Street address */
								line1?: FullEnrichJsonValue | null;
								/** Full location string (city, region, postal code, country code) */
								line2?: FullEnrichJsonValue | null;
							}> | null;
						} | null;
						/** Company industry information */
						industry?: {
							/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
							main_industry?: FullEnrichJsonValue | null;
						} | null;
						social_profiles?: {
							/** Professional network profile information */
							professional_network?: {
								/** Professional network profile ID */
								id?: FullEnrichJsonValue | null;
								/** Full professional network profile URL */
								url?: FullEnrichJsonValue | null;
								/** Professional network profile handle/username */
								handle?: FullEnrichJsonValue | null;
								/** Number of professional network followers */
								connection_count?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
						logo_url?: FullEnrichJsonValue | null;
						/** Estimated annual revenue of the company. Omitted when unknown. */
						revenue?: {
							/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
							range?: FullEnrichJsonValue | null;
							/** Confidence level of the revenue estimate. Omitted when unknown. */
							confidence?: FullEnrichJsonValue | null;
						} | null;
					} | null;
					/** Whether this is the current employment */
					is_current?: FullEnrichJsonValue | null;
					/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
					end_at?: FullEnrichJsonValue | null;
				} | null;
				/** All employment history (current and past) */
				all?: Array<{
					/** Job title or position */
					title?: FullEnrichJsonValue | null;
					/** Seniority level of the person in the company */
					seniority?: FullEnrichJsonValue | null;
					/** Job functions of the person in the company */
					job_functions?: Array<{
						/** Job function */
						function?: FullEnrichJsonValue | null;
						/** Sub function of the job function */
						sub_function?: FullEnrichJsonValue | null;
					}> | null;
					/** Description of the role and responsibilities. Not always present. */
					description?: FullEnrichJsonValue | null;
					company?: {
						/** Unique company identifier */
						id?: FullEnrichJsonValue | null;
						/** Company name */
						name?: FullEnrichJsonValue | null;
						/** Company domain */
						domain?: FullEnrichJsonValue | null;
						/** Company website URL as declared by the company. May differ from `domain` (can include a subdomain, a path or tracking parameters). Omitted when not available. */
						website?: FullEnrichJsonValue | null;
						/** Company description */
						description?: FullEnrichJsonValue | null;
						/** Year the company was founded. Returns 0 when unknown. */
						year_founded?: FullEnrichJsonValue | null;
						/** Exact number of employees. May return 0 even when headcount_range is available. */
						headcount?: FullEnrichJsonValue | null;
						/** Employee count range (e.g., '1-10', '11-50', '51-200', '201-500', '501-1000', '1001-5000', '5001-10000', '10001+') */
						headcount_range?: FullEnrichJsonValue | null;
						/** Type of company (e.g., 'Public Company', 'Privately Held', 'Nonprofit', 'Self-Employed', 'Partnership', 'Educational', 'Government Agency') */
						company_type?: FullEnrichJsonValue | null;
						/** Specialties associated with the company */
						specialties?: Array<FullEnrichJsonValue> | null;
						/** Technologies used by the company */
						technologies?: Array<{
							/** Technology name */
							name?: FullEnrichJsonValue | null;
							/** URL of the technology logo */
							logo_url?: FullEnrichJsonValue | null;
						}> | null;
						/** Company location information */
						locations?: {
							headquarters?: {
								/** Address line 1 (street address) */
								line1?: FullEnrichJsonValue | null;
								/** Address line 2 (full location string including city, region, postal code, and country code) */
								line2?: FullEnrichJsonValue | null;
								/** City name */
								city?: FullEnrichJsonValue | null;
								/** State or region */
								region?: FullEnrichJsonValue | null;
								/** Country name */
								country?: FullEnrichJsonValue | null;
								/** ISO country code */
								country_code?: FullEnrichJsonValue | null;
							} | null;
							/** Additional office locations. Only contains raw address lines (line1, line2) without structured city/region/country fields. Can be null or an empty array. */
							offices?: Array<{
								/** Street address */
								line1?: FullEnrichJsonValue | null;
								/** Full location string (city, region, postal code, country code) */
								line2?: FullEnrichJsonValue | null;
							}> | null;
						} | null;
						/** Company industry information */
						industry?: {
							/** Primary industry category (e.g., 'Software Development', 'Computer Hardware Manufacturing', 'Financial Services', 'Healthcare') */
							main_industry?: FullEnrichJsonValue | null;
						} | null;
						social_profiles?: {
							/** Professional network profile information */
							professional_network?: {
								/** Professional network profile ID */
								id?: FullEnrichJsonValue | null;
								/** Full professional network profile URL */
								url?: FullEnrichJsonValue | null;
								/** Professional network profile handle/username */
								handle?: FullEnrichJsonValue | null;
								/** Number of professional network followers */
								connection_count?: FullEnrichJsonValue | null;
							} | null;
						} | null;
						/** URL of the company logo hosted by FullEnrich, built from the company's professional network handle. Empty when the handle is unknown. */
						logo_url?: FullEnrichJsonValue | null;
						/** Estimated annual revenue of the company. Omitted when unknown. */
						revenue?: {
							/** Annual revenue bracket. See [Company Revenue](https://docs.fullenrich.com/api/v2/general/enums#company-revenue) for the full list of possible values. */
							range?: FullEnrichJsonValue | null;
							/** Confidence level of the revenue estimate. Omitted when unknown. */
							confidence?: FullEnrichJsonValue | null;
						} | null;
					} | null;
					/** Whether this is the current employment */
					is_current?: FullEnrichJsonValue | null;
					/** Employment start date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ) */
					start_at?: FullEnrichJsonValue | null;
					/** Employment end date in ISO 8601 format with T separator (YYYY-MM-DDTHH:MM:SSZ). This field is not returned for current employment (when is_current is true). */
					end_at?: FullEnrichJsonValue | null;
				}> | null;
			} | null;
		}> | null;
		metadata?: {
			/** Total number of results matching the search criteria */
			total?: FullEnrichJsonValue | null;
			/** Total number of credits consumed */
			credits?: FullEnrichJsonValue | null;
			/** Number of results skipped (for pagination) */
			offset?: FullEnrichJsonValue | null;
			/** The cursor value returned by the previous page. Use this to paginate through the results. */
			search_after?: FullEnrichJsonValue | null;
		} | null;
	};
	'subAccounts.create': {
		/** The sub-account ID. Use this value in the Sub-Account-ID header for scoped API calls. */
		id?: FullEnrichJsonValue | null;
		/** The ID of the workspace that owns the sub-account. */
		workspace_id?: FullEnrichJsonValue | null;
		/** The sub-account name. */
		name?: FullEnrichJsonValue | null;
		/** Whether the sub-account is archived. */
		archived?: FullEnrichJsonValue | null;
		/** When the sub-account was created. */
		created_at?: FullEnrichJsonValue | null;
		/** When the sub-account was last updated. */
		updated_at?: FullEnrichJsonValue | null;
	};
	'subAccounts.get': {
		/** The sub-account ID. Use this value in the Sub-Account-ID header for scoped API calls. */
		id?: FullEnrichJsonValue | null;
		/** The ID of the workspace that owns the sub-account. */
		workspace_id?: FullEnrichJsonValue | null;
		/** The sub-account name. */
		name?: FullEnrichJsonValue | null;
		/** Whether the sub-account is archived. */
		archived?: FullEnrichJsonValue | null;
		/** When the sub-account was created. */
		created_at?: FullEnrichJsonValue | null;
		/** When the sub-account was last updated. */
		updated_at?: FullEnrichJsonValue | null;
	};
	'subAccounts.list': Array<{
		/** The sub-account ID. Use this value in the Sub-Account-ID header for scoped API calls. */
		id?: FullEnrichJsonValue | null;
		/** The ID of the workspace that owns the sub-account. */
		workspace_id?: FullEnrichJsonValue | null;
		/** The sub-account name. */
		name?: FullEnrichJsonValue | null;
		/** Whether the sub-account is archived. */
		archived?: FullEnrichJsonValue | null;
		/** When the sub-account was created. */
		created_at?: FullEnrichJsonValue | null;
		/** When the sub-account was last updated. */
		updated_at?: FullEnrichJsonValue | null;
	}>;
	'subAccounts.update': {
		/** The sub-account ID. Use this value in the Sub-Account-ID header for scoped API calls. */
		id?: FullEnrichJsonValue | null;
		/** The ID of the workspace that owns the sub-account. */
		workspace_id?: FullEnrichJsonValue | null;
		/** The sub-account name. */
		name?: FullEnrichJsonValue | null;
		/** Whether the sub-account is archived. */
		archived?: FullEnrichJsonValue | null;
		/** When the sub-account was created. */
		created_at?: FullEnrichJsonValue | null;
		/** When the sub-account was last updated. */
		updated_at?: FullEnrichJsonValue | null;
	};
};
