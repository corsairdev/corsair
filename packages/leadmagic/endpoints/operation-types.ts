// Generated from Leadmagic's OpenAPI spec (https://github.com/LeadMagic/leadmagic-openapi/blob/main/leadmagic-openapi-3.1.json,
// fetched 2026-12-08); leadmagic-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type LeadmagicJsonValue =
	| null
	| boolean
	| number
	| string
	| LeadmagicJsonValue[]
	| { [key: string]: LeadmagicJsonValue | undefined };

export const LEADMAGIC_OPERATION_IDS = [
	'ads.getB2bDetails',
	'ads.searchB2b',
	'ads.searchGoogle',
	'ads.searchMeta',
	'analytics.getCredits',
	'analytics.getDaily',
	'analytics.getDashboard',
	'analytics.getDay',
	'analytics.getProducts',
	'analytics.getSummary',
	'analytics.getUsage',
	'batches.get',
	'batches.list',
	'batches.previewCost',
	'batches.submit',
	'batches.update',
	'budgets.create',
	'budgets.delete',
	'budgets.getStatus',
	'budgets.list',
	'budgets.update',
	'bulkJobs.download',
	'bulkJobs.get',
	'bulkJobs.getProgress',
	'bulkJobs.list',
	'bulkJobs.listCapabilities',
	'bulkJobs.listErrors',
	'bulkJobs.listEvents',
	'bulkJobs.listResults',
	'bulkJobs.pause',
	'bulkJobs.restart',
	'bulkJobs.resume',
	'bulkJobs.review',
	'bulkJobs.submit',
	'bulkJobs.submitLocalLeads',
	'bulkJobs.updatePriority',
	'bulkJobs.validate',
	'campaigns.getMetrics',
	'clientWebhooks.create',
	'clientWebhooks.delete',
	'clientWebhooks.list',
	'clientWebhooks.sendTest',
	'clients.create',
	'clients.getMetrics',
	'clients.list',
	'companies.competitorsSearch',
	'companies.enrich',
	'companies.findLookalikes',
	'companies.funding',
	'companies.search',
	'companies.technographics',
	'credits.get',
	'jobs.exportSearch',
	'jobs.findByCompany',
	'jobs.getBoardStats',
	'jobs.getCatalogs',
	'jobs.getCompanies',
	'jobs.getCountry',
	'jobs.getIndustry',
	'jobs.getLocations',
	'jobs.getOccupationTaxonomy',
	'jobs.getRegions',
	'jobs.getRoles',
	'jobs.getSearchStats',
	'jobs.getSearchStatsForFilters',
	'jobs.getTags',
	'jobs.getTitles',
	'jobs.listCompanyTypes',
	'jobs.listTypes',
	'jobs.resolve',
	'jobs.search',
	'localLeads.listCategories',
	'localLeads.search',
	'people.b2bProfileEmail',
	'people.detectJobChange',
	'people.emailToB2BProfile',
	'people.employeeFinder',
	'people.findPersonalEmail',
	'people.findWorkEmail',
	'people.mobileFinder',
	'people.profileSearch',
	'people.roleFinder',
	'people.search',
	'people.validateEmail',
	'providers.create',
	'providers.list',
	'suppressionLists.addEmails',
	'suppressionLists.create',
	'suppressionLists.delete',
	'suppressionLists.get',
	'suppressionLists.list',
	'suppressionLists.removeEmails',
] as const;

export type LeadmagicOperationId = (typeof LEADMAGIC_OPERATION_IDS)[number];

export type LeadmagicBudget = {
	id?: string | null;
	scope?: string | null;
	scope_value?: string | null;
	max_credits?: number | null;
	period?: string | null;
	alert_threshold_pct?: number | null;
	alert_email?: string | null;
};

export type LeadmagicBudgetStatus = {
	scope?: string | null;
	scopeValue?: string | null;
	maxCredits?: number | null;
	remainingCredits?: number | null;
	isExceeded?: boolean | null;
};

/** Response for a successful bulk job submission. HTTP 202 Accepted. */
export type LeadmagicBulkSubmissionResponse = {
	/** UUID identifier for the bulk job. */
	jobId?: string | null;
	/** The enrichment product this job is running. */
	product?: string | null;
	endpoint?: string | null;
	/** Total number of rows in the submission. */
	totalRows?: number | null;
	/** Always 'uploaded' for a freshly submitted job. */
	status?: string | null;
	queue?: {
		position?: number | null;
		started?: boolean | null;
		queuedAt?: string | null;
	} | null;
	statusUrl?: string | null;
	streamUrl?: string | null;
	wsUrl?: string | null;
	resultsUrl?: string | null;
	rowsUrl?: string | null;
	errorsUrl?: string | null;
	eventsUrl?: string | null;
	eventsExportUrl?: string | null;
	logsUrl?: string | null;
	downloadUrl?: string | null;
	progressUrl?: string | null;
	/** Progress token for follow-up reads without the API key. */
	token?: string | null;
	/** Unix timestamp when the progress token expires. */
	exp?: number | null;
};

/** Possible success messages for employee finder */
export type LeadmagicEmployeeFinderMessages = string;

export type LeadmagicJobDetailResponse = LeadmagicJobSnapshot & {
	links?: {
		statusUrl?: string | null;
		streamUrl?: string | null;
		wsUrl?: string | null;
		resultsUrl?: string | null;
		rowsUrl?: string | null;
		errorsUrl?: string | null;
		eventsUrl?: string | null;
		eventsExportUrl?: string | null;
		logsUrl?: string | null;
		downloadUrl?: string | null;
		progressUrl?: string | null;
		token?: string | null;
		exp?: number | null;
	} | null;
};

export type LeadmagicJobRow = {
	id?: string | null;
	row_index?: number | null;
	status?: string | null;
	lm_input?: Record<string, LeadmagicJsonValue> | null;
	lm_output?: Record<string, LeadmagicJsonValue> | null;
	credits_consumed?: string | null;
	error_message?: string | null;
	http_status_code?: number | null;
	response_time_ms?: number | null;
	completed_at?: string | null;
};

export type LeadmagicJobRowsResponse = {
	rows?: Array<LeadmagicJobRow> | null;
	limit?: number | null;
	offset?: number | null;
};

export type LeadmagicJobSnapshot = {
	job_id?: string | null;
	status?: string | null;
	products?: Array<string> | null;
	submission_product?: string | null;
	submission_endpoint?: string | null;
	execution_mode?: string | null;
	total_rows?: number | null;
	processed_items?: number | null;
	succeeded_items?: number | null;
	failed_items?: number | null;
	skipped_items?: number | null;
	total_credits_consumed?: string | null;
	total_duration_ms?: number | null;
	created_at?: string | null;
	started_at?: string | null;
	completed_at?: string | null;
	last_progress_at?: string | null;
	file_name?: string | null;
	callback_url?: string | null;
	callback_event?: string | null;
	priority?: number | null;
	/** Optional output transform applied to result rows. */
	output_transform?: Record<string, LeadmagicJsonValue> | null;
};

export type LeadmagicJobSummary = {
	job_id?: string | null;
	status?: string | null;
	products?: Array<string> | null;
	submission_product?: string | null;
	submission_endpoint?: string | null;
	total_rows?: number | null;
	processed_items?: number | null;
	succeeded_items?: number | null;
	failed_items?: number | null;
	total_credits_consumed?: string | null;
	created_at?: string | null;
	started_at?: string | null;
	completed_at?: string | null;
	last_progress_at?: string | null;
	file_name?: string | null;
};

export type LeadmagicJobsListResponse = {
	jobs?: Array<LeadmagicJobSummary> | null;
	limit?: number | null;
	offset?: number | null;
};

export type LeadmagicPreviewCostResponse = {
	totalItems?: number | null;
	creditsPerItem?: number | null;
	totalCredits?: number | null;
	estimatedCostUsd?: number | null;
	perProduct?: Array<{
		product?: string | null;
		items?: number | null;
		creditsPerItem?: number | null;
		credits?: number | null;
	}> | null;
	clientCreditRemaining?: string | null;
	willExceedBudget?: boolean | null;
};

export type LeadmagicReviewResponse = {
	jobId?: string | null;
	status?: string | null;
};

export type LeadmagicSuppressionList = {
	list_id?: string | null;
	count?: number | null;
	created_at?: string | null;
};

