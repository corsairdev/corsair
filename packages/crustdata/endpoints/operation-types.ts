// Generated from Crustdata's OpenAPI spec (https://github.com/crustdata/openAPI-specifications,
// fetched 2026-12-08); crustdata-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type CrustdataJsonValue =
	| null
	| boolean
	| number
	| string
	| CrustdataJsonValue[]
	| { [key: string]: CrustdataJsonValue | undefined };

export const CRUSTDATA_OPERATION_IDS = [
	'account.getCredits',
	'account.listEndpoints',
	'agentSearches.cancel',
	'agentSearches.events.list',
	'agentSearches.get',
	'agentSearches.list',
	'agentSearches.run',
	'batches.get',
	'batches.list',
	'batches.runCompanyEnrich',
	'batches.runCompanyLiveSearch',
	'batches.runCompanySearch',
	'batches.runJobLiveSearch',
	'batches.runJobSearch',
	'batches.runPersonContactEnrich',
	'batches.runPersonEnrich',
	'batches.runPersonIdentify',
	'batches.runPersonLiveEnrich',
	'batches.runPersonLiveSearch',
	'batches.runPersonSearch',
	'batches.runPersonVerify',
	'batches.runSocialPostLiveEnrich',
	'companies.autocomplete',
	'companies.enrich',
	'companies.identify',
	'companies.search',
	'companies.searchLive',
	'developers.enrich',
	'discoveryWatches.create',
	'discoveryWatches.delete',
	'discoveryWatches.get',
	'discoveryWatches.list',
	'discoveryWatches.sendTest',
	'discoveryWatches.update',
	'employeeReviews.enrich',
	'entityWatches.create',
	'entityWatches.delete',
	'entityWatches.get',
	'entityWatches.list',
	'entityWatches.preview',
	'entityWatches.runs.get',
	'entityWatches.runs.list',
	'entityWatches.sendTest',
	'entityWatches.update',
	'jobs.autocomplete',
	'jobs.search',
	'jobs.searchLive',
	'people.autocomplete',
	'people.enrich',
	'people.enrichContacts',
	'people.enrichLive',
	'people.identify',
	'people.search',
	'people.searchLive',
	'professionalNetwork.autocomplete',
	'socialPosts.enrich',
	'socialPosts.search',
	'socialPosts.searchLive',
	'usage.events.get',
	'usage.events.list',
	'usage.getSummary',
	'usage.listErrors',
	'watches.delete',
	'watches.get',
	'watches.list',
	'watches.runs.get',
	'watches.runs.list',
	'watches.update',
	'web.fetch',
	'web.search',
] as const;

export type CrustdataOperationId = (typeof CRUSTDATA_OPERATION_IDS)[number];

/** Aggregation query to run alongside the search. Use `count` for a simple total or `group_by` to bucket results by a field. Use `limit: 0` on the request if you want only aggregation output and no job rows. */
export type CrustdataAggregationRequestInput = {
	/** Aggregation type. */
	type: 'count' | 'group_by';
	/** Field (dot-path) to group results by. Required when `type` is `group_by`; omitted for `count`. Supported fields: `company.basic_info.company_id`, `company.basic_info.crustdata_company_id`, `company.basic_info.industries`, `company.basic_info.primary_domain`, `company.funding.last_round_type`,… */
	field?: string | null;
	/** Ignored. Each `group_by` bucket always returns its `count`. Optional; a non-string value is a `400`. */
	agg?: string | null;
	/** Maximum number of buckets to return for a `group_by` aggregation. */
	size?: number;
};

/** A single database search filter condition on one field. */
export type CrustdataBatchSearchConditionInput = {
	/** Dotted field path to filter on. Batch search supports the same filter fields as the corresponding non-batch endpoint — see `/person/search` and `/company/search` for the full field catalogs. */
	field: string;
	/** Filter operator, identical to the non-batch search operators. Use '=' for exact match, '!=' for not equal, '<' and '>' for exclusive comparisons, '=<' and '=>' for inclusive comparisons, 'in'/'not_in' for set membership (value must be an array), 'is_null'/'is_not_null' for null checks, '(.)' for… */
	type:
		| '='
		| '!='
		| '<'
		| '=<'
		| '>'
		| '=>'
		| 'in'
		| 'not_in'
		| 'contains'
		| 'not_contains'
		| 'is_null'
		| 'is_not_null'
		| '(.)'
		| '(!)'
		| '[.]'
		| 'has_all'
		| 'geo_distance'
		| 'geo_exclude'
		| 'geo_polygon';
	/** Filter value. The type depends on the operator: a string or number for comparison operators, an array for 'in'/'not_in', a string for the fuzzy and substring operators, and an object with `location` or `lat_lng` plus `distance` and optional `unit` for 'geo_distance'. */
	value:
		| string
		| number
		| boolean
		| Array<string | number>
		| {
				/** Location name to geocode server-side. */
				location?: string;
				/** Explicit latitude/longitude pair; takes precedence over `location`. */
				lat_lng?: Array<number>;
				/** Radius distance. */
				distance: number;
				/** Distance unit. */
				unit?: 'km' | 'mi' | 'miles' | 'm' | 'meters' | 'ft' | 'feet';
		  }
		| {
				/** Polygon vertices as `[lat, lng]` pairs. The polygon closes itself. */
				points: Array<Array<number>>;
		  };
};

/** Boolean group of database search conditions. Unlike the non-batch search endpoints, batch search requires the top level of `filters` to be a group — sending a bare condition returns `400`. Groups can be nested inside `conditions` for complex queries. */
export type CrustdataBatchSearchFilterGroupInput = {
	/** Boolean operator combining the conditions in this group. 'all_of' requires each condition to be met by some entry of a nested list; put an 'and' group inside it to require one entry to meet all its conditions. See the company and person search references. */
	op: 'and' | 'or' | 'all_of';
	/** Conditions in this group. Each entry is a single field condition or a nested group. */
	conditions: Array<
		CrustdataBatchSearchConditionInput | CrustdataBatchSearchFilterGroupInput
	>;
};

/** Sort directive specifying a field name and direction, identical to the non-batch search `sorts` entries. */
export type CrustdataBatchSearchSortInput = {
	/** Field path to sort on. The sortable fields are the same as the corresponding non-batch search endpoint. */
	field: string;
	/** Sort direction. */
	order: 'asc' | 'desc';
};

/** A single filter condition used to match companies in /company/search. `basic_info.website` takes a URL or a bare domain, such as `stripe.com`. With `=`, `!=`, `in` and `not_in`, a domain also matches its http, https, `www.` and trailing-slash forms. The role objects `roles.distribution`,… */
export type CrustdataCompanySearchConditionInput = {
	/** Field name to filter on. Valid fields: crustdata_company_id, updated_at, indexed_at, metadata.growth_calculation_date, basic_info.company_id, basic_info.name, basic_info.primary_domain, basic_info.website, basic_info.professional_network_url, basic_info.professional_network_id,… */
	field: string;
	/** Filter operator. Use '=' for exact match, '!=' for not equal, '<' and '>' for exclusive numeric/date comparisons, '=<' for less-than-or-equal, '=>' for greater-than-or-equal, 'in'/'not_in' for set membership (value must be an array), 'is_null'/'is_not_null' for null checks (takes no value: omit… */
	type:
		| '='
		| '!='
		| '<'
		| '=<'
		| '>'
		| '=>'
		| 'in'
		| 'not_in'
		| 'contains'
		| 'not_contains'
		| 'is_null'
		| 'is_not_null'
		| '(.)'
		| '(!)'
		| '[.]'
		| 'has_all'
		| 'geo_distance'
		| 'geo_exclude'
		| 'geo_polygon';
	value?:
		| string
		| null
		| number
		| boolean
		| Array<string | number>
		| {
				/** Location name to geocode server-side. */
				location?: string;
				/** Explicit `[lat, lng]` pair. Takes precedence over `location`. */
				lat_lng?: Array<number>;
				/** Radius around the centre. Must be positive. */
				distance: number;
				/** Distance unit. Defaults to `km`. */
				unit?: 'km' | 'mi' | 'miles' | 'm' | 'meters' | 'ft' | 'feet';
		  }
		| {
				/** Polygon vertices as `[lat, lng]` pairs. The polygon closes itself. */
				points: Array<Array<number>>;
		  };
};

/** A group of filter conditions combined with an and/or operator. */
export type CrustdataCompanySearchConditionGroupInput = {
	/** 'and' requires every condition and 'or' any one. On the nested list fields (technographics.technologies.* and taxonomy.sic_detail_list.*), conditions under 'and' can each match a different entry. 'all_of' requires each condition to be met by some entry; put an 'and' group inside 'all_of' to… */
	op: 'and' | 'or' | 'all_of';
	conditions: Array<
		| CrustdataCompanySearchConditionInput
		| CrustdataCompanySearchConditionGroupInput
	>;
};

/** Sort directive for /company/search specifying field and order. */
export type CrustdataCompanySearchSortInput = {
	/** Field name to sort on. Valid sortable fields: crustdata_company_id, updated_at, indexed_at, metadata.growth_calculation_date, basic_info.company_id, basic_info.name, basic_info.primary_domain, basic_info.year_founded, basic_info.employee_count_range, revenue.estimated.lower_bound_usd,… */
	field: string;
	/** Sort direction. */
	order: 'asc' | 'desc';
};

export type CrustdataCompanySemanticSearchInput = {
	/** Natural-language description of the companies to find. */
	query: string;
	/** Retrieval mode for the natural-language query. */
	mode?: 'hybrid' | 'lexical' | 'semantic';
};

/** Schedule and per-run caps for a discovery watch. */
export type CrustdataDiscoveryWatchConfigInput = {
	trigger: CrustdataWatchTriggerInput;
	/** Run each search against a live search rather than the Crustdata index, so the watch finds records as they appear on the web. Requires `realtime_filters`, and puts the watch on the 1-day SLA. Four things change when this is `true`. `filters` is refused, and `narrowing_filters` is what narrows the… */
	is_realtime?: boolean;
	/** Most records to deliver in one run. The first, baseline run is always capped at 5 regardless of this value. A value above 1000 requires `config.payload_delivery_type` of `link`. Inline delivery posts its chunks one after another, so it stops at 1000 records per run, while a link run is always… */
	max_results_per_run?: number;
	/** Hour of day, in UTC, to prefer for the run. */
	preferred_hour?: number | null;
	/** Auto-expire date, `YYYY-MM-DD`. The watch stops running after it. */
	expires_at?: string | null;
	/** Where the run's records travel. `inline` puts them in the notification body under `results`, split across several requests when a run is large. `link` leaves the body carrying no records at all and adds `metadata.payload_delivery`, a pre-signed S3 URL for one NDJSON file holding every record of… */
	payload_delivery_type?: 'inline' | 'link';
};

/** One or more email recipients. */
export type CrustdataEmailChannelInput = {
	type: 'email';
	/** Recipient addresses. */
	to: Array<string>;
};

/** The records to watch, as a map of identifier type to values. The accepted keys are exactly the ones the dataset's enrich endpoint accepts, and they are resolved to canonical ids when the watch runs. One watch holds up to 10,000 subjects across all keys. People accept… */
export type CrustdataEntitySubjectsInput = {
	/** Profile URLs. Valid for both `person` and `company`. */
	professional_network_profile_urls?: Array<string>;
	/** Work email addresses. `person` only. */
	business_emails?: Array<string>;
	/** Company domains. `company` only. */
	domains?: Array<string>;
	/** Company names. `company` only. */
	names?: Array<string>;
	/** Crustdata company ids, the exact identifier. `company` only. */
	crustdata_company_ids?: Array<number>;
};

/** Schedule, per-run caps, and data freshness for an entity watch. */
export type CrustdataEntityWatchConfigInput = {
	trigger: CrustdataWatchTriggerInput;
	/** Most notifications to deliver in one run. A value above 1000 requires `config.payload_delivery_type` of `link`, on create and on PATCH. Inline delivery stops at 1000 records per run. */
	max_results_per_run?: number;
	/** How fresh the tracked data is kept, in days. This is independent of `trigger.every_hours`: `every_hours` is how often the watch checks and notifies, while this is how up to date the data it checks against is, which is what decides how quickly a real change is detected. Fresher data costs more… */
	refresh_frequency_days?: number | null;
	/** Hour of day, in UTC, to prefer for the run. */
	preferred_hour?: number | null;
	/** Auto-expire date, `YYYY-MM-DD`. */
	expires_at?: string | null;
	/** Where the run's records travel. `inline` puts them in the notification body under `results`, split across several requests when a run is large. `link` leaves the body carrying no records at all and adds `metadata.payload_delivery`, a pre-signed S3 URL for one NDJSON file holding every record of… */
	payload_delivery_type?: 'inline' | 'link';
};

/** One filter leaf. `field` and the operators are exactly those of the dataset's own search endpoint, so the Person, Company, and Job search references are the full catalog. */
export type CrustdataFilterConditionInput = {
	/** Dot-path of the field to filter on, for example `experience.employment_details.current.title` for a person or `job_details.title` for a job. Field names are unique across datasets, so a leaf naming another dataset's field is a valid cross-dataset condition rather than a mistake. */
	field: string;
	/** The comparison operator. Crustdata writes greater-or-equal as `=>` and less-or-equal as `=<`, not `>=` / `<=`. `not_contains` is an alias of `(!)`. A cross-dataset leaf may not use a row-level negation operator (`!=`, `not_in`, `(!)`, `not_contains`, `geo_exclude`): it would match subjects with… */
	type:
		| '='
		| '!='
		| 'in'
		| 'not_in'
		| '>'
		| '<'
		| '=>'
		| '=<'
		| '(.)'
		| '(!)'
		| 'not_contains'
		| '[.]'
		| 'geo_distance'
		| 'geo_exclude';
	/** The value to compare against. A scalar for `=`, `!=`, `>`, `<`, `=>`, `=<`, and the substring operators; an array for `in` and `not_in`; an object for the geo operators. Required for every operator except the null checks. */
	value?: CrustdataJsonValue;
};

/** A group that combines conditions with AND or OR. Groups nest, so an `and` group can sit inside an `or` group's `conditions`. */
export type CrustdataFilterConditionGroupInput = {
	/** How to combine `conditions`. */
	op: 'and' | 'or';
	/** The conditions to combine. Each item is a leaf or another group. */
	conditions: Array<
		CrustdataFilterConditionInput | CrustdataFilterConditionGroupInput
	>;
};

/** A Google Chat incoming webhook. */
export type CrustdataGoogleChatChannelInput = {
	type: 'google_chat';
	url: string;
};

/** A single filter condition used to narrow job search results. */
export type CrustdataJobSearchConditionInput = {
	/** Field name to filter on. Use the exact dot-path below. Only indexed fields are filterable. Job details: `job_details.title`, `job_details.category`, `job_details.workplace_type`, `job_details.source`, `job_details.employment_type`, `job_details.reposted_job`, `job_details.url` Company basic… */
	field: string;
	/** Filter operator. - `=`, `!=`: exact match or negation - `<`, `=<`, `>`, `=>`: numeric or date comparison - `in`, `not_in`: set membership (value must be an array) - `is_null`, `is_not_null`: field is null/missing, or has a non-null value (takes no value: omit `value` or send a literal null) -… */
	type:
		| '='
		| '!='
		| '<'
		| '=<'
		| '>'
		| '=>'
		| 'in'
		| 'not_in'
		| 'is_null'
		| 'is_not_null'
		| '(.)'
		| '[.]'
		| 'geo_distance'
		| 'geo_exclude'
		| 'geo_polygon'
		| 'has_all';
	/** Filter value. Type depends on `type`: a scalar for comparison operators, an array for `in`/`not_in`/`has_all`, omitted or a literal null for `is_null`/`is_not_null`, a geo object for `geo_distance`/`geo_exclude`, or a polygon object for `geo_polygon`. `job_details.employment_type` takes one of… */
	value?:
		| string
		| null
		| number
		| boolean
		| Array<string | number>
		| {
				/** Free-form place name to geocode into the center point (e.g. a city). Required unless `lat_lng` is provided. */
				location?: string;
				/** Explicit center point as a `[latitude, longitude]` pair of numbers (latitude -90 to 90, longitude -180 to 180). Takes precedence over `location`. */
				lat_lng?: Array<number>;
				/** Radius around the center point. Must be a positive number, in the unit given by `unit`. */
				distance: number;
				/** Distance unit for `distance`. Defaults to `km`. */
				unit?: 'km' | 'mi' | 'miles' | 'm' | 'meters' | 'ft' | 'feet';
		  }
		| {
				/** Polygon corners as `[latitude, longitude]` pairs (latitude -90 to 90, longitude -180 to 180). At least 3 distinct points and at most 1,000. */
				points: Array<Array<number>>;
		  };
};

/** A group of filter conditions combined with AND or OR logic. Supports nesting for complex queries. */
export type CrustdataJobSearchConditionGroupInput = {
	/** Logical operator to combine the child conditions. 'all_of' requires each condition to be met by some entry of a nested list such as technographics.technologies.*; put an 'and' group inside 'all_of' to require one entry to meet all its conditions. It takes only positive conditions on nested list… */
	op: 'and' | 'or' | 'all_of';
	/** Array of conditions or nested condition groups. */
	conditions: Array<
		| CrustdataJobSearchConditionInput
		| {
				/** Logical operator to combine the child conditions. */
				op: 'and' | 'or';
				/** Array of conditions or further nested groups. */
				conditions: Array<Record<string, CrustdataJsonValue>>;
		  }
	>;
};

/** Sort specification for ordering job search results. */
export type CrustdataJobSearchSortInput = {
	/** Field to sort on. Only the listed values are sortable. `relevance` sorts by text-match score and needs a `(.)` or `[.]` condition on `job_details.title`, `content.description`, `company.basic_info.name`, or `location.raw`. Any other field, or `relevance` without a text condition, returns `400`… */
	field:
		| 'crustdata_job_id'
		| 'metadata.date_added'
		| 'metadata.date_updated'
		| 'company.headcount.total'
		| 'company.followers.count'
		| 'company.revenue.estimated.lower_bound_usd'
		| 'company.funding.last_fundraise_date'
		| 'company.funding.num_funding_rounds'
		| 'relevance';
	/** Sort direction. */
	order: 'asc' | 'desc';
};

/** A single live company search filter. Each filter must be a `{field, type, value}` object. */
export type CrustdataLiveCompanySearchFilterInput = {
	/** Live company search filter type. Valid values: INDUSTRY, COMPANY_HEADCOUNT, REGION, ANNUAL_REVENUE, NUM_OF_FOLLOWERS, FORTUNE, DEPARTMENT_HEADCOUNT, DEPARTMENT_HEADCOUNT_GROWTH, COMPANY_HEADCOUNT_GROWTH, ACCOUNT_ACTIVITIES, JOB_OPPORTUNITIES. An unknown value returns `400` listing the valid… */
	field:
		| 'INDUSTRY'
		| 'COMPANY_HEADCOUNT'
		| 'REGION'
		| 'ANNUAL_REVENUE'
		| 'NUM_OF_FOLLOWERS'
		| 'FORTUNE'
		| 'DEPARTMENT_HEADCOUNT'
		| 'DEPARTMENT_HEADCOUNT_GROWTH'
		| 'COMPANY_HEADCOUNT_GROWTH'
		| 'ACCOUNT_ACTIVITIES'
		| 'JOB_OPPORTUNITIES';
	/** Filter match type. Use 'between' with an object value (e.g. {"min": 10, "max": 100}) for range filters such as ANNUAL_REVENUE. */
	type: 'in' | 'not in' | 'between';
	/** Filter value(s). For 'in'/'not in': an array of strings, even for one value. A bare string returns `400` with `Filter type: <FIELD> values must be a list`. For 'between': an object with min and max keys. */
	value:
		| Array<string>
		| {
				/** Lower bound of the range. */
				min?: number;
				/** Upper bound of the range. */
				max?: number;
		  };
	/** Sub-filter for filters that need a qualifier (for example "Engineering" for DEPARTMENT_HEADCOUNT, "USD" for ANNUAL_REVENUE). */
	sub_filter?: string;
};

/** A single live person search filter. Each filter must be a `{field, type, value}` object: all three keys are required, and leaving one out returns `400` with `each live-search filter must be a {field, type, value} object`. The boolean flag `RECENTLY_CHANGED_JOBS` takes no operator and no value,… */
export type CrustdataLivePersonSearchFilterInput = {
	/** Live person search filter type. Valid values: CURRENT_COMPANY, PAST_COMPANY, CURRENT_TITLE, PAST_TITLE, SCHOOL, COMPANY_HEADQUARTERS, COMPANY_HEADCOUNT, COMPANY_TYPE, FUNCTION, INDUSTRY, REGION, SENIORITY_LEVEL, YEARS_AT_CURRENT_COMPANY, YEARS_IN_CURRENT_POSITION, YEARS_OF_EXPERIENCE, KEYWORD,… */
	field:
		| 'CURRENT_COMPANY'
		| 'PAST_COMPANY'
		| 'CURRENT_TITLE'
		| 'PAST_TITLE'
		| 'SCHOOL'
		| 'COMPANY_HEADQUARTERS'
		| 'COMPANY_HEADCOUNT'
		| 'COMPANY_TYPE'
		| 'FUNCTION'
		| 'INDUSTRY'
		| 'REGION'
		| 'SENIORITY_LEVEL'
		| 'YEARS_AT_CURRENT_COMPANY'
		| 'YEARS_IN_CURRENT_POSITION'
		| 'YEARS_OF_EXPERIENCE'
		| 'KEYWORD'
		| 'FIRST_NAME'
		| 'LAST_NAME'
		| 'PROFILE_LANGUAGE'
		| 'RECENTLY_CHANGED_JOBS';
	/** Filter match type. Must be `null` for a boolean flag. Any other `type` on a flag returns `400` with `Type not allowed for boolean filter: <FIELD>`. */
	type: 'in' | 'not in' | null;
	/** Filter value(s), an array of strings, even for one value. A bare string returns `400` with `Filter type: <FIELD> values must be a list`. Must be `null` for a boolean flag. Any other `value` on a flag returns `400` with `Values are not allowed for boolean filter: <FIELD>`. */
	value: Array<string> | null;
};

/** One delivery channel. Every channel on a watch receives every notification. */
export type CrustdataNotificationChannelInput =
	| CrustdataWebhookChannelInput
	| CrustdataSlackChannelInput
	| CrustdataGoogleChatChannelInput
	| CrustdataEmailChannelInput;

/** A single filter condition used to match people in /person/search. */
export type CrustdataPersonSearchConditionInput = {
	/** Field name to filter on. Valid fields include: crustdata_person_id, basic_profile.name, basic_profile.professional_network_name, basic_profile.headline, basic_profile.summary, basic_profile.languages, basic_profile.last_updated, basic_profile.location, basic_profile.location.full_location,… */
	field: string;
	/** Filter operator. Use '=' for exact match, '!=' for not equal, '<' and '>' for exclusive numeric/date comparisons, '=<' for less-than-or-equal, '=>' for greater-than-or-equal, 'in'/'not_in' for set membership (value must be an array), 'is_null'/'is_not_null' for null checks (takes no value: omit… */
	type:
		| '='
		| '!='
		| '<'
		| '=<'
		| '>'
		| '=>'
		| 'in'
		| 'not_in'
		| 'is_null'
		| 'is_not_null'
		| 'has_all'
		| '(.)'
		| '(!)'
		| '[.]'
		| 'geo_distance'
		| 'geo_exclude'
		| 'geo_polygon';
	/** Filter value. Type depends on operator: For '=', '!=', '<', '>', '=<', '=>': string or number. For 'in', 'not_in': array of strings or numbers. For 'is_null', 'is_not_null': omit `value` or send a literal null. For 'has_all': non-empty array of strings or numbers (nested-array fields only). For… */
	value?:
		| string
		| null
		| number
		| boolean
		| Array<string | number>
		| {
				/** Reference location (e.g., "San Francisco, CA"). Ignored when `lat_lng` is also provided. */
				location?: string;
				/** Explicit coordinates as `[lat, lng]`. Latitude must be between -90 and 90; longitude must be between -180 and 180. When provided, geocoding is skipped. */
				lat_lng?: Array<number>;
				/** Radius around the reference point. */
				distance: number;
				/** Distance unit. Defaults to `km`. */
				unit?: 'km' | 'mi' | 'miles' | 'm' | 'meters' | 'ft' | 'feet';
		  }
		| {
				/** Polygon corners as `[latitude, longitude]` pairs (latitude -90 to 90, longitude -180 to 180). At least 3 distinct points and at most 1,000. */
				points: Array<Array<number>>;
		  };
};

/** A group of filter conditions combined with an and/or/all_of operator. */
export type CrustdataPersonSearchConditionGroupInput = {
	/** 'and'/'or' combine conditions at the document level. 'all_of' is cross-element AND over a nested-array field: each condition must be matched by at least one array element, each evaluated independently (possibly different elements). A condition inside 'all_of' may itself be an 'and'/'or' group,… */
	op: 'and' | 'or' | 'all_of';
	conditions: Array<
		| CrustdataPersonSearchConditionInput
		| CrustdataPersonSearchConditionGroupInput
	>;
};

/** Natural-language search on /person/search. Crustdata ranks people by how well their profile (title, skills, company history, education, location, and summary) matches `query`. Any key not listed here returns `400` with the message `'search.<key>' is not a valid parameter.` */
export type CrustdataPersonSemanticSearchInput = {
	/** Plain-language description of the people to find. An empty string returns `400` with the message `Validation error on 'search.query': String should have at least 1 character`. */
	query: string;
	/** Retrieval mode. `hybrid` combines keyword and meaning-based matching, `lexical` matches keywords only, and `semantic` matches by meaning only. */
	mode?: 'hybrid' | 'lexical' | 'semantic';
	/** How to read `query`. `boolean` reads it as a keyword expression: a space means AND, `|` means OR, `+` requires a term, `-` excludes one, and quotes match an exact phrase. It works only with `mode: lexical`. With any other mode it returns `400` with the message `query_syntax='boolean' is only… */
	query_syntax?: 'plain' | 'boolean';
	/** Accepted for compatibility. It adds nothing to the response. For per-profile scores, use `relevance_breakdown`. */
	explain?: boolean;
	/** When true, the response includes `relevance_breakdown`: the requirements read from `query` and, for each returned profile, how well it meets each one. */
	relevance_breakdown?: boolean;
};

/** Post-processing options applied to search results (e.g., exclusions). */
export type CrustdataPostProcessingInput = {
	/** Professional-network profile URLs to exclude from results */
	exclude_profiles?: Array<string>;
	/** Names to exclude from results */
	exclude_names?: Array<string>;
};

/** One `realtime_filters` leaf on a `company` watch (`POST /watch/company/search`). Operators and values per field: - `locations.headquarters`: `=` `!=` `in` `not_in`. A headquarters string from `POST /company/search/autocomplete`, for example `San Francisco, California, United States`. The watch… */
export type CrustdataRealtimeConditionCompanyInput = {
	/** Field name to filter on. In a tree with a `funding.*` field, only `funding.*` fields are valid. Valid fields: locations.headquarters, locations.country, taxonomy.professional_network_industry, basic_info.employee_count_range, basic_info.fortune_rank, headcount.total, followers.count,… */
	field: string;
	/** Filter operator. Each field takes only the operators listed for it above. The remaining index operators (`<`, `>`, `is_null`, `is_not_null`, `(.)`, `[.]`) work only in a tree with a `funding.*` field. */
	type:
		| '='
		| '!='
		| 'in'
		| 'not_in'
		| '=>'
		| '=<'
		| '<'
		| '>'
		| 'is_null'
		| 'is_not_null'
		| '(.)'
		| '[.]';
	/** The value to compare against: a scalar, or an array for `in` and `not_in`. Take values from `POST /company/search/autocomplete`. You write the same values as on an index watch, and the watch translates them for the live search. The realtime-only closed sets are listed as their own options. */
	value:
		| '50'
		| '51-100'
		| '101-250'
		| '251-500'
		| Array<'50' | '51-100' | '101-250' | '251-500'>
		| 1
		| 11
		| 51
		| 201
		| 501
		| 1001
		| 5001
		| 10001
		| 10
		| 50
		| 200
		| 500
		| 1000
		| 5000
		| 10000
		| 1
		| 51
		| 101
		| 1001
		| 5001
		| 50
		| 100
		| 1000
		| 5000
		| string
		| null
		| number
		| boolean
		| Array<string | number>;
};

/** The shape of a `realtime_filters` tree. The live search is an AND of filters, with OR only between values of one filter, so the tree is either one bare leaf or: - A top-level `and` group of leaves. - Inside it, an `or` group only when every leaf names the **same field** with an include operator… */
export type CrustdataRealtimeConditionGroupInput = {
	/** `and` at the top level. `or` only as a value list of one field. */
	op: 'and' | 'or';
	/** Leaves of the path's dataset, or an `or` group of one field's values. */
	conditions: Array<
		| CrustdataRealtimeConditionPersonInput
		| CrustdataRealtimeConditionCompanyInput
		| CrustdataRealtimeConditionJobInput
		| CrustdataRealtimeConditionSocialPostInput
		| CrustdataRealtimeConditionGroupInput
	>;
};

/** One `realtime_filters` leaf on a `job` watch (`POST /watch/job/search`). Operators and values per field: - `job_details.title`, `content.description`: `=` `(.)`. Free text, the watch's keyword. `=` matches exactly, `(.)` loosely. A multi-word value is quoted for you. -… */
export type CrustdataRealtimeConditionJobInput = {
	/** Field name to filter on. Valid fields: job_details.title, content.description, job_details.workplace_type, job_details.employment_type, location.country, location.state, location.city, company.basic_info.industries, company.basic_info.name, company.basic_info.professional_network_id */
	field: string;
	/** Filter operator. Each field takes only the operators listed for it above. */
	type: '=' | 'in' | '(.)';
	/** The value to compare against: a string, or an array for `in`. Take values from `POST /job/search/autocomplete`. You write the same values as on an index watch, and the watch translates them for the live search. */
	value: string | Array<string>;
};

/** One `realtime_filters` leaf on a `person` watch (`POST /watch/person/search`). Operators and values per field: - `experience.employment_details.current.title`, `experience.employment_details.past.title`: `=` `!=` `in` `not_in` `(.)`. Free text. -… */
export type CrustdataRealtimeConditionPersonInput = {
	/** Field name to filter on. Valid fields: experience.employment_details.current.title, experience.employment_details.past.title, experience.employment_details.current.seniority_level, experience.employment_details.current.company_name, experience.employment_details.current.company_id,… */
	field: string;
	/** Filter operator. Each field takes only the operators listed for it above. */
	type: '=' | '!=' | 'in' | 'not_in' | '(.)' | '=>' | '=<';
	/** The value to compare against: a scalar, or an array for `in` and `not_in`. Take values from `POST /person/search/autocomplete`. You write the same values as on an index watch, and the watch translates them for the live search. */
	value: string | number | boolean | Array<string | number>;
};

/** One `realtime_filters` leaf on a `social_post` watch (`POST /watch/social_post/search`). Operators and values per field: - `text`: `=` `(.)`. Free text, the watch's keyword and the search's main input. A multi-word value is quoted for you. One phrase per value: for several phrases, use an `or`… */
export type CrustdataRealtimeConditionSocialPostInput = {
	/** Field name to filter on. Valid fields: text, date_posted, actor.industry, actor.actor_type, actor.company_url, classification.category, classification.intent */
	field: string;
	/** Filter operator. Each field takes only the operators listed for it above. */
	type: '=' | '!=' | 'in' | 'not_in' | '(.)' | '=>';
	/** The value to compare against: a string, or an array for `in` and `not_in`. You write the same values as on an index watch. */
	value:
		| 'now-24h'
		| 'now-7d'
		| 'now-1M'
		| 'now-3M'
		| 'now-1y'
		| string
		| Array<string>;
};

/** A Slack incoming webhook. The URL must be a genuine `https://hooks.slack.com/services/...` webhook; any other URL fails delivery. */
export type CrustdataSlackChannelInput = {
	type: 'slack';
	webhook_url: string;
};

export type CrustdataSocialPostDbSearchConditionInput = {
	/** Filterable field. Post: share_urn, backend_urn, entity_urn, parent_post_urn, share_url, text, hashtags, post_type, date_posted, is_edited, has_video. Author: actor.actor_type, actor.crustdata_entity_id, actor.linkedin_id, actor.professional_network_urn, actor.professional_network_url,… */
	field: string;
	/** Filter operator. `=` exact match (case-insensitive on strings), `(.)` all-words match with typo tolerance, `[.]` exact-phrase match, `in`/`not_in` set membership (value must be an array), `is_null`/`is_not_null` presence checks (send `"value": null`), `geo_distance` and `geo_exclude` radius… */
	type:
		| '='
		| '!='
		| '<'
		| '=<'
		| '>'
		| '=>'
		| 'in'
		| 'not_in'
		| 'is_null'
		| 'is_not_null'
		| '(.)'
		| '[.]'
		| 'geo_distance'
		| 'geo_exclude'
		| 'geo_polygon'
		| 'has_all';
	/** Filter value. Scalar for `=`, `!=`, `<`, `=<`, `>`, `=>`, `(.)`, and `[.]`. Array of scalars for `in`, `not_in`, and `has_all`. `null` for `is_null` and `is_not_null`. For `geo_distance` and `geo_exclude`: an object with `location` (string) or `lat_lng` ([lat, lng]), plus `distance` (number) and… */
	value: CrustdataJsonValue;
};

