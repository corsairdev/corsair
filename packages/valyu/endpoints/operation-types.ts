// Generated from Valyu's OpenAPI spec (https://docs.valyu.ai/api-reference/openapi.json,
// fetched 2026-12-08); valyu-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type ValyuJsonValue =
	| null
	| boolean
	| number
	| string
	| ValyuJsonValue[]
	| { [key: string]: ValyuJsonValue | undefined };

export const VALYU_OPERATION_IDS = [
	'batches.addTasks',
	'batches.cancel',
	'batches.create',
	'batches.get',
	'batches.list',
	'batches.listTasks',
	'contents.extract',
	'contents.getJob',
	'datasources.list',
	'datasources.listCategories',
	'datasources.search',
	'deepResearch.addInstruction',
	'deepResearch.cancel',
	'deepResearch.create',
	'deepResearch.delete',
	'deepResearch.edits.create',
	'deepResearch.edits.get',
	'deepResearch.edits.list',
	'deepResearch.get',
	'deepResearch.getSharing',
	'deepResearch.list',
	'deepResearch.respond',
	'deepResearch.setPublic',
	'deepResearch.share',
	'deepResearch.versions.list',
	'deepResearch.versions.restore',
	'search.run',
	'workflows.create',
	'workflows.delete',
	'workflows.get',
	'workflows.getVersion',
	'workflows.list',
	'workflows.listVersions',
	'workflows.preview',
	'workflows.update',
] as const;

export type ValyuOperationId = (typeof VALYU_OPERATION_IDS)[number];

/** A task to add to a batch. */
export type ValyuBatchTaskInputInput = {
	/** The research query. Use `query` (preferred) or `input` (deprecated). */
	query: string;
	/** **Deprecated.** Use `query` instead. */
	input?: string;
	/** User-provided task identifier within the batch for your own tracking. */
	id?: string;
	/** **Deprecated.** Use `research_strategy` instead. */
	strategy?: string;
	/** Natural language strategy to guide the research phase for this task. */
	research_strategy?: string;
	/** Natural language instructions for the output format of this task. */
	report_format?: string;
	/** URLs to include in research context. */
	urls?: Array<string>;
	/** Arbitrary metadata for this task. */
	metadata?: Record<string, string | number | boolean>;
};

/** Optional pointer to a passage or section in the report. */
export type ValyuDeepResearchEditFocusInput = {
	/** Start UTF-16 offset into the `output` markdown of `base_version`. Must be given together with `end_char`, with `end_char > start_char`. */
	start_char?: number;
	/** End UTF-16 offset into the `output` markdown of `base_version`. Must be given together with `start_char`, with `end_char > start_char`. */
	end_char?: number;
	/** Highlighted text to focus on. Offsets are trusted when `text` matches; otherwise `text` is searched for and narrowed by `prefix`, `suffix`, `section`, and the offset hint. */
	text?: string;
	/** Text immediately before the passage to disambiguate matches. */
	prefix?: string;
	/** Text immediately after the passage to disambiguate matches. */
	suffix?: string;
	/** Section heading. Sent alone, focuses that whole section. */
	section?: string;
	/** `prefer` points the editor at the focused region (default). `strict` rejects changes outside the focus. */
	scope?: 'prefer' | 'strict';
};

/** What to edit: the written report (`{"kind": "report"}`, default) or a specific deliverable file (`{"kind": "deliverable", "deliverable_id": "f_01"}`). */
export type ValyuDeepResearchEditTargetInput =
	| {
			/** Edit the written markdown report. */
			kind: 'report';
	  }
	| {
			/** Edit one of the task's generated deliverable files. */
			kind: 'deliverable';
			/** Deliverable ID from the task's `deliverables` list (for example `f_01`, `f_02`). */
			deliverable_id: string;
	  };

/** A file to include in the research task. */
export type ValyuFileAttachmentInput = {
	/** File content as a data URL. Format: `data:<mediaType>;base64,<base64data>`. */
	data: string;
	/** Original filename. */
	filename: string;
	/** MIME type of the file. */
	mediaType: string;
	/** Optional context about the file to guide the research agent. Maximum 50,000 characters per file and 100,000 characters combined across all files. */
	context?: string;
};

/** Response shape for the `outline_review` checkpoint. Approve the outline, describe changes in text, send an edited `write_plan`, or combine these. Send `approved`, `write_plan`, or both. If the edited `write_plan` is not valid (for example, a section has no evidence), the task uses the proposed… */
export type ValyuHitlOutlineReviewResponseInput = {
	/** Whether to approve the outline as shown. Required unless you send `write_plan`. */
	approved?: boolean;
	/** Written changes to the outline. The report follows the outline and then applies these changes. Maximum 8,000 characters. */
	modifications?: string;
	write_plan?: ValyuHitlWritePlanInput;
};

/** Response shape for the `plan_review` checkpoint. Approve the plan or request modifications. */
export type ValyuHitlPlanReviewResponseInput = {
	/** Whether to approve the plan. */
	approved: boolean;
	/** Free-text guidance for the model. Only used when `approved` is `false`. */
	modifications?: string;
};

/** Response shape for the `planning_questions` checkpoint. Provide answers to each clarifying question. */
export type ValyuHitlPlanningQuestionsResponseInput = {
	/** Answers to each question. */
	answers: Array<{
		/** The original question text. */
		question: string;
		/** Your answer. */
		answer: string;
	}>;
};

/** Response shape for the `source_review` checkpoint. Specify which domains to include or exclude. Domains not listed in either array fall back to the AI recommendation. */
export type ValyuHitlSourceReviewResponseInput = {
	/** Domains to include. Pass empty `[]` to accept all AI recommendations. */
	included_domains: Array<string>;
	/** Domains to exclude. Pass empty `[]` to not exclude any. */
	excluded_domains: Array<string>;
};

/** The outline as an object that you can edit and send back in the `write_plan` field of the `outline_review` response. Copy the object from the review data and change it. The `nodes` values in each section are identifiers that you must copy from the review data. */
export type ValyuHitlWritePlanInput = {
	/** The sections of the report, in order. At least one section. */
	sections: Array<{
		/** The section heading. */
		title: string;
		/** The research topics that supply evidence for the section. At least one. Copy the values from the review data. */
		nodes: Array<string>;
		/** Relative importance of the section, from 1 to 5. */
		weight: number;
		/** How deep the section goes. */
		depth: 'brief' | 'standard' | 'deep';
		/** One sentence on what the section covers. Maximum 400 characters. */
		description?: string;
		/** The planned length of the section. */
		estimated_length?: 'short' | 'medium' | 'long';
		/** Documents that the section must cite. Copy the identifiers from the review data. */
		must_cite?: Array<string>;
	}>;
	/** Documents to leave out of the report, with the reason. Send `[]` to exclude none. */
	exclude: Array<{
		/** The document identifier. */
		id: string;
		/** Why the document is left out. */
		reason: string;
	}>;
	/** Questions that the research could not settle. The report states them. Send `[]` if there are none. */
	open_questions: Array<string>;
};

/** MCP (Model Context Protocol) server configuration for tool access during research. */
export type ValyuMCPServerConfigInput = {
	/** HTTP/HTTPS URL of the MCP server. */
	url: string;
	/** Display name for the MCP server. */
	name?: string;
	/** Prefix for tool names. Defaults to the server hostname. */
	tool_prefix?: string;
	/** Authentication configuration. */
	auth?: {
		/** Authentication type. */
		type?: 'bearer' | 'header' | 'none';
		/** Bearer token (when `type` is `"bearer"`). */
		token?: string;
		/** Custom headers (when `type` is `"header"`). */
		headers?: Record<string, string>;
	};
	/** Whitelist of tool names to expose. If omitted, all tools are available. */
	allowed_tools?: Array<string>;
};

/** Search configuration for DeepResearch tasks. */
export type ValyuSearchConfigInput = {
	/** Controls which data sources are searched. */
	search_type?: 'all' | 'web' | 'proprietary';
	/** Sources to include. Max 20 items. */
	included_sources?: Array<string>;
	/** Sources to exclude. Max 20 items. */
	excluded_sources?: Array<string>;
	/** Bias values for specific sources to influence ranking (-5 to +5). Applied to every search call during research. */
	source_biases?: Record<string, number>;
	/** Country code for geo-targeted search. */
	country_code?:
		| 'ALL'
		| 'AR'
		| 'AU'
		| 'AT'
		| 'BE'
		| 'BR'
		| 'CA'
		| 'CL'
		| 'DK'
		| 'FI'
		| 'FR'
		| 'DE'
		| 'HK'
		| 'IN'
		| 'ID'
		| 'IT'
		| 'JP'
		| 'KR'
		| 'MY'
		| 'MX'
		| 'NL'
		| 'NZ'
		| 'NO'
		| 'CN'
		| 'PL'
		| 'PT'
		| 'PH'
		| 'RU'
		| 'SA'
		| 'ZA'
		| 'ES'
		| 'SE'
		| 'CH'
		| 'TW'
		| 'TR'
		| 'GB'
		| 'US';
	/** Filter results from this date. Format: `YYYY-MM-DD`. */
	start_date?: string;
	/** Filter results until this date. Format: `YYYY-MM-DD`. Must be >= `start_date`. */
	end_date?: string;
	/** With `end_date`, pins the run to that date for backtests: research is limited to sources published by that date, and searches prefer snapshots captured on or before it. Dates before 2026 return a 400. */
	historical_cache?: boolean;
	/** Snapshot policy for a backtest run (`reference_date`, or `end_date` with `historical_cache: true`). Applies to every web search, page read, screenshot and URL in the task. `prefer` uses a snapshot captured at or before the cutoff when one exists, and otherwise reads the live page, so a page can… */
	historical_cache_strict?: 'off' | 'prefer' | 'only';
	/** Pins the run to this date for backtests, as `historical_cache` does with `end_date`. Takes precedence over `end_date`. Format: `YYYY-MM-DD` or an ISO-8601 datetime. Dates before 2026 return a 400. */
	reference_date?: string;
};

/** A deliverable file the workflow produces. */
export type ValyuWorkflowDeliverableInput = {
	/** File format for the deliverable. */
	type: 'csv' | 'xlsx' | 'pptx' | 'docx' | 'pdf';
	/** What the deliverable should contain. */
	description: string;
};

/** Recommended DeepResearch mode for a workflow. Maps directly to the DeepResearch `mode` parameter. */
export type ValyuWorkflowModeInput = 'fast' | 'standard' | 'heavy' | 'max';

/** Output formats the workflow produces. Items are the strings `"markdown"`, `"pdf"`, or `"toon"`, and/or a single JSON Schema object for structured output. Rules: at most one JSON Schema object; a JSON Schema object cannot be combined with `"markdown"` or `"pdf"`; `"toon"` requires a JSON Schema… */
export type ValyuWorkflowOutputFormatsInput = Array<
	'markdown' | 'pdf' | 'toon' | Record<string, ValyuJsonValue>
>;

/** Optional tools the workflow's research agent may use. */
export type ValyuWorkflowToolsInput = {
	/** Enable code execution in a sandboxed environment. */
	code_execution?: boolean;
	/** Enable visual screenshot capture of web pages. */
	screenshots?: boolean;
	/** Enable autonomous browser sessions. */
	browser_use?: boolean;
	/** Enable chart and graph generation in the report. */
	charts?: boolean;
};

/** A typed variable referenced by `{key}` placeholders in the workflow prompt template. */
export type ValyuWorkflowVariableInput = {
	/** Unique key for the variable. Used as the `{key}` placeholder in the template and as the field name in `workflow_params`. */
	key: string;
	/** Human-readable label for the variable. */
	label: string;
	type?: ValyuWorkflowVariableTypeInput;
	/** Whether a value must be supplied for this variable. */
	required?: boolean;
	/** Placeholder text shown in the input field. */
	placeholder?: string;
	/** Help text explaining what to enter. */
	help?: string;
	/** Example values for the variable. */
	examples?: Array<string>;
	/** Validation rules applied to the variable's value. */
	validation?: {
		/** Minimum string length. */
		min_length?: number;
		/** Maximum string length. */
		max_length?: number;
		/** Regular expression the value must match. */
		pattern?: string;
		/** Allowed values when `type` is `enum`. */
		enum?: Array<string>;
	};
};

