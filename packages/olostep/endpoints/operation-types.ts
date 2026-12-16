// Generated from Olostep's OpenAPI spec (https://docs.olostep.com/llms.txt,
// fetched 2026-12-08); olostep-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type OlostepJsonValue =
	| null
	| boolean
	| number
	| string
	| OlostepJsonValue[]
	| { [key: string]: OlostepJsonValue | undefined };

export const OLOSTEP_OPERATION_IDS = [
	'answers.create',
	'answers.get',
	'batches.cancel',
	'batches.create',
	'batches.get',
	'batches.items.list',
	'batches.list',
	'batches.test',
	'batches.update',
	'crawls.create',
	'crawls.get',
	'crawls.pages.list',
	'credits.get',
	'credits.purchase',
	'feedback.submit',
	'files.complete',
	'files.create',
	'files.delete',
	'files.get',
	'files.getContent',
	'files.list',
	'maps.create',
	'maps.get',
	'monitors.create',
	'monitors.delete',
	'monitors.events.list',
	'monitors.get',
	'monitors.getPlanning',
	'monitors.list',
	'monitors.pause',
	'monitors.resume',
	'monitors.runs.get',
	'monitors.update',
	'pages.get',
	'schedules.create',
	'schedules.delete',
	'schedules.get',
	'schedules.list',
	'scrapes.create',
	'scrapes.get',
	'searches.create',
	'searches.get',
] as const;

export type OlostepOperationId = (typeof OLOSTEP_OPERATION_IDS)[number];

/** Set of key-value pairs for storing additional information about an object. Follows Stripe's approach with validation rules: max 50 keys, key max 40 characters (no square brackets), value max 500 characters, all values stored as strings. */
export type OlostepBatchesMetadataInput = Record<
	string,
	string | number | boolean
>;

export type OlostepMonitorsMonitorNotificationInput = {
	/** When to notify. `changed` — deliver when a change is detected vs. the previous snapshot. `first_snapshot` — deliver when the first baseline snapshot is taken. Defaults to both when `channels` is non-empty and `events` is empty. */
	events?: Array<'changed' | 'first_snapshot'>;
	/** Email, Slack, or SMS delivery targets. Resolved at runtime by the monitor pipeline. */
	channels?: Array<OlostepMonitorsNotificationChannelInput>;
};

/** Optional URL/domain allow and deny lists applied during planning and execution. */
export type OlostepMonitorsMonitorSourcePolicyInput = {
	include_urls?: Array<string>;
	exclude_urls?: Array<string>;
	include_domains?: Array<string>;
	exclude_domains?: Array<string>;
};

export type OlostepMonitorsMonitorWebhookInput = {
	/** HTTP/HTTPS URL that receives monitor payloads (separate from `notification.channels`). */
	url: string;
};

export type OlostepMonitorsNotificationChannelInput = {
	/** Delivery channel type. */
	type: 'email' | 'slack' | 'sms';
	/** Email address, Slack webhook URL, or E.164 phone number (for SMS). */
	target: string;
	/** Optional per-channel event filter. When omitted, channel delivery follows top-level `notification.events` (or defaults when channels are set). */
	events?: Array<'changed' | 'first_snapshot'>;
};

/** Optional. When provided, each returned link is also scraped and its content embedded into the response. Per-page scrape credits are billed automatically by the underlying /v1/scrapes endpoint. */
export type OlostepSearchScrapeOptionsInput = {
	/** Output formats to request for each scraped page. Defaults to ['markdown'] when omitted. For now only 'html' and 'markdown' are supported on /v1/searches. */
	formats?: Array<'html' | 'markdown'>;
	/** Option to remove certain CSS selectors from the content. Forwarded to /v1/scrapes. Defaults to 'default' which strips ['nav','footer','script','style','noscript','svg',[role=alert],[role=banner],[role=dialog],[role=alertdialog],[role=region][aria-label*=skip i],[aria-modal=true]]. Pass 'none' to… */
	remove_css_selectors?: string;
	/** Wallclock budget in seconds for the entire scrape phase. After this elapses, the search returns with whatever links are available — content fields will be null for any links that hadn't finished scraping. */
	timeout?: number;
};

/** Set of key-value pairs for storing additional information about an object. Follows Stripe's approach with validation rules: max 50 keys, key max 40 characters (no square brackets), value max 500 characters, all values stored as strings. */
export type OlostepBatchesMetadata = Record<string, string>;

export type OlostepBillingActiveSubscription = {
	/** Subscription product id (for example `SUB_PRO`). Falls back to `SUB_BASE` when no active subscription exists. */
	id?: string | null;
	/** Human-readable plan name. */
	display_name?: string | null;
	/** Credits included in the active plan. */
	credits?: number | null;
	/** Unix timestamp when the subscription was created. */
	created_at?: number | null;
};

export type OlostepBillingCreditsBreakdownItem = {
	/** How the credit lot was issued. */
	purchase_kind?: string | null;
	/** Credits originally allocated to this lot. */
	allocated_units?: number | null;
	/** Credits still available in this lot. */
	remaining_units?: number | null;
	/** Unix timestamp when this lot expires. */
	expiry_date?: number | null;
};

export type OlostepBillingCreditsInfoResponse = {
	/** Total remaining credits across all non-expired lots. */
	credits?: number | null;
	/** Per-lot credit detail. */
	breakdown?: Array<OlostepBillingCreditsBreakdownItem> | null;
	active_subscription?: OlostepBillingActiveSubscription | null;
	/** Whether the team can still consume credits. */
	allow_usage?: boolean | null;
};

export type OlostepBillingPurchaseTopupProcessing = {
	success?: boolean | null;
	status?: string | null;
	payment_intent_id?: string | null;
	/** Human-readable note that credits will be added once payment is confirmed. */
	message?: string | null;
	credits?: number | null;
};

export type OlostepBillingPurchaseTopupSuccess = {
	success?: boolean | null;
	/** Stripe PaymentIntent id for the charge. */
	payment_intent_id?: string | null;
	/** Credits purchased in this request. */
	credits?: number | null;
};

export type OlostepFeedbacksFeedback = {
	object?: string | null;
	id?: string | null;
	category?: string | null;
	issues?: Array<string> | null;
	note?: string | null;
	affected_endpoint?: string | null;
	related_object_id?: string | null;
	url?: string | null;
	created_at?: string | null;
};

export type OlostepMonitorsAgentLogEvent = {
	id?: string | null;
	/** CloudWatch event timestamp (ms). */
	ts?: number | null;
	ingestion_ts?: number | null;
	stream?: string | null;
	message?: string | null;
	/** Parsed log line (for example `work_received`, `node_start`, `run_complete`). */
	event?: Record<string, OlostepJsonValue> | null;
};