export type CrustdataSocialPostDbSearchConditionGroupInput = {
	/** `and` and `or` combine conditions at the post level; over one nested array they bind to the same element. `all_of` is cross-element: each condition must be satisfied by some element of the nested array, evaluated independently. `all_of` accepts only positive predicates and only the nested… */
	op: 'and' | 'or' | 'all_of';
	/** One or more conditions or nested groups. An empty array returns 400. */
	conditions: Array<
		| CrustdataSocialPostDbSearchConditionInput
		| CrustdataSocialPostDbSearchConditionGroupInput
	>;
};

export type CrustdataSocialPostDbSearchSortInput = {
	/** Sortable field: date_posted (default, desc), post_type, actor.actor_type, engagement.total_reactions, engagement.total_comments, engagement.num_shares, engagement.reactions_by_type.{LIKE,PRAISE,EMPATHY,INTEREST,APPRECIATION,ENTERTAINMENT}, is_edited, has_video, poll.closed, poll.multi_select,… */
	field: string;
	order: 'asc' | 'desc';
};

/** A single filter condition applied to social post search. */
export type CrustdataSocialPostSearchFilterInput = {
	/** Filter dimension. `PROFESSIONAL_NETWORK_MEMBER` and `MENTIONING_PROFESSIONAL_NETWORK_MEMBER` filter by person profile URL or URN. `COMPANY` and `MENTIONING_COMPANY` filter by company profile URL or ID. `AUTHOR_INDUSTRY`, `AUTHOR_COMPANY`, and `AUTHOR_TITLE` filter by string values. Use the… */
	field:
		| 'PROFESSIONAL_NETWORK_MEMBER'
		| 'MENTIONING_PROFESSIONAL_NETWORK_MEMBER'
		| 'COMPANY'
		| 'MENTIONING_COMPANY'
		| 'AUTHOR_INDUSTRY'
		| 'AUTHOR_COMPANY'
		| 'AUTHOR_TITLE';
	/** One or more filter values, combined with OR. URL-style values are required for `PROFESSIONAL_NETWORK_MEMBER`, `MENTIONING_PROFESSIONAL_NETWORK_MEMBER`, `COMPANY`, and `MENTIONING_COMPANY`; string values for `AUTHOR_*` fields. A request takes one `AUTHOR_TITLE` value in total. More than one in an… */
	value: Array<string>;
};

/** Sort directive for /person/search specifying the field name and order. */
export type CrustdataSortInput = {
	/** Field name to sort on. Valid sortable fields: crustdata_person_id, basic_profile.name, basic_profile.location, basic_profile.location.full_location, basic_profile.location.city, basic_profile.location.state, basic_profile.location.country, professional_network.connections,… */
	field: string;
	order: 'asc' | 'desc';
};

/** One sort key. Only indexed, sortable fields of the dataset may be sorted on; anything else returns `400` at create time. */
export type CrustdataSortSpecInput = {
	/** Dot-path of the field to sort by. */
	field: string;
	/** Sort direction. */
	order: 'asc' | 'desc';
};

/** One `track` leaf: the change on one field that fires a notification. The operator must match the field's shape, so `changed` needs a scalar path and `added` needs an array path. Mixing them returns `400`. An `added` leaf may carry `keys` to say which fields identify an element of the array. */
export type CrustdataTrackConditionInput = {
	/** Dot-path into the record, addressing the same structure the dataset's enrich endpoint returns: the fields of `POST /person/enrich` or `POST /company/enrich` are the fields a watch can track, and there is no separate list. An array path takes `added`; a field inside an array's items, or any… */
	field: string;
	/** `changed` fires when a scalar becomes different from the last snapshot. `added` fires when a new element appears in an array. `increased` and `decreased` fire when a number moves up or down from the last snapshot, for example `headcount.total` growing; they take no `value` and are refused on a… */
	type:
		| 'changed'
		| 'added'
		| 'increased'
		| 'decreased'
		| '='
		| '!='
		| '>'
		| '<'
		| '=>'
		| '=<';
	/** Which fields identify an element of the array, in place of the identity the dataset gives it. Valid only with `added`: on any other operator the create returns `400` with `track: 'keys' is only valid with 'added', not '<type>'`. A string entry is one field; a nested entry is a composite of… */
	keys?: Array<string | Array<string>>;
	/** The threshold to compare against. Required for the comparison operators, omitted for `changed`, `added`, `increased` and `decreased`. */
	value?: CrustdataJsonValue;
};

/** A group of track conditions. An `or` group fires if any child fires. An `and` group fires only when all conditions hold and at least one just became true. Groups nest. */
export type CrustdataTrackConditionGroupInput = {
	op: 'and' | 'or';
	conditions: Array<
		CrustdataTrackConditionInput | CrustdataTrackConditionGroupInput
	>;
};

/** How often the watch runs. Interval is the only trigger type today. */
export type CrustdataWatchTriggerInput = {
	/** Trigger type. */
	type: 'interval';
	/** Hours between runs, for example `1`, `6`, `24`, or `168`. */
	every_hours: number;
};

/** An HTTPS endpoint you control. Deliveries are signed, and a URL that resolves to a private, loopback, or link-local address is rejected. */
export type CrustdataWebhookChannelInput = {
	type: 'webhook';
	/** Public `http(s)` URL to POST each notification to. */
	url: string;
	/** Extra headers to send with each delivery, for routing or authentication on your side. */
	headers?: Record<string, string>;
};

/** One top-up still holding credits in the account's top-up wallet. */
export type CrustdataAccountCreditTopup = {
	/** How the top-up entered the account — a one-time `purchase`, an `auto_topup` reload, or credits `granted` by Crustdata. */
	type?: string | null;
	/** Credits this top-up originally added. */
	granted_credits?: number | null;
	/** Credits from this top-up still unspent. May be fractional. */
	remaining_credits?: number | null;
	/** ISO 8601 timestamp the top-up was added. */
	granted_at?: string | null;
	/** ISO 8601 timestamp when this top-up's unspent credits expire. `null` for top-ups without an expiry. */
	expires_at?: string | null;
};

/** Credit balance and recurring-grant details for the account. */
export type CrustdataAccountCredits = {
	/** Credits currently remaining on the account, shared by all of its API keys. Fractional. Gate spending decisions on this number. For an API key with a monthly credit limit, also check `api_key_budget.remaining_credits`, because that key gets `402` when its own limit runs out. */
	credits?: number | null;
	/** Number of credits granted each billing cycle. `0` on accounts that are topped up directly instead of on a cycle. */
	recurring_credits?: number | null;
	/** How often the recurring grant refreshes, for example `monthly`. `null` when no recurring grant is configured. */
	recurring_credits_frequency?: string | null;
	/** ISO 8601 timestamp of the next recurring grant refresh. `null` when no recurring grant is configured. */
	recurring_credits_refresh_date?: string | null;
	/** Per-wallet credit breakdown, present only for accounts with credit wallets enabled (the key is absent otherwise). Usage draws the recurring wallet first, then the top-up wallet. Informational — gate spending decisions on `credits`; during brief settlement windows the wallet rows may not sum… */
	wallets?: Array<CrustdataAccountWallet> | null;
	/** One entry per top-up still holding credits, sorted soonest expiry first. Present only when the account has live top-ups (the key is absent otherwise). Informational — gate spending decisions on `credits`. */
	credit_topups?: Array<CrustdataAccountCreditTopup> | null;
	api_key_budget?: CrustdataAccountKeyBudget | null;
};

/** Wrapper object for the account credit summary. The balance always sits under the `account` key, never at the top level. */
export type CrustdataAccountCreditsResponse = {
	account?: CrustdataAccountCredits | null;
};

/** Endpoint permission overview for the account. Holds one entry per product endpoint unless a `path`, `category`, or `status` filter narrowed it. */
export type CrustdataAccountEndpointsResponse = {
	/** API version the field permissions were resolved against. */
	api_version?: string | null;
	/** Your account's own overall rate limit in requests per minute, shared by every API key on the account. `null` when your account has no limit of its own, which is the usual case and what the examples on this endpoint show. The default of 200 then applies. A call must also fit the per-endpoint… */
	token_limit_rpm?: number | null;
	/** One entry per Crustdata API endpoint, sorted by `path` and narrowed by any `path`, `category`, or `status` filters. Empty when the filters match nothing. */
	endpoints?: Array<CrustdataEndpointPermission> | null;
	/** What one delivered watch notification costs this account, keyed by dataset: `person`, `company`, `job`, or `social_post`. A dataset your account has no watch price for is left out, and the object is empty when no prices can be read. Each dataset lists every `kind` and `freshness` pair, including… */
	watch_rates?: Record<string, Array<CrustdataWatchRate>> | null;
};

/** The calling API key's monthly credit limit and the credits counted against it this UTC calendar month. Present only when the request is made with an API key that has an enabled monthly credit limit. The key is absent otherwise, not `null`. Each API key sees only its own limit, and the account… */
export type CrustdataAccountKeyBudget = {
	/** Credits this API key can spend each UTC calendar month. A workspace admin sets it on the API Keys page of the dashboard. */
	monthly_credit_limit?: number | null;
	/** Credits counted against this API key's limit since 00:00 UTC on the 1st of the current month. May be fractional. It can be higher than `monthly_credit_limit`, because a call is checked against its estimated cost before it runs and the real charge can be higher. */
	used_credits?: number | null;
	/** Credits this API key can still spend this month, which is `monthly_credit_limit` minus `used_credits`, never below `0`. It is also `0` while the key is blocked for the rest of the month, even when `used_credits` is below the limit. It does not subtract batch jobs that are still running or Agent… */
	remaining_credits?: number | null;
	/** ISO 8601 timestamp when `used_credits` restarts at `0`, which is 00:00 UTC on the 1st of the next month. It is not the account's `recurring_credits_refresh_date`. A key with a limit of `0` stays blocked after this date. */
	next_refresh_date?: string | null;
};

/** One credit wallet in the account's balance breakdown. */
export type CrustdataAccountWallet = {
	/** Wallet kind — `recurring` refreshes each billing cycle and is spent first; `topup` holds purchased credits that roll over. */
	type?: string | null;
	/** Credits currently attributed to this wallet. May be fractional. */
	credits?: number | null;
	/** ISO 8601 timestamp of the wallet's next refresh. Set only on the `recurring` wallet; `null` otherwise. */
	next_refresh_date?: string | null;
	/** ISO 8601 timestamp when the wallet's credits expire. Set only on the `topup` wallet (new purchases extend it); `null` otherwise. */
	expires_at?: string | null;
};

/** A person or company associated with a post — the author, a reposter, a reactor, or a commenter. */
export type CrustdataActor = {
	/** Whether the actor is a person or a company. */
	actor_type?: string | null;
	/** Display name of the actor. */
	name?: string | null;
	/** Profile headline (person) or follower summary (company). */
	headline?: string | null;
	/** Profile or company page URL on the professional network. */
	professional_network_url?: string | null;
	/** Internal URN identifier for the actor. */
	professional_network_urn?: string | null;
	/** Profile or company logo image URL. */
	profile_picture_url?: string | null;
};

/** A string, a number, a boolean, a list of those, or null. A field under a list, such as `experience.employment_details.current.title`, gives a list. A contact cell is a list of strings. A number larger than 2^53 - 1 comes as a string. */
export type CrustdataAgentCell =
	| (string | number | boolean | Array<string | number | boolean>)
	| null;

/** One column of the answer. A field column names a field path; an agent column has `field` null. */
export type CrustdataAgentColumn = {
	/** The key of this column's cells in `rows[].values`. Unique in the answer. */
	key?: string | null;
	/** A name for the column, for a person to read. */
	label?: string | null;
	/** The field path of the record that fills this column, for example `headcount.total`. Null on an agent column, whose cells the agent wrote. `contact.business_emails`, `contact.personal_emails` and `contact.phone_numbers` mark a contact column. */
	field?: string | null;
};

/** One requirement that the agent read in the query. */
export type CrustdataAgentConstraint = {
	/** The id that row verdicts name in `constraint_id`. */
	id?: string | null;
	/** The requirement in plain words. */
	text?: string | null;
	/** How much the requirement counts. This enum is closed. */
	importance?: string | null;
};

/** The charge, in credits. It grows with the effort of the search. Every key is 0 until the search is charged. A search that finds nothing, fails, or is cancelled costs 0. The price of each part is rounded up to the next 0.01 credit, so every part and `total_cost` have at most 2 decimal places. In… */
export type CrustdataAgentCreditsUsed = {
	/** The agent's work on the search. It grows with the effort of the search. */
	agent_cost?: number | null;
	/** The data that the agent searched. It grows with the effort of the search. */
	search_cost?: number | null;
	/** The records that the agent fetched in full. It grows with the effort of the search. */
	enrich_cost?: number | null;
	/** The contact data that the agent looked up. Each type is charged once for each person who has a value of that type, and a person with no value of a type costs 0 for it. It also counts people whose contact data the agent looked up and who are not in the final `rows`. */
	contact_cost?: number | null;
	/** The charge. */
	total_cost?: number | null;
};

/** The answer about one entity type. */
export type CrustdataAgentEntity = {
	/** The requirements that the agent read in the query for this entity. */
	constraints?: Array<CrustdataAgentConstraint> | null;
	/** The identity columns first (at most 3), then the columns that the agent chose (at most 6), in the agent's order. A field column shows only when your account may receive its field. Contact columns show for every account. */
	columns?: Array<CrustdataAgentColumn> | null;
	/** One row per record, best first. Empty when the agent found nothing. */
	rows?: Array<CrustdataAgentRow> | null;
};

/** The answer. Today it has exactly one entity key, `person`, `company` or `job`, and the agent picks it. Find the entity by its key. */
export type CrustdataAgentOutput = {
	/** Plain text about the whole answer, for a person to read. It is set when `reason` is set, except when every row of the answer was left out. */
	note?: string | null;
	/** Why the answer is short or empty. Null on a full answer. This enum is open: handle a value you do not know. Values today: `partial`, `unsupported_data`, `no_match`, `unsupported_entity`, `not_a_search`, `malformed`, `restricted`. */
	reason?: string | null;
	person?: CrustdataAgentEntity | null;
	company?: CrustdataAgentEntity | null;
	job?: CrustdataAgentEntity | null;
};

/** One record of the answer, with its cells and its verdicts. */
export type CrustdataAgentRow = {
	/** The Crustdata id of the record: `crustdata_person_id`, `crustdata_company_id` or `crustdata_job_id`, as the entity key says. */
	id?: number | null;
	/** The cells of the shown columns, by column key. A missing key means null. `null`, `""` and `[]` all mean empty. */
	values?: Record<string, CrustdataAgentCell> | null;
	/** At most one verdict for each constraint. A constraint that was not checked in time has no verdict, so match verdicts by `constraint_id`, not by position. */
	constraints?: Array<CrustdataAgentVerdict> | null;
};

/** A search, with its answer when it succeeded. Ignore a key you do not know, because new keys can come. */
export type CrustdataAgentSearch = {
	/** The id that the start returned. */
	search_id?: string | null;
	/** The question as you sent it. */
	query?: string | null;
	state?: CrustdataAgentSearchState | null;
	/** When the search started. */
	created_at?: string | null;
	/** The answer. It is set only when `state` is `succeeded`. */
	output?: CrustdataAgentOutput | null;
	credits_used?: CrustdataAgentCreditsUsed | null;
	/** Why the search failed. It is set only when `state` is `failed`. */
	error?: CrustdataAgentSearchFailure | null;
};

/** One progress event. Ignore an event `type` you do not know, because new types can come. */
export type CrustdataAgentSearchEvent = {
	/** Grows by 1 for each event of the search. It is the cursor for `after` and `Last-Event-ID`. */
	seq?: number | null;
	/** This enum is open. Values today: `search.created`, `run.started`, `step.started`, `step.running`, `step.finished`, `tool_call.started`, `tool_call.finished`, `answer.chosen`, `run.finished`, `search.finished`. `search.finished` is the last event. */
	type?: string | null;
	version?: number | null;
	search_id?: string | null;
	created_at?: string | null;
	/** One plain sentence for a person to read. */
	message?: string | null;
	/** Details of the event. Its shape is part of the contract only for `search.finished`, where `data.search` is the search object. Some events, such as `search.created`, have no `data`. */
	data?: Record<string, CrustdataJsonValue> | null;
};

/** The events after the cursor, oldest first. */
export type CrustdataAgentSearchEvents = {
	search_id?: string | null;
	events?: Array<CrustdataAgentSearchEvent> | null;
};

/** Why a search failed, and whether starting it again may work. */
export type CrustdataAgentSearchFailure = {
	type?: string | null;
	message?: string | null;
	metadata?: Array<{
		retryable?: boolean | null;
	}> | null;
};

/** One page of your searches, newest first. */
export type CrustdataAgentSearchList = {
	searches?: Array<CrustdataAgentSearchListEntry> | null;
	/** Send it as `cursor` to get the next page. It is `null` on the last page. */
	next_cursor?: string | null;
	/** `true` when another page follows. */
	has_more?: boolean | null;
};

/** One search in the list. It has no state and no answer. */
export type CrustdataAgentSearchListEntry = {
	search_id?: string | null;
	query?: string | null;
	created_at?: string | null;
	credits_used?: CrustdataAgentCreditsUsed | null;
};

/** A search id and its state at the moment of the response. */
export type CrustdataAgentSearchStarted = {
	/** The id of the search. Use it on every other route. */
	search_id?: string | null;
	state?: CrustdataAgentSearchState | null;
};

/** The state of a search. `succeeded`, `failed` and `cancelled` are end states. Every search in progress is `running` today. `queued` is not returned today; a later release adds it for a search that waits in a queue. Treat every state that is not an end state as in progress. This enum is closed. */
export type CrustdataAgentSearchState = string;

/** The agent's verdict on one constraint for one row. */
export type CrustdataAgentVerdict = {
	constraint_id?: string | null;
	/** The verdict. This enum is closed. */
	assessment?: string | null;
	/** Why, in plain words. It is `""` when the evidence quotes a field that your account may not receive. */
	evidence?: string | null;
	/** The field paths that the evidence reads. */
	fields?: Array<string> | null;
};

/** A single bucket produced by a `group_by` aggregation. */
export type CrustdataAggregationBucket = {
	/** Bucket key value (the grouped field's value — integer, string, or array element). */
	key?: (string | number) | null;
	/** Number of job listings in this bucket. */
	count?: number | null;
	/** Company context for the bucket key. Returned only when grouping by `company.basic_info.company_id` or `company.basic_info.crustdata_company_id` (keys `company_name`, `company_website_domain`, `linkedin_id`) or by `company.basic_info.primary_domain` (keys `company_name`, `company_id`,… */
	metadata?: {
		/** Company name for the grouped company. */
		company_name?: string | null;
		/** Crustdata company identifier. Returned when grouping by `company.basic_info.primary_domain`. */
		company_id?: number | null;
		/** Primary web domain for the grouped company. Returned when grouping by a company id field. */
		company_website_domain?: string | null;
		/** Professional-network identifier for the grouped company. */
		linkedin_id?: string | null;
	} | null;
};

/** A single aggregation result. Shape depends on the aggregation `type`. */
export type CrustdataAggregationResponseItem = {
	/** Echoed aggregation type. */
	type?: string | null;
	/** Echoed field name (`null` for `count`). */
	field?: string | null;
	/** Total count matching the filter. Present only for `count` aggregations. */
	value?: number | null;
	/** Group buckets. Present only for `group_by` aggregations. Ordered by descending count. */
	buckets?: Array<CrustdataAggregationBucket> | null;
};

/** A company award (e.g., "Best Places to Work"). */
export type CrustdataAward = {
	/** Award name. */
	name?: string | null;
	/** Publication or organization that issued the award. */
	source?: string | null;
	/** Year the award was granted. */
	year?: string | null;
};

/** Current state of a batch job. `download_url` and `download_urls` appear only when `status` is `completed`; `error_message` appears only when the job has an error. A completed job with `result_count: 0` still includes a `download_url`. It points to an empty gzip file, so the download succeeds and… */
export type CrustdataBatchJobDetailResponse = {
	/** Unique ID of the batch job. */
	batch_id?: string | null;
	/** Job lifecycle status. Moves `pending` → `processing` → `completed` or `failed`. */
	status?: string | null;
	/** Entity type the job operates on. `company_v2024` is a legacy company enrichment entity that some jobs report. */
	entity?: string | null;
	/** Internal action name for the job. Live endpoints report `enrich_live` / `search_live`, and batch live job search reports `fetch`. The person contact enrichment, identify and verification endpoints report `contact_enrich`, `identify` and `verify`. */
	action?: string | null;
	/** Number of identifiers submitted. Search jobs always report `1` (the query). */
	identifier_count?: number | null;
	/** Number of records the job has produced so far. For completed jobs, this is the number of lines in the results file. */
	result_count?: number | null;
	/** Number of entities the job was asked to produce. */
	entities_requested?: number | null;
	/** Number of entities actually delivered. May be lower than `entities_requested` when some identifiers cannot be resolved; for search jobs it equals `result_count` and may exceed `entities_requested`. */
	entities_fulfilled?: number | null;
	/** Person contact enrichment jobs only, present once `status` is `completed`. For each contact field the job requested, the number of result rows with at least one value. The keys are the field names the job used: `contact.business_emails`, `contact.personal_emails`, and `contact.phone_numbers`, or… */
	fill_counts?: Record<string, number> | null;
	/** When the job was submitted (ISO 8601). */
	created_at?: string | null;
	/** When the job finished (ISO 8601). `null` while the job is still pending or processing. */
	completed_at?: string | null;
	/** Human-readable reason the job failed (for example, when the processing workflow could not be started). Present only when the job has an error. */
	error_message?: string | null;
	/** Pre-signed URL for the single merged results file (gzipped JSONL, one record per line). Present only for completed jobs. The real URL carries signed authentication query parameters (elided in the example) and stays valid for 5 days. */
	download_url?: string | null;
	/** Pre-signed URLs for the same data split into part files, useful for streaming very large result sets. Present only for completed jobs that wrote results. The real URLs carry signed authentication query parameters (elided in the example) and stay valid for 5 days. */
	download_urls?: Array<string> | null;
};

/** Paginated list of batch jobs for the authenticated account, most recent first. */
export type CrustdataBatchJobListResponse = {
	/** Batch jobs on this page. */
	jobs?: Array<CrustdataBatchJobSummary> | null;
	/** Batch ID to pass as `cursor` for the next page, or `null` when there are no more pages. */
	next_cursor?: string | null;
	/** Whether more jobs exist after this page. */
	has_more?: boolean | null;
};

/** One batch job in the list response. Carries the same fields as the job-status endpoint minus the download links — poll `GET /batch/{batch_id}` to obtain them. */
export type CrustdataBatchJobSummary = {
	/** Unique ID of the batch job. */
	batch_id?: string | null;
	/** Job lifecycle status. */
	status?: string | null;
	/** Entity type the job operates on. `company_v2024` is a legacy company enrichment entity that some jobs report. */
	entity?: string | null;
	/** Internal action name for the job. Live endpoints report `enrich_live` / `search_live`, and batch live job search reports `fetch`. The person contact enrichment, identify and verification endpoints report `contact_enrich`, `identify` and `verify`. */
	action?: string | null;
	/** Number of identifiers submitted. Search jobs always report `1` (the query). */
	identifier_count?: number | null;
	/** Number of records the job produced. */
	result_count?: number | null;
	/** Number of entities the job was asked to produce. */
	entities_requested?: number | null;
	/** Number of entities actually delivered. */
	entities_fulfilled?: number | null;
	/** For a completed person contact enrichment job, the same per-field counts as `fill_counts` on `GET /batch/{batch_id}`, keyed by the field names the job used. `null` for every other job. */
	fill_counts?: Record<string, number> | null;
	/** When the job was submitted (ISO 8601). */
	created_at?: string | null;
	/** When the job finished (ISO 8601). `null` while the job is still pending or processing. */
	completed_at?: string | null;
	/** Human-readable reason the job failed (for example, when the processing workflow could not be started). Present only when the job has an error. */
	error_message?: string | null;
};

/** Returned immediately when a batch job is accepted. No data is returned at submit time. Poll `status_url` for progress and download links. A submit that repeats an `Idempotency-Key` with the same request returns the first job instead, with `reused: true`. */
export type CrustdataBatchSubmitResponse = {
	/** Unique ID of the batch job. Use it to poll `GET /batch/{batch_id}`. */
	batch_id?: string | null;
	/** Job status. A new job is always `pending`. A repeat of an `Idempotency-Key` returns the current status of the first job. Live repeats returned `processing` and `completed`. The API source shows that a repeat can also return `pending` or `failed`. */
	status?: string | null;
	/** Entity type the job operates on. */
	entity?: string | null;
	/** Internal action name for the job. Live endpoints report `enrich_live` / `search_live`, and batch live job search reports `fetch`. The person contact enrichment, identify and verification endpoints report `contact_enrich`, `identify` and `verify`. */
	action?: string | null;
	/** Number of identifiers submitted. Search jobs always report `1` (the query). */
	identifier_count?: number | null;
	/** Number of entities the job was asked to produce. For enrich jobs this equals `identifier_count`; for search jobs it is `1` until results are known. */
	entities_requested?: number | null;
	/** Relative URL to poll for the job status (`GET /batch/{batch_id}`). */
	status_url?: string | null;
	/** `true` when the submit repeats an `Idempotency-Key` with the same request. The response is the first job, and the API started and charged nothing. A new job has no `reused` field. */
	reused?: boolean | null;
};

/** A comment on a post. Returned only when `comments` is requested in `fields` and `max_comments` is greater than 0. */
export type CrustdataComment = {
	/** Internal URN of the comment. */
	comment_urn?: string | null;
	/** Comment body text. */
	comment_text?: string | null;
	/** Direct link to the comment. */
	permalink?: string | null;
	/** ISO 8601 timestamp of when the comment was created. */
	created_at?: string | null;
	/** Reaction counts on the comment, keyed by reaction type. Empty when there are no reactions. */
	comment_reactions?: Record<string, number> | null;
	/** The profile that authored the comment. */
	commenter?: CrustdataActor | null;
};

/** Response with autocomplete suggestions for a company search field. */
export type CrustdataCompanyAutocompleteResponse = {
	suggestions?: Array<CrustdataCompanyAutocompleteSuggestion> | null;
};

/** A single autocomplete suggestion for a company search field value. */
export type CrustdataCompanyAutocompleteSuggestion = {
	/** The suggested field value */
	value?: string | null;
};

/** CEO information for the company, including approval rating and number of ratings. */
export type CrustdataCompanyCeo = {
	/** Display name of any CEO award (e.g., "Top CEOs"). */
	award_display_name?: string | null;
	/** Time period the CEO award applies to. */
	award_time_period?: string | null;
	/** URL of the CEO profile picture. */
	profile_picture_url?: string | null;
	/** CEO name or names (comma- or "and"-separated for co-CEOs). */
	name?: string | null;
	/** CEO title (e.g., "CEO", "Co-CEOs"). */
	title?: string | null;
	/** CEO approval rating expressed as a ratio between 0.0 and 1.0. */
	ceo_rating?: number | null;
	/** Number of CEO approval ratings collected. */
	ceo_ratings_count?: number | null;
};