/** Input type for a workflow template variable. Controls how the variable is rendered and validated. */
export type ValyuWorkflowVariableTypeInput =
	| 'text'
	| 'textarea'
	| 'number'
	| 'date'
	| 'enum';

/** A workflow version body. Supplied as `version` when creating a workflow or publishing a new version on update. */
export type ValyuWorkflowVersionInputInput = {
	/** Prompt template with `{key}` placeholders. Up to 64 KB. */
	prompt: string;
	/** Research strategy. Maps to DeepResearch `research_strategy`. Up to 64 KB. */
	strategy: string;
	/** Report format instructions. Maps to DeepResearch `report_format`. Up to 64 KB. */
	report_format: string;
	/** Typed template variables. Up to 50. */
	variables?: Array<ValyuWorkflowVariableInput>;
	/** Deliverables produced by the workflow. Up to 20. */
	deliverables?: Array<ValyuWorkflowDeliverableInput>;
	tools?: ValyuWorkflowToolsInput;
	recommended_mode?: ValyuWorkflowModeInput;
	estimated_time?: string;
	output_formats?: ValyuWorkflowOutputFormatsInput;
	/** Notes describing what changed. Required when publishing a new version on update. */
	changelog?: string;
};

export type ValyuAddBatchTasksResponse = {
	/** ID of the batch. */
	batch_id?: string | null;
	/** Number of tasks added. */
	added?: number | null;
	/** Created tasks with their assigned IDs. */
	tasks?: Array<{
		/** User-provided task ID. */
		task_id?: string | null;
		/** System-generated task UUID. */
		deepresearch_id?: string | null;
		status?: string | null;
	}> | null;
	counts?: ValyuBatchCounts | null;
};

/** Task count breakdown for a batch. */
export type ValyuBatchCounts = {
	/** Total number of tasks in the batch. */
	total?: number | null;
	/** Tasks waiting to start. */
	queued?: number | null;
	/** Tasks currently executing. */
	running?: number | null;
	/** Tasks that finished successfully. */
	completed?: number | null;
	/** Tasks that encountered errors. */
	failed?: number | null;
	/** Tasks that were cancelled. */
	cancelled?: number | null;
};

/** Batch status and metadata. */
export type ValyuBatchResponse = {
	/** Unique batch identifier. */
	batch_id?: string | null;
	/** Batch lifecycle status. - `open` - Batch created, accepting tasks - `processing` - Tasks are running - `completed` - All tasks finished successfully - `completed_with_errors` - All tasks finished, some failed - `cancelled` - Batch was cancelled */
	status?: string | null;
	/** Research mode for all tasks in this batch. */
	mode?: string | null;
	/** ISO 8601 timestamp of batch creation. */
	created_at?: string | null;
	/** Human-readable name for the batch. */
	name?: string | null;
	/** Output formats configured for all tasks. */
	output_formats?: Array<string | Record<string, ValyuJsonValue>> | null;
	/** Shared search configuration. */
	search_params?: Record<string, ValyuJsonValue> | null;
	counts?: ValyuBatchCounts | null;
	/** Aggregated cost across all tasks. */
	cost?: number | null;
	/** ISO 8601 timestamp. Present when batch is completed. */
	completed_at?: string | null;
	/** HMAC-SHA256 secret. Only present on creation when `webhook_url` was provided. */
	webhook_secret?: string | null;
};

/** A task within a batch. When `include_output=true` is passed to batches.listTasks, additional fields (output_type, output, sources, images, pdf_url, deliverables, error, cost) are included. */
export type ValyuBatchTask = {
	/** User-provided task ID within the batch. */
	task_id?: string | null;
	/** Unique ID for the research task. */
	deepresearch_id?: string | null;
	/** Current task status. */
	status?: string | null;
	/** The research query for this task. */
	query?: string | null;
	/** ISO 8601 timestamp of task creation. */
	created_at?: string | null;
	/** ISO 8601 timestamp of task completion. Only present when task is done. */
	completed_at?: string | null;
	/** Format of the output. Only present when `include_output=true` and task is completed. */
	output_type?: string | null;
	/** Research output. Markdown string, parsed JSON object, or null. Only present when `include_output=true`. */
	output?: ValyuJsonValue | null;
	/** Sources cited in the research output. Only present when `include_output=true` and task is completed. */
	sources?: Array<Record<string, ValyuJsonValue>> | null;
	/** Charts and images generated during research. Only present when `include_output=true` and task produced images. */
	images?: Array<Record<string, ValyuJsonValue>> | null;
	/** URL to the PDF version of the report. Only present when `include_output=true` and PDF output was requested. */
	pdf_url?: string | null;
	/** Generated deliverables (XLSX, PPTX, DOCX). Only present when `include_output=true` and deliverables were produced. */
	deliverables?: Array<Record<string, ValyuJsonValue>> | null;
	/** Error message. Only present when `include_output=true` for failed tasks. */
	error?: string | null;
	/** Cost of this task. Only present when `include_output=true`. */
	cost?: number | null;
};

export type ValyuBatchTaskListResponse = {
	/** ID of the batch these tasks belong to. */
	batch_id?: string | null;
	/** Array of tasks in the batch. */
	tasks?: Array<ValyuBatchTask> | null;
	/** Pagination metadata. */
	pagination?: {
		/** Number of tasks returned. */
		count?: number | null;
		/** Cursor for the next page. Pass as `last_key` query parameter. `null` if no more results. */
		last_key?: string | null;
		has_more?: boolean | null;
	} | null;
};

export type ValyuCancelBatchResponse = {
	/** ID of the cancelled batch. */
	batch_id?: string | null;
	/** Batch status after cancellation. */
	status?: string | null;
	/** Number of tasks cancelled. */
	cancelled_count?: number | null;
	/** Name of the batch. */
	name?: string | null;
	/** Research mode of the batch. */
	mode?: string | null;
	counts?: ValyuBatchCounts | null;
	/** Cost across the tasks of the batch. */
	cost?: number | null;
	/** ISO 8601 timestamp of batch creation. */
	created_at?: string | null;
	/** ISO 8601 timestamp. Present when the batch has finished. */
	completed_at?: string | null;
	/** Output formats of the batch. */
	output_formats?: Array<string | Record<string, ValyuJsonValue>> | null;
	/** Whether the results of the batch are ready. */
	results_ready?: boolean | null;
	/** Shared settings that the tasks of the batch use. */
	task_defaults?: Record<string, ValyuJsonValue> | null;
};

/** Extracted content from a single URL. */
export type ValyuContentResult = {
	/** The URL that was processed. */
	url?: string | null;
	/** Processing status for this URL. `not_found` means that the page is a not-found page (a 404 with no real content). Only `success` results are charged. */
	status?: string | null;
	/** Page title. Present when `status` is `"success"`. */
	title?: string | null;
	/** Extracted content. Markdown string when `data_type` is `"unstructured"`, JSON object when `data_type` is `"structured"`. Present when `status` is `"success"`. */
	content?: (string | Record<string, ValyuJsonValue>) | null;
	/** Meta description of the page. */
	description?: string | null;
	/** `"web"` for web pages, or the dataset id for academic papers served from Valyu's processed index (e.g. `valyu/valyu-arxiv`, `valyu/valyu-pubmed`, `valyu/valyu-biorxiv`, `valyu/valyu-medrxiv`, `valyu/valyu-chemrxiv`). */
	source?: string | null;
	/** Base extraction price for this URL (0.2 credits). Excludes AI processing for `summary` (0.4 credits more, 0.6 credits in total); use the response's `total_cost_dollars` for the amount charged. */
	price?: number | null;
	/** Character count of the `content` field. */
	length?: number | null;
	/** `"unstructured"` for text content, `"structured"` when JSON schema extraction succeeded. */
	data_type?: string | null;
	/** Classification of the content type. `"paper"` for academic papers served from the processed index. */
	source_type?: string | null;
	/** Publication date in `YYYY-MM-DD` format, or empty string if unknown. */
	publication_date?: string | null;
	/** How the page was served. `miss`: this request crawled the page. `hit`: a cached copy answered the request and was fresh for you. `stale`: the page cache served a copy older than 5 minutes for a request with no `max_age`, and the page is refreshed in the background. Papers served from the… */
	cache_state?: string | null;
	/** Time that the page copy was captured, in ISO 8601. For `miss` it is the crawl time. `null` when there is no page copy to date, for example a paper served from the processed index. Present when `status` is `"success"`. */
	crawled_at?: string | null;
	/** The page that Contents read, when the URL redirected to a different page. For example, a closed job posting can redirect to the careers page. Not present when there was no redirect. A change of scheme, host case, `www.`, trailing slash or fragment is not a different page. */
	final_url?: string | null;
	/** Present, and always `404`, only when the server answered 404 but the body is the real page. Such a result has `status` `"success"` and is charged like any other success. A not-found template page has `status` `"not_found"` and no `http_status`. */
	http_status?: number | null;
	/** Identifier for this result. The URL for web pages, or the bare paper id / DOI for academic papers (e.g. `2506.05440`, `10.26434/chemrxiv-2025-chn4j`). */
	id?: string | null;
	/** Image URLs found on the page, keyed by index. */
	image_url?: Record<string, string> | null;
	/** Screenshot URL. Present only when `screenshot` was enabled; omitted otherwise. */
	screenshot_url?: string | null;
	/** AI-generated summary or structured extraction result. Only present when `summary` was enabled in the request. */
	summary?: (string | Record<string, ValyuJsonValue>) | null;
	/** Whether AI processing succeeded. Only present when `summary` was enabled. */
	summary_success?: boolean | null;
	/** Metadata from structured data extraction. Only present when `data_type` is `"structured"`. */
	structured_metadata?: Record<string, ValyuJsonValue> | null;
	/** Human-readable failure reason. Only present when `status` is `"failed"` or `"not_found"`. For `not_found` it is `Page not found (404)`. Describes why extraction failed without exposing internal infrastructure. */
	error?: string | null;
	/** Paper DOI. Present for academic papers served from the processed index. */
	doi?: string | null;
	/** Paper authors. Present for academic papers served from the processed index. */
	authors?: Array<string> | null;
	/** Citation count. Present for academic papers served from the processed index. */
	citation_count?: number | null;
};

/** Response returned when async processing is initiated. */
export type ValyuContentsAsyncResponse = {
	/** Whether the async job was created successfully. */
	success?: boolean | null;
	/** Job identifier for polling status. */
	job_id?: string | null;
	/** Initial job status. */
	status?: string | null;
	/** Total number of URLs queued for processing. */
	urls_total?: number | null;
	/** Relative URL to poll for job status. */
	poll_url?: string | null;
	/** Transaction ID. */
	tx_id?: string | null;
	/** HMAC-SHA256 secret for verifying webhook payloads. Only present when `webhook_url` was provided. */
	webhook_secret?: string | null;
};

/** Async job status and results. */
export type ValyuContentsJobResponse = {
	/** Whether the request succeeded. */
	success?: boolean | null;
	/** Unique identifier for the async job. */
	job_id?: string | null;
	/** Current job status. - `pending` - Job created, not yet started - `processing` - URLs are being processed - `completed` - All URLs processed successfully - `partial` - Processing finished with some failures - `failed` - All URLs failed. The response still lists every URL in `results`, each with… */
	status?: string | null;
	/** Total number of URLs to process. */
	urls_total?: number | null;
	/** Number of URLs successfully processed so far. */
	urls_processed?: number | null;
	/** Number of URLs that failed processing. */
	urls_failed?: number | null;
	/** Job creation time as Unix timestamp in milliseconds. */
	created_at?: number | null;
	/** Last update time as Unix timestamp in milliseconds. */
	updated_at?: number | null;
	/** Current batch being processed. Only present when `status` is `"processing"`. */
	current_batch?: number | null;
	/** Total number of batches. Only present when `status` is `"processing"`. */
	total_batches?: number | null;
	/** One result for each URL, each with its own `status` and, if the URL did not succeed, an `error`. Present when `status` is `"completed"`, `"partial"` or `"failed"`. A not-found page (a 404 with no real content) is a row with `status` `"not_found"`, not a missing row. */
	results?: Array<ValyuContentResult> | null;
	/** Total cost. Present when the job is finished (`completed`, `partial` or `failed`). It is 0 when no URL succeeded. */
	actual_cost_dollars?: number | null;
	/** Job-level error message. Can be absent on a `failed` or `partial` job when every failure is per-URL. Read the `error` of each result for the reason. */
	error?: string | null;
};