export type LeadmagicOperationInputs = {
	'ads.getB2bDetails': {
		/** B2B ad library URL, path (/ad-library/detail/{id}), or numeric ad ID */
		ad_url: string;
	};
	'ads.searchB2b': {
		/** Company domain name */
		company_domain?: string;
		/** Company name */
		company_name?: string;
		/** Maximum number of ads to return. Because you are charged 1 credit per ad returned, this also caps the per-ad credits spent on the request; the 1 base credit per search still applies. Omit to return every ad found. */
		limit?: number;
	};
	'ads.searchGoogle': {
		/** Company domain name */
		company_domain?: string;
		/** Company name */
		company_name?: string;
		/** Maximum number of ads to return. Because you are charged 1 credit per ad returned, this also caps the credits spent on the request. Omit to return every ad found. */
		limit?: number;
	};
	'ads.searchMeta': {
		/** Company domain name */
		company_domain?: string;
		/** Company name */
		company_name?: string;
		/** Maximum number of ads to return. Because you are charged 1 credit per ad returned, this also caps the credits spent on the request. Omit to return every ad found. */
		limit?: number;
	};
	'analytics.getCredits': {
		/** Number of days to include (1-90) */
		days?: number;
	};
	'analytics.getDaily': {
		/** Number of days to include (1-90) */
		days?: number;
	};
	'analytics.getDashboard': Record<string, never>;
	'analytics.getDay': {
		/** Date in YYYY-MM-DD format */
		date: string;
	};
	'analytics.getProducts': {
		/** Number of days to include (1-90) */
		days?: number;
	};
	'analytics.getSummary': {
		/** Start date (YYYY-MM-DD) */
		start_date?: string;
		/** End date (YYYY-MM-DD) */
		end_date?: string;
	};
	'analytics.getUsage': {
		/** Number of days to include (1-90) */
		days?: number;
	};
	'batches.get': {
		/** Identifier of the batch returned when it was submitted. */
		batchId: string;
	};
	'batches.list': {
		product?: string;
		status?: string;
		client_id?: string;
		limit?: number;
		offset?: number;
	};
	'batches.previewCost': {
		items: Array<{
			/** Required for mixed-product mode. Omitted for per-product mode. */
			product: string;
			input: Record<string, LeadmagicJsonValue>;
			client_id?: string;
			client_name?: string;
			metadata?: Record<string, LeadmagicJsonValue>;
		}>;
		/** User ID to check against configured Credit Budgets. */
		budget_user_id?: string;
		client_id?: string;
		client_name?: string;
		metadata?: Record<string, LeadmagicJsonValue>;
	};
	'batches.submit': {
		/** Batch items. Each item carries `product` (required for mixed-product batches), `input`, and optional `client_id`, `client_name`, and `metadata`. */
		items: Array<{
			/** Product to run this item against. */
			product: string;
			/** Product-specific input fields. */
			input: Record<string, LeadmagicJsonValue>;
			client_id?: string;
			client_name?: string;
			metadata?: Record<string, LeadmagicJsonValue>;
		}>;
		/** Submitting the same key twice returns the original batch instead of creating a duplicate. */
		idempotencyKey?: string;
		/** Arbitrary metadata stored with the batch. */
		metadata?: Record<string, LeadmagicJsonValue>;
		/** Associate the whole batch with a client record. */
		client_id?: string;
		/** Client name recorded alongside the batch. */
		client_name?: string;
		/** Charge the batch against this member's credit budget. */
		budget_user_id?: string;
		/** HTTPS URL notified when the batch completes. SSRF-validated — must resolve to a public IP. */
		webhook_url?: string;
		/** Queue priority for this batch. */
		priority?: 'normal' | 'low';
	};
	'batches.update': {
		/** Enrichment product slug, e.g. `email-finder`. Hyphens and underscores are both accepted. */
		product: string;
		/** Identifier of the batch returned when it was submitted. */
		batchId: string;
		metadata?: Record<string, LeadmagicJsonValue>;
		client_id?: string;
	};
	'budgets.create': {
		scope: string;
		scope_value: string;
		max_credits: number;
		period?: string;
		alert_threshold_pct?: number;
		alert_email?: string;
	};
	'budgets.delete': {
		/** Identifier of the credit budget. */
		id: string;
	};
	'budgets.getStatus': Record<string, never>;
	'budgets.list': Record<string, never>;
	'budgets.update': {
		/** Identifier of the credit budget. */
		id: string;
		max_credits?: number;
		period?: string;
		alert_threshold_pct?: number;
		alert_email?: string;
	};
	'bulkJobs.download': {
		/** UUID identifier of the bulk job. */
		jobId: string;
	};
	'bulkJobs.get': {
		/** UUID identifier of the bulk job. */
		jobId: string;
	};
	'bulkJobs.getProgress': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		/** Signed progress token returned as `token` when the job was submitted. */
		token: string;
		/** Token expiry (Unix seconds) returned as `exp` when the job was submitted. */
		exp: number;
		/** Token subject embedded in the submitted `progressUrl`. Required for current tokens; omitted only by legacy web-app tokens. */
		subject?: string;
	};
	'bulkJobs.list': {
		/** Filter jobs by current status. */
		status?: string;
		/** Filter jobs by enrichment product. */
		product?: string;
		/** Number of jobs per page. */
		limit?: number;
		/** Number of jobs to skip. */
		offset?: number;
	};
	'bulkJobs.listCapabilities': Record<string, never>;
	'bulkJobs.listErrors': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		/** Rows to return per page. */
		limit?: number;
		/** Zero-based row offset for pagination. */
		offset?: number;
		/** Filter failed rows by status. */
		status?: string;
	};
	'bulkJobs.listEvents': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		/** Events to return, newest first. */
		limit?: number;
	};
	'bulkJobs.listResults': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		limit?: number;
		offset?: number;
		/** Filter rows by status. */
		status?: string;
	};
	'bulkJobs.pause': {
		/** UUID identifier of the bulk job. */
		jobId: string;
	};
	'bulkJobs.restart': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		/** Which rows to reprocess. */
		mode?: 'full' | 'failed_only' | 'from_row' | 'from_shard';
		/** Zero-based row to restart from. Required when `mode` is `from_row`. */
		startRowIndex?: number;
		/** Zero-based shard to restart from. Required when `mode` is `from_shard`. */
		startShardIndex?: number;
	};
	'bulkJobs.resume': {
		/** UUID identifier of the bulk job. */
		jobId: string;
	};
	'bulkJobs.review': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		action: 'approve' | 'reject';
	};
	'bulkJobs.submit': {
		/** The enrichment product to run on each row (e.g. email_finder, email_validation, mobile_finder, profile_search, company_search). */
		product: string;
		/** JSON array of row objects for /bulk/json (or /bulk/submit auto-detect). Each row is an object whose keys match the input fields the selected product expects. */
		rows?: Array<Record<string, LeadmagicJsonValue>>;
		/** Inline CSV string for /bulk/csv (or /bulk/submit). */
		csv?: string;
		/** Public HTTPS URL to a remote file (CSV, JSON, JSONL). SSRF-validated server-side. */
		fileUrl?: string;
		/** File format for fileUrl submissions. */
		format?: 'csv' | 'json' | 'jsonl';
		/** Browser-rendering config for /bulk/scrape (or /bulk/submit). */
		scrape?: {
			url?: string;
			mode?:
				| 'scrape'
				| 'crawl'
				| 'content'
				| 'markdown'
				| 'links'
				| 'json'
				| 'snapshot';
			extractPrompt?: string;
			render?: boolean;
			maxPages?: number;
			maxDepth?: number;
		};
		/** Optional column mapping from CSV/JSON columns to product input fields. */
		inputMapping?: Record<
			string,
			{
				source?: string;
				column?: string;
				value?: LeadmagicJsonValue;
			}
		>;
		/** Webhook configuration. */
		callback?: {
			/** HTTPS URL to receive a POST on completion/failure. SSRF-validated. */
			url?: string;
			events?: Array<
				| 'completed'
				| 'failed'
				| 'canceled'
				| 'any'
				| 'job.completed'
				| 'job.failed'
				| 'job.canceled'
			>;
			inlineResults?: boolean;
			secret?: string;
			metadata?: Record<string, LeadmagicJsonValue>;
		};
		/** Optional idempotency key for safe retries. */
		idempotencyKey?: string;
		metadata?: Record<string, LeadmagicJsonValue>;
		presetId?: string;
		outputTransform?: {
			/** Use the current model for new transforms. Existing requests with the legacy Llama ID use the current model. */
			model:
				| '@cf/deepseek-ai/deepseek-v4.1-flash-1017'
				| '@cf/meta/llama-3.1-8b-instruct';
			prompt: string;
			jsonSchema: LeadmagicJsonValue;
		};
		priority?: number;
		fileName?: string;
	};
	'bulkJobs.submitLocalLeads': {
		/** Business types to search (max 25). Each keyword runs once per location; duplicates are charged once. */
		keywords: Array<string>;
		/** Locations to search (max 100): city names ("Austin", "Austin, TX", "Toronto") or US ZIP codes ("78704"). ZIPs resolve to their city; unrecognized ZIPs and non-US postal codes return 400. Outside the US, use the city name and set the country with countryCodes. */
		cities: Array<string>;
		/** Two-letter country codes aligned by index with `cities`, or a single code applied to every city. Defaults to `US`. */
		countryCodes?: Array<string>;
		/** Label for the resulting job, shown in the dashboard. */
		fileName?: string;
		/** Return the resolved searches, `creditsRequired`, and remaining daily capacity without charging or queueing. */
		dryRun?: boolean;
		/** Promotional key that waives credit charges when valid. */
		magicKey?: string;
	};
	'bulkJobs.updatePriority': {
		/** UUID identifier of the bulk job. */
		jobId: string;
		/** Integer priority from -1000 to 1000. Jobs start at 0. Strings such as `"low"` are rejected with 400. */
		priority: number;
	};
	'bulkJobs.validate': {
		/** The enrichment product to run on each row (e.g. email_finder, email_validation, mobile_finder, profile_search, company_search). */
		product: string;
		/** JSON array of row objects for /bulk/json (or /bulk/submit auto-detect). Each row is an object whose keys match the input fields the selected product expects. */
		rows?: Array<Record<string, LeadmagicJsonValue>>;
		/** Inline CSV string for /bulk/csv (or /bulk/submit). */
		csv?: string;
		/** Public HTTPS URL to a remote file (CSV, JSON, JSONL). SSRF-validated server-side. */
		fileUrl?: string;
		/** File format for fileUrl submissions. */
		format?: 'csv' | 'json' | 'jsonl';
		/** Browser-rendering config for /bulk/scrape (or /bulk/submit). */
		scrape?: {
			url?: string;
			mode?:
				| 'scrape'
				| 'crawl'
				| 'content'
				| 'markdown'
				| 'links'
				| 'json'
				| 'snapshot';
			extractPrompt?: string;
			render?: boolean;
			maxPages?: number;
			maxDepth?: number;
		};
		/** Optional column mapping from CSV/JSON columns to product input fields. */
		inputMapping?: Record<
			string,
			{
				source?: string;
				column?: string;
				value?: LeadmagicJsonValue;
			}
		>;
		/** Webhook configuration. */
		callback?: {
			/** HTTPS URL to receive a POST on completion/failure. SSRF-validated. */
			url?: string;
			events?: Array<
				| 'completed'
				| 'failed'
				| 'canceled'
				| 'any'
				| 'job.completed'
				| 'job.failed'
				| 'job.canceled'
			>;
			inlineResults?: boolean;
			secret?: string;
			metadata?: Record<string, LeadmagicJsonValue>;
		};
		/** Optional idempotency key for safe retries. */
		idempotencyKey?: string;
		metadata?: Record<string, LeadmagicJsonValue>;
		presetId?: string;
		outputTransform?: {
			/** Use the current model for new transforms. Existing requests with the legacy Llama ID use the current model. */
			model:
				| '@cf/deepseek-ai/deepseek-v4.1-flash-1017'
				| '@cf/meta/llama-3.1-8b-instruct';
			prompt: string;
			jsonSchema: LeadmagicJsonValue;
		};
		priority?: number;
		fileName?: string;
	};
	'campaigns.getMetrics': {
		/** Campaign identifier used to group related batches. */
		campaignId: string;
	};
	'clientWebhooks.create': {
		/** UUID of the client record, returned when the client was created. */
		clientId: string;
		url: string;
		event_types?: Array<'batch.completed' | 'batch.failed'>;
	};
	'clientWebhooks.delete': {
		clientId: string;
		webhookId: string;
	};
	'clientWebhooks.list': {
		/** UUID of the client record, returned when the client was created. */
		clientId: string;
	};
	'clientWebhooks.sendTest': {
		clientId: string;
		webhookId: string;
	};
	'clients.create': {
		/** Unique client identifier (slug). Lowercase, alphanumeric with hyphens. */
		name: string;
		/** Human-readable display name. */
		display_name?: string;
		/** Contact email for notifications. */
		contact_email?: string;
		/** Optional billing rate applied to this client. */
		billing_rate?: number;
		/** Internal notes. */
		notes?: string;
		/** Industry classification. */
		industry?: string;
		/** Client website. */
		website?: string;
		/** Phone number. */
		phone?: string;
		/** Physical address object. */
		address?: Record<string, LeadmagicJsonValue>;
		/** Arbitrary custom fields stored with the client. */
		custom_fields?: Record<string, LeadmagicJsonValue>;
	};
	'clients.getMetrics': {
		/** UUID of the client record, returned when the client was created. */
		clientId: string;
	};
	'clients.list': Record<string, never>;
	'companies.competitorsSearch': {
		/** Company website domain */
		company_domain?: string;
		/** Company profile URL or identifier (optional) */
		company_url?: string;
		/** Company name */
		company_name?: string;
	};
	'companies.enrich': {
		/** Business company profile URL or identifier */
		profile_url?: string;
		/** Provide Company Domain */
		company_domain?: string;
		/** Provide Company Name */
		company_name?: string;
	};
	'companies.findLookalikes': {
		/** Seed company domain. Aliases include domain, website, company_website, seed.domain. Typos like companny_domain are remapped. */
		company_domain?: string;
		/** Alias for company_domain. */
		domain?: string;
		/** Seed website URL or domain. */
		website?: string;
		/** Alias for website. */
		company_website?: string;
		/** Seed company name used as text intent when no domain is supplied. */
		company_name?: string;
		/** Alias for company_name. */
		name?: string;
		/** Free-text seed description. */
		description?: string;
		/** Alias for description. */
		company_description?: string;
		/** Optional seed object. Prefer seed.domain. */
		seed?: Record<string, LeadmagicJsonValue>;
		/** Same full company filter family as Company Search. Alias filters. */
		company_filters?: Record<string, LeadmagicJsonValue>;
		/** Alias for company_filters. */
		filters?: Record<string, LeadmagicJsonValue>;
		/** Page size. Typos like limmit are remapped. */
		limit?: number;
		/** Offset into the similarity ranking (100, 200, …). Lookalike has no cursor. Deeper pages take longer. */
		offset?: number;
	};
	'companies.funding': {
		/** Provide Company Name */
		company_name?: string;
		/** Provide Company Domain */
		company_domain?: string;
	};
	'companies.search': {
		/** Direct one-company lookup input. Returns one rich company row plus legacy-friendly aliases when no broad filters or explicit limit are supplied. */
		company_domain?: string;
		/** Alias for company_domain. */
		domain?: string;
		/** Company website URL or domain. */
		website?: string;
		/** Company name lookup input. */
		company_name?: string;
		/** Company profile URL. */
		profile_url?: string;
		/** Company profile URL. */
		linkedin_url?: string;
		/** Full company filter object. */
		company_filters?: Record<string, LeadmagicJsonValue>;
		query?: string;
		limit?: number;
		/** Opaque next_cursor from the previous page. Send unchanged with the same filters and limit. */
		cursor?: string;
		/** Legacy offset pagination; prefer cursor. Unstable ordering, uncached. Restart at offset 0 to obtain a cursor. */
		offset?: number;
	};
	'companies.technographics': {
		/** The domain of the company to analyze */
		company_domain: string;
	};
	'credits.get': Record<string, never>;
	'jobs.exportSearch': {
		/** Same title filters as Job Search, including include/exclude and vector. */
		titles?: Record<string, LeadmagicJsonValue>;
		companies?: Record<string, LeadmagicJsonValue>;
		location?: Record<string, LeadmagicJsonValue>;
		tags?: Record<string, LeadmagicJsonValue>;
		occupationTaxonomy?: Record<string, LeadmagicJsonValue>;
		salary?: Record<string, LeadmagicJsonValue>;
		workModes?: Array<number>;
		/** Days back, max 365. */
		postedWithin?: number;
		includeDescription?: boolean;
		includeCompany?: boolean;
		/** Maximum jobs to export. Cursor pagination is not supported on export; narrow filters instead. */
		limit?: number;
	};
	'jobs.findByCompany': {
		/** Provide the Company Name. (Optional) */
		company_name?: string;
		/** Provide the Company Website. (Optional) */
		company_website?: string;
		/** Provide the Job Title. */
		job_title?: string;
		/** Location of the job */
		location?: string;
		/** Indicates the required experience level for the job. Choose "entry" for Entry Level, "mid" for Mid Level, "senior" for Senior Level, or "executive" for Executive Level. If not specified, jobs from all experience levels will be included. */
		experience_level?: string;
		/** Filters jobs based on specific keywords or phrases found in the job description. */
		job_description?: string;
		/** Filter jobs by city name. Pair with `country_id` to disambiguate cities that share a name. */
		city_name?: string;
		/** Filter jobs by country code, such as US or GB. Use the country helper for supported values. */
		country_id?: string;
		/** Filter jobs by region ID. */
		region_id?: number;
		/** Filter jobs by job type ID. */
		job_type_id?: number;
		/** Filter jobs by company type ID. */
		company_type_id?: number;
		/** Filter jobs by company industry ID. */
		company_industry_id?: number;
		/** Minimum number of employees */
		min_employees?: number;
		/** Maximum number of employees */
		max_employees?: number;
		/** Determines whether the jobs offer remote work options. Set to true to include remote-only listings, or false to include non-remote listings. */
		has_remote?: boolean;
		/** Specify the number of days within which the job was posted. */
		posted_within?: number;
		/** Filters jobs posted on or after a specific date. Use the format YYYY-MM-DD. */
		posted_after?: string;
		/** Filters jobs posted on or before a specific date. Use the format YYYY-MM-DD. */
		posted_before?: string;
		/** Page number */
		page?: number;
		/** Provide number of results needed per page. (Maximum per_page can be 50) */
		per_page?: number;
	};
	'jobs.getBoardStats': Record<string, never>;
	'jobs.getCatalogs': Record<string, never>;
	'jobs.getCompanies': {
		q?: string;
		domain?: string;
		limit?: number;
	};
	'jobs.getCountry': Record<string, never>;
	'jobs.getIndustry': Record<string, never>;
	'jobs.getLocations': {
		q?: string;
		type?: 'country' | 'region' | 'state' | 'city';
		limit?: number;
	};
	'jobs.getOccupationTaxonomy': {
		q?: string;
		level?: 'level1' | 'level2' | 'level3';
		limit?: number;
	};
	'jobs.getRegions': Record<string, never>;
	'jobs.getRoles': {
		q?: string;
		limit?: number;
	};
	'jobs.getSearchStats': Record<string, never>;
	'jobs.getSearchStatsForFilters': {
		/** Search products to include — jobs, company, and/or people stats. */
		products?: Array<'jobs' | 'company' | 'people'>;
		/** Stat sections to return — coverage counts, top dimensions, and/or filter capabilities. */
		sections?: Array<'coverage' | 'top' | 'capabilities'>;
		/** Max top values per dimension. Defaults to 3. */
		limit?: number;
	};
	'jobs.getTags': {
		q?: string;
		tag_type?: number;
		limit?: number;
	};
	'jobs.getTitles': {
		q?: string;
		limit?: number;
	};
	'jobs.listCompanyTypes': Record<string, never>;
	'jobs.listTypes': Record<string, never>;
	'jobs.resolve': {
		companies?: {
			include?: Array<string>;
			exclude?: Array<string>;
			ids?: Array<number>;
		};
		tags?: {
			include?: Array<string | number>;
			exclude?: Array<string | number>;
		};
		occupationTaxonomy?: {
			level1?: Array<string | number>;
			level2?: Array<string | number>;
			level3?: Array<string | number>;
		};
		location?: {
			countries?: Array<string | number>;
			regions?: Array<string | number>;
			states?: Array<string | number>;
			cities?: Array<string | number>;
		};
		titles?: {
			include?: Array<string>;
			exclude?: Array<string>;
		};
	};
	'jobs.search': {
		titles?: {
			include?: Array<string>;
			exclude?: Array<string>;
			vector?: boolean;
		};
		occupationTaxonomy?: {
			level1?: Array<string | number>;
			level2?: Array<string | number>;
			level3?: Array<string | number>;
		};
		companies?: {
			include?: Array<string>;
			exclude?: Array<string>;
			ids?: Array<number>;
		};
		location?: {
			countries?: Array<string | number>;
			regions?: Array<string | number>;
			states?: Array<string | number>;
			cities?: Array<string | number>;
		};
		tags?: {
			include?: Array<string | number>;
			exclude?: Array<string | number>;
		};
		salary?: {
			min_usd?: number;
			max_usd?: number;
		};
		seniority?: Array<string>;
		postedAfter?: string;
		postedBefore?: string;
		/** Include jobs posted within the last N days. */
		postedWithin?: number;
		languages?: Array<string>;
		hasRemote?: boolean;
		jobTypeIds?: Array<number>;
		industryIds?: Array<number>;
		companyTypeIds?: Array<number>;
		companySizeCodes?: Array<number>;
		limit?: number;
		/** Opaque cursor from pagination.next_cursor. Send unchanged with the same filters and limit. */
		cursor?: string;
		/** Include job description text. Enabling descriptions may increase response time. */
		includeDescription?: boolean;
		/** Include facet metadata. Enabling facets may increase response time. */
		includeFacets?: boolean;
		totalMode?: 'none' | 'capped' | 'exact';
		/** fast returns paginated browsing results when descriptions and facets are omitted; deep enables broader text matching. */
		mode?: 'fast' | 'deep';
		autoResolve?: boolean;
	};
	'localLeads.listCategories': {
		/** Two-letter country code. Comma-separate up to 5. */
		country?: string;
		/** Keep categories in one group. Comma-separate several. */
		category_group?: string;
		/** Text contained in the category name. */
		q?: string;
		limit?: number;
		offset?: number;
	};
	'localLeads.search': {
		/** Two-letter country code. Up to 5 per search. */
		country?: string | Array<string>;
		/** State or region code, such as TX. Alias region. Needs country. */
		region_code?: string | Array<string>;
		/** City name. Needs country. */
		city?: string | Array<string>;
		/** Postal code. A 5-digit US ZIP also matches ZIP+4 listings. Needs country. */
		postal_code?: string | Array<string>;
		/** Text contained in the street address. Needs country. */
		street?: string;
		/** Exact category name, from GET /v3/local-leads/categories. */
		category?: string | Array<string>;
		/** Text contained in the category name. roof matches roofing. */
		category_contains?: string | Array<string>;
		/** Broader category group, such as food_and_drink. */
		category_group?: string | Array<string>;
		/** business, civic or place. */
		kind?: string | Array<string>;
		/** Text contained in the business name. */
		name?: string;
		/** Website host. A bare host, a www. host or a URL. Alias domain. */
		website_domain?: string | Array<string>;
		/** Domain of an email on the listing. */
		email_domain?: string | Array<string>;
		/** An exact email address on the listing. */
		email?: string;
		/** A phone number in any format, 7 to 15 digits. Needs country. */
		phone?: string;
		has_email?: boolean;
		/** An email on the business's own domain, not a free mailbox. */
		has_business_email?: boolean;
		has_phone?: boolean;
		has_website?: boolean;
		has_social?: boolean;
		is_chain?: boolean;
		min_confidence?: number;
		/** high or medium. */
		confidence_tier?: string | Array<string>;
		/** open, unknown, temporarily_closed or permanently_closed. */
		operating_status?: string | Array<string>;
		/** True keeps open and unknown listings only. */
		exclude_closed?: boolean;
		/** Latitude of a point search. Send with lon. Results are nearest first. */
		lat?: number;
		/** Longitude of a point search. Send with lat. */
		lon?: number;
		/** Radius of a point search, in metres. */
		radius_m?: number;
		/** Not allowed with a point search. */
		sort?: 'confidence' | 'name';
		/** next_cursor from the previous page, sent with the same filters. */
		cursor?: string;
	};
	'people.b2bProfileEmail': {
		/** B2B person profile URL or slug */
		profile_url: string;
	};
	'people.detectJobChange': {
		/** Professional profile URL or identifier */
		profile_url: string;
		/** Expected company name (either company_name or company_domain is required) */
		company_name?: string;
		/** Expected company domain (either company_name or company_domain is required) */
		company_domain?: string;
	};
	'people.emailToB2BProfile': {
		/** Provide the Work Email of the person */
		work_email?: string;
		/** Provide the Personal Email of the person */
		personal_email?: string;
	};
	'people.employeeFinder': {
		/** Company website domain (preferred — more accurate than company_name) */
		company_domain?: string;
		/** Company name. Use if domain is not available. */
		company_name?: string;
		/** Maximum number of employees to return */
		limit?: number;
	};
	'people.findPersonalEmail': {
		/** Professional profile URL or identifier */
		profile_url: string;
	};
	'people.findWorkEmail': {
		/** First name of the person (optional if full_name provided) */
		first_name?: string;
		/** Last name of the person (optional) */
		last_name?: string | null;
		/** Full name of the person (alternative to first_name + last_name) */
		full_name?: string | null;
		/** LinkedIn person profile URL (alternative to a name; CRM synonym keys like linkedin_url are accepted and normalized server-side) */
		profile_url?: string | null;
		/** Company domain name (required if company_name not provided; aliases company_domain, website, url accepted) */
		domain?: string;
		/** Company name (required if domain not provided; aliases company, organization, employer accepted) */
		company_name?: string;
		/** By default, an email found on a domain unrelated to the requested one is returned as a free not-found (`domain_mismatch: true`, `credits_consumed: 0`). Set to `true` to return that email instead, flagged `domain_mismatch: true` and charged like any other valid find. */
		allow_domain_mismatch?: boolean;
		company_domain?: string;
		website?: string;
		url?: string;
		companyUrl?: string;
		company?: string;
		organization?: string;
		employer?: string;
		businessName?: string;
		linkedin_url?: string;
	};
	'people.mobileFinder': {
		/** Provide their Social Media URL */
		profile_url?: string;
		/** Provide the Work Email of the person */
		work_email?: string;
		/** Provide the Personal Email of the person */
		personal_email?: string;
	};
	'people.profileSearch': {
		/** B2B person profile URL or slug */
		profile_url: string;
	};
	'people.roleFinder': {
		/** Company name */
		company_name?: string;
		/** Company domain */
		company_domain?: string;
		/** Company profile URL */
		linkedin_url?: string;
		/** Enter the job title you want to find in the company. */
		job_title: string;
	};
	'people.search': {
		company_domain?: string;
		company_name?: string;
		/** B2B company profile URL or slug. */
		linkedin_url?: string;
		/** Criteria-based company set. Supports the full Company Search filter family. */
		company_filters?: Record<string, LeadmagicJsonValue>;
		/** People-level filters for names, title/function/level, geography, profile URLs, headline/about-me/industry, languages, seniority, connection count, and channel availability. Canonical keys use the contact_* prefix (e.g. contact_linkedin_about_me); bare aliases such as about_me, headline,… */
		people_filters?: Record<string, LeadmagicJsonValue>;
		title?: string;
		job_title?: string;
		titles?: Array<string>;
		roles?: Array<string>;
		/** Free-text people/title query. */
		query?: string;
		include_company?: boolean;
		/** Accepted for backwards compatibility; does not bypass RPS/unmetered unlock restrictions. */
		confirm_credit_charge?: boolean;
		/** Offset requests allow up to 10000 rows; cursor-based pages are capped at 50. */
		limit?: number;
		/** Opaque signed next_cursor from the previous page. Send unchanged with the same filters, a limit no greater than 50, and offset 0. */
		cursor?: string;
		/** Legacy offset pagination; prefer cursor. Unstable ordering, uncached. Restart at offset 0 to obtain a cursor. */
		offset?: number;
	};
	'people.validateEmail': {
		/** Email address to validate */
		email: string;
	};
	'providers.create': {
		/** Display name for the provider. */
		name: string;
		/** HTTPS endpoint to call. Private IP addresses are rejected. */
		baseUrl: string;
		/** How the credential is presented to the provider. */
		authType: 'api_key' | 'bearer' | 'header';
		/** Header or parameter name carrying the credential. */
		authCredentialName: string;
		/** Credential value. Redacted in every response. */
		authCredentialValue: string;
		/** HTTP method used for provider calls. */
		defaultMethod?: 'GET' | 'POST';
		/** Extra headers sent with every provider call. */
		defaultHeaders?: Record<string, LeadmagicJsonValue>;
		/** Requests per minute ceiling for this provider. */
		rateLimitRpm?: number;
		/** Maps provider response fields onto LeadMagic output columns. */
		responseMapping?: Record<string, LeadmagicJsonValue>;
		/** URL polled to determine provider health. */
		healthCheckUrl?: string;
		/** HTTP status treated as healthy. */
		healthCheckExpectedStatus?: number;
	};
	'providers.list': Record<string, never>;
	'suppressionLists.addEmails': {
		/** Identifier of the suppression list. */
		listId: string;
		emails: Array<string>;
	};
	'suppressionLists.create': {
		list_id: string;
		emails: Array<string>;
	};
	'suppressionLists.delete': {
		/** Identifier of the suppression list. */
		listId: string;
	};
	'suppressionLists.get': {
		/** Identifier of the suppression list. */
		listId: string;
		limit?: number;
		offset?: number;
	};
	'suppressionLists.list': Record<string, never>;
	'suppressionLists.removeEmails': {
		/** Identifier of the suppression list. */
		listId: string;
		emails: Array<string>;
	};
};