/** Fully-enriched company profile with firmographics, headcount, funding, web traffic, employee reviews, people, news, and more. */
export type CrustdataCompanyEnrich = {
	crustdata_company_id?: number | null;
	metadata?: {
		growth_calculation_date?: string | null;
		/** Last refresh of the company record. */
		updated_at?: string | null;
		/** Last time the record was indexed. */
		indexed_at?: string | null;
	} | null;
	basic_info?: {
		crustdata_company_id?: number | null;
		name?: string | null;
		primary_domain?: string | null;
		all_domains?: Array<string> | null;
		website?: string | null;
		professional_network_url?: string | null;
		professional_network_id?: string | null;
		profile_name?: string | null;
		logo_permalink?: string | null;
		description?: string | null;
		company_type?: string | null;
		/** Company lifecycle in Crustdata's entity graph. `active` is a live company record; `deleted` is one Crustdata has retired. The person APIs return the same value as `company_status` on an employment record. */
		status?: string | null;
		year_founded?: number | null;
		employee_count_range?: string | null;
		markets?: Array<string> | null;
	} | null;
	revenue?: {
		estimated?: {
			lower_bound_usd?: number | null;
			upper_bound_usd?: number | null;
			timeseries?: Array<Record<string, CrustdataJsonValue>> | null;
		} | null;
		public_markets?: {
			ipo_date?: string | null;
			stock_symbols?: Array<string> | null;
			fiscal_year_end?: string | null;
		} | null;
		acquisition_status?: string | null;
	} | null;
	/** Employee footprint */
	headcount?: {
		total?: number | null;
		/** Country with the most employees, as an ISO-3 code such as USA. */
		largest_headcount_country?: string | null;
		timeseries?: Array<{
			date?: string | null;
			employee_count?: number | null;
		}> | null;
		/** Headcount growth percent by period. Keys are period aliases: `mom` (month-over-month), `qoq` (quarter-over-quarter), `six_months`, `yoy` (year-over-year), `two_years`. Values are percentage changes over the trailing window. <Note> `/company/search` returns the same growth data under different… */
		growth_percent?: Record<string, number | null> | null;
		/** Headcount absolute change by period. Keys are period aliases: `mom`, `qoq`, `six_months`, `yoy`, `two_years`. Values are absolute employee-count deltas over the trailing window. */
		growth_absolute?: Record<string, number | null> | null;
		by_role_absolute?: Record<string, number | null> | null;
		by_role_percent?: Record<string, number | null> | null;
		/** Headcount growth by role over 6 months, in percent, keyed by role. */
		by_role_growth_6m_pct?: Record<string, number | null> | null;
		/** Headcount growth by role year over year, in percent, keyed by role. */
		by_role_growth_yoy_pct?: Record<string, number | null> | null;
		by_region_absolute?: Record<string, number | null> | null;
		by_region_percent?: Record<string, number | null> | null;
		by_skill_absolute?: Record<string, number | null> | null;
		by_skill_percent?: Record<string, number | null> | null;
		/** Timeseries headcount broken down by function or geo region. Top-level keys are CURRENT_FUNCTION and GEO_REGION; each value is a map of name (e.g. "Engineering" or "United States") to a list of {date, employee_count} points. */
		by_function_timeseries?: {
			CURRENT_FUNCTION?: Record<
				string,
				Array<{
					date?: string | null;
					employee_count?: number | null;
				}>
			> | null;
			GEO_REGION?: Record<
				string,
				Array<{
					date?: string | null;
					employee_count?: number | null;
				}>
			> | null;
		} | null;
	} | null;
	software_reviews?: {
		review_count?: number | null;
		average_rating?: number | null;
		review_count_mom_pct?: number | null;
		review_count_qoq_pct?: number | null;
		review_count_yoy_pct?: number | null;
	} | null;
	funding?: {
		/** Whether the company is an investing entity, such as a VC firm, PE fund or accelerator. */
		is_investor?: boolean | null;
		/** Company contact email. */
		contact_email?: string | null;
		/** Company phone number. */
		phone_number?: string | null;
		total_investment_usd?: number | null;
		last_round_amount_usd?: number | null;
		last_fundraise_date?: string | null;
		last_round_type?: string | null;
		/** Number of funding rounds the company has raised. */
		num_funding_rounds?: number | null;
		/** Total raised across this firm's own fund closes. */
		funds_total_usd?: number | null;
		/** Number of fund closes this firm has run. */
		num_funds?: number | null;
		/** Date of the firm's most recent fund close. */
		last_fund_date?: string | null;
		/** Fund closes run by this firm, such as "Alpine Investors II". Distinct from `milestones`, which are the rounds the company raised. */
		funds?: Array<{
			date?: string | null;
			name?: string | null;
			amount_usd?: number | null;
			permalink?: string | null;
			num_investors?: number | null;
			/** Investors in the fund, with the same keys as `funding.investors_detailed`. */
			investors_detailed?: Array<Record<string, CrustdataJsonValue>> | null;
		}> | null;
		milestones?: Array<{
			date?: string | null;
			funding_date?: string | null;
			amount_usd?: number | null;
			/** Funding round type (e.g. seed, series_a, series_c). */
			round_type?: string | null;
			investors?: string | null;
			lead_investors?: string | null;
		}> | null;
		investors?: Array<string> | null;
		investors_detailed?: Array<{
			name?: string | null;
			uuid?: string | null;
			type?: string | null;
			categories?: Array<string> | null;
			/** Crunchbase permalink slug for the investor. */
			permalink?: string | null;
			/** Full Crunchbase profile URL for the investor. */
			crunchbase_profile_url?: string | null;
		}> | null;
		acquisitions?: Array<{
			acquiree_company_id?: number | null;
			acquiree_company_name?: string | null;
			acquiree_crunchbase_url?: string | null;
			acquirer_company_id?: number | null;
			acquirer_company_name?: string | null;
			acquirer_crunchbase_url?: string | null;
			announced_on_date?: string | null;
			transaction_text?: string | null;
		}> | null;
		acquired_by?: Array<{
			name?: string | null;
			crustdata_company_id?: number | null;
			date?: string | null;
			amount_usd?: number | null;
		}> | null;
	} | null;
	hiring?: {
		recent_titles_csv?: string | null;
		openings_count?: number | null;
		/** Open-jobs growth by period. Keys are period aliases: `mom` (month-over-month), `qoq` (quarter-over-quarter), `yoy` (year-over-year). Values are fractions, so `0.3` is 30% growth. */
		openings_growth_percent?: Record<string, number | null> | null;
		/** Quarter-over-quarter open-jobs growth per job function. Keys are function names: `Accounting`, `Art and Design`, `Business Development`, `Engineering`, `Finance`, `Human Resource`, `Information Technology`, `Marketing`, `Media and Communication`, `Operations`, `Research`, `Sales`, `Product… */
		by_function_qoq_pct?: Record<string, number | null> | null;
		/** Six-month open-jobs growth per job function. Keys are function names: `Accounting`, `Art and Design`, `Business Development`, `Engineering`, `Finance`, `Human Resource`, `Information Technology`, `Marketing`, `Media and Communication`, `Operations`, `Research`, `Sales`, `Product Management`.… */
		by_function_6m_pct?: Record<string, number | null> | null;
		open_jobs_timeseries?: Array<{
			date?: string | null;
			open_jobs?: number | null;
		}> | null;
		recent_openings?: Array<{
			title?: string | null;
			/** Job posting URL. */
			url?: string | null;
			number_of_openings?: number | null;
			/** Job category / function (e.g. Sales, Engineering). */
			category?: string | null;
			description?: string | null;
			date_added?: string | null;
			date_updated?: string | null;
			/** Free-form location string from the job posting. */
			location_text?: string | null;
		}> | null;
	} | null;
	/** Per-domain traffic metrics keyed by domain name. */
	web_traffic?: {
		/** Dict keyed by domain name, each value is a traffic metrics object. */
		domain_traffic?: Record<
			string,
			{
				/** Domain name these metrics correspond to. */
				domain?: string | null;
				monthly_visitors?: number | null;
				mom_pct?: number | null;
				qoq_pct?: number | null;
				source_search_pct?: number | null;
				source_direct_pct?: number | null;
				source_social_pct?: number | null;
				source_paid_referral_pct?: number | null;
				source_referral_pct?: number | null;
				monthly_visitors_timeseries?: Array<{
					date?: string | null;
					monthly_visitors?: number | null;
				}> | null;
				source_search_pct_timeseries?: Array<{
					date?: string | null;
					traffic_source_search_pct?: number | null;
				}> | null;
				source_direct_pct_timeseries?: Array<{
					date?: string | null;
					traffic_source_direct_pct?: number | null;
				}> | null;
				source_social_pct_timeseries?: Array<{
					date?: string | null;
					traffic_source_social_pct?: number | null;
				}> | null;
				source_paid_referral_pct_timeseries?: Array<{
					date?: string | null;
					traffic_source_paid_referral_pct?: number | null;
				}> | null;
				source_referral_pct_timeseries?: Array<{
					date?: string | null;
					traffic_source_referral_pct?: number | null;
				}> | null;
			}
		> | null;
	} | null;
	/** SEO and paid-search traffic metrics */
	seo?: {
		total_organic_results?: number | null;
		average_seo_organic_rank?: number | null;
		monthly_google_ads_budget?: number | null;
		monthly_paid_clicks?: number | null;
		monthly_organic_clicks?: number | null;
		monthly_organic_value?: number | null;
		average_ad_rank?: number | null;
		total_ads_purchased?: number | null;
		lost_ranked_seo_keywords?: number | null;
		gained_ranked_seo_keywords?: number | null;
		newly_ranked_seo_keywords?: number | null;
	} | null;
	/** Competitor domains aggregated from SEO and market intelligence signals */
	competitors?: {
		/** All competitor domains from companies_competitors table */
		all_domains?: Array<string> | null;
		/** Paid-search competitors from data_lab_spyfu_web_traffic */
		paid_seo?: Array<string> | null;
		/** Organic SEO competitors from data_lab_spyfu_web_traffic */
		organic_seo?: Array<string> | null;
	} | null;
	/** Other (non-employee) reviews bucket. May be null when not populated. */
	reviews?: {
		other?: Array<{
			source?: string | null;
			rating?: number | null;
			body?: string | null;
			reviewer_name?: string | null;
			url?: string | null;
			created_at?: string | null;
		}> | null;
	} | null;
	/** Employee review and rating metrics. */
	employee_reviews?: {
		/** Overall company rating with star distribution */
		overall_rating?: {
			rating?: number | null;
			total_count?: number | null;
			rating_1_count?: number | null;
			rating_2_count?: number | null;
			rating_3_count?: number | null;
			rating_4_count?: number | null;
			rating_5_count?: number | null;
		} | null;
		/** CEO information including approval rating */
		company_ceo?: {
			/** CEO approval rating percentage */
			ceo_rating?: number | null;
		} | null;
		/** Primary industry classification */
		primary_industry?: {
			name?: string | null;
			sector_name?: string | null;
		} | null;
		culture_and_values_rating?: number | null;
		diversity_and_inclusion_rating?: number | null;
		work_life_balance_rating?: number | null;
		senior_management_rating?: number | null;
		compensation_and_benefits_rating?: number | null;
		career_opportunities_rating?: number | null;
		recommend_to_friend_rating?: number | null;
		/** Business outlook rating */
		business_outlook_rating?: number | null;
		office_locations?: Array<{
			city_name?: string | null;
			city_long_name?: string | null;
			state?: string | null;
			country?: string | null;
			continent_name?: string | null;
			address_line1?: string | null;
			address_line2?: string | null;
			zip_code?: string | null;
			latitude?: number | null;
			longitude?: number | null;
		}> | null;
		awards?: Array<{
			name?: string | null;
			source?: string | null;
			year?: string | null;
		}> | null;
		metadata?: {
			last_scraped_at?: string | null;
			rating_as_of_date?: string | null;
		} | null;
	} | null;
	people?: {
		decision_makers?: Array<CrustdataPersonProfile> | null;
		founders?: Array<CrustdataPersonProfile> | null;
		cxos?: Array<CrustdataPersonProfile> | null;
	} | null;
	locations?: {
		country?: string | null;
		headquarters?: string | null;
		/** HQ street address (e.g. "510 Townsend St.") */
		street_address?: string | null;
		/** Geocoded HQ city, such as "San Francisco". `null` when the address is not geocoded. */
		city?: string | null;
		state?: string | null;
		all_office_addresses?: Array<string> | null;
	} | null;
	social_profiles?: {
		crunchbase?: {
			url?: string | null;
			uuid?: string | null;
		} | null;
		twitter_url?: string | null;
		/** Profile URL for the company. Same value also surfaced at basic_info.professional_network_url. */
		professional_network?: string | null;
	} | null;
	taxonomy?: {
		professional_network_specialities?: Array<string> | null;
		professional_network_industry?: string | null;
		professional_network_industries?: Array<string> | null;
		categories?: Array<string> | null;
		/** Primary NAICS classification. Same shape as the `/company/search` field of the same name. */
		primary_naics_detail?: {
			/** Six-digit NAICS code, for example "541511". */
			naics_code?: string | null;
			/** NAICS sector, the two-digit level. */
			sector?: string | null;
			/** NAICS sub-sector, the three-digit level. */
			sub_sector?: string | null;
			/** NAICS industry group, the four-digit level. */
			industry_group?: string | null;
			/** NAICS industry title, the six-digit level. */
			industry?: string | null;
			/** NAICS edition year the code belongs to. */
			year?: number | null;
		} | null;
		/** SIC codes assigned to the company, one entry per code. Same shape as the `/company/search` field of the same name. */
		sic_detail_list?: Array<{
			/** Four-digit SIC code, for example "7372". */
			sic_code?: string | null;
			/** SIC industry title for the code. */
			industry?: string | null;
			/** SIC edition year the code belongs to. */
			year?: number | null;
		}> | null;
	} | null;
	news?: Array<{
		/** Source of the article (crunchbase or google_news) */
		source?: string | null;
		/** URL of the news article */
		article_url?: string | null;
		/** Title of the news article */
		article_title?: string | null;
		/** Name of the publisher */
		article_publisher_name?: string | null;
		/** Date the article was published */
		article_publish_date?: string | null;
		/** Domain of the publisher (only available for google_news source) */
		publisher_domain?: string | null;
		/** Confidence score for the article-company relationship (only available for google_news source, minimum 0.79) */
		confidence_score?: number | null;
	}> | null;
	followers?: {
		count?: number | null;
		mom_percent?: number | null;
		qoq_percent?: number | null;
		six_months_growth_percent?: number | null;
		yoy_percent?: number | null;
		timeseries?: Array<{
			date?: string | null;
			follower_count?: number | null;
		}> | null;
	} | null;
	/** Product-launch data including launches, makers, and reviews. */
	public_launches?: {
		slug?: string | null;
		company_name?: string | null;
		company_website_url?: string | null;
		angel_list_url?: string | null;
		facebook_url?: string | null;
		instagram_url?: string | null;
		github_url?: string | null;
		twitter_url?: string | null;
		threads_url?: string | null;
		linkedin_url?: string | null;
		producthunt_url?: string | null;
		description?: string | null;
		rating?: number | null;
		num_upvotes?: number | null;
		num_reviews?: number | null;
		num_followers?: number | null;
		last_updated?: string | null;
		/** ProductHunt category labels (plain strings). */
		categories?: Array<string> | null;
		makers?: Array<{
			username?: string | null;
			name?: string | null;
			headline?: string | null;
			about?: string | null;
			num_badges?: number | null;
			num_votes?: number | null;
			website_urls?: Array<string> | null;
			/** Unix epoch seconds */
			last_updated?: number | null;
		}> | null;
		reviews?: Array<{
			review_id?: number | null;
			user?: {
				username?: string | null;
				name?: string | null;
				headline?: string | null;
				about?: string | null;
				num_badges?: number | null;
				num_votes?: number | null;
				website_urls?: Array<string> | null;
				last_updated?: number | null;
			} | null;
			content?: string | null;
			/** Unix epoch seconds */
			posted_at?: number | null;
			num_upvotes?: number | null;
			num_replies?: number | null;
			/** Unix epoch seconds */
			last_updated?: number | null;
		}> | null;
		launches?: Array<{
			launch_id?: number | null;
			slug?: string | null;
			name?: string | null;
			tagline?: string | null;
			description?: string | null;
			/** Unix epoch seconds */
			launched_at?: number | null;
			num_upvotes?: number | null;
			num_comments?: number | null;
			day_rank?: number | null;
			week_rank?: number | null;
			month_rank?: number | null;
			year_rank?: number | null;
			golden_kitty_award?: number | null;
			/** Unix epoch seconds */
			last_updated?: number | null;
		}> | null;
	} | null;
	/** Market-intelligence data including products and reviews. */
	market_intel?: {
		slug?: string | null;
		company_name?: string | null;
		company_website_url?: string | null;
		description?: string | null;
		/** Year the company was founded. */
		year_founded?: number | null;
		head_office_city?: string | null;
		head_office_country?: string | null;
		num_employees_min?: number | null;
		num_employees_max?: number | null;
		products?: Array<{
			slug?: string | null;
			name?: string | null;
			category?: string | null;
			competitors?: Array<string> | null;
			/** Unix epoch seconds */
			last_updated?: number | null;
		}> | null;
		reviews?: Array<{
			review_id?: number | null;
			headline?: string | null;
			summary?: string | null;
			overall_rating?: number | null;
			num_upvotes?: number | null;
			num_downvotes?: number | null;
			liked_summary?: string | null;
			disliked_summary?: string | null;
			/** Stringified list of purchase reasons. */
			purchase_reasons?: string | null;
			/** Stringified list of key decision factors. */
			key_decision_factors?: string | null;
			/** Stringified list of competitors considered. */
			competitors_considered?: string | null;
			evaluation_and_contracting_rating?: number | null;
			integration_and_deployment_rating?: number | null;
			service_and_support_rating?: number | null;
			product_capabilities_rating?: number | null;
			deployment_architecture?: string | null;
			deployment_countries?: string | null;
			reviewer_title?: string | null;
			reviewer_function?: string | null;
			reviewer_industry?: string | null;
			reviewer_company_size?: string | null;
			/** Unix epoch seconds */
			submitted_at?: number | null;
			/** Unix epoch seconds */
			last_updated?: number | null;
		}> | null;
	} | null;
	/** Technology stack detected for the company. Returned only when explicitly requested via `fields`; billed as an add-on per company returned with data. */
	technographics?: {
		/** True count of detected technologies (technologies[] is capped, total_technologies is not) */
		total_technologies?: number | null;
		/** Up to 25 technology names, ordered by detection confidence */
		top_technologies?: Array<string> | null;
		/** Detected technologies ordered by detection confidence, capped at 500 entries */
		technologies?: Array<{
			name?: string | null;
			/** Detection sources for this technology (web signals, job posting) */
			sources?: Array<string> | null;
			/** Number of the company's job postings the technology was detected in; null when there is no job-posting evidence */
			posting_count?: number | null;
			/** Catalog categories for the technology, strongest first */
			categories?: Array<{
				category_slug?: string | null;
				super_slug?: string | null;
				score?: number | null;
			}> | null;
			/** Catalog description of the technology */
			description?: string | null;
			/** Detection evidence entries; url/title/posted_at are populated for job-posting evidence only */
			evidence?: Array<{
				source?: string | null;
				posting_id?: string | null;
				confidence?: number | null;
				url?: string | null;
				title?: string | null;
				posted_at?: string | null;
			}> | null;
		}> | null;
		/** Timestamp of the last technographics refresh for the company. */
		updated_at?: string | null;
	} | null;
	/** Up to the 10 most recent posts authored by this company, newest first. Plain reshares of someone else's post are excluded; quote posts are included. Never returned by default: request it explicitly in `fields`. */
	social_posts?: Array<CrustdataCompanySocialPost> | null;
};

/** Top-level array returned by /company/enrich with one entry per submitted identifier. */
export type CrustdataCompanyEnrichResponse = Array<CrustdataEnrichResult>;

/** Basic company fields returned inside identify matches. */
export type CrustdataCompanyIdentify = {
	crustdata_company_id?: number | null;
	basic_info?: {
		crustdata_company_id?: number | null;
		name?: string | null;
		primary_domain?: string | null;
		all_domains?: Array<string> | null;
		website?: string | null;
		professional_network_url?: string | null;
		professional_network_id?: string | null;
		profile_name?: string | null;
		logo_permalink?: string | null;
		description?: string | null;
		company_type?: string | null;
		year_founded?: number | null;
		employee_count_range?: string | null;
		markets?: Array<string> | null;
		industries?: Array<string> | null;
	} | null;
	/** Gated: the API returns it only to accounts with access to the `headcount` group. */
	headcount?: {
		total?: number | null;
	} | null;
	/** Gated: the API returns it only to accounts with access to the `locations` group. */
	locations?: {
		country?: string | null;
		headquarters?: string | null;
	} | null;
	/** Always `null` on identify. The profile URL is at `basic_info.professional_network_url`. */
	social_profiles?: Record<string, CrustdataJsonValue> | null;
};

/** Top-level array returned by /company/identify with one entry per submitted identifier. */
export type CrustdataCompanyIdentifyResponse = Array<CrustdataIdentifyResult>;

/** A company profile returned by the /company/search endpoint. Only indexed fields are populated. */
export type CrustdataCompanySearch = {
	crustdata_company_id?: number | null;
	metadata?: {
		growth_calculation_date?: string | null;
		/** Last refresh of the company record. */
		updated_at?: string | null;
		/** Last time the record was indexed. */
		indexed_at?: string | null;
	} | null;
	basic_info?: {
		crustdata_company_id?: number | null;
		name?: string | null;
		primary_domain?: string | null;
		all_domains?: Array<string> | null;
		website?: string | null;
		professional_network_url?: string | null;
		professional_network_id?: string | null;
		profile_name?: string | null;
		logo_permalink?: string | null;
		description?: string | null;
		company_type?: string | null;
		/** Company lifecycle in Crustdata's entity graph. `active` is a live company record; `deleted` is one Crustdata has retired. The person APIs return the same value as `company_status` on an employment record. */
		status?: string | null;
		year_founded?: number | null;
		employee_count_range?: string | null;
		markets?: Array<string> | null;
	} | null;
	revenue?: {
		estimated?: {
			lower_bound_usd?: number | null;
			upper_bound_usd?: number | null;
		} | null;
		public_markets?: {
			ipo_date?: string | null;
			stock_symbols?: Array<string> | null;
			fiscal_year_end?: string | null;
		} | null;
		acquisition_status?: string | null;
	} | null;
	/** Employee footprint */
	headcount?: {
		total?: number | null;
		/** Country with the most employees, as an ISO-3 code such as USA. */
		largest_headcount_country?: string | null;
		/** Headcount growth percent by period. Keys are period suffixes (`1m`, `3m`, `6m`, `12m`); values are percentage changes over the trailing window. Each period is also filterable via `headcount.growth_percent.{period}` on `/company/search`. */
		growth_percent?: Record<string, number | null> | null;
		/** Headcount absolute change by period. Keys are period suffixes (`1m`, `3m`, `6m`, `12m`); values are absolute employee-count deltas over the trailing window. Each period is also filterable via `headcount.growth_absolute.{period}` on `/company/search`. */
		growth_absolute?: Record<string, number | null> | null;
	} | null;
	software_reviews?: {
		review_count?: number | null;
		average_rating?: number | null;
		review_count_mom_pct?: number | null;
		review_count_qoq_pct?: number | null;
		review_count_yoy_pct?: number | null;
	} | null;
	funding?: {
		/** Whether the company is an investing entity, such as a VC firm, PE fund or accelerator. */
		is_investor?: boolean | null;
		/** Company contact email. */
		contact_email?: string | null;
		/** Company phone number. */
		phone_number?: string | null;
		total_investment_usd?: number | null;
		last_round_amount_usd?: number | null;
		last_fundraise_date?: string | null;
		last_round_type?: string | null;
		investors?: Array<string> | null;
	} | null;
	hiring?: {
		openings_count?: number | null;
		openings_growth_percent?: Record<string, number | null> | null;
		by_function_qoq_pct?: Record<string, number | null> | null;
		by_function_6m_pct?: Record<string, number | null> | null;
	} | null;
	locations?: {
		/** Headquarters country as a full country name. Filter with the name or an ISO 3166-1 alpha-3 code, such as `USA`. Both forms return the same companies. */
		country?: string | null;
		headquarters?: string | null;
		/** HQ address as one "street, city, state, country" string. */
		street_address?: string | null;
		/** Geocoded HQ city, such as "San Francisco". The same normalized value the `locations.city` filter matches. */
		city?: string | null;
		state?: string | null;
		all_office_addresses?: Array<string> | null;
	} | null;
	/** Up to 25 map places for the company. Returned only when `fields` names `maps`. A premium group. */
	maps?: {
		locations?: Array<{
			formatted_address?: string | null;
			street_address?: string | null;
			city?: string | null;
			state?: string | null;
			state_code?: string | null;
			country?: string | null;
			country_code?: string | null;
			postal_code?: string | null;
			timezone?: string | null;
		}> | null;
	} | null;
	social_profiles?: {
		crunchbase?: {
			url?: string | null;
			uuid?: string | null;
		} | null;
		twitter_url?: string | null;
		/** Profile URL for the company. Same value also surfaced at basic_info.professional_network_url. */
		professional_network?: string | null;
	} | null;
	taxonomy?: {
		professional_network_specialities?: Array<string> | null;
		professional_network_industry?: string | null;
		professional_network_industries?: Array<string> | null;
		categories?: Array<string> | null;
		/** Primary NAICS classification: the six-digit code and the sector, sub-sector, and industry-group levels above it. `null` when the company has no NAICS code. Every leaf is also a filter path under `taxonomy.primary_naics_detail.*`. Returned as part of the `taxonomy` group at no extra charge. */
		primary_naics_detail?: {
			/** Six-digit NAICS code, for example "541511". */
			naics_code?: string | null;
			/** NAICS sector, the two-digit level. */
			sector?: string | null;
			/** NAICS sub-sector, the three-digit level. */
			sub_sector?: string | null;
			/** NAICS industry group, the four-digit level. */
			industry_group?: string | null;
			/** NAICS industry title, the six-digit level. */
			industry?: string | null;
			/** NAICS edition year the code belongs to. Filterable, not sortable. */
			year?: number | null;
		} | null;
		/** SIC codes assigned to the company, one entry per code. `null` when the company has none. Every leaf is also a filter path under `taxonomy.sic_detail_list.*`. Two `sic_code` conditions under `and` match a company whose list holds both codes. Returned as part of the `taxonomy` group at no extra… */
		sic_detail_list?: Array<{
			/** Four-digit SIC code, for example "7372". */
			sic_code?: string | null;
			/** SIC industry title for the code. */
			industry?: string | null;
			/** SIC edition year the code belongs to. Filterable, not sortable. */
			year?: number | null;
		}> | null;
	} | null;
	followers?: {
		count?: number | null;
		mom_percent?: number | null;
		qoq_percent?: number | null;
		six_months_growth_percent?: number | null;
		yoy_percent?: number | null;
	} | null;
};

/** A company profile from realtime search, in nested dataset format matching company/search and company/enrich */
export type CrustdataCompanySearchRealtimeProfile = {
	basic_info?: {
		name?: string | null;
		professional_network_url?: string | null;
		professional_network_id?: string | null;
		/** The company's full website URL, the same value as `website`. Not a bare domain. */
		primary_domain?: string | null;
		website?: string | null;
		description?: string | null;
		company_type?: string | null;
		year_founded?: number | null;
		employee_count_range?: string | null;
		logo_permalink?: string | null;
		/** The company's specialities, the free-text tags on its profile. The industry is in `taxonomy.professional_network_industry`. */
		industries?: Array<string> | null;
	} | null;
	headcount?: {
		total?: number | null;
	} | null;
	taxonomy?: {
		professional_network_industry?: string | null;
	} | null;
	locations?: {
		country?: string | null;
		city?: string | null;
		state?: string | null;
		headquarters?: string | null;
	} | null;
	revenue?: {
		estimated?: {
			lower_bound_usd?: number | null;
			upper_bound_usd?: number | null;
		} | null;
	} | null;
	people?: {
		decision_makers_count?: string | null;
	} | null;
};

/** Response from the live company search endpoint (25 results per page). */
export type CrustdataCompanySearchRealtimeResponse = {
	/** List of company profiles found */
	companies?: Array<CrustdataCompanySearchRealtimeProfile> | null;
	/** Total number of companies available based on the search */
	total_display_count?: string | null;
};

/** Paginated response from the /company/search endpoint. */
export type CrustdataCompanySearchResponse = {
	companies?: Array<CrustdataCompanySearch> | null;
	/** Pass as cursor to continue. A ranked page can be short or empty with a non-null cursor; continue until null. */
	next_cursor?: string | null;
	/** Always null for ranked search. Filter-only totals may also be unavailable. */
	total_count?: number | null;
};

/** A single post authored by the enriched company. */
export type CrustdataCompanySocialPost = {
	/** Public URL of the post. */
	share_url?: string | null;
	/** Post text content. */
	text?: string | null;
	/** When the post was published. */
	date_posted?: string | null;
	/** Post type. Quote posts are returned as `repost_quote`. */
	post_type?: string | null;
	/** True when the post contains a video. */
	has_video?: boolean | null;
	hyperlinks?: CrustdataSocialPostHyperlinks | null;
	/** Hashtags used in the post. */
	hashtags?: Array<string> | null;
	engagement?: CrustdataSocialPostEngagement | null;
};

/** The outcome of one channel's delivery attempt. */
export type CrustdataDeliveryAttempt = {
	/** The channel type the attempt used. */
	type?: string | null;
	/** Where it was delivered. */
	endpoint?: string | null;
	/** Status your receiver answered with. `null` if the request never completed. */
	http_status?: number | null;
	/** True when `http_status` was 2xx. */
	ok?: boolean | null;
	/** Your receiver's response body, truncated to 500 characters. */
	response?: string | null;
};

/** One dated snapshot of account metrics. */
export type CrustdataDevPlatformAccountMetric = {
	/** Snapshot date. */
	as_of_date?: string | null;
	/** Followers on the snapshot date. */
	followers_count?: number | null;
	/** Accounts followed on the snapshot date. */
	following_count?: number | null;
	/** Public repositories owned on the snapshot date. */
	public_repo_count?: number | null;
};

/** A handle or URL the profile owner has declared on their account (for example a personal website or linked social account). */
export type CrustdataDevPlatformDeclaredHandle = {
	/** Provider or kind of the declared handle (for example `website`, `x`, `bluesky`). */
	provider?: string | null;
	/** URL for the declared handle. */
	url?: string | null;
	/** Timestamp when the declared handle was first recorded. */
	created_at?: string | null;
	/** Timestamp when the declared handle was last updated. */
	last_updated?: string | null;
};

/** Dev platform profiles linked to a Crustdata person. */
export type CrustdataDevPlatformEnrichResponse = {
	/** Crustdata person ID the profiles are linked to. `null` when the profile is not linked to a Crustdata person, for example an organization account. */
	crustdata_person_id?: number | null;
	/** Ordered dev platform profile records for the person. `null` when no profiles are available. */
	dev_platform_profiles?: Array<CrustdataDevPlatformProfile> | null;
};

/** A public organization membership for a dev platform user account. */
export type CrustdataDevPlatformOrgMembership = {
	/** Crustdata-internal organization ID. */
	organization_id?: number | null;
	/** GitHub-assigned numeric organization ID. */
	organization_github_id?: number | null;
	/** GitHub organization login (the `facebook` in `github.com/facebook`). */
	organization_login?: string | null;
	/** Timestamp when the membership was first recorded. */
	created_at?: string | null;
	/** Timestamp when the membership was last updated. */
	last_updated?: string | null;
};

/** One dev platform profile linked to the person. */
export type CrustdataDevPlatformProfile = {
	/** Type of dev platform account. `User` for a user account, `Organization` for an organization account. */
	account_type?: string | null;
	/** Canonical profile URL for the account (for example `https://github.com/dvdhsu`). */
	profile_url?: string | null;
	/** Display name shown on the profile. */
	name?: string | null;
	/** Public email listed on the profile, if any. */
	email?: string | null;
	/** Location information declared on the profile. */
	location?: CrustdataDevPlatformProfileLocation | null;
	/** Raw free-text company string from the profile (for example `Linux Foundation`). */
	company_text?: string | null;
	/** Free-text bio shown on the profile. */
	bio?: string | null;
	/** Website URL declared on the profile. */
	website_url?: string | null;
	/** URL of the profile picture. */
	profile_picture_url?: string | null;
	/** Whether the profile has opted in to hireable status on GitHub. */
	is_hireable?: boolean | null;
	/** Whether the profile is a GitHub site administrator. */
	is_site_admin?: boolean | null;
	/** Confidence that this profile belongs to the person, between 0 and 1. */
	confidence_score?: number | null;
	/** Number of public repositories on the account. */
	public_repo_count?: number | null;
	/** Number of followers. */
	followers?: number | null;
	/** Number of accounts this profile follows. */
	following?: number | null;
	/** The account's top 25 most recently pushed owned repositories. `null` when no repository data is available. */
	repos?: Array<CrustdataDevPlatformRepo> | null;
	/** Number of owned repositories tracked for the account. */
	total_repos?: number | null;
	/** Total stars across all owned repositories. */
	total_stars?: number | null;
	/** Stars on the account's most-starred owned repository. */
	max_stars?: number | null;
	/** Median stars across owned repositories. */
	median_stars?: number | null;
	/** Primary languages across all owned repositories. */
	all_languages?: Array<string> | null;
	/** Topic tags across all owned repositories. */
	all_topics?: Array<string> | null;
	/** Historical account-level metric snapshots. */
	metrics_timeseries?: Array<CrustdataDevPlatformAccountMetric> | null;
	/** Other social or web handles declared on the profile (for example a linked website or X account). */
	declared_handles?: Array<CrustdataDevPlatformDeclaredHandle> | null;
	/** Organizations this user account is a public member of. `null` when no memberships are available. */
	org_memberships?: Array<CrustdataDevPlatformOrgMembership> | null;
	/** Timestamp when this profile record was last refreshed in Crustdata's store. */
	updated_at?: string | null;
	/** Record-level metadata about the profile. */
	metadata?: CrustdataDevPlatformProfileMetadata | null;
};

/** Location fields declared on a dev platform profile. */
export type CrustdataDevPlatformProfileLocation = {
	/** Raw free-text location string from the profile (for example `Palo Alto, CA`). */
	raw?: string | null;
};

/** Record-level metadata about a dev platform profile. */
export type CrustdataDevPlatformProfileMetadata = {
	/** Timestamp when the account was created on the dev platform. */
	created_at?: string | null;
	/** Timestamp when profile data was last retrieved from the web. */
	last_scraped_source?: string | null;
	/** Timestamp when the profile record was last updated in Crustdata. */
	last_updated?: string | null;
};

/** One owned repository on the dev platform account. Every field is nullable. */
export type CrustdataDevPlatformRepo = {
	/** `owner/repo` slug (for example `sindresorhus/got`). */
	full_name?: string | null;
	/** Owning account login. */
	owner?: string | null;
	/** Whether the repository is a fork. */
	is_fork?: boolean | null;
	/** Repository description. */
	description?: string | null;
	/** Homepage URL declared on the repository. */
	homepage?: string | null;
	/** Primary language of the repository. */
	primary_language?: string | null;
	/** Topic tags on the repository. */
	topics?: Array<string> | null;
	/** License key (for example `mit`). */
	license_key?: string | null;
	/** Human-readable license name. */
	license_name?: string | null;
	/** Whether the repository is archived. */
	archived?: boolean | null;
	/** Whether the repository is disabled. */
	disabled?: boolean | null;
	/** Whether the repository is a template. */
	is_template?: boolean | null;
	/** Whether issues are enabled. */
	has_issues?: boolean | null;
	/** Whether projects are enabled. */
	has_projects?: boolean | null;
	/** Whether the wiki is enabled. */
	has_wiki?: boolean | null;
	/** Star count. */
	stars?: number | null;
	/** Fork count. */
	forks_count?: number | null;
	/** Open issue count. */
	open_issues_count?: number | null;
	/** Repository size in kilobytes. */
	size?: number | null;
	/** When the repository was created on the dev platform. */
	github_created_at?: string | null;
	/** When repository metadata last changed on the dev platform. */
	github_updated_at?: string | null;
	/** When code was last pushed to the repository. */
	github_pushed_at?: string | null;
	/** Historical repository-level metric snapshots. */
	metrics_timeseries?: Array<CrustdataDevPlatformRepoMetric> | null;
};

/** One dated snapshot of repository metrics. */
export type CrustdataDevPlatformRepoMetric = {
	/** Snapshot date. */
	as_of_date?: string | null;
	/** Stars on the snapshot date. */
	stargazers_count?: number | null;
	/** Forks on the snapshot date. */
	forks_count?: number | null;
	/** Open issues on the snapshot date. */
	open_issues_count?: number | null;
	/** Repository size in kilobytes on the snapshot date. */
	size?: number | null;
};

/** Discovery payload. Records that newly matched the filter arrive under `added`. */
export type CrustdataDiscoveryResults = {
	/** The newly matching records, each in the dataset's own record shape projected to the watch's `fields`. A person or company record is the enrich shape; a job record carries `job_details`, `company`, `location`, and `metadata`. */
	added?: Array<Record<string, CrustdataJsonValue>> | null;
};