export type OlostepMonitorsMonitor = {
	/** Unique monitor identifier (`monitor_…`). */
	id?: string | null;
	object?: string | null;
	/** Monitoring intent in natural language. */
	query?: string | null;
	tracked?: OlostepMonitorsMonitorTracked | null;
	source_policy?: OlostepMonitorsMonitorSourcePolicy | null;
	schedule?: OlostepMonitorsMonitorSchedule | null;
	notification?: OlostepMonitorsMonitorNotification | null;
	webhook?: OlostepMonitorsMonitorWebhook | null;
	/** Optional JSON Schema for structured extraction output. */
	output_schema?: Record<string, OlostepJsonValue> | null;
	/** Monitor lifecycle status. */
	status?: string | null;
	/** Present when `status` is `failed`. */
	error_message?: string | null;
	/** Latest snapshot summary. Included on `GET /v1/monitors/{monitor_id}`. */
	last_run?: OlostepMonitorsMonitorLastRun | null;
	agent?: OlostepMonitorsMonitorAgent | null;
	metadata?: Record<string, OlostepJsonValue> | null;
	/** Unix timestamp (seconds). */
	created?: number | null;
	/** Unix timestamp (seconds). */
	updated?: number | null;
	/** Total snapshot count. Included on `GET /v1/monitors/{monitor_id}` unless `include_total_count=false`. */
	total_count?: number | null;
	/** Mermaid flowchart of the monitor DAG. Included when `include-diagram=true` on get. */
	mermaid_diagram?: string | null;
};

export type OlostepMonitorsMonitorAgent = {
	/** Internal shadow agent ID used to execute the monitor DAG. */
	id?: string | null;
};

export type OlostepMonitorsMonitorEvent = {
	/** Event identifier (`run_id` or `created_at` fallback). */
	id?: string | null;
	run_id?: string | null;
	/** Unix timestamp (seconds). */
	created?: number | null;
	changed?: boolean | null;
	summary?: string | null;
	/** Short-lived pre-signed URL to retrieve snapshot JSON. */
	snapshot_url?: string | null;
};

export type OlostepMonitorsMonitorLastRun = {
	/** Run ID of the latest snapshot (`run_…`). */
	id?: string | null;
	status?: string | null;
	change_detected?: boolean | null;
	ran_at?: string | null;
};

export type OlostepMonitorsMonitorNotification = {
	/** When to notify. `changed` — deliver when a change is detected vs. the previous snapshot. `first_snapshot` — deliver when the first baseline snapshot is taken. Defaults to both when `channels` is non-empty and `events` is empty. */
	events?: Array<string> | null;
	/** Email, Slack, or SMS delivery targets. Resolved at runtime by the monitor pipeline. */
	channels?: Array<OlostepMonitorsNotificationChannel> | null;
};

export type OlostepMonitorsMonitorPlanningDag = {
	user_query?: string | null;
	query_intent_mode?: string | null;
	query_intent_stream_change_type?: string | null;
	scrape_strategy?: string | null;
	subtasks?: Array<Record<string, OlostepJsonValue>> | null;
	graph?: Record<string, OlostepJsonValue> | null;
	has_unresolved?: boolean | null;
	unresolved?: Array<Record<string, OlostepJsonValue>> | null;
	validation?: {
		is_valid?: boolean | null;
		attempts?: number | null;
		history?: Array<Record<string, OlostepJsonValue>> | null;
	} | null;
} | null;

export type OlostepMonitorsMonitorPlanningSpec = {
	saved_at?: string | null;
	status?: string | null;
	goal?: string | null;
	reasoning?: string | null;
	constraints?: string | null;
	assumptions?: string | null;
	input?: Record<string, OlostepJsonValue> | null;
	output?: Record<string, OlostepJsonValue> | null;
	chat_history?: Array<Record<string, OlostepJsonValue>> | null;
} | null;

export type OlostepMonitorsMonitorSchedule = {
	/** Natural-language schedule text (for example `every hour`). */
	frequency?: string | null;
	/** Cron expression derived from `frequency`. */
	cron?: string | null;
	/** Schedule timezone. Currently `UTC` for monitor schedules. */
	timezone?: string | null;
	/** Next scheduled run (ISO 8601). `null` when the monitor is not `active`. */
	next_run_at?: string | null;
};

/** Optional URL/domain allow and deny lists applied during planning and execution. */
export type OlostepMonitorsMonitorSourcePolicy = {
	include_urls?: Array<string> | null;
	exclude_urls?: Array<string> | null;
	include_domains?: Array<string> | null;
	exclude_domains?: Array<string> | null;
};

/** Resolved targets the monitor tracks after planning completes. */
export type OlostepMonitorsMonitorTracked = {
	/** Tracked surface type (for example `url` or `web_query`). */
	type?: string | null;
	/** Concrete URLs being monitored. */
	urls?: Array<string> | null;
	/** Web search query used when the monitor tracks a dynamic result set. */
	web_query?: string | null;
};

export type OlostepMonitorsMonitorWebhook = {
	/** HTTP/HTTPS URL that receives monitor payloads (separate from `notification.channels`). */
	url?: string | null;
};

export type OlostepMonitorsNotificationChannel = {
	/** Delivery channel type. */
	type?: string | null;
	/** Email address, Slack webhook URL, or E.164 phone number (for SMS). */
	target?: string | null;
	/** Optional per-channel event filter. When omitted, channel delivery follows top-level `notification.events` (or defaults when channels are set). */
	events?: Array<string> | null;
};

export type OlostepSearchSearchLink = {
	/** The URL of the result. */
	url?: string | null;
	/** The title of the result page. */
	title?: string | null;
	/** A short snippet or description of the result. */
	description?: string | null;
	/** Markdown content of the page. Only present when scrape_options.formats includes 'markdown'. Null if the scrape failed, was empty, or hit the global timeout. For Reddit comment URLs, this is generated from the @olostep/reddit-post parser's structured JSON for higher quality. */
	markdown_content?: string | null;
	/** HTML content of the page. Only present when scrape_options.formats includes 'html'. Null if the scrape failed, was empty, or hit the global timeout. */
	html_content?: string | null;
};