/** Synchronous content extraction response. */
export type ValyuContentsResponse = {
	/** Whether the extraction completed successfully. */
	success?: boolean | null;
	/** Error message if some URLs failed. `null` on complete success. */
	error?: string | null;
	/** Transaction ID for tracking. */
	tx_id?: string | null;
	/** Number of deduplicated URLs submitted. */
	urls_requested?: number | null;
	/** Number of URLs successfully processed. */
	urls_processed?: number | null;
	/** Number of URLs that failed processing. */
	urls_failed?: number | null;
	/** Extraction results for each URL. */
	results?: Array<ValyuContentResult> | null;
	/** Total amount charged, including AI processing (0.4 credits on top of the 0.2 credit base, 0.6 credits in total per URL). Only successfully extracted URLs are charged. */
	total_cost_dollars?: number | null;
	/** Sum of all result content lengths. */
	total_characters?: number | null;
};

/** A data source available through Valyu's search API. */
export type ValyuDatasource = {
	/** Unique datasource identifier. */
	id?: string | null;
	/** Display name of the datasource. */
	name?: string | null;
	/** What data this source provides. */
	description?: string | null;
	/** Category classification. The live list is returned by datasources.listCategories. */
	category?: string | null;
	/** Content type (e.g. paper, data, report). */
	type?: string | null;
	/** Subject areas covered by this datasource. */
	topics?: Array<string> | null;
	/** Languages supported by this datasource. */
	languages?: Array<string> | null;
	/** Source provider or origin of the datasource. */
	source?: string | null;
	/** Data modalities available (e.g. text, images, tabular). */
	modality?: Array<string> | null;
	/** Example queries optimized for few-shot prompting. */
	example_queries?: Array<string> | null;
	/** Cost information for this datasource. */
	pricing?: {
		/** Price per 1,000 results returned from this datasource. `0` means no price is configured, not that the source is free. */
		cpm?: number | null;
	} | null;
	/** The cheapest plan that includes this dataset. `null` when the dataset is licensed separately; contact us for access. */
	required_plan?: {
		/** Plan ID: `tier_0` Pay-as-you-go, `tier_1` Ridiculously Cheap, `tier_2` Comfortably Pro, `tier_3` Serious Business. */
		id?: string | null;
		name?: string | null;
		price?: string | null;
	} | null;
	/** Products this datasource can be used in. A datasource without `search` can't be queried through Search; one listing only `deepresearch` is available only through DeepResearch. */
	access_modes?: Array<string> | null;
	/** JSON Schema describing the response format for results from this source. */
	response_schema?: Record<string, ValyuJsonValue> | null;
	/** How often the data is updated (Realtime, Daily, Monthly). */
	update_frequency?: string | null;
	/** Approximate number of records or documents. */
	size?: number | null;
	/** Temporal coverage of the data. */
	coverage?: {
		/** Earliest data available. */
		start_date?: string | null;
		/** Latest data available. `null` if continuously updated. */
		end_date?: string | null;
	} | null;
	/** Geographic coverage information, if available. */
	geography?: Record<string, ValyuJsonValue> | null;
	/** Search capabilities supported by this datasource. */
	capabilities?: Record<string, ValyuJsonValue> | null;
	/** Data provider information. */
	data_source?: {
		provider?: string | null;
		license?: string | null;
	} | null;
};

export type ValyuDatasourceCategoriesResponse = {
	/** Whether the request succeeded. */
	success?: boolean | null;
	/** Array of available datasource categories. */
	categories?: Array<ValyuDatasourceCategory> | null;
};

/** A category of data sources. */
export type ValyuDatasourceCategory = {
	/** Unique category identifier. */
	id?: string | null;
	/** Display name of the category. */
	name?: string | null;
	/** What this category covers. */
	description?: string | null;
	/** Number of datasets in this category. */
	dataset_count?: number | null;
};

export type ValyuDatasourceSearchResponse = {
	success?: boolean | null;
	/** The query as interpreted. */
	query?: string | null;
	/** `semantic` when embedding-based ranking was used; `lexical` when the full-text fallback served the request. */
	search_mode?: string | null;
	total_count?: number | null;
	results?: Array<
		ValyuDatasource & {
			/** Ranking score, best-first. */
			relevance_score?: number | null;
		}
	> | null;
};

export type ValyuDatasourcesResponse = {
	/** Whether the request succeeded. */
	success?: boolean | null;
	/** List of available datasources. */
	datasources?: Array<ValyuDatasource> | null;
	/** Total number of datasources returned. */
	total_count?: number | null;
	/** Summary of categories with counts. */
	categories?: Record<
		string,
		{
			name?: string | null;
			count?: number | null;
		}
	> | null;
};

export type ValyuDeepResearchCancelResponse = {
	/** Whether the operation succeeded. */
	success?: boolean | null;
	/** Human-readable status message. */
	message?: string | null;
	/** ID of the affected task. */
	deepresearch_id?: string | null;
};

/** Response after creating a DeepResearch task. */
export type ValyuDeepResearchCreateResponse = {
	/** Unique identifier for the research task. */
	deepresearch_id?: string | null;
	/** Initial task status. `"running"` if started immediately, `"queued"` if waiting for capacity. */
	status?: string | null;
	/** Research mode used for this task. */
	mode?: string | null;
	/** ISO 8601 timestamp of task creation. */
	created_at?: string | null;
	/** Metadata attached to the task. */
	metadata?: Record<string, ValyuJsonValue> | null;
	/** Whether the task is publicly accessible. */
	public?: boolean | null;
	/** HMAC-SHA256 secret for verifying webhook payloads. Only present when `webhook_url` was provided. */
	webhook_secret?: string | null;
	/** Status message. Present when task is queued. */
	message?: string | null;
	/** Problems with the request, for example named datasets outside your plan, a tool the mode doesn't have, a `cover_art` that cannot be used, or `share_with_not_applied` when sharing could not be applied after the task was created. The task still runs. Each entry is an object with `type`, `message`… */
	warnings?: Array<ValyuWarning> | null;
	sharing?: ValyuDeepResearchSharing | null;
};

export type ValyuDeepResearchDeleteResponse = {
	/** Whether the operation succeeded. */
	success?: boolean | null;
	/** Human-readable status message. */
	message?: string | null;
	/** ID of the affected task. */
	deepresearch_id?: string | null;
};

/** A generated deliverable file from a DeepResearch task. */
export type ValyuDeepResearchDeliverableResult = {
	/** Unique deliverable identifier. */
	id?: string | null;
	/** Original deliverable request description. */
	request?: string | null;
	/** Deliverable file type. */
	type?: string | null;
	/** Generation status. */
	status?: string | null;
	/** Generated filename or title. */
	title?: string | null;
	/** Description of the deliverable content. */
	description?: string | null;
	/** Token-signed URL to download the file. */
	url?: string | null;
	/** S3 storage key. */
	s3_key?: string | null;
	/** Number of rows. Only present for CSV/XLSX. */
	row_count?: number | null;
	/** Number of columns. Only present for CSV/XLSX. */
	column_count?: number | null;
	/** Error message. Only present when `status` is `"failed"`. */
	error?: string | null;
	/** Unix timestamp (milliseconds) of creation. */
	created_at?: number | null;
};

/** Accepted edit returned with HTTP `202` while the edit is running. */
export type ValyuDeepResearchEditAcceptedResponse = {
	/** Unique identifier for this edit. */
	edit_id?: string | null;
	/** DeepResearch task ID. */
	deepresearch_id?: string | null;
	/** Current edit status. */
	status?: string | null;
	target?: ValyuDeepResearchEditTarget | null;
	/** Version number the edit was started against. */
	base_version?: number | null;
	/** Focus supplied in the edit request, if any. */
	focus?: ValyuDeepResearchEditFocus | null;
	/** ISO 8601 timestamp when the edit was created. */
	created_at?: string | null;
	/** Suggested polling delay in seconds. */
	retry_after_seconds?: number | null;
};

/** Reason an edit finished with status `declined`. */
export type ValyuDeepResearchEditDecline = {
	/** Machine-readable decline code. */
	code?: string | null;
	/** Human-readable explanation of why the edit was declined. */
	message?: string | null;
	/** Suggested next step for the caller or user. */
	suggestion?: string | null;
};

/** Failure details when an edit finishes with status `failed`. */
export type ValyuDeepResearchEditError = {
	/** Stable error code, such as `edit.interrupted` when interrupted by a restart. */
	code?: string | null;
	/** Human-readable failure detail. */
	message?: string | null;
	/** Whether submitting the edit again may succeed. */
	retryable?: boolean | null;
};

/** Optional pointer to a passage or section in the report. */
export type ValyuDeepResearchEditFocus = {
	/** Start UTF-16 offset into the `output` markdown of `base_version`. Must be given together with `end_char`, with `end_char > start_char`. */
	start_char?: number | null;
	/** End UTF-16 offset into the `output` markdown of `base_version`. Must be given together with `start_char`, with `end_char > start_char`. */
	end_char?: number | null;
	/** Highlighted text to focus on. Offsets are trusted when `text` matches; otherwise `text` is searched for and narrowed by `prefix`, `suffix`, `section`, and the offset hint. */
	text?: string | null;
	/** Text immediately before the passage to disambiguate matches. */
	prefix?: string | null;
	/** Text immediately after the passage to disambiguate matches. */
	suffix?: string | null;
	/** Section heading. Sent alone, focuses that whole section. */
	section?: string | null;
	/** `prefer` points the editor at the focused region (default). `strict` rejects changes outside the focus. */
	scope?: string | null;
};

/** List of edits for a DeepResearch task. */
export type ValyuDeepResearchEditListResponse = {
	/** DeepResearch task ID. */
	deepresearch_id?: string | null;
	/** Edit records for the task. */
	edits?: Array<ValyuDeepResearchEditRecord> | null;
};

/** Full record of a DeepResearch edit. */
export type ValyuDeepResearchEditRecord = {
	/** Unique identifier for this edit. */
	edit_id?: string | null;
	/** DeepResearch task ID. */
	deepresearch_id?: string | null;
	/** Lifecycle status of the edit. */
	status?: string | null;
	target?: ValyuDeepResearchEditTarget | null;
	/** Version number the edit was applied against. */
	base_version?: number | null;
	/** New version number created when `status` is `applied`. */
	version?: number | null;
	/** Focus supplied in the edit request, if any. */
	focus?: ValyuDeepResearchEditFocus | null;
	/** ISO 8601 timestamp when the edit was created. */
	created_at?: string | null;
	/** Suggested polling delay in seconds while `status` is `running`. */
	retry_after_seconds?: number | null;
	/** Short summary of the result. */
	summary?: string | null;
	/** The changed blocks of lines, in order, at most 50. Each block gives the 1-based line in the base version's output (the version the edit started from) where it begins, and the whole lines removed and added, at most 40 of each. `stats` counts the full edit even when this list is cut short. */
	changes?: Array<{
		/** 1-based line in the base version's output where the change begins. */
		line?: number | null;
		/** Whole lines removed from the base version, in order. Empty for a pure insertion. */
		removed?: Array<string> | null;
		/** Whole lines that replace them in the new version, in order. Empty for a pure deletion. */
		added?: Array<string> | null;
	}> | null;
	/** Parts of the instruction that could not be applied. */
	unapplied?: Array<string | Record<string, ValyuJsonValue>> | null;
	/** Metrics for the edit (such as replacement count and characters changed). */
	stats?: Record<string, ValyuJsonValue> | null;
	/** Warnings produced by the edit, such as `deliverables_stale` when a report edit runs on a task with deliverable files. */
	warnings?: Array<ValyuWarning> | null;
	/** Present when `status` is `declined`. */
	decline?: ValyuDeepResearchEditDecline | null;
	/** Present when `status` is `failed`. */
	error?: ValyuDeepResearchEditError | null;
	/** URL to the re-rendered PDF for the new version when the task has a PDF. */
	pdf_url?: string | null;
};

