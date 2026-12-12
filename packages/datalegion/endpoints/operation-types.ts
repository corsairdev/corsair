// Generated from Datalegion's OpenAPI spec (https://github.com/datalegion-ai/datalegion-node/tree/main/src,
// fetched 2026-12-12); datalegion-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type DatalegionJsonValue =
	| null
	| boolean
	| number
	| string
	| DatalegionJsonValue[]
	| { [key: string]: DatalegionJsonValue | undefined };

export const DATALEGION_OPERATION_IDS = [
	'companies.bulkEnrich',
	'companies.count',
	'companies.discover',
	'companies.enrich',
	'companies.reportIssue',
	'companies.search',
	'credits.getBalance',
	'people.bulkEnrich',
	'people.bulkEnrichContacts',
	'people.count',
	'people.discover',
	'people.enrich',
	'people.reportIssue',
	'people.search',
	'sandbox.companies.bulkEnrich',
	'sandbox.companies.count',
	'sandbox.companies.discover',
	'sandbox.companies.enrich',
	'sandbox.companies.search',
	'sandbox.people.bulkEnrich',
	'sandbox.people.count',
	'sandbox.people.discover',
	'sandbox.people.enrich',
	'sandbox.people.search',
	'service.getHealth',
	'utility.clean',
	'utility.hashEmail',
	'utility.validate',
] as const;

export type DatalegionOperationId = (typeof DATALEGION_OPERATION_IDS)[number];

export type DatalegionDynamicBulkEnrichItemInput = {
	social_url: string;
	fields: Array<'phones' | 'emails'>;
	metadata?: Record<string, string | number | boolean>;
};

export type DatalegionReportIssueLevelInput = 'record' | 'group' | 'field';

export type DatalegionBulkCompanyEnrichResponse = {
	results?: Array<DatalegionBulkCompanyItemResult> | null;
};

export type DatalegionBulkCompanyItemResult = {
	matches?: Array<DatalegionCompanyMatch> | null;
	error?: string | null;
	metadata?: Record<string, string | number | boolean> | null;
};

export type DatalegionBulkPersonEnrichResponse = {
	results?: Array<DatalegionBulkPersonItemResult> | null;
};

export type DatalegionBulkPersonItemResult = {
	matches?: Array<DatalegionPersonMatch> | null;
	error?: string | null;
	metadata?: Record<string, string | number | boolean> | null;
};

export type DatalegionCertification = {
	name?: DatalegionCleanedRaw | null;
	institution?: DatalegionCleanedRaw | null;
	credential_id?: string | null;
	issue_date?: string | null;
	expiration_date?: string | null;
};

export type DatalegionCleanedName = {
	cleaned?: string | null;
	raw?: Array<string> | null;
	display?: string | null;
};

export type DatalegionCleanedRaw = {
	cleaned?: string | null;
	raw?: Array<string> | null;
};

export type DatalegionCompanyDomain = {
	domain?: string | null;
};

export type DatalegionCompanyLocation = {
	street_address?: string | null;
	address_line_2?: string | null;
	city?: string | null;
	state?: string | null;
	state_code?: string | null;
	country?: string | null;
	country_code?: string | null;
	continent?: string | null;
	continent_code?: string | null;
	postal_code?: string | null;
	geo?: string | null;
	raw?: Array<string> | null;
	current?: boolean | null;
	primary?: boolean | null;
	num_sources?: number | null;
	last_seen?: string | null;
};

export type DatalegionCompanyMatch = {
	company?: DatalegionCompanyResponse | null;
	match_metadata?: DatalegionMatchMetadata | null;
};

export type DatalegionCompanyMatchesResponse = {
	matches?: Array<DatalegionCompanyMatch> | null;
	total?: number | null;
	next_cursor?: string | null;
};