/** A discovery watch, as returned by create, get, list, and update. */
export type CrustdataDiscoveryWatch = {
	/** The watch's id. Use it on every management and run-history path. */
	id?: number | null;
	kind?: string | null;
	dataset?: string | null;
	api_version?: string | null;
	/** Version of the stored config shape. */
	config_version?: string | null;
	/** Lifecycle state. `suspended` is set by the system, most often for an insufficient balance, and blocks status changes until it is resolved. */
	status?: string | null;
	/** The saved filter, as sent at creation. `null` on a realtime watch, which does not take one. */
	filters?: (CrustdataFilterCondition | CrustdataFilterConditionGroup) | null;
	/** The tree the live search is asked for, as sent at creation. `null` on an ordinary index-tier watch. */
	realtime_filters?:
		| (CrustdataFilterCondition | CrustdataFilterConditionGroup)
		| null;
	/** The saved narrowing blocks, as sent at creation. `null` on an index-tier watch and on a realtime watch that narrows on nothing. */
	narrowing_filters?: Record<
		string,
		CrustdataFilterCondition | CrustdataFilterConditionGroup
	> | null;
	on?: Array<string> | null;
	sorts?: Array<CrustdataSortSpec> | null;
	fields?: Array<string> | null;
	config?: CrustdataDiscoveryWatchConfig | null;
	/** The configured channels. A stored channel secret is never returned. */
	notifications?: Array<CrustdataNotificationChannel> | null;
	created_at?: string | null;
	/** When the watch last ran. `null` until the baseline run completes. */
	last_run_at?: string | null;
	/** All-time count of records this watch has delivered. */
	notifications_count?: number | null;
	/** All-time credits this watch has spent. */
	credits_consumed?: number | null;
	/** What this watch costs from now on, unlike `credits_consumed`, which is history. The rate is the account's negotiated rate when it has one, else the list rate. `{}` when the account's rate cannot be read. */
	credits?: {
		/** Credits per delivered record (discovery) or per change found (entity). */
		per_notification?: number | null;
	} | null;
	/** When this watch last delivered anything. */
	last_notified_at?: string | null;
};

/** Schedule and per-run caps for a discovery watch. */
export type CrustdataDiscoveryWatchConfig = {
	trigger?: CrustdataWatchTrigger | null;
	/** Run each search against a live search rather than the Crustdata index, so the watch finds records as they appear on the web. Requires `realtime_filters`, and puts the watch on the 1-day SLA. Four things change when this is `true`. `filters` is refused, and `narrowing_filters` is what narrows the… */
	is_realtime?: boolean | null;
	/** Most records to deliver in one run. The first, baseline run is always capped at 5 regardless of this value. A value above 1000 requires `config.payload_delivery_type` of `link`. Inline delivery posts its chunks one after another, so it stops at 1000 records per run, while a link run is always… */
	max_results_per_run?: number | null;
	/** Hour of day, in UTC, to prefer for the run. */
	preferred_hour?: number | null;
	/** Auto-expire date, `YYYY-MM-DD`. The watch stops running after it. */
	expires_at?: string | null;
	/** Where the run's records travel. `inline` puts them in the notification body under `results`, split across several requests when a run is large. `link` leaves the body carrying no records at all and adds `metadata.payload_delivery`, a pre-signed S3 URL for one NDJSON file holding every record of… */
	payload_delivery_type?: string | null;
};

/** What a discovery watch would match right now. `can_create` is stated rather than implied by an empty `error`, so a caller does not have to infer validity from an absence. */
export type CrustdataDiscoveryWatchPreview = {
	/** Whether this body would be accepted by a create. Every check a create runs has already run, so `true` means the create will pass and `false` names the reason in `error`. */
	can_create?: boolean | null;
	/** How many records match right now. The first run marks this whole set seen — permanently — and delivers at most 5 of it, so a broad filter spends its backlog on run one. Narrow it before arming rather than after. `null` when the index could not be reached. */
	count?: number | null;
	/** Up to three matching records, each cut to the identity a delivered notification keeps. */
	sample?: Array<Record<string, CrustdataJsonValue>> | null;
	/** Where the count came from, not which tier the watch will run on. A realtime watch is previewed against the index too, because sampling live means running the live retrieval the watch exists to pay for, so its preview is an illustration rather than a forecast: staler, and broader wherever a… */
	counted_against?: string | null;
	credits?: CrustdataWatchPreviewCredits | null;
	/** Why the watch cannot be created, when `can_create` is `false`. */
	error?: string | null;
	/** The body field the error is attached to, when it belongs to one. */
	error_field?: string | null;
};

/** One or more email recipients. */
export type CrustdataEmailChannel = {
	type?: string | null;
	/** Recipient addresses. */
	to?: Array<string> | null;
};

/** Full employee review profile for a single company — firmographics, aggregate ratings, review/interview/salary/benefit counts, awards, CEO info, office locations, and individual review entries. */
export type CrustdataEmployeeReview = {
	/** Crustdata internal company identifier. */
	crustdata_company_id?: number | null;
	/** Legal or display name of the company. */
	company_name?: string | null;
	/** Primary company website as published on the employee review profile. */
	website?: string | null;
	/** URL of the company logo image. */
	logo_url?: string | null;
	/** Headquarters location as a free-form "City, Country" string. */
	headquarters?: string | null;
	/** Employee count range (bucketed). Values are free-form ranges like "1001 to 5000 Employees" or "10000+ Employees". */
	company_size?: string | null;
	/** Ownership/legal type. Common values include "Company - Public", "Company - Private", and "Nonprofit". */
	company_type?: string | null;
	/** Revenue range (bucketed), formatted as USD strings like "$5 to $10 billion (USD)" or "$10+ billion (USD)". */
	revenue?: string | null;
	/** Stock ticker symbol for publicly traded companies. */
	stock_ticker?: string | null;
	/** Year the company was founded. */
	founded_year?: number | null;
	/** Whether the underlying employee review profile is currently active. Commonly `ACTIVE` or `INACTIVE`. */
	active_status?: string | null;
	/** Moderation/approval status of the profile. Commonly `APPROVED`. */
	approval_status?: string | null;
	/** Company description as published on the employee review profile. */
	description?: string | null;
	/** Company mission statement as published on the profile. */
	mission?: string | null;
	/** URL of the employee review profile page on the source site. */
	glassdoor_profile_url?: string | null;
	/** CEO information including approval rating and ratings count. */
	company_ceo?: CrustdataCompanyCeo | null;
	/** Primary industry classification (industry name + sector). */
	primary_industry?: CrustdataPrimaryIndustry | null;
	/** Total number of employee reviews indexed for the company. */
	review_count?: number | null;
	/** Total number of salary reports indexed for the company. */
	salary_count?: number | null;
	/** Total number of interview reports indexed for the company. */
	interview_count?: number | null;
	/** Total number of benefit reports indexed for the company. */
	benefit_count?: number | null;
	/** Total number of company photos indexed. */
	photo_count?: number | null;
	/** Total number of open job listings indexed across all locations. */
	global_job_count?: number | null;
	/** Overall rating summary with average and star distribution counts. */
	overall_rating?: CrustdataOverallRating | null;
	/** Average Culture & Values rating, on a 1.0–5.0 scale. */
	culture_and_values_rating?: number | null;
	/** Average Diversity & Inclusion rating, on a 1.0–5.0 scale. */
	diversity_and_inclusion_rating?: number | null;
	/** Average Work/Life Balance rating, on a 1.0–5.0 scale. */
	work_life_balance_rating?: number | null;
	/** Average Senior Management rating, on a 1.0–5.0 scale. */
	senior_management_rating?: number | null;
	/** Average Compensation & Benefits rating, on a 1.0–5.0 scale. */
	compensation_and_benefits_rating?: number | null;
	/** Average Career Opportunities rating, on a 1.0–5.0 scale. */
	career_opportunities_rating?: number | null;
	/** Share of reviewers who would recommend the company to a friend, expressed as a ratio between 0.0 and 1.0. */
	recommend_to_friend_rating?: number | null;
	/** Share of reviewers with a positive business outlook, expressed as a ratio between 0.0 and 1.0. */
	business_outlook_rating?: number | null;
	/** List of office locations with city, state, country, and geo coordinates. */
	office_locations?: Array<CrustdataOfficeLocation> | null;
	/** List of company awards with award name, source, and year. */
	awards?: Array<CrustdataAward> | null;
	/** Individual employee reviews — summary, pros/cons, advice, category star ratings, reviewer role and tenure, and sentiment enums. */
	reviews?: Array<CrustdataReview> | null;
	/** Record metadata and refresh timestamps. */
	metadata?: CrustdataMetadata | null;
};

/** `fields.enabled` and `fields.disabled` list response-field paths in the form the endpoint's `fields` request parameter accepts, so a path copied from either list works in a request as it is. Five endpoints store their catalog rows under a response envelope: `/company/search` and… */
export type CrustdataEndpointFields = {
	/** Dot-path response fields the account can receive from this endpoint. Empty for endpoints that return no field-gated payload, such as `/batch/person/identify`. */
	enabled?: Array<string> | null;
	/** Dot-path response fields not enabled for the account on this endpoint. Empty on most endpoints; a field listed here is omitted from responses until the account is upgraded. */
	disabled?: Array<string> | null;
};

/** Access status, field permissions, and effective rate limit for a single API endpoint. */
export type CrustdataEndpointPermission = {
	/** The endpoint's URL path, with the leading slash. This is the value the `path` query parameter matches on. */
	path?: string | null;
	/** Product category the endpoint belongs to. On the `2025-11-01` version the values are `Company`, `Person`, `Jobs`, `Web`, `Social`, and `Other`. This is the value the `category` query parameter matches on, case-insensitively. */
	category?: string | null;
	/** Whether the endpoint is enabled for this account. An endpoint marked `disabled` is not callable on the current plan; see that endpoint's own reference page for the permission error it returns. */
	status?: string | null;
	/** Effective rate limit for this endpoint in requests per minute: the endpoint-specific limit when one is configured, otherwise the account default. Values observed on the `2025-11-01` version are 5, 10, 15, 30, 45, and 300. It is `null` when no limit applies, currently only on… */
	effective_rate_limit_rpm?: number | null;
	fields?: CrustdataEndpointFields | null;
	/** Credits this account is charged per result the endpoint returns. Absent on endpoints that carry no per-result charge. Every price on this endpoint is the account's own effective price, so a contract or grandfathered rate shows here as the rate that account actually pays. */
	base_credits?: number | null;
	/** Request flags that change what the call costs, such as `verified` on contact enrich. Absent when the endpoint has none. See the endpoint's own page for what each flag does. */
	premium_modes?: Array<CrustdataModePrice> | null;
	/** Fields that cost extra to filter on, charged per result returned. Sorting on a premium field is free. Absent on endpoints without premium filtering, which is every endpoint except search. */
	premium_filters?: Array<CrustdataFieldPrice> | null;
	/** Fields that cost extra to receive, charged per result that comes back carrying them. Absent when the endpoint prices no field this way. A field priced to filter on but never returned appears only in `premium_filters`. */
	premium_fields?: Array<CrustdataFieldPrice> | null;
};

/** Post-level engagement counts. */
export type CrustdataEngagement = {
	/** Total reaction count across all reaction types. */
	total_reactions?: number | null;
	/** Total comment count. */
	total_comments?: number | null;
	/** Number of times the post was shared. */
	num_shares?: number | null;
	/** Reaction counts broken down by reaction type. */
	reactions_by_type?: CrustdataReactionsByType | null;
};

/** A single enriched company match from /company/enrich with confidence score and full company data. */
export type CrustdataEnrichMatch = {
	confidence_score?: number | null;
	/** Full company record. `null` for a match without a record, which is not billed. */
	company_data?: CrustdataCompanyEnrich | null;
};

/** One result entry in the enrich response — one per submitted identifier. */
export type CrustdataEnrichResult = {
	/** The specific input value (e.g., 'google.com') */
	matched_on?: string | null;
	match_type?: string | null;
	matches?: Array<CrustdataEnrichMatch> | null;
};

/** Entity payload. One object per subject that fired on this run. */
export type CrustdataEntityResults = Array<{
	/** Exactly what moved. Reported whatever `fields` says, so a change is always legible even with the default projection. */
	changes?: Array<CrustdataRecordChange> | null;
	/** The subject's current data, projected to the watch's `fields`, in the same shape the dataset's enrich endpoint returns. The subject's identity travels inside the record as `crustdata_person_id` or `crustdata_company_id`. */
	record?: Record<string, CrustdataJsonValue> | null;
}>;

/** The records to watch, as a map of identifier type to values. The accepted keys are exactly the ones the dataset's enrich endpoint accepts, and they are resolved to canonical ids when the watch runs. One watch holds up to 10,000 subjects across all keys. People accept… */
export type CrustdataEntitySubjects = {
	/** Profile URLs. Valid for both `person` and `company`. */
	professional_network_profile_urls?: Array<string> | null;
	/** Work email addresses. `person` only. */
	business_emails?: Array<string> | null;
	/** Company domains. `company` only. */
	domains?: Array<string> | null;
	/** Company names. `company` only. */
	names?: Array<string> | null;
	/** Crustdata company ids, the exact identifier. `company` only. */
	crustdata_company_ids?: Array<number> | null;
};

/** An entity watch, as returned by create, get, list, and update. */
export type CrustdataEntityWatch = {
	id?: number | null;
	kind?: string | null;
	dataset?: string | null;
	api_version?: string | null;
	config_version?: string | null;
	status?: string | null;
	entities?: CrustdataEntitySubjects | null;
	/** The saved track tree. */
	track?: (CrustdataTrackCondition | CrustdataTrackConditionGroup) | null;
	fields?: Array<string> | null;
	config?: CrustdataEntityWatchConfig | null;
	notifications?: Array<CrustdataNotificationChannel> | null;
	created_at?: string | null;
	last_run_at?: string | null;
	notifications_count?: number | null;
	credits_consumed?: number | null;
	/** What this watch costs from now on, unlike `credits_consumed`, which is history. The rate is the account's negotiated rate when it has one, else the list rate. `{}` when the account's rate cannot be read. */
	credits?: {
		/** Credits per delivered record (discovery) or per change found (entity). */
		per_notification?: number | null;
	} | null;
	last_notified_at?: string | null;
};

/** Schedule, per-run caps, and data freshness for an entity watch. */
export type CrustdataEntityWatchConfig = {
	trigger?: CrustdataWatchTrigger | null;
	/** Most notifications to deliver in one run. A value above 1000 requires `config.payload_delivery_type` of `link`, on create and on PATCH. Inline delivery stops at 1000 records per run. */
	max_results_per_run?: number | null;
	/** How fresh the tracked data is kept, in days. This is independent of `trigger.every_hours`: `every_hours` is how often the watch checks and notifies, while this is how up to date the data it checks against is, which is what decides how quickly a real change is detected. Fresher data costs more… */
	refresh_frequency_days?: number | null;
	/** Hour of day, in UTC, to prefer for the run. */
	preferred_hour?: number | null;
	/** Auto-expire date, `YYYY-MM-DD`. */
	expires_at?: string | null;
	/** Where the run's records travel. `inline` puts them in the notification body under `results`, split across several requests when a run is large. `link` leaves the body carrying no records at all and adds `metadata.payload_delivery`, a pre-signed S3 URL for one NDJSON file holding every record of… */
	payload_delivery_type?: string | null;
};

/** What an entity watch would track, and which of the identifiers you supplied could not be read. Resolution covers every identifier because it is an id lookup; the sample covers three, because reading their stored records is the part that costs something. */
export type CrustdataEntityWatchPreview = {
	can_create?: boolean | null;
	/** How many of your identifiers matched a record we hold. */
	resolved?: number | null;
	/** The identifiers that matched nothing. Worth reading before arming: an identifier that matches nothing is invisible afterwards — the watch simply never reports on it. */
	unresolved?: Array<string> | null;
	/** Up to three of the resolved subjects, cut to identity — a name and a link. This answers "did you find the people I pasted", not "what do those people look like right now". */
	sample?: Array<Record<string, CrustdataJsonValue>> | null;
	/** The tracked paths your key is entitled to. A path you sent that is missing here has no grant behind it and will never fire. */
	tracked_fields?: Array<string> | null;
	credits?: CrustdataWatchPreviewCredits | null;
	error?: string | null;
};

/** What one field costs this account on one side of a request. `field` is a path prefix: a root such as `experience` covers every path beneath it, and the longest matching prefix wins, so `dev_platform_profiles.repos` is priced by its own entry rather than by `dev_platform_profiles`. */
export type CrustdataFieldPrice = {
	/** Dot-path prefix the price applies to. */
	field?: string | null;
	/** Credits per result, for this account. */
	credits?: number | null;
};

/** One filter leaf. `field` and the operators are exactly those of the dataset's own search endpoint, so the Person, Company, and Job search references are the full catalog. */
export type CrustdataFilterCondition = {
	/** Dot-path of the field to filter on, for example `experience.employment_details.current.title` for a person or `job_details.title` for a job. Field names are unique across datasets, so a leaf naming another dataset's field is a valid cross-dataset condition rather than a mistake. */
	field?: string | null;
	/** The comparison operator. Crustdata writes greater-or-equal as `=>` and less-or-equal as `=<`, not `>=` / `<=`. `not_contains` is an alias of `(!)`. A cross-dataset leaf may not use a row-level negation operator (`!=`, `not_in`, `(!)`, `not_contains`, `geo_exclude`): it would match subjects with… */
	type?: string | null;
	/** The value to compare against. A scalar for `=`, `!=`, `>`, `<`, `=>`, `=<`, and the substring operators; an array for `in` and `not_in`; an object for the geo operators. Required for every operator except the null checks. */
	value?: CrustdataJsonValue | null;
};

/** A group that combines conditions with AND or OR. Groups nest, so an `and` group can sit inside an `or` group's `conditions`. */
export type CrustdataFilterConditionGroup = {
	/** How to combine `conditions`. */
	op?: string | null;
	/** The conditions to combine. Each item is a leaf or another group. */
	conditions?: Array<
		CrustdataFilterCondition | CrustdataFilterConditionGroup
	> | null;
};

/** A Google Chat incoming webhook. */
export type CrustdataGoogleChatChannel = {
	type?: string | null;
	url?: string | null;
};

/** URLs extracted from the post body, grouped by category. */
export type CrustdataHyperlinks = {
	/** Company professional network page URLs mentioned in the post. */
	company_professional_network_urls?: Array<string> | null;
	/** Person professional network profile URLs mentioned in the post. */
	person_professional_network_urls?: Array<string> | null;
	/** External URLs mentioned in the post that are neither company nor person profile URLs. */
	other_urls?: Array<string> | null;
	/** Media attachment URLs (images, videos, documents) on the post. */
	media_urls?: Array<string> | null;
};

/** A single company match from /company/identify with confidence score and core company data. */
export type CrustdataIdentifyMatch = {
	confidence_score?: number | null;
	company_data?: CrustdataCompanyIdentify | null;
};

/** One result entry in the identify response — one per submitted identifier. */
export type CrustdataIdentifyResult = {
	/** The specific input value (e.g., 'google.com') */
	matched_on?: string | null;
	match_type?: string | null;
	matches?: Array<CrustdataIdentifyMatch> | null;
};

/** Complete job listing with the hiring company's firmographics, job location, description, and metadata. */
export type CrustdataJob = {
	/** Unique Crustdata internal job identifier. */
	crustdata_job_id?: number | null;
	/** Core information about the job posting itself. */
	job_details?: {
		/** Job identifier (currently mirrors `crustdata_job_id`). */
		job_id?: number | null;
		/** Job title as posted. */
		title?: string | null;
		/** High-level job category (e.g., Engineering, Sales, Operations, Consultancy, Others). */
		category?: string | null;
		/** Workplace type if provided (e.g., Remote, Hybrid, On-site). May be empty. */
		workplace_type?: string | null;
		/** Canonical URL for the job posting. */
		url?: string | null;
		/** Whether the posting was detected as a repost of a prior listing. */
		reposted_job?: boolean | null;
		/** Number of openings the posting is hiring for. */
		number_of_openings?: number | null;
		/** Platform the posting comes from: `professional_network`, or the job board or aggregator that published it (for example `greenhouse`, `lever`, `workday`). The examples are not the full list; group by this field to see every value. Filterable and groupable, not sortable. */
		source?: string | null;
		/** Employment type the posting declares: `full_time`, `part_time`, `contract`, `temporary`, `intern` or `volunteer`. `null` when the posting does not declare one. Most job board and aggregator postings declare one; most `professional_network` postings do not. Filterable and groupable, not sortable. */
		employment_type?: string | null;
	} | null;
	/** Hiring company's firmographics at the time of indexing. */
	company?: {
		/** Core identifiers, domain, industries. */
		basic_info?: {
			/** Unique Crustdata internal company identifier. */
			crustdata_company_id?: number | null;
			/** Official company name. */
			name?: string | null;
			/** Primary web domain for the company. */
			primary_domain?: string | null;
			/** Company website URL. */
			website?: string | null;
			/** Identifier for the company on the professional network profile source. */
			professional_network_id?: string | null;
			/** Industry classifications assigned to the company. */
			industries?: Array<string> | null;
		} | null;
		/** Company's registered or primary office location. */
		locations?: {
			/** Full country name for the primary office. Filter with the name or an ISO 3166-1 alpha-3 code, such as `USA`. Both forms return the same jobs. */
			country?: string | null;
			/** State or region for the primary office. */
			state?: string | null;
			/** City for the primary office. */
			city?: string | null;
			/** Full street address for the primary office. */
			street_address?: string | null;
		} | null;
		/** Company headcount at the time of indexing. */
		headcount?: {
			/** Total current headcount across all offices. */
			total?: number | null;
			/** Headcount bracket (e.g., "51-200", "5001-10000"). */
			range?: string | null;
			/** ISO country code where the company has the most employees. */
			largest_headcount_country?: string | null;
		} | null;
		/** Public profile follower counts. */
		followers?: {
			/** Total followers of the company's public profile. */
			count?: number | null;
		} | null;
		/** Estimated revenue and public market signals. */
		revenue?: {
			/** Estimated annual revenue range in USD. */
			estimated?: {
				/** Lower bound of the estimated annual revenue range, in USD. */
				lower_bound_usd?: number | null;
				/** Upper bound of the estimated annual revenue range, in USD. */
				upper_bound_usd?: number | null;
			} | null;
			/** Public market information when the company is listed. */
			public_markets?: {
				/** Stock ticker symbols associated with the company. */
				stock_symbols?: Array<string> | null;
				/** Fiscal year end if reported. */
				fiscal_year_end?: string | null;
			} | null;
			/** Acquisition status if known (e.g., acquired, merged). */
			acquisition_status?: string | null;
		} | null;
		/** Venture funding details. */
		funding?: {
			/** Total capital raised to date, in USD. */
			total_investment_usd?: number | null;
			/** Most recent valuation in USD. */
			valuation_usd?: number | null;
			/** Date of the most recent funding event (ISO 8601). */
			last_fundraise_date?: string | null;
			/** Type of the most recent funding round (e.g., seed, series_a, series_b, secondary_market). */
			last_round_type?: string | null;
			/** Total number of funding rounds recorded. */
			num_funding_rounds?: number | null;
			/** Known investors across all rounds. */
			investors?: Array<string> | null;
		} | null;
		/** Known competitor companies. */
		competitors?: {
			/** List of competitor website URLs. */
			websites?: Array<string> | null;
		} | null;
	} | null;
	/** Job's advertised location. The `city`, `state`, and `country` fields are derived by geocoding the raw location string, so their values are normalized place names (e.g. `United States` rather than the raw text's country wording). */
	location?: {
		/** Raw location string as advertised on the job posting. */
		raw?: string | null;
		/** City from geocoding the raw location. Empty string when the raw location resolves to a broader area than a city (e.g. a metro area). */
		city?: string | null;
		/** District or borough from geocoding, when the location resolves to that granularity. */
		district?: string | null;
		/** State or province from geocoding the raw location. */
		state?: string | null;
		/** Normalized country name from geocoding the raw location. */
		country?: string | null;
		/** Postal or zip code if available. */
		pincode?: string | null;
	} | null;
	/** Text content of the job posting. */
	content?: {
		/** Full job description as published. */
		description?: string | null;
	} | null;
	/** Job timing metadata. */
	metadata?: {
		/** The job-posted date: when the listing was posted on the source portal, in ISO 8601. */
		date_added?: string | null;
		/** When the job listing was last refreshed (ISO 8601). */
		date_updated?: string | null;
	} | null;
};

/** Autocomplete suggestions for the requested field and query. */
export type CrustdataJobAutocompleteResponse = {
	/** Matching values for the requested field, ordered by relevance. Empty when nothing matches. */
	suggestions?: Array<CrustdataJobAutocompleteSuggestion> | null;
};

/** A single autocomplete suggestion. */
export type CrustdataJobAutocompleteSuggestion = {
	/** A suggested value for the requested field. */
	value?: string | null;
};

/** Response from the live job search endpoint. */
export type CrustdataJobSearchRealtimeResponse = {
	/** Job listings fetched in real time for the requested company. */
	job_listings?: Array<CrustdataJob> | null;
	/** Number of job listings returned in this response. */
	total_count?: number | null;
};

/** Paginated response from the indexed job search endpoint. */
export type CrustdataJobSearchResponse = {
	/** Job listings matching the search criteria for the current page. Empty when `limit` is 0 or when an aggregation-only query is made. */
	job_listings?: Array<CrustdataJob> | null;
	/** Opaque cursor for fetching the next page of results. Pass this value as `cursor` in the next request. `null` when there are no more pages. */
	next_cursor?: string | null;
	/** Total number of job listings matching the query across all pages. */
	total_count?: number | null;
	/** Aggregation results, present only when the request included an `aggregations` array. */
	aggregations?: Array<CrustdataAggregationResponseItem> | null;
};

/** Record metadata and refresh timestamps for the employee review profile. */
export type CrustdataMetadata = {
	/** When the underlying profile was last refreshed from the web (ISO 8601). */
	last_scraped_at?: string | null;
	/** Effective date of the aggregate rating snapshot (ISO 8601). */
	rating_as_of_date?: string | null;
};

/** What one request flag costs this account. */
export type CrustdataModePrice = {
	/** Name of the request flag, as sent in the request body. */
	mode?: string | null;
	/** Credits for this account when the flag is set. On `preview` this replaces the per-result charge; on `verified` it adds to it. */
	credits?: number | null;
};

/** One delivery channel. Every channel on a watch receives every notification. */
export type CrustdataNotificationChannel =
	| CrustdataWebhookChannel
	| CrustdataSlackChannel
	| CrustdataGoogleChatChannel
	| CrustdataEmailChannel;

/** The body POSTed to each webhook channel, and the same body a test send returns under `envelope`. The two watch kinds shape `results` differently. A discovery watch keys results by membership polarity, so records arrive under `results.added`, each one the raw dataset record. An entity watch… */
export type CrustdataNotificationEnvelope = {
	metadata?: {
		watch_id?: number | null;
		kind?: string | null;
		dataset?: string | null;
		api_version?: string | null;
		run_id?: number | null;
		/** Unique id for this delivery, echoed in the `x-crustdata-event-id` header. Key your receiver's deduplication on it. */
		notification_id?: string | null;
		delivered_at?: string | null;
		/** Present and `true` only on a test send. Absent on a real delivery. */
		test?: boolean | null;
		/** The run's counts. `records_matched` ships only on an entity watch and `records_stale` only on a discovery watch, so read `metadata.kind` before you read either one. A key that does not apply to the watch kind is left out rather than sent as `null`. */
		summary?: {
			/** Records in this envelope. */
			delivered?: number | null;
			/** New records the run found, before the cap. On a discovery watch, the new matches. On an entity watch, the entities that changed, and on its first run every subject Crustdata resolved. It exceeds `delivered` when the cap cut the run short. */
			total_count?: number | null;
			/** What the run started from. On a discovery watch, everything the query returned before the new-record check and the cap. On an entity watch, the identifiers you listed in `entities`. */
			records_searched?: number | null;
			max_results_per_run?: number | null;
			/** True when `total_count` exceeded `delivered`. */
			truncated?: boolean | null;
			/** Entity watches only. Identifiers that resolved to a record Crustdata holds. A gap between this and `records_searched` is the part of your list that matches nothing, which a run would otherwise pass over in silence. Left out on a discovery watch. */
			records_matched?: number | null;
			/** Discovery watches only. Matches an earlier run already handled, so `records_searched` minus `records_stale` is `total_count`. On a job or post watch it counts the records posted before the last run. Left out on an entity watch. */
			records_stale?: number | null;
		} | null;
		payload_delivery?: CrustdataPayloadDelivery | null;
		/** Present only when an inline run was too large for one request and was split. Each request then carries its own `notification_id` of `ntf_{run_id}_{index}`. Absent on a single-request run and on every `link` delivery. */
		chunk?: {
			/** Zero-based position of this request in the run's sequence. */
			index?: number | null;
		} | null;
	} | null;
	/** The payload. An object keyed by polarity for a discovery watch, a flat array for an entity watch. Absent entirely when `metadata.payload_delivery.type` is `link`. */
	results?: (CrustdataDiscoveryResults | CrustdataEntityResults) | null;
};

/** A single office location for the company. */
export type CrustdataOfficeLocation = {
	/** City name. */
	city_name?: string | null;
	/** City name with a country or state qualifier in parentheses. */
	city_long_name?: string | null;
	/** State, province, or region code. */
	state?: string | null;
	/** Country name. */
	country?: string | null;
	/** Continent name. */
	continent_name?: string | null;
	/** First line of the street address. May be an empty string when the underlying record does not publish a street address. */
	address_line1?: string | null;
	/** Second line of the street address. May be an empty string. */
	address_line2?: string | null;
	/** Postal or zip code. May be an empty string. */
	zip_code?: string | null;
	/** Latitude of the office location in decimal degrees. */
	latitude?: number | null;
	/** Longitude of the office location in decimal degrees. */
	longitude?: number | null;
};

/** Overall company rating summary with the average rating and distribution across 1–5 star buckets. */
export type CrustdataOverallRating = {
	/** Average overall rating on a 1.0–5.0 scale. */
	rating?: number | null;
	/** Total number of ratings that back the overall rating. */
	total_count?: number | null;
	/** Number of 1-star ratings. */
	rating_1_count?: number | null;
	/** Number of 2-star ratings. */
	rating_2_count?: number | null;
	/** Number of 3-star ratings. */
	rating_3_count?: number | null;
	/** Number of 4-star ratings. */
	rating_4_count?: number | null;
	/** Number of 5-star ratings. */
	rating_5_count?: number | null;
};

/** Where the records of this delivery actually travelled. Present on every notification, so read `type` before reaching for `url`. An `inline` delivery carries `{"type": "inline"}` and nothing else, and its records sit in the body under `results`. A `link` delivery carries the whole block and no… */
export type CrustdataPayloadDelivery = {
	/** Where the records of this delivery travelled. */
	type?: string | null;
	/** Pre-signed S3 URL for the run's file. Present only when `type` is `link`. Fetch it when the notification arrives rather than storing it: the signature stops working at `expires_at`. */
	url?: string | null;
	/** Format of the linked file. Present only when `type` is `link`. */
	format?: string | null;
	/** Size of the linked file. Present only when `type` is `link`. */
	bytes?: number | null;
	/** When `url` stops working, five days after it was issued. Present only when `type` is `link`. Reading the run again from the run-summary endpoint issues a fresh link over the same records. */
	expires_at?: string | null;
};

/** Computed profile assessment. Returned only by /person/enrich, never by default, and not a billed add-on. `verdict` and `tier` are populated independently, so a profile may carry a tier with a null verdict. Filterable and sortable on /person/search, but not returnable there: naming an assessment… */
export type CrustdataPersonAssessment = {
	/** Authenticity assessment of the profile. */
	authenticity?: {
		/** Authenticity label for the profile. `cannot_verify` means thin evidence rather than fraud, and `probably_fabricated` is a review flag, not a trigger for automated action. */
		verdict?: string | null;
		/** Authenticity tier, 0 (most trusted) to 9 (least trusted). Sortable on /person/search, where ascending puts the most trusted first. */
		tier?: number | null;
	} | null;
} | null;

/** Response with autocomplete suggestions for a person search field. */
export type CrustdataPersonAutocompleteResponse = {
	suggestions?: Array<CrustdataPersonAutocompleteSuggestion> | null;
};

/** A single autocomplete suggestion for a person search field value. */
export type CrustdataPersonAutocompleteSuggestion = {
	/** The suggested field value */
	value?: string | null;
};

/** Certification entry for a person profile. */
export type CrustdataPersonCertification = {
	name?: string | null;
	issuing_organization?: string | null;
	issue_date?: string | null;
	expiration_date?: string | null;
	credential_id?: string | null;
	credential_url?: string | null;
	source?: string | null;
};