/** What to edit: the written report (`{"kind": "report"}`, default) or a specific deliverable file (`{"kind": "deliverable", "deliverable_id": "f_01"}`). */
export type ValyuDeepResearchEditTarget =
	| {
			/** Edit the written markdown report. */
			kind?: string | null;
	  }
	| {
			/** Edit one of the task's generated deliverable files. */
			kind?: string | null;
			/** Deliverable ID from the task's `deliverables` list (for example `f_01`, `f_02`). */
			deliverable_id?: string | null;
	  };

/** An image generated during research (chart, AI-generated, or screenshot). */
export type ValyuDeepResearchImage = {
	/** Unique image identifier. */
	image_id?: string | null;
	/** Type of image. */
	image_type?: string | null;
	/** Image title. */
	title?: string | null;
	/** Image description. */
	description?: string | null;
	/** URL to access the image. */
	image_url?: string | null;
	/** Unix timestamp (milliseconds) of image creation. */
	created_at?: number | null;
	/** Original web page URL. Only present when `image_type` is `"screenshot"`. */
	source_url?: string | null;
	/** Unix timestamp (milliseconds) when the screenshot was taken. Only present when `image_type` is `"screenshot"`. */
	captured_at?: number | null;
	/** Newer chart kind, for example `stacked` or `slope`. Only present when `image_type` is `"chart"`. Clients must accept values that they do not know. */
	chart_kind?: string | null;
	/** Chart type. Only present when `image_type` is `"chart"`. */
	chart_type?: string | null;
	/** X-axis label. Only present for chart images. */
	x_axis_label?: string | null;
	/** Y-axis label. Only present for chart images. */
	y_axis_label?: string | null;
	/** Chart data series. Only present when `image_type` is `"chart"`. */
	data_series?: Array<{
		/** Series name shown in the legend. */
		name?: string | null;
		data?: Array<{
			/** X-axis value (category or numeric). */
			x?: (string | number) | null;
			/** Y-axis value. */
			y?: number | null;
			/** End value for `timeline` charts (y = start epoch ms, y2 = end epoch ms). */
			y2?: number | null;
			/** Bubble size for `bubble` charts. */
			z?: number | null;
			/** Raw data points for `boxplot` charts (library computes quartiles). */
			values?: Array<number> | null;
		}> | null;
		/** Line style override for `line`/`area` charts. */
		line_style?: string | null;
	}> | null;
};

/** Summary of a DeepResearch task in list view. */
export type ValyuDeepResearchListItem = {
	/** Unique identifier for the research task. */
	deepresearch_id?: string | null;
	/** The original research query. */
	query?: string | null;
	/** Current task status. */
	status?: string | null;
	/** ISO 8601 timestamp of task creation. */
	created_at?: string | null;
	/** Whether the task results are publicly accessible. */
	public?: boolean | null;
};

/** One person or company domain the report is shared with. Each entry has either `email` or `domain`. */
export type ValyuDeepResearchShareEntry = {
	/** Email address of a person the report is shared with. */
	email?: string | null;
	/** Company domain the report is shared with, without the leading `@`. Covers anyone with a verified email at exactly this domain. */
	domain?: string | null;
	/** When the person or domain was added. */
	added_at?: string | null;
	/** When the person was last emailed a link. Absent if they were never emailed. Domains are never emailed. */
	notified_at?: string | null;
	/** When the person last opened the report. Absent if they haven't opened it. */
	last_viewed_at?: string | null;
};

/** Who a DeepResearch report is shared with. */
export type ValyuDeepResearchShareResponse = {
	/** ID of the task. */
	deepresearch_id?: string | null;
	/** Whether anyone with the link can open the report. Set with deepResearch.setPublic. Independent of `shared_with`. */
	public?: boolean | null;
	/** Link to the report. */
	share_url?: string | null;
	/** People and domains the report is shared with. */
	shared_with?: Array<ValyuDeepResearchShareEntry> | null;
};

/** Who a DeepResearch report is shared with after the change. */
export type ValyuDeepResearchShareUpdateResponse = {
	/** ID of the task. */
	deepresearch_id?: string | null;
	/** Whether anyone with the link can open the report. Set with deepResearch.setPublic. Independent of `shared_with`. */
	public?: boolean | null;
	/** Link to the report. */
	share_url?: string | null;
	/** People and domains the report is shared with. */
	shared_with?: Array<ValyuDeepResearchShareEntry> | null;
	/** Email addresses that were sent a link in this request. */
	notified?: Array<string> | null;
};

/** Who the report is shared with. Present when `share_with` was applied. */
export type ValyuDeepResearchSharing = {
	/** Link to the report. Viewers sign in to Valyu with an email the report is shared with. */
	share_url?: string | null;
	/** People and domains the report is shared with. */
	shared_with?: Array<ValyuDeepResearchShareEntry> | null;
	/** Email addresses that were sent a link to the report. */
	notified?: Array<string> | null;
};

/** A source used during research. */
export type ValyuDeepResearchSource = {
	/** Title of the source document. */
	title?: string | null;
	/** URL of the source. */
	url?: string | null;
	/** Relevant text excerpt from the source. */
	snippet?: string | null;
	/** Brief description or snippet from the source. */
	description?: string | null;
	/** Source identifier. */
	source?: string | null;
	/** Cost of accessing this source. */
	price?: number | null;
	/** DOI identifier (academic sources). */
	doi?: string | null;
	/** Word count of the source document. */
	word_count?: number | null;
	/** Optional URL fragment that, when appended to `url`, produces a deep-link to the cited passage on the source page. For HTML sources this is a Scroll-to-Text-Fragment directive (`#:~:text=...`); for PDF sources it uses PDF Open Parameters (`#page=N&search=...`). Build deep-links by concatenating… */
	fragment?: string | null;
	/** Passages from this source that support the citation. Present only when the source has them; computed results over Valyu data have none. Read it from the raw response: the released SDKs do not expose it yet. */
	locations?: Array<{
		/** The exact passage from the source. */
		excerpt?: string | null;
		/** Page number in the source document, when known. */
		page?: number | null;
		/** Which part of a long document the passage comes from, when the document was read in parts. */
		piece?: number | null;
	}> | null;
};

/** Full status and results of a DeepResearch task. */
export type ValyuDeepResearchStatusResponse = {
	/** Unique identifier for the research task. */
	deepresearch_id?: string | null;
	/** Short title for the task, when available. */
	title?: string | null;
	/** Current task status. - `queued` - Waiting for capacity - `running` - Research in progress - `awaiting_input` - HITL checkpoint active, waiting for user response - `paused` - HITL checkpoint timed out, state saved, respond anytime to resume (your balance must cover the task when it resumes) -… */
	status?: string | null;
	/** The original research query. */
	query?: string | null;
	/** Research mode used for this task. Deprecated for reading the true mode: it keeps only the older values. Use `research_mode`. */
	mode?: string | null;
	/** Output formats requested for this task. Deprecated for reading the true formats: it keeps only the older values. Use `research_output_formats`. */
	output_formats?: Array<string | Record<string, ValyuJsonValue>> | null;
	/** The research mode, present only when it is not one of the older values (for example `instant`). The response then leaves out `mode`. Read this field, and use `mode` when it is not present. */
	research_mode?: string | null;
	/** The output formats, present only when a format is not one of the older values (for example `structured_report`). The response then leaves out `output_formats`. Read this field, and use `output_formats` when it is not present. */
	research_output_formats?: Array<
		string | Record<string, ValyuJsonValue>
	> | null;
	/** ISO 8601 timestamp of task creation. */
	created_at?: string | null;
	/** Whether the task results are publicly accessible. */
	public?: boolean | null;
	/** Metadata you attached when creating the task (or the batch task). */
	metadata?: Record<string, ValyuJsonValue> | null;
	/** Batch ID if this task belongs to a batch. */
	batch_id?: string | null;
	/** User-provided task ID within a batch. */
	batch_task_id?: string | null;
	/** Research progress. Present when `status` is `"running"`. */
	progress?: {
		current_step?: number | null;
		total_steps?: number | null;
	} | null;
	/** Format of the output. Present when `status` is `"completed"`. */
	output_type?: string | null;
	/** Research output. Markdown string or JSON object depending on `output_type`. Present when `status` is `"completed"` (may be partial on `"failed"` or `"cancelled"`). */
	output?: (string | Record<string, ValyuJsonValue>) | null;
	/** Word count of the report, when available. */
	total_word_count?: number | null;
	/** Sources used during research. Present when `status` is `"completed"`, `"failed"`, or `"cancelled"`. */
	sources?: Array<ValyuDeepResearchSource> | null;
	/** Total cost billed for this task (base mode price + any tool surcharges). Failed tasks are not billed, even if this field is non-zero. */
	cost?: number | null;
	/** Itemized cost breakdown. Only present when the task has completed. */
	cost_breakdown?: {
		/** Base task price for the selected mode, e.g. `0.625` for `standard`. */
		task?: number | null;
		/** Screenshot surcharges (8 credits per successful capture). Omitted if 0. */
		screenshots?: number | null;
		/** Code execution surcharges (16 credits per successful run). Omitted if 0. */
		code_execution?: number | null;
		/** Browser use surcharges (48 credits per successful session). Omitted if 0. */
		browse?: number | null;
		/** Deliverable surcharges (55 credits per Excel, PowerPoint or Word file, 100 per HTML file, 15 per extra CSV or JSON file). PDF files are never charged. Omitted if 0. */
		deliverables?: number | null;
	} | null;
	/** Line-by-line cost of the task. Use this field as the source of cost detail. Only present when the task has completed. */
	cost_detail?: {
		/** Base task price. */
		base_usd?: number | null;
		/** One entry for each tool that has a charge or free units. */
		tools?: Array<{
			/** Stable identifier of the charged item. */
			item?: string | null;
			/** Human-readable name of the item. */
			label?: string | null;
			/** How the item is priced. */
			pricing?: string | null;
			/** The unit that is counted, for example a call or a page. */
			unit?: string | null;
			/** Units used. */
			units?: number | null;
			/** Units that are free. */
			free_units?: number | null;
			/** Units that are charged. */
			billed_units?: number | null;
			/** Price of one unit. */
			unit_price_usd?: number | null;
			/** Charge for the item. */
			usd?: number | null;
			/** Charge for the item in credits. */
			credits?: number | null;
		}> | null;
		/** One entry for each dataset that has a charge. Entries have the same fields as `tools`. */
		datasets?: Array<Record<string, ValyuJsonValue>> | null;
		/** Total charge. */
		total_usd?: number | null;
		/** Base task price in credits. */
		base_credits?: number | null;
		/** Total charge in credits. */
		total_credits?: number | null;
	} | null;
	/** Total cost of the task in credits. */
	cost_credits?: number | null;
	/** The same keys as `cost_breakdown`, with each value in credits. */
	cost_breakdown_credits?: Record<string, number> | null;
	/** Resolved tools configuration for this task. */
	tools?: {
		/** Code execution configuration. */
		code_execution?: {
			enabled?: boolean | null;
			max_calls?: number | null;
		} | null;
		/** Screenshots configuration. */
		screenshots?: {
			enabled?: boolean | null;
			max_calls?: number | null;
		} | null;
		/** Browser use configuration. */
		browser_use?: {
			enabled?: boolean | null;
			max_calls?: number | null;
		} | null;
		/** Chart generation configuration. */
		charts?: {
			enabled?: boolean | null;
			max_calls?: number | null;
		} | null;
	} | null;
	/** ISO 8601 timestamp of task completion. Present when `status` is `"completed"`. */
	completed_at?: string | null;
	/** URL to the generated PDF report. Present when `"pdf"` was in `output_formats`. */
	pdf_url?: string | null;
	/** Images generated during research (charts, AI-generated, screenshots). Present when `status` is `"completed"`. */
	images?: Array<ValyuDeepResearchImage> | null;
	/** Deliverables that you requested and the task has not produced yet. `deliverables` lists only completed and failed files. */
	pending_deliverables?: Array<Record<string, ValyuJsonValue>> | null;
	/** Generated deliverable files (CSV, Excel, PowerPoint, Word, PDF). Lists only completed and failed files. Present when deliverables were requested. */
	deliverables?: Array<ValyuDeepResearchDeliverableResult> | null;
	/** Conversation trace of the research agent. Present when `status` is `"running"` or `"completed"`. */
	messages?: Array<{
		role?: string | null;
		/** The message: a string, or a list of content parts, as the live API returns them (checked 2026-12-08): `text` parts with `text`, `tool-call` parts with `toolCallId`, `toolName` and `input`, and `tool-result` parts with `toolCallId`, `toolName` and `output`. */
		content?:
			| (
					| string
					| Array<{
							/** `text`, `tool-call` or `tool-result`. */
							type?: string | null;
							text?: string | null;
							toolCallId?: string | null;
							toolName?: string | null;
							/** The tool call arguments. */
							input?: ValyuJsonValue | null;
							/** What the tool returned. */
							output?: ValyuJsonValue | null;
					  }>
			  )
			| null;
	}> | null;
	/** Error message. Present when `status` is `"failed"`. Do not use it as your only error signal. Branch on `error_code`. */
	error?: string | null;
	/** Stable code for the failure. Present when `status` is `"failed"`, next to `error`. */
	error_code?: string | null;
	/** Problems with the request, and brand kit or cover art files that could not be used. Always present, `[]` when there are none. Each entry is an object with `type`, `message` and an optional `detail`, not a string. New warning types may be added at any time. Older tasks may hold plain strings;… */
	warnings?: Array<ValyuWarning | string> | null;
	/** HITL configuration. Present when HITL was enabled on task creation. */
	hitl_config?: {
		planning_questions?: boolean | null;
		plan_review?: boolean | null;
		source_review?: boolean | null;
		outline_review?: boolean | null;
	} | null;
	/** Current HITL checkpoint. Present when status is `awaiting_input` or `paused`. */
	interaction?: {
		/** Unique ID for this interaction. Pass this when responding. */
		interaction_id?: string | null;
		/** Checkpoint type. */
		type?: string | null;
		/** Checkpoint-specific data - shape depends on `type`. */
		data?:
			| (
					| ValyuHitlPlanningQuestionsData
					| ValyuHitlPlanReviewData
					| ValyuHitlSourceReviewData
					| ValyuHitlOutlineReviewData
			  )
			| null;
		/** Unix timestamp (ms) when the checkpoint fired. */
		created_at?: number | null;
		/** Timeout duration in milliseconds (default 300000 = 5 minutes). */
		timeout_ms?: number | null;
		/** Schema hint for the expected response shape. */
		expected_response?: Record<string, ValyuJsonValue> | null;
	} | null;
	/** History of completed HITL checkpoints. Present after any checkpoint completes. */
	hitl_history?: Array<{
		interaction_id?: string | null;
		type?: string | null;
		/** When the checkpoint fired (ms). */
		created_at?: number | null;
		/** When the user responded (ms). Absent if timed out. */
		responded_at?: number | null;
		/** True if timed out, false if user responded. */
		auto_continued?: boolean | null;
		/** The user's response. Absent if timed out. */
		response?: Record<string, ValyuJsonValue> | null;
	}> | null;
	/** Whether this completed task supports report editing (completed markdown reports). */
	editable?: boolean | null;
	/** Current head version number, or the requested version when `?version=N` is passed. */
	version?: number | null;
	/** Total number of versions created for this task. */
	version_count?: number | null;
	/** ISO 8601 timestamp of the latest applied edit or restore, when revised. */
	revised_at?: string | null;
	/** The edit currently running on this task, if any. */
	active_edit?: ValyuDeepResearchEditAcceptedResponse | null;
	/** Whether the returned snapshot is the current head version. Returned when reading a version via `?version=N`. */
	is_latest?: boolean | null;
};