export type DatalegionCompanyResponse = {
	legion_id?: string | null;
	name?: DatalegionCleanedName | null;
	headline?: DatalegionCleanedRaw | null;
	description?: DatalegionCleanedRaw | null;
	domain?: string | null;
	linkedin_url?: string | null;
	linkedin_id?: string | null;
	linkedin_followers?: number | null;
	linkedin_employee_count?: number | null;
	industry?: string | null;
	type?: string | null;
	size?: string | null;
	founded?: number | null;
	legion_employee_count?: number | null;
	legion_average_tenure?: number | null;
	legion_new_hire_count?: DatalegionTimeBucketInt | null;
	legion_attrition_count?: DatalegionTimeBucketInt | null;
	legion_turnover_rate?: DatalegionTimeBucketFloat | null;
	legion_employee_growth_rate?: DatalegionTimeBucketFloat | null;
	legion_seniority_distribution?: Record<string, number> | null;
	legion_job_function_distribution?: Record<string, number> | null;
	legion_expense_category_distribution?: Record<string, number> | null;
	legion_tenure_distribution?: Record<string, number> | null;
	legion_education_distribution?: Record<string, number> | null;
	legion_seniority_growth_rate?: Record<
		string,
		DatalegionTimeBucketFloat
	> | null;
	legion_job_function_growth_rate?: Record<
		string,
		DatalegionTimeBucketFloat
	> | null;
	legion_expense_category_growth_rate?: Record<
		string,
		DatalegionTimeBucketFloat
	> | null;
	tickers?: Array<DatalegionTicker> | null;
	socials?: Array<DatalegionCompanySocial> | null;
	domains?: Array<DatalegionCompanyDomain> | null;
	locations?: Array<DatalegionCompanyLocation> | null;
	legion_employee_count_by_month?: Array<DatalegionEmployeeCountByMonth> | null;
	num_sources?: number | null;
	last_seen?: string | null;
	build_version?: string | null;
};

export type DatalegionCompanySocial = {
	network?: string | null;
	url?: string | null;
	username?: string | null;
	id?: string | null;
};

export type DatalegionCountResponse = {
	total?: number | null;
	total_status?: string | null;
};

export type DatalegionCreditContract = {
	team_contract_id?: number | null;
	endpoint?: string | null;
	credits_purchased?: number | null;
	credits_used?: number | null;
	credits_remaining?: number | null;
	is_unlimited?: boolean | null;
	expiration_date?: string | null;
};

export type DatalegionCreditsResponse = {
	team?: {
		team_id?: number | null;
		team_name?: string | null;
		customer_id?: number | null;
	} | null;
	contracts?: Array<DatalegionCreditContract> | null;
};

export type DatalegionDataIssueReportResponse = {
	report_id?: number | null;
	status?: string | null;
	subject_type?: string | null;
	legion_id?: string | null;
	issue_type?: string | null;
	issue_level?: string | null;
	field?: string | null;
	created_at?: string | null;
};

export type DatalegionDynamicBulkPersonEnrichResponse = {
	results?: Array<DatalegionDynamicBulkPersonResult> | null;
};

export type DatalegionDynamicBulkPersonResult = {
	metadata?: Record<string, string | number | boolean> | null;
	legion_id?: string | null;
	phones?: Array<DatalegionPhone> | null;
	mobile_phone?: string | null;
	emails?: Array<DatalegionEmail> | null;
	work_email?: string | null;
	error?: string | null;
};

export type DatalegionEducation = {
	organization?: DatalegionEducationOrganization | null;
	degree?: DatalegionCleanedRaw | null;
	degree_level?: string | null;
	field_of_study?: DatalegionCleanedRaw | null;
	start_date?: string | null;
	end_date?: string | null;
	current?: boolean | null;
};

export type DatalegionEducationOrganization = {
	name?: DatalegionCleanedRaw | null;
	website?: string | null;
	linkedin_url?: string | null;
};

export type DatalegionEmail = {
	address?: string | null;
	type?: string | null;
	current?: boolean | null;
	validated?: boolean | null;
	confidence?: string | null;
	last_seen?: string | null;
	num_sources?: number | null;
	validation_status?: string | null;
	hash_sha256?: string | null;
	hash_sha1?: string | null;
	hash_md5?: string | null;
};