/** Contact data returned by /person/contact/enrich — business emails, personal emails, phone numbers, and (when requested) websites. */
export type CrustdataPersonContactEnrichContact = {
	/** Business email addresses with their deliverability status. */
	business_emails?: Array<{
		/** The business email address. */
		email?: string | null;
		/** Deliverability status of the email: - `deliverable`: mailbox confirmed to exist and accept mail at this exact address (lowest bounce risk). - `catch_all`: the domain accepts mail for any address, so this specific mailbox can't be confirmed. - `invalid`: mailbox confirmed not to exist or… */
		status?: string | null;
		/** When this email record last changed. May be absent. Current platform behavior is that `/person/contact/enrich` does not return it, even when requested. */
		last_updated?: string | null;
		/** Crustdata company ID the business email is associated with. May be absent. Current platform behavior is that `/person/contact/enrich` does not return it, even when requested. */
		crustdata_company_id?: number | null;
	}> | null;
	/** Set to `no verified emails found` when the request had `verified: true` and no business email survived the deliverability check. Absent otherwise. */
	business_emails_message?: string | null;
	/** Personal email addresses with their deliverability status. */
	personal_emails?: Array<{
		/** The personal email address. */
		email?: string | null;
		/** Deliverability status of the email: - `deliverable`: mailbox confirmed to exist and accept mail at this exact address (lowest bounce risk). - `catch_all`: the domain accepts mail for any address, so this specific mailbox can't be confirmed. - `invalid`: mailbox confirmed not to exist or… */
		status?: string | null;
		/** When this email record last changed. May be absent. Current platform behavior is that `/person/contact/enrich` does not return it, even when requested. */
		last_updated?: string | null;
	}> | null;
	/** Phone numbers as held, usually in E.164 format. */
	phone_numbers?: Array<string> | null;
	/** The numbers in `phone_numbers`, in the same order, split for dialing and storage. Returned whenever `contact.phone_numbers` or `contact.phone_numbers_info` is requested. */
	phone_numbers_info?: Array<{
		/** Calling code with a leading plus, for example `+33`. `null` when the number carries no calling code. */
		country_code?: string | null;
		/** ISO 3166-1 alpha-2 region, for example `FR`. `null` when it cannot be determined from the number. */
		country?: string | null;
		/** National number, digits only. */
		phone_number?: string | null;
		/** The number's extension, for example `12` for `ext. 12`. `null` when the number has none. */
		extension?: string | null;
		/** Kind of line: - `mobile`: a mobile number. - `home`: a home number. - `work`: a work number. - `other`: a landline, a VoIP line, or a number with no known type. */
		type?: string | null;
	}> | null;
	/** Personal or professional website URLs. Returned only when `contact.websites` is requested explicitly via `fields`. */
	websites?: Array<string> | null;
	/** Freshness of this person's contact data (latest email validation). May be absent. Current platform behavior is that `/person/contact/enrich` does not return it, even when requested. */
	last_updated?: string | null;
};

/** A single contact-enrichment match with a confidence score and the contact-only person record. */
export type CrustdataPersonContactEnrichMatch = {
	/** Confidence that this record matches the submitted identifier, from 0 to 1. */
	confidence_score?: number | null;
	person_data?: CrustdataPersonContactEnrichPerson | null;
};

/** Contact-only person record returned by /person/contact/enrich. */
export type CrustdataPersonContactEnrichPerson = {
	/** Crustdata's stable internal identifier for the person. */
	crustdata_person_id?: number | null;
	contact?: CrustdataPersonContactEnrichContact | null;
};

/** Response from /person/contact/enrich. Returns a top-level array with one entry per submitted identifier. */
export type CrustdataPersonContactEnrichResponse =
	Array<CrustdataPersonContactEnrichResult>;

/** One result entry in the contact-enrich response — one per submitted identifier. */
export type CrustdataPersonContactEnrichResult = {
	/** The specific input value this entry corresponds to (a profile URL, a business email, or a person ID in decimal). */
	matched_on?: string | null;
	/** Which identifier type the input was matched on. */
	match_type?: string | null;
	/** Outcome for this identifier. matched: at least one match. not_found: no profile in Crustdata yet; the identifier is queued for enrichment, so retry later or use live enrich. redacted: the person asked Crustdata to remove their data and the request was approved. A redacted entry always has empty… */
	match_status?: string | null;
	/** Matching contact records. Empty when no contact data was found for the identifier. */
	matches?: Array<CrustdataPersonContactEnrichMatch> | null;
};

/** One linked dev platform account profile */
export type CrustdataPersonDevPlatformProfile = {
	account_type?: string | null;
	profile_url?: string | null;
	name?: string | null;
	email?: string | null;
	location?: {
		raw?: string | null;
	} | null;
	company_text?: string | null;
	bio?: string | null;
	website_url?: string | null;
	profile_picture_url?: string | null;
	is_hireable?: boolean | null;
	is_site_admin?: boolean | null;
	confidence_score?: number | null;
	public_repo_count?: number | null;
	followers?: number | null;
	following?: number | null;
	/** The account's top 25 most recently pushed owned repositories. */
	repos?: Array<{
		full_name?: string | null;
		owner?: string | null;
		is_fork?: boolean | null;
		description?: string | null;
		homepage?: string | null;
		primary_language?: string | null;
		topics?: Array<string> | null;
		license_key?: string | null;
		license_name?: string | null;
		archived?: boolean | null;
		disabled?: boolean | null;
		is_template?: boolean | null;
		has_issues?: boolean | null;
		has_projects?: boolean | null;
		has_wiki?: boolean | null;
		stars?: number | null;
		forks_count?: number | null;
		open_issues_count?: number | null;
		size?: number | null;
		github_created_at?: string | null;
		github_updated_at?: string | null;
		github_pushed_at?: string | null;
		metrics_timeseries?: Array<{
			as_of_date?: string | null;
			stargazers_count?: number | null;
			forks_count?: number | null;
			open_issues_count?: number | null;
			size?: number | null;
		}> | null;
	}> | null;
	/** Number of owned repositories tracked for the account. */
	total_repos?: number | null;
	/** Total stars across all owned repositories. */
	total_stars?: number | null;
	/** Stars on the most-starred owned repository. */
	max_stars?: number | null;
	/** Median stars across owned repositories. */
	median_stars?: number | null;
	/** Primary languages across all owned repositories. */
	all_languages?: Array<string> | null;
	/** Topic tags across all owned repositories. */
	all_topics?: Array<string> | null;
	/** Historical account-level metric snapshots. */
	metrics_timeseries?: Array<{
		as_of_date?: string | null;
		followers_count?: number | null;
		following_count?: number | null;
		public_repo_count?: number | null;
	}> | null;
	declared_handles?: Array<{
		provider?: string | null;
		url?: string | null;
		created_at?: string | null;
		last_updated?: string | null;
	}> | null;
	org_memberships?: Array<{
		organization_id?: number | null;
		organization_github_id?: number | null;
		organization_login?: string | null;
		created_at?: string | null;
		last_updated?: string | null;
	}> | null;
	metadata?: {
		created_at?: string | null;
		last_scraped_source?: string | null;
		last_updated?: string | null;
	} | null;
};

export type CrustdataPersonEducation = CrustdataPersonSearchEducation & {
	/** Activities and societies the person participated in. */
	activities_and_societies?: string | null;
};

export type CrustdataPersonEmploymentDetails =
	CrustdataPersonSearchEmploymentDetails & {
		company_website_domain?: string | null;
	};

/** Enriched person profile with basic profile, skills, social handles, experience, education, certifications, and developer platform data. */
export type CrustdataPersonEnrich = {
	crustdata_person_id?: number | null;
	basic_profile?: {
		name?: string | null;
		headline?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		current_title?: string | null;
		/** Display name on the person's professional-network profile. */
		professional_network_name?: string | null;
		/** Job Title Normalization (JTN, beta) — structured representation of the person's current title mapped to Crustdata's proprietary taxonomy (20 departments, 226 sub-departments). See https://docs.crustdata.com/guides/job-title-normalization. */
		normalized_title?: {
			/** Canonical normalized title matched to the person's current title. */
			matched_title?: string | null;
			/** High-level department the normalized title maps to. */
			department?: string | null;
			/** More granular classification within the department. */
			sub_department?: string | null;
			/** Similarity score between the raw title and the matched normalized title, from 0 to 1. */
			similarity?: number | null;
			/** Whether the normalized-title match is considered confident. */
			confident?: boolean | null;
		} | null;
		summary?: string | null;
		languages?: Array<string> | null;
		last_updated?: string | null;
		profile_picture_permalink?: string | null;
		location?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			continent?: string | null;
			raw?: string | null;
		} | null;
	} | null;
	professional_network?: {
		profile_picture_url?: string | null;
		profile_picture_permalink?: string | null;
		name?: string | null;
		pronoun?: string | null;
		headline?: string | null;
		current_title?: string | null;
		summary?: string | null;
		location?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			continent?: string | null;
			raw?: string | null;
		} | null;
		connections?: number | null;
		followers?: number | null;
		joined_date?: string | null;
		verifications?: Array<string> | null;
		/** Open-to signal codes declared on the profile. Filter with the `in` operator using one or more of the closed enum values below. Human-readable strings like `"open_to_work"` are not indexed and return zero results. | Code | Meaning | | ------------------ |… */
		open_to_cards?: Array<string> | null;
		metadata?: {
			last_scraped_source?: string | null;
		} | null;
	} | null;
	skills?: CrustdataPersonSkills | null;
	social_handles?: {
		professional_network_identifier?: {
			profile_url?: string | null;
		} | null;
		dev_platform_identifier?: {
			profile_url?: string | null;
		} | null;
		twitter_identifier?: {
			slug?: string | null;
		} | null;
	} | null;
	dev_platform_profiles?: Array<CrustdataPersonDevPlatformProfile> | null;
	/** Up to the 10 most recent posts authored by this person, newest first. Plain reshares of someone else's post are excluded; quote posts are included. Never returned by default: request it explicitly in `fields`. */
	social_posts?: Array<CrustdataPersonSocialPost> | null;
	/** Academic author profiles matched to this person, best match first. A person can carry more than one. Each profile includes every publication and co-author it lists. Never returned by default: request it explicitly in `fields`, or request a sub-path such as `research_profiles.h_index.all` to keep… */
	research_profiles?: Array<CrustdataPersonResearchProfile> | null;
	assessment?: CrustdataPersonAssessment | null;
	experience?: {
		employment_details?: {
			current?: Array<CrustdataPersonEmploymentDetails> | null;
			past?: Array<CrustdataPersonEmploymentDetails> | null;
		} | null;
		/** Total experience across every role, as a band. */
		years_of_experience?: string | null;
		/** Total years of experience across every role. */
		years_of_experience_raw?: number | null;
	} | null;
	/** Certifications on the person profile. Requires field-level permission on your API key. */
	certifications?: Array<CrustdataPersonCertification> | null;
	/** Honors and awards on the person profile. Requires field-level permission on your API key. */
	honors?: Array<CrustdataPersonHonor> | null;
	education?: {
		schools?: Array<CrustdataPersonEducation> | null;
	} | null;
	updated_at?: string | null;
};

/** A single enriched person match from /person/enrich with confidence score and full person data. */
export type CrustdataPersonEnrichMatch = {
	confidence_score?: number | null;
	person_data?: CrustdataPersonEnrich | null;
};

/** Response from /person/enrich. Returns a top-level array with one entry per submitted identifier. */
export type CrustdataPersonEnrichResponse = Array<CrustdataPersonEnrichResult>;

/** One result entry in the enrich response — one per submitted identifier. */
export type CrustdataPersonEnrichResult = {
	/** The submitted identifier, a profile URL as sent or a person ID in decimal. */
	matched_on?: string | null;
	match_type?: string | null;
	/** Outcome for this identifier. matched: at least one match. not_found: no profile in Crustdata yet; the identifier is queued for enrichment, so retry later or use live enrich. redacted: the person asked Crustdata to remove their data and the request was approved. A redacted entry always has empty… */
	match_status?: string | null;
	matches?: Array<CrustdataPersonEnrichMatch> | null;
};

/** Real-time person profile returned by the live enrich endpoint. */
export type CrustdataPersonFetch = {
	basic_profile?: {
		name?: string | null;
		headline?: string | null;
		current_title?: string | null;
		summary?: string | null;
		languages?: Array<string> | null;
	} | null;
	professional_network?: {
		profile_picture_url?: string | null;
		profile_picture_permalink?: string | null;
		name?: string | null;
		pronoun?: string | null;
		headline?: string | null;
		current_title?: string | null;
		summary?: string | null;
		location?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			continent?: string | null;
			raw?: string | null;
		} | null;
		connections?: number | null;
		followers?: number | null;
		joined_date?: string | null;
		verifications?: Array<string> | null;
		/** Open-to signal codes declared on the profile. Filter with the `in` operator using one or more of the closed enum values below. Human-readable strings like `"open_to_work"` are not indexed and return zero results. | Code | Meaning | | ------------------ |… */
		open_to_cards?: Array<string> | null;
		metadata?: {
			last_scraped_source?: string | null;
		} | null;
	} | null;
	skills?: CrustdataPersonSkills | null;
	social_handles?: {
		professional_network_identifier?: {
			profile_url?: string | null;
		} | null;
		dev_platform_identifier?: {
			profile_url?: string | null;
		} | null;
		twitter_identifier?: {
			slug?: string | null;
		} | null;
	} | null;
	experience?: {
		employment_details?: {
			current?: Array<CrustdataPersonEmploymentDetails> | null;
			past?: Array<CrustdataPersonEmploymentDetails> | null;
		} | null;
	} | null;
	education?: {
		schools?: Array<CrustdataPersonEducation> | null;
	} | null;
};

/** A single real-time person match with confidence score and full profile data. */
export type CrustdataPersonFetchMatch = {
	confidence_score?: number | null;
	person_data?: CrustdataPersonFetch | null;
	/** Machine-readable notes on this match. Present only when there is something to say. */
	remarks?: Array<CrustdataPersonFetchRemark> | null;
};

/** One note on a fetch match. The code is stable; message and hint are free text and may change without notice. */
export type CrustdataPersonFetchRemark = {
	/** person_id_pending: the profile was fetched in real time and crustdata_person_id is not assigned yet. It is usually assigned within 12 hours of a first live fetch. Later features extend this list with the codes they emit. */
	code?: string | null;
	message?: string | null;
	/** A next step for the caller, when one is known. */
	hint?: string | null;
};

/** Response from /person/professional_network/enrich/live. Returns a top-level array with one entry per submitted identifier. */
export type CrustdataPersonFetchResponse = Array<CrustdataPersonFetchResult>;

/** One result entry in the fetch response — one per submitted identifier. */
export type CrustdataPersonFetchResult = {
	/** The specific input value (e.g., 'https://linkedin.com/in/someone') */
	matched_on?: string | null;
	match_type?: string | null;
	/** Outcome for this identifier. matched: at least one match. not_found: no profile could be retrieved from the web for this identifier in real time, for example a deleted, private or mistyped profile. Live enrich does not queue the identifier for later. redacted: the person asked Crustdata to… */
	match_status?: string | null;
	matches?: Array<CrustdataPersonFetchMatch> | null;
};

/** Honor or award entry on a person profile. */
export type CrustdataPersonHonor = {
	title?: string | null;
	issued_date?: string | null;
	description?: string | null;
	issuer?: string | null;
	media_urls?: Array<string> | null;
	associated_organization?: string | null;
	associated_organization_professional_network_id?: string | null;
};

/** The matched person. `basic_profile` has the same shape and source as the `basic_profile` section of `/person/enrich`. */
export type CrustdataPersonIdentify = {
	crustdata_person_id?: number | null;
	basic_profile?: {
		/** Canonical display name. */
		name?: string | null;
		/** Display name on the person's professional-network profile. */
		professional_network_name?: string | null;
		headline?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		current_title?: string | null;
		/** Job Title Normalization (JTN, beta). See https://docs.crustdata.com/guides/job-title-normalization. */
		normalized_title?: {
			matched_title?: string | null;
			department?: string | null;
			sub_department?: string | null;
			similarity?: number | null;
			confident?: boolean | null;
		} | null;
		summary?: string | null;
		languages?: Array<string> | null;
		last_updated?: string | null;
		profile_picture_permalink?: string | null;
		/** Geocoded location of the person. */
		location?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			continent?: string | null;
			raw?: string | null;
			full_location?: string | null;
		} | null;
	} | null;
	social_handles?: {
		professional_network_identifier?: {
			/** The person's profile URL. Pass it to `/person/enrich` or `/person/contact/enrich`. */
			profile_url?: string | null;
		} | null;
		dev_platform_identifier?: {
			profile_url?: string | null;
		} | null;
		twitter_identifier?: {
			slug?: string | null;
		} | null;
	} | null;
	updated_at?: string | null;
};

export type CrustdataPersonIdentifyMatch = {
	/** `1.0` for an exact match. An email matched by name and company domain carries the match score, `0.5` to `1.0`; the minimum rises with the company's headcount. */
	confidence_score?: number | null;
	person_data?: CrustdataPersonIdentify | null;
};

/** Response from /person/identify. A top-level array with one row per submitted identifier, in request order. */
export type CrustdataPersonIdentifyResponse =
	Array<CrustdataPersonIdentifyResult>;

/** One row per submitted identifier, in request order. */
export type CrustdataPersonIdentifyResult = {
	/** The identifier as you sent it. */
	matched_on?: string | null;
	/** The request key, singular. */
	match_type?: string | null;
	/** Outcome for this identifier. matched: one match, billed. not_found: no person in Crustdata for this identifier; nothing billed. redacted: the person asked Crustdata to remove their data and the request was approved; the row is empty, never billed, and does not change on retry. */
	match_status?: string | null;
	/** Zero or one match. */
	matches?: Array<CrustdataPersonIdentifyMatch> | null;
	/** Always `null` on this endpoint. Batch identify fills it on a row whose email is invalid. */
	error_message?: string | null;
};

/** Person profile in new nested dataset format (matching person enrich schema) */
export type CrustdataPersonProfile = {
	crustdata_person_id?: number | null;
	basic_profile?: {
		name?: string | null;
		headline?: string | null;
		current_title?: string | null;
		summary?: string | null;
		languages?: Array<string> | null;
		last_updated?: string | null;
		profile_picture_permalink?: string | null;
		location?: {
			raw?: string | null;
		} | null;
	} | null;
	professional_network?: {
		profile_picture_url?: string | null;
		profile_picture_permalink?: string | null;
		name?: string | null;
		headline?: string | null;
		current_title?: string | null;
		summary?: string | null;
		location?: {
			raw?: string | null;
		} | null;
		connections?: number | null;
	} | null;
	skills?: {
		professional_network_skills?: Array<string> | null;
	} | null;
	social_handles?: {
		professional_network_identifier?: {
			profile_url?: string | null;
		} | null;
		twitter_identifier?: {
			slug?: string | null;
		} | null;
	} | null;
	experience?: {
		employment_details?: {
			current?: Array<CrustdataPersonProfileEmployer> | null;
			past?: Array<CrustdataPersonProfileEmployer> | null;
		} | null;
	} | null;
	education?: {
		schools?: Array<CrustdataPersonProfileSchool> | null;
	} | null;
	updated_at?: string | null;
};

/** Employer entry under PersonProfile (legacy keys, not the dataset format) */
export type CrustdataPersonProfileEmployer = {
	employer_name?: string | null;
	employer_linkedin_id?: string | null;
	employer_logo_url?: string | null;
	employer_linkedin_description?: string | null;
	employer_company_id?: Array<string | null> | null;
	employer_website?: Array<string | null> | null;
	employee_position_id?: string | null;
	employee_title?: string | null;
	employee_description?: string | null;
	employee_location?: string | null;
	employee_start_date?: string | null;
	employee_end_date?: string | null;
};

/** Education entry under PersonProfile */
export type CrustdataPersonProfileSchool = {
	school?: string | null;
	degree?: string | null;
	field_of_study?: string | null;
	activities?: string | null;
};

/** One academic author profile matched to the person. Returned by /person/enrich with the full article and co-author lists. */
export type CrustdataPersonResearchProfile = {
	/** Profile identifier, the `user` parameter of `profile_url`. */
	id?: string | null;
	profile_url?: string | null;
	/** Name displayed on the profile. */
	name?: string | null;
	/** Free-text affiliation as displayed on the profile. */
	designation?: string | null;
	/** Organisation extracted from the affiliation. */
	affiliated_organisation?: string | null;
	/** Institution domain verified for this profile. */
	verified_email_domain?: string | null;
	/** Homepage supplied on the profile. */
	website?: string | null;
	research_interests?: Array<string> | null;
	/** Profile picture URL. */
	thumbnail?: string | null;
	/** Number of publications on the profile. */
	article_count?: number | null;
	co_author_count?: number | null;
	citations_count?: CrustdataPersonResearchProfileMetrics | null;
	h_index?: CrustdataPersonResearchProfileMetrics | null;
	i10_index?: CrustdataPersonResearchProfileMetrics | null;
	/** Citations per year, oldest first. Not returned by /person/search. */
	citations_timeseries?: Array<CrustdataPersonResearchProfileCitationYear> | null;
	/** Every publication on the profile. */
	articles?: Array<CrustdataPersonResearchProfileArticle> | null;
	/** Every co-author linked from the profile. */
	co_authors?: Array<CrustdataPersonResearchProfileCoAuthor> | null;
	metadata?: {
		/** When the profile was last refreshed from the web. */
		last_scraped_source?: string | null;
	} | null;
};

/** One publication listed on the research profile. */
export type CrustdataPersonResearchProfileArticle = {
	title?: string | null;
	/** Citation page of the publication. */
	url?: string | null;
	/** Year of publication, as a string. */
	publication_year?: string | null;
	total_citations?: number | null;
	/** Author names as listed on the publication. */
	authors?: Array<string> | null;
	/** False when the author list was truncated at the source. */
	all_authors?: boolean | null;
	/** Venue as displayed, for example journal, volume, and pages. */
	publication?: string | null;
};

/** Citations received in one calendar year. */
export type CrustdataPersonResearchProfileCitationYear = {
	year?: number | null;
	citations?: number | null;
};

/** A co-author with a research profile linked from this profile. */
export type CrustdataPersonResearchProfileCoAuthor = {
	/** Research profile identifier of the co-author. */
	id?: string | null;
	profile_url?: string | null;
	name?: string | null;
	designation?: string | null;
	thumbnail?: string | null;
};

/** Lifetime and recent values of one citation metric. */
export type CrustdataPersonResearchProfileMetrics = {
	/** Value over the whole career. */
	all?: number | null;
	/** Value counted from `recent_since_year` onwards. */
	recent?: number | null;
	/** First year the `recent` window counts. */
	recent_since_year?: number | null;
} | null;

/** A person profile returned by /person/search with fields from the indexed dataset. */
export type CrustdataPersonSearch = {
	crustdata_person_id?: number | null;
	/** Relevance tier of this profile against `search.query`: `strong`, `possible`, or `weak`. Returned by default. When you send a `fields` list, add `fit` to it to keep the tier. `null` on a filters-only search, on profiles past the reranked head of top results, and on every profile of a page when… */
	fit?: string | null;
	basic_profile?: {
		name?: string | null;
		headline?: string | null;
		current_title?: string | null;
		/** Display name on the person's professional-network profile. */
		professional_network_name?: string | null;
		profile_picture_permalink?: string | null;
		location?: {
			city?: string | null;
			state?: string | null;
			country?: string | null;
			continent?: string | null;
			raw?: string | null;
		} | null;
		/** Job Title Normalization (JTN, beta) — structured representation of the person's current title mapped to Crustdata's proprietary taxonomy (20 departments, 226 sub-departments). See https://docs.crustdata.com/guides/job-title-normalization. */
		normalized_title?: {
			/** Canonical normalized title matched to the person's current title. */
			matched_title?: string | null;
			/** High-level department the normalized title maps to. */
			department?: string | null;
			/** More granular classification within the department. */
			sub_department?: string | null;
			/** Similarity score between the raw title and the matched normalized title, from 0 to 1. */
			similarity?: number | null;
			/** Whether the normalized-title match is considered confident. */
			confident?: boolean | null;
		} | null;
	} | null;
	contact?: CrustdataPersonSearchContact | null;
	social_handles?: {
		professional_network_identifier?: {
			profile_url?: string | null;
		} | null;
		dev_platform_identifier?: {
			profile_url?: string | null;
		} | null;
		/** The person's handle on X (formerly Twitter), when available. */
		twitter_identifier?: {
			/** The X/Twitter handle slug (the portion after the profile URL host). May be an empty string when no handle is on file. */
			slug?: string | null;
		} | null;
	} | null;
	/** Listed skills. Enabled per account: without access the default response leaves it out, and naming `skills` in `fields` returns `403 Access denied to fields: skills`. */
	skills?: CrustdataPersonSkills | null;
	experience?: {
		employment_details?: {
			current?: Array<CrustdataPersonSearchEmploymentDetails> | null;
			past?: Array<CrustdataPersonSearchEmploymentDetails> | null;
		} | null;
		/** True when a past role ended within 90 days of the last index rebuild. Enabled per account: without access, naming it in `fields` returns `403`. Filter and sort on the top-level `recently_changed_jobs` path instead. */
		recently_changed_jobs?: boolean | null;
	} | null;
	education?: {
		schools?: Array<CrustdataPersonSearchEducation> | null;
	} | null;
	/** Certifications on the person profile. Enabled per account: without access the default response leaves it out, and naming a `certifications` path in `fields` returns `403 Access denied to fields: <path>`. */
	certifications?: Array<CrustdataPersonCertification> | null;
	/** Honors and awards on the person profile. Enabled per account: without access the default response leaves it out, and naming an `honors` path in `fields` returns `403 Access denied to fields: <path>`. */
	honors?: Array<CrustdataPersonHonor> | null;
	/** Total experience across every role, as a band. Enabled per account. */
	years_of_experience?: string | null;
	/** Total years of experience across every role. Enabled per account. */
	years_of_experience_raw?: number | null;
	/** Academic author profiles matched to this person, best match first. Never returned by default: name `research_profiles` or a sub-path in `fields`. `null` when the person has no matched profile. */
	research_profiles?: Array<CrustdataPersonSearchResearchProfile> | null;
	/** The dev platform account that best matches this person, as a list of at most one. Never returned by default: name `dev_platform_profiles` or a sub-path in `fields`. */
	dev_platform_profiles?: Array<CrustdataPersonSearchDevPlatformProfile> | null;
	/** Profile-level metadata for this person record. */
	metadata?: {
		/** When this person's profile data was last updated. */
		updated_at?: string | null;
	} | null;
};

/** Contact-availability flag for a person. Indicates whether a business email is on file. */
export type CrustdataPersonSearchContact = {
	/** True when a business email for this person is on file. Contact Enrich can still find one when this is false. Filterable with = or != and true or false. */
	has_business_email?: boolean | null;
};

/** The dev platform account matched to the person, as returned by /person/search. A subset of PersonDevPlatformProfile, with up to 25 owned repositories. */
export type CrustdataPersonSearchDevPlatformProfile = {
	profile_url?: string | null;
	name?: string | null;
	location?: {
		raw?: string | null;
	} | null;
	company_text?: string | null;
	bio?: string | null;
	website_url?: string | null;
	is_hireable?: boolean | null;
	public_repo_count?: number | null;
	followers?: number | null;
	following?: number | null;
	/** Up to 25 owned repositories, the most recently pushed first. */
	repos?: Array<CrustdataPersonSearchDevPlatformRepo> | null;
	total_repos?: number | null;
	total_stars?: number | null;
	max_stars?: number | null;
	median_stars?: number | null;
	all_languages?: Array<string> | null;
	all_topics?: Array<string> | null;
	metadata?: {
		/** When the account was created. */
		created_at?: string | null;
	} | null;
};

/** One owned repository on the matched dev platform account, as returned by /person/search. */
export type CrustdataPersonSearchDevPlatformRepo = {
	full_name?: string | null;
	owner?: string | null;
	is_fork?: boolean | null;
	description?: string | null;
	homepage?: string | null;
	primary_language?: string | null;
	topics?: Array<string> | null;
	license_key?: string | null;
	license_name?: string | null;
	archived?: boolean | null;
	disabled?: boolean | null;
	is_template?: boolean | null;
	has_issues?: boolean | null;
	has_projects?: boolean | null;
	has_wiki?: boolean | null;
	stars?: number | null;
	forks_count?: number | null;
	open_issues_count?: number | null;
	size?: number | null;
	github_created_at?: string | null;
	github_updated_at?: string | null;
	github_pushed_at?: string | null;
};

/** Education entry in a person profile — school, degree, field of study, location, and institution logo. */
export type CrustdataPersonSearchEducation = {
	/** Name of the educational institution. */
	school?: string | null;
	/** Degree earned at the institution. */
	degree?: string | null;
	/** Primary field of study. */
	field_of_study?: string | null;
	/** Free-text description of the education entry as it appears on the profile. May be an empty string when no description is provided. */
	description?: string | null;
	/** Geographic location of the institution, resolved into structured components. */
	location?: {
		/** Location string as it appears on the profile. */
		raw?: string | null;
		/** City component of the institution location. */
		city?: string | null;
		/** State or region component of the institution location. */
		state?: string | null;
		/** Country component of the institution location. */
		country?: string | null;
		/** Continent component of the institution location. */
		continent?: string | null;
	} | null;
	/** Year the person started at the institution. */
	start_year?: number | null;
	/** Year the person finished at the institution. */
	end_year?: number | null;
	/** Stable Crustdata-hosted permalink to the institution logo, suitable for rendering in your own interface. */
	institute_logo_permalink?: string | null;
	/** Source URL of the institution logo, when available. */
	institute_logo_url?: string | null;
	/** Identifier of the institution on the professional network. */
	professional_network_id?: string | null;
};

/** Employment entry in a person profile — includes title, company, dates, and function. */
export type CrustdataPersonSearchEmploymentDetails = {
	name?: string | null;
	professional_network_id?: string | null;
	title?: string | null;
	description?: string | null;
	location?: {
		raw?: string | null;
	} | null;
	employment_type?: string | null;
	start_date?: string | null;
	end_date?: string | null;
	is_default?: boolean | null;
	crustdata_company_id?: number | null;
	/** Stable Crustdata-hosted permalink to the company logo, suitable for rendering in your own interface. */
	company_profile_picture_permalink?: string | null;
	company_professional_network_profile_url?: string | null;
	seniority_level?: string | null;
	function_category?: string | null;
	/** Categorical tenure band for this position, counted from the position's start date. */
	years_at_company?: string | null;
	/** Whole years in this position, floored, counted from the position's start date. */
	years_at_company_raw?: number | null;
	company_headcount_latest?: number | null;
	company_headcount_range?: string | null;
	company_industries?: Array<string> | null;
	company_professional_network_industry?: string | null;
	company_type?: string | null;
	/** Lifecycle of this employer's company record in Crustdata's entity graph. `active` is a live company record; `deleted` is one Crustdata has retired; null means the employer was not resolved to a company record, so only the free-text company name on the role is available. Company Search returns… */
	company_status?: string | null;
	company_website?: string | null;
	company_headquarters_country?: string | null;
	company_hq_location?: string | null;
	company_hq_location_address_components?: Array<string> | null;
	position_id?: number | null;
	business_email_verified?: boolean | null;
};

/** Returned when you poll a background job submitted earlier that is still running. */
export type CrustdataPersonSearchRealtimeJobResponse = {
	/** Identifier of the submitted background job. Pass it back as `job_id` in a follow-up request to fetch results. */
	job_id?: string | null;
	/** Human-readable status message. */
	message?: string | null;
};

/** A person profile from realtime search, in nested dataset format matching person/search and person/enrich */
export type CrustdataPersonSearchRealtimeProfile = {
	/** Timestamp of when this profile was retrieved in real time. Useful for cache-staleness checks and audit trails. */
	updated_at?: string | null;
	basic_profile?: {
		name?: string | null;
		headline?: string | null;
		summary?: string | null;
		current_title?: string | null;
		languages?: Array<string> | null;
	} | null;
	professional_network?: {
		profile_picture_url?: string | null;
		connections?: number | null;
		location?: {
			raw?: string | null;
		} | null;
		pronoun?: string | null;
	} | null;
	social_handles?: {
		professional_network_identifier?: {
			profile_url?: string | null;
			urn?: string | null;
		} | null;
		twitter_identifier?: {
			slug?: string | null;
		} | null;
	} | null;
	contact?: {
		business_emails?: Array<{
			email?: string | null;
		}> | null;
		websites?: Array<string> | null;
	} | null;
	skills?: {
		professional_network_skills?: Array<string> | null;
	} | null;
	experience?: {
		employment_details?: {
			current?: Array<CrustdataPersonEmploymentDetails> | null;
			past?: Array<CrustdataPersonEmploymentDetails> | null;
		} | null;
	} | null;
	education?: {
		schools?: Array<CrustdataPersonEducation> | null;
	} | null;
};