export type OlostepOperationInputs = {
	'answers.create': {
		/** Controls how long this answer's stored files (its result file and the pages fetched to build it) are retained. When omitted, they are kept for 7 days. The value in effect is returned in the response as storage.expires_in. See the Storage section in the feature docs. An invalid value returns 400… */
		storage?: {
			/** How long to keep the stored files. 7d is the default, never retains them indefinitely. Omitting expires_in inside storage also means 7d. */
			expires_in?:
				| '7d'
				| '10d'
				| '30d'
				| '60d'
				| '90d'
				| '180d'
				| '365d'
				| 'never';
		};
		/** The task to be performed. */
		task: string;
		/** The desired output JSON object with empty values as a schema, or simply describe the data you want as a string. */
		json_format?: Record<string, OlostepJsonValue> | string;
	};
	'answers.get': {
		/** Unique identifier for the answer to be retrieved. */
		answer_id: string;
	};
	'batches.cancel': {
		/** The ID of the batch to cancel. */
		batch_id: string;
	};
	'batches.create': {
		/** Array of items to be processed in the batch. */
		items: Array<{
			/** An internal unique identifier for the url. */
			custom_id: string;
			/** URL of the item. */
			url: string;
			/** Item-level metadata. Attach key-value pairs to individual items for tracking, filtering, or correlation with your internal systems. */
			metadata?: OlostepBatchesMetadataInput;
		}>;
		/** Country for the batch execution. Provide in ISO 3166-1 alpha-2 codes like US(USA), IN(India), etc */
		country?: string;
		/** You can use this parameter to specify the parser to use. Parsers are useful to extract structured content from web pages. Olostep has a few parsers built in for most common web pages, and you can also create your own parsers. */
		parser?: {
			/** Parser to be used for the batch. */
			id: string;
		};
		/** Get all the links present on each page in the batch. Links are always returned as absolute URLs. */
		links_on_page?: {
			/** Filter extracted links using glob patterns. Patterns match against the link's URL path. Note: a single `*` does not cross `/`, so "/blog/*" matches "/blog/post-1" but NOT the index "/blog" itself (or "/blog?tag=x", since query strings are not part of the path). To include the index too, use… */
			include_links?: Array<string>;
			/** Filter extracted links using glob patterns. Patterns match against the link's URL path. Note: a single `*` does not cross `/`, so "/blog/*" matches "/blog/post-1" but NOT the index "/blog" itself. */
			exclude_links?: Array<string>;
		};
		metadata?: OlostepBatchesMetadataInput;
		/** HTTPS URL to receive a POST request when the batch completes. Must be a publicly accessible URL using `http://` or `https://` protocol. Cannot point to localhost or private IP addresses. See [Webhooks](/api-reference/common/webhooks) for payload format and retry behavior. */
		webhook?: string;
	};
	'batches.get': {
		/** The ID of the batch to retrieve information for. */
		batch_id: string;
	};
	'batches.items.list': {
		/** The ID of the batch to retrieve items for. */
		batch_id: string;
		/** Status of the URLs to retrieve (completed or failed). */
		status?: 'completed' | 'failed';
		/** Pagination cursor. Omit on the first request. When the previous response includes `cursor`, pass that value to fetch the next page. See [Paginate or Stream](/features/batches/example-paginate). */
		cursor?: number;
		/** Maximum number of items to return. Defaults to 10000. Maximum is 10000. When more items remain, the response includes a `cursor`. Pass it on the next request. */
		limit?: number;
	};
	'batches.list': {
		/** Maximum number of batches to return (default 50, max 100). */
		limit?: number;
		/** Filter by source (optional). */
		source?: string;
	};
	'batches.test': {
		/** Array of items to be processed in the batch. */
		items: Array<{
			/** An internal unique identifier for the url. */
			custom_id: string;
			/** URL of the item. */
			url: string;
		}>;
	};
	'batches.update': {
		/** The ID of the batch to update. */
		batch_id: string;
		metadata: OlostepBatchesMetadataInput;
	};
	'crawls.create': {
		/** Controls how long this crawl's stored files (its crawled pages) are retained. When omitted, they are kept for 7 days. The value in effect is returned in the response as storage.expires_in. See the Storage section in the feature docs. An invalid value returns 400 with code invalid_storage_expires_in. */
		storage?: {
			/** How long to keep the stored files. 7d is the default, never retains them indefinitely. Omitting expires_in inside storage also means 7d. */
			expires_in?:
				| '7d'
				| '10d'
				| '30d'
				| '60d'
				| '90d'
				| '180d'
				| '365d'
				| 'never';
		};
		/** The starting point of the crawl. */
		start_url: string;
		/** URL path patterns to include in the crawl using glob syntax. Defaults to `/**` which includes all URLs. Use patterns like `/blog/**` to crawl specific sections (e.g., only blog pages), `/products/*.html` for product pages, or multiple patterns for different sections. Supports standard glob… */
		include_urls?: Array<string>;
		/** URL path names in glob pattern to exclude. For example: `/careers/**`. Excluded URLs will supersede included URLs. */
		exclude_urls?: Array<string>;
		/** Maximum number of pages to crawl. Recommended for most use cases like crawling an entire website. */
		max_pages: number;
		/** Maximum depth of the crawl. Useful to extract only up to n-degree of links. */
		max_depth?: number;
		/** Crawl first-degree external links. */
		include_external?: boolean;
		/** Include subdomains of the website. `false` by default. */
		include_subdomain?: boolean;
		/** An optional search query to find specific links and also sort the results by relevance. */
		search_query?: string;
		/** An optional number to only crawl the top N most relevant links on every page as per search query. */
		top_n?: number;
		/** HTTPS URL to receive a POST request when the crawl completes. Must be a publicly accessible URL using `http://` or `https://` protocol. Cannot point to localhost or private IP addresses. See [Webhooks](/api-reference/common/webhooks) for payload format and retry behavior. */
		webhook?: string;
		/** End the crawl after n seconds with the pages completed until then. May take ~10s extra from provided timeout. */
		timeout?: number;
		/** Whether to respect robots.txt rules. If set to `false`, the crawler will scrape the website regardless of robots.txt disallow directives. `true` by default. */
		follow_robots_txt?: boolean;
		/** Controls what each individual page scrape requests from the Olostep API. All fields are optional. */
		scrape_options?: {
			/** Output formats to request for each scraped page. Defaults to `["html", "markdown"]` when omitted. `html` is always included automatically. `json` is automatically added when a `parser` is provided. Note: `raw_pdf` is not supported — PDFs cannot be crawled. */
			formats?: Array<'html' | 'markdown' | 'text' | 'json' | 'screenshot'>;
			/** Parser name to run on each page and produce structured `json` output (e.g. `"@olostep/extract-emails"`). Automatically adds `json` to `formats` when set. */
			parser?: string;
		};
	};
	'crawls.get': {
		/** The ID of the crawl to retrieve information for. */
		crawl_id: string;
	};
	'crawls.pages.list': {
		/** The ID of the crawl to retrieve the list of URLs for. */
		crawl_id: string;
		/** Optional integer representing the index to start fetching content from. Useful to paginate until all URLs are fetched. Start with 0, then provide `response['cursor']` value of the last request. */
		cursor?: number;
		/** Optional integer to limit the number of results returned. Recommended 10-50 results at a time. Paginated using *cursor*. Maximum 10MB of content can be fetched in a single request. */
		limit?: number;
		/** An optional search query to sort the results by relevance. Uses the original search_query by default if provided. */
		search_query?: string;
		/** **Deprecated:** Use `/retrieve` endpoint with `retrieve_id`. Array of formats to fetch (e.g., ["html", "markdown"]). */
		formats?: Array<'html' | 'markdown'>;
	};
	'credits.get': Record<string, never>;
	'credits.purchase': {
		/** Number of credits to purchase. Allowed values: **10,000**, **20,000**, **80,000**, or **100,000**. */
		credits: 10000 | 20000 | 80000 | 100000;
	};
	'feedback.submit': {
		/** The broad reason for the feedback. */
		category:
			| 'output_quality'
			| 'reliability'
			| 'performance'
			| 'documentation'
			| 'api_usability'
			| 'feature_gap'
			| 'other';
		/** What went wrong and what you expected instead. */
		note: string;
		/** Specific symptoms, as lowercase snake_case codes. Documented codes: missing_content, incorrect_content, incomplete_content, broken_formatting, irrelevant_results, duplicate_results, stale_content, request_failed, timeout, slow_response, inconsistent_result, docs_mismatch, broken_example,… */
		issues?: Array<string>;
		/** The endpoint the feedback is about, as `METHOD /path` with the canonical plural path. */
		affected_endpoint?: string;
		/** The id of the object the API returned that the feedback is about: a scrape_…, batch_… or similar resource id, or the id of the error object (error_…) when the call failed. */
		related_object_id?: string;
		/** The page the feedback is about, such as the URL that was scraped. */
		url?: string;
	};
	'files.complete': {
		/** Unique identifier for the file to complete. */
		file_id: string;
	};
	'files.create': {
		/** The filename for the file. Must end with .json extension. */
		filename: string;
		/** The purpose of the file. Supported values: 'context' or 'batch'. Defaults to 'context'. */
		purpose?: 'context' | 'batch';
	};
	'files.delete': {
		/** Unique identifier for the file to delete. */
		file_id: string;
	};
	'files.get': {
		/** Unique identifier for the file to retrieve. */
		file_id: string;
	};
	'files.getContent': {
		/** Unique identifier for the file to download. */
		file_id: string;
		/** Number of seconds until the download URL expires. Defaults to 600 seconds (10 minutes). */
		expires_in?: number;
	};
	'files.list': {
		/** Filter files by purpose. Supported values: 'context' or 'batch'. */
		purpose?: 'context' | 'batch';
	};
	'maps.create': {
		/** Controls how long this map's stored files (its result and the pages scraped during discovery) are retained. When omitted, they are kept for 7 days. The value in effect is returned in the response as storage.expires_in. See the Storage section in the feature docs. An invalid value returns 400… */
		storage?: {
			/** How long to keep the stored files. 7d is the default, never retains them indefinitely. Omitting expires_in inside storage also means 7d. */
			expires_in?:
				| '7d'
				| '10d'
				| '30d'
				| '60d'
				| '90d'
				| '180d'
				| '365d'
				| 'never';
		};
		/** The URL of the website for which you want the links */
		url: string;
		/** An optional search query to sort the links by search relevance. */
		search_query?: string;
		/** An optional number to limit to only top n links for a search query. */
		top_n?: number;
		/** Include subdomains of the given URL. `true` by default. */
		include_subdomain?: boolean;
		/** URL path patterns to include using glob syntax. For example: `/blog/**` to only include blog URLs. Only URLs matching these patterns will be returned. */
		include_urls?: Array<string>;
		/** URL path patterns to exclude using glob syntax. For example: `/careers/**`. Excluded URLs will supersede included URLs. */
		exclude_urls?: Array<string>;
		/** OPTIONAL: Pagination cursor from a previous response. When provided, returns the next set of URLs from where the previous request left off due to response size limit. */
		cursor?: string;
	};
	'maps.get': {
		/** Unique identifier for the map to be retrieved. */
		map_id: string;
	};
	'monitors.create': {
		/** What to monitor, in natural language. */
		query: string;
		source_policy?: OlostepMonitorsMonitorSourcePolicyInput;
		/** Natural-language schedule (for example `every day at 9am`). Minimum interval is every 10 minutes. Schedules use UTC. */
		frequency?: string;
		notification?: OlostepMonitorsMonitorNotificationInput;
		webhook?: OlostepMonitorsMonitorWebhookInput;
		metadata?: Record<string, OlostepJsonValue>;
		/** JSON Schema for structured extraction output. */
		output_schema?: Record<string, OlostepJsonValue>;
	};
	'monitors.delete': {
		monitor_id: string;
	};
	'monitors.events.list': {
		monitor_id: string;
		limit?: number;
		/** Opaque cursor from `next_cursor`. */
		cursor?: string;
		/** When true, returns only `{ "total_count": N }`. */
		count_only?: 'true' | '1';
	};
	'monitors.get': {
		monitor_id: string;
		/** Set to `false` or `0` to omit `total_count`. */
		include_total_count?: 'true' | 'false' | '0' | '1';
		/** When true, includes `mermaid_diagram` for the monitor DAG. */
		'include-diagram'?: 'true' | '1';
	};
	'monitors.getPlanning': {
		monitor_id: string;
	};
	'monitors.list': {
		include_deleted?: 'true' | 'false';
	};
	'monitors.pause': {
		monitor_id: string;
	};
	'monitors.resume': {
		monitor_id: string;
	};
	'monitors.runs.get': {
		monitor_id: string;
		run_id: string;
	};
	'monitors.update': {
		monitor_id: string;
		/** Natural-language schedule text. Recreates the internal schedule. */
		frequency?: string;
		/** Merged with existing metadata; empty string values delete keys. */
		metadata?: Record<string, OlostepJsonValue>;
		notification?: OlostepMonitorsMonitorNotificationInput;
		/** Pass `null` to remove the webhook. */
		webhook?: OlostepMonitorsMonitorWebhookInput | null;
	};
	'pages.get': {
		/** The ID of the page content to retrieve. Available in the response of `/v1/crawls/{crawl_id}/pages`, `/v1/scrapes/{scrape_id}` or `/v1/batches/{batch_id}/items` endpoints */
		retrieve_id: string;
		/** Optional array to retrieve only specific formats in production. If not provided, all formats will be returned. */
		formats?: Array<'html' | 'markdown' | 'json'>;
	};
	'schedules.create': {
		/** HTTP method for the scheduled API call. Must be either GET or POST. */
		method: 'GET' | 'POST';
		/** The endpoint URL to call when the schedule executes. For POST requests with Olostep endpoints, you can use short form (e.g., 'v1/scrapes', 'v1/batches', 'v1/crawls', 'v1/maps', 'v1/answers') which will be automatically prefixed with 'https://api.olostep.com/'. For other endpoints, provide the… */
		endpoint: string;
		/** The payload to send with the API call. Can contain any JSON structure you need. For GET requests, this is typically empty. For POST requests, this should contain the data you want to send to the endpoint. */
		payload?: Record<string, OlostepJsonValue>;
		/** Cron expression in 6 fields format (minute hour day month day-of-week year) for recurring schedules. Required for recurring schedules. Mutually exclusive with execute_at and text. */
		cron_expression?: string;
		/** ISO 8601 datetime string for one-time schedule execution. Must be a valid future datetime. Required for one-time schedules. Mutually exclusive with cron_expression. */
		execute_at?: string;
		/** IANA timezone identifier (e.g., 'UTC', 'America/New_York', 'Europe/London') for the schedule. Required for recurring schedules, optional for one-time schedules. When using natural language text, this defaults to 'UTC'. */
		expression_timezone?: string;
		/** Natural language text to automatically generate a cron expression. The system will convert your text into a valid cron expression. Examples: 'every 3 minutes', 'every day at 10am', 'every Monday at 9am'. Mutually exclusive with cron_expression and execute_at. When used, expression_timezone… */
		text?: string;
	};
	'schedules.delete': {
		/** Unique identifier for the schedule to be deleted. Must start with 'schedule_'. */
		schedule_id: string;
	};
	'schedules.get': {
		/** Unique identifier for the schedule. Must start with 'schedule_'. */
		schedule_id: string;
	};
	'schedules.list': {
		/** Set to 'true' to include deleted schedules in the response. By default, deleted schedules are filtered out. */
		include_deleted?: 'true' | 'false';
	};
	'scrapes.create': {
		/** The URL to start scraping from. */
		url_to_scrape: string;
		/** Time to wait in milliseconds before starting the scraping. */
		wait_before_scraping?: number;
		/** Formats in which you want the content. */
		formats?: Array<
			'html' | 'markdown' | 'text' | 'json' | 'raw_pdf' | 'screenshot'
		>;
		/** Option to remove certain CSS selectors from the content. Optionally, you can also pass a JSON stringified array of specific selectors you want to remove. The CSS selectors removed when this option is set to default are… */
		remove_css_selectors?: string;
		/** Actions to perform on the page before getting the content. */
		actions?: Array<
			| {
					/** Wait for a specified amount of milliseconds */
					type: 'wait';
					/** Time to wait in milliseconds */
					milliseconds: number;
			  }
			| {
					/** Click on an element */
					type: 'click';
					/** CSS selector for the element to click */
					selector: string;
			  }
			| {
					/** Fill an input element with a value */
					type: 'fill_input';
					/** CSS selector for the input element */
					selector: string;
					/** Text to enter into the input */
					value: string;
			  }
			| {
					/** Scroll the page */
					type: 'scroll';
					/** Direction to scroll */
					direction: 'up' | 'down' | 'left' | 'right';
					/** Amount to scroll in pixels */
					amount: number;
			  }
		>;
		/** Residential country to load the request from. Supported values are: - US (United States) - CA (Canada) - IT (Italy) - IN (India) - GB (England) - JP (Japan) - MX (Mexico) - AU (Australia) - ID (Indonesia) - UA (UAE) - RU (Russia) - RANDOM Some operations, like scraping Google Search and Google… */
		country?: string;
		/** Specify the HTML transformer to use, if any. Postlight's Mercury Parser library is used to remove ads and other unwanted content from the scraped content. */
		transformer?: 'postlight' | 'none';
		/** Option to remove images from the scraped content. Defaults to false. */
		remove_images?: boolean;
		/** List of class names to remove from the content. */
		remove_class_names?: Array<string>;
		/** When defining json as a format, you can use this parameter to specify the parser to use. Parsers are useful to extract structured content from web pages. Olostep has a few parsers built in for most common web pages, and you can also create your own parsers. */
		parser?: {
			/** ID of the parser to use. */
			id: string;
		};
		llm_extract?: {
			/** JSON Schema for the extracted data. The top level must be an object schema, e.g. {"type": "object", "properties": {"title": {"type": "string"}}}. */
			schema?: Record<string, OlostepJsonValue>;
		};
		/** With this option, you can get all the links present on the page you scrape. Links are always returned as absolute URLs. */
		links_on_page?: {
			/** Orders the returned links by their similarity to the provided query text, prioritizing the most relevant matches first */
			query_to_order_links_by?: string;
			/** Filter extracted links using glob patterns with `include_links`. Patterns match against the link's URL path. Use patterns like "*.pdf" to match file extensions, "/blog/*" for specific paths, or full URLs like "https://example.com/*". Supports wildcards (*), character classes ([a-z]), and… */
			include_links?: Array<string>;
			/** Filter extracted links using glob patterns with `exclude_links`. Patterns match against the link's URL path. Use patterns like "*.pdf" to match file extensions, "/blog/*" for specific paths, or full URLs like "https://example.com/*". Supports wildcards (*), character classes ([a-z]), and… */
			exclude_links?: Array<string>;
		};
		/** Configuration for screen size. Preset dimensions are available through screen_type: desktop (1920x1080), mobile (414x896), or default (768x1024). */
		screen_size?: {
			/** Type of screen. Desktop uses 1920x1080 pixels, mobile uses 414x896 pixels, and default uses 1024x768 pixels. */
			screen_type?: 'default' | 'mobile' | 'desktop';
			/** Width of the screen in pixels. Desktop: 1920px, mobile: 414px, default: 768px. */
			screen_width?: number;
			/** Height of the screen in pixels. Desktop: 1080px, mobile: 896px, default: 1024px. */
			screen_height?: number;
		};
		screenshot?: {
			/** if passed true, the full page screenshot is taken after scrolling to the bottom of the site. */
			full_page?: boolean;
		};
		/** User-defined metadata. Not supported yet */
		metadata?: Record<string, OlostepJsonValue>;
		/** Controls how long this scrape's result is retained. When omitted, results are kept for about 7 days. The result, hosted URLs, and GET /v1/scrapes/{scrape_id} stay available for the retention window. See the Storage section in the Scrapes feature docs for details. */
		storage?: {
			/** How long to keep the scrape result. never retains it indefinitely. Required when storage is sent. Omit storage entirely for the default of about 7 days. */
			expires_in: '10d' | '30d' | '60d' | '90d' | '180d' | '365d' | 'never';
		};
	};
	'scrapes.get': {
		/** Unique identifier for the scrape to be retrieved. */
		scrape_id: string;
	};
	'searches.create': {
		/** Controls how long this search's stored files (its file and any scraped link content) are retained. When omitted, they are kept for 7 days. The value in effect is returned in the response as storage.expires_in. See the Storage section in the feature docs. An invalid value returns 400 with code… */
		storage?: {
			/** How long to keep the stored files. 7d is the default, never retains them indefinitely. Omitting expires_in inside storage also means 7d. */
			expires_in?:
				| '7d'
				| '10d'
				| '30d'
				| '60d'
				| '90d'
				| '180d'
				| '365d'
				| 'never';
		};
		/** The search query in natural language, in any language. Required unless `category.type` is `people` or `companies`, where `category.parameters` can be sent instead. With `people` or `companies` it is translated into `category.parameters`. */
		query?: string;
		/** What to search. `any` (default) is the web search. `people` and `companies` search professional profiles and companies: send `query` in natural language, `parameters`, or both. `limit`, `include_domains`, `exclude_domains` and `scrape_options` are then ignored. A people or companies search costs… */
		category?: {
			type: 'any' | 'people' | 'companies';
			/** Filters of a people or companies search. Required unless `query` is sent. When both are sent, the fields set here win over the ones read from `query`. Fields of the other type are ignored. */
			parameters?: {
				/** Person name (`people`) or company name (`companies`). */
				name?: string;
				/** Job title. `people` only. */
				job_title?: string;
				/** Location: city, region or country. For `companies`, the location of the company. */
				location?: string;
				/** Years of experience. `people` only. */
				years_of_experience?: number;
				/** Current employer. `people` only. */
				current_employer?: string;
				/** Company headcount. `companies` only. */
				size?: number;
				/** Company revenue in USD. `companies` only. */
				revenue_usd?: number;
			};
		};
		/** Maximum number of links to return after deduplication. */
		limit?: number;
		/** Restrict results to these domains. Bare hosts only — leading `http(s)://` and trailing slashes are stripped automatically. */
		include_domains?: Array<string>;
		/** Exclude results from these domains. Bare hosts only — leading `http(s)://` and trailing slashes are stripped automatically. */
		exclude_domains?: Array<string>;
		/** Request a direct, low-latency search using your query verbatim. Default mode performs a broader search pass for wider result coverage. */
		fast_mode?: boolean;
		/** When true, Olostep does not store the search result: it is returned inline in `result.json_content` and `result.json_hosted_url` is null. Olostep keeps only the search id and creation time, with the query stored as "[redacted]". Cannot be combined with `storage`, `scrape_options` or the… */
		zero_data_retention?: boolean;
		scrape_options?: OlostepSearchScrapeOptionsInput;
	};
	'searches.get': {
		/** Unique identifier for the search to be retrieved. */
		search_id: string;
	};
};