export type DatalegionEmailDomainCheck = {
	domain?: string | null;
	mail?: string | null;
	mail_servers?: Array<string> | null;
	disposable?: boolean | null;
	free?: boolean | null;
	relay?: boolean | null;
	intended_domain?: string | null;
};

export type DatalegionEmailHashResponse = {
	email?: string | null;
	normalized_email?: string | null;
	hashes?: Record<string, string> | null;
};

export type DatalegionEmployeeCountByMonth = {
	month?: string | null;
	count?: number | null;
	net_change?: number | null;
	growth_rate?: number | null;
	hires?: number | null;
	departures?: number | null;
};

export type DatalegionExperience = {
	title?: DatalegionCleanedRaw | null;
	seniority_level?: string | null;
	job_function?: string | null;
	expense_category?: string | null;
	is_decision_maker?: boolean | null;
	is_platform_worker?: boolean | null;
	organization?: DatalegionExperienceOrganization | null;
	start_date?: string | null;
	end_date?: string | null;
	current?: boolean | null;
	tenure_months?: number | null;
	description?: DatalegionCleanedRaw | null;
};

export type DatalegionExperienceOrganization = {
	legion_id?: string | null;
	name?: DatalegionCleanedRaw | null;
	website?: string | null;
	linkedin_url?: string | null;
	linkedin_id?: string | null;
	industry?: string | null;
	size?: string | null;
};

export type DatalegionFieldCleanResponse = {
	results?: Record<string, DatalegionFieldCleanResult> | null;
};

export type DatalegionFieldCleanResult = {
	original?: string | null;
	cleaned?: (string | Record<string, string>) | null;
	normalized?: boolean | null;
};

export type DatalegionHealthResponse = {
	status?: string | null;
	database?: string | null;
};

export type DatalegionLanguage = {
	cleaned?: string | null;
	raw?: Array<string> | null;
	proficiency?: string | null;
};

export type DatalegionLocation = {
	street_address?: string | null;
	address_line_2?: string | null;
	city?: string | null;
	state?: string | null;
	state_code?: string | null;
	country?: string | null;
	country_code?: string | null;
	continent?: string | null;
	continent_code?: string | null;
	postal_code?: string | null;
	postal_code_4?: string | null;
	geo?: string | null;
	raw?: Array<string> | null;
	current?: boolean | null;
	num_sources?: number | null;
	confidence?: string | null;
	last_seen?: string | null;
};

export type DatalegionMatchMetadata = {
	matched_on?: Array<string> | null;
	match_type?: string | null;
	match_confidence?: string | null;
};

export type DatalegionNpiTaxonomy = {
	code?: string | null;
	grouping?: string | null;
	classification?: string | null;
	specialization?: string | null;
	primary?: boolean | null;
	license_state_codes?: Array<string> | null;
};

export type DatalegionPersonMatch = {
	person?: DatalegionPersonResponse | null;
	match_metadata?: DatalegionMatchMetadata | null;
};

export type DatalegionPersonMatchesResponse = {
	matches?: Array<DatalegionPersonMatch> | null;
	total?: number | null;
	next_cursor?: string | null;
};