/** Response from the live person search endpoint. */
export type CrustdataPersonSearchRealtimeResponse = {
	/** List of person profiles found */
	profiles?: Array<CrustdataPersonSearchRealtimeProfile> | null;
	/** Total number of profiles available based on the search */
	total_display_count?: string | null;
	/** Exact number of matching people when `total_display_count` is exact. `null` when it is approximate (for example `"2,500+"`). Not returned when you poll a background job. */
	total_count?: number | null;
};

/** One note on a search result. `code`, `path`, `matches_without` and the `resolution` fields `field`, `value` and `matches_with` are stable. `message`, `hint` and `resolution.companies[].name` are free text and may change without notice. */
export type CrustdataPersonSearchRemark = {
	/** `condition_eliminates_all`: the condition at `path` removes every result. `no_single_culprit`: no probed condition explains the empty result on its own. Later features extend this list with the codes they emit. */
	code?: string | null;
	/** Where in the request as sent the remark applies: `filters` when the whole filter is one condition, `filters.conditions[i]` for the i-th condition of the top-level `and`. Absent on `no_single_culprit`. */
	path?: string | null;
	message?: string | null;
	/** Profiles the search returns with the condition at `path` removed. */
	matches_without?: number | null;
	/** A next step, when one is known. */
	hint?: string | null;
	/** On `condition_eliminates_all` for a company name or website domain condition, when the value resolves to company records that recover profiles: the `company_id` filter to send instead. The result you received is unchanged. */
	resolution?: {
		/** The `company_id` filter path for the condition's scope. */
		field?: string | null;
		/** The company ids that are the same company as the value you sent. */
		value?: Array<number> | null;
		companies?: Array<{
			company_id?: number | null;
			name?: string | null;
		}> | null;
		/** Profiles the search returns with `field in value` OR-ed onto the condition at `path`, the rest of the request unchanged. */
		matches_with?: number | null;
	} | null;
};

/** One academic author profile matched to the person, as returned by /person/search. The same profile-level fields as PersonResearchProfile, with `articles` reduced to title, url, and publication_year, `co_authors` reduced to id and name, and no `citations_timeseries`. */
export type CrustdataPersonSearchResearchProfile = {
	id?: string | null;
	profile_url?: string | null;
	name?: string | null;
	designation?: string | null;
	affiliated_organisation?: string | null;
	verified_email_domain?: string | null;
	website?: string | null;
	research_interests?: Array<string> | null;
	thumbnail?: string | null;
	article_count?: number | null;
	co_author_count?: number | null;
	citations_count?: CrustdataPersonResearchProfileMetrics | null;
	h_index?: CrustdataPersonResearchProfileMetrics | null;
	i10_index?: CrustdataPersonResearchProfileMetrics | null;
	articles?: Array<{
		title?: string | null;
		url?: string | null;
		publication_year?: string | null;
	}> | null;
	co_authors?: Array<{
		id?: string | null;
		name?: string | null;
	}> | null;
	metadata?: {
		last_scraped_source?: string | null;
	} | null;
};

/** Paginated response from the person search endpoint containing matched profiles and pagination metadata. */
export type CrustdataPersonSearchResponse = {
	/** Array of person profiles matching the search criteria */
	profiles?: Array<CrustdataPersonSearch> | null;
	/** Opaque cursor string for fetching the next page of results. Pass this value as the cursor parameter in subsequent requests. Null when no more results are available. */
	next_cursor?: string | null;
	/** Total number of profiles matching the search criteria across all pages */
	total_count?: number | null;
	/** Qualifier for `total_count` on a search that sends `search`: `eq` when the count is exact, or `gte` when the true total is at least `total_count`. Searches with `search` return `eq` today. `null` on a filters-only search. */
	total_count_relation?: string | null;
	/** Machine-readable notes on this result. Always present, `[]` when there is nothing to say. Explain remarks appear only when the request set `explain` and the result is empty. */
	remarks?: Array<CrustdataPersonSearchRemark> | null;
	/** How each scored profile fares against the requirements read from `search.query`. Present only on a semantic search that sets `search.relevance_breakdown: true`, and absent on a preview or when the requirement check did not run. */
	relevance_breakdown?: {
		/** The requirements read from the query, 1 to 8. */
		constraints?: Array<{
			id?: string | null;
			text?: string | null;
			importance?: string | null;
		}> | null;
		/** One entry for each profile on this page that the check scored in time. Other profiles, such as those past the reranked head, have no entry. */
		profiles?: Array<{
			crustdata_person_id?: number | null;
			/** Match score from 0 to 1.25. Higher is a better match. */
			score?: number | null;
			constraints?: Array<{
				constraint_id?: string | null;
				assessment?: string | null;
				score?: number | null;
			}> | null;
		}> | null;
	} | null;
};

/** Skill signals from a person profile. */
export type CrustdataPersonSkills = {
	professional_network_skills?: Array<string> | null;
};

/** A single post authored by the enriched person or company. */
export type CrustdataPersonSocialPost = {
	/** Public URL of the post. */
	share_url?: string | null;
	/** Post text content. */
	text?: string | null;
	/** When the post was published. */
	date_posted?: string | null;
	/** Post type. Quote posts are returned as `repost_quote`. */
	post_type?: string | null;
	/** True when the post contains a video. */
	has_video?: boolean | null;
	hyperlinks?: CrustdataSocialPostHyperlinks | null;
	/** Hashtags used in the post. */
	hashtags?: Array<string> | null;
	engagement?: CrustdataSocialPostEngagement | null;
};

/** Primary industry classification for the company. */
export type CrustdataPrimaryIndustry = {
	/** Industry name (e.g., "Internet & Web Services"). */
	name?: string | null;
	/** Higher-level sector the industry belongs to. */
	sector_name?: string | null;
};

/** Suggestions for a live search field. */
export type CrustdataProfessionalNetworkAutocompleteResponse = {
	suggestions?: Array<{
		/** A value to use as is in the matching live search filter. */
		value?: string | null;
	}> | null;
};

/** Reaction counts broken down by reaction type. Only reaction types that are present on the post are returned. */
export type CrustdataReactionsByType = {
	/** Count of LIKE reactions. */
	LIKE?: number | null;
	/** Count of PRAISE reactions. */
	PRAISE?: number | null;
	/** Count of EMPATHY reactions. */
	EMPATHY?: number | null;
	/** Count of INTEREST reactions. */
	INTEREST?: number | null;
	/** Count of APPRECIATION reactions. */
	APPRECIATION?: number | null;
	/** Count of ENTERTAINMENT reactions. */
	ENTERTAINMENT?: number | null;
};

/** A reaction on a post. Returned only when `reactors` is requested in `fields` and `max_reactors` is greater than 0. */
export type CrustdataReactor = {
	/** The type of reaction this profile gave (e.g. LIKE, PRAISE, EMPATHY). */
	reaction_type?: string | null;
	/** The profile that reacted. */
	reactor?: CrustdataActor | null;
};

/** One field-level change. A `changed` scalar reports `from` and `to`. An `added` array reports `new_elements`. On a comparison operator, `value` carries the threshold that was crossed. */
export type CrustdataRecordChange = {
	field?: string | null;
	type?: string | null;
	/** Previous value, on a `changed` scalar. */
	from?: CrustdataJsonValue | null;
	/** New value, on a `changed` scalar. */
	to?: CrustdataJsonValue | null;
	/** The threshold target for a comparison operator, `null` for a plain `changed`. */
	value?: CrustdataJsonValue | null;
	/** The elements that appeared, on an `added` array. */
	new_elements?: Array<Record<string, CrustdataJsonValue>> | null;
};

/** A single employee review — summary text, pros/cons/advice, reviewer context, and category star ratings. */
export type CrustdataReview = {
	/** Unique review identifier. */
	id?: number | null;
	/** Short title or headline the reviewer gave the review. */
	summary?: string | null;
	/** Free-form "pros" text. May contain newlines and light HTML entity encoding (e.g., `&amp;`). */
	pros?: string | null;
	/** Free-form "cons" text. */
	cons?: string | null;
	/** Optional advice to management left by the reviewer. */
	advice?: string | null;
	/** Self-reported job title of the reviewer at the time of review. */
	reviewer_job_title?: string | null;
	/** Self-reported city/region of the reviewer at the time of review. */
	reviewer_location_city?: string | null;
	/** Employment status of the reviewer. */
	reviewer_employment_status?: string | null;
	/** Whether the reviewer is still employed at the company at the time of review. `"1"` = current employee, `"0"` = former employee. */
	is_current_job?: string | null;
	/** Reviewer's tenure at the company in whole years (as a string). `"0"` indicates less than one year. */
	length_of_employment?: string | null;
	/** Date the review was posted. */
	review_date?: string | null;
	/** Overall star rating for this review on a 1.0–5.0 scale. */
	overall_rating?: number | null;
	/** Category star rating for Career Opportunities. `0.0` indicates the reviewer did not rate this category. */
	career_opportunities_rating?: number | null;
	/** Category star rating for Compensation & Benefits. `0.0` indicates the reviewer did not rate this category. */
	compensation_and_benefits_rating?: number | null;
	/** Category star rating for Culture & Values. `0.0` indicates the reviewer did not rate this category. */
	culture_and_values_rating?: number | null;
	/** Category star rating for Diversity & Inclusion. `0.0` indicates the reviewer did not rate this category. */
	diversity_and_inclusion_rating?: number | null;
	/** Category star rating for Work/Life Balance. `0.0` indicates the reviewer did not rate this category. */
	work_life_balance_rating?: number | null;
	/** Category star rating for Senior Management. `0.0` indicates the reviewer did not rate this category. */
	senior_management_rating?: number | null;
	/** Reviewer's sentiment about the company's business outlook. */
	business_outlook_rating?: string | null;
	/** Reviewer's approval of the CEO. */
	ceo_rating?: string | null;
	/** Whether the reviewer would recommend the company to a friend. */
	recommend_to_friend_rating?: string | null;
};

/** One delivery attempt made by this run, with the records it carried. */
export type CrustdataRunDelivery = {
	sent_at?: string | null;
	http_status?: number | null;
	/** The delivered content, in its stored form. */
	payload?: {
		subscription_id?: number | null;
		/** The watch's internal event type, `indb:<kind>:<dataset>`. */
		event_type?: string | null;
		timestamp?: string | null;
		/** One entry per delivered record, in its stored form. Every entry carries a stable `uid` and the record itself under `record`. An entity entry adds `changes`; a discovery entry adds `entity_id` and `updated_at`. The `record` is the same shape your channel receives, so a watch's results are… */
		notifications?: Array<Record<string, CrustdataJsonValue>> | null;
	} | null;
};

/** One entry in the run's activity log, recording what a pipeline stage did and when. */
export type CrustdataRunLogEntry = {
	/** What happened at this point in the run. */
	activity?: string | null;
	timestamp?: string | null;
};

/** A Slack incoming webhook. The URL must be a genuine `https://hooks.slack.com/services/...` webhook; any other URL fails delivery. */
export type CrustdataSlackChannel = {
	type?: string | null;
	webhook_url?: string | null;
};

/** One indexed post. Every group is present unless narrowed with `fields`. */
export type CrustdataSocialPostDb = {
	/** Post URN, the stable post id. */
	share_urn?: string | null;
	backend_urn?: string | null;
	entity_urn?: string | null;
	/** URN of the original post on reposts. Empty string on original posts. */
	parent_post_urn?: string | null;
	/** Public URL of the post. */
	share_url?: string | null;
	text?: string | null;
	post_type?: string | null;
	is_edited?: boolean | null;
	has_video?: boolean | null;
	/** ISO-8601 UTC timestamp. */
	date_posted?: string | null;
	hashtags?: Array<string> | null;
	/** Attachment classes present on the post (video, image, document, article, poll). */
	content_types?: Array<string> | null;
	actor?: CrustdataSocialPostDbAuthor | null;
	reposter?: CrustdataSocialPostDbAuthor | null;
	engagement?: {
		total_reactions?: number | null;
		total_comments?: number | null;
		num_shares?: number | null;
		reactions_by_type?: CrustdataSocialPostDbReactionsByType | null;
	} | null;
	hyperlinks?: {
		company_professional_network_urls?: Array<string> | null;
		person_professional_network_urls?: Array<string> | null;
		other_urls?: Array<string> | null;
		media_urls?: Array<string> | null;
	} | null;
	/** Crustdata ids resolved from the profile and company links in the post. */
	mentions?: {
		person_ids?: Array<number> | null;
		company_ids?: Array<number> | null;
	} | null;
	document?: {
		title?: string | null;
		url?: string | null;
		page_count?: number | null;
	} | null;
	article?: {
		title?: string | null;
		url?: string | null;
	} | null;
	poll?: {
		question?: string | null;
		multi_select?: boolean | null;
		total_voters?: number | null;
		closed?: boolean | null;
		options?: Array<string> | null;
	} | null;
	/** Every reaction on the post, returned in full. */
	reactors?: Array<{
		reaction_type?: string | null;
		reactor?: CrustdataSocialPostDbActor | null;
	}> | null;
	/** Every comment on the post, returned in full. */
	comments?: Array<{
		comment_urn?: string | null;
		comment_text?: string | null;
		permalink?: string | null;
		/** ISO-8601 UTC timestamp. */
		created_at?: string | null;
		commenter?: CrustdataSocialPostDbActor | null;
		comment_reactions?: CrustdataSocialPostDbReactionsByType | null;
	}> | null;
	metadata?: {
		/** ISO-8601 UTC timestamp of the last update to the post record. */
		data_updated_at?: string | null;
	} | null;
};

/** A reacting or commenting person or company, nested under `reactors[].reactor` and `comments[].commenter`. */
export type CrustdataSocialPostDbActor = {
	actor_type?: string | null;
	/** Crustdata person id or company id, per `actor_type`. */
	crustdata_entity_id?: number | null;
	linkedin_id?: string | null;
	professional_network_urn?: string | null;
	professional_network_url?: string | null;
	name?: string | null;
	headline?: string | null;
	/** Free-text location. */
	location?: string | null;
	title?: string | null;
	company?: string | null;
	industry?: string | null;
	profile_picture_url?: string | null;
};

/** The post author (`actor`) or the resharing account (`reposter`). Keys the source record lacks are omitted rather than returned as null. */
export type CrustdataSocialPostDbAuthor = {
	actor_type?: string | null;
	/** Crustdata person id or company id, per `actor_type`. */
	crustdata_entity_id?: number | null;
	/** Numeric professional network id, when known. */
	linkedin_id?: string | null;
	/** Profile URN in URL form. */
	professional_network_urn?: string | null;
	/** Public profile URL. */
	professional_network_url?: string | null;
	name?: string | null;
	headline?: string | null;
	/** Current job title. People only. */
	title?: string | null;
	/** Current employer name. People only. */
	company_name?: string | null;
	industry?: string | null;
	location?: {
		raw?: string | null;
		city?: string | null;
		state?: string | null;
		country?: string | null;
		continent?: string | null;
	} | null;
	profile_picture_url?: string | null;
};

/** Reaction counts by type. Every key is present. */
export type CrustdataSocialPostDbReactionsByType = {
	LIKE?: number | null;
	PRAISE?: number | null;
	EMPATHY?: number | null;
	INTEREST?: number | null;
	APPRECIATION?: number | null;
	ENTERTAINMENT?: number | null;
};

export type CrustdataSocialPostDbSearchResponse = {
	/** Matching posts for the current page. Empty when `limit` is 0 or nothing matches. */
	posts?: Array<CrustdataSocialPostDb> | null;
	/** Opaque cursor for the next page. `null` on the last page and on `limit: 0` queries. */
	next_cursor?: string | null;
	/** Total number of posts matching the filter across all pages. */
	total_count?: number | null;
};

/** Post-level engagement counts. */
export type CrustdataSocialPostEngagement = {
	total_reactions?: number | null;
	total_comments?: number | null;
	num_shares?: number | null;
	reactions_by_type?: CrustdataSocialPostReactionsByType | null;
} | null;

/** Response from the social post enrich endpoint. Posts are wrapped in a `posts` array. */
export type CrustdataSocialPostEnrichResponse = {
	/** List of social posts. Empty array when no posts are found. */
	posts?: Array<CrustdataSocialPostSocialPost> | null;
};

/** URLs extracted from the post body. */
export type CrustdataSocialPostHyperlinks = {
	/** Company page URLs mentioned in the post. */
	company_professional_network_urls?: Array<string> | null;
	/** Person profile URLs mentioned in the post. */
	person_professional_network_urls?: Array<string> | null;
	/** Other URLs mentioned in the post. */
	other_urls?: Array<string> | null;
	/** Image and video attachment URLs. */
	media_urls?: Array<string> | null;
} | null;

/** Reaction counts broken down by type. Only reaction types present on the post are returned. */
export type CrustdataSocialPostReactionsByType = {
	LIKE?: number | null;
	PRAISE?: number | null;
	EMPATHY?: number | null;
	INTEREST?: number | null;
	APPRECIATION?: number | null;
	ENTERTAINMENT?: number | null;
} | null;

/** The base fields of a social post. `SocialPost` adds the optional `reactors` and `comments` arrays. */
export type CrustdataSocialPostSearchItem = {
	/** The post author (person or company). */
	actor?: CrustdataActor | null;
	/** The reposting actor. Present only when the post is a repost (`post_type` is `repost_without_thoughts` or `repost_quote`). */
	reposter?: CrustdataActor | null;
	/** Internal URN of the post. */
	backend_urn?: string | null;
	/** Internal share URN of the post. */
	share_urn?: string | null;
	/** Public URL of the post. */
	share_url?: string | null;
	/** Post text content. */
	text?: string | null;
	/** Date the post was published (YYYY-MM-DD). */
	date_posted?: string | null;
	/** Post type. */
	post_type?: string | null;
	/** True when the post contains a video. */
	has_video?: boolean | null;
	/** URLs extracted from the post body. */
	hyperlinks?: CrustdataHyperlinks | null;
	/** Post-level engagement counts. */
	engagement?: CrustdataEngagement | null;
};

/** Social posts matching the keyword and filters. Returned as a top-level array (no wrapper object). Each post carries `reactors` and `comments` only when you name them in `fields`. */
export type CrustdataSocialPostSearchResponse =
	Array<CrustdataSocialPostSocialPost>;

/** A social post as returned by the search and enrich endpoints: the base post fields plus the optional `reactors` and `comments` arrays. Each array comes back only when you name it in `fields`. */
export type CrustdataSocialPostSocialPost = CrustdataSocialPostSearchItem & {
	/** Reactions on the post. Returned only when `reactors` is in `fields`. */
	reactors?: Array<CrustdataReactor> | null;
	/** Comments on the post. Returned only when `comments` is in `fields`. */
	comments?: Array<CrustdataComment> | null;
};

/** One sort key. Only indexed, sortable fields of the dataset may be sorted on; anything else returns `400` at create time. */
export type CrustdataSortSpec = {
	/** Dot-path of the field to sort by. */
	field?: string | null;
	/** Sort direction. */
	order?: string | null;
};

/** The result of a test send, carrying what each channel answered and the exact envelope that was delivered. */
export type CrustdataTestSendResponse = {
	/** One entry per channel the test was sent to. Empty when `deliver` was `false`. */
	delivered?: Array<CrustdataDeliveryAttempt> | null;
	envelope?: CrustdataNotificationEnvelope | null;
};

/** One `track` leaf: the change on one field that fires a notification. The operator must match the field's shape, so `changed` needs a scalar path and `added` needs an array path. Mixing them returns `400`. An `added` leaf may carry `keys` to say which fields identify an element of the array. */
export type CrustdataTrackCondition = {
	/** Dot-path into the record, addressing the same structure the dataset's enrich endpoint returns: the fields of `POST /person/enrich` or `POST /company/enrich` are the fields a watch can track, and there is no separate list. An array path takes `added`; a field inside an array's items, or any… */
	field?: string | null;
	/** `changed` fires when a scalar becomes different from the last snapshot. `added` fires when a new element appears in an array. `increased` and `decreased` fire when a number moves up or down from the last snapshot, for example `headcount.total` growing; they take no `value` and are refused on a… */
	type?: string | null;
	/** Which fields identify an element of the array, in place of the identity the dataset gives it. Valid only with `added`: on any other operator the create returns `400` with `track: 'keys' is only valid with 'added', not '<type>'`. A string entry is one field; a nested entry is a composite of… */
	keys?: Array<string | Array<string>> | null;
	/** The threshold to compare against. Required for the comparison operators, omitted for `changed`, `added`, `increased` and `decreased`. */
	value?: CrustdataJsonValue | null;
};

/** A group of track conditions. An `or` group fires if any child fires. An `and` group fires only when all conditions hold and at least one just became true. Groups nest. */
export type CrustdataTrackConditionGroup = {
	op?: string | null;
	conditions?: Array<
		CrustdataTrackCondition | CrustdataTrackConditionGroup
	> | null;
};

/** One charge line on a request. */
export type CrustdataUsageCostComponent = {
	/** Stable id of what was charged, for example `person.business_email` or `person.search_field.experience`. This id does not change, so key reports and alerts on it. */
	component?: string | null;
	/** Display name for the component. It can be reworded at any time, so do not key on it. */
	label?: string | null;
	/** Units charged. */
	quantity?: number | null;
	/** Credits per unit. */
	unit_price?: number | null;
	/** Credits charged for this line. */
	credits?: number | null;
};

/** Failed requests to one endpoint that got back the same error. */
export type CrustdataUsageErrorGroup = {
	endpoint?: string | null;
	/** The error message with your values masked as `<v>`, `<n>`, `<values>` or `<list>`. Pass it to `GET /account/usage/events` as `error_key` to list the requests. */
	error_key?: string | null;
	/** `request`: change the call. `account`: credits or field access. `server`: failed on our side, retry. `no_results`: the request was valid and nothing matched. */
	kind?: string | null;
	/** The status the group's requests got back most often. */
	http_status?: number | null;
	/** The `error.type` the group's requests got back most often. */
	error_type?: string | null;
	/** Failed requests in the group. */
	count?: number | null;
	/** When the latest request in the group was made, ISO 8601 in UTC with a `+00:00` offset. */
	last_seen?: string | null;
	/** One request in the group. Open it with `GET /account/usage/events/{request_id}`. */
	example_event_id?: string | null;
};

/** Your team's failed requests, grouped. */
export type CrustdataUsageErrorsResponse = {
	/** Failed requests across the groups returned. */
	total_errors?: number | null;
	/** Failed requests per `kind` across the groups returned. Every kind is present, at `0` when it has none. */
	by_kind?: {
		request?: number | null;
		account?: number | null;
		server?: number | null;
		no_results?: number | null;
	} | null;
	/** Error groups, most frequent first. At most 1000. */
	groups?: Array<CrustdataUsageErrorGroup> | null;
	/** `true` when more than 1000 groups matched and the list was cut. */
	truncated?: boolean | null;
};

/** One API request your team made. */
export type CrustdataUsageEvent = {
	/** The request id, the same value as the `X-Request-Id` header on the original response. */
	event_id?: string | null;
	/** When the request was made, ISO 8601 in UTC with a `+00:00` offset. */
	ts?: string | null;
	/** Your team's id. */
	team_id?: number | null;
	/** Your team's id, the same value as `team_id`. Usage is recorded per team, not per user. */
	user_id?: number | null;
	/** The API key that made the request. `null` when the request is not tied to a key, such as a watch run or a request refused with a `429`. */
	api_key_id?: number | null;
	/** Where the request came from. Values seen today are `api`, `mcp`, `cli`, `dashboard`, `batch`, `watcher`, `export`, and `gateway` for a request refused before it reached the API, such as a `429`. */
	client_surface?: string | null;
	/** The client detected from the request, for example `python`, `node`, `curl` or `claude-code`. It comes from the MCP client tag, the CLI's user agent, or a category based on your `User-Agent` header. New values can appear at any time. Empty for batch jobs, watches and exports, and usually for… */
	client_platform?: string | null;
	/** The `User-Agent` header you sent. */
	user_agent?: string | null;
	/** The IP address the request came from. */
	client_ip?: string | null;
	/** The product the request belongs to, for example `person_enrich`. */
	product?: string | null;
	/** The endpoint, as a route template when it has path parameters, for example `/watch/person/:watch_id/runs`. The actual values are in `request.path_params` on the single-event endpoint. */
	endpoint?: string | null;
	/** The HTTP method. */
	method?: string | null;
	/** The `x-api-version` header you sent. A call you make outside the versioned data API records `legacy` whatever header it carried, for example `/watch/...`, `/watcher/...`, `/screener/...`, and `/agent/searches/...`. This rule covers calls you make, not a watch's delivery rows under… */
	api_version?: string | null;
	/** The status code returned. */
	http_status?: number | null;
	/** `2xx`, `3xx`, `4xx` or `5xx`. */
	status_class?: string | null;
	/** The `error.type` returned on a failure, for example `invalid_request`. Empty on a success. */
	error_type?: string | null;
	/** The error group the request belongs to in `GET /account/usage/errors`. Empty on a success and on a `429`. */
	error_key?: string | null;
	/** Results the request returned. */
	result_count?: number | null;
	/** Time the request took on the server, in milliseconds. `null` on a job's row when the job has no recorded start time. */
	latency_ms?: number | null;
	/** Credits charged, the same number the original response returned in `X-Credits-Used`. */
	credits_used?: number | null;
	/** The charge lines. Their `credits` add up to `credits_used`, and lines charged at 0 credits are kept. Empty when nothing was charged. */
	cost_components?: Array<CrustdataUsageCostComponent> | null;
	/** Ids of the job that made the request, when there is one, such as `batch_job_id`, `search_job_id`, `watch_id`, `export_id` and `export_run_id`. Empty for a direct API call. */
	linked_ids?: Record<string, string> | null;
};

/** An event plus the request that was stored for it. */
export type CrustdataUsageEventDetail = CrustdataUsageEvent & {
	/** What was sent. `null` when the stored copy is no longer available. */
	request?: {
		/** The request body. */
		body?: Record<string, CrustdataJsonValue> | null;
		/** The query parameters. */
		query_params?: Record<string, CrustdataJsonValue> | null;
		/** The path parameters, for endpoints whose `endpoint` is a route template. */
		path_params?: Record<string, CrustdataJsonValue> | null;
	} | null;
	/** The request headers from a fixed list: `accept`, `accept-encoding`, `accept-language`, `apikey`, `authorization`, `content-length`, `content-type`, `user-agent`, and `x-api-version`. Any other header you sent is left out. `authorization` and `apikey` are shown as `<redacted>`. `null` when the… */
	headers?: Record<string, string> | null;
	/** The error body a failed request got back, redacted. JSON when it was JSON, a string when it was not or was cut at 32 KB. `null` on a success, on a `429`, and when the stored copy is no longer available. */
	response?: CrustdataJsonValue | null;
};

/** One page of usage events, newest first. */
export type CrustdataUsageEventsResponse = {
	/** The events on this page, newest first. */
	events?: Array<CrustdataUsageEvent> | null;
	/** `true` when another page exists. */
	has_more?: boolean | null;
	/** Pass as `cursor` to get the next page. `null` on the last page. */
	next_cursor?: string | null;
};

/** Usage totals, one row per combination of the grouped dimensions. */
export type CrustdataUsageSummaryResponse = {
	/** The rows. A single row when `group_by` is omitted. At most 20,000; a grouping that would return more is refused with a `400`. */
	buckets?: Array<CrustdataUsageSummaryRow> | null;
};

/** One row of a usage summary. It carries a key for each dimension you grouped by, then the totals. Rows grouped by `component` carry `label` and `quantity` in place of `errors` and `results`. */
export type CrustdataUsageSummaryRow = {
	/** Present when grouped by `day`. The instant the bucket opens, a date such as `2026-09-21` on `bucket=1d` and a timestamp such as `2026-09-23T14:00:00+00:00` on `bucket=1h`. */
	bucket_start?: string | null;
	/** Present when grouped by `product`. */
	product?: string | null;
	/** Present when grouped by `endpoint`. */
	endpoint?: string | null;
	/** Present when grouped by `component`. The stable charge component id, the same one an event's `cost_components` carry. */
	component?: string | null;
	/** Present when grouped by `component`. Display name for the component. It can be reworded, so key on `component`. */
	label?: string | null;
	/** Present when grouped by `api_key_id`. `0` for usage not tied to an API key, such as data exports, watch runs, and requests refused with a `429`. */
	api_key_id?: number | null;
	/** Present when grouped by `client_surface`. */
	client_surface?: string | null;
	/** Present when grouped by `client_platform`. The tool or runtime that made the call, the same value an event's `client_platform` carries. Empty for batch jobs, watches and exports, and usually for requests refused with a `429`. */
	client_platform?: string | null;
	/** Present when grouped by `status_class`. */
	status_class?: string | null;
	/** Requests in the row. On a `component` row, the requests that carried that component. */
	requests?: number | null;
	/** Credits charged. On a `component` row, the credits charged for that component alone. */
	credits?: number | null;
	/** Requests that returned a status of `400` or higher. Absent on `component` rows. */
	errors?: number | null;
	/** Results returned across the requests. Absent on `component` rows. */
	results?: number | null;
	/** Units of the component charged. Present only on `component` rows. */
	quantity?: number | null;
};

/** What this watch will be charged, at the settings it was asked about. */
export type CrustdataWatchPreviewCredits = {
	/** Credits per delivered record (discovery) or per change found (entity), at the tier this body describes. Read it before arming: on a discovery watch the tier is fixed at creation, so this is the rate for the life of the watch. */
	per_notification?: number | null;
};

/** What one delivered watch notification costs at one kind and freshness. */
export type CrustdataWatchRate = {
	/** `entity` watches a list of records; `discovery` watches a search for new matches. */
	kind?: string | null;
	/** The SLA in days, the watch's `config.refresh_frequency_days`. */
	freshness?: number | null;
	/** Credits for each record a notification delivers. */
	credits?: number | null;
};

/** One run of a watch, as it appears in run history. */
export type CrustdataWatchRun = {
	id?: number | null;
	started_at?: string | null;
	completed_at?: string | null;
	status?: string | null;
	/** Why the run did not deliver. Set on a `FAILED` or `SKIPPED` run. A `FAILED` run can carry: - `UNSUPPORTED_WATCH_TYPE`: the watch's kind and dataset have no runner. - `TOO_BROAD`: a lookup across datasets matched more records than a watch may track. - `NOT_ENTITLED`: the owner no longer has… */
	failure_reason?: string | null;
	/** What the run started from. On a discovery watch, everything the query returned before the new-record check and the cap; on a realtime discovery watch, the rows the live retrieval returned. On an entity watch, the identifiers you listed in `entities`. */
	records_searched?: number | null;
	/** Entity watches only. Identifiers that resolved to a record Crustdata holds. A gap between this and `records_searched` is the part of your list that matches nothing, which a run would otherwise pass over in silence. `null` on a discovery run. */
	records_matched?: number | null;
	/** Discovery watches only. Matches an earlier run already handled, so `records_searched` minus `records_stale` is `records_after_filter`. On a job or post watch it counts the records posted before the last run. `null` on an entity run. */
	records_stale?: number | null;
	/** New records the run found, before the cap. On a discovery watch, the new matches. On an entity watch, the entities that changed, and on its first run every subject Crustdata resolved. */
	records_after_filter?: number | null;
	/** Records this run delivered. It is below `records_after_filter` when the cap cut the run short. */
	new_records_count?: number | null;
	/** Credits this run charged. `0` on a baseline run and on a run that found nothing. */
	credits_deducted?: number | null;
	/** Status the delivery channel answered with. A non-2xx here means the run found matches and the delivery itself was rejected, so check it before concluding that a quiet channel means nothing happened. On a watch with several channels the webhook wins: you get the webhook's status when the run sent… */
	notification_http_status?: number | null;
};

/** One run in full, with its counts, its activity log, and its deliveries. */
export type CrustdataWatchRunSummary = {
	id?: number | null;
	started_at?: string | null;
	completed_at?: string | null;
	status?: string | null;
	/** Why the run did not deliver. Same values as `failure_reason` on the runs list. */
	failure_reason?: string | null;
	/** What the run started from. On a discovery watch, everything the query returned before the new-record check and the cap; on a realtime discovery watch, the rows the live retrieval returned. On an entity watch, the identifiers you listed in `entities`. */
	records_searched?: number | null;
	/** Entity watches only. Identifiers that resolved to a record Crustdata holds. A gap between this and `records_searched` is the part of your list that matches nothing, which a run would otherwise pass over in silence. `null` on a discovery run. */
	records_matched?: number | null;
	/** Discovery watches only. Matches an earlier run already handled, so `records_searched` minus `records_stale` is `records_after_filter`. On a job or post watch it counts the records posted before the last run. `null` on an entity run. */
	records_stale?: number | null;
	/** New records the run found, before the cap. On a discovery watch, the new matches. On an entity watch, the entities that changed, and on its first run every subject Crustdata resolved. */
	records_after_filter?: number | null;
	/** Records this run delivered. It is below `records_after_filter` when the cap cut the run short. */
	new_records_count?: number | null;
	credits_deducted?: number | null;
	/** The run's per-stage activity log. */
	logs?: Array<CrustdataRunLogEntry> | null;
	/** A fresh link to one NDJSON file holding every record of the run, on `inline` and `link` watches alike. `null` when the run delivered nothing, or when the file cannot be read right now. The records are then still under `notifications`. Fetch `url` with a plain `GET` and no `authorization` header. */
	records_download?: {
		url?: string | null;
		format?: string | null;
		/** Size of the file. */
		bytes?: number | null;
		/** When `url` stops working. */
		expires_at?: string | null;
	} | null;
	/** Present and `true` only when the request carried `?preview=true`. */
	preview?: boolean | null;
	/** Every delivery this run attempted, with the records it carried. Empty unless `status` is `SUCCESS`: a run can leave rows behind without ever paying for or delivering them, and those rows are not readable here. Left out of the response when `records_download.bytes` is over 25 MB and the request… */
	notifications?: Array<CrustdataRunDelivery> | null;
};