export type ValyuDeepResearchTogglePublicResponse = {
	/** Whether the operation succeeded. */
	success?: boolean | null;
	/** Human-readable status message. */
	message?: string | null;
	/** ID of the affected task. */
	deepresearch_id?: string | null;
	/** The updated public visibility status. */
	public?: boolean | null;
};

export type ValyuDeepResearchUpdateResponse = {
	/** Whether the operation succeeded. */
	success?: boolean | null;
	/** Human-readable status message. */
	message?: string | null;
	/** ID of the affected task. */
	deepresearch_id?: string | null;
};

/** A single version entry in a task's version history. */
export type ValyuDeepResearchVersionItem = {
	/** Version number. */
	version?: number | null;
	/** How this version was created. */
	kind?: string | null;
	/** Target edited to create this version, when applicable. */
	target?: ValyuDeepResearchEditTarget | null;
	/** ISO 8601 timestamp when this version was created. */
	created_at?: string | null;
	/** Edit ID that created this version, when `kind` is `edit`. */
	edit_id?: string | null;
	/** Edit instruction that created this version, when `kind` is `edit`. */
	instruction?: string | null;
	/** Summary of changes in this version. */
	summary?: string | null;
	/** Edit statistics for this version, when available. */
	stats?: Record<string, ValyuJsonValue> | null;
	/** Whether this version is the current head. */
	is_head?: boolean | null;
	/** URL to the PDF for this version, when available. */
	pdf_url?: string | null;
};

/** Version history for a DeepResearch task. */
export type ValyuDeepResearchVersionListResponse = {
	/** DeepResearch task ID. */
	deepresearch_id?: string | null;
	/** Current head version number. */
	head?: number | null;
	/** All versions of the task. */
	versions?: Array<ValyuDeepResearchVersionItem> | null;
};

/** Result of restoring an earlier version as a new head. */
export type ValyuDeepResearchVersionRestoreResponse = {
	/** The newly created head version number. */
	version?: number | null;
	/** The historical version number that was restored. */
	restored_from?: number | null;
};

/** Interaction data for the `outline_review` checkpoint. Contains the proposed outline of the report. The report uses the approved sections as its main headings, in the same order. */
export type ValyuHitlOutlineReviewData = {
	/** The proposed outline as numbered lines. A short description of the section follows the title. */
	outline?: string | null;
	/** The sections of the outline, in report order. If the outline cannot be prepared, the array holds one section with the title `Report`. The task then writes the report as usual. */
	sections?: Array<{
		/** The section heading. */
		title?: string | null;
		/** One sentence on what the section covers. */
		description?: string | null;
		/** The planned length of the section. */
		estimated_length?: string | null;
		/** Relative importance of the section, from 1 to 5. */
		weight?: number | null;
		/** How deep the section goes. */
		depth?: string | null;
		/** The number of research topics that supply evidence for the section. */
		nodes?: number | null;
	}> | null;
	write_plan?: ValyuHitlWritePlan | null;
};

/** Interaction data for the `plan_review` checkpoint. Contains the research plan for user approval. */
export type ValyuHitlPlanReviewData = {
	/** The proposed research plan. */
	plan?: string | null;
	/** Estimated number of research steps. */
	estimated_steps?: number | null;
	/** Key areas the research will cover. */
	research_areas?: Array<string> | null;
};

/** Interaction data for the `planning_questions` checkpoint. Contains clarifying questions the agent wants answered before starting research. */
export type ValyuHitlPlanningQuestionsData = {
	/** List of clarifying questions. */
	questions?: Array<{
		/** The question text. */
		question?: string | null;
		/** Optional context explaining why this question matters. */
		context?: string | null;
	}> | null;
};

/** Interaction data for the `source_review` checkpoint. Contains sources grouped by domain for user filtering. */
export type ValyuHitlSourceReviewData = {
	/** Sources grouped by domain. */
	domains?: Array<{
		/** Domain name. */
		domain?: string | null;
		/** Number of sources from this domain. */
		source_count?: number | null;
		/** Average relevance score (0-1). */
		avg_relevance_score?: number | null;
		/** Individual sources from this domain. */
		sources?: Array<{
			source_id?: number | null;
			title?: string | null;
			url?: string | null;
			relevance_score?: number | null;
		}> | null;
		/** AI's recommendation for this domain. */
		ai_recommendation?: string | null;
	}> | null;
	/** Total number of sources across all domains. */
	total_sources?: number | null;
};

/** The outline as an object that you can edit and send back in the `write_plan` field of the `outline_review` response. Copy the object from the review data and change it. The `nodes` values in each section are identifiers that you must copy from the review data. */
export type ValyuHitlWritePlan = {
	/** The sections of the report, in order. At least one section. */
	sections?: Array<{
		/** The section heading. */
		title?: string | null;
		/** The research topics that supply evidence for the section. At least one. Copy the values from the review data. */
		nodes?: Array<string> | null;
		/** Relative importance of the section, from 1 to 5. */
		weight?: number | null;
		/** How deep the section goes. */
		depth?: string | null;
		/** One sentence on what the section covers. Maximum 400 characters. */
		description?: string | null;
		/** The planned length of the section. */
		estimated_length?: string | null;
		/** Documents that the section must cite. Copy the identifiers from the review data. */
		must_cite?: Array<string> | null;
	}> | null;
	/** Documents to leave out of the report, with the reason. Send `[]` to exclude none. */
	exclude?: Array<{
		/** The document identifier. */
		id?: string | null;
		/** Why the document is left out. */
		reason?: string | null;
	}> | null;
	/** Questions that the research could not settle. The report states them. Send `[]` if there are none. */
	open_questions?: Array<string> | null;
};

/** Search response containing results and metadata. */
export type ValyuSearchResponse = {
	/** Whether the search completed successfully. */
	success?: boolean | null;
	/** Error or warning message. May be non-empty even on successful responses if some sources had issues. */
	error?: string | null;
	/** Transaction ID for tracking and support. */
	tx_id?: string | null;
	/** The original query as submitted. */
	query?: string | null;
	/** Search results ordered by relevance. */
	results?: Array<ValyuSearchResult> | null;
	/** Count of results broken down by source type. */
	results_by_source?: {
		/** Number of web results. */
		web?: number | null;
		/** Number of proprietary results. */
		proprietary?: number | null;
	} | null;
	/** Total cost charged for this search. */
	total_deduction_dollars?: number | null;
	/** Sum of all result content lengths in characters. */
	total_characters?: number | null;
	/** What the search skipped or adjusted, for example named datasets outside your plan. Present only when there is something to say. New warning types may be added at any time. See [Warnings](https://docs.valyu.ai/api-reference/warnings). */
	warnings?: Array<ValyuWarning> | null;
	/** Receipt for a `scope_policy: "strict"` request. Present only for strict requests. It shows which datasets were dispatched and which returned rows. It does not certify full coverage: a dataset with no returned rows was not necessarily searched and found empty. */
	source_scope?: {
		/** Scope policy applied. */
		policy?: string | null;
		/** Datasets in scope after exclusions. */
		allowed_dataset_ids?: Array<string> | null;
		/** In-scope datasets the search was dispatched to. */
		selected_dataset_ids?: Array<string> | null;
		/** Datasets confirmed as fully searched. Currently always empty. */
		completed_dataset_ids?: Array<string> | null;
		/** Datasets that contributed at least one returned result. */
		returned_dataset_ids?: Array<string> | null;
		/** In-scope datasets that were not dispatched. */
		omitted_dataset_ids?: Array<string> | null;
		/** How `selected_dataset_ids` was determined. */
		selection_basis?: string | null;
		/** Coverage claim. Currently always `unknown`. */
		coverage?: string | null;
		/** Whether the search is certified exhaustive. Currently always `false`. */
		exhaustive?: boolean | null;
		/** One entry per dataset that failed during the search (max 32). */
		errors?: Array<{
			code?: string | null;
		}> | null;
	} | null;
};