export type DatalegionPersonResponse = {
	legion_id?: string | null;
	full_name?: string | null;
	first_name?: string | null;
	middle_name?: string | null;
	middle_initial?: string | null;
	last_name?: string | null;
	last_initial?: string | null;
	suffix?: string | null;
	prefix?: string | null;
	sex?: string | null;
	birth_date?: string | null;
	birth_year?: number | null;
	birth_month?: number | null;
	birth_day?: number | null;
	age?: number | null;
	work_email?: string | null;
	mobile_phone?: string | null;
	linkedin_url?: string | null;
	linkedin_id?: string | null;
	city?: string | null;
	state?: string | null;
	state_code?: string | null;
	country?: string | null;
	country_code?: string | null;
	job_title?: string | null;
	company_legion_id?: string | null;
	company_name?: string | null;
	company_domain?: string | null;
	company_linkedin_url?: string | null;
	company_linkedin_id?: string | null;
	company_industry?: string | null;
	company_size?: string | null;
	seniority_level?: string | null;
	job_function?: string | null;
	expense_category?: string | null;
	is_decision_maker?: boolean | null;
	is_platform_worker?: boolean | null;
	years_of_experience?: number | null;
	avg_tenure_months?: number | null;
	highest_degree_level?: string | null;
	linkedin_followers?: number | null;
	linkedin_connections?: number | null;
	npi?: string | null;
	npi_last_updated?: string | null;
	npi_primary_taxonomy_code?: string | null;
	npi_enumeration_date?: string | null;
	npi_taxonomies?: Array<DatalegionNpiTaxonomy> | null;
	npi_credentials?: Array<string> | null;
	headline?: DatalegionCleanedRaw | null;
	summary?: DatalegionCleanedRaw | null;
	num_sources?: number | null;
	current_jobs_last_updated?: string | null;
	current_jobs_last_confirmed?: string | null;
	current_location_last_updated?: string | null;
	current_location_last_confirmed?: string | null;
	last_seen?: string | null;
	build_version?: string | null;
	phones?: Array<DatalegionPhone> | null;
	emails?: Array<DatalegionEmail> | null;
	locations?: Array<DatalegionLocation> | null;
	experience?: Array<DatalegionExperience> | null;
	education?: Array<DatalegionEducation> | null;
	certifications?: Array<DatalegionCertification> | null;
	socials?: Array<DatalegionSocial> | null;
	skills?: Array<DatalegionSkill> | null;
	languages?: Array<DatalegionLanguage> | null;
};

export type DatalegionPhone = {
	type?: string | null;
	number?: string | null;
	current?: boolean | null;
	confidence?: string | null;
	last_seen?: string | null;
	num_sources?: number | null;
};

export type DatalegionSkill = {
	cleaned?: string | null;
	raw?: Array<string> | null;
};

export type DatalegionSocial = {
	network?: string | null;
	url?: string | null;
	username?: string | null;
	id?: string | null;
	current?: boolean | null;
	num_sources?: number | null;
	confidence?: string | null;
	last_seen?: string | null;
};

export type DatalegionTicker = {
	symbol?: string | null;
	exchange?: string | null;
};

export type DatalegionTimeBucketFloat = {
	"'1m'"?: number | null;
	"'3m'"?: number | null;
	"'6m'"?: number | null;
	"'12m'"?: number | null;
};

export type DatalegionTimeBucketInt = {
	"'1m'"?: number | null;
	"'3m'"?: number | null;
	"'6m'"?: number | null;
	"'12m'"?: number | null;
};

export type DatalegionValidationErrorDetail = {
	field?: string | null;
	value?: string | null;
	error?: string | null;
	suggestion?: string | null;
};

export type DatalegionValidationResponse = {
	valid?: boolean | null;
	errors?: Array<DatalegionValidationErrorDetail> | null;
	warnings?: Array<DatalegionValidationWarning> | null;
	suggestions?: Array<DatalegionValidationSuggestion> | null;
	email_check?: DatalegionEmailDomainCheck | null;
};

export type DatalegionValidationSuggestion = {
	field?: string | null;
	cleaned?: (string | Record<string, string>) | null;
};

export type DatalegionValidationWarning = {
	field?: string | null;
	value?: string | null;
	warning?: string | null;
	suggestion?: string | null;
};