/** A page of runs, newest first. */
export type CrustdataWatchRunsResponse = {
	runs?: Array<CrustdataWatchRun> | null;
	/** Pass this back as `cursor` for the next page. `null` on the last page. */
	next_cursor?: number | null;
	/** All runs matching the query, not just this page. */
	total_count?: number | null;
};

/** How often the watch runs. Interval is the only trigger type today. */
export type CrustdataWatchTrigger = {
	/** Trigger type. */
	type?: string | null;
	/** Hours between runs, for example `1`, `6`, `24`, or `168`. */
	every_hours?: number | null;
};

/** Array of fetch results, one per URL in the request. */
export type CrustdataWebFetchResponse = Array<CrustdataWebFetchResult>;

/** Result for a single URL fetch. When the fetch fails, success is false, url is the URL you sent, timestamp, title, and content are null, and error and message say why. */
export type CrustdataWebFetchResult = {
	/** Whether the content was fetched successfully for this URL. */
	success?: boolean | null;
	/** The URL that was fetched. On a failed entry, the URL you sent. */
	url?: string | null;
	/** Unix timestamp (seconds) of when the content was fetched. Null if the fetch failed. */
	timestamp?: number | null;
	/** The title of the fetched webpage from the HTML title tag. Null if the fetch failed. */
	title?: string | null;
	/** The full HTML content of the fetched webpage. Null if the fetch failed. */
	content?: string | null;
	/** The page's own HTTP status. Present on successful entries only. */
	http_status?: number | null;
	/** Why the fetch failed. Present on failed entries only. */
	error?: string | null;
	/** A readable description of the failure. Present on failed entries only. */
	message?: string | null;
	/** The status the fetch service answered with. Present on failed entries only. */
	status_code?: number | null;
	/** Where the failure came from. Present on failed entries only. */
	source?: string | null;
	/** Whether retrying the URL may succeed. Present on failed entries only. */
	retryable?: boolean | null;
};

/** Metadata about the search results. */
export type CrustdataWebSearchMetadata = {
	/** Total number of results returned across all pages. */
	total_results?: number | null;
	/** List of page numbers that failed to return results. */
	failed_pages?: Array<number> | null;
	/** List of page numbers that returned no results. */
	empty_pages?: Array<number> | null;
};

/** Response object for a web search request. */
export type CrustdataWebSearchResponse = {
	/** Whether the search was executed successfully. */
	success?: boolean | null;
	/** The original search query that was submitted. */
	query?: string | null;
	/** Unix timestamp in milliseconds when the search was performed. */
	timestamp?: number | null;
	/** Array of search result entries. */
	results?: Array<CrustdataWebSearchResult> | null;
	metadata?: CrustdataWebSearchMetadata | null;
};

/** A single search result entry. The fields present vary by source type. Web/news results have title, url, snippet, position. Academic article results add authors, citations, pdf_url, and a metadata string. Academic author results have name, affiliation, interests, articles, and citation metrics.… */
export type CrustdataWebSearchResult = {
	/** The source type that returned this result. */
	source?: string | null;
	/** The title of the search result page. For the `ai` source, this is typically the generated overview title (for example, "AI Overview"). */
	title?: string | null;
	/** The URL of the search result page or academic author profile. */
	url?: string | null;
	/** A brief text snippet or description from the search result. Present for the `web`, `news`, and `scholar-articles` sources. */
	snippet?: string | null;
	/** The 1-based position of this result in the search results list. Present for the `web`, `news`, and `scholar-articles` sources. */
	position?: number | null;
	/** Citation metadata string for `scholar-articles` results (e.g., author, year, publisher). */
	metadata?: string | null;
	/** URL to the PDF version of the article. Present for the `scholar-articles` source. */
	pdf_url?: string | null;
	/** List of authors. Present for the `scholar-articles` source. */
	authors?: Array<{
		/** The author's name. */
		name?: string | null;
		/** URL to the author's academic profile page. Null if not available. */
		profile_url?: string | null;
		/** Academic profile ID. Null if not available. */
		profile_id?: string | null;
	}> | null;
	/** Citation count. For `scholar-articles`, an integer. For `scholar-author`, an object with "all" and "since_2020" counts. */
	citations?:
		| (
				| number
				| {
						/** All-time citation count. */
						all?: number | null;
						/** Citation count since 2020. */
						since_2020?: number | null;
				  }
		  )
		| null;
	/** The author's full name. Present for the `scholar-author` source. */
	name?: string | null;
	/** The author's institutional affiliation. Present for the `scholar-author` source. */
	affiliation?: string | null;
	/** The author's personal or institutional website URL. Present for the `scholar-author` source. */
	website?: string | null;
	/** List of research interest areas. Present for the `scholar-author` source. */
	interests?: Array<{
		/** The interest topic name. */
		title?: string | null;
		/** Link to search for authors with this interest on the academic search source. */
		link?: string | null;
	}> | null;
	/** URL to the author's profile photo. Present for the `scholar-author` source. */
	thumbnail?: string | null;
	/** H-index metrics. Present for the `scholar-author` source. */
	h_index?: {
		/** All-time h-index. */
		all?: number | null;
		/** H-index since 2020. */
		since_2020?: number | null;
	} | null;
	/** i10-index metrics. Present for the `scholar-author` source. */
	i10_index?: {
		/** All-time i10-index. */
		all?: number | null;
		/** i10-index since 2020. */
		since_2020?: number | null;
	} | null;
	/** List of the author's top publications. Present for the `scholar-author` source. */
	articles?: Array<{
		/** The article title. */
		title?: string | null;
		/** URL to the academic article detail page. */
		url?: string | null;
		/** Publication year. */
		year?: string | null;
		/** Number of citations as a string. */
		citations?: string | null;
		/** Comma-separated list of author names. */
		authors?: string | null;
		/** Publication venue and details. */
		publication?: string | null;
	}> | null;
	/** Generated overview content. Present for the `ai` source instead of snippet. */
	content?: string | null;
	/** Source references cited in the generated overview. Present for the `ai` source. */
	references?: Array<{
		/** The reference article title. */
		title?: string | null;
		/** URL to the reference source. */
		url?: string | null;
		/** A snippet from the reference source. */
		snippet?: string | null;
	}> | null;
	/** Images included in the generated overview response. Present for the `ai` source. */
	images?: Array<{
		/** URL or base64-encoded data URL of the image. */
		url?: string | null;
		/** Alt text for the image. */
		alt?: string | null;
		/** Image width in pixels (0 if unknown). */
		width?: number | null;
		/** Image height in pixels (0 if unknown). */
		height?: number | null;
	}> | null;
};

/** An HTTPS endpoint you control. Deliveries are signed, and a URL that resolves to a private, loopback, or link-local address is rejected. */
export type CrustdataWebhookChannel = {
	type?: string | null;
	/** Public `http(s)` URL to POST each notification to. */
	url?: string | null;
	/** Extra headers to send with each delivery, for routing or authentication on your side. */
	headers?: Record<string, string> | null;
};