/** A single search result with extracted content. */
export type ValyuSearchResult = {
	/** Unique identifier for this result (typically the URL). */
	id?: string | null;
	/** Title of the source document. */
	title?: string | null;
	/** URL of the source document. */
	url?: string | null;
	/** Extracted text content in markdown format, truncated to `response_length`. */
	content?: string | null;
	/** Short description or meta summary of the document. */
	description?: string | null;
	/** Source identifier. `"web"` for web results, or a proprietary source name. */
	source?: string | null;
	/** Cost charged for this individual result. */
	price?: number | null;
	/** Character count of the `content` field. */
	length?: number | null;
	/** Image URLs associated with this result, keyed by index. `null` if no images. */
	image_url?: (Record<string, string> | string) | null;
	/** Relevance score from reranking (0.0-1.0). Higher is more relevant. */
	relevance_score?: number | null;
	/** Format of the content field. */
	data_type?: string | null;
	/** Classification of the source. - `website` - General web page - `forum` - Forum or discussion thread - `paper` - Academic paper - `data` - Structured data source - `report` - Report or analysis - `health_data` - Healthcare data - `clinical_trial` - Clinical trial record - `drug_label` - FDA drug… */
	source_type?: string | null;
	/** Publication date in `YYYY-MM-DD` format, or empty string if unknown. */
	publication_date?: string | null;
	/** When the page was crawled (web results). With `historical_cache`, it is second-precision and never later than the `end_date` cutoff. */
	crawl_date?: string | null;
	/** Document-level abstract for academic results when available. */
	abstract?: string | null;
	/** DOI identifier (academic results only). */
	doi?: string | null;
	/** Citation text (academic results only). */
	citation?: string | null;
	/** Number of citations (academic results only). */
	citation_count?: number | null;
	/** Author names (academic results only). */
	authors?: Array<string> | null;
	/** References text (academic results only). */
	references?: string | null;
	/** Additional structured metadata (financial and specialized results only). */
	metadata?: Record<string, ValyuJsonValue> | null;
};

/** Something the request skipped or adjusted. A warning means the request succeeded. New `type` values may be added at any time, so handle unknown ones by showing `message`. See [Warnings](https://docs.valyu.ai/api-reference/warnings). */
export type ValyuWarning = {
	/** Stable snake_case warning type, for example `datasets_not_in_plan`. New types may be added at any time. */
	type?: string | null;
	/** Self-contained sentence, safe to show a user or for an agent to relay as-is. */
	message?: string | null;
	/** Optional type-specific structured fields, including any URLs. */
	detail?: Record<string, ValyuJsonValue> | null;
};

/** A workflow: templated, versioned DeepResearch. Valyu-curated workflows (`is_valyu: true`) are read-only. List rows carry the discovery and template fields below. When fetching a single workflow (workflows.get), creating, or updating, the response also includes the resolved version body -… */
export type ValyuWorkflow = {
	/** Unique slug identifying the workflow within its scope. Used as `workflow_id` when running. */
	slug?: string | null;
	/** The current (floating) published version number. */
	version?: number | null;
	/** Vertical the workflow targets (e.g. `investment-banking`, `private-equity`, `hedge-funds`, `consulting`, `life-sciences`, `legal-regulatory`, `sales-intelligence`, `supply-chain`). */
	vertical?: string | null;
	/** Tags for discovery. Up to 20. */
	tags?: Array<string> | null;
	/** Display title. */
	title?: string | null;
	/** Short subtitle. */
	subtitle?: string | null;
	/** Longer description of what the workflow does. */
	description?: string | null;
	/** Whether the workflow is flagged as popular. */
	popular?: boolean | null;
	recommended_mode?: ValyuWorkflowMode | null;
	/** Human-readable estimate of how long a run takes. */
	estimated_time?: string | null;
	/** Whether this is a Valyu-curated workflow (read-only to users). */
	is_valyu?: boolean | null;
	/** Organization that owns the workflow. `null` for Valyu-curated workflows. */
	owner_org_id?: string | null;
	/** Typed variables referenced by the prompt template. Up to 50. */
	variables?: Array<ValyuWorkflowVariable> | null;
	/** Deliverables the workflow produces. Up to 20. */
	deliverables?: Array<ValyuWorkflowDeliverable> | null;
	/** When the workflow was created. */
	created_at?: string | null;
	/** When the workflow's current version was last published. */
	updated_at?: string | null;
	/** Prompt template with `{key}` placeholders. Included on detail (get/create/update) and on list with `?expand=true`. */
	prompt?: string | null;
	/** Research strategy. Maps to DeepResearch `research_strategy`. Included on detail and on list with `?expand=true`. */
	strategy?: string | null;
	/** Report format instructions. Maps to DeepResearch `report_format`. Included on detail and on list with `?expand=true`. */
	report_format?: string | null;
	tools?: ValyuWorkflowTools | null;
	/** Changelog for the current version. Included on detail and on list with `?expand=true`. */
	changelog?: string | null;
	output_formats?: ValyuWorkflowOutputFormats | null;
};

/** Confirmation of a soft delete. */
export type ValyuWorkflowDeleteResponse = {
	slug?: string | null;
	/** When the workflow was soft-deleted. */
	deleted_at?: string | null;
};

/** A deliverable file the workflow produces. */
export type ValyuWorkflowDeliverable = {
	/** File format for the deliverable. */
	type?: string | null;
	/** What the deliverable should contain. */
	description?: string | null;
};

/** List of workflows. */
export type ValyuWorkflowListResponse = {
	workflows?: Array<ValyuWorkflow> | null;
	/** Total number of workflows matching the filter. */
	total?: number | null;
	/** Pagination cursor for the next page, or `null` when there are no more results. */
	next_cursor?: string | null;
	/** Distinct verticals present across the curated catalog. */
	verticals?: Array<string> | null;
};

/** Recommended DeepResearch mode for a workflow. Maps directly to the DeepResearch `mode` parameter. */
export type ValyuWorkflowMode = string;

/** Output formats the workflow produces. Items are the strings `"markdown"`, `"pdf"`, or `"toon"`, and/or a single JSON Schema object for structured output. Rules: at most one JSON Schema object; a JSON Schema object cannot be combined with `"markdown"` or `"pdf"`; `"toon"` requires a JSON Schema… */
export type ValyuWorkflowOutputFormats = Array<
	string | Record<string, ValyuJsonValue>
>;

/** The resolved configuration a run with these parameters would use. */
export type ValyuWorkflowPreviewResponse = {
	/** Which workflow and version were resolved. */
	workflow?: {
		slug?: string | null;
		version?: number | null;
	} | null;
	/** The resolved DeepResearch configuration. */
	resolved?: {
		/** The prompt template with all `{key}` placeholders substituted. */
		input?: string | null;
		/** Resolved research strategy. */
		research_strategy?: string | null;
		/** Resolved report format. */
		report_format?: string | null;
		deliverables?: Array<ValyuWorkflowDeliverable> | null;
		mode?: ValyuWorkflowMode | null;
		tools?: ValyuWorkflowTools | null;
		output_formats?: ValyuWorkflowOutputFormats | null;
	} | null;
	/** Estimated credit cost of a run, when available. */
	estimated_credits?: number | null;
};

/** A single workflow returned as a flat object: the list-row fields plus the resolved version body (`prompt`, `strategy`, `report_format`, `tools`, `changelog`, `output_formats`). Returned by get, create (`201`), and update. */
export type ValyuWorkflowResponse = ValyuWorkflow;

/** Optional tools the workflow's research agent may use. */
export type ValyuWorkflowTools = {
	/** Enable code execution in a sandboxed environment. */
	code_execution?: boolean | null;
	/** Enable visual screenshot capture of web pages. */
	screenshots?: boolean | null;
	/** Enable autonomous browser sessions. */
	browser_use?: boolean | null;
	/** Enable chart and graph generation in the report. */
	charts?: boolean | null;
};

/** A typed variable referenced by `{key}` placeholders in the workflow prompt template. */
export type ValyuWorkflowVariable = {
	/** Unique key for the variable. Used as the `{key}` placeholder in the template and as the field name in `workflow_params`. */
	key?: string | null;
	/** Human-readable label for the variable. */
	label?: string | null;
	type?: ValyuWorkflowVariableType | null;
	/** Whether a value must be supplied for this variable. */
	required?: boolean | null;
	/** Placeholder text shown in the input field. */
	placeholder?: string | null;
	/** Help text explaining what to enter. */
	help?: string | null;
	/** Example values for the variable. */
	examples?: Array<string> | null;
	/** Validation rules applied to the variable's value. */
	validation?: {
		/** Minimum string length. */
		min_length?: number | null;
		/** Maximum string length. */
		max_length?: number | null;
		/** Regular expression the value must match. */
		pattern?: string | null;
		/** Allowed values when `type` is `enum`. */
		enum?: Array<string> | null;
	} | null;
};

/** Input type for a workflow template variable. Controls how the variable is rendered and validated. */
export type ValyuWorkflowVariableType = string;

/** A workflow's version history, newest first. */
export type ValyuWorkflowVersionListResponse = {
	slug?: string | null;
	versions?: Array<ValyuWorkflowVersionSummary> | null;
};

/** A row in a workflow's version history. */
export type ValyuWorkflowVersionSummary = {
	version?: number | null;
	recommended_mode?: ValyuWorkflowMode | null;
	estimated_time?: string | null;
	changelog?: string | null;
	created_at?: string | null;
	is_current?: boolean | null;
};