export type DatalegionOperationInputs = {
	'companies.bulkEnrich': {
		min_confidence?: string;
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		items: Array<{
			legion_id?: string;
			domain?: string;
			name?: string;
			linkedin_id?: string;
			social_url?: string;
			ticker_symbol?: string;
			industry?: string;
			metadata?: Record<string, string | number | boolean>;
			min_confidence?: 'high' | 'moderate' | 'low';
			titlecase?: boolean;
			required_fields?: string;
			include_fields?: string;
			exclude_fields?: string;
			pretty_print?: boolean;
		}>;
	};
	'companies.count': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
	};
	'companies.discover': {
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		query: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'companies.enrich': {
		min_confidence?: 'high' | 'moderate' | 'low';
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		legion_id?: string;
		domain?: string;
		name?: string;
		linkedin_id?: string;
		social_url?: string;
		ticker_symbol?: string;
		industry?: string;
	};
	'companies.reportIssue': {
		legion_id: string;
		issue_type:
			| 'incorrect'
			| 'outdated'
			| 'misattributed'
			| 'frankenstein'
			| 'duplicate';
		issue_level: DatalegionReportIssueLevelInput;
		field?: string;
		observed_value?: string;
		correct_value?: string;
		comment?: string;
	};
	'companies.search': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'credits.getBalance': Record<string, never>;
	'people.bulkEnrich': {
		min_confidence?: string;
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		items: Array<{
			email?: string;
			email_hash?: string;
			phone?: string;
			linkedin_id?: string;
			social_url?: string;
			legion_id?: string;
			npi?: string;
			full_name?: string;
			first_name?: string;
			last_name?: string;
			address?: string;
			city?: string;
			state?: string;
			country?: string;
			postal_code?: string;
			job_title?: string;
			company?: string;
			school?: string;
			birth_date?: string;
			metadata?: Record<string, string | number | boolean>;
			min_confidence?: 'high' | 'moderate' | 'low';
			titlecase?: boolean;
			required_fields?: string;
			include_fields?: string;
			exclude_fields?: string;
			pretty_print?: boolean;
		}>;
	};
	'people.bulkEnrichContacts': {
		items: Array<DatalegionDynamicBulkEnrichItemInput>;
	};
	'people.count': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
	};
	'people.discover': {
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		query: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'people.enrich': {
		min_confidence?: 'high' | 'moderate' | 'low';
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		email?: string;
		email_hash?: string;
		phone?: string;
		linkedin_id?: string;
		social_url?: string;
		legion_id?: string;
		npi?: string;
		full_name?: string;
		first_name?: string;
		last_name?: string;
		address?: string;
		city?: string;
		state?: string;
		country?: string;
		postal_code?: string;
		job_title?: string;
		company?: string;
		school?: string;
		birth_date?: string;
	};
	'people.reportIssue': {
		legion_id: string;
		issue_type:
			| 'incorrect'
			| 'outdated'
			| 'misattributed'
			| 'frankenstein'
			| 'not_a_real_person'
			| 'duplicate';
		issue_level: DatalegionReportIssueLevelInput;
		field?: string;
		observed_value?: string;
		correct_value?: string;
		comment?: string;
	};
	'people.search': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'sandbox.companies.bulkEnrich': {
		min_confidence?: string;
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		items: Array<{
			legion_id?: string;
			domain?: string;
			name?: string;
			linkedin_id?: string;
			social_url?: string;
			ticker_symbol?: string;
			industry?: string;
			metadata?: Record<string, string | number | boolean>;
			min_confidence?: 'high' | 'moderate' | 'low';
			titlecase?: boolean;
			required_fields?: string;
			include_fields?: string;
			exclude_fields?: string;
			pretty_print?: boolean;
		}>;
	};
	'sandbox.companies.count': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
	};
	'sandbox.companies.discover': {
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		query: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'sandbox.companies.enrich': {
		min_confidence?: 'high' | 'moderate' | 'low';
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		legion_id?: string;
		domain?: string;
		name?: string;
		linkedin_id?: string;
		social_url?: string;
		ticker_symbol?: string;
		industry?: string;
	};
	'sandbox.companies.search': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'sandbox.people.bulkEnrich': {
		min_confidence?: string;
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		items: Array<{
			email?: string;
			email_hash?: string;
			phone?: string;
			linkedin_id?: string;
			social_url?: string;
			legion_id?: string;
			npi?: string;
			full_name?: string;
			first_name?: string;
			last_name?: string;
			address?: string;
			city?: string;
			state?: string;
			country?: string;
			postal_code?: string;
			job_title?: string;
			company?: string;
			school?: string;
			birth_date?: string;
			metadata?: Record<string, string | number | boolean>;
			min_confidence?: 'high' | 'moderate' | 'low';
			titlecase?: boolean;
			required_fields?: string;
			include_fields?: string;
			exclude_fields?: string;
			pretty_print?: boolean;
		}>;
	};
	'sandbox.people.count': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
	};
	'sandbox.people.discover': {
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		query: string;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'sandbox.people.enrich': {
		min_confidence?: 'high' | 'moderate' | 'low';
		titlecase?: boolean;
		required_fields?: string;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		email?: string;
		email_hash?: string;
		phone?: string;
		linkedin_id?: string;
		social_url?: string;
		legion_id?: string;
		npi?: string;
		full_name?: string;
		first_name?: string;
		last_name?: string;
		address?: string;
		city?: string;
		state?: string;
		country?: string;
		postal_code?: string;
		job_title?: string;
		company?: string;
		school?: string;
		birth_date?: string;
	};
	'sandbox.people.search': {
		filters?: Record<string, DatalegionJsonValue>;
		sql?: string;
		es_query?: Record<string, DatalegionJsonValue>;
		titlecase?: boolean;
		include_fields?: string;
		exclude_fields?: string;
		pretty_print?: boolean;
		limit?: number;
		offset?: number;
		cursor?: string;
	};
	'service.getHealth': Record<string, never>;
	'utility.clean': {
		fields: Record<string, string>;
		default_region?: string;
	};
	'utility.hashEmail': {
		email: string;
	};
	'utility.validate': {
		email?: string;
		phone?: string;
		first_name?: string;
		last_name?: string;
		full_name?: string;
		social_url?: string;
		address?: string;
		state?: string;
		country?: string;
		company?: string;
		school?: string;
		birth_date?: string;
		domain?: string;
		ticker_symbol?: string;
		linkedin_company_url?: string;
	};
};