export type OlostepOperationOutputs = {
	'answers.create': {
		/** Retention applied to this answer's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		id?: string | null;
		object?: string | null;
		created?: number | null;
		metadata?: Record<string, OlostepJsonValue> | null;
		task?: string | null;
		result?: {
			json_content?: string | null;
			json_hosted_url?: string | null;
			sources?: Array<string> | null;
		} | null;
	};
	'answers.get': {
		/** Retention applied to this answer's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		id?: string | null;
		object?: string | null;
		created?: number | null;
		metadata?: Record<string, OlostepJsonValue> | null;
		task?: string | null;
		result?: {
			json_content?: string | null;
			json_hosted_url?: string | null;
			sources?: Array<string> | null;
		} | null;
	};
	'batches.cancel': {
		/** Total items in the batch. */
		total_count?: number | null;
		/** Items already finished or canceled before this call. */
		done_count?: number | null;
		/** Items already running. They are not canceled. */
		in_flight_count?: number | null;
		/** Queued items canceled by this call. */
		canceled_count?: number | null;
	};
	'batches.create': {
		/** Batch ID */
		id?: string | null;
		/** The kind of object. "batch" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		/** Created epoch */
		created?: number | null;
		/** Count of URLs in the batch */
		total_urls?: number | null;
		/** Count of completed URLs */
		completed_urls?: number | null;
		parser?: string | null;
		country?: string | null;
		metadata?: OlostepBatchesMetadata | null;
		/** Webhook URL to receive completion notification */
		webhook?: string | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'batches.get': {
		/** Batch ID */
		id?: string | null;
		/** The kind of object. "batch" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		/** Created epoch */
		created?: number | null;
		/** Count of URLs in the batch */
		total_urls?: number | null;
		/** Count of completed URLs */
		completed_urls?: number | null;
		parser?: string | null;
		country?: string | null;
		metadata?: OlostepBatchesMetadata | null;
		/** Webhook URL to receive completion notification */
		webhook?: string | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'batches.items.list': {
		batch_id?: string | null;
		object?: string | null;
		status?: string | null;
		items?: Array<{
			custom_id?: string | null;
			retrieve_id?: string | null;
			url?: string | null;
			/** Item-level metadata if provided during batch creation. */
			metadata?: OlostepBatchesMetadata | null;
			links_on_page?: Array<string> | null;
		}> | null;
		items_count?: number | null;
		/** Pagination cursor. Present when more items remain. Pass this value as the next request's `cursor`. Absent on the last page of a completed batch. See [Paginate or Stream](/features/batches/example-paginate). */
		cursor?: number | null;
	};
	'batches.list': {
		object?: string | null;
		data?: Array<{
			id?: string | null;
			object?: string | null;
			status?: string | null;
			created?: number | null;
			total_urls?: number | null;
			completed_urls?: number | null;
		}> | null;
	};
	'batches.test': {
		/** Batch ID */
		id?: string | null;
	};
	'batches.update': {
		/** Batch ID */
		id?: string | null;
		/** The kind of object. "batch" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		/** Created epoch */
		created?: number | null;
		/** Count of URLs in the batch */
		total_urls?: number | null;
		/** Count of completed URLs */
		completed_urls?: number | null;
		metadata?: OlostepBatchesMetadata | null;
	};
	'crawls.create': {
		/** Retention applied to this crawl's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		/** Crawl ID */
		id?: string | null;
		/** The kind of object. "crawl" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		/** Created time in epoch */
		created?: number | null;
		/** Created time in date */
		start_date?: string | null;
		start_url?: string | null;
		max_pages?: number | null;
		max_depth?: number | null;
		exclude_urls?: Array<string> | null;
		include_urls?: Array<string> | null;
		include_external?: boolean | null;
		search_query?: string | null;
		top_n?: number | null;
		/** The current depth of the crawl process. */
		current_depth?: number | null;
		/** Count of pages crawled */
		pages_count?: number | null;
		webhook?: string | null;
		follow_robots_txt?: boolean | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'crawls.get': {
		/** Retention applied to this crawl's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		/** Crawl ID */
		id?: string | null;
		/** The kind of object. "crawl" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		/** Created time in epoch */
		created?: number | null;
		/** Created time in date */
		start_date?: string | null;
		start_url?: string | null;
		max_pages?: number | null;
		max_depth?: number | null;
		exclude_urls?: Array<string> | null;
		include_urls?: Array<string> | null;
		include_external?: boolean | null;
		search_query?: string | null;
		top_n?: number | null;
		/** The current depth of the crawl process. */
		current_depth?: number | null;
		/** Count of pages crawled */
		pages_count?: number | null;
		webhook?: string | null;
		follow_robots_txt?: boolean | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'crawls.pages.list': {
		/** Crawl ID */
		crawl_id?: string | null;
		/** The kind of object. "crawl" for this endpoint. */
		object?: string | null;
		/** `in_progress` or `completed` */
		status?: string | null;
		search_query?: string | null;
		pages_count?: number | null;
		pages?: Array<{
			id?: string | null;
			/** To fetch content from the `/retrieve` endpoint */
			retrieve_id?: string | null;
			url?: string | null;
			is_external?: boolean | null;
			/** Deprecated: Use `/retrieve` endpoint with `retrieve_id`. */
			html_content?: string | null;
			/** Deprecated: Use `/retrieve` endpoint with `retrieve_id`. */
			markdown_content?: string | null;
		}> | null;
		metadata?: {
			/** External URLs that were found during crawl */
			external_urls?: Array<string> | null;
			/** URLs that were found but couldn't be scraped */
			failed_urls?: Array<string> | null;
		} | null;
		/** To be passed in the query in next request to get the next items. */
		cursor?: number | null;
	};
	'credits.get': OlostepBillingCreditsInfoResponse;
	'credits.purchase':
		| OlostepBillingPurchaseTopupSuccess
		| OlostepBillingPurchaseTopupProcessing;
	'feedback.submit': OlostepFeedbacksFeedback;
	'files.complete': {
		/** File ID */
		id?: string | null;
		/** The kind of object. "file" for this endpoint. */
		object?: string | null;
		/** Created epoch timestamp */
		created?: number | null;
		/** The filename of the uploaded file */
		filename?: string | null;
		/** File size in bytes */
		bytes?: number | null;
		/** The purpose of the file */
		purpose?: string | null;
		/** File status. Will be 'completed' after successful completion. */
		status?: string | null;
	};
	'files.create': {
		/** File ID */
		id?: string | null;
		/** The kind of object. "file.upload" for this endpoint. */
		object?: string | null;
		/** Created epoch timestamp */
		created?: number | null;
		/** Pre-signed URL for uploading the file. Expires in 10 minutes. */
		upload_url?: string | null;
		/** Number of seconds until the upload URL expires (600 seconds = 10 minutes) */
		expires_in?: number | null;
	};
	'files.delete': {
		/** File ID */
		id?: string | null;
		/** The kind of object. "file" for this endpoint. */
		object?: string | null;
		/** Indicates the file was successfully deleted */
		deleted?: boolean | null;
	};
	'files.get': {
		/** File ID */
		id?: string | null;
		/** The kind of object. "file" for this endpoint. */
		object?: string | null;
		/** Created epoch timestamp */
		created?: number | null;
		/** The filename of the uploaded file */
		filename?: string | null;
		/** File size in bytes */
		bytes?: number | null;
		/** The purpose of the file */
		purpose?: string | null;
		/** File status (e.g., 'pending', 'completed') */
		status?: string | null;
	};
	'files.getContent': {
		/** File ID */
		id?: string | null;
		/** The kind of object. "file" for this endpoint. */
		object?: string | null;
		/** Created epoch timestamp */
		created?: number | null;
		/** The filename of the uploaded file */
		filename?: string | null;
		/** File size in bytes */
		bytes?: number | null;
		/** Pre-signed URL for downloading the file. Expires after the specified expires_in time. */
		download_url?: string | null;
		/** Number of seconds until the download URL expires */
		expires_in?: number | null;
	};
	'files.list': {
		/** The kind of object. "list" for this endpoint. */
		object?: string | null;
		data?: Array<{
			/** File ID */
			id?: string | null;
			/** The kind of object. "file" for this endpoint. */
			object?: string | null;
			/** Created epoch timestamp */
			created?: number | null;
			/** The filename of the uploaded file */
			filename?: string | null;
			/** File size in bytes */
			bytes?: number | null;
			/** The purpose of the file */
			purpose?: string | null;
			/** File status. Always 'completed' for listed files. */
			status?: string | null;
		}> | null;
	};
	'maps.create': {
		/** Retention applied to this map's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		/** Unique identifier for this map */
		id?: string | null;
		/** Number of URLs in the current response */
		urls_count?: number | null;
		/** Array of URLs found on the page */
		urls?: Array<string> | null;
		/** Pagination cursor to retrieve the next set of URLs limited due to 10MB size limit. If null or not present, all URLs have been retrieved. */
		cursor?: string | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'maps.get': {
		/** Retention applied to this map's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		/** Unique identifier for this map */
		id?: string | null;
		/** Number of URLs in the current response */
		urls_count?: number | null;
		/** Array of URLs found on the page */
		urls?: Array<string> | null;
		/** Pagination cursor to retrieve the next set of URLs. If null, all URLs have been retrieved. */
		cursor?: string | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'monitors.create': OlostepMonitorsMonitor;
	'monitors.delete': {
		message?: string | null;
		monitor_id?: string | null;
	};
	'monitors.events.list':
		| {
				data?: Array<OlostepMonitorsMonitorEvent> | null;
				has_more?: boolean | null;
				next_cursor?: string | null;
				total_count?: number | null;
		  }
		| {
				total_count?: number | null;
		  };
	'monitors.get': OlostepMonitorsMonitor;
	'monitors.getPlanning': {
		spec?: OlostepMonitorsMonitorPlanningSpec | null;
		dag?: OlostepMonitorsMonitorPlanningDag | null;
	};
	'monitors.list': {
		monitors?: Array<OlostepMonitorsMonitor> | null;
		count?: number | null;
	};
	'monitors.pause': OlostepMonitorsMonitor;
	'monitors.resume': OlostepMonitorsMonitor;
	'monitors.runs.get': {
		monitor_id?: string | null;
		run_id?: string | null;
		snapshot?: Record<string, OlostepJsonValue> | null;
		log_group?: string | null;
		events?: Array<OlostepMonitorsAgentLogEvent> | null;
	};
	'monitors.update': OlostepMonitorsMonitor;
	'pages.get': {
		/** HTML content of the page, if requested and available. */
		html_content?: string | null;
		/** Markdown content of the page, if requested and available. */
		markdown_content?: string | null;
		/** JSON content of the page returned from parsers, if requested and available. */
		json_content?: string | null;
		/** S3 bucket URL of html. Expires in 7 days. */
		html_hosted_url?: string | null;
		/** S3 bucket URL of markdown. Expires in 7 days. */
		markdown_hosted_url?: string | null;
		/** S3 bucket URL of json. Expires in 7 days. */
		json_hosted_url?: string | null;
		/** If size of content objects exceeds the 6MB limit. If true, use hosted S3 urls to get content. */
		size_exceeded?: boolean | null;
	};
	'schedules.create': {
		/** Unique schedule identifier */
		id?: string | null;
		/** Type of schedule: 'recurring' for cron-based schedules, 'onetime' for single execution schedules */
		type?: string | null;
		/** HTTP method for the scheduled call */
		method?: string | null;
		/** The endpoint URL that will be called */
		endpoint?: string | null;
		/** Cron expression (only present for recurring schedules) */
		cron_expression?: string | null;
		/** Execution datetime (only present for one-time schedules) */
		execute_at?: string | null;
		/** Timezone for the schedule */
		expression_timezone?: string | null;
		/** ISO 8601 datetime when the schedule was created */
		created?: string | null;
	};
	'schedules.delete': {
		/** Success message */
		message?: string | null;
		/** The ID of the deleted schedule */
		schedule_id?: string | null;
	};
	'schedules.get': {
		schedule?: {
			/** Team identifier */
			team_id?: string | null;
			/** Unique schedule identifier */
			schedule_id?: string | null;
			/** Type of schedule */
			type?: string | null;
			/** HTTP method for the scheduled call */
			method?: string | null;
			/** The endpoint URL */
			endpoint?: string | null;
			/** The payload to send with the API call */
			payload?: Record<string, OlostepJsonValue> | null;
			/** Cron expression (only present for recurring schedules) */
			cron_expression?: string | null;
			/** Execution datetime (only present for one-time schedules) */
			execute_at?: string | null;
			/** Timezone for the schedule */
			expression_timezone?: string | null;
			/** Natural language text used to generate cron expression */
			text?: string | null;
			/** Internal schedule name in EventBridge */
			schedule_name?: string | null;
			/** Schedule group name */
			schedule_group?: string | null;
			/** ISO 8601 datetime when the schedule was created */
			created_at?: string | null;
			/** ISO 8601 datetime when the schedule was last updated */
			updated_at?: string | null;
			/** Current state of the schedule */
			state?: string | null;
		} | null;
	};
	'schedules.list': {
		/** Array of schedule objects */
		schedules?: Array<{
			/** Team identifier */
			team_id?: string | null;
			/** Unique schedule identifier */
			schedule_id?: string | null;
			/** Type of schedule */
			type?: string | null;
			/** The endpoint URL */
			endpoint?: string | null;
			/** The payload to send with the API call */
			payload?: Record<string, OlostepJsonValue> | null;
			/** Cron expression (only present for recurring schedules) */
			cron_expression?: string | null;
			/** Execution datetime (only present for one-time schedules) */
			execute_at?: string | null;
			/** Timezone for the schedule */
			expression_timezone?: string | null;
			/** Natural language text used to generate cron expression */
			text?: string | null;
			/** Internal schedule name in EventBridge */
			schedule_name?: string | null;
			/** Schedule group name */
			schedule_group?: string | null;
			/** ISO 8601 datetime when the schedule was created */
			created_at?: string | null;
			/** ISO 8601 datetime when the schedule was last updated */
			updated_at?: string | null;
			/** Current state of the schedule */
			state?: string | null;
			/** HTTP method for the scheduled call */
			method?: string | null;
		}> | null;
		/** Total number of schedules */
		count?: number | null;
	};
	'scrapes.create': {
		/** Scrape ID */
		id?: string | null;
		/** The kind of object. "scrape" for this endpoint. */
		object?: string | null;
		/** Created epoch */
		created?: number | null;
		/** User-defined metadata. */
		metadata?: Record<string, OlostepJsonValue> | null;
		/** The URL that was scraped. */
		url_to_scrape?: string | null;
		result?: {
			html_content?: string | null;
			markdown_content?: string | null;
			text_content?: string | null;
			/** Content from parser */
			json_content?: string | null;
			screenshot_hosted_url?: string | null;
			html_hosted_url?: string | null;
			markdown_hosted_url?: string | null;
			text_hosted_url?: string | null;
			links_on_page?: Array<string> | null;
			page_metadata?: {
				status_code?: number | null;
				title?: string | null;
			} | null;
		} | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'scrapes.get': {
		/** Scrape ID */
		id?: string | null;
		/** The kind of object. "scrape" for this endpoint. */
		object?: string | null;
		/** Created epoch */
		created?: number | null;
		/** User-defined metadata. */
		metadata?: Record<string, OlostepJsonValue> | null;
		/** The URL that was scraped. */
		url_to_scrape?: string | null;
		result?: {
			html_content?: string | null;
			markdown_content?: string | null;
			/** Content from parser */
			json_content?: string | null;
			screenshot_hosted_url?: string | null;
			html_hosted_url?: string | null;
			markdown_hosted_url?: string | null;
			links_on_page?: Array<string> | null;
			page_metadata?: {
				status_code?: number | null;
				title?: string | null;
			} | null;
			/** If size of content exceeds the limit. If yes, use hosted S3 urls to get content. */
			size_exceeded?: boolean | null;
		} | null;
		/** Number of credits consumed by this request. Populated after execution completes. Credits are the source of truth for billing. */
		credits_consumed?: number | null;
		/** Estimated cost in USD for this request. Populated after execution completes. Calculated from credits consumed and your plan rate — 99% accurate, but credits_consumed is the authoritative value. */
		cost_usd?: number | null;
	};
	'searches.create': {
		/** Retention applied to this search's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		id?: string | null;
		object?: string | null;
		created?: number | null;
		metadata?: Record<string, OlostepJsonValue> | null;
		query?: string | null;
		/** Total credits consumed by this request: 15 base search credits + sum of per-page scrape credits when scrape_options was used. */
		credits_consumed?: number | null;
		result?: {
			/** Stringified JSON of the full search result. Null when `json_hosted_url` is set. When `zero_data_retention` is true, the result is returned here and `json_hosted_url` is null. */
			json_content?: string | null;
			/** URL of the stored JSON file. Null when `zero_data_retention` is true; the result is in `json_content` instead. */
			json_hosted_url?: string | null;
			/** Deduplicated list of relevant links found across multiple searches. Each link may include `markdown_content` and/or `html_content` when scrape_options was provided. */
			links?: Array<OlostepSearchSearchLink> | null;
			/** Profiles found by a `people` search, each with its `linkedin_url`. Present instead of `links`. */
			people?: Array<Record<string, OlostepJsonValue>> | null;
			/** Companies found by a `companies` search, each with its `linkedin_url`. Present instead of `links`. */
			companies?: Array<Record<string, OlostepJsonValue>> | null;
			/** The filters a `people` or `companies` search ran with: those read from `query`, overridden by `category.parameters`. Numbers are returned as sent. */
			parameters?: {
				name?: string | null;
				job_title?: string | null;
				location?: string | null;
				years_of_experience?: number | null;
				current_employer?: string | null;
				size?: number | null;
				revenue_usd?: number | null;
			} | null;
			/** True when inline per-link content exceeded the 9MB safety cap. When true, content fields are nulled in the response — use json_hosted_url to fetch the full payload. */
			size_exceeded?: boolean | null;
			/** Same value as the top-level credits_consumed. */
			credits_consumed?: number | null;
		} | null;
	};
	'searches.get': {
		/** Retention applied to this search's stored files. */
		storage?: {
			/** The retention in effect. 7d when storage was omitted on create. */
			expires_in?: string | null;
		} | null;
		id?: string | null;
		object?: string | null;
		created?: number | null;
		metadata?: Record<string, OlostepJsonValue> | null;
		/** The query stored for this search. `"[redacted]"` when the search was created with `zero_data_retention`. */
		query?: string | null;
		/** Total credits consumed by the original search request (15 base credits + sum of per-page scrape credits, if scrape_options was used). */
		credits_consumed?: number | null;
		result?: {
			/** Stringified JSON of the stored search result. Null when `json_hosted_url` is set. Also null for a search created with `zero_data_retention`, because the result was not stored. */
			json_content?: string | null;
			/** URL of the stored JSON file. Null when the result was not stored, including a search created with `zero_data_retention`. */
			json_hosted_url?: string | null;
			links?: Array<OlostepSearchSearchLink> | null;
			/** Profiles found by a `people` search, each with its `linkedin_url`. Present instead of `links`. */
			people?: Array<Record<string, OlostepJsonValue>> | null;
			/** Companies found by a `companies` search, each with its `linkedin_url`. Present instead of `links`. */
			companies?: Array<Record<string, OlostepJsonValue>> | null;
			/** The filters a `people` or `companies` search ran with: those read from `query`, overridden by `category.parameters`. Numbers are returned as sent. */
			parameters?: {
				name?: string | null;
				job_title?: string | null;
				location?: string | null;
				years_of_experience?: number | null;
				current_employer?: string | null;
				size?: number | null;
				revenue_usd?: number | null;
			} | null;
			/** True when the inline per-link markdown_content / html_content payload exceeded the 9MB safety cap. When true, those fields are nulled in the response — fetch json_hosted_url to download the full payload from S3. */
			size_exceeded?: boolean | null;
			/** Same value as the top-level credits_consumed, repeated inside result for symmetry with /v1/scrapes. */
			credits_consumed?: number | null;
		} | null;
	};
};