export type CrustdataOperationInputs = {
	'account.getCredits': Record<string, never>;
	'account.listEndpoints': {
		/** Return only the endpoint at this exact path, for example `/company/enrich`. The match is exact and case-sensitive: the leading slash is required, a trailing slash does not match, and a prefix such as `/company` matches nothing. Any path that does not match returns an empty `endpoints` array… */
		path?: string;
		/** Return only endpoints in this product category. Matching is case-insensitive, so `Company`, `company`, and `COMPANY` all return the same 8 entries. On the `2025-11-01` version the categories are `Company`, `Person`, `Jobs`, `Web`, `Social`, and `Other`. An unknown category returns an empty… */
		category?: string;
		/** Return only endpoints with this access status. The value is case-sensitive and must be lowercase. Any other value, including `Enabled`, returns `400`. */
		status?: 'enabled' | 'disabled';
	};
	'agentSearches.cancel': {
		/** The `search_id` that the start returned. */
		search_id: string;
	};
	'agentSearches.events.list': {
		/** The `search_id` that the start returned. */
		search_id: string;
		/** Return the events after this `seq`, a whole number from 0 to 2147483647. Default 0. */
		after?: number;
		/** The same cursor as `after`, as an event-stream client sends it on a reconnect. It wins over `after`. */
		lastEventId?: string;
	};
	'agentSearches.get': {
		/** The `search_id` that the start returned. */
		search_id: string;
	};
	'agentSearches.list': {
		/** The most entries on one page, from 1 to 100. */
		limit?: number;
		/** The `next_cursor` of the page before. Leave it out for the first page. */
		cursor?: string;
	};
	'agentSearches.run': {
		/** 1 to 255 printable ASCII characters. A start that repeats a key of your account with the same query returns the first search instead of starting a new one. The same key with a different query returns `409`. */
		idempotencyKey?: string;
		/** The question in plain words, with no NUL character. Name the entity you want (people, companies or jobs) and the requirements. */
		query: string;
	};
	'batches.get': {
		/** The batch job ID returned at submit time. */
		batch_id: string;
	};
	'batches.list': {
		/** Maximum number of jobs to return per page. Values outside 1-100 are clamped into range. */
		limit?: number;
		/** Return only jobs in this status. Any other value returns `400`. */
		status?: 'pending' | 'processing' | 'completed' | 'failed';
		/** The `next_cursor` value from the previous page (the batch ID of that page's last job). Omit on the first page. */
		cursor?: string;
	};
	'batches.runCompanyEnrich': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Company names to enrich. Maximum 10,000 identifiers per job — larger submissions are rejected with `400`. */
		names?: string | Array<string>;
		/** Company website domains to enrich. Maximum 10,000 identifiers per job — larger submissions are rejected with `400`. */
		domains?: string | Array<string>;
		/** Company profile URLs to enrich. Maximum 10,000 identifiers per job — larger submissions are rejected with `400`. */
		professional_network_profile_urls?: string | Array<string>;
		/** Crustdata company IDs to enrich. Maximum 10,000 identifiers per job — larger submissions are rejected with `400`. */
		crustdata_company_ids?: string | Array<number>;
		/** Optional list of dotted field paths to include in each company record (also accepted as a single comma-separated string). When omitted, the default `basic_info` field set is returned; requested fields are returned in addition to the defaults. An unsupported value returns `400` with the full list… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
		/** Optional internal processing chunk size (number of identifiers per processing unit). Values outside 10-1000 return `400`. */
		chunk_size?: number;
	};
	'batches.runCompanyLiveSearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Flat list of live company search filter objects. Not the `{op, conditions}` group used by database search — sending a non-list returns `400`. */
		filters: Array<CrustdataLiveCompanySearchFilterInput>;
		/** Total number of records the job will produce. Clamped to the cap of **1,000** — asking for more is silently reduced to the cap, not rejected. Defaults to the cap when omitted. Zero or negative values return `400`. */
		max_results?: number;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, all fields permitted for your account are returned. Records in the results file contain exactly the requested fields. The selectable fields are the same as the… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runCompanySearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		filters: CrustdataBatchSearchFilterGroupInput;
		/** Optional sort directives applied to matched companies in order, identical to the non-batch `/company/search` `sorts` parameter. */
		sorts?: Array<CrustdataBatchSearchSortInput>;
		/** Total number of records the job will produce. Clamped to the cap of **10,000** — asking for more is silently reduced to the cap, not rejected. Defaults to the cap when omitted. Zero or negative values return `400`. */
		max_results?: number;
		/** Optional internal page-size hint controlling how many records are fetched per page while the job paginates. It does not limit how many records you get back — use `max_results` for that. */
		limit_per_page?: number;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, all fields permitted for your account are returned. Records in the results file contain exactly the requested fields. The selectable fields are the same as the… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runJobLiveSearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Crustdata company IDs whose live job listings to fetch. Maximum **10** per job; larger submissions are rejected with `400`. Must be a JSON array of integers; a comma-separated string returns `400`. Resolve IDs from a name, domain, or profile URL with `/company/identify`. */
		crustdata_company_ids: Array<number>;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, all fields permitted for your account are returned. The selectable fields are the same as the non-batch `/job/professional_network/search/live` endpoint. */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runJobSearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Crustdata company IDs whose job listings to retrieve. Maximum **10** per job — larger submissions are rejected with `400`. Must be a JSON array of integers; a comma-separated string returns `400`. Resolve IDs from a name, domain, or profile URL with the free `/company/identify` endpoint. */
		crustdata_company_ids: Array<number>;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, all fields permitted for your account are returned. An unsupported value returns `400` with the full list of selectable fields in `metadata.available_fields`. The… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runPersonContactEnrich': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Person profile URLs to enrich. Maximum 1,000 identifiers per job, larger submissions are rejected with `400`. Also accepted as a single comma-separated string. */
		professional_network_profile_urls?: string | Array<string>;
		/** Crustdata person IDs to enrich, as integers or digit strings. Maximum 1,000 identifiers per job, larger submissions are rejected with `400`. Also accepted as a single comma-separated string. */
		crustdata_person_ids?: string | Array<number>;
		/** Required, non-empty list naming which contact kinds to retrieve for each profile (also accepted as a single comma-separated string). Use the names of one style only: - `/person/contact/enrich` names: `contact.business_emails`, `contact.personal_emails`, `contact.phone_numbers`, or `contact` for… */
		fields:
			| string
			| Array<
					| 'contact'
					| 'contact.business_emails'
					| 'contact.personal_emails'
					| 'contact.phone_numbers'
					| 'business_email'
					| 'personal_contact_info'
					| 'personal_contact_info.personal_emails'
					| 'personal_contact_info.phone_numbers'
			  >;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
		/** Keep only business emails that pass a deliverability check. Cached addresses marked `deliverable` or `unknown` are re-checked before the results file is written, and each record's business email list holds only `deliverable` and `catch_all` entries. A record with no surviving address gets an… */
		verified?: boolean;
		/** Optional internal processing chunk size (number of identifiers per processing unit). Values outside 10-1000 return `400`. */
		chunk_size?: number;
	};
	'batches.runPersonEnrich': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Person profile URLs to enrich. Maximum 10,000 identifiers per job — larger submissions are rejected with `400`. */
		professional_network_profile_urls?: string | Array<string>;
		/** Crustdata person IDs to enrich, as integers or digit strings. Maximum 10,000 identifiers per job, larger submissions are rejected with `400`. Also accepted as a single comma-separated string. */
		crustdata_person_ids?: string | Array<number>;
		/** Optional list of dotted field paths to include in each person record (also accepted as a single comma-separated string). When omitted, the default `basic_profile` and `social_handles` field sets are returned; requested fields are returned in addition to the defaults. An unsupported value returns… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
		/** Optional internal processing chunk size (number of identifiers per processing unit). Values outside 10-1000 return `400`. */
		chunk_size?: number;
	};
	'batches.runPersonIdentify': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Emails to reverse-look-up — business or personal addresses. Maximum 300 identifiers per job — larger submissions are rejected with `400`. Result rows carry match_type "email". */
		emails?: string | Array<string>;
		/** Emails to reverse-look-up, resolved the same way as `emails`. Business and personal addresses both resolve. Maximum 300 identifiers per job. Result rows carry match_type "business_email". */
		business_emails?: string | Array<string>;
		/** Person profile URLs to resolve to their `crustdata_person_id`. Maximum 300 identifiers per job — larger submissions are rejected with `400`. */
		professional_network_profile_urls?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runPersonLiveEnrich': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Person profile URLs to enrich live. Maximum 300 identifiers per job — larger submissions are rejected with `400`. Also accepted as a single comma-separated string. */
		professional_network_profile_urls?: string | Array<string>;
		/** Crustdata person IDs to enrich live, as integers or digit strings. Maximum 300 identifiers per job, larger submissions are rejected with `400`. Also accepted as a single comma-separated string. */
		crustdata_person_ids?: string | Array<number>;
		/** Optional list of dotted field paths to include in each person record (also accepted as a single comma-separated string). When omitted, the default `basic_profile` and `social_handles` field sets are returned. An unsupported value returns `400` with the full list of selectable fields in… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
		/** Optional internal processing chunk size (number of identifiers per processing unit). Values outside 10-1000 return `400`. */
		chunk_size?: number;
	};
	'batches.runPersonLiveSearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Flat list of live person search filter objects. Not the `{op, conditions}` group used by database search — sending a non-list returns `400`. */
		filters: Array<CrustdataLivePersonSearchFilterInput>;
		/** Total number of records the job will produce. Clamped to the cap of **1,000** — asking for more is silently reduced to the cap, not rejected. Defaults to the cap when omitted. Zero or negative values return `400`. */
		max_results?: number;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, all fields permitted for your account are returned. Records in the results file contain exactly the requested fields. The selectable fields are the same as the… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runPersonSearch': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		filters: CrustdataBatchSearchFilterGroupInput;
		/** Optional sort directives applied to matched people in order, identical to the non-batch `/person/search` `sorts` parameter. */
		sorts?: Array<CrustdataBatchSearchSortInput>;
		/** Total number of records the job will produce. Clamped to the cap of **10,000** — asking for more is silently reduced to the cap, not rejected. Defaults to the cap when omitted. Zero or negative values return `400`. */
		max_results?: number;
		/** Optional internal page-size hint controlling how many records are fetched per page while the job paginates. It does not limit how many records you get back — use `max_results` for that. */
		limit_per_page?: number;
		/** Optional list of dotted field paths to include in each record (also accepted as a single comma-separated string). When omitted, the job returns the same default set as `/person/search` without `fields` and leaves out the premium fields your account pays to receive, such as `skills`,… */
		fields?: string | Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runPersonVerify': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Person profile URLs to verify. Up to 10 per job for now. */
		professional_network_profile_urls: Array<string>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
	};
	'batches.runSocialPostLiveEnrich': {
		/** 1 to 255 printable ASCII characters that name the job in your own system. A submit that repeats a key with the same request returns the first job with `reused: true` and its current status, and starts and charges nothing. The API compares the endpoint, the identifier type, the identifiers in the… */
		idempotencyKey?: string;
		/** Person profile URLs whose recent posts to retrieve. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		professional_network_profile_urls?: string | Array<string>;
		/** URLs of individual social posts to resolve. Each URL resolves a single post, so `limit` does not apply. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		social_post_urls?: string | Array<string>;
		/** Company profile URLs whose recent posts to retrieve. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		company_professional_network_urls?: string | Array<string>;
		/** Crustdata company IDs whose recent posts to retrieve. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		crustdata_company_ids?: string | Array<number>;
		/** Company names whose recent posts to retrieve. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		company_names?: string | Array<string>;
		/** Company website domains whose recent posts to retrieve. Maximum 10 identifiers per job — larger submissions are rejected with `400`. */
		company_domains?: string | Array<string>;
		/** Number of posts to retrieve per identifier. Required for every identifier type except `social_post_urls`, which always resolves a single post. The maximum is **1000**, but drops to **25** when `max_reactors` or `max_comments` is requested. Values outside the allowed range return `400`. */
		limit?: number;
		/** Maximum number of reactors to retrieve per post. When greater than 0, the per-identifier `limit` cap drops to 25. Values outside 0-3000 return `400`. */
		max_reactors?: number;
		/** Maximum number of comments to retrieve per post. When greater than 0, the per-identifier `limit` cap drops to 25. Values outside 0-3000 return `400`. */
		max_comments?: number;
		/** Which post types to include. When omitted, both `original` posts and `repost`s are returned. Also accepted as a single comma-separated string. Any other value returns `400`. */
		post_types?: string | Array<'original' | 'repost'>;
		/** Optional URL that receives a POST notification when the job finishes, so you do not have to poll. */
		webhook_url?: string;
		/** Optional internal processing chunk size (number of identifiers per processing unit). Values outside 10-1000 return `400`. */
		chunk_size?: number;
	};
	'companies.autocomplete': {
		/** The dataset API field name to get suggestions for. Valid fields include: basic_info.name, basic_info.primary_domain, basic_info.website, basic_info.company_type, basic_info.employee_count_range, basic_info.markets, basic_info.industries, revenue.acquisition_status, funding.last_round_type,… */
		field: string;
		/** The search query text (can be empty to get top values by frequency) */
		query: string;
		/** Maximum number of suggestions to return */
		limit?: number;
	};
	'companies.enrich': {
		names?: Array<string> | null;
		domains?: Array<string> | null;
		crustdata_company_ids?: Array<number> | null;
		professional_network_profile_urls?: Array<string> | null;
		/** Field groups to include in `company_data`. When `fields` is omitted, only `crustdata_company_id` and `basic_info` are returned. Sections such as `headcount`, `funding`, `people`, and `hiring` must be listed explicitly. Valid field groups for enrich: basic_info, revenue, headcount, funding,… */
		fields?: Array<string>;
		/** Set to `true` for exact name or domain matching. `null` counts as `false`. */
		exact_match?: boolean | null;
	};
	'companies.identify': {
		names?: Array<string> | null;
		domains?: Array<string> | null;
		crustdata_company_ids?: Array<number> | null;
		professional_network_profile_urls?: Array<string> | null;
		/** The API accepts `fields`, but every match returns the same `company_data` whatever you send. The API still checks each name. A name identify does not know, such as `funding`, returns `400` with `Invalid fields: <names>`. A name your account cannot access, such as the gated `headcount`, returns… */
		fields?: Array<string>;
		/** Set to `true` for exact name or domain matching. `null` counts as `false`. */
		exact_match?: boolean | null;
	};
	'companies.search': {
		/** Search filters. Required when `search` is omitted. When combined with ranked search, filters are hard constraints applied before retrieval. */
		filters?:
			| CrustdataCompanySearchConditionInput
			| CrustdataCompanySearchConditionGroupInput;
		search?: CrustdataCompanySemanticSearchInput;
		/** Pagination cursor from the previous response's `next_cursor`. For ranked search, keep query, mode, filters and API version unchanged; limit and authorized fields may change. Cursors expire 20 minutes after the initial ranked search. Restart without cursor if the cursor or cached search is no… */
		cursor?: string;
		/** Results per page. The maximum is 1000 for filter-only search and 100 for ranked search. Ranked search covers at most 1000 candidate positions across pages. */
		limit?: number;
		/** Sort directives applied to filter-only results. Not supported with ranked search. */
		sorts?: Array<CrustdataCompanySearchSortInput>;
		/** Fields to return in the response. Use dot-notation for nested fields (e.g., "basic_info.name", "headcount.total"). Each company always includes `crustdata_company_id`, even when you do not request it. Every requested field is in the response, and a field with no data for the company is `null`.… */
		fields?: Array<string>;
	};
	'companies.searchLive': {
		/** Array of professional network search filter objects, all of which must match. */
		filters?: Array<{
			/** Professional network search filter type. Valid values: INDUSTRY, REGION, COMPANY_HEADCOUNT, NUM_OF_FOLLOWERS, FORTUNE, ACCOUNT_ACTIVITIES, JOB_OPPORTUNITIES, KEYWORD, ANNUAL_REVENUE, COMPANY_HEADCOUNT_GROWTH, DEPARTMENT_HEADCOUNT, DEPARTMENT_HEADCOUNT_GROWTH. `REGION` matches the headquarters… */
			field:
				| 'INDUSTRY'
				| 'REGION'
				| 'COMPANY_HEADCOUNT'
				| 'NUM_OF_FOLLOWERS'
				| 'FORTUNE'
				| 'ACCOUNT_ACTIVITIES'
				| 'JOB_OPPORTUNITIES'
				| 'KEYWORD'
				| 'ANNUAL_REVENUE'
				| 'COMPANY_HEADCOUNT_GROWTH'
				| 'DEPARTMENT_HEADCOUNT'
				| 'DEPARTMENT_HEADCOUNT_GROWTH';
			/** Filter match type. Each field takes only the operators listed under `field`. Required for every field except `KEYWORD`, which takes `in` when you leave it out. */
			type?: 'in' | 'not in' | 'between';
			/** Filter value(s). For `in` and `not in`: an array of strings, even for one value. A bare string returns `400`. For `between`: an object with both `min` and `max` (for example `{"min": 10, "max": 100}`). `ANNUAL_REVENUE` is in millions and the growth filters are in percent. The API matches values… */
			value:
				| Array<string>
				| {
						min: number;
						max: number;
				  };
			/** Required for `ANNUAL_REVENUE`: a currency code, one of USD, AED, AUD, BRL, CAD, CNY, DKK, EUR, GBP, HKD, IDR, ILS, INR, JPY, NOK, NZD, RUB, SEK, SGD, THB, TRY, TWD. Required for `DEPARTMENT_HEADCOUNT` and `DEPARTMENT_HEADCOUNT_GROWTH`: a department, one of Accounting, Administrative, Arts and… */
			sub_filter?: string;
		}>;
		/** Page number for pagination, 1 to 65. REQUIRED when using `filters`. Sending filters without `page` returns 400, and so does a page of 66 or higher. */
		page?: number;
		/** Maximum number of profiles to return per page (1-25). Defaults to 25 when omitted. Each page holds 25 profiles; this slices that page. */
		limit?: number | null;
		/** Response paths to return, such as `basic_info.name`, or a whole section such as `headcount`. Send a list or a comma-separated string. Leave it out to get every field. `total_display_count` is always returned. An unknown path returns `400` with `Invalid fields: <path>` and the valid paths in… */
		fields?: Array<string> | string;
	};
	'developers.enrich': {
		/** Crustdata person ID, as Person Search and Person Enrich return it. Mutually exclusive with profile_url and professional_network_profile_url. */
		crustdata_person_id?: number;
		/** Developer profile URL, for example `https://github.com/username`. A professional network profile URL here returns `400`. Mutually exclusive with crustdata_person_id and professional_network_profile_url. */
		profile_url?: string;
		/** Professional network profile URL of the person, for example `https://www.linkedin.com/in/username`. The API removes surrounding whitespace and accepts share links with a query string or a language suffix such as `/fr`. Mutually exclusive with crustdata_person_id and profile_url. */
		professional_network_profile_url?: string;
		/** Response paths to return, such as `crustdata_person_id` or `dev_platform_profiles.profile_url`. A section name such as `dev_platform_profiles` returns the whole section. Send a list or a comma-separated string. Leave it out to get the full record. An unknown path returns `400` with `Invalid… */
		fields?: Array<string> | string;
	};
	'discoveryWatches.create': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** Ask what this watch would do instead of creating it. The request is validated exactly as a create is, nothing is persisted, and no credits are charged or reserved — so a preview works even on an account with no credits left, which is the balance a preview is usually being run to inform. Answers… */
		preview?: boolean;
		/** The search filter to re-run each interval. A single leaf or a nested AND/OR group, in the dataset's full search grammar. Required on an index watch, and refused on a realtime one. A realtime watch's records are new by construction, so asking this tree about one means asking an index that has… */
		filters?:
			| CrustdataFilterConditionInput
			| CrustdataFilterConditionGroupInput;
		/** What the live search is asked for on a realtime watch. Requires `config.is_realtime: true`, and sending one without the other is a `400` in both directions. This tree accepts fewer fields and a simpler shape than the dataset's full search grammar. Each leaf follows the leaf schema for the path's… */
		realtime_filters?:
			| CrustdataRealtimeConditionPersonInput
			| CrustdataRealtimeConditionCompanyInput
			| CrustdataRealtimeConditionJobInput
			| CrustdataRealtimeConditionSocialPostInput
			| CrustdataRealtimeConditionGroupInput;
		/** What narrows a realtime watch, keyed by dataset. Requires `config.is_realtime: true`, and goes at the top level of the body rather than inside `config`. A record the live search just found is too new for its own index to hold, so narrowing asks about the durable entity behind it instead: the… */
		narrowing_filters?: Record<
			string,
			CrustdataFilterConditionInput | CrustdataFilterConditionGroupInput
		>;
		/** Delivery order within a run, for example newest first. Sorting does not change which records are new, only the order they arrive in when a run is capped. */
		sorts?: Array<CrustdataSortSpecInput>;
		/** Field groups or field paths to include in each delivered `record`. Defaults to the dataset's standard projection. Every requested field is checked against the key's entitlements at creation, and `fields` does not affect what a record costs. */
		fields?: Array<string>;
		/** Which membership transitions notify you. Only `added`, records that newly match, is supported today, and it is the default. */
		on?: Array<'added'>;
		config: CrustdataDiscoveryWatchConfigInput;
		/** Delivery channels. May be empty for a pull-only watch, which pushes nothing and whose results you read from the run-history endpoints instead. */
		notifications?: Array<CrustdataNotificationChannelInput>;
		/** What happens to new records beyond `max_results_per_run`. `redeliver` leaves the overflow unseen so it comes back in a later run. `drop` marks every new record seen so the overflow never returns. */
		overflow_policy?: 'redeliver' | 'drop';
	};
	'discoveryWatches.delete': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'discoveryWatches.get': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'discoveryWatches.list': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** Return only watches in these states: `active`, `paused`, `suspended`, `expired`, or `cancelled`. Name several by repeating the parameter (`status=active&status=paused`) or by separating them with commas (`status=active,paused`). Omit it to get every state except `cancelled`. A cancelled watch… */
		status?: string;
		/** Watches per page. Values above the maximum are clamped rather than rejected, as is a non-numeric value, which falls back to the default. */
		limit?: number;
		/** Number of watches to skip. Negative values are clamped to `0`. */
		offset?: number;
	};
	'discoveryWatches.sendTest': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** Deliver this one test to a URL you control instead of the watch's configured channels, which pairs well with a request-inspection service. Must be a public `http(s)` URL: endpoints resolving to private, loopback, or link-local addresses are rejected. */
		notification_endpoint?: string;
		/** The most baseline records to resend in the one envelope. Omit it to resend every record the baseline delivered, up to 25. A baseline delivers at most 5 records, so a larger `count` returns no more than the baseline has. */
		count?: number;
		/** Set `false` to build and return the envelope without sending anything. */
		deliver?: boolean;
	};
	'discoveryWatches.update': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** New lifecycle state. `cancelled` is terminal. */
		status?: 'active' | 'paused' | 'cancelled';
		config?: CrustdataDiscoveryWatchConfigInput;
		/** Replaces the watch's channels wholesale. */
		notifications?: Array<CrustdataNotificationChannelInput>;
	};
	'employeeReviews.enrich': {
		/** Crustdata internal company identifier. Use `POST /company/identify` or `POST /company/search` if you only have a domain, name, or profile URL. */
		crustdata_company_id: number;
		/** Response paths to return, such as `overall_rating` or `reviews.pros`. A section name such as `reviews` returns the whole section. Send a list or a comma-separated string. Leave it out to get the full record. An unknown path returns `400` with `Invalid fields: <path>` and the valid paths in… */
		fields?: Array<string> | string;
	};
	'entityWatches.create': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** Ask what this watch would do instead of creating it. The request is validated exactly as a create is, nothing is persisted, and no credits are charged or reserved — so a preview works even on an account with no credits left, which is the balance a preview is usually being run to inform. Answers… */
		preview?: boolean;
		entities: CrustdataEntitySubjectsInput;
		/** The change that fires a notification. A single leaf or a nested AND/OR group. */
		track: CrustdataTrackConditionInput | CrustdataTrackConditionGroupInput;
		/** Field groups to include in each delivered `record`, using the same names and nesting as the dataset's enrich endpoint. There is no wildcard: list every group you want. Omit it and the record falls back to a minimal projection, which for a person is `basic_profile` plus `social_handles`. The… */
		fields?: Array<string>;
		config: CrustdataEntityWatchConfigInput;
		/** Delivery channels. The key is required on an entity create, but the list may be empty for a pull-only watch, which pushes nothing and whose results you read from the run-history endpoints instead. */
		notifications: Array<CrustdataNotificationChannelInput>;
	};
	'entityWatches.delete': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'entityWatches.get': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'entityWatches.list': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** Return only watches in these states: `active`, `paused`, `suspended`, `expired`, or `cancelled`. Name several by repeating the parameter (`status=active&status=paused`) or by separating them with commas (`status=active,paused`). Omit it to get every state except `cancelled`. A cancelled watch… */
		status?: string;
		/** Watches per page. Values above the maximum are clamped rather than rejected, as is a non-numeric value, which falls back to the default. */
		limit?: number;
		/** Number of watches to skip. Negative values are clamped to `0`. */
		offset?: number;
	};
	'entityWatches.preview': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** The track tree to build the sample `changes` array from. */
		track?: CrustdataTrackConditionInput | CrustdataTrackConditionGroupInput;
		/** Field groups to project the sample `record` to. Entitlement-checked like a create. */
		fields?: Array<string>;
		/** Public URL to deliver the sample to. Required when `deliver` is not `false`, since there is no saved watch to fall back on. */
		notification_endpoint?: string;
		count?: number;
		/** Set `false` to get the envelope back without sending anything. */
		deliver?: boolean;
	};
	'entityWatches.runs.get': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** The run's id, from `runs[].id` on the run-history endpoint. */
		run_id: number;
		/** `true` cuts each delivered `record` and each `changes` entry to the fields that identify it, and keeps `notifications` in the response however large the run is. */
		preview?: boolean;
	};
	'entityWatches.runs.list': {
		/** The dataset the watch is built on. */
		dataset: 'person' | 'company' | 'job' | 'social_post';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** Runs per page. */
		limit?: number;
		/** The `next_cursor` from the previous page. Runs with an id below this are returned. */
		cursor?: number;
		/** Return only runs that deducted credits. */
		only_credited?: boolean;
	};
	'entityWatches.sendTest': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** Deliver this one test to a public URL you control instead of the watch's configured channels. */
		notification_endpoint?: string;
		/** The most baseline records to resend in the one envelope. Omit it to resend every record the baseline delivered, up to 25. A baseline delivers at most 5 records, so a larger `count` returns no more than the baseline has. */
		count?: number;
		/** Set `false` to build and return the envelope without sending anything. */
		deliver?: boolean;
	};
	'entityWatches.update': {
		/** The dataset the watch is built on. Entity watches support `person` and `company`; there is no job entity watch, and `job` returns `404` here. Use `/watch/job/search` for jobs. */
		dataset: 'person' | 'company';
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		status?: 'active' | 'paused' | 'cancelled';
		entities?: CrustdataEntitySubjectsInput;
		config?: CrustdataEntityWatchConfigInput;
		notifications?: Array<CrustdataNotificationChannelInput>;
	};
	'jobs.autocomplete': {
		/** The `/job/search` field whose values to autocomplete. Accepts the same names used in `/job/search` filters, plus their short aliases. Common values: `title`, `category`, `company.name`, `company.industries`, `location.country`, `location.city`, `location.state`. Full set of supported fields:… */
		field: string;
		/** Partial text to match against the field's values. May be an empty string to return top values. */
		query: string;
		/** Maximum number of suggestions to return. Must be between 1 and 100. */
		limit?: number;
	};
	'jobs.search': {
		/** Search filter conditions. Can be a single condition or a nested group combined with AND/OR logic. Only indexed fields are filterable — see `SearchCondition.field` for the full list. */
		filters?:
			| CrustdataJobSearchConditionInput
			| CrustdataJobSearchConditionGroupInput;
		/** Opaque pagination cursor returned in a prior response's `next_cursor` field. Pass this to fetch the next page of results with the same filter, sort, and field selection. */
		cursor?: string;
		/** Maximum number of job listings to return per page. Set to 0 when you only want aggregations. */
		limit?: number;
		/** Sort specifications for ordering results. Sorts are applied in order. */
		sorts?: Array<CrustdataJobSearchSortInput>;
		/** Fields to return in each job listing. Use dot-notation for nested fields (e.g., "job_details.title", "company.basic_info.name"). If omitted, all available fields are returned. Valid top-level groups: `crustdata_job_id`, `job_details`, `company`, `location`, `content`, `metadata`. Nested fields… */
		fields?: Array<string>;
		/** Aggregation queries to run alongside the search. Set `limit: 0` if you want only aggregation results and no job rows. */
		aggregations?: Array<CrustdataAggregationRequestInput>;
	};
	'jobs.searchLive': {
		/** Crustdata internal company identifier to fetch live job listings for. Use `POST /company/identify` if you only have a domain, name, or profile URL. */
		crustdata_company_id: number;
		/** Maximum number of job listings to return. The live endpoint caps at 100 per call. */
		limit?: number;
		/** Sort criteria applied to the returned job listings. Only date fields are sortable on this endpoint. Allowed fields: `metadata.date_added`, `metadata.date_updated`. */
		sorts?: Array<CrustdataJobSearchSortInput>;
		/** Fields to return in each job listing. Use dot-notation for nested fields (e.g., "job_details.title", "company.basic_info.name"). If omitted, all available fields are returned. */
		fields?: Array<string>;
	};
	'people.autocomplete': {
		/** The dataset API field name to get suggestions for. Valid fields include: basic_profile.name, basic_profile.first_name, basic_profile.last_name, basic_profile.headline, basic_profile.languages, basic_profile.location, basic_profile.location.raw, basic_profile.location.full_location,… */
		field: string;
		/** The search query text (can be empty to get top values by frequency) */
		query: string;
		/** Maximum number of suggestions to return */
		limit?: number;
	};
	'people.enrich': {
		/** Array of professional-network profile URLs (max 25). */
		professional_network_profile_urls?: Array<string>;
		/** Crustdata person IDs to enrich (max 25), as integers or digit strings. */
		crustdata_person_ids?: Array<number>;
		/** Fields to include in the response. Valid field groups for enrich: basic_profile, professional_network, skills, social_handles, experience, education, certifications, honors, dev_platform_profiles, assessment, social_posts, research_profiles. Use dot-notation for nested fields (e.g.,… */
		fields?: Array<string>;
		/** Enabled per account on request. Without the grant, the API returns `400 invalid_request` with the message `Preview feature is not available for your account. Please reach out to Crustdata team.` and charges 0 credits. Where enabled, preview mode returns only basic profile fields, charges 0… */
		preview?: boolean;
	};
	'people.enrichContacts': {
		/** Array of professional-network profile URLs to enrich (max 25). */
		professional_network_profile_urls?: Array<string>;
		/** Array of business emails to look up (max 25). */
		business_emails?: Array<string>;
		/** Crustdata person IDs to enrich (max 25), as integers or digit strings. */
		crustdata_person_ids?: Array<number>;
		/** Contact tiers to enrich. Only contact fields are accepted: `contact.business_emails`, `contact.personal_emails`, `contact.phone_numbers`, `contact.phone_numbers_info`, and `contact.websites`. `contact.phone_numbers_info` belongs to the phone tier, so either phone field bills the tier once.… */
		fields?: Array<string>;
		/** Return only business emails that pass a deliverability check at request time. Cached addresses marked `deliverable` or `unknown` are re-checked before they are served, and only `deliverable` and `catch_all` entries are returned. When no address survives, `contact.business_emails` is empty and… */
		verified?: boolean;
	};
	'people.enrichLive': {
		/** Professional-network profile URLs (max 25). */
		professional_network_profile_urls?: Array<string>;
		/** Crustdata person IDs to fetch (max 25), as integers or digit strings. */
		crustdata_person_ids?: Array<number>;
		/** Fields to include in the response. Valid field groups for fetch: basic_profile, professional_network, skills, social_handles, experience, education, certifications, honors. This endpoint returns no contact data. For emails and phone numbers, use `/person/contact/enrich`. Use dot-notation for… */
		fields?: Array<string>;
	};
	'people.identify': {
		/** Person profile URLs. 1 credit per match. */
		professional_network_profile_urls?: Array<string>;
		/** Email addresses, business or personal. An address not on file is matched by name at the domain's company, then looked up with a contact vendor, in the same request. 1 credit per match. */
		emails?: Array<string>;
		/** Google Scholar profile URLs, for example `https://scholar.google.com/citations?user=VGjeKSMAAAAJ`. Only Google Scholar is supported. 1 credit per match. */
		research_profile_urls?: Array<string>;
		/** Crustdata person IDs to resolve (max 25), as integers or digit strings. Free. */
		crustdata_person_ids?: Array<number>;
	};
	'people.search': {
		/** Filter criteria — a single `PersonSearchCondition` or a `PersonSearchConditionGroup` combining conditions with `and`, `or`, or `all_of` (cross-element matching on nested-array fields). Send `filters`, `search`, or both. A request with neither returns `400` with the message `At least one of… */
		filters?:
			| CrustdataPersonSearchConditionInput
			| CrustdataPersonSearchConditionGroupInput;
		search?: CrustdataPersonSemanticSearchInput;
		/** Recall mode for a request that sends `search`. `managed` reads the requirements stated in `search.query` and can add profiles that match them to the profiles your `filters` select, so `total_count` can be larger than the count for your filters alone. `exact` searches only the profiles your… */
		mode?: 'managed' | 'exact';
		/** Sort directives applied to matched people in order. Not supported with `search`, because results are already in relevance order. Sending both returns `400` with the message `sorts are not supported when using semantic search`. */
		sorts?: Array<CrustdataSortInput>;
		limit?: number;
		/** Alias for limit. */
		count?: number;
		/** Pagination cursor from a previous response's `next_cursor`. Omit on the first page. */
		cursor?: string | null;
		post_processing?: CrustdataPostProcessingInput;
		/** Debug flag - include search query in response */
		return_query?: boolean;
		/** Preview mode - return only basic fields for faster response */
		preview?: boolean;
		/** Explain an empty result. When true and a filters-only request returns `total_count` 0, `remarks` names the condition whose removal recovers profiles. Not the `search.explain` flag on semantic search, which adds nothing to the response. For per-profile scores on a semantic search, set… */
		explain?: boolean;
		/** Optional list of field paths to include in each returned profile. When omitted, a default set of profile fields is returned. Use dot notation for a nested field (for example `experience.employment_details.current.title`) or a top-level family name (for example `basic_profile`) to include the… */
		fields?: Array<string>;
	};
	'people.searchLive': {
		/** UUID of a background job submitted earlier. Send it alone to poll the job. This endpoint no longer starts new jobs. */
		job_id?: string;
		/** Array of live person search filter objects. A value filter is `{field, type, value}`. The boolean flag `RECENTLY_CHANGED_JOBS` is `{field}` alone: `{"field": "RECENTLY_CHANGED_JOBS"}`. */
		filters?: Array<{
			/** Live person search filter type. Valid values: CURRENT_COMPANY, PAST_COMPANY, CURRENT_TITLE, PAST_TITLE, SCHOOL, COMPANY_HEADQUARTERS, COMPANY_HEADCOUNT, COMPANY_TYPE, FUNCTION, INDUSTRY, REGION, SENIORITY_LEVEL, YEARS_AT_CURRENT_COMPANY, YEARS_IN_CURRENT_POSITION, YEARS_OF_EXPERIENCE, KEYWORD,… */
			field:
				| 'CURRENT_COMPANY'
				| 'PAST_COMPANY'
				| 'CURRENT_TITLE'
				| 'PAST_TITLE'
				| 'SCHOOL'
				| 'COMPANY_HEADQUARTERS'
				| 'COMPANY_HEADCOUNT'
				| 'COMPANY_TYPE'
				| 'FUNCTION'
				| 'INDUSTRY'
				| 'REGION'
				| 'SENIORITY_LEVEL'
				| 'YEARS_AT_CURRENT_COMPANY'
				| 'YEARS_IN_CURRENT_POSITION'
				| 'YEARS_OF_EXPERIENCE'
				| 'KEYWORD'
				| 'FIRST_NAME'
				| 'LAST_NAME'
				| 'PROFILE_LANGUAGE'
				| 'RECENTLY_CHANGED_JOBS';
			/** Filter match type. Required for value filters. Omit it, or send `null`, for a boolean flag. Any other `type` on a flag returns `400` with `Type not allowed for boolean filter: <FIELD>`. */
			type?: 'in' | 'not in' | null;
			/** Filter value(s), an array of strings, even for one value. A bare string returns `400` with `Filter type: <FIELD> values must be a list`. Required for value filters. Values are matched as exact strings, and commas can be part of a single value — a range like `1,001-5,000` is one array element.… */
			value?: Array<string> | null;
		}>;
		/** Page number, starting at 1. Each page holds up to 25 profiles. With `filters`, send `page`, `limit`, or both. */
		page?: number;
		/** Profiles to return. With `page`, at most 25. Without `page`, one call returns up to `limit` profiles. A `limit` from 2001 to 10000 returns `400` pointing to batch live search. Above 10000 returns `400` with `limit: Ensure this value is less than or equal to 10000.` */
		limit?: number;
		post_processing?: {
			/** List of professional-network profile URLs to exclude from results */
			exclude_profiles?: Array<string>;
			/** List of names to exclude from results */
			exclude_names?: Array<string>;
			/** Enable strict matching on title and company */
			strict_title_and_company_match?: boolean;
		};
	};
	'professionalNetwork.autocomplete': {
		/** The live search field to get values for. */
		field: 'industry' | 'region' | 'title' | 'school';
		/** Text to match against the field's values. Must not be blank. */
		query: string;
		/** Maximum number of suggestions to return. */
		limit?: number;
	};
	'socialPosts.enrich': {
		/** Professional network profile URL of a person. */
		professional_network_profile_url?: string;
		/** Direct URL of a single social post. When provided, the response contains exactly one post and pagination is ignored. */
		social_post_url?: string;
		/** Company name, matched loosely: a name that shares a word with a real company, or is close to one, resolves to the best match and returns that company's posts, billed as usual. Provide only one company identifier per request. */
		company_name?: string;
		/** Company web domain. Provide only one company identifier per request. */
		company_domain?: string;
		/** Crustdata company ID. Provide only one company identifier per request. */
		crustdata_company_id?: number;
		/** Company professional network page URL. Provide only one company identifier per request. */
		company_professional_network_url?: string;
		/** Page number (1-20). Mutually exclusive with `limit`. Each page returns up to 5 posts. */
		page?: number;
		/** Number of posts to return (1-100). Mutually exclusive with `page`. */
		limit?: number;
		/** Comma-separated list of response fields to include. Acts as a strict selector — only the listed fields are returned per post. Include `reactors` and/or `comments` to opt into those payloads (paired with `max_reactors` / `max_comments`). */
		fields?: string;
		/** Filter by post type. Accepts a comma-separated string or an array. Valid values - `original`, `repost`. */
		post_types?: string | Array<'original' | 'repost'>;
		/** Maximum number of reactors to fetch per post. Requires `reactors` in `fields`. Range 0-5000. Profiles include full enrichment when this is 100 or fewer; otherwise basic engagement data only. */
		max_reactors?: number;
		/** Maximum number of comments to fetch per post. Requires `comments` in `fields`. Range 0-5000. Comments include full commenter enrichment when this is 100 or fewer; otherwise basic engagement data only. */
		max_comments?: number;
	};
	'socialPosts.search': {
		/** A single `SocialPostDbSearchCondition` or a nested `SocialPostDbSearchConditionGroup`. Omit to match every indexed post. */
		filters?:
			| CrustdataSocialPostDbSearchConditionInput
			| CrustdataSocialPostDbSearchConditionGroupInput;
		/** Opaque cursor from a prior response's `next_cursor`. Send the same `filters` and `sorts` with it; a cursor issued for different `filters` or `sorts` is rejected with `Cursor is invalid for this query`. You can change `fields` between pages. A cursor that cannot be decoded is rejected with a `400`. */
		cursor?: string;
		/** Posts per page. `0` returns `total_count` alone and costs nothing. */
		limit?: number;
		/** Ordering rules applied in array order. Defaults to `date_posted` descending. */
		sorts?: Array<CrustdataSocialPostDbSearchSortInput>;
		/** Dot-paths to include in each returned post, for example `actor.name` or a whole group such as `engagement`. Omit to return everything. `actor.location` and `reposter.location` are selected whole; their sub-keys are filterable but not selectable. `reactors` and `comments` are returned in full and… */
		fields?: Array<string>;
	};
	'socialPosts.searchLive': {
		/** Keyword or phrase to search for. Supports Boolean OR/AND with up to 6 terms (e.g., `AI OR Documentation OR ai-safety`). Optional — when omitted, results are scoped by `filters[]` alone. */
		keyword?: string;
		/** Page number, 1 to 100. Each page returns 5 posts. Send exactly one of `page` and `limit`. */
		page?: number;
		/** Number of posts returned in one response, 1 to 500. Send exactly one of `page` and `limit`. Required when `exact_keyword_match` is true. */
		limit?: number;
		/** Recency filter for posts. Defaults to `past-month`, so a request without it covers the past month. */
		date_posted?:
			| 'past-24h'
			| 'past-week'
			| 'past-month'
			| 'past-quarter'
			| 'past-year';
		/** Filter by post content type. */
		content_type?: Array<
			| 'photos'
			| 'jobs'
			| 'collaborativeArticles'
			| 'videos'
			| 'documents'
			| 'liveVideos'
		>;
		/** Currently has no effect. Results are always ordered by relevance, whichever value you send. A value outside this list is still refused with a `400`. */
		sort_by?: 'relevance' | 'date_posted';
		/** When true, only return posts containing the exact keyword phrase. Use `limit` (not `page`) - the API scans the first N posts and returns only those that match exactly. Costs the same 1 credit per post. */
		exact_keyword_match?: boolean;
		/** Additional filter conditions combined with AND logic. Each post must satisfy every filter. A `COMPANY` filter cannot be combined with an `AUTHOR_COMPANY`, `PROFESSIONAL_NETWORK_MEMBER`, `AUTHOR_TITLE`, or `AUTHOR_INDUSTRY` filter. The API returns `400`. */
		filters?: Array<CrustdataSocialPostSearchFilterInput> | null;
		/** Response keys to return for each post. Takes an array or a comma-separated string. This is a strict selector: each post holds only the keys you name, so also name `text`, `actor`, and any other key you need. Name `reactors` and `comments` to get who reacted to and who commented on each post.… */
		fields?: string | Array<string>;
		/** Maximum number of reactors to return per post. Requires `reactors` in `fields`. Range 0-5000. When `reactors` is in `fields` and this is omitted or `0`, the API fetches up to 100. A post can come back with fewer reactors than the maximum. */
		max_reactors?: number;
		/** Maximum number of comments to return per post. Requires `comments` in `fields`. Range 0-5000. When `comments` is in `fields` and this is omitted or `0`, the API fetches up to 100. A post can come back with fewer comments than the maximum. */
		max_comments?: number;
	};
	'usage.events.get': {
		/** The `X-Request-Id` response header of the request, also returned as `event_id` by `GET /account/usage/events`. */
		request_id: string;
	};
	'usage.events.list': {
		/** Events per page. */
		limit?: number;
		/** The `next_cursor` from the previous page. Omit it for the first page. */
		cursor?: string;
		/** Start of the window, inclusive. An ISO 8601 timestamp such as `2026-09-23T14:00:00Z`, or a date such as `2026-09-21`, which reads as midnight UTC. Defaults to 7 days before `end`. Cannot be more than 12 months ago. */
		start?: string;
		/** End of the window, exclusive. Same formats as `start`. Defaults to the coming midnight UTC, so the default window is the last 7 whole days including today. */
		end?: string;
		/** Keep only requests made with these API key ids (`api_key_id` on an event). Repeat the parameter or send a comma-separated list, up to 50. */
		api_key_ids?: Array<number>;
		/** Keep only these endpoints, as they appear in `endpoint`, for example `/person/search`. Repeat the parameter or send a comma-separated list, up to 50. */
		endpoints?: Array<string>;
		/** Keep only these products, as they appear in `product`, for example `person_search`. Repeat the parameter or send a comma-separated list, up to 50. */
		products?: Array<string>;
		/** Keep only these HTTP status codes, for example `status=400,404`. Up to 20. On `GET /account/usage/summary` it needs `bucket=1h`, or a window that is not whole days. */
		status?: Array<number>;
		/** Keep only one status class. */
		status_class?: '2xx' | '3xx' | '4xx' | '5xx';
		/** Keep only requests from these surfaces, as they appear in `client_surface`, for example `api` or `mcp`. Repeat the parameter or send a comma-separated list, up to 10. */
		client_surface?: Array<string>;
		/** Keep only requests that failed with this `error_type`, for example `invalid_request`. On `GET /account/usage/summary` it needs `bucket=1h`, or a window that is not whole days. */
		error_type?: string;
		/** Keep only the requests in one error group. Pass a group's `error_key` from `GET /account/usage/errors` exactly as returned. */
		error_key?: string;
		/** Pass `true` to hide successful, 0-credit calls to these endpoints: `/batch/...` submits, `/watcher/...`, any endpoint ending in `/autocomplete`, `/company/identify`, and `/screener/identify`. A `/company/identify` call that billed credits still shows. Errors on those endpoints still show. So do… */
		hide_free?: boolean;
	};
	'usage.getSummary': {
		/** Dimensions to split the totals by. Repeat the parameter or send a comma-separated list, for example `group_by=day,component`. A dimension can appear once. Omit it for a single total row. Grouping by `day` returns the time column as `bucket_start`. Grouping by `component` returns `component` and… */
		group_by?: Array<
			| 'day'
			| 'product'
			| 'endpoint'
			| 'component'
			| 'api_key_id'
			| 'client_surface'
			| 'client_platform'
			| 'status_class'
		>;
		/** Size of each time bucket when you group by `day`. `1d` returns a date in `bucket_start`, `1h` an ISO 8601 timestamp. */
		bucket?: '1d' | '1h';
		/** Start of the window, inclusive. An ISO 8601 timestamp such as `2026-09-23T14:00:00Z`, or a date such as `2026-09-21`, which reads as midnight UTC. Defaults to 7 days before `end`. Cannot be more than 12 months ago. */
		start?: string;
		/** End of the window, exclusive. Same formats as `start`. Defaults to the coming midnight UTC, so the default window is the last 7 whole days including today. */
		end?: string;
		/** Keep only requests made with these API key ids (`api_key_id` on an event). Repeat the parameter or send a comma-separated list, up to 50. */
		api_key_ids?: Array<number>;
		/** Keep only these endpoints, as they appear in `endpoint`, for example `/person/search`. Repeat the parameter or send a comma-separated list, up to 50. */
		endpoints?: Array<string>;
		/** Keep only these products, as they appear in `product`, for example `person_search`. Repeat the parameter or send a comma-separated list, up to 50. */
		products?: Array<string>;
		/** Keep only these HTTP status codes, for example `status=400,404`. Up to 20. On `GET /account/usage/summary` it needs `bucket=1h`, or a window that is not whole days. */
		status?: Array<number>;
		/** Keep only one status class. */
		status_class?: '2xx' | '3xx' | '4xx' | '5xx';
		/** Keep only requests from these surfaces, as they appear in `client_surface`, for example `api` or `mcp`. Repeat the parameter or send a comma-separated list, up to 10. */
		client_surface?: Array<string>;
		/** Keep only requests that failed with this `error_type`, for example `invalid_request`. On `GET /account/usage/summary` it needs `bucket=1h`, or a window that is not whole days. */
		error_type?: string;
	};
	'usage.listErrors': {
		/** Start of the window, inclusive. An ISO 8601 timestamp such as `2026-09-23T14:00:00Z`, or a date such as `2026-09-21`, which reads as midnight UTC. Defaults to 7 days before `end`. Cannot be more than 12 months ago. */
		start?: string;
		/** End of the window, exclusive. Same formats as `start`. Defaults to the coming midnight UTC, so the default window is the last 7 whole days including today. */
		end?: string;
		/** Keep only requests made with these API key ids (`api_key_id` on an event). Repeat the parameter or send a comma-separated list, up to 50. */
		api_key_ids?: Array<number>;
		/** Keep only these endpoints, as they appear in `endpoint`, for example `/person/search`. Repeat the parameter or send a comma-separated list, up to 50. */
		endpoints?: Array<string>;
	};
	'watches.delete': {
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'watches.get': {
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
	};
	'watches.list': {
		/** Return only watches of this kind. Omit it to get both. */
		kind?: 'entity' | 'discovery';
		/** Return only watches built on this dataset. Omit it to get every dataset. */
		dataset?: 'person' | 'company' | 'job' | 'social_post';
		/** Return only watches in these states: `active`, `paused`, `suspended`, `expired`, or `cancelled`. Name several by repeating the parameter (`status=active&status=paused`) or by separating them with commas (`status=active,paused`). Omit it to get every state except `cancelled`. A cancelled watch… */
		status?: string;
		/** Watches per page. Values above the maximum are clamped rather than rejected, as is a non-numeric value, which falls back to the default. */
		limit?: number;
		/** Number of watches to skip. Negative values are clamped to `0`. */
		offset?: number;
	};
	'watches.runs.get': {
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** The run's id, from `runs[].id` on the run-history endpoint. */
		run_id: number;
		/** `true` cuts each delivered `record` and each `changes` entry to the fields that identify it, and keeps `notifications` in the response however large the run is. */
		preview?: boolean;
	};
	'watches.runs.list': {
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		/** Runs per page. */
		limit?: number;
		/** The `next_cursor` from the previous page. Runs with an id below this are returned. */
		cursor?: number;
		/** Return only runs that deducted credits. */
		only_credited?: boolean;
	};
	'watches.update': {
		/** The watch's `id`, returned when it was created. */
		watch_id: number;
		status?: 'active' | 'paused' | 'cancelled';
		entities?: CrustdataEntitySubjectsInput;
		config?:
			| CrustdataEntityWatchConfigInput
			| CrustdataDiscoveryWatchConfigInput;
		notifications?: Array<CrustdataNotificationChannelInput>;
	};
	'web.fetch': {
		/** List of URLs to fetch web content for. Each URL must include the protocol prefix (http:// or https://). The request isn't rejected: a URL without the prefix comes back as its own failed entry, with error BLOCKED_URL, message "scheme not allowed: (none)" and retryable false, and isn't charged.… */
		urls: Array<string>;
		/** Whether to use a browser-like retrieval path when standard access is blocked. */
		human_mode?: boolean;
	};
	'web.search': {
		/** The search query text. Keep queries concise and specific for better results. Supports standard search operators (e.g., site:, filetype:). */
		query: string;
		/** ISO 3166-1 alpha-2 country code for location targeting. Use this to get region-specific search results. Valid values include US, CA, MX, BR, AR, CL, CO, PE, VE, GB, DE, FR, IT, ES, PT, NL, BE, CH, AT, PL, SE, NO, DK, FI, IE, RU, UA, CZ, GR, TR, RO, HU, JP, CN, KR, IN, ID, TH, VN, MY, SG, PH, TW,… */
		location?: string | null;
		/** List of search sources to query. If omitted, all sources are searched. Use specific sources to narrow results. */
		sources?: Array<
			| 'news'
			| 'web'
			| 'scholar-articles'
			| 'scholar-articles-enriched'
			| 'scholar-author'
			| 'ai'
			| 'social'
		> | null;
		/** Restrict search results to a specific site domain. For example, use "linkedin.com/company" to find company professional network pages, or "site:github.com" for developer profiles. */
		site?: string | null;
		/** Unix timestamp (seconds since epoch) for the start date filter. Must be less than end_date if both are provided. */
		start_date?: number | null;
		/** Unix timestamp (seconds since epoch) for the end date filter. Must be greater than start_date if both are provided. */
		end_date?: number | null;
		/** Accepted and validated as a boolean, with no effect on search. Use human_mode on Web Fetch to get past bot protection. */
		human_mode?: boolean;
		/** Number of search result pages to aggregate into a single response. Values above 15 are rejected with a 400. When greater than 1, `sources` must contain exactly one source. Billing counts the results returned across all sources, not the pages: 1 credit per started 10 results. Each source returns… */
		page?: number;
	};
};

export type CrustdataOperationOutputs = {
	'account.getCredits': CrustdataAccountCreditsResponse;
	'account.listEndpoints': CrustdataAccountEndpointsResponse;
	'agentSearches.cancel': CrustdataAgentSearchStarted;
	'agentSearches.events.list': CrustdataAgentSearchEvents;
	'agentSearches.get': CrustdataAgentSearch;
	'agentSearches.list': CrustdataAgentSearchList;
	'agentSearches.run': CrustdataAgentSearchStarted;
	'batches.get': CrustdataBatchJobDetailResponse;
	'batches.list': CrustdataBatchJobListResponse;
	'batches.runCompanyEnrich': CrustdataBatchSubmitResponse;
	'batches.runCompanyLiveSearch': CrustdataBatchSubmitResponse;
	'batches.runCompanySearch': CrustdataBatchSubmitResponse;
	'batches.runJobLiveSearch': CrustdataBatchSubmitResponse;
	'batches.runJobSearch': CrustdataBatchSubmitResponse;
	'batches.runPersonContactEnrich': CrustdataBatchSubmitResponse;
	'batches.runPersonEnrich': CrustdataBatchSubmitResponse;
	'batches.runPersonIdentify': CrustdataBatchSubmitResponse;
	'batches.runPersonLiveEnrich': CrustdataBatchSubmitResponse;
	'batches.runPersonLiveSearch': CrustdataBatchSubmitResponse;
	'batches.runPersonSearch': CrustdataBatchSubmitResponse;
	'batches.runPersonVerify': CrustdataBatchSubmitResponse;
	'batches.runSocialPostLiveEnrich': CrustdataBatchSubmitResponse;
	'companies.autocomplete': CrustdataCompanyAutocompleteResponse;
	'companies.enrich': CrustdataCompanyEnrichResponse;
	'companies.identify': CrustdataCompanyIdentifyResponse;
	'companies.search': CrustdataCompanySearchResponse;
	'companies.searchLive': CrustdataCompanySearchRealtimeResponse;
	'developers.enrich': CrustdataDevPlatformEnrichResponse;
	'discoveryWatches.create':
		| CrustdataDiscoveryWatchPreview
		| CrustdataDiscoveryWatch;
	'discoveryWatches.delete': {
		/** Crustdata accepted the call; it answered with no body. */
		success: true;
	};
	'discoveryWatches.get': CrustdataDiscoveryWatch;
	'discoveryWatches.list': Array<CrustdataDiscoveryWatch>;
	'discoveryWatches.sendTest': CrustdataTestSendResponse;
	'discoveryWatches.update': CrustdataDiscoveryWatch;
	'employeeReviews.enrich': CrustdataEmployeeReview;
	'entityWatches.create': CrustdataEntityWatchPreview | CrustdataEntityWatch;
	'entityWatches.delete': {
		/** Crustdata accepted the call; it answered with no body. */
		success: true;
	};
	'entityWatches.get': CrustdataEntityWatch;
	'entityWatches.list': Array<CrustdataEntityWatch>;
	'entityWatches.preview': CrustdataTestSendResponse;
	'entityWatches.runs.get': CrustdataWatchRunSummary;
	'entityWatches.runs.list': CrustdataWatchRunsResponse;
	'entityWatches.sendTest': CrustdataTestSendResponse;
	'entityWatches.update': CrustdataEntityWatch;
	'jobs.autocomplete': CrustdataJobAutocompleteResponse;
	'jobs.search': CrustdataJobSearchResponse;
	'jobs.searchLive': CrustdataJobSearchRealtimeResponse;
	'people.autocomplete': CrustdataPersonAutocompleteResponse;
	'people.enrich': CrustdataPersonEnrichResponse;
	'people.enrichContacts': CrustdataPersonContactEnrichResponse;
	'people.enrichLive': CrustdataPersonFetchResponse;
	'people.identify': CrustdataPersonIdentifyResponse;
	'people.search': CrustdataPersonSearchResponse;
	'people.searchLive':
		| CrustdataPersonSearchRealtimeResponse
		| CrustdataPersonSearchRealtimeJobResponse;
	'professionalNetwork.autocomplete': CrustdataProfessionalNetworkAutocompleteResponse;
	'socialPosts.enrich': CrustdataSocialPostEnrichResponse;
	'socialPosts.search': CrustdataSocialPostDbSearchResponse;
	'socialPosts.searchLive': CrustdataSocialPostSearchResponse;
	'usage.events.get': CrustdataUsageEventDetail;
	'usage.events.list': CrustdataUsageEventsResponse;
	'usage.getSummary': CrustdataUsageSummaryResponse;
	'usage.listErrors': CrustdataUsageErrorsResponse;
	'watches.delete': {
		/** Crustdata accepted the call; it answered with no body. */
		success: true;
	};
	'watches.get': CrustdataEntityWatch | CrustdataDiscoveryWatch;
	'watches.list': Array<CrustdataEntityWatch | CrustdataDiscoveryWatch>;
	'watches.runs.get': CrustdataWatchRunSummary;
	'watches.runs.list': CrustdataWatchRunsResponse;
	'watches.update': CrustdataEntityWatch | CrustdataDiscoveryWatch;
	'web.fetch': CrustdataWebFetchResponse;
	'web.search': CrustdataWebSearchResponse;
};