export type ValyuOperationInputs = {
	'batches.addTasks': {
		/** Batch ID. */
		id: string;
		/** Tasks to add. Max 100 per request. */
		tasks: Array<ValyuBatchTaskInputInput>;
	};
	'batches.cancel': {
		/** Batch ID. */
		id: string;
	};
	'batches.create': {
		/** Optional name for the batch. */
		name?: string;
		/** Research mode applied to all tasks in the batch. */
		mode?: 'fast' | 'standard' | 'heavy' | 'max';
		/** **Deprecated.** Use `mode` instead. */
		model?: 'fast' | 'standard' | 'heavy' | 'max';
		/** Output formats applied to all tasks. */
		output_formats?: Array<'markdown' | 'pdf' | Record<string, ValyuJsonValue>>;
		search?: ValyuSearchConfigInput;
		/** HTTPS URL to receive a webhook when all tasks complete. */
		webhook_url?: string;
		/** Arbitrary key-value metadata. */
		metadata?: Record<string, string | number | boolean>;
	};
	'batches.get': {
		/** Batch ID. */
		id: string;
	};
	'batches.list': {
		/** Maximum number of batches to return, from 1 to 100. Send `limit` in every request. Without it, the API returns every batch. This default is deprecated. A later version will return 20 batches. */
		limit?: number;
	};
	'batches.listTasks': {
		/** Batch ID. */
		id: string;
		/** Filter tasks by status. */
		status?: 'queued' | 'running' | 'completed' | 'failed' | 'cancelled';
		/** Maximum number of tasks to return. */
		limit?: number;
		/** Pagination cursor. Omit on first request. Pass the `last_key` value from a previous response to fetch the next page. */
		last_key?: string | null;
		/** Include full output, sources, images, and cost for each task. When false (default), returns lightweight task listing with status only. */
		include_output?: boolean;
	};
	'contents.extract': {
		/** URLs to extract content from. Must be valid HTTP/HTTPS URLs. Duplicates are silently removed. */
		urls: Array<string>;
		/** Maximum character length of extracted content per URL. - `"short"` - 25,000 characters (default) - `"medium"` - 50,000 characters - `"large"` - 100,000 characters - `"max"` - No limit - Any positive integer for a custom character limit */
		response_length?: 'short' | 'medium' | 'large' | 'max' | number;
		/** Maximum budget for this request. Defaults to 2x the maximum possible cost. - If the worst-case cost exceeds this value, the request is rejected before processing with 400. - If the actual cost after processing exceeds it, the request returns 402. */
		max_price_dollars?: number;
		/** Controls AI-powered content processing. Brings the price to 0.6 credits per successfully extracted URL in total (0.2 base plus 0.4 for AI processing) when enabled. A text summary and structured extraction cost the same. If the AI step fails for a URL, only the 0.2 credit base is charged. -… */
		summary?: boolean | string | Record<string, ValyuJsonValue>;
		/** Controls how pages are rendered for extraction. - `"auto"` - Automatically selects the best method per URL (default) - `"normal"` - HTTP-only extraction, fastest - `"high"` - Full Chrome rendering, best for JavaScript-heavy pages */
		extract_effort?: 'auto' | 'normal' | 'high';
		/** Start of the date window for point-in-time extraction. Accepts `YYYY`, `YYYY-MM-DD` or an ISO-8601 datetime. Use with `historical_cache`. */
		start_date?: string;
		/** End of the date window (the cutoff) for point-in-time extraction. Accepts `YYYY`, `YYYY-MM-DD` or an ISO-8601 datetime. A year alone means the last day of that year. `start_date` must be on or before `end_date`. */
		end_date?: string;
		/** Serve a snapshot captured inside the date window instead of a live crawl. On Contents this always applies `historical_cache_strict: "only"`: a URL with no qualifying snapshot fails rather than falling back to a live crawl. */
		historical_cache?: boolean;
		/** Snapshot policy. Accepted for parity with Search, but on Contents any request with `historical_cache: true` uses `only`, whatever value is passed. */
		historical_cache_strict?: 'off' | 'prefer' | 'only';
		/** Capture a screenshot of each page. The screenshot URL is returned in each result's `screenshot_url` field. */
		screenshot?: boolean;
		/** Keep image URLs in the content. When `true` (default), images stay as markdown, for example `![Product photo](https://example.com/p.jpg)`. When `false`, each image becomes `[Image: Product photo]`. The API removes the image URL and keeps the alt text. The API removes an image with no alt text. A… */
		include_image_links?: boolean;
		/** The oldest cached copy of a page, in seconds, that you accept. `0` forces a live crawl. Omit it for the default cache policy: a copy up to 7 days old, with a background refresh when it is older than 5 minutes. A value from 1 to 2592000 (30 days) accepts a copy at most that old and starts no… */
		max_age?: number;
		/** Process URLs asynchronously in the background. Returns a `job_id` to poll with contents.getJob. Required when submitting more than 10 URLs (maximum 50). Also useful for slow, JavaScript-heavy pages. */
		async?: boolean;
		/** HTTPS URL to receive a webhook POST when async processing completes. Only used when `async` is `true`. The webhook payload is signed with HMAC-SHA256. */
		webhook_url?: string;
	};
	'contents.getJob': {
		/** The job ID returned by the async contents request. */
		job_id: string;
	};
	'datasources.list': {
		/** Filter datasources by category. Use datasources.listCategories to discover available categories. */
		category?: string;
	};
	'datasources.listCategories': Record<string, never>;
	'datasources.search': {
		/** Natural-language description of the data you want. `query` is accepted as an alias. */
		q: string;
		/** Maximum number of datasets to return. Values above 100 are capped at 100. */
		limit?: number;
	};
	'deepResearch.addInstruction': {
		/** DeepResearch task ID. */
		id: string;
		/** Follow-up instruction for the research agent. */
		instruction: string;
	};
	'deepResearch.cancel': {
		/** DeepResearch task ID. */
		id: string;
	};
	'deepResearch.create': {
		/** The research query or question. Use `query` (preferred) or `input` (deprecated). Maximum 25,000 characters. Mutually exclusive with `workflow_id`. */
		query?: string;
		/** **Deprecated.** Use `query` instead. */
		input?: string;
		/** **Beta.** Slug of a workflow to run instead of a freeform query. When set, the task is resolved from the workflow's prompt template using `workflow_params`. Mutually exclusive with freeform fields (`query`, `input`, `research_strategy`, `report_format`); supplying both returns `400… */
		workflow_id?: string;
		/** **Beta.** Values for the workflow's template variables, keyed by variable `key`. Required when `workflow_id` is set. Values must satisfy the workflow's declared variable types and validation rules. */
		workflow_params?: Record<string, string | number | boolean>;
		/** **Beta.** Pin the run to a specific immutable version of the workflow. Defaults to the workflow's current version when omitted. Only valid with `workflow_id`. */
		workflow_version?: number;
		/** Research mode controlling depth and cost. Prices are credits per task; tool add-ons are extra. See [pricing](https://docs.valyu.ai/pricing). | Mode | Credits | Best For | Max Steps | | --- | --- | --- | --- | | `instant` | 8 | Short, cited answers in under 30 seconds | 1 | | `fast` | 25 | Quick… */
		mode?: 'instant' | 'fast' | 'standard' | 'heavy' | 'max';
		/** **Deprecated.** Use `mode` instead. */
		model?: 'fast' | 'standard' | 'heavy' | 'max';
		/** **Deprecated.** Use `research_strategy` instead. Natural language strategy to guide the research agent's approach. */
		strategy?: string;
		/** Natural language strategy to guide the research phase. Controls how the agent searches, what sources to prioritize, and research methodology. Combined length of `research_strategy` and `report_format` must not exceed 15,000 characters. */
		research_strategy?: string;
		/** Natural language instructions for the output format. Has highest priority and overrides default formatting. Controls structure, style, length, and presentation of the final report. Combined length of `research_strategy` and `report_format` must not exceed 15,000 characters. */
		report_format?: string;
		search?: ValyuSearchConfigInput;
		/** URLs to include in the research context. Max 50. The first 10 are free. Each extra URL costs 8 credits. Scanned pages (OCR) in URL files cost 2.4 credits per page, for tasks created from 2026-11-13. */
		urls?: Array<string>;
		/** Files to analyze as part of the research. Max 10. Scanned pages (OCR) cost 2.4 credits per page, for tasks created from 2026-11-13. */
		files?: Array<ValyuFileAttachmentInput>;
		/** Desired output formats. Defaults to `["markdown"]`. - `"markdown"` - Markdown report (default) - `"pdf"` - PDF document (can combine with `"markdown"`) - `"toon"` - Token-efficient structured output; requires a JSON Schema object to also be supplied - JSON Schema object - Structured JSON output… */
		output_formats?: Array<
			'markdown' | 'pdf' | 'toon' | Record<string, ValyuJsonValue>
		>;
		/** Arbitrary key-value metadata to attach to the task. */
		metadata?: Record<string, string | number | boolean>;
		/** MCP servers to provide additional tools during research. Max 5. */
		mcp_servers?: Array<ValyuMCPServerConfigInput>;
		/** Deprecated: use tools.code_execution instead. Enable code execution capability. */
		code_execution?: boolean;
		/** Controls which optional tools the research agent can use. Each tool accepts an object with `enabled` (boolean, default true) and optional `max_calls` (integer, capped at system default). */
		tools?: {
			/** X search runs automatically for organisations with X access. It costs 32 credits for each call that returns posts. Send `false` to turn it off. */
			x_search?: boolean;
			/** Enable code execution in a sandboxed Python environment. System default max_calls: 10. */
			code_execution?:
				| boolean
				| {
						/** Enable or disable the tool. */
						enabled?: boolean;
						/** Max invocations per task. Capped at system default (10). */
						max_calls?: number;
				  };
			/** Enable visual screenshot capture of web pages. System default max_calls: 15. */
			screenshots?:
				| boolean
				| {
						/** Enable or disable the tool. */
						enabled?: boolean;
						/** Max invocations per task. Capped at system default (15). */
						max_calls?: number;
				  };
			/** Enable autonomous browser sessions. System default max_calls: 5. */
			browser_use?:
				| boolean
				| {
						/** Enable or disable the tool. */
						enabled?: boolean;
						/** Max invocations per task. Capped at system default (5). */
						max_calls?: number;
				  };
			/** Enable chart and graph generation embedded in the final report. Free, no per-call surcharge. Unlimited per task. */
			charts?:
				| boolean
				| {
						/** Enable or disable the tool. */
						enabled?: boolean;
						/** Max invocations per task. Charts default is unlimited; this field is accepted for consistency. */
						max_calls?: number;
				  };
		};
		/** DeepResearch task IDs to use as context for this task. Max 3. */
		previous_reports?: Array<string>;
		/** HTTPS URL to receive a webhook POST when the task completes. Signed with HMAC-SHA256. */
		webhook_url?: string;
		/** Email notification on completion. Pass a string (email address) or an object with email and optional custom_url. The custom_url must contain {id} which gets replaced with the task ID. Email must belong to your organization. */
		alert_email?:
			| string
			| {
					/** Email address to notify on completion. Must belong to your organization. */
					email: string;
					/** Custom URL template for the report link in the email. Must contain {id} which gets replaced with the deepresearch task ID. */
					custom_url?: string;
			  };
		/** Brand kit to apply to the PDF report and the deliverables. Send a kit ID from the Valyu platform, or `"none"` for no branding. If you don't send it, the organisation's default kit applies to the report and any deliverables, if the default kit is ready. Brand kits need the Comfortably Pro,… */
		brand_collection_id?: string;
		/** Cover art for this one report. It replaces the brand kit's cover art on the PDF report cover, the PDF deliverable and the title slide of a PPTX deck, and works without a kit. Send exactly one of `data` or `url`. The picture must be a PNG or JPEG, at most 2 MB after base64 decoding, and at least… */
		cover_art?: {
			/** `image` for a photo or illustration. `pattern` for a brand graphic, which is veiled more so it stays quiet. */
			kind?: 'image' | 'pattern';
			/** The picture as a data URL (`data:image/png;base64,...`) or plain base64. */
			data?: string;
			/** A public https URL of the picture. DeepResearch fetches it when it renders the report. */
			url?: string;
			/** The file name. Optional. */
			filename?: string;
			/** `image/png` or `image/jpeg`. Optional. Checked against the file. */
			mediaType?: string;
		};
		/** Deliverable files to generate from the research (e.g. Excel reports, presentations). Max 10. */
		deliverables?: Array<
			| string
			| {
					/** File format for the deliverable. `json` is a structured data file, optionally checked against your `schema`. `html` is a self-contained interactive web page of the report. */
					type: 'csv' | 'xlsx' | 'pptx' | 'docx' | 'pdf' | 'json' | 'html';
					/** Description of what the deliverable should contain. */
					description: string;
					/** Suggested column names for tabular deliverables (csv, xlsx). */
					columns?: Array<string>;
					/** JSON Schema that the `json` deliverable must validate against. Optional. Without it, the file has the default shape (`title`, `as_of`, `summary`, `key_findings`, `tables`, `sources`). JSON Schema 2020-12 is the default. Draft-07 is used when the `$schema` header says so, or when the schema uses… */
					schema?: Record<string, ValyuJsonValue>;
			  }
		>;
		/** Human-in-the-loop configuration. Enable checkpoints that pause execution at key decision points. Not available for batch requests. */
		hitl?: {
			/** Pause before research to ask clarifying questions. */
			planning_questions?: boolean;
			/** Pause after planning for user to review the research plan. */
			plan_review?: boolean;
			/** Pause after research for user to filter sources by domain. */
			source_review?: boolean;
			/** Pause after source review for user to review the report outline. */
			outline_review?: boolean;
		};
		/** People or company domains who can open the report. Each entry is an email address (`name@company.com`) or a whole company domain (`@company.com`). The report stays private: only these people and members of your organization can open it. Viewers open the share link and sign in to Valyu with that… */
		share_with?: Array<string>;
		/** Email each person in `share_with` a link to the report. Domains are never emailed. */
		share_notify?: boolean;
	};
	'deepResearch.delete': {
		/** DeepResearch task ID. */
		id: string;
	};
	'deepResearch.edits.create': {
		/** DeepResearch task ID. */
		id: string;
		/** Optional idempotency key. Replaying the request with the same key returns the same edit instead of starting a duplicate. */
		idempotency_key?: string;
		/** Plain-English description of the change to make. */
		instruction: string;
		target?: ValyuDeepResearchEditTargetInput;
		focus?: ValyuDeepResearchEditFocusInput;
		/** Version number you are editing. If the task head has moved on, the operation returns `409` `edit.revision_conflict`. */
		base_version?: number;
		/** `stable` (default) keeps existing citation numbers, appends new citations after the highest used, and retires dropped ones. `compact` renumbers citations by first use. */
		citations?: 'stable' | 'compact';
		/** Seconds to wait inline for the edit to finish (0 to 20). Returns `200` with the full edit record if finished in time, otherwise `202`. */
		wait_seconds?: number;
	};
	'deepResearch.edits.get': {
		/** DeepResearch task ID. */
		id: string;
		/** Edit ID returned by deepResearch.edits.create. */
		edit_id: string;
	};
	'deepResearch.edits.list': {
		/** DeepResearch task ID. */
		id: string;
	};
	'deepResearch.get': {
		/** DeepResearch task ID. */
		id: string;
		/** Optional version number to retrieve. Returns that version's `output`, `sources`, `pdf_url`, and `deliverables`, plus `is_latest`. Only the task owner can read a non-head version. */
		version?: number;
	};
	'deepResearch.getSharing': {
		/** DeepResearch task ID. */
		id: string;
	};
	'deepResearch.list': {
		/** Maximum number of tasks to return. */
		limit?: number;
	};
	'deepResearch.respond': {
		/** DeepResearch task ID. */
		id: string;
		/** The interaction_id from the task's interaction field. */
		interaction_id: string;
		/** Response data - shape depends on the checkpoint type (`interaction.type`). */
		response:
			| ValyuHitlPlanningQuestionsResponseInput
			| ValyuHitlPlanReviewResponseInput
			| ValyuHitlSourceReviewResponseInput
			| ValyuHitlOutlineReviewResponseInput;
	};
	'deepResearch.setPublic': {
		/** DeepResearch task ID. */
		id: string;
		/** Set to `true` to make the task publicly accessible, or `false` to make it private. */
		public: boolean;
	};
	'deepResearch.share': {
		/** DeepResearch task ID. */
		id: string;
		/** Email addresses (`name@company.com`) or company domains (`@company.com`) to share the report with. Public email providers can't be added as a domain. */
		add?: Array<string>;
		/** Email addresses or company domains to stop sharing the report with, in the same format as `add`. */
		remove?: Array<string>;
		/** Email each person in `add` a link to the report. Domains are never emailed. */
		notify?: boolean;
		/** How the email names the sender. Defaults to your organization's name. */
		shared_by?: string;
	};
	'deepResearch.versions.list': {
		/** DeepResearch task ID. */
		id: string;
	};
	'deepResearch.versions.restore': {
		/** DeepResearch task ID. */
		id: string;
		/** Version number to restore. */
		n: number;
	};
	'search.run': {
		/** The search query to execute. Supports natural language queries. */
		query: string;
		/** Maximum number of results to return. Higher limits (up to 100) are available on request. A value above your limit is lowered to it, and the response carries a `max_num_results_capped` warning. */
		max_num_results?: number;
		/** Controls which data sources are searched. - `all` - Web and proprietary sources (default). An LLM router selects the best sources for your query. - `web` - Web search only. Best for current events and general topics. - `proprietary` - Academic, financial, and premium sources only. Best for… */
		search_type?: 'all' | 'web' | 'proprietary' | 'news';
		/** Caps the cost of the whole request. This is not a token limit or a per-result ceiling. When omitted, the default is 1000. See [pricing](https://docs.valyu.ai/pricing). Before searching, the request is checked against its worst-case cost and rejected with 400 (`Insufficient max_price. Search… */
		max_price?: number;
		/** Minimum relevance score (0.0-1.0) for results after reranking. Results below this threshold are filtered out. */
		relevance_threshold?: number;
		/** Sources to include in the search. Accepts: - Domain names or URLs for web filtering (e.g. `"arxiv.org"`, `"https://arxiv.org"`) - Dataset identifiers for proprietary sources (e.g. `"valyu/valyu-arxiv"`) - Preset names that expand to curated source groups: `"academic"`, `"finance"`, `"patent"`,… */
		included_sources?: Array<string>;
		/** Sources to exclude from the search. Accepts domain names, URLs, dataset identifiers and preset names (e.g. `"finance"`, `"academic"`). Excluded datasets and presets are never searched. With `scope_policy: "strict"`, only dataset identifiers are accepted, and they are removed from the… */
		excluded_sources?: Array<string>;
		/** How `included_sources` is applied to datasets. - `advisory` (default) - `included_sources` guides source selection. With two or more dataset IDs, Valyu may search only the most relevant of them. - `strict` - search exactly the dataset IDs in `included_sources`, minus any in `excluded_sources`.… */
		scope_policy?: 'advisory' | 'strict';
		/** Bias values for specific sources to influence ranking without hard filtering. Keys are domains (e.g., 'nasa.gov') or URL paths (e.g., 'nih.gov/research'). Values are integers from -5 (strong demotion) to +5 (strong boost). Most specific path match wins. */
		source_biases?: Record<string, number> | null;
		/** Natural language instructions to help rank results by relevance to user intent. Acts as a system prompt for the search. Max 500 characters. Ignored when fast_mode is true. */
		instructions?: string;
		/** **Deprecated.** Use `instructions` instead. Falls back to this value if `instructions` is not set. */
		category?: string;
		/** Indicates whether this request originates from an AI tool call. Affects query rewriting behavior. */
		is_tool_call?: boolean;
		/** Controls the maximum character length of content per result. - `"short"` - 25,000 characters (default) - `"medium"` - 50,000 characters - `"large"` - 100,000 characters - `"max"` - No limit - Any positive integer for a custom character limit */
		response_length?: 'short' | 'medium' | 'large' | 'max' | number;
		/** Filter results published on or after this date. Accepts `YYYY`, `YYYY-MM-DD` or an ISO-8601 datetime. Sub-day timestamps require `historical_cache: true`. If set without `end_date`, `end_date` defaults to today. */
		start_date?: string;
		/** Filter results published on or before this date. Accepts `YYYY`, `YYYY-MM-DD` or an ISO-8601 datetime. Sub-day timestamps require `historical_cache: true`. If set without `start_date`, `start_date` defaults to `1900-01-01`. `start_date` must be on or before `end_date`. */
		end_date?: string;
		/** ISO 3166-1 alpha-2 country code for geo-targeted web search results. */
		country_code?:
			| 'ALL'
			| 'AR'
			| 'AU'
			| 'AT'
			| 'BE'
			| 'BR'
			| 'CA'
			| 'CL'
			| 'DK'
			| 'FI'
			| 'FR'
			| 'DE'
			| 'HK'
			| 'IN'
			| 'ID'
			| 'IT'
			| 'JP'
			| 'KR'
			| 'MY'
			| 'MX'
			| 'NL'
			| 'NZ'
			| 'NO'
			| 'CN'
			| 'PL'
			| 'PT'
			| 'PH'
			| 'RU'
			| 'SA'
			| 'ZA'
			| 'ES'
			| 'SE'
			| 'CH'
			| 'TW'
			| 'TR'
			| 'GB'
			| 'US';
		/** Skip query rewriting and reranking for lower latency. Searches the web and financial data in parallel. Cannot be used with `search_type: "proprietary"`. */
		fast_mode?: boolean;
		/** Return only URLs without full content extraction. Only available when `search_type` is `"web"` or `"news"`. Skips reranking. */
		url_only?: boolean;
		/** Prefer cached content captured within the requested date window instead of the latest crawl. Requires a date range. With the default historical_cache_strict="prefer", a result can fall back to a live crawl when no suitable snapshot exists. Use "only" to drop results without a qualifying… */
		historical_cache?: boolean;
		/** Snapshot policy when historical_cache is true. "prefer" uses an in-window snapshot when available and otherwise may fall back to a live crawl. "only" drops results without a snapshot captured at or before the end-date cutoff. "off" disables strict snapshot filtering. Empty results are possible… */
		historical_cache_strict?: 'off' | 'prefer' | 'only';
		/** Expand PubMed search from papers with available full text to the complete abstract corpus. Results include the abstract and, when full text is available, the most relevant full-text chunks. Has no effect on other sources. */
		include_abstracts?: boolean;
		/** Keep image URLs in the content. When `true` (default), images stay as markdown, for example `![Product photo](https://example.com/p.jpg)`. When `false`, each image becomes `[Image: Product photo]`. The API removes the image URL and keeps the alt text. The API removes an image with no alt text. A… */
		include_image_links?: boolean;
		/** Coverage for Wiley Health & Life Sciences (`wiley/wiley-hls`) searches. `hls` returns licensed Wiley content only. `increased_coverage` blends it with open-access biomedical literature in one ranked result set. See [Wiley HLS](https://docs.valyu.ai/guides/wiley-hls). */
		hls_coverage?: 'hls' | 'increased_coverage';
	};
	'workflows.create': {
		/** Unique slug within your org. */
		slug: string;
		title: string;
		subtitle?: string;
		description?: string;
		vertical?: string;
		tags?: Array<string>;
		icon?: string;
		/** The workflow's first version body. */
		version: ValyuWorkflowVersionInputInput;
	};
	'workflows.delete': {
		/** The workflow slug. */
		slug: string;
	};
	'workflows.get': {
		/** The workflow slug. */
		slug: string;
		/** Version to return. Defaults to the current version. */
		version?: number;
	};
	'workflows.getVersion': {
		/** The workflow slug. */
		slug: string;
		/** The version number. */
		n: number;
	};
	'workflows.list': {
		/** Filter by vertical (e.g. `finance`, `life-sciences`). */
		vertical?: string;
		/** Which workflows to return: `valyu` (curated only), `org` (your org only), or `all` (both, default). */
		scope?: 'valyu' | 'org' | 'all';
		/** Free-text search across title, subtitle, and description. */
		q?: string;
		/** Comma-separated tags to filter by. */
		tags?: string;
		/** Maximum number of workflows to return (max 100). */
		limit?: number;
		/** Comma-separated list of fields to expand. Pass `version` to include the full current version row for each workflow. */
		expand?: string;
	};
	'workflows.listVersions': {
		/** The workflow slug. */
		slug: string;
	};
	'workflows.preview': {
		/** The workflow slug. */
		slug: string;
		/** Values for the workflow's template variables, keyed by variable `key`. */
		workflow_params?: Record<string, string | number | boolean>;
		/** Version to preview. Defaults to the current version. */
		workflow_version?: number;
	};
	'workflows.update': {
		/** The workflow slug. */
		slug: string;
		title?: string;
		subtitle?: string;
		description?: string;
		vertical?: string;
		tags?: Array<string>;
		icon?: string;
		/** A new version body to publish. Requires `changelog` (`changelog_required` otherwise). */
		version?: ValyuWorkflowVersionInputInput;
		/** When publishing a new version, whether to point the workflow's current (floating) version at it. */
		set_current?: boolean;
	};
};