export type DatalegionOperationOutputs = {
	'companies.bulkEnrich': DatalegionBulkCompanyEnrichResponse;
	'companies.count': DatalegionCountResponse;
	'companies.discover': DatalegionCompanyMatchesResponse;
	'companies.enrich': DatalegionCompanyMatchesResponse;
	'companies.reportIssue': DatalegionDataIssueReportResponse;
	'companies.search': DatalegionCompanyMatchesResponse;
	'credits.getBalance': DatalegionCreditsResponse;
	'people.bulkEnrich': DatalegionBulkPersonEnrichResponse;
	'people.bulkEnrichContacts': DatalegionDynamicBulkPersonEnrichResponse;
	'people.count': DatalegionCountResponse;
	'people.discover': DatalegionPersonMatchesResponse;
	'people.enrich': DatalegionPersonMatchesResponse;
	'people.reportIssue': DatalegionDataIssueReportResponse;
	'people.search': DatalegionPersonMatchesResponse;
	'sandbox.companies.bulkEnrich': DatalegionBulkCompanyEnrichResponse;
	'sandbox.companies.count': DatalegionCountResponse;
	'sandbox.companies.discover': DatalegionCompanyMatchesResponse;
	'sandbox.companies.enrich': DatalegionCompanyMatchesResponse;
	'sandbox.companies.search': DatalegionCompanyMatchesResponse;
	'sandbox.people.bulkEnrich': DatalegionBulkPersonEnrichResponse;
	'sandbox.people.count': DatalegionCountResponse;
	'sandbox.people.discover': DatalegionPersonMatchesResponse;
	'sandbox.people.enrich': DatalegionPersonMatchesResponse;
	'sandbox.people.search': DatalegionPersonMatchesResponse;
	'service.getHealth': DatalegionHealthResponse;
	'utility.clean': DatalegionFieldCleanResponse;
	'utility.hashEmail': DatalegionEmailHashResponse;
	'utility.validate': DatalegionValidationResponse;
};