export type LeadmagicOperationOutputs = {
	'ads.getB2bDetails': {
		message?: string | null;
		credits_consumed?: number | null;
		company?: {
			name?: string | null;
			domain?: string | null;
			industry?: string | null;
			company_size?: string | null;
			linkedin_url?: string | null;
			logo_url?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
		} | null;
		/** Normalized ad object (same shape as B2B Ads Search) plus raw source payload */
		ad_details?: {
			ad_id?: string | null;
			headline?: string | null;
			description?: string | null;
			content?: string | null;
			link?: string | null;
			ad_url?: string | null;
			ad_type?: string | null;
			creative_type?: string | null;
			advertiser?: string | null;
			advertiser_linkedin_url?: string | null;
			cta_text?: string | null;
			landing_page_url?: string | null;
			image_url?: string | null;
			carousel_images?: Array<string> | null;
			video_url?: string | null;
			targeting?: Record<string, LeadmagicJsonValue> | null;
			total_impressions?: string | null;
			impressions_by_country?: Array<LeadmagicJsonValue> | null;
			message_ad?: Record<string, LeadmagicJsonValue> | null;
			/** Original ad payload for unmapped fields */
			raw?: Record<string, LeadmagicJsonValue> | null;
		} | null;
	};
	'ads.searchB2b': {
		message?: string | null;
		credits_consumed?: number | null;
		ads_count?: number | null;
		company?: {
			name?: string | null;
			domain?: string | null;
			industry?: string | null;
			company_size?: string | null;
			/** B2B company profile URL (/company/{slug}) */
			linkedin_url?: string | null;
			logo_url?: string | null;
			city?: string | null;
			state?: string | null;
			country?: string | null;
		} | null;
		ads?: Array<{
			ad_id?: string | null;
			headline?: string | null;
			description?: string | null;
			content?: string | null;
			link?: string | null;
			ad_url?: string | null;
			image_url?: string | null;
			carousel_images?: Array<string> | null;
			ad_type?: string | null;
			creative_type?: string | null;
			advertiser?: string | null;
			/** Advertiser B2B company profile URL (/company/{slug}) */
			advertiser_linkedin_url?: string | null;
			cta_text?: string | null;
			landing_page_url?: string | null;
		}> | null;
	};
	'ads.searchGoogle': {
		message?: string | null;
		credits_consumed?: number | null;
		ads_count?: number | null;
		ads?: Array<{
			advertiser_id?: string | null;
			creative_id?: string | null;
			original_url?: string | null;
			variants?: Array<{
				content?: string | null;
				height?: number | null;
				width?: number | null;
			}> | null;
			start?: string | null;
			last_seen?: string | null;
			advertiser_name?: string | null;
			format?: string | null;
		}> | null;
	};
	'ads.searchMeta': {
		message?: string | null;
		credits_consumed?: number | null;
		ads_count?: number | null;
		/** Array of ad objects (structure varies by ad type) */
		ads?: Array<Record<string, LeadmagicJsonValue>> | null;
	};
	'analytics.getCredits': {
		period?: {
			start?: string | null;
			end?: string | null;
			days?: number | null;
		} | null;
		summary?: {
			total_credits?: number | null;
			total_requests?: number | null;
			chargeable_requests?: number | null;
			avg_credits_per_request?: number | null;
			chargeable_rate?: number | null;
		} | null;
		daily?: Array<{
			date?: string | null;
			total_credits?: number | null;
			total_requests?: number | null;
			chargeable_requests?: number | null;
		}> | null;
	};
	'analytics.getDaily': {
		period?: {
			start?: string | null;
			end?: string | null;
			days?: number | null;
		} | null;
		data?: Array<{
			date?: string | null;
			total_requests?: number | null;
			successful_requests?: number | null;
			failed_requests?: number | null;
			total_credits?: number | null;
			p50_latency_ms?: number | null;
			p95_latency_ms?: number | null;
			p99_latency_ms?: number | null;
			error_rate?: number | null;
		}> | null;
	};
	'analytics.getDashboard': {
		user?: {
			id?: string | null;
			email?: string | null;
		} | null;
		credits?: {
			current?: number | null;
			formatted?: string | null;
		} | null;
		rate_limit?: {
			minute?: {
				limit?: number | null;
				used?: number | null;
				remaining?: number | null;
				utilization?: number | null;
			} | null;
			daily?: {
				limit?: number | null;
				used?: number | null;
				remaining?: number | null;
				utilization?: number | null;
			} | null;
		} | null;
		concurrency?: {
			current?: number | null;
			peak?: number | null;
			active_reservations?: number | null;
		} | null;
		stats?: {
			today?: {
				requests?: number | null;
				credits?: number | null;
				chargeable_requests?: number | null;
				chargeable_rate?: number | null;
				unique_products?: number | null;
			} | null;
			this_week?: {
				requests?: number | null;
				credits?: number | null;
				chargeable_requests?: number | null;
				chargeable_rate?: number | null;
				unique_products?: number | null;
			} | null;
			this_month?: {
				requests?: number | null;
				credits?: number | null;
				chargeable_requests?: number | null;
				chargeable_rate?: number | null;
				unique_products?: number | null;
			} | null;
		} | null;
	};
	'analytics.getDay': {
		date?: string | null;
		summary?: {
			total_credits?: number | null;
			total_requests?: number | null;
			products_count?: number | null;
		} | null;
		products?: Array<{
			product_id?: string | null;
			requests?: number | null;
			credits?: number | null;
			credits_percentage?: number | null;
			avg_credits_per_request?: number | null;
			max_credits?: number | null;
		}> | null;
	};
	'analytics.getProducts': {
		period?: {
			start?: string | null;
			end?: string | null;
			days?: number | null;
		} | null;
		products?: Record<
			string,
			{
				total_requests?: number | null;
				total_credits?: number | null;
				successful_requests?: number | null;
				failed_requests?: number | null;
				success_rate?: number | null;
				avg_credits_per_request?: number | null;
			}
		> | null;
		daily?: Array<Record<string, LeadmagicJsonValue>> | null;
	};
	'analytics.getSummary': {
		total_api_requests?: number | null;
		total_credits_consumed?: number | null;
		unique_products_used?: number | null;
		successful_requests?: number | null;
		failed_requests?: number | null;
		success_rate?: number | null;
		avg_response_time_ms?: number | null;
		first_request?: string | null;
		last_request?: string | null;
	};
	'analytics.getUsage': {
		period?: {
			start?: string | null;
			end?: string | null;
			days?: number | null;
		} | null;
		summary?: {
			total_requests?: number | null;
			chargeable_requests?: number | null;
			total_credits?: number | null;
			avg_credits_per_request?: number | null;
			chargeable_rate?: number | null;
			unique_products?: number | null;
		} | null;
		daily?: Array<{
			date?: string | null;
			total_requests?: number | null;
			chargeable_requests?: number | null;
			total_credits?: number | null;
			unique_products_used?: number | null;
		}> | null;
	};
	'batches.get': Record<string, LeadmagicJsonValue>;
	'batches.list': Record<string, LeadmagicJsonValue>;
	'batches.previewCost': LeadmagicPreviewCostResponse;
	'batches.submit': Record<string, LeadmagicJsonValue>;
	'batches.update': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'budgets.create': LeadmagicBudget;
	'budgets.delete': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'budgets.getStatus': Array<LeadmagicBudgetStatus>;
	'budgets.list': Array<LeadmagicBudget>;
	'budgets.update': LeadmagicBudget;
	'bulkJobs.download': FileOutput;
	'bulkJobs.get': LeadmagicJobDetailResponse;
	'bulkJobs.getProgress': Record<string, LeadmagicJsonValue>;
	'bulkJobs.list': LeadmagicJobsListResponse;
	'bulkJobs.listCapabilities': Record<string, LeadmagicJsonValue>;
	'bulkJobs.listErrors': Record<string, LeadmagicJsonValue>;
	'bulkJobs.listEvents': Record<string, LeadmagicJsonValue>;
	'bulkJobs.listResults': LeadmagicJobRowsResponse;
	'bulkJobs.pause': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'bulkJobs.restart': Record<string, LeadmagicJsonValue>;
	'bulkJobs.resume': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'bulkJobs.review': LeadmagicReviewResponse;
	'bulkJobs.submit': LeadmagicBulkSubmissionResponse;
	'bulkJobs.submitLocalLeads':
		| {
				creditsRequired?: number | null;
				searches?: Array<Record<string, LeadmagicJsonValue>> | null;
		  }
		| {
				jobId?: string | null;
				product?: string | null;
				/** Unique keyword × location searches in the job. */
				totalSearches?: number | null;
				/** Job status. `processing` or `queued` on a new submission; a repeated request with the same idempotency key returns the job's current status. */
				status?: string | null;
				/** Queue position when status is queued; null on a repeated request. */
				position?: number | null;
				/** The most this run can cost (totalSearches × 200, or 0 when a magic key waives it). Each search is billed only when it completes with at least one lead. */
				creditsCharged?: number | null;
				/** Each input location with the value that was searched. */
				locations?: Array<{
					input?: string | null;
					resolved?: string | null;
					country?: string | null;
				}> | null;
		  };
	'bulkJobs.updatePriority': Record<string, LeadmagicJsonValue>;
	'bulkJobs.validate': Record<string, LeadmagicJsonValue>;
	'campaigns.getMetrics': Record<string, LeadmagicJsonValue>;
	'clientWebhooks.create': {
		webhook_id?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		secret?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
	};
	'clientWebhooks.delete': {
		deleted?: boolean | null;
	};
	'clientWebhooks.list': Array<{
		webhook_id?: string | null;
		url?: string | null;
		event_types?: Array<string> | null;
		secret?: string | null;
		is_active?: boolean | null;
		created_at?: string | null;
	}>;
	'clientWebhooks.sendTest': {
		webhook_id?: string | null;
		sent?: boolean | null;
		status_code?: number | null;
		ok?: boolean | null;
		error?: string | null;
	};
	'clients.create': Record<string, LeadmagicJsonValue>;
	'clients.getMetrics': Record<string, LeadmagicJsonValue>;
	'clients.list': Record<string, LeadmagicJsonValue>;
	'companies.competitorsSearch': {
		competitors?: Array<{
			name?: string | null;
			shortDescription?: string | null;
			founded_year?: string | null;
			companyType?: string | null;
			hq?: string | null;
			employeesCount?: number | null;
			valuation?: number | null;
			tags?: Array<{
				name?: string | null;
				slug?: string | null;
				primary?: boolean | null;
			}> | null;
			twitter_followers?: number | null;
			growth?: number | null;
			non_hq_locations?: Array<string> | null;
			more_locations?: boolean | null;
			financial_metrics?: {
				currency_code?: string | null;
				period?: string | null;
				revenue?: number | null;
				cost_of_goods_sold?: number | null;
				gross_profit?: number | null;
				net_income?: number | null;
			} | null;
			operating_metrics?: Array<{
				period?: string | null;
				value?: string | null;
				definition?: string | null;
				operating_metric_group?: string | null;
				currency_code?: string | null;
			}> | null;
			funding_metrics?: {
				date?: string | null;
				latest?: number | null;
				currency_code?: string | null;
				total?: number | null;
			} | null;
			twitterEngagement?: {
				handle?: string | null;
				analytics?: Array<{
					collectedAt?: string | null;
					tweets?: number | null;
					following?: number | null;
					followers?: number | null;
					tweetsForPeriod?: number | null;
					avgTweetsPerDay?: number | null;
					avgRetweetsPerTweet?: number | null;
					avgLikesPerTweet?: number | null;
					tweetsPercentageEngagementForPeriod?: number | null;
				}> | null;
			} | null;
		}> | null;
	};
	'companies.enrich': {
		/** Status message */
		message?: string | null;
		/** Number of credits consumed for this request */
		credits_consumed?: number | null;
		companyName?: string | null;
		companyId?: number | null;
		locations?: Array<{
			country?: string | null;
			city?: string | null;
			geographicArea?: string | null;
			postalCode?: string | null;
			line1?: string | null;
			line2?: string | null;
			description?: string | null;
			headquarter?: boolean | null;
			localizedName?: string | null;
			latitude?: number | null;
			longitude?: number | null;
		}> | null;
		employeeCount?: number | null;
		specialities?: Array<string> | null;
		employeeCountRange?: {
			start?: number | null;
			end?: number | null;
		} | null;
		tagline?: string | null;
		followerCount?: number | null;
		industry?: string | null;
		description?: string | null;
		websiteUrl?: string | null;
		headquarter?: {
			country?: string | null;
			city?: string | null;
			geographicArea?: string | null;
			postalCode?: string | null;
			line1?: string | null;
			line2?: string | null;
			description?: string | null;
		} | null;
		foundedOn?: {
			month?: number | null;
			year?: number | null;
			day?: number | null;
		} | null;
		universalName?: string | null;
		hashtag?: string | null;
		url?: string | null;
		/** Company logo URL from logo.leadmagic.io (generated from company domain) */
		logo_url?: string | null;
		/** Year the company was founded */
		founded_year?: string | null;
		/** Ownership type (Public, Private, or Acquired) */
		ownership_status?: string | null;
		/** Estimated annual revenue */
		revenue?: number | null;
		/** Human-readable revenue format */
		revenue_formatted?: string | null;
		/** Employee count range */
		employee_range?: string | null;
		/** Total funding raised */
		total_funding?: string | null;
		/** Number of funding rounds completed */
		funding_rounds?: number | null;
		/** Type of most recent funding round */
		last_funding_round?: string | null;
		/** Amount raised in most recent funding round */
		last_funding_amount?: number | null;
		/** Date of most recent funding round */
		last_funding_date?: string | null;
		/** List of competitor company names */
		competitors?: Array<string> | null;
		/** Number of acquisitions made by the company */
		acquisitions_count?: number | null;
		/** Twitter/X profile URL */
		twitter_url?: string | null;
		/** B2B company profile URL */
		b2b_profile_url?: string | null;
		/** Facebook page URL */
		facebook_url?: string | null;
		/** Stock ticker symbol (if publicly traded) */
		stock_ticker?: string | null;
		/** `live` when the company profile page was read for this request; `stored` when the answer came from the LeadMagic company database, including while the live source is at capacity. Both are charged the same; a miss is `Company not found` and free. */
		data_source?: string | null;
	};
	'companies.findLookalikes': {
		message?: string | null;
		/** Flat 5 when results returned; 0 when empty */
		credits_consumed?: number | null;
		companies?: Array<{
			company_domain?: string | null;
			company_name?: string | null;
			company_website?: string | null;
			company_industry_linkedin?: string | null;
			employee_range?: string | null;
			employee_min?: number | null;
			employee_max?: number | null;
			linkedin_employee_count?: number | null;
			revenue_range?: string | null;
			revenue_min?: string | null;
			revenue_max?: string | null;
			hq_country?: string | null;
			hq_country_code?: string | null;
			hq_city?: string | null;
			hq_state?: string | null;
			/** Lookalike similarity score when available */
			similarity?: number | null;
			source_seed_domain?: string | null;
			match_context?: string | null;
		}> | null;
		count?: number | null;
		returned_count?: number | null;
		limit_applied?: number | null;
		offset?: number | null;
		/** Normalized seed and company_filters used for the query */
		interpreted_search?: Record<string, LeadmagicJsonValue> | null;
		metadata?: {
			query_name?: string | null;
			query_path?: string | null;
			preview?: boolean | null;
			/** True when this page came back full; request metadata.next_offset next */
			has_more?: boolean | null;
			/** Offset for the next page, or null when has_more is false */
			next_offset?: number | null;
			/** Present (true) when the requested limit exceeded the 100-row page */
			limit_clamped?: boolean | null;
			/** The limit sent, when clamped */
			requested_limit?: number | null;
			/** The page size used, when clamped */
			applied_limit?: number | null;
			/** True when upstream was briefly unavailable and an empty free response was returned */
			degraded?: boolean | null;
		} | null;
	};
	'companies.funding': {
		basicInfo?: {
			companyName?: string | null;
			description?: string | null;
			shortName?: string | null;
			founded?: string | null;
			headquarters?: {
				city?: string | null;
				state?: string | null;
				country?: string | null;
				fullAddress?: string | null;
			} | null;
			primaryDomain?: string | null;
			phone?: string | null;
			status?: string | null;
			followers?: number | null;
			ownership?: string | null;
		} | null;
		financialInfo?: {
			revenue?: number | null;
			formattedRevenue?: string | null;
			totalFunding?: number | null;
			formattedFunding?: string | null;
			lastFundingRound?: {
				round?: string | null;
				date?: string | null;
				amount?: number | null;
			} | null;
		} | null;
		fundingHistory?: Array<{
			round?: string | null;
			date?: string | null;
			amount?: string | null;
			investors?: Array<string> | null;
		}> | null;
		companySize?: {
			employees?: number | null;
			employeeRange?: string | null;
			employeeGrowth?: string | null;
		} | null;
		leadership?: {
			ceo?: {
				firstName?: string | null;
				lastName?: string | null;
				designation?: string | null;
				b2b_profile?: string | null;
				twitter?: string | null;
			} | null;
		} | null;
		industryAndSectors?: {
			industrySectors?: Array<string> | null;
			industries?: Array<string> | null;
			technologyStack?: string | null;
		} | null;
		topCompetitors?: Array<{
			name?: string | null;
			revenue?: string | null;
			employees?: string | null;
			totalFunding?: string | null;
			headquarters?: {
				city?: string | null;
				state?: string | null;
				country?: string | null;
				fullAddress?: string | null;
			} | null;
			founded?: string | null;
			ownership?: string | null;
			website?: string | null;
		}> | null;
		acquisitions?: Array<{
			companyName?: string | null;
			acquisitionDate?: string | null;
			description?: string | null;
			source?: string | null;
		}> | null;
		socialMedia?: Array<{
			platform?: string | null;
			url?: string | null;
		}> | null;
		news?: Array<{
			title?: string | null;
			source?: string | null;
			date?: string | null;
		}> | null;
		pressReleases?: Array<{
			title?: string | null;
			source?: string | null;
			date?: string | null;
		}> | null;
		keyHighlights?: Array<{
			type?: string | null;
			text?: string | null;
			date?: string | null;
			src?: string | null;
			source?: string | null;
		}> | null;
		summarySection?: string | null;
		credits_consumed?: number | null;
	};
	'companies.search': {
		message?: string | null;
		credits_consumed?: number | null;
		companies?: Array<{
			company_domain?: string | null;
			company_name?: string | null;
			company_website?: string | null;
			company_industry_linkedin?: string | null;
			employee_range?: string | null;
			employee_min?: number | null;
			employee_max?: number | null;
			linkedin_employee_count?: number | null;
			revenue_range?: string | null;
			revenue_min?: string | null;
			revenue_max?: string | null;
			hq_country?: string | null;
			hq_country_code?: string | null;
			hq_city?: string | null;
			hq_state?: string | null;
			hq_street?: string | null;
			hq_postcode?: string | null;
			hq_region?: string | null;
			hq_continent?: string | null;
			location_city?: string | null;
			location_country_code?: string | null;
			location_region?: string | null;
			location_state_code?: string | null;
			founded_year?: number | null;
			specialties?: string | null;
			total_funding?: number | null;
			funding_investor_count?: number | null;
			last_funding_type?: string | null;
			last_funding_date?: string | null;
			last_funding_amount?: number | null;
			/** Not returned in standard company search responses. */
			lead_investors?: string | null;
			linkedin_followers?: number | null;
			growth_rate?: number | null;
			linkedin_url?: string | null;
			linkedin_claimed?: boolean | null;
			company_headline?: string | null;
			company_about?: string | null;
			company_phone?: string | null;
			company_entity_type?: string | null;
			company_legal_type?: string | null;
			has_tech_stack?: boolean | null;
			profile_completeness_score?: number | null;
			total_contacts?: number | null;
			contacts_with_email?: number | null;
			contacts_with_phone?: number | null;
			valid_email_count?: number | null;
			website_active?: boolean | null;
			website_for_sale?: boolean | null;
			sic_code?: string | null;
			naics_code?: string | null;
			sic_description?: string | null;
			naics_description?: string | null;
			predicted_naics_2022_code?: string | null;
			domain_tld?: string | null;
			total_app_reviews?: number | null;
			crm_tech?: string | null;
			marketing_automation_tech?: string | null;
			sales_automation_tech?: string | null;
			analytics_tech?: string | null;
			cloud_provider_tech?: string | null;
			development_tech?: string | null;
			ecommerce_tech?: string | null;
			erp_tech?: string | null;
			email_hosting_tech?: string | null;
			email_security_tech?: string | null;
			abm_tech?: string | null;
			cms_tech?: string | null;
			conversation_intelligence_tech?: string | null;
			app_security_tech?: string | null;
			cloud_security_tech?: string | null;
			company_martech?: string | null;
			category?: Array<string> | null;
		}> | null;
		/** Present for one-company lookup requests. */
		found?: boolean | null;
		/** Present for one-company lookup requests. Contains the first returned company row. */
		company?: Record<string, LeadmagicJsonValue> | null;
		/** Present for one-company lookup requests. Alias for company.company_name. */
		companyName?: string | null;
		/** Present for one-company lookup requests. Alias for company.company_domain. */
		companyDomain?: string | null;
		/** Present for one-company lookup requests. Alias for company.company_website. */
		websiteUrl?: string | null;
		/** Present for one-company lookup requests. Alias for company.linkedin_url. */
		linkedinUrl?: string | null;
		count?: number | null;
		returned_count?: number | null;
		limit_applied?: number | null;
		offset?: number | null;
		has_more?: boolean | null;
		/** Opaque signed token for the next page, or null on the last page. Send back as cursor with offset 0. Cursor pagination is stable and cached. */
		next_cursor?: string | null;
		interpreted_search?: Record<string, LeadmagicJsonValue> | null;
		metadata?: {
			/** snapshot/cursor for cursor/first-page responses; offset for legacy offset responses. */
			pagination?: string | null;
		} | null;
		/** Qualified keys of selected criteria that were not applied. */
		ignored_filters?: Array<string> | null;
		/** Explanations of unavailable or unapplied criteria. */
		warnings?: Array<string> | null;
	};
	'companies.technographics': {
		credits_consumed?: number | null;
		message?: string | null;
		/** Array of technologies found. Omitted or empty when no data is available. */
		data?: Array<{
			/** The name of the technology */
			name?: string | null;
			/** Description of the technology */
			description?: string | null;
			/** Categories this technology belongs to */
			categories?: Array<string> | null;
			/** Sub-technologies or related tools */
			sub_technologies?: Array<{
				/** Name of the sub-technology */
				name?: string | null;
				/** Description of the sub-technology */
				description?: string | null;
				/** Categories for the sub-technology */
				categories?: Array<string> | null;
			}> | null;
		}> | null;
	};
	'credits.get': {
		credits?: number | null;
	};
	'jobs.exportSearch': FileOutput;
	'jobs.findByCompany': {
		total_count?: number | null;
		page?: number | null;
		per_page?: number | null;
		total_pages?: number | null;
		credits_consumed?: number | null;
		results?: Array<{
			company?: {
				name?: string | null;
				website_url?: string | null;
				b2b_profile_url?: string | null;
				twitter_handle?: string | null;
				github_url?: string | null;
			} | null;
			title?: string | null;
			location?: string | null;
			types?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			cities?: Array<{
				geonameid?: number | null;
				asciiname?: string | null;
				name?: string | null;
			}> | null;
			country?: Record<string, LeadmagicJsonValue> | null;
			timezone?: string | null;
			latitude?: string | null;
			longitude?: string | null;
			countries?: Array<{
				code?: string | null;
				name?: string | null;
			}> | null;
			region?: Record<string, LeadmagicJsonValue> | null;
			regions?: Array<{
				id?: number | null;
				name?: string | null;
			}> | null;
			has_remote?: boolean | null;
			published?: string | null;
			description?: string | null;
			application_url?: string | null;
			language?: string | null;
			clearance_required?: boolean | null;
			salary_min?: string | null;
			salary_max?: string | null;
			salary_currency?: string | null;
			experience_level?: string | null;
		}> | null;
	};
	'jobs.getBoardStats': Record<string, LeadmagicJsonValue>;
	'jobs.getCatalogs': Record<string, LeadmagicJsonValue>;
	'jobs.getCompanies': Record<string, LeadmagicJsonValue>;
	'jobs.getCountry': Array<{
		id?: string | null;
		name?: string | null;
	}>;
	'jobs.getIndustry': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'jobs.getLocations': Record<string, LeadmagicJsonValue>;
	'jobs.getOccupationTaxonomy': Record<string, LeadmagicJsonValue>;
	'jobs.getRegions': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'jobs.getRoles': Record<string, LeadmagicJsonValue>;
	'jobs.getSearchStats': Record<string, LeadmagicJsonValue>;
	'jobs.getSearchStatsForFilters': Record<string, LeadmagicJsonValue>;
	'jobs.getTags': Record<string, LeadmagicJsonValue>;
	'jobs.getTitles': Record<string, LeadmagicJsonValue>;
	'jobs.listCompanyTypes': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'jobs.listTypes': Array<{
		id?: number | null;
		name?: string | null;
	}>;
	'jobs.resolve': Record<string, LeadmagicJsonValue>;
	'jobs.search': {
		signals?: Array<Record<string, LeadmagicJsonValue>> | null;
		total?: number | null;
		totalMode?: string | null;
		pagination?: {
			limit?: number | null;
			returned?: number | null;
			has_more?: boolean | null;
			next_cursor?: string | null;
		} | null;
		has_more?: boolean | null;
		next_cursor?: string | null;
		resolved?: Record<string, LeadmagicJsonValue> | null;
		credits_consumed?: number | null;
	};
	'localLeads.listCategories': {
		results?: Array<{
			category?: string | null;
			category_group?: string | null;
			/** Listings in this category */
			places?: number | null;
		}> | null;
		count?: number | null;
		credits_consumed?: number | null;
	};
	'localLeads.search': {
		message?: string | null;
		/** 0 on Professional and Ultimate, and 0 when the page was already paid for */
		credits_consumed?: number | null;
		/** Present when the page was first read by an earlier request */
		credits_previously_consumed?: number | null;
		leads?: Array<{
			/** Stable listing id. Use it to remove duplicates. */
			id?: string | null;
			name?: string | null;
			kind?: string | null;
			is_chain?: boolean | null;
			category?: string | null;
			category_group?: string | null;
			categories?: Array<string> | null;
			/** True when the category was read from the business name. */
			category_inferred?: boolean | null;
			street?: string | null;
			city?: string | null;
			region?: string | null;
			region_code?: string | null;
			postal_code?: string | null;
			country?: string | null;
			lat?: number | null;
			lon?: number | null;
			/** Metres from the point. Point searches only. */
			distance_m?: number | null;
			/** Address fields filled in from neighbouring listings. */
			filled?: Array<string> | null;
			phone?: string | null;
			phones?: Array<string> | null;
			email?: string | null;
			emails?: Array<string> | null;
			email_domain?: string | null;
			website?: string | null;
			website_domain?: string | null;
			socials?: Array<string> | null;
			has_email?: boolean | null;
			has_phone?: boolean | null;
			has_website?: boolean | null;
			has_social?: boolean | null;
			has_business_email?: boolean | null;
			/** 0 to 1 */
			confidence?: number | null;
			confidence_tier?: string | null;
			operating_status?: string | null;
		}> | null;
		/** Leads in this page */
		count?: number | null;
		/** Always 25 */
		page_size?: number | null;
		/** Every listing the search matches; null when the count did not finish in time */
		total?: number | null;
		/** More pages remain in the stored result list */
		has_more?: boolean | null;
		/** Send back as cursor for the next page; null on the last page */
		next_cursor?: string | null;
		/** The search matches more than the 1,000 leads it holds */
		has_more_beyond_snapshot?: boolean | null;
		/** This is the last page of the 1,000 and more listings exist */
		snapshot_limit_reached?: boolean | null;
		/** The filters as they were applied */
		interpreted_search?: Record<string, LeadmagicJsonValue> | null;
		metadata?: {
			query_name?: string | null;
			pagination?: string | null;
			snapshot_id?: string | null;
			snapshot_page_start?: number | null;
			snapshot_cache_status?: string | null;
		} | null;
	};
	'people.b2bProfileEmail': {
		profile_url?: string | null;
		credits_consumed?: number | null;
		message?: string | null;
		email?: string | null;
	};
	'people.detectJobChange': {
		/** true only when status is JOB_CHANGE_DETECTED. */
		job_change_detected?: boolean | null;
		/** NO_CHANGE — the expected employer is a current role. JOB_CHANGE_DETECTED — a different primary employer is current, or the matched role has an explicit end date with nothing current, or the expected employer is absent from history while another primary employer is current. NEVER_WORKED_THERE —… */
		status?: string | null;
		/** Why the status was chosen. PROFILE_NOT_FOUND accompanies status PROFILE_NOT_FOUND. */
		resolution_reason?: string | null;
		summary?: string | null;
		employee_name?: string | null;
		expected_company?: string | null;
		current_company?: string | null;
		current_position?: {
			title?: string | null;
			company?: string | null;
			start_date?: string | null;
			days_at_job?: number | null;
			tenure_formatted?: string | null;
			is_current_position?: boolean | null;
		} | null;
		tenure_stats?: {
			average_tenure_months?: number | null;
			average_tenure_formatted?: string | null;
			total_positions?: number | null;
			longest_tenure_months?: number | null;
			longest_tenure_formatted?: string | null;
			shortest_tenure_months?: number | null;
			shortest_tenure_formatted?: string | null;
		} | null;
		work_history?: Array<{
			title?: string | null;
			company?: string | null;
			duration?: string | null;
			is_present?: boolean | null;
		}> | null;
		profile_found?: boolean | null;
		profile_url?: string | null;
		/** 3 per check; 0 when status is PROFILE_NOT_FOUND. */
		credits_consumed?: number | null;
	};
	'people.emailToB2BProfile': {
		profile_url?: string | null;
		message?: string | null;
		credits_consumed?: number | null;
	};
	'people.employeeFinder': {
		employees?: Array<{
			first_name?: string | null;
			last_name?: string | null;
			full_name?: string | null;
			profile_url?: string | null;
			job_title?: string | null;
			location?: string | null;
		}> | null;
		/** Total employees found (may exceed returned count when limit is set) */
		total_count?: number | null;
		/** Credits used (0.05 per employee returned) */
		credits_consumed?: number | null;
		message?: LeadmagicEmployeeFinderMessages | null;
	};
	'people.findPersonalEmail': {
		profile_url?: string | null;
		credits_consumed?: number | null;
		message?: string | null;
		name?: string | null;
		first_personal_email?: string | null;
		personal_emails?: Array<string> | null;
	};
	'people.findWorkEmail': {
		email?: string | null;
		status?: string | null;
		credits_consumed?: number | null;
		message?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		domain?: string | null;
		mx_record?: string | null;
		mx_provider?: string | null;
		mx_security_gateway?: boolean | null;
		/** Whether the domain has MX records */
		has_mx?: boolean | null;
		/** Complete list of MX records with priorities */
		mx_records_full?: Array<{
			priority?: number | null;
			exchange?: string | null;
		}> | null;
		company_name?: string | null;
		company_industry?: string | null;
		company_size?: string | null;
		company_founded?: number | null;
		company_location?: {
			name?: string | null;
			locality?: string | null;
			region?: string | null;
			metro?: string | null;
			country?: string | null;
			continent?: string | null;
			street_address?: string | null;
			address_line_2?: string | null;
			postal_code?: string | null;
			geo?: string | null;
		} | null;
		company_profile_url?: string | null;
		company_profile_id?: string | null;
		company_facebook_url?: string | null;
		company_twitter_url?: string | null;
		company_type?: string | null;
		/** Whether the employment at the domain was verified */
		employment_verified?: boolean | null;
		/** The domain that was searched. Present when the result is on a different domain. */
		requested_domain?: string | null;
		/** True when the only email found is on a domain unrelated to `requested_domain`. Free not-found by default; returned and charged only with `allow_domain_mismatch: true`. */
		domain_mismatch?: boolean | null;
	};
	'people.mobileFinder': {
		profile_url?: string | null;
		/** Email address used in lookup (if provided) */
		email?: string | null;
		/** Mobile phone number if found */
		mobile_number?: string | null;
		credits_consumed?: number | null;
		/** Status message about the result */
		message?: string | null;
	};
	'people.profileSearch': {
		profile_url?: string | null;
		credits_consumed?: number | null;
		first_name?: string | null;
		last_name?: string | null;
		full_name?: string | null;
		professional_title?: string | null;
		bio?: string | null;
		company_name?: string | null;
		company_industry?: string | null;
		company_website?: string | null;
		total_tenure_months?: string | null;
		total_tenure_days?: string | null;
		total_tenure_years?: string | null;
		/** Follower count range for privacy (e.g. "45K-50K", "1M+") */
		followers_range?: string | null;
		personal_website?: {
			name?: string | null;
			link?: string | null;
		} | null;
		country?: string | null;
		location?: string | null;
		work_experience?: Array<{
			position_title?: string | null;
			company_name?: string | null;
			employment_period?: string | null;
			/** Only included when domain is available */
			company_website?: string | null;
			/** Only included when domain is available */
			company_logo_url?: string | null;
		}> | null;
		education?: Array<{
			institution_name?: string | null;
			degree?: string | null;
			attendance_period?: string | null;
		}> | null;
		certifications?: Array<{
			certification_name?: string | null;
			issuing_organization?: string | null;
			issue_date?: string | null;
		}> | null;
		honors?: Array<{
			title?: string | null;
			description?: string | null;
		}> | null;
	};
	'people.roleFinder': {
		name?: string | null;
		profile_url?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		/** Role Found on a match or Role not found. on a miss. */
		message?: string | null;
		credits_consumed?: number | null;
		/** Current job title reported by the source. */
		job_title?: string | null;
		company_name?: string | null;
		company_website?: string | null;
	};
	'people.search': {
		message?: string | null;
		credits_consumed?: number | null;
		credit_preview?: Record<string, LeadmagicJsonValue> | null;
		people?: Array<{
			contact_linkedin_url?: string | null;
			contact_linkedin_username?: string | null;
			contact_first_name?: string | null;
			contact_last_name?: string | null;
			contact_full_name?: string | null;
			contact_linkedin_headline?: string | null;
			contact_linkedin_industry?: string | null;
			contact_linkedin_about_me?: string | null;
			contact_city?: string | null;
			contact_state?: string | null;
			contact_state_code?: string | null;
			contact_country?: string | null;
			contact_country_code?: string | null;
			contact_region?: string | null;
			contact_continent?: string | null;
			contact_job_title?: string | null;
			/** Standard department label for the person's current role (e.g. Sales & Business Development). Filter requests may use short chips such as Sales; responses always return this standard label. */
			contact_job_function?: string | null;
			contact_job_level?: string | null;
			contact_job_description?: string | null;
			contact_job_start_date?: string | null;
			contact_job_count?: number | null;
			contact_persona?: string | null;
			contact_job_city?: string | null;
			contact_job_country?: string | null;
			contact_job_country_code?: string | null;
			contact_job_region?: string | null;
			contact_job_continent?: string | null;
			contact_job_state?: string | null;
			contact_job_state_code?: string | null;
			contact_company_name?: string | null;
			company_domain?: string | null;
			contact_education?: string | null;
			contact_skills?: string | null;
			contact_certifications?: string | null;
			contact_languages?: string | null;
			contact_websites?: string | null;
			seniority_score?: number | null;
			has_email?: boolean | null;
			has_mobile_phone?: boolean | null;
			has_phone?: boolean | null;
			is_cio?: boolean | null;
			is_it_leader?: boolean | null;
			is_security?: boolean | null;
			is_revops?: boolean | null;
			is_recruiting?: boolean | null;
			is_engineering?: boolean | null;
			is_sales?: boolean | null;
			is_marketing?: boolean | null;
			is_operations?: boolean | null;
			contactability_score?: number | null;
			profile_completeness_score?: number | null;
			job_observation_count?: number | null;
			distinct_company_count?: number | null;
			followers?: number | null;
			company?: Record<string, LeadmagicJsonValue> | null;
			domain_intel?: Record<string, LeadmagicJsonValue> | null;
			unlock?: Record<string, LeadmagicJsonValue> | null;
		}> | null;
		companies?: Array<Record<string, LeadmagicJsonValue>> | null;
		count?: number | null;
		returned_count?: number | null;
		limit_applied?: number | null;
		offset?: number | null;
		has_more?: boolean | null;
		/** Opaque signed token for the next page, or null on the last page. Send back as cursor with offset 0. Cursor pagination is stable and cached. */
		next_cursor?: string | null;
		metadata?: {
			/** snapshot/cursor for cursor/first-page responses; offset for legacy offset responses. */
			pagination?: string | null;
		} | null;
		/** Qualified keys of selected criteria that were not applied. */
		ignored_filters?: Array<string> | null;
		/** Explanations of unavailable or unapplied criteria. */
		warnings?: Array<string> | null;
	};
	'people.validateEmail': {
		email?: string | null;
		email_status?: string | null;
		credits_consumed?: number | null;
		message?: string | null;
		mx_record?: string | null;
		mx_provider?: string | null;
		/** Security gateway vendor name */
		mx_gateway?: string | null;
		/** Security gateway type */
		mx_gateway_type?: string | null;
		mx_security_gateway?: boolean | null;
		company_name?: string | null;
		company_industry?: string | null;
		company_size?: string | null;
		company_founded?: number | null;
		company_type?: string | null;
		company_location?: {
			name?: string | null;
			locality?: string | null;
			region?: string | null;
			metro?: string | null;
			country?: string | null;
			continent?: string | null;
			street_address?: string | null;
			address_line_2?: string | null;
			postal_code?: string | null;
			geo?: string | null;
		} | null;
		/** Legacy field name for the B2B company profile. */
		company_linkedin_url?: string | null;
		company_linkedin_id?: string | null;
		company_facebook_url?: string | null;
		company_twitter_url?: string | null;
	};
	'providers.create': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'providers.list':
		| Record<string, LeadmagicJsonValue>
		| Array<Record<string, LeadmagicJsonValue>>;
	'suppressionLists.addEmails': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'suppressionLists.create': LeadmagicSuppressionList;
	'suppressionLists.delete': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
	'suppressionLists.get': LeadmagicSuppressionList;
	'suppressionLists.list': Array<LeadmagicSuppressionList>;
	'suppressionLists.removeEmails': {
		/** Leadmagic accepted the call; it answered with no body. */
		success: true;
	};
};