export type ValyuOperationOutputs = {
	'batches.addTasks': ValyuAddBatchTasksResponse;
	'batches.cancel': ValyuCancelBatchResponse;
	'batches.create': ValyuBatchResponse;
	'batches.get': ValyuBatchResponse;
	'batches.list': Array<ValyuBatchResponse>;
	'batches.listTasks': ValyuBatchTaskListResponse;
	'contents.extract': ValyuContentsResponse | ValyuContentsAsyncResponse;
	'contents.getJob': ValyuContentsJobResponse;
	'datasources.list': ValyuDatasourcesResponse;
	'datasources.listCategories': ValyuDatasourceCategoriesResponse;
	'datasources.search': ValyuDatasourceSearchResponse;
	'deepResearch.addInstruction': ValyuDeepResearchUpdateResponse;
	'deepResearch.cancel': ValyuDeepResearchCancelResponse;
	'deepResearch.create': ValyuDeepResearchCreateResponse;
	'deepResearch.delete': ValyuDeepResearchDeleteResponse;
	'deepResearch.edits.create':
		| ValyuDeepResearchEditRecord
		| ValyuDeepResearchEditAcceptedResponse;
	'deepResearch.edits.get': ValyuDeepResearchEditRecord;
	'deepResearch.edits.list': ValyuDeepResearchEditListResponse;
	'deepResearch.get': ValyuDeepResearchStatusResponse;
	'deepResearch.getSharing': ValyuDeepResearchShareResponse;
	'deepResearch.list': Array<ValyuDeepResearchListItem>;
	'deepResearch.respond': {
		success?: boolean | null;
		/** `running` if container was still alive, `queued` if task was re-enqueued from paused state. */
		status?: string | null;
		deepresearch_id?: string | null;
	};
	'deepResearch.setPublic': ValyuDeepResearchTogglePublicResponse;
	'deepResearch.share': ValyuDeepResearchShareUpdateResponse;
	'deepResearch.versions.list': ValyuDeepResearchVersionListResponse;
	'deepResearch.versions.restore': ValyuDeepResearchVersionRestoreResponse;
	'search.run': ValyuSearchResponse;
	'workflows.create': ValyuWorkflowResponse;
	'workflows.delete': ValyuWorkflowDeleteResponse;
	'workflows.get': ValyuWorkflowResponse;
	'workflows.getVersion': ValyuWorkflowResponse;
	'workflows.list': ValyuWorkflowListResponse;
	'workflows.listVersions': ValyuWorkflowVersionListResponse;
	'workflows.preview': ValyuWorkflowPreviewResponse;
	'workflows.update': ValyuWorkflowResponse;
};
