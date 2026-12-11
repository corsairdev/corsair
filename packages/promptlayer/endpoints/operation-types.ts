// Generated from PromptLayer's OpenAPI spec (https://docs.promptlayer.com/openapi.json,
// fetched 2026-12-09); promptlayer-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type PromptLayerJsonValue =
	| null
	| boolean
	| number
	| string
	| PromptLayerJsonValue[]
	| { [key: string]: PromptLayerJsonValue | undefined };

export const PROMPTLAYER_OPERATION_IDS = [
	'folderEntities.deleteMany',
	'folderEntities.list',
	'folderEntities.move',
	'folderExternalIds.attach',
	'folderExternalIds.delete',
	'folderExternalIds.list',
	'folders.create',
	'folders.resolveId',
	'folders.update',
	'promptExternalIds.attach',
	'promptExternalIds.delete',
	'promptExternalIds.list',
	'promptLabels.create',
	'promptLabels.delete',
	'promptLabels.list',
	'promptLabels.move',
	'prompts.get',
	'prompts.getRaw',
	'prompts.list',
	'prompts.listSnippetUsage',
	'prompts.publish',
	'prompts.updateVersion',
	'prompts.upsertByExternalId',
	'requests.analyze',
	'requests.get',
	'requests.listSuggestions',
	'requests.log',
	'requests.queryAnalytics',
	'requests.search',
	'requests.trackGroup',
	'requests.trackMetadata',
	'requests.trackPrompt',
	'requests.trackScore',
	'scorecardCalculations.get',
	'scorecardRows.get',
	'scorecardRows.list',
	'scorecards.cancel',
	'scorecards.configure',
	'scorecards.delete',
	'scorecards.get',
	'scorecards.migrate',
	'scorecards.recalculate',
	'sheetCells.get',
	'sheetCells.recalculate',
	'sheetCells.recalculateMany',
	'sheetCells.update',
	'sheetColumns.create',
	'sheetColumns.delete',
	'sheetColumns.list',
	'sheetColumns.update',
	'sheetImports.get',
	'sheetImports.importFile',
	'sheetImports.importRequests',
	'sheetOperations.cancel',
	'sheetOperations.create',
	'sheetOperations.get',
	'sheetOperations.list',
	'sheetRows.append',
	'sheetRows.list',
	'sheetScores.configure',
	'sheetScores.get',
	'sheetScores.recalculate',
	'sheetVersions.create',
	'sheetVersions.get',
	'sheetVersions.list',
	'sheetVersions.listScoreHistory',
	'sheets.create',
	'sheets.delete',
	'sheets.get',
	'sheets.list',
	'sheets.update',
	'skillCollectionExternalIds.attach',
	'skillCollectionExternalIds.delete',
	'skillCollectionExternalIds.list',
	'skillCollections.create',
	'skillCollections.get',
	'skillCollections.list',
	'skillCollections.saveVersion',
	'skillCollections.update',
	'tables.create',
	'tables.delete',
	'tables.get',
	'tables.list',
	'tables.update',
	'toolExternalIds.attach',
	'toolExternalIds.delete',
	'toolExternalIds.list',
	'toolVariables.create',
	'toolVariables.delete',
	'toolVariables.list',
	'toolVariables.update',
	'tools.create',
	'tools.createVersion',
	'tools.get',
	'tools.list',
	'tools.testExecute',
	'traces.close',
	'traces.get',
	'traces.ingestOtlp',
	'traces.ingestSpans',
	'traces.queryAnalytics',
	'workflowExternalIds.attach',
	'workflowExternalIds.delete',
	'workflowExternalIds.list',
	'workflowRuns.get',
	'workflows.create',
	'workflows.get',
	'workflows.list',
	'workflows.listLabels',
	'workflows.run',
	'workflows.update',
	'workspaceVariables.create',
	'workspaceVariables.delete',
	'workspaceVariables.list',
	'workspaceVariables.update',
] as const;

export type PromptLayerOperationId = (typeof PROMPTLAYER_OPERATION_IDS)[number];

/** Apply patch tool call block. */
export type PromptLayerApplyPatchCallContentInput = {
	type?: 'apply_patch_call';
	id?: string | null;
	call_id?: string | null;
	operation?: Record<string, PromptLayerJsonValue>;
	status?: string | null;
};

/** Apply patch tool output block. */
export type PromptLayerApplyPatchCallOutputContentInput = {
	type?: 'apply_patch_call_output';
	id?: string | null;
	call_id?: string | null;
	output?: string | null;
	status?: string | null;
};

export type PromptLayerAssistantMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content?: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	> | null;
	role?: 'assistant';
	/** This field is deprecated. Please use `tool_calls` field to specify tool calls. */
	function_call?: PromptLayerFunctionCallInput | null;
	name?: string | null;
	tool_calls?: Array<PromptLayerToolCallInput> | null;
};

export type PromptLayerBasePromptTemplateInput = {
	/** The unique prompt name within the workspace. 1-512 characters. */
	prompt_name: string;
	/** Tags to attach to the prompt registry entry. */
	tags?: Array<string>;
	/** The ID of the folder to publish the prompt template into. If omitted, the prompt is created at the workspace root. Use Resolve Folder ID by Path to look up an ID from a path, or Create Folder to make one. */
	folder_id?: number | null;
	/** Optional workspace override; defaults to the workspace associated with the API key. */
	workspace_id?: number | null;
};

/** Result from bash code execution tool. */
export type PromptLayerBashCodeExecutionToolResultContentInput = {
	type?: 'bash_code_execution_tool_result';
	tool_use_id: string;
	content?: Record<string, PromptLayerJsonValue>;
};

/** A provider-native built-in tool (e.g. web search, code interpreter, bash). */
export type PromptLayerBuiltInToolInput = {
	id: string;
	name: string;
	description: string;
	provider: string;
	type:
		| 'web_search'
		| 'file_search'
		| 'code_interpreter'
		| 'image_generation'
		| 'google_maps'
		| 'url_context'
		| 'mcp'
		| 'bash'
		| 'shell'
		| 'apply_patch'
		| 'text_editor';
	/** Provider-specific tool configuration. Structure varies by provider and tool type. */
	config: Record<string, PromptLayerJsonValue>;
};

export type PromptLayerChatPromptInput = {
	messages: Array<
		| PromptLayerSystemMessageInput
		| PromptLayerUserMessageInput
		| PromptLayerAssistantMessageInput
		| PromptLayerFunctionMessageInput
		| PromptLayerToolMessageInput
		| PromptLayerPlaceholderMessageInput
		| PromptLayerDeveloperMessageInput
	>;
	functions?: Array<PromptLayerFunctionInput> | null;
	tools?: Array<PromptLayerToolInput> | null;
	function_call?: (string | PromptLayerMessageFunctionCallInput) | null;
	tool_choice?: (string | PromptLayerChatToolChoiceInput) | null;
	type?: 'chat';
	input_variables?: Array<string>;
};

export type PromptLayerChatToolChoiceInput = {
	type?: 'function';
	function: PromptLayerMessageFunctionCallInput;
};

/** Code content block (e.g. from code execution tools). */
export type PromptLayerCodeContentInput = {
	type?: 'code';
	code: string;
	id?: string | null;
	container_id?: string | null;
};

/** Result from a code execution tool. */
export type PromptLayerCodeExecutionResultContentInput = {
	type?: 'code_execution_result';
	output: string;
	outcome?: string;
};

export type PromptLayerCompletionPromptInput = {
	content: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	>;
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	type?: 'completion';
};

export type PromptLayerContainerFileAnnotationInput = {
	type: 'container_file_citation';
	container_id: string;
	start_index?: number | null;
	end_index?: number | null;
	filename?: string | null;
	file_id?: string | null;
};

/** One series in a multi-series custom analytics query. */
export type PromptLayerCustomAnalyticsSeriesSpecInput = {
	/** Unique identifier for this series within the chart (alphanumeric, hyphens, underscores; max 64 chars). */
	key: string;
	/** Human-readable series label shown in chart legends (max 120 chars). */
	label: string;
	/** Aggregation function for this series. */
	metric: 'sum' | 'avg' | 'min' | 'max' | 'percentile';
	/** Numeric field to aggregate. */
	metricField:
		| 'input_tokens'
		| 'output_tokens'
		| 'cost'
		| 'latency_ms'
		| 'prompt_version_number'
		| 'turn_count'
		| 'tool_call_count'
		| 'cached_tokens'
		| 'thinking_tokens';
	/** Required when metric is `percentile`; omit otherwise. */
	percentile?: number | null;
};

/** Definition for a single custom analytics query. */
export type PromptLayerCustomAnalyticsSpecInput = {
	/** Stable identifier for this chart in the response (alphanumeric, hyphens, underscores; max 64 chars). Must be unique within the request. */
	id: string;
	/** Optional display title (max 200 chars). Defaults to id. */
	title?: string | null;
	/** Chart visualization type. Overall aggregate charts (no timeSeries, no groupByField) must use `bar`. */
	chartType: 'bar' | 'line' | 'area';
	/** Aggregation function. Omit when using `series` (multi-series mode). */
	metric?: 'count' | 'sum' | 'avg' | 'min' | 'max' | 'percentile' | null;
	/** Numeric field to aggregate. Required unless metric is `count` or using multi-series mode. */
	metricField?:
		| 'input_tokens'
		| 'output_tokens'
		| 'cost'
		| 'latency_ms'
		| 'prompt_version_number'
		| 'turn_count'
		| 'tool_call_count'
		| 'cached_tokens'
		| 'thinking_tokens'
		| null;
	/** Required when metric is `percentile`. */
	percentile?: number | null;
	/** Multi-series mode: define two or more series. Omit metric/metricField/percentile when using this. */
	series?: Array<PromptLayerCustomAnalyticsSeriesSpecInput> | null;
	/** Ratio insights computed from series totals. Only valid in multi-series mode. */
	derivedInsights?: Array<PromptLayerDerivedRatioInsightSpecInput> | null;
	/** Break results down by this request log field. Cannot be combined with groupByMetadataKey. */
	groupByField?:
		| 'engine'
		| 'provider_type'
		| 'prompt_id'
		| 'prompt_version_number'
		| 'status'
		| 'error_type'
		| 'tags'
		| 'metadata_keys'
		| 'output_keys'
		| 'input_variable_keys'
		| 'tool_names'
		| null;
	/** Break results down by the values of this metadata key. Cannot be combined with groupByField. */
	groupByMetadataKey?: string | null;
	/** When true, bucket results over time (bucket size chosen automatically from the filter range). */
	timeSeries?: boolean;
	/** Maximum number of group-by buckets to return. */
	limit?: number;
};

/** A display-only derived insight computed as a ratio of two series totals. */
export type PromptLayerDerivedRatioInsightSpecInput = {
	type?: 'ratio';
	/** Label shown for this insight (max 200 chars). */
	label: string;
	/** Key of the numerator series (must match a series key in the chart). */
	numeratorSeriesKey: string;
	/** Key of the denominator series (must match a series key in the chart). */
	denominatorSeriesKey: string;
};

export type PromptLayerDeveloperMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	>;
	role?: 'developer';
	name?: string | null;
};

export type PromptLayerEdgeInput = {
	/** The source node name. */
	source_node_name: string;
	/** The target node name. */
	target_node_name: string;
	/** Whether multiple conditionals use AND logic (true) or OR logic (false). */
	is_and: boolean;
	/** At least one conditional. */
	conditionals: Array<PromptLayerEdgeConditionalInput>;
};

export type PromptLayerEdgeConditionalInput = {
	/** Order of evaluation. */
	position: number;
	/** Comparison operator. */
	operator:
		| '='
		| '!='
		| '<'
		| '>'
		| '<='
		| '>='
		| 'in'
		| 'not_in'
		| 'is_null'
		| 'is_not_null';
	/** Left side of comparison. Can be static_value or source. */
	left_config: Record<string, PromptLayerJsonValue>;
	/** Right side of comparison. Can be static_value or source. */
	right_config: Record<string, PromptLayerJsonValue>;
};

export type PromptLayerEntityReferenceInput = {
	/** The ID of the entity. */
	id: number;
	type: PromptLayerEntityTypeInput;
};

/** The type of entity. SNIPPET is a pseudo-entity type representing completion-type prompts. */
export type PromptLayerEntityTypeInput =
	| 'FOLDER'
	| 'PROMPT'
	| 'SNIPPET'
	| 'WORKFLOW'
	| 'DATASET'
	| 'REPORT'
	| 'AB_TEST'
	| 'INPUT_VARIABLE_SET';

/** Customer-defined mapping between a PromptLayer entity and an external system identifier. */
export type PromptLayerExternalIdInput = {
	/** The external system or namespace that owns the ID. */
	source: string;
	/** The identifier for this entity in the external system. */
	external_id: string;
};

export type PromptLayerFileAnnotationInput = {
	type: 'file_citation';
	index: number;
	file_id: string;
	filename: string;
};

export type PromptLayerFileMoveInput = {
	old_path: string;
	new_path: string;
};

export type PromptLayerFileUpdateInput = {
	path: string;
	content?: string;
};

export type PromptLayerFunctionInput = {
	name: string;
	description?: string;
	/** Whether to enable strict schema validation for the function parameters. */
	strict?: boolean;
	parameters?: Record<string, PromptLayerJsonValue>;
};

export type PromptLayerFunctionCallInput = {
	name: string;
	arguments: string;
};

export type PromptLayerFunctionMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content?: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	> | null;
	role?: 'function';
	name: string;
};

/** A custom function tool definition. */
export type PromptLayerFunctionToolInput = {
	type?: 'function';
	function: PromptLayerFunctionInput;
};

export type PromptLayerGetPromptTemplateInput = {
	version?: number | null;
	workspace_id?: number | null;
	label?: string | null;
	provider?: 'openai' | 'anthropic' | null;
	input_variables?: Record<string, string> | null;
	/** Optional dictionary of key values used for A/B release labels. */
	metadata_filters?: Record<string, string> | null;
	/** Optional model name used for returning default parameters with llm_kwargs. */
	model?: string | null;
	/** Optional dictionary of model parameter overrides to use with the prompt template. This will override the parameters at runtime for the specified model and will try to make sure the model supports these parameters. For example, if you supply `maxOutputTokens` for OpenAI, it will be converted to… */
	model_parameter_overrides?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerImageContentInput = {
	type?: 'image_url';
	image_url: PromptLayerImageURLInput;
	image_variable?: string | null;
};

export type PromptLayerImageURLInput = {
	url: string;
	detail?: string | null;
};

export type PromptLayerInitialFileUpdateInput = {
	path: string;
	content?: string;
};

/** Request body for custom logging. Chat message content must be an array of content blocks, not a plain string. */
export type PromptLayerLogRequestInput = {
	provider: string;
	model: string;
	input: PromptLayerCompletionPromptInput | PromptLayerChatPromptInput;
	output: PromptLayerCompletionPromptInput | PromptLayerChatPromptInput;
	request_start_time: string;
	request_end_time: string;
	/** Model parameters including temperature, max_tokens, etc. Can also include structured output configuration via response_format.json_schema. See documentation for structured output examples. */
	parameters?: Record<string, PromptLayerJsonValue>;
	tags?: Array<string>;
	/** Custom key-value pairs for tracking additional request information. Keys are limited to 1024 characters. */
	metadata?: Record<string, string>;
	prompt_name?: string | null;
	/** The ID of the prompt template used for this request. This is useful for tracking which prompt was used in the request. */
	prompt_id?: number | null;
	prompt_version_number?: number | null;
	prompt_input_variables?: Record<string, PromptLayerJsonValue>;
	input_tokens?: number;
	output_tokens?: number;
	price?: number;
	function_name?: string;
	score?: number;
	api_type?: string | null;
	/** Request status. | Value | Description | |-------|-------------| | `SUCCESS` | Request completed successfully (default) | | `WARNING` | Request succeeded but had issues (e.g., retries, degraded response) | | `ERROR` | Request failed | */
	status?: 'SUCCESS' | 'WARNING' | 'ERROR';
	/** Categorized error type. | Value | Description | Allowed Statuses | |-------|-------------|------------------| | `PROVIDER_RATE_LIMIT` | Rate limit hit on provider API | WARNING, ERROR | | `PROVIDER_QUOTA_LIMIT` | Account quota or spending limit exceeded | WARNING, ERROR | |… */
	error_type?:
		| 'PROVIDER_TIMEOUT'
		| 'PROVIDER_QUOTA_LIMIT'
		| 'PROVIDER_RATE_LIMIT'
		| 'PROVIDER_PARTIAL_RESPONSE'
		| 'PROVIDER_AUTH_ERROR'
		| 'PROVIDER_ERROR'
		| 'TEMPLATE_RENDER_ERROR'
		| 'VARIABLE_MISSING_OR_EMPTY'
		| 'UNKNOWN_ERROR'
		| null;
	/** Detailed error message describing what went wrong. Maximum 1024 characters. */
	error_message?: string | null;
};

export type PromptLayerMapAnnotationInput = {
	type: 'map_citation';
	title: string;
	url: string;
	place_id?: string | null;
	start_index: number;
	end_index: number;
	cited_text?: string | null;
};

/** MCP tool approval request block. */
export type PromptLayerMcpApprovalRequestContentInput = {
	type?: 'mcp_approval_request';
	id?: string | null;
	name?: string;
	arguments?: string;
	server_label?: string;
};

/** MCP tool approval response block. */
export type PromptLayerMcpApprovalResponseContentInput = {
	type?: 'mcp_approval_response';
	approval_request_id: string;
	approve: boolean;
};

/** MCP tool call block. */
export type PromptLayerMcpCallContentInput = {
	type?: 'mcp_call';
	id?: string | null;
	name?: string;
	server_label?: string;
	arguments?: string;
	output?: string | null;
	error?: (string | Record<string, PromptLayerJsonValue>) | null;
	approval_request_id?: string | null;
};

/** MCP list tools response block. */
export type PromptLayerMcpListToolsContentInput = {
	type?: 'mcp_list_tools';
	id?: string | null;
	server_label?: string;
	tools?: Array<Record<string, PromptLayerJsonValue>>;
	error?: (string | Record<string, PromptLayerJsonValue>) | null;
};

export type PromptLayerMediaInput = {
	/** Title of the media */
	title?: string;
	/** MIME type of the media. For example, image/png, image/jpeg */
	type?: string | null;
	url?: string | null;
	/** Format of the media data. */
	format?: 'base64' | 'url' | 'neither';
};

export type PromptLayerMediaContentInput = {
	type?: 'media';
	media: PromptLayerMediaInput;
};

export type PromptLayerMediaVariableInput = {
	type?: 'media_variable';
	/** Name of the media variable */
	name: string;
};

export type PromptLayerMessageFunctionCallInput = {
	name: string;
};

/** Metadata associated with the prompt blueprint. Supports additional custom fields beyond the model field. */
export type PromptLayerMetadataInput = {
	model?: PromptLayerModelInput | null;
};

export type PromptLayerModelInput = {
	/** The LLM provider (e.g. openai, anthropic, google, openai.azure, vertexai, mistral, cohere, amazon.bedrock, huggingface). */
	provider: string;
	/** Optional display name for the model configuration. */
	model_config_display_name?: string | null;
	/** The base model name (e.g. for fine-tuned models). */
	base_model?: string | null;
	/** The model name (e.g. gpt-4o, claude-sonnet-4-20250514). */
	name: string;
	/** Model parameters (e.g. temperature, max_tokens, top_p). */
	parameters?: Record<string, PromptLayerJsonValue>;
	/** Display-friendly parameter values shown in the UI. */
	display_params?: Record<string, PromptLayerJsonValue>;
	/** The API type (e.g. chat.completions, responses, images). Used to select the correct API endpoint for the provider. */
	api_type?: string | null;
};

/** Partial update for a single node. */
export type PromptLayerNodeUpdateInput = {
	/** The node type (required for new nodes). */
	node_type?: string | null;
	/** Node configuration to merge. */
	configuration?: Record<string, PromptLayerJsonValue> | null;
	/** Dependencies to replace. */
	dependencies?: Array<string> | null;
	/** Whether this is an output node. */
	is_output_node?: boolean | null;
};

/** An OTLP attribute key-value pair. */
export type PromptLayerOtlpKeyValueInput = {
	key: string;
	/** The attribute value. Exactly one of the value fields must be set. */
	value: {
		stringValue?: string;
		intValue?: string;
		doubleValue?: number;
		boolValue?: boolean;
		arrayValue?: {
			values?: Array<Record<string, PromptLayerJsonValue>>;
		};
	};
};

/** A single OTLP span. See the [OTLP Span spec](https://opentelemetry.io/docs/specs/otel/trace/api/#span) for full details. */
export type PromptLayerOtlpSpanInput = {
	/** Hex-encoded trace ID (32 hex characters / 16 bytes). */
	traceId: string;
	/** Hex-encoded span ID (16 hex characters / 8 bytes). */
	spanId: string;
	/** Hex-encoded parent span ID. Empty or omitted for root spans. */
	parentSpanId?: string;
	/** The name of the span. */
	name: string;
	/** Span kind: 0=UNSPECIFIED, 1=INTERNAL, 2=SERVER, 3=CLIENT, 4=PRODUCER, 5=CONSUMER. */
	kind?: 0 | 1 | 2 | 3 | 4 | 5;
	/** Start time in nanoseconds since Unix epoch, encoded as a string. */
	startTimeUnixNano: string;
	/** End time in nanoseconds since Unix epoch, encoded as a string. */
	endTimeUnixNano?: string;
	/** Span attributes as key-value pairs. GenAI semantic convention attributes (e.g. `gen_ai.request.model`, `gen_ai.usage.input_tokens`) are automatically extracted. */
	attributes?: Array<PromptLayerOtlpKeyValueInput>;
	/** Span status. */
	status?: {
		/** Status code: 0=UNSET, 1=OK, 2=ERROR. */
		code?: 0 | 1 | 2;
		/** Status message (typically set for ERROR status). */
		message?: string;
	};
	/** Span events (e.g. exceptions). */
	events?: Array<{
		timeUnixNano?: string;
		name?: string;
		attributes?: Array<PromptLayerOtlpKeyValueInput>;
	}>;
	/** Links to other spans. */
	links?: Array<{
		traceId?: string;
		spanId?: string;
		attributes?: Array<PromptLayerOtlpKeyValueInput>;
	}>;
};

/** LLM-generated media output (e.g. from image generation tools). */
export type PromptLayerOutputMediaContentInput = {
	type?: 'output_media';
	id?: string | null;
	url: string;
	mime_type?: string;
	media_type?: 'image' | 'video' | 'audio';
	provider_metadata?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerPlaceholderMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content?: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	> | null;
	raw_request_display_role?: string;
	role?: 'placeholder';
	name: string;
};

export type PromptLayerPromptVersionInput = {
	/** The prompt content, either chat or completion. */
	prompt_template:
		| PromptLayerCompletionPromptInput
		| PromptLayerChatPromptInput;
	/** Message describing the changes in this version. Maximum 72 characters. */
	commit_message?: string | null;
	/** Metadata to attach to the prompt version. */
	metadata?: PromptLayerMetadataInput | null;
};

/** Server-side tool use block (e.g. web search, code execution). */
export type PromptLayerServerToolUseContentInput = {
	type?: 'server_tool_use';
	id: string;
	name: string;
	input?: Record<string, PromptLayerJsonValue>;
};

/** Shell tool call block. */
export type PromptLayerShellCallContentInput = {
	type?: 'shell_call';
	id?: string | null;
	call_id?: string | null;
	action?: Record<string, PromptLayerJsonValue>;
	status?: string | null;
};

/** Shell tool output block. */
export type PromptLayerShellCallOutputContentInput = {
	type?: 'shell_call_output';
	id?: string | null;
	call_id?: string | null;
	output?: Array<Record<string, PromptLayerJsonValue>>;
	status?: string | null;
};

export type PromptLayerSpanInput = {
	name: string;
	context: PromptLayerSpanContextInput;
	kind: PromptLayerSpanKindInput;
	parent_id?: string | null;
	start_time: number;
	end_time: number;
	status: PromptLayerSpanStatusInput;
	attributes: Record<string, PromptLayerJsonValue>;
	events?: Array<Record<string, PromptLayerJsonValue>>;
	links?: Array<Record<string, PromptLayerJsonValue>>;
	resource: PromptLayerSpanResourceInput;
	/** Optional request log to create alongside the span. If request times are omitted, they are inherited from the span start/end times. */
	log_request?: PromptLayerLogRequestInput | null;
};

export type PromptLayerSpanContextInput = {
	trace_id: string;
	span_id: string;
	trace_state: string;
};

export type PromptLayerSpanKindInput =
	| 'SpanKind.CLIENT'
	| 'SpanKind.CONSUMER'
	| 'SpanKind.INTERNAL'
	| 'SpanKind.PRODUCER'
	| 'SpanKind.SERVER';

export type PromptLayerSpanResourceInput = {
	attributes: Record<string, string>;
	schema_url: string;
};

export type PromptLayerSpanStatusInput = {
	status_code: PromptLayerStatusCodeInput;
	description?: string | null;
};

export type PromptLayerStatusCodeInput =
	| 'StatusCode.ERROR'
	| 'StatusCode.OK'
	| 'StatusCode.UNSET';

/** A single filter condition on a request log field. */
export type PromptLayerStructuredFilterInput = {
	/** The request log field to filter on. Intent fields are virtual fields that classify request content by tone and do not require any additional logging configuration. `user_intent` classifies the user's message; valid values: `frustrated`, `satisfied`, `curious`. `agent_intent` classifies the… */
	field:
		| 'pl_id'
		| 'prompt_id'
		| 'engine'
		| 'provider_type'
		| 'input_text'
		| 'output_text'
		| 'prompt_version_number'
		| 'input_tokens'
		| 'output_tokens'
		| 'cost'
		| 'latency_ms'
		| 'request_start_time'
		| 'request_end_time'
		| 'status'
		| 'is_json'
		| 'is_tool_call'
		| 'is_plain_text'
		| 'tags'
		| 'metadata_keys'
		| 'metadata'
		| 'tool_names'
		| 'output'
		| 'output_keys'
		| 'input_variables'
		| 'input_variable_keys'
		| 'user_intent'
		| 'agent_intent';
	/** The comparison operator. */
	operator:
		| 'is'
		| 'is_not'
		| 'in'
		| 'not_in'
		| 'contains'
		| 'not_contains'
		| 'starts_with'
		| 'ends_with'
		| 'eq'
		| 'neq'
		| 'gt'
		| 'gte'
		| 'lt'
		| 'lte'
		| 'between'
		| 'before'
		| 'after'
		| 'is_true'
		| 'is_false'
		| 'is_empty'
		| 'is_not_empty'
		| 'is_null'
		| 'is_not_null'
		| 'key_equals'
		| 'key_not_equals'
		| 'key_contains';
	/** The value to compare against. Type depends on the field and operator. */
	value?: (string | number | boolean | Array<PromptLayerJsonValue>) | null;
	/** Required for nested fields (metadata, output, input_variables). Specifies which key within the nested object to filter on. */
	nested_key?: string | null;
};

/** A group of filters combined with AND or OR logic. Can be nested recursively. */
export type PromptLayerStructuredFilterGroupInput = {
	/** How to combine the filters in this group. */
	logic?: 'AND' | 'OR';
	/** List of filters or nested filter groups. */
	filters: Array<
		PromptLayerStructuredFilterInput | PromptLayerStructuredFilterGroupInput
	>;
};

export type PromptLayerSystemMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	>;
	role?: 'system';
	name?: string | null;
};

/** Smart Table column type. Use uppercase backend enum values. Input: TEXT. Reference (Tables only, not in legacy evaluation/workflow enums): COMPOSITION. Computed: all other listed values. Create requests also accept lowercase aliases (text, prompt_template, llm, code, score, comparison,… */
export type PromptLayerTableColumnTypeInput =
	| 'TEXT'
	| 'ABSOLUTE_NUMERIC_DISTANCE'
	| 'AI_DATA_EXTRACTION'
	| 'APPLY_DIFF'
	| 'ASSERT_VALID'
	| 'COALESCE'
	| 'CONDITION'
	| 'CODE_EXECUTION'
	| 'COMBINE_COLUMNS'
	| 'COMPARE'
	| 'COMPOSITION'
	| 'CONTAINS'
	| 'CONVERSATION_SIMULATOR'
	| 'COSINE_SIMILARITY'
	| 'COUNT'
	| 'ENDPOINT'
	| 'FOR_LOOP'
	| 'HUMAN'
	| 'JSON_PATH'
	| 'LLM_ASSERTION'
	| 'MATH_OPERATOR'
	| 'MCP'
	| 'MIN_MAX'
	| 'PARSE_VALUE'
	| 'PROMPT_TEMPLATE'
	| 'REGEX'
	| 'REGEX_EXTRACTION'
	| 'VARIABLE'
	| 'WHILE_LOOP'
	| 'WORKFLOW'
	| 'XML_PATH';

export type PromptLayerTableSheetScorecardStepInput = {
	id?: string | null;
	title: string;
	primitive_type:
		| 'COLUMN_AGGREGATE'
		| 'CONTAINS'
		| 'REGEX'
		| 'ASSERT_VALID'
		| 'COMPARE'
		| 'LLM_ASSERTION'
		| 'TOOL_EVALUATOR'
		| 'CODE_EXECUTION'
		| 'STRUCTURE'
		| 'MAX_TOOL_CALLS'
		| 'NO_INVALID_TOOL_CALLS';
	source_column_ids?: Array<string>;
	weight?: number;
	required?: boolean;
	thresholds?: Record<string, number>;
	primitive_config?: Record<string, PromptLayerJsonValue>;
	score_adapter?: Record<string, PromptLayerJsonValue> | null;
	description?: string | null;
	target_column_id?: string | null;
	evidence_mode?: 'summary' | 'raw' | 'hidden' | null;
	order_index?: number;
	backing_column_id?: string | null;
	config_hash?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PromptLayerTextContentInput = {
	type?: 'text';
	text: string;
	id?: string | null;
	/** Citations and references within the text (web citations, file citations, map citations, container file citations). */
	annotations?: Array<
		| PromptLayerWebAnnotationInput
		| PromptLayerFileAnnotationInput
		| PromptLayerMapAnnotationInput
		| PromptLayerContainerFileAnnotationInput
	> | null;
	thought_signature?: string | null;
};

/** Result from text editor code execution tool. */
export type PromptLayerTextEditorCodeExecutionToolResultContentInput = {
	type?: 'text_editor_code_execution_tool_result';
	tool_use_id: string;
	content?: Record<string, PromptLayerJsonValue>;
};

export type PromptLayerThinkingContentInput = {
	signature?: string | null;
	type?: 'thinking';
	thinking: string;
	id?: string | null;
};

export type PromptLayerToolInput =
	| PromptLayerFunctionToolInput
	| PromptLayerBuiltInToolInput;

export type PromptLayerToolCallInput = {
	tool_id?: string | null;
	id: string;
	type?: 'function';
	function: PromptLayerFunctionCallInput;
};

export type PromptLayerToolMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	>;
	role?: 'tool';
	tool_call_id: string;
	name?: string | null;
};

/** One analytics query. Each chart must use all trace-level or all span-level fields — mixed levels are rejected. Span-level charts do not support timeSeries or metadata breakdowns. */
export type PromptLayerTraceCustomChartSpecInput = {
	/** Stable chart id, unique within the request */
	id: string;
	title?: string;
	chartType:
		| 'bar'
		| 'line'
		| 'area'
		| 'pie'
		| 'donut'
		| 'histogram'
		| 'heatmap'
		| 'treemap'
		| 'sunburst';
	metric?: 'count' | 'sum' | 'avg' | 'min' | 'max' | 'percentile';
	metricField?:
		| 'trace_duration_ms'
		| 'trace_total_cost_usd'
		| 'trace_total_tokens'
		| 'trace_input_tokens'
		| 'trace_output_tokens'
		| 'trace_span_count'
		| 'trace_depth'
		| 'span_duration_ms'
		| 'span_cost_usd'
		| 'span_tokens'
		| 'span_input_tokens'
		| 'span_output_tokens';
	/** Required when metric is percentile */
	percentile?: number;
	groupByField?:
		| 'trace_status'
		| 'trace_name'
		| 'trace_models_used'
		| 'trace_prompt_ids'
		| 'trace_workflow_ids'
		| 'trace_tool_names'
		| 'span_tool_name'
		| 'span_name'
		| 'span_type'
		| 'span_kind'
		| 'span_status';
	/** Heatmap charts only */
	secondaryGroupByField?:
		| 'trace_status'
		| 'trace_name'
		| 'trace_models_used'
		| 'trace_prompt_ids'
		| 'trace_workflow_ids'
		| 'trace_tool_names'
		| 'span_tool_name'
		| 'span_name'
		| 'span_type'
		| 'span_kind'
		| 'span_status';
	/** Histogram charts only */
	histogramField?:
		| 'trace_duration_ms'
		| 'trace_total_cost_usd'
		| 'trace_total_tokens'
		| 'trace_input_tokens'
		| 'trace_output_tokens'
		| 'trace_span_count'
		| 'trace_depth'
		| 'span_duration_ms'
		| 'span_cost_usd'
		| 'span_tokens'
		| 'span_input_tokens'
		| 'span_output_tokens';
	histogramInterval?: number;
	/** Treemap and sunburst charts only */
	hierarchyFields?: Array<
		| 'trace_status'
		| 'trace_name'
		| 'trace_models_used'
		| 'trace_prompt_ids'
		| 'trace_workflow_ids'
		| 'trace_tool_names'
		| 'span_tool_name'
		| 'span_name'
		| 'span_type'
		| 'span_kind'
		| 'span_status'
	>;
	/** Not supported with span-level fields */
	timeSeries?: boolean;
	timeBucket?: 'auto' | 'day' | 'week' | 'month';
	limit?: number;
	/** Multi-series mode; omit metric/metricField when using this */
	series?: Array<{
		key: string;
		label: string;
		metric: 'sum' | 'avg' | 'min' | 'max' | 'percentile';
		metricField:
			| 'trace_duration_ms'
			| 'trace_total_cost_usd'
			| 'trace_total_tokens'
			| 'trace_input_tokens'
			| 'trace_output_tokens'
			| 'trace_span_count'
			| 'trace_depth'
			| 'span_duration_ms'
			| 'span_cost_usd'
			| 'span_tokens'
			| 'span_input_tokens'
			| 'span_output_tokens';
		percentile?: number;
	}>;
};

/** Trace structured filter. field accepts trace-level (trace_*) and span-level (span_*) names. */
export type PromptLayerTraceStructuredFilterInput = {
	/** Trace or span field, e.g. trace_name, trace_start, span_tool_name, span_duration_ms */
	field: string;
	/** Filter operator, e.g. is, in, contains, gt, between, is_not_empty */
	operator: string;
	/** Filter value (type depends on operator) */
	value?: PromptLayerJsonValue;
	/** Key name for nested span field operators (span_attributes, span_resource, span_input_variables) */
	nested_key?: string;
};

/** Nested filter tree. AND/OR are cross-span; SPAN_AND/SPAN_OR require one and the same span to satisfy every/any branch (span-level fields only). */
export type PromptLayerTraceStructuredFilterGroupInput = {
	logic?: 'AND' | 'OR' | 'SPAN_AND' | 'SPAN_OR';
	filters: Array<
		| PromptLayerTraceStructuredFilterInput
		| PromptLayerTraceStructuredFilterGroupInput
	>;
};

export type PromptLayerUserMessageInput = {
	input_variables?: Array<string>;
	template_format?: 'f-string' | 'jinja2';
	content: Array<
		| PromptLayerTextContentInput
		| PromptLayerThinkingContentInput
		| PromptLayerCodeContentInput
		| PromptLayerImageContentInput
		| PromptLayerMediaContentInput
		| PromptLayerMediaVariableInput
		| PromptLayerOutputMediaContentInput
		| PromptLayerServerToolUseContentInput
		| PromptLayerWebSearchToolResultContentInput
		| PromptLayerCodeExecutionResultContentInput
		| PromptLayerMcpListToolsContentInput
		| PromptLayerMcpCallContentInput
		| PromptLayerMcpApprovalRequestContentInput
		| PromptLayerMcpApprovalResponseContentInput
		| PromptLayerBashCodeExecutionToolResultContentInput
		| PromptLayerTextEditorCodeExecutionToolResultContentInput
		| PromptLayerShellCallContentInput
		| PromptLayerShellCallOutputContentInput
		| PromptLayerApplyPatchCallContentInput
		| PromptLayerApplyPatchCallOutputContentInput
	>;
	role?: 'user';
	name?: string | null;
};

export type PromptLayerWebAnnotationInput = {
	type: 'url_citation';
	title: string;
	url: string;
	start_index: number;
	end_index: number;
	cited_text?: string | null;
	encrypted_index?: string | null;
};

export type PromptLayerWebSearchResultInput = {
	type?: 'web_search_result';
	url?: string;
	title?: string;
	encrypted_content?: string;
	page_age?: string | null;
};

/** Results from a web search tool invocation. */
export type PromptLayerWebSearchToolResultContentInput = {
	type?: 'web_search_tool_result';
	tool_use_id: string;
	content?: Array<PromptLayerWebSearchResultInput>;
};

export type PromptLayerWorkflowNodeInput = {
	/** Unique name for the node within this workflow. */
	name: string;
	/** The type of node. Common types include VARIABLE, CODE_EXECUTION, PROMPT_TEMPLATE, ENDPOINT, COMPARE, CONTAINS, LLM_ASSERTION, AI_DATA_EXTRACTION, CODING_AGENT. See Node & Column Types documentation for the complete list. */
	node_type: string;
	/** Node-specific configuration. */
	configuration: Record<string, PromptLayerJsonValue>;
	/** Names of nodes or input variables this node depends on. */
	dependencies?: Array<string>;
	/** Whether this node is an output node. */
	is_output_node: boolean;
};

/** Apply patch tool call block. */
export type PromptLayerApplyPatchCallContent = {
	type?: string | null;
	id?: string | null;
	call_id?: string | null;
	operation?: Record<string, PromptLayerJsonValue> | null;
	status?: string | null;
};

/** Apply patch tool output block. */
export type PromptLayerApplyPatchCallOutputContent = {
	type?: string | null;
	id?: string | null;
	call_id?: string | null;
	output?: string | null;
	status?: string | null;
};

export type PromptLayerAssistantMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	/** This field is deprecated. Please use `tool_calls` field to specify tool calls. */
	function_call?: PromptLayerFunctionCall | null;
	name?: string | null;
	tool_calls?: Array<PromptLayerToolCall> | null;
};

/** Result from bash code execution tool. */
export type PromptLayerBashCodeExecutionToolResultContent = {
	type?: string | null;
	tool_use_id?: string | null;
	content?: Record<string, PromptLayerJsonValue> | null;
};

/** A provider-native built-in tool (e.g. web search, code interpreter, bash). */
export type PromptLayerBuiltInTool = {
	id?: string | null;
	name?: string | null;
	description?: string | null;
	provider?: string | null;
	type?: string | null;
	/** Provider-specific tool configuration. Structure varies by provider and tool type. */
	config?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerCancelTableSheetOperationResponse = {
	success?: boolean | null;
	message?: string | null;
	operation_id?: string | null;
	execution_ids?: Array<string> | null;
	cancelled_cell_count?: number | null;
	not_started_reset_count?: number | null;
	running_invalidated_count?: number | null;
};

export type PromptLayerCancelTableSheetScorecardResponse = {
	success?: boolean | null;
	message?: string | null;
	scorecard?: {
		id?: string | null;
	} | null;
	cancelled_count?: number | null;
	execution_ids?: Array<string> | null;
	calculation_id?: string | null;
};

/** A single cell at the intersection of a column and a row. */
export type PromptLayerCell = {
	id?: string | null;
	sheet_id?: string | null;
	column_id?: string | null;
	row_index?: number | null;
	/** Current computation status of the cell. */
	status?: string | null;
	display_value?: string | null;
	/** Structured cell value (type depends on column type). */
	value?: PromptLayerJsonValue | null;
	error?: string | null;
	/** Hash of the inputs used to compute this cell, used for cache invalidation. */
	input_hash?: string | null;
	/** ISO 8601 timestamp of the last update. */
	updated_at?: string | null;
	/** Execution metrics populated for prompt-template column cells. Present only when the cell has an associated request log. */
	request_metrics?: PromptLayerSmartTableRequestMetrics | null;
	/** Execution ID associated with the current or most recent computed value, when available. */
	execution_id?: string | null;
	/** Sheet version_count when this cell was last computed. Null for text cells, virtual cells, or cells that have not completed computation. */
	last_computed_version?: number | null;
	/** User-visible error message for failed computed cells, when available. */
	error_message?: string | null;
};

export type PromptLayerChatPrompt = {
	messages?: Array<
		| PromptLayerSystemMessage
		| PromptLayerUserMessage
		| PromptLayerAssistantMessage
		| PromptLayerFunctionMessage
		| PromptLayerToolMessage
		| PromptLayerPlaceholderMessage
		| PromptLayerDeveloperMessage
	> | null;
	functions?: Array<PromptLayerFunction> | null;
	tools?: Array<PromptLayerTool> | null;
	function_call?: (string | PromptLayerMessageFunctionCall) | null;
	tool_choice?: (string | PromptLayerChatToolChoice) | null;
	type?: string | null;
	input_variables?: Array<string> | null;
};

export type PromptLayerChatToolChoice = {
	type?: string | null;
	function?: PromptLayerMessageFunctionCall | null;
};

/** Code content block (e.g. from code execution tools). */
export type PromptLayerCodeContent = {
	type?: string | null;
	code?: string | null;
	id?: string | null;
	container_id?: string | null;
};

/** Result from a code execution tool. */
export type PromptLayerCodeExecutionResultContent = {
	type?: string | null;
	output?: string | null;
	outcome?: string | null;
};

/** A column within a Table sheet. */
export type PromptLayerColumn = {
	/** Unique identifier of the column. */
	id?: string | null;
	sheet_id?: string | null;
	/** Workspace that owns this resource; determined by the authenticated request scope. */
	workspace_id?: number | null;
	/** Display title of the column. */
	title?: string | null;
	type?: PromptLayerTableColumnType | null;
	/** Type-specific configuration. Shape depends on the column type. */
	config?: Record<string, PromptLayerJsonValue> | null;
	/** Fractional position rank used for ordering. */
	position_rank?: number | null;
	/** Whether this column is designated as an output column. */
	is_output_column?: boolean | null;
};

export type PromptLayerCompletionPrompt = {
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	input_variables?: Array<string> | null;
	template_format?: string | null;
	type?: string | null;
};

export type PromptLayerConfigureTableSheetScoreResponse = {
	success?: boolean | null;
	message?: string | null;
	score_configuration_id?: string | null;
	/** Returned as null by this endpoint. Use the recalculation endpoint to queue score calculation. */
	status?: string | null;
	/** Always true after updating the score configuration. */
	requires_recalculation?: boolean | null;
	version?: number | null;
};

export type PromptLayerConfigureTableSheetScorecardResponse = {
	success?: boolean | null;
	scorecard?: PromptLayerTableSheetScorecard | null;
	version?: number | null;
};

export type PromptLayerContainerFileAnnotation = {
	type?: string | null;
	container_id?: string | null;
	start_index?: number | null;
	end_index?: number | null;
	filename?: string | null;
	file_id?: string | null;
};

export type PromptLayerCreateFolderSuccessResponse = {
	/** Indicates if the operation was successful */
	success?: boolean | null;
	folder?: PromptLayerFolder | null;
};

export type PromptLayerCreatePromptTemplateResponse = {
	/** The ID of the prompt template. */
	id?: number | null;
	/** The name of the prompt template. */
	prompt_name?: string | null;
	/** The ID of the created prompt version. */
	prompt_version_id?: number | null;
	/** The version number of the prompt template. */
	version_number?: number | null;
	tags?: Array<string> | null;
	release_labels?: Array<string> | null;
	prompt_template?:
		| (PromptLayerCompletionPrompt | PromptLayerChatPrompt)
		| null;
	metadata?: PromptLayerMetadata | null;
	commit_message?: string | null;
	/** External ID mappings attached to the prompt template. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

export type PromptLayerCreateSkillCollectionResponse = {
	success?: boolean | null;
	skill_collection?: PromptLayerSkillCollection | null;
	/** External ID mappings for the skill collection. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

export type PromptLayerCreateSpansBulkResponse = {
	success?: boolean | null;
	spans?: Array<Record<string, PromptLayerJsonValue>> | null;
	request_logs?: Array<Record<string, PromptLayerJsonValue>> | null;
	/** Span IDs that were dropped because they belong to a closed trace. Only present when one or more spans were rejected. */
	rejected_span_ids?: Array<string> | null;
	/** Trace IDs that were closed and caused span rejections. Only present when one or more spans were rejected. */
	rejected_trace_ids?: Array<string> | null;
	/** The reason spans were rejected. Currently only `trace_closed` is possible. Only present when one or more spans were rejected. */
	rejection_reason?: string | null;
};

export type PromptLayerCreateTableResponse = {
	success?: boolean | null;
	message?: string | null;
	table?: PromptLayerTableDetail | null;
	/** The default sheet created when create_default_sheet is true. Omitted when create_default_sheet is false. */
	default_sheet?: PromptLayerSheet | null;
};

export type PromptLayerCreateTableSheetOperationConfirmationResponse = {
	success?: boolean | null;
	requires_confirmation?: boolean | null;
	confirmation_token?: string | null;
	affected_cell_count?: number | null;
	message?: string | null;
};

export type PromptLayerCreateTableSheetOperationNoopResponse = {
	success?: boolean | null;
	cell_count?: number | null;
	virtual_cell_count?: number | null;
	cells?: Array<PromptLayerTableCell> | null;
};

export type PromptLayerCreateTableSheetOperationQueuedResponse = {
	success?: boolean | null;
	operation?: string | null;
	operation_id?: string | null;
	execution_id?: string | null;
	execution_ids?: Array<string> | null;
	cell_count?: number | null;
	version?: number | null;
	status_url?: string | null;
	virtual_cell_count?: number | null;
	cells?: Array<PromptLayerTableCell> | null;
};

export type PromptLayerCreateTableSheetOperationResponse =
	| PromptLayerCreateTableSheetOperationQueuedResponse
	| PromptLayerCreateTableSheetOperationNoopResponse
	| PromptLayerCreateTableSheetOperationConfirmationResponse;

/** Response after creating or patching a workflow. */
export type PromptLayerCreateWorkflowResponse = {
	/** Indicates if the request was successful. */
	success?: boolean | null;
	/** The ID of the workflow. */
	workflow_id?: number | null;
	/** The name of the workflow. */
	workflow_name?: string | null;
	/** The ID of the created workflow version. */
	workflow_version_id?: number | null;
	/** The version number. */
	version_number?: number | null;
	/** The base version this was created from (PATCH only). */
	base_version?: number | null;
	/** Labels attached to this version. */
	release_labels?: Array<string> | null;
	/** Summary of nodes in the workflow. */
	nodes?: Array<{
		id?: string | null;
		name?: string | null;
		node_type?: string | null;
		is_output_node?: boolean | null;
	}> | null;
	/** Required input variables for the workflow. */
	required_input_variables?: Record<string, string> | null;
	/** External ID mappings for the workflow. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

/** Computed result for a single custom analytics query. */
export type PromptLayerCustomAnalyticsResult = {
	/** Echoes the chart id from the request. */
	id?: string | null;
	/** Chart title (echoed from request, or defaults to id). */
	title?: string | null;
	chartType?: string | null;
	/** Series descriptors (one entry per series). For single-metric charts the only entry has key `value`. */
	series?: Array<PromptLayerCustomAnalyticsSeriesMeta> | null;
	/** Rows of chart data. Each row has a `label` string and one numeric key per series. Time-series rows also include `bucketKey` (ISO date string). */
	data?: Array<Record<string, PromptLayerJsonValue>> | null;
	/** Computed ratio insights (multi-series charts only). */
	derivedInsights?: Array<PromptLayerDerivedRatioInsightResult> | null;
};

/** Metadata describing one series in a custom analytics query response. */
export type PromptLayerCustomAnalyticsSeriesMeta = {
	/** Series key (matches keys in each data row). */
	key?: string | null;
	/** Human-readable label. */
	label?: string | null;
	/** Unit hint for rendering axes. */
	unit?: string | null;
};

export type PromptLayerDatasetEntityMetadata = {
	/** Whether the dataset group only has draft versions (no published versions). */
	isDraft?: boolean | null;
	/** The latest published version number of the dataset. */
	latest_version_number?: number | null;
};

export type PromptLayerDeleteTableSheetScorecardResponse = {
	success?: boolean | null;
};

/** A computed ratio insight in the response. */
export type PromptLayerDerivedRatioInsightResult = {
	type?: string | null;
	label?: string | null;
	numeratorSeriesKey?: string | null;
	denominatorSeriesKey?: string | null;
	/** Ratio of numerator total to denominator total. */
	value?: number | null;
};

export type PromptLayerDeveloperMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	name?: string | null;
};

/** This endpoint does not echo any filter fields. */
export type PromptLayerEmptyPublicFilters = Record<
	string,
	PromptLayerJsonValue
>;

/** The type of entity. SNIPPET is a pseudo-entity type representing completion-type prompts. */
export type PromptLayerEntityType = string;

/** Standard error response. Some legacy endpoints may return either message or error. */
export type PromptLayerErrorResponse = {
	/** Indicates that the request failed. */
	success?: boolean | null;
	/** Human-readable error message. */
	message?: string | null;
	/** Machine-readable or fallback error message. */
	error?: string | null;
};

/** Sheet-level and per-column aggregates for execution metrics (price and latency) across all prompt-template columns. */
export type PromptLayerExecutionMetadataAggregates = {
	/** Per-column aggregates keyed by the system-managed metadata column ID. */
	by_column_id?: Record<
		string,
		PromptLayerExecutionMetadataMetricAggregate
	> | null;
	/** Sheet-wide aggregates rolled up across all prompt-template columns. */
	sheet?: {
		/** Aggregates keyed by metric key (`price`, `latency_ms`). */
		by_metric?: Record<
			string,
			PromptLayerExecutionMetadataMetricAggregate
		> | null;
	} | null;
};

/** Aggregated statistics for a single execution metric (e.g. price or latency) across all rows in a sheet. */
export type PromptLayerExecutionMetadataMetricAggregate = {
	/** Internal metric identifier. One of `price` or `latency_ms`. */
	metric_key?: string | null;
	/** Human-readable label for the metric. */
	metric_label?: string | null;
	/** Number of rows that have a value for this metric. */
	count?: number | null;
	/** Sum of all metric values. */
	sum?: number | null;
	/** Average metric value, or null if count is 0. */
	avg?: number | null;
	/** Minimum metric value, or null if count is 0. */
	min?: number | null;
	/** Maximum metric value, or null if count is 0. */
	max?: number | null;
	/** ID of the system-managed metadata column for this metric. Omitted for sheet-level aggregates. */
	column_id?: string | null;
	/** ID of the prompt-template source column. Omitted for sheet-level aggregates. */
	source_column_id?: string | null;
};

/** Customer-defined mapping between a PromptLayer entity and an external system identifier. */
export type PromptLayerExternalId = {
	/** The external system or namespace that owns the ID. */
	source?: string | null;
	/** The identifier for this entity in the external system. */
	external_id?: string | null;
};

export type PromptLayerExternalIdAttachResponse = {
	success?: boolean | null;
	external_id?: PromptLayerExternalId | null;
};

export type PromptLayerExternalIdDeleteResponse = {
	success?: boolean | null;
};

export type PromptLayerExternalIdsListResponse = {
	success?: boolean | null;
	external_ids?: Array<PromptLayerExternalId> | null;
};

export type PromptLayerFileAnnotation = {
	type?: string | null;
	index?: number | null;
	file_id?: string | null;
	filename?: string | null;
};

export type PromptLayerFolder = {
	/** Unique identifier for the folder */
	id?: number | null;
	/** The name of the folder */
	name?: string | null;
	/** Timestamp when the folder was created */
	created_at?: string | null;
	/** Timestamp when the folder was last updated */
	updated_at?: string | null;
	/** JSON array representing the folder hierarchy path. Contains the IDs and names of all parent folders. Null for root-level folders. */
	path?: Array<Record<string, PromptLayerJsonValue>> | null;
	/** ID of the workspace this folder belongs to */
	workspace_id?: number | null;
	/** ID of the parent folder. Null for root-level folders. */
	parent_id?: number | null;
	/** External ID mappings for the folder. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

export type PromptLayerFolderEntitiesCountResponse = {
	/** The number of entities affected by the operation. */
	moved_count?: number | null;
};

export type PromptLayerFolderEntity = {
	/** Unique identifier for the entity */
	id?: number | null;
	/** Name of the entity */
	name?: string | null;
	type?: PromptLayerEntityType | null;
	/** Timestamp when the entity was created */
	created_at?: string | null;
	/** Timestamp when the entity was last updated */
	updated_at?: string | null;
	/** ID of the folder containing this entity. Null for root-level entities. */
	folder_id?: number | null;
	/** Array of folder names representing the entity's location in the folder hierarchy. */
	path?: Array<string> | null;
	/** Type-specific metadata. Included only when include_metadata=true. */
	metadata?:
		| (
				| PromptLayerPromptEntityMetadata
				| PromptLayerWorkflowEntityMetadata
				| PromptLayerDatasetEntityMetadata
				| Record<string, PromptLayerJsonValue>
		  )
		| null;
	/** External ID mappings attached to this entity. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

export type PromptLayerFunction = {
	name?: string | null;
	description?: string | null;
	/** Whether to enable strict schema validation for the function parameters. */
	strict?: boolean | null;
	parameters?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerFunctionCall = {
	name?: string | null;
	arguments?: string | null;
};

export type PromptLayerFunctionMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	name?: string | null;
};

/** A custom function tool definition. */
export type PromptLayerFunctionTool = {
	type?: string | null;
	function?: PromptLayerFunction | null;
};

export type PromptLayerGetPromptTemplateLabelResponse = {
	release_labels?: Array<{
		prompt_version_id?: number | null;
		prompt_version_number?: number | null;
		release_label?: string | null;
		release_label_id?: number | null;
	}> | null;
};

export type PromptLayerGetPromptTemplateRawResponse = {
	success?: boolean | null;
	/** The prompt template ID. */
	id?: number | null;
	/** The name of the prompt template. */
	prompt_name?: string | null;
	/** The version number of the prompt template. */
	version?: number | null;
	/** The workspace this prompt template belongs to. */
	workspace_id?: number | null;
	/** The prompt template content. When resolve_snippets is true (default), snippets are expanded. When false, raw @@@snippet@@@ references are preserved. */
	prompt_template?:
		| (PromptLayerCompletionPrompt | PromptLayerChatPrompt)
		| null;
	/** Model configuration including provider, model name, and parameters. */
	metadata?: PromptLayerMetadata | null;
	/** The commit message for this version. */
	commit_message?: string | null;
	/** Tags associated with the prompt template. */
	tags?: Array<string> | null;
	/** Timestamp when this version was created. */
	created_at?: string | null;
	/** List of snippet references used in this template. */
	snippets?: Array<PromptLayerSnippetReference> | null;
	/** Provider-specific LLM arguments. Only present when include_llm_kwargs=true. Structure is provider-specific and may change without notice. */
	llm_kwargs?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerGetPromptTemplateResponse = {
	id?: number | null;
	prompt_name?: string | null;
	prompt_template?:
		| (PromptLayerCompletionPrompt | PromptLayerChatPrompt)
		| null;
	metadata?: PromptLayerMetadata | null;
	commit_message?: string | null;
	/** When you optionally specify `provider` in the body, `llm_kwargs` will be returned for that specific provider and you can pass these kwargs to the provider's API directly. **Important:** This object's structure is provider-specific and may change without notice as LLM providers update their APIs.… */
	llm_kwargs?: Record<string, PromptLayerJsonValue> | null;
	version?: number | null;
};

export type PromptLayerGetSkillCollectionResponse = {
	success?: boolean | null;
	skill_collection?: PromptLayerSkillCollection | null;
	files?: Record<string, string> | null;
	version?: PromptLayerSkillCollectionVersion | null;
};

export type PromptLayerGetSnippetUsageResponse = {
	success?: boolean | null;
	message?: string | null;
	/** The name of the snippet prompt template */
	snippet_name?: string | null;
	/** List of prompts using this snippet */
	snippet_usage?: Array<{
		/** The ID of the prompt that uses this snippet */
		prompt_registry_id?: number | null;
		/** The name of the prompt that uses this snippet */
		prompt_name?: string | null;
		/** List of version numbers that use this snippet */
		version_numbers?: Array<number> | null;
	}> | null;
	/** Total number of prompts using this snippet */
	total_prompts_using_snippet?: number | null;
	/** List of labels using this snippet */
	label_usage?: Array<{
		/** The ID of the prompt with a label using this snippet */
		prompt_registry_id?: number | null;
		/** The name of the prompt with a label using this snippet */
		prompt_name?: string | null;
		/** The name of the label using this snippet */
		label_name?: string | null;
	}> | null;
	/** Total number of labels using this snippet */
	total_labels_using_snippet?: number | null;
};

export type PromptLayerGetTableSheetOperationResponse = {
	success?: boolean | null;
	operation?: PromptLayerTableSheetOperation | null;
};

export type PromptLayerGetTableSheetScorecardCalculationResponse = {
	success?: boolean | null;
	calculation?: PromptLayerTableSheetScorecardCalculation | null;
	criterion_summaries?: Record<string, PromptLayerJsonValue> | null;
	drift_summary?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerGetTableSheetScorecardRowResponse = {
	success?: boolean | null;
	id?: string | null;
	calculation_id?: string | null;
	scorecard_id?: string | null;
	sheet_id?: string | null;
	row_index?: number | null;
	aggregate_score?: number | null;
	aggregate_verdict?: string | null;
	step_results?: Record<string, PromptLayerJsonValue> | null;
	drift_summary?: Record<string, PromptLayerJsonValue> | null;
	stale_state?: Record<string, PromptLayerJsonValue> | null;
	error_summary?: string | null;
	config_hash?: string | null;
	input_hash?: string | null;
	computed_at?: string | null;
};

export type PromptLayerGetTableSheetVersionResponse = {
	success?: boolean | null;
	version?: PromptLayerTableSheetVersion | null;
};

export type PromptLayerImageContent = {
	type?: string | null;
	image_url?: PromptLayerImageURL | null;
	image_variable?: string | null;
};

export type PromptLayerImageURL = {
	url?: string | null;
	detail?: string | null;
};

export type PromptLayerListFolderEntitiesResponse = {
	/** List of entities matching the query. */
	entities?: Array<PromptLayerFolderEntity> | null;
};

export type PromptLayerListPromptTemplateItem = {
	id?: number | null;
	prompt_name?: string | null;
	prompt_template?:
		| (PromptLayerCompletionPrompt | PromptLayerChatPrompt)
		| null;
	metadata?: PromptLayerMetadata | null;
	commit_message?: string | null;
	/** When you optionally specify `provider` in the body, `llm_kwargs` will be returned for that specific provider and you can pass these kwargs to the provider's API directly. **Important:** This object's structure is provider-specific and may change without notice as LLM providers update their APIs.… */
	llm_kwargs?: Record<string, PromptLayerJsonValue> | null;
	version?: number | null;
	/** External ID mappings attached to the prompt template. */
	external_ids?: Array<PromptLayerExternalId> | null;
	/** Whether this prompt template record is a snippet. */
	is_snippet?: boolean | null;
};

export type PromptLayerListPromptTemplates = {
	has_next?: boolean | null;
	has_prev?: boolean | null;
	items?: Array<PromptLayerListPromptTemplateItem> | null;
	next_num?: number | null;
	prev_num?: number | null;
	page?: number | null;
	pages?: number | null;
	total?: number | null;
};

export type PromptLayerListSkillCollectionsResponse = {
	success?: boolean | null;
	skill_collections?: Array<PromptLayerSkillCollection> | null;
};

export type PromptLayerListTableSheetOperationsResponse = {
	success?: boolean | null;
	sheet_id?: string | null;
	version?: number | null;
	total_cells?: number | null;
	status_counts?: Record<string, number> | null;
	pending_count?: number | null;
	active_operations?: Array<PromptLayerTableSheetOperation> | null;
};

export type PromptLayerListTableSheetScorecardRowsResponse = {
	success?: boolean | null;
	calculation_id?: string | null;
	rows?: Array<PromptLayerTableSheetScorecardRowSummary> | null;
	next_cursor?: number | null;
	verdict_counts?: Record<string, number> | null;
};

export type PromptLayerListTableSheetVersionsResponse = {
	success?: boolean | null;
	/** Items returned on this page. */
	data?: Array<PromptLayerTableSheetVersion> | null;
	pagination?: PromptLayerPublicListPagination | null;
	/** Filters applied to this page. The cursor includes a hash of this filter set, so changing filters while reusing a cursor returns an invalid cursor error. */
	filters?: PromptLayerEmptyPublicFilters | null;
	/** Number of items returned on this page. */
	count?: number | null;
};

export type PromptLayerLogRequestResponse = {
	id?: number | null;
	prompt_version?: PromptLayerPromptVersion | null;
	/** Request status indicating success, warning, or error. */
	status?: string | null;
	/** Categorized error type if status is WARNING or ERROR. */
	error_type?: string | null;
	/** Detailed error message if status is WARNING or ERROR. */
	error_message?: string | null;
};

export type PromptLayerMapAnnotation = {
	type?: string | null;
	title?: string | null;
	url?: string | null;
	place_id?: string | null;
	start_index?: number | null;
	end_index?: number | null;
	cited_text?: string | null;
};

/** MCP tool approval request block. */
export type PromptLayerMcpApprovalRequestContent = {
	type?: string | null;
	id?: string | null;
	name?: string | null;
	arguments?: string | null;
	server_label?: string | null;
};

/** MCP tool approval response block. */
export type PromptLayerMcpApprovalResponseContent = {
	type?: string | null;
	approval_request_id?: string | null;
	approve?: boolean | null;
};

/** MCP tool call block. */
export type PromptLayerMcpCallContent = {
	type?: string | null;
	id?: string | null;
	name?: string | null;
	server_label?: string | null;
	arguments?: string | null;
	output?: string | null;
	error?: (string | Record<string, PromptLayerJsonValue>) | null;
	approval_request_id?: string | null;
};

/** MCP list tools response block. */
export type PromptLayerMcpListToolsContent = {
	type?: string | null;
	id?: string | null;
	server_label?: string | null;
	tools?: Array<Record<string, PromptLayerJsonValue>> | null;
	error?: (string | Record<string, PromptLayerJsonValue>) | null;
};

export type PromptLayerMedia = {
	/** Title of the media */
	title?: string | null;
	/** MIME type of the media. For example, image/png, image/jpeg */
	type?: string | null;
	url?: string | null;
	/** Format of the media data. */
	format?: string | null;
};

export type PromptLayerMediaContent = {
	type?: string | null;
	media?: PromptLayerMedia | null;
};

export type PromptLayerMediaVariable = {
	type?: string | null;
	/** Name of the media variable */
	name?: string | null;
};

export type PromptLayerMessageFunctionCall = {
	name?: string | null;
};

/** Metadata associated with the prompt blueprint. Supports additional custom fields beyond the model field. */
export type PromptLayerMetadata = {
	model?: PromptLayerModel | null;
};

export type PromptLayerMigrateLegacyTableSheetScoreResponse = {
	success?: boolean | null;
	scorecard?: PromptLayerTableSheetScorecard | null;
	converted_count?: number | null;
	skipped?: Array<{
		reason?: string | null;
		score_type?: string | null;
	}> | null;
	legacy_score_deleted?: boolean | null;
	version?: number | null;
};

export type PromptLayerModel = {
	/** The LLM provider (e.g. openai, anthropic, google, openai.azure, vertexai, mistral, cohere, amazon.bedrock, huggingface). */
	provider?: string | null;
	/** Optional display name for the model configuration. */
	model_config_display_name?: string | null;
	/** The base model name (e.g. for fine-tuned models). */
	base_model?: string | null;
	/** The model name (e.g. gpt-4o, claude-sonnet-4-20250514). */
	name?: string | null;
	/** Model parameters (e.g. temperature, max_tokens, top_p). */
	parameters?: Record<string, PromptLayerJsonValue> | null;
	/** Display-friendly parameter values shown in the UI. */
	display_params?: Record<string, PromptLayerJsonValue> | null;
	/** The API type (e.g. chat.completions, responses, images). Used to select the correct API endpoint for the provider. */
	api_type?: string | null;
};

/** Response to an OTLP trace export request. */
export type PromptLayerOtlpExportTraceServiceResponse = {
	/** Present only when some spans were rejected. Null when all spans were accepted. */
	partialSuccess?: {
		/** The number of spans that were rejected. */
		rejectedSpans?: number | null;
		/** A human-readable error message describing why spans were rejected. */
		errorMessage?: string | null;
	} | null;
};

/** LLM-generated media output (e.g. from image generation tools). */
export type PromptLayerOutputMediaContent = {
	type?: string | null;
	id?: string | null;
	url?: string | null;
	mime_type?: string | null;
	media_type?: string | null;
	provider_metadata?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerPlaceholderMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	raw_request_display_role?: string | null;
	role?: string | null;
	name?: string | null;
};

export type PromptLayerPromptEntityMetadata = {
	/** The prompt template type. */
	type?: string | null;
	/** The latest version number of the prompt. */
	latest_version_number?: number | null;
};

export type PromptLayerPromptVersion = {
	/** The prompt content, either chat or completion. */
	prompt_template?:
		| (PromptLayerCompletionPrompt | PromptLayerChatPrompt)
		| null;
	/** Message describing the changes in this version. Maximum 72 characters. */
	commit_message?: string | null;
	/** Metadata to attach to the prompt version. */
	metadata?: PromptLayerMetadata | null;
};

/** Cursor pagination metadata for public table list endpoints. Cursors are opaque and include the active sort, order, cursor value, and a hash of the active filter set. */
export type PromptLayerPublicListPagination = {
	/** Opaque cursor to pass as cursor for the next page, or null when there is no next page. The cursor is valid only with the same sort, order, and filter parameters used to produce it. */
	next_cursor?: string | null;
	/** Reserved for previous-page cursors. Public table list endpoints currently return null. */
	prev_cursor?: string | null;
	/** Whether another page is available. */
	has_more?: boolean | null;
	/** Requested page size. */
	limit?: number | null;
};

export type PromptLayerRecalculateTableSheetScoreResponse = {
	success?: boolean | null;
	score_configuration_id?: string | null;
	status?: string | null;
};

export type PromptLayerRecalculateTableSheetScorecardResponse = {
	success?: boolean | null;
	calculation_id?: string | null;
	status?: string | null;
	version?: number | null;
};

/** Aggregated breakdown row (provider / prompt / tag). */
export type PromptLayerRequestAnalyticsBreakdownEntry = {
	/** Set on provider breakdown rows. */
	provider?: string | null;
	/** Set on prompt breakdown rows. */
	promptId?: string | null;
	/** Set on tag breakdown rows. */
	tag?: string | null;
	requests?: number | null;
	cost?: number | null;
	tokens?: number | null;
	inputTokens?: number | null;
	outputTokens?: number | null;
};

export type PromptLayerRequestAnalyticsCustomAnalyticsResponse = {
	success?: boolean | null;
	/** Results in the same order as the input `customCharts` array. */
	customCharts?: Array<PromptLayerCustomAnalyticsResult> | null;
};

/** Per-dimension (model / prompt template / provider) latency series. Each percentile is a list of `[date, seconds]` pairs. */
export type PromptLayerRequestAnalyticsDimensionLatency = {
	average_latency?: Array<Array<PromptLayerJsonValue>> | null;
	p50_latency?: Array<Array<PromptLayerJsonValue>> | null;
	p90_latency?: Array<Array<PromptLayerJsonValue>> | null;
	p95_latency?: Array<Array<PromptLayerJsonValue>> | null;
};

/** Per-bucket latency percentiles in seconds. Keys are bucket dates (e.g. `2025-03-15`); values are seconds. */
export type PromptLayerRequestAnalyticsLatencyByDay = {
	average_latency?: Record<string, number> | null;
	p50_latency?: Record<string, number> | null;
	p90_latency?: Record<string, number> | null;
	p95_latency?: Record<string, number> | null;
};

/** Aggregated analytics across the matching request logs. Bucket size is selected automatically based on the filter time range (seconds → minutes → hours → days). */
export type PromptLayerRequestAnalyticsResponse = {
	success?: boolean | null;
	/** Bucket-interval metadata describing how the time-series was bucketed. */
	chartInterval?: {
		interval?: string | null;
		bucketSizeMs?: number | null;
		bucketMinutes?: number | null;
	} | null;
	/** Overall average latency across all matching requests, in seconds. */
	averageLatency?: number | null;
	totalCost?: number | null;
	totalTokens?: number | null;
	totalRequests?: number | null;
	totalCachedTokens?: number | null;
	totalThinkingTokens?: number | null;
	/** `totalCachedTokens / total_input_tokens`, or null when there are no input tokens. */
	cacheTokenRatio?: number | null;
	/** Per-bucket time-series. */
	stats?: Array<PromptLayerRequestAnalyticsStat> | null;
	/** List of `[modelName, requestCount]` pairs ordered by usage. */
	mostUsedModels?: Array<Array<PromptLayerJsonValue>> | null;
	/** Map of model name → list of `[date, requestCount]` pairs. */
	modelRequestsByDay?: Record<
		string,
		Array<Array<PromptLayerJsonValue>>
	> | null;
	mostUsedPromptTemplates?: Array<{
		promptId?: string | null;
		requests?: number | null;
		promptName?: string | null;
	}> | null;
	promptTemplateRequestsByDay?: Record<
		string,
		Array<Array<PromptLayerJsonValue>>
	> | null;
	providerRequestsByDay?: Record<
		string,
		Array<Array<PromptLayerJsonValue>>
	> | null;
	latency?: PromptLayerRequestAnalyticsLatencyByDay | null;
	latencyByModelByDay?: Record<
		string,
		PromptLayerRequestAnalyticsDimensionLatency
	> | null;
	latencyByPromptTemplateByDay?: Record<
		string,
		PromptLayerRequestAnalyticsDimensionLatency
	> | null;
	latencyByProviderByDay?: Record<
		string,
		PromptLayerRequestAnalyticsDimensionLatency
	> | null;
	errorTypes?: Array<{
		errorType?: string | null;
		requests?: number | null;
	}> | null;
	providerBreakdown?: Array<PromptLayerRequestAnalyticsBreakdownEntry> | null;
	promptBreakdown?: Array<PromptLayerRequestAnalyticsBreakdownEntry> | null;
	tagsBreakdown?: Array<PromptLayerRequestAnalyticsBreakdownEntry> | null;
	metadataKeysTop?: Array<{
		key?: string | null;
		requests?: number | null;
	}> | null;
	outputKeysTop?: Array<{
		key?: string | null;
		requests?: number | null;
	}> | null;
	toolsLatency?: Array<PromptLayerRequestAnalyticsToolLatency> | null;
	toolsUsageBars?: Array<{
		name?: string | null;
		requests?: number | null;
	}> | null;
	/** Cost and request count breakdown by metadata key-value pairs. When `metadata_cost_breakdown_key` is set in the request, all entries share that key and the `label` equals the value. Otherwise entries span the top key-value combinations and `label` is `key = value`. Ordered by cost descending; up… */
	metadataValueBreakdown?: Array<{
		/** The metadata key. */
		key?: string | null;
		/** The metadata value. */
		value?: string | null;
		/** Display label. Equals `value` when filtered to a single key; equals `key = value` in the aggregate view. */
		label?: string | null;
		/** Number of requests with this key-value pair. */
		requests?: number | null;
		/** Total cost for requests with this key-value pair, in USD. */
		cost?: number | null;
	}> | null;
};

/** One time-series bucket. */
export type PromptLayerRequestAnalyticsStat = {
	/** ISO bucket key (e.g. `2025-03-15`). */
	date?: string | null;
	/** Human-readable bucket label. */
	dateLabel?: string | null;
	requests?: number | null;
	tokens?: number | null;
	inputTokens?: number | null;
	outputTokens?: number | null;
	cost?: number | null;
	/** Average latency in seconds. */
	latency?: number | null;
	cachedTokens?: number | null;
	thinkingTokens?: number | null;
	/** Fraction of requests in the bucket that have a trace. */
	traceShare?: number | null;
	statusCounts?: Record<string, number> | null;
	outputShapeCounts?: {
		json?: number | null;
		toolCall?: number | null;
		plainText?: number | null;
	} | null;
	avgTurnCount?: number | null;
	avgToolCallCount?: number | null;
	toolCallCountP95?: number | null;
};

/** Per-tool latency stats. */
export type PromptLayerRequestAnalyticsToolLatency = {
	toolName?: string | null;
	requests?: number | null;
	avgLatencySeconds?: number | null;
	minLatencySeconds?: number | null;
	maxLatencySeconds?: number | null;
};

export type PromptLayerRequestLogDetailResponse = {
	success?: boolean | null;
	/** Provider-agnostic prompt blueprint that can be replayed. */
	prompt_blueprint?: Record<string, PromptLayerJsonValue> | null;
	request_id?: number | null;
	provider?: string | null;
	model?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
	tokens?: number | null;
	price?: number | null;
	request_start_time?: string | null;
	request_end_time?: string | null;
	latency_ms?: number | null;
	/** Associated trace ID, if available. */
	trace_id?: string | null;
};

export type PromptLayerRequestLogSearchResult = {
	id?: number | null;
	engine?: string | null;
	provider_type?: string | null;
	input_tokens?: number | null;
	output_tokens?: number | null;
	price?: number | null;
	request_start_time?: string | null;
	request_end_time?: string | null;
	latency?: number | null;
	tags_array?: Array<string> | null;
	metadata?: Array<Record<string, PromptLayerJsonValue>> | null;
	scores?: Array<Record<string, PromptLayerJsonValue>> | null;
	prompt_name?: string | null;
};

export type PromptLayerResolveFolderIdResponse = {
	/** The ID of the resolved folder. */
	id?: number | null;
};

/** Response after initiating a workflow execution. */
export type PromptLayerRunWorkflowResponse = {
	/** Indicates if the request was successful. */
	success?: boolean | null;
	/** A message describing the result. */
	message?: string | null;
	/** Warning about missing or unused input variables, if any. */
	warning?: string | null;
	/** The ID of the created workflow execution. */
	workflow_version_execution_id?: number | null;
};

export type PromptLayerSaveSkillCollectionVersionResponse = {
	success?: boolean | null;
	version?: PromptLayerSkillCollectionVersion | null;
};

/** Paginated search results. */
export type PromptLayerSearchRequestLogsResponse = {
	/** Indicates the request was successful. */
	success?: boolean | null;
	/** List of matching request log summaries. */
	items?: Array<PromptLayerRequestLogSearchResult> | null;
	/** Current page number. */
	page?: number | null;
	/** Total number of pages. */
	pages?: number | null;
	/** Number of results per page. */
	per_page?: number | null;
	/** Total number of matching results. */
	total?: number | null;
	/** Whether there are more pages after the current one. */
	has_next?: boolean | null;
	/** Whether there are pages before the current one. */
	has_prev?: boolean | null;
	/** Next page number, or null if on the last page. */
	next_num?: number | null;
	/** Previous page number, or null if on the first page. */
	prev_num?: number | null;
};

export type PromptLayerSearchRequestSuggestionsResponse = {
	success?: boolean | null;
	/** Suggested values for the requested field. */
	values?: Array<string> | null;
};

/** Server-side tool use block (e.g. web search, code execution). */
export type PromptLayerServerToolUseContent = {
	type?: string | null;
	id?: string | null;
	name?: string | null;
	input?: Record<string, PromptLayerJsonValue> | null;
};

/** A sheet within a Table. */
export type PromptLayerSheet = {
	id?: string | null;
	table_id?: string | null;
	/** Workspace that owns this resource; determined by the authenticated request scope. */
	workspace_id?: number | null;
	title?: string | null;
	/** Display order of the sheet within the table (0-based). */
	index?: number | null;
	row_count?: number | null;
	/** Current sheet version number. It increments when sheet data, layout, score configuration, imports, or execution output changes. */
	version_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** Shell tool call block. */
export type PromptLayerShellCallContent = {
	type?: string | null;
	id?: string | null;
	call_id?: string | null;
	action?: Record<string, PromptLayerJsonValue> | null;
	status?: string | null;
};

/** Shell tool output block. */
export type PromptLayerShellCallOutputContent = {
	type?: string | null;
	id?: string | null;
	call_id?: string | null;
	output?: Array<Record<string, PromptLayerJsonValue>> | null;
	status?: string | null;
};

/** A skill collection container in the public API. */
export type PromptLayerSkillCollection = {
	id?: string | null;
	workspace_id?: number | null;
	folder_id?: number | null;
	root_path?: string | null;
	name?: string | null;
	provider?: string | null;
	is_deleted?: boolean | null;
	created_by?: number | null;
	created_at?: string | null;
	updated_by?: number | null;
	updated_at?: string | null;
	/** External ID mappings attached to this skill collection. */
	external_ids?: Array<PromptLayerExternalId> | null;
};

/** A saved version of a skill collection. */
export type PromptLayerSkillCollectionVersion = {
	id?: string | null;
	skill_collection_id?: string | null;
	workspace_id?: number | null;
	number?: number | null;
	root_path_at_version?: string | null;
	provider?: string | null;
	file_paths?: Array<string> | null;
	commit_message?: string | null;
	release_label?: string | null;
	archived?: boolean | null;
	created_by?: number | null;
	user_email?: string | null;
	created_at?: string | null;
};

/** Execution metrics for a prompt-template cell, derived from the underlying request log. */
export type PromptLayerSmartTableRequestMetrics = {
	/** Number of LLM requests made to produce this cell's value. */
	request_count?: number | null;
	/** IDs of the request logs associated with this cell. */
	request_ids?: Array<number> | null;
	/** Total end-to-end latency in milliseconds. */
	latency_ms?: number | null;
	/** Total cost in USD for all requests that produced this cell. */
	price?: number | null;
	/** Total number of input tokens across all requests. */
	input_tokens?: number | null;
	/** Total number of output tokens across all requests. */
	output_tokens?: number | null;
	/** Trace IDs linked to this cell (present when the cell was produced via an OpenTelemetry-traced workflow). */
	trace_ids?: Array<string> | null;
};

export type PromptLayerSnippetReference = {
	/** The name of the snippet prompt template. */
	prompt_name?: string | null;
	/** The version number of the snippet used. */
	version?: number | null;
	/** The release label of the snippet, if applicable. */
	label?: string | null;
};

export type PromptLayerSystemMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	name?: string | null;
};

/** A Table — a versioned, multi-sheet table that can run LLM columns to generate or evaluate data at scale. */
export type PromptLayerTable = {
	/** Unique table identifier. */
	id?: string | null;
	/** Workspace that owns this resource; determined by the authenticated request scope. */
	workspace_id?: number | null;
	title?: string | null;
	folder_id?: number | null;
	/** Number of active sheets. */
	sheet_count?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PromptLayerTableCell = {
	/** Cell UUID, or a virtual cell ID for not-yet-computed output cells. */
	id?: string | null;
	sheet_id?: string | null;
	/** Execution ID associated with the current or most recent computed value, when available. */
	execution_id?: string | null;
	column_id?: string | null;
	row_index?: number | null;
	/** Sheet version_count when this cell was last computed. Null for text cells, virtual cells, or cells that have not completed computation. */
	last_computed_version?: number | null;
	status?: string | null;
	display_value?: string | null;
	input_hash?: string | null;
	/** Structured cell value. Shape depends on the column type. */
	value?: PromptLayerJsonValue | null;
	updated_at?: string | null;
};

/** Smart Table column type. Use uppercase backend enum values. Input: TEXT. Reference (Tables only, not in legacy evaluation/workflow enums): COMPOSITION. Computed: all other listed values. Create requests also accept lowercase aliases (text, prompt_template, llm, code, score, comparison,… */
export type PromptLayerTableColumnType = string;

export type PromptLayerTableDetail = PromptLayerTable & {
	/** Map of sheet_id → row count. */
	sheet_row_counts?: Record<string, number> | null;
};

/** Status of an asynchronous sheet import operation. */
export type PromptLayerTableImportOperation = {
	operation_id?: string | null;
	source?: string | null;
	status?: string | null;
	progress?: number | null;
	message?: string | null;
	rows_added?: number | null;
	row_count?: number | null;
	file_name?: string | null;
	error_message?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PromptLayerTableSheetImportStartResponse = {
	success?: boolean | null;
	message?: string | null;
	operation_id?: string | null;
	operation?: PromptLayerTableImportOperation | null;
	status_url?: string | null;
};

export type PromptLayerTableSheetOperation = {
	operation_id?: string | null;
	operation?: string | null;
	status?: string | null;
	status_counts?: Record<string, number> | null;
	cell_count?: number | null;
	completed_count?: number | null;
	failed_count?: number | null;
	pending_count?: number | null;
	status_url?: string | null;
};

export type PromptLayerTableSheetScoreCellObject = {
	value?: PromptLayerJsonValue | null;
	positive_metric?: boolean | null;
};

export type PromptLayerTableSheetScoreColumn = {
	column_id?: string | null;
	title?: string | null;
	score?: number | null;
	included_count?: number | null;
	excluded_count?: number | null;
	resolved_scoring_type?: string | null;
};

export type PromptLayerTableSheetScoreConfiguration = {
	score_type?: string | null;
	score_config?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerTableSheetScoreHistoryResponse = {
	success?: boolean | null;
	score_history?: {
		points?: Array<Record<string, PromptLayerJsonValue>> | null;
		total_points?: number | null;
		returned_points?: number | null;
		resolution?: string | null;
		range?: string | null;
		max_points?: number | null;
		is_sampled?: boolean | null;
	} | null;
};

export type PromptLayerTableSheetScoreMetric = {
	key?: string | null;
	label?: string | null;
	positive_metric?: boolean | null;
};

export type PromptLayerTableSheetScoreResponse = {
	success?: boolean | null;
	sheet_id?: string | null;
	scoring_type?: string | null;
	columns?: Array<PromptLayerTableSheetScoreColumn> | null;
	aggregate_score?: number | null;
	total_rows?: number | null;
	scored_rows?: number | null;
	excluded_rows?: number | null;
	calculated_at?: string | null;
	score_matrix?: Array<
		Array<(number | string | PromptLayerTableSheetScoreCellObject) | null>
	> | null;
	score_matrix_metrics?: Array<PromptLayerTableSheetScoreMetric> | null;
	status?: string | null;
	score_calculation_error?: string | null;
	has_custom_scoring?: boolean | null;
	score_configuration?: PromptLayerTableSheetScoreConfiguration | null;
	score_type?: string | null;
	overall_score?: number | null;
	details?: Record<string, PromptLayerJsonValue> | null;
	aggregate?: Record<string, PromptLayerJsonValue> | null;
	per_column?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerTableSheetScorecard = {
	id?: string | null;
	workspace_id?: number | null;
	smart_table_id?: string | null;
	sheet_id?: string | null;
	name?: string | null;
	evaluated_column_ids?: Array<string> | null;
	aggregation?: PromptLayerTableSheetScorecardAggregation | null;
	display_config?: Record<string, PromptLayerJsonValue> | null;
	baseline_config?: Record<string, PromptLayerJsonValue> | null;
	status?: string | null;
	stale_state?: PromptLayerTableSheetScorecardStaleState | null;
	latest_calculation_id?: string | null;
	config_hash?: string | null;
	steps?: Array<PromptLayerTableSheetScorecardStep> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PromptLayerTableSheetScorecardAggregation = {
	method?: string | null;
	required_step_failure_behavior?: string | null;
	pass_threshold?: number | null;
	warn_threshold?: number | null;
};

export type PromptLayerTableSheetScorecardCalculation = {
	id?: string | null;
	scorecard_id?: string | null;
	workspace_id?: number | null;
	sheet_id?: string | null;
	sheet_revision?: string | null;
	status?: string | null;
	aggregate_score?: number | null;
	aggregate_verdict?: string | null;
	criterion_summaries?: Record<string, PromptLayerJsonValue> | null;
	drift_summary?: Record<string, PromptLayerJsonValue> | null;
	config_hash?: string | null;
	started_at?: string | null;
	completed_at?: string | null;
	error_summary?: string | null;
};

export type PromptLayerTableSheetScorecardGetResponse = {
	success?: boolean | null;
	scorecard?: PromptLayerTableSheetScorecard | null;
	latest_calculation?: PromptLayerTableSheetScorecardCalculation | null;
	display_calculation?: PromptLayerTableSheetScorecardCalculation | null;
	criterion_summaries?: Record<string, PromptLayerJsonValue> | null;
	drift_summary?: Record<string, PromptLayerJsonValue> | null;
	progress?: {
		scored_rows?: number | null;
		total_rows?: number | null;
		partial_score?: number | null;
	} | null;
};

export type PromptLayerTableSheetScorecardRowSummary = {
	row_index?: number | null;
	aggregate_score?: number | null;
	aggregate_verdict?: string | null;
	drift_summary?: Record<string, PromptLayerJsonValue> | null;
	stale_state?: Record<string, PromptLayerJsonValue> | null;
	error_summary?: string | null;
};

export type PromptLayerTableSheetScorecardStaleState = {
	is_stale?: boolean | null;
	reasons?: Array<string> | null;
	stale_step_ids?: Array<string> | null;
	stale_row_indices?: Array<number> | null;
};

export type PromptLayerTableSheetScorecardStep = {
	id?: string | null;
	title?: string | null;
	primitive_type?: string | null;
	source_column_ids?: Array<string> | null;
	weight?: number | null;
	required?: boolean | null;
	thresholds?: Record<string, number> | null;
	primitive_config?: Record<string, PromptLayerJsonValue> | null;
	score_adapter?: Record<string, PromptLayerJsonValue> | null;
	description?: string | null;
	target_column_id?: string | null;
	evidence_mode?: string | null;
	order_index?: number | null;
	backing_column_id?: string | null;
	config_hash?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type PromptLayerTableSheetVersion = {
	id?: string | null;
	sheet_id?: string | null;
	/** Sequential saved version number for this sheet. */
	version_number?: number | null;
	name?: string | null;
	created_by?: string | null;
	created_at?: string | null;
	metadata?: Record<string, PromptLayerJsonValue> | null;
	deltas?: Array<Record<string, PromptLayerJsonValue>> | null;
	snapshot?: Record<string, PromptLayerJsonValue> | null;
	score?: Record<string, PromptLayerJsonValue> | null;
	score_configuration?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerTextContent = {
	type?: string | null;
	text?: string | null;
	id?: string | null;
	/** Citations and references within the text (web citations, file citations, map citations, container file citations). */
	annotations?: Array<
		| PromptLayerWebAnnotation
		| PromptLayerFileAnnotation
		| PromptLayerMapAnnotation
		| PromptLayerContainerFileAnnotation
	> | null;
	thought_signature?: string | null;
};

/** Result from text editor code execution tool. */
export type PromptLayerTextEditorCodeExecutionToolResultContent = {
	type?: string | null;
	tool_use_id?: string | null;
	content?: Record<string, PromptLayerJsonValue> | null;
};

export type PromptLayerThinkingContent = {
	signature?: string | null;
	type?: string | null;
	thinking?: string | null;
	id?: string | null;
};

export type PromptLayerTool = PromptLayerFunctionTool | PromptLayerBuiltInTool;

export type PromptLayerToolCall = {
	tool_id?: string | null;
	id?: string | null;
	type?: string | null;
	function?: PromptLayerFunctionCall | null;
};

export type PromptLayerToolMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	tool_call_id?: string | null;
	name?: string | null;
};

export type PromptLayerTraceDetailResponse = {
	success?: boolean | null;
	trace_id?: string | null;
	/** Spans in this trace. Spans that created request logs include request_log_id. */
	spans?: Array<Record<string, PromptLayerJsonValue>> | null;
};

export type PromptLayerTrackResponse = {
	success?: boolean | null;
	message?: string | null;
};

export type PromptLayerUpdateSkillCollectionResponse = {
	success?: boolean | null;
	skill_collection?: PromptLayerSkillCollection | null;
};

export type PromptLayerUserMessage = {
	input_variables?: Array<string> | null;
	template_format?: string | null;
	content?: Array<
		| PromptLayerTextContent
		| PromptLayerThinkingContent
		| PromptLayerCodeContent
		| PromptLayerImageContent
		| PromptLayerMediaContent
		| PromptLayerMediaVariable
		| PromptLayerOutputMediaContent
		| PromptLayerServerToolUseContent
		| PromptLayerWebSearchToolResultContent
		| PromptLayerCodeExecutionResultContent
		| PromptLayerMcpListToolsContent
		| PromptLayerMcpCallContent
		| PromptLayerMcpApprovalRequestContent
		| PromptLayerMcpApprovalResponseContent
		| PromptLayerBashCodeExecutionToolResultContent
		| PromptLayerTextEditorCodeExecutionToolResultContent
		| PromptLayerShellCallContent
		| PromptLayerShellCallOutputContent
		| PromptLayerApplyPatchCallContent
		| PromptLayerApplyPatchCallOutputContent
	> | null;
	role?: string | null;
	name?: string | null;
};

export type PromptLayerWebAnnotation = {
	type?: string | null;
	title?: string | null;
	url?: string | null;
	start_index?: number | null;
	end_index?: number | null;
	cited_text?: string | null;
	encrypted_index?: string | null;
};

export type PromptLayerWebSearchResult = {
	type?: string | null;
	url?: string | null;
	title?: string | null;
	encrypted_content?: string | null;
	page_age?: string | null;
};

/** Results from a web search tool invocation. */
export type PromptLayerWebSearchToolResultContent = {
	type?: string | null;
	tool_use_id?: string | null;
	content?: Array<PromptLayerWebSearchResult> | null;
};

export type PromptLayerWorkflowEntityMetadata = {
	/** The latest version number of the workflow. */
	latest_version_number?: number | null;
};

export type PromptLayerOperationInputs = {
	'folderEntities.deleteMany': {
		/** List of entities to delete. */
		entities: Array<PromptLayerEntityReferenceInput>;
		/** When true, recursively deletes all contents of any folders in the entities list. When false, attempting to delete a non-empty folder returns an error. */
		cascade?: boolean;
		/** The ID of the workspace. */
		workspace_id?: number;
	};
	'folderEntities.list': {
		/** The ID of the workspace to list entities from. */
		workspace_id?: number;
		/** The ID of the folder to list entities from. If not provided, lists entities at the workspace root level. */
		folder_id?: number;
		/** Filter entities by type. Can be a single type or a list of types. If not provided, all entity types are returned. */
		filter_type?:
			| 'FOLDER'
			| 'PROMPT'
			| 'SNIPPET'
			| 'WORKFLOW'
			| 'DATASET'
			| 'REPORT'
			| 'AB_TEST'
			| 'INPUT_VARIABLE_SET'
			| Array<
					| 'FOLDER'
					| 'PROMPT'
					| 'SNIPPET'
					| 'WORKFLOW'
					| 'DATASET'
					| 'REPORT'
					| 'AB_TEST'
					| 'INPUT_VARIABLE_SET'
			  >;
		/** Search entities by name (case-insensitive partial match). */
		search_query?: string;
		/** When true, returns all entities recursively within the folder hierarchy instead of only direct children. */
		flatten?: boolean;
		/** When true, includes type-specific metadata for each entity (e.g., prompt type, latest version number). */
		include_metadata?: boolean;
		/** Filter by the creator's email address. */
		created_by_email?: string;
		/** Filter resources created at or after this timestamp. */
		created_after?: string;
		/** Filter resources created at or before this timestamp. */
		created_before?: string;
		/** Filter resources updated at or after this timestamp. */
		updated_after?: string;
		/** Filter resources updated at or before this timestamp. */
		updated_before?: string;
		/** External ID source to filter by. Must be provided with external_id. */
		external_source?: string;
		/** External ID value to filter by. Must be provided with external_source. */
		external_id?: string;
		/** Sort field. */
		sort_by?: 'created_at' | 'updated_at' | 'name' | 'id';
		/** Sort direction. */
		sort_order?: 'asc' | 'desc';
		/** Filter entities by tags. Applies to entity types that support tags. */
		tags?: string | Array<string>;
		/** Use semantic search instead of text matching. Requires search_query. */
		semantic_search?: boolean;
		/** Maximum number of semantic search results to consider. */
		semantic_search_top_k?: number;
		/** Maximum semantic search distance threshold. */
		semantic_search_threshold?: number;
	};
	'folderEntities.move': {
		/** List of entities to move. */
		entities: Array<PromptLayerEntityReferenceInput>;
		/** The ID of the destination folder. If null or not provided, entities are moved to the workspace root. */
		folder_id?: number | null;
		/** The ID of the workspace. */
		workspace_id?: number;
	};
	'folderExternalIds.attach': {
		folder_id: number;
		/** The external system or namespace that owns the ID. */
		source: string;
		/** The identifier for this entity in the external system. */
		external_id: string;
	};
	'folderExternalIds.delete': {
		folder_id: number;
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
	};
	'folderExternalIds.list': {
		folder_id: number;
	};
	'folders.create': {
		/** The name of the folder. Must be unique within its parent folder. */
		name: string;
		/** The ID of the parent folder. If null or not provided, the folder will be created at the root level of the workspace. */
		parent_id?: number | null;
		/** Optional workspace ID. If not provided, uses the workspace associated with your API key. */
		workspace_id?: number;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput>;
	};
	'folders.resolveId': {
		/** The ID of the workspace containing the folder. */
		workspace_id?: number;
		/** Dot-separated folder path to resolve (e.g., "My Folder.Subfolder"). */
		path: string;
	};
	'folders.update': {
		/** The ID of the folder to update. */
		folder_id: number;
		/** The new name for the folder. Must be unique within its parent folder. */
		name: string;
	};
	'promptExternalIds.attach': {
		prompt_template_id: number;
		/** The external system or namespace that owns the ID. */
		source: string;
		/** The identifier for this entity in the external system. */
		external_id: string;
	};
	'promptExternalIds.delete': {
		prompt_template_id: number;
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
	};
	'promptExternalIds.list': {
		prompt_template_id: number;
	};
	'promptLabels.create': {
		prompt_id: number;
		prompt_version_number: number;
		name: string;
	};
	'promptLabels.delete': {
		prompt_label_id: number;
	};
	'promptLabels.list': {
		/** The identifier can be either the prompt name or the prompt id. */
		identifier: string;
	};
	'promptLabels.move': {
		prompt_label_id: number;
		prompt_version_number: number;
	};
	'prompts.get': {
		/** The identifier can be either the prompt name or the prompt id. */
		identifier: string;
	} & PromptLayerGetPromptTemplateInput;
	'prompts.getRaw': {
		/** The identifier can be either the prompt name or the prompt id. */
		identifier: string;
		/** Specific version number to retrieve. Mutually exclusive with `label`. */
		version?: number;
		/** Release label name to retrieve (e.g. 'prod', 'staging'). Mutually exclusive with `version`. */
		label?: string;
		/** When true (default), snippets are expanded in the returned prompt_template. When false, raw @@@snippet@@@ references are preserved. */
		resolve_snippets?: boolean;
		/** When true, includes provider-specific llm_kwargs in the response. Requires model metadata to be set on the template. */
		include_llm_kwargs?: boolean;
	};
	'prompts.list': {
		page?: number;
		per_page?: number;
		/** Filter prompt templates by release label (e.g., 'prod', 'dev', 'staging') */
		label?: string;
		/** Filter prompt templates by name (case-insensitive partial match) */
		name?: string;
		/** Filter prompt templates by tags. Can be a single tag or a list of tags. Only templates whose tags contain all specified values are returned. */
		tags?: string | Array<string>;
		/** Filter prompt templates by status: 'active' (default) returns only active templates, 'deleted' returns only deleted/archived templates, 'all' returns both */
		status?: 'active' | 'deleted' | 'all';
		/** External ID source to filter by. Must be provided with external_id. */
		external_source?: string;
		/** External ID value to filter by. Must be provided with external_source. */
		external_id?: string;
		/** Filter by the creator's email address. */
		created_by_email?: string;
		/** Filter resources created at or after this timestamp. */
		created_after?: string;
		/** Filter resources created at or before this timestamp. */
		created_before?: string;
		/** Filter resources updated at or after this timestamp. */
		updated_after?: string;
		/** Filter resources updated at or before this timestamp. */
		updated_before?: string;
		/** Sort field. */
		sort_by?: 'created_at' | 'updated_at' | 'name' | 'id';
		/** Sort direction. */
		sort_order?: 'asc' | 'desc';
		/** When true, return snippets only. When false, exclude snippets. When omitted, return both prompts and snippets. */
		is_snippet?: boolean;
	};
	'prompts.listSnippetUsage': {
		/** The identifier can be either the prompt name or the prompt id. */
		identifier: string;
		/** Optional specific version number to check usage for */
		prompt_version_number?: number;
	};
	'prompts.publish': {
		/** Template metadata, including prompt name, tags, folder, and workspace fields. */
		prompt_template: PromptLayerBasePromptTemplateInput;
		/** Version content and configuration. */
		prompt_version: PromptLayerPromptVersionInput;
		/** Release labels to create or move to the newly created version. */
		release_labels?: Array<string> | null;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput> | null;
	};
	'prompts.updateVersion': {
		/** The prompt template name or ID. */
		identifier: string;
		/** The base version number to patch from. Mutually exclusive with `label`. If neither is provided, the latest version is used. */
		version?: number | null;
		/** The release label identifying the base version to patch from (e.g. 'prod', 'staging'). Mutually exclusive with `version`. */
		label?: string | null;
		/** Patch for chat template messages. Object keys are message indexes for index-based patching; arrays replace all messages. */
		messages?:
			| (Record<string, PromptLayerJsonValue> | Array<PromptLayerJsonValue>)
			| null;
		/** Patch for tools. Object for index-based patching, array for full replacement, null to remove. Chat templates only. */
		tools?:
			| (Record<string, PromptLayerJsonValue> | Array<PromptLayerJsonValue>)
			| null;
		/** Patch for functions. Object for index-based patching, array for full replacement, null to remove. Chat templates only. */
		functions?:
			| (Record<string, PromptLayerJsonValue> | Array<PromptLayerJsonValue>)
			| null;
		/** Replace the function_call setting. Set to null to remove. Chat templates only. */
		function_call?: (string | Record<string, PromptLayerJsonValue>) | null;
		/** Replace the tool_choice setting. Set to null to remove. Chat templates only. */
		tool_choice?: (string | Record<string, PromptLayerJsonValue>) | null;
		/** Patch for completion template content. Object for index-based patching, array for full replacement. Completion templates only. */
		content?:
			| (Record<string, PromptLayerJsonValue> | Array<PromptLayerJsonValue>)
			| null;
		/** Parameters to shallow-merge into existing model parameters. Existing keys not provided are preserved. */
		model_parameters?: Record<string, PromptLayerJsonValue> | null;
		/** Convenience field to set response_format in model parameters. Cannot be used simultaneously with response_format inside model_parameters. Set to null to remove. */
		response_format?: Record<string, PromptLayerJsonValue> | null;
		/** A message describing the changes in this version. */
		commit_message?: string | null;
		/** Release labels to create or move to the newly created version. */
		release_labels?: Array<string> | null;
	};
	'prompts.upsertByExternalId': {
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
		/** Template metadata, including prompt name, tags, folder, and workspace fields. */
		prompt_template: PromptLayerBasePromptTemplateInput;
		/** Version content and configuration. */
		prompt_version: PromptLayerPromptVersionInput;
		/** Release labels to create or move to the newly created version. */
		release_labels?: Array<string> | null;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput> | null;
	};
	'requests.analyze': {
		/** Nested filter group with AND/OR logic. Use this for complex queries. */
		filter_group?: PromptLayerStructuredFilterGroupInput | null;
		/** Free-text search query. Searches across the prompt input and LLM output text using fuzzy prefix matching. */
		q?: string | null;
		/** Field to sort results by. Does not affect aggregated output for `/requests/analytics`. */
		sort_by?:
			| 'request_start_time'
			| 'input_tokens'
			| 'output_tokens'
			| 'cost'
			| 'latency_ms'
			| 'status'
			| null;
		/** Sort direction. Must be provided together with sort_by. */
		sort_order?: 'asc' | 'desc' | null;
		/** When provided, the analytics response includes a `metadataValueBreakdown` array with cost and request counts for each value of this metadata key. Omit or pass null to get an aggregate breakdown across the top metadata keys. */
		metadata_cost_breakdown_key?: string | null;
	};
	'requests.get': {
		/** The ID of the request to retrieve. */
		request_id: number;
	};
	'requests.listSuggestions': {
		/** Request log field to get suggestions for. */
		field:
			| 'engine'
			| 'provider_type'
			| 'prompt_id'
			| 'prompt'
			| 'tags'
			| 'metadata_keys'
			| 'status'
			| 'tool_names'
			| 'output_keys'
			| 'input_variable_keys'
			| 'metadata_values'
			| 'output_values'
			| 'input_variable_values';
		/** Case-insensitive prefix to filter suggestions. */
		prefix?: string;
		/** Required when field is metadata_values, output_values, or input_variable_values. Specifies which key to get values for. */
		metadata_key?: string;
		/** Filter suggestions to a specific prompt template (only used when field is prompt). */
		prompt_id?: number;
		/** JSON-encoded filter group to scope suggestions to matching requests. */
		filter_group?: string;
	};
	'requests.log': {
		provider: string;
		model: string;
		input: PromptLayerCompletionPromptInput | PromptLayerChatPromptInput;
		output: PromptLayerCompletionPromptInput | PromptLayerChatPromptInput;
		request_start_time: string;
		request_end_time: string;
		/** Model parameters including temperature, max_tokens, etc. Can also include structured output configuration via response_format.json_schema. See documentation for structured output examples. */
		parameters?: Record<string, PromptLayerJsonValue>;
		tags?: Array<string>;
		/** Custom key-value pairs for tracking additional request information. Keys are limited to 1024 characters. */
		metadata?: Record<string, string>;
		prompt_name?: string | null;
		/** The ID of the prompt template used for this request. This is useful for tracking which prompt was used in the request. */
		prompt_id?: number | null;
		prompt_version_number?: number | null;
		prompt_input_variables?: Record<string, PromptLayerJsonValue>;
		input_tokens?: number;
		output_tokens?: number;
		price?: number;
		function_name?: string;
		score?: number;
		api_type?: string | null;
		/** Request status. | Value | Description | |-------|-------------| | `SUCCESS` | Request completed successfully (default) | | `WARNING` | Request succeeded but had issues (e.g., retries, degraded response) | | `ERROR` | Request failed | */
		status?: 'SUCCESS' | 'WARNING' | 'ERROR';
		/** Categorized error type. | Value | Description | Allowed Statuses | |-------|-------------|------------------| | `PROVIDER_RATE_LIMIT` | Rate limit hit on provider API | WARNING, ERROR | | `PROVIDER_QUOTA_LIMIT` | Account quota or spending limit exceeded | WARNING, ERROR | |… */
		error_type?:
			| 'PROVIDER_TIMEOUT'
			| 'PROVIDER_QUOTA_LIMIT'
			| 'PROVIDER_RATE_LIMIT'
			| 'PROVIDER_PARTIAL_RESPONSE'
			| 'PROVIDER_AUTH_ERROR'
			| 'PROVIDER_ERROR'
			| 'TEMPLATE_RENDER_ERROR'
			| 'VARIABLE_MISSING_OR_EMPTY'
			| 'UNKNOWN_ERROR'
			| null;
		/** Detailed error message describing what went wrong. Maximum 1024 characters. */
		error_message?: string | null;
	};
	'requests.queryAnalytics': {
		/** Nested filter group with AND/OR logic. */
		filter_group?: PromptLayerStructuredFilterGroupInput | null;
		/** Free-text search query. */
		q?: string | null;
		/** Accepted for compatibility; does not affect aggregated output. */
		sort_by?:
			| 'request_start_time'
			| 'input_tokens'
			| 'output_tokens'
			| 'cost'
			| 'latency_ms'
			| 'status'
			| null;
		sort_order?: 'asc' | 'desc' | null;
		/** One or more chart definitions to compute. Chart ids must be unique. */
		customCharts: Array<PromptLayerCustomAnalyticsSpecInput>;
	};
	'requests.search': {
		/** Nested filter group with AND/OR logic. Use this for complex queries. */
		filter_group?: PromptLayerStructuredFilterGroupInput | null;
		/** Free-text search query. Searches across the prompt input and LLM output text using fuzzy prefix matching. */
		q?: string | null;
		/** Field to sort results by. Does not affect aggregated output for `/requests/analytics`. */
		sort_by?:
			| 'request_start_time'
			| 'input_tokens'
			| 'output_tokens'
			| 'cost'
			| 'latency_ms'
			| 'status'
			| null;
		/** Sort direction. Must be provided together with sort_by. */
		sort_order?: 'asc' | 'desc' | null;
		/** When provided, the analytics response includes a `metadataValueBreakdown` array with cost and request counts for each value of this metadata key. Omit or pass null to get an aggregate breakdown across the top metadata keys. */
		metadata_cost_breakdown_key?: string | null;
		/** Page number for pagination. Defaults to 1. */
		page?: number | null;
		/** Number of results per page. Defaults to 10, maximum 25. */
		per_page?: number | null;
		/** When true, includes the prompt template name in each result item. Defaults to false. */
		include_prompt_name?: boolean | null;
	};
	'requests.trackGroup': { request_id: number; group_id: number };
	'requests.trackMetadata': {
		/** PromptLayer request ID to update. */
		request_id: number | string;
		/** Metadata dictionary to associate with the request. */
		metadata: Record<string, PromptLayerJsonValue>;
	};
	'requests.trackPrompt': {
		/** Prompt template name to associate with the request. */
		prompt_name: string;
		/** Variables used to render the prompt. */
		prompt_input_variables?: Record<string, PromptLayerJsonValue>;
		/** PromptLayer request ID to update. */
		request_id: number | string;
		/** Prompt template version to associate. */
		version?: (number | string) | null;
		/** Release label to resolve to a prompt template version. */
		label?: string | null;
	};
	'requests.trackScore': {
		/** The `request_id` from tracking a request. */
		request_id: number;
		/** The score you would like to give to this request (0 - 100). */
		score: number;
		/** A name for this request score. If not provided, the score will be tracked as `default`. */
		name?: string;
	};
	'scorecardCalculations.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Scorecard calculation ID. */
		calculation_id: string;
	};
	'scorecardRows.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Zero-based row index. */
		row_index: number;
		/** Calculation ID. Defaults to latest scorecard calculation. */
		calculation_id?: string;
	};
	'scorecardRows.list': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Calculation ID. Defaults to latest scorecard calculation. */
		calculation_id?: string;
		/** Filter rows by aggregate verdict. */
		verdict?: 'pass' | 'warn' | 'fail' | 'error' | 'skipped';
		/** Row-index cursor. Returns rows where row_index is greater than this value. */
		cursor?: number;
		/** Number of rows to return. */
		limit?: number;
	};
	'scorecards.cancel': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		row_indices?: Array<number>;
		step_ids?: Array<string>;
	};
	'scorecards.configure': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		name: string;
		evaluated_column_ids?: Array<string>;
		steps?: Array<PromptLayerTableSheetScorecardStepInput>;
		aggregation: Record<string, PromptLayerJsonValue>;
		display_config?: Record<string, PromptLayerJsonValue> | null;
		baseline_config?: Record<string, PromptLayerJsonValue> | null;
	};
	'scorecards.delete': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
	};
	'scorecards.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
	};
	'scorecards.migrate': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		delete_legacy_score?: boolean;
	};
	'scorecards.recalculate': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		row_indices?: Array<number>;
		step_ids?: Array<string>;
	};
	'sheetCells.get': {
		table_id: string;
		sheet_id: string;
		cell_id: string;
	};
	'sheetCells.recalculate': {
		table_id: string;
		sheet_id: string;
		cell_id: string;
	};
	'sheetCells.recalculateMany': {
		table_id: string;
		sheet_id: string;
		/** List of cell IDs to recalculate. */
		cell_ids: Array<string>;
	};
	'sheetCells.update': {
		table_id: string;
		sheet_id: string;
		cell_id: string;
		/** Human-readable display value. */
		display_value?: string | null;
		/** Structured value to store. */
		value?: PromptLayerJsonValue;
	};
	'sheetColumns.create': {
		table_id: string;
		sheet_id: string;
		title: string;
		type: PromptLayerTableColumnTypeInput;
		/** Type-specific column configuration. */
		config?: Record<string, PromptLayerJsonValue> | null;
		/** Column dependency edges for non-text columns. */
		dependencies?: Array<{
			column_id: string;
			reference_type?: string;
			config_key?: string | null;
			config_meta?: Record<string, PromptLayerJsonValue> | null;
		}> | null;
	};
	'sheetColumns.delete': {
		table_id: string;
		sheet_id: string;
		column_id: string;
	};
	'sheetColumns.list': {
		table_id: string;
		sheet_id: string;
		/** When true, include system-managed metadata columns such as price and latency columns for prompt-template outputs. */
		include_system_columns?: boolean;
		cursor?: string;
		limit?: number;
	};
	'sheetColumns.update': {
		table_id: string;
		sheet_id: string;
		column_id: string;
		title?: string | null;
		config?: Record<string, PromptLayerJsonValue> | null;
		dependencies?: Array<{
			column_id: string;
			reference_type?: string;
			config_key?: string | null;
			config_meta?: Record<string, PromptLayerJsonValue> | null;
		}> | null;
	};
	'sheetImports.get': {
		table_id: string;
		operation_id: string;
	};
	'sheetImports.importFile': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Optional client-provided operation ID. A UUID is generated when omitted. */
		operation_id?: string | null;
		/** CSV file name. Must end with .csv. */
		file_name: string;
		/** Base64-encoded CSV file content. */
		file_content_base64: string;
	};
	'sheetImports.importRequests': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Nested filter group with AND/OR logic. Use this for complex queries. */
		filter_group?: PromptLayerStructuredFilterGroupInput | null;
		/** Free-text request-log search query applied with filter_group. */
		q?: string | null;
		/** Field to sort matching request logs before import. */
		sort_by?:
			| 'request_start_time'
			| 'input_tokens'
			| 'output_tokens'
			| 'cost'
			| 'latency_ms'
			| 'status'
			| null;
		/** Sort direction. Must be provided together with sort_by. */
		sort_order?: 'asc' | 'desc' | null;
		/** Request-log query metadata key used by shared request-log query payloads. */
		metadata_cost_breakdown_key?: string | null;
		/** Optional client-provided operation ID. A UUID is generated when omitted. */
		operation_id?: string | null;
		/** Specific request log IDs to import. */
		request_log_ids?: Array<number> | null;
		/** Input variable names to parse from matching request logs. */
		variables_to_parse?: Array<string>;
		/** Additional request log fields to include as columns. */
		include_fields?: Array<string> | null;
		/** Maximum number of matching request logs to import. */
		limit?: number | null;
	};
	'sheetOperations.cancel': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Operation ID. */
		operation_id: string;
	};
	'sheetOperations.create': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		operation?: 'recalculate';
		/** Columns to recalculate. Text columns cannot be recalculated. */
		column_ids?: Array<string> | null;
		/** Zero-based row indices to recalculate. If omitted, matching cells across all rows are considered. */
		row_ids?: Array<number> | null;
		/** Cell statuses to include. Defaults to stale cells. Pass an empty array to include all statuses. */
		statuses?: Array<
			'STALE' | 'QUEUED' | 'DISPATCHED' | 'RUNNING' | 'COMPLETED' | 'FAILED'
		> | null;
		/** Confirmation token returned when the operation exceeds the confirmation threshold. */
		confirmation_token?: string | null;
	};
	'sheetOperations.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Operation ID. */
		operation_id: string;
	};
	'sheetOperations.list': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
	};
	'sheetRows.append': {
		table_id: string;
		sheet_id: string;
		/** Number of rows to append (1–100). */
		count?: number;
		/** Per-row initial values for text columns. Each element is a map of column_id → value. */
		values?: Array<Record<string, PromptLayerJsonValue>> | null;
	};
	'sheetRows.list': {
		table_id: string;
		sheet_id: string;
		/** When true, include system-managed metadata columns such as price and latency columns for prompt-template outputs. */
		include_system_columns?: boolean;
		/** When true, include sheet-level and per-column aggregates for execution metrics such as price and latency. */
		include_execution_metadata_aggregates?: boolean;
		cursor?: string;
		limit?: number;
		order?: 'asc' | 'desc';
		/** Include column metadata in the response. Defaults to true on the first page. */
		include_columns?: boolean;
		include_row_count?: boolean;
	};
	'sheetScores.configure': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Scoring mode. Required when score_config is provided. */
		score_type?: 'auto' | 'boolean' | 'numeric' | 'custom' | null;
		/** Explicit score configuration. */
		score_config?: Record<string, PromptLayerJsonValue> | null;
		/** Column IDs to score. */
		column_ids?: Array<string> | null;
		/** Column titles to score. Titles must be unique in the sheet. */
		column_names?: Array<string> | null;
		/** Custom scoring code. */
		code?: string | null;
		code_language?: 'PYTHON' | 'JAVASCRIPT';
		/** Values treated as true for boolean scoring. */
		true_values?: Array<string> | null;
		/** Values treated as false for boolean scoring. */
		false_values?: Array<string> | null;
		/** Aggregation mode for assertion-style boolean scoring. */
		assertion_aggregation?: 'all' | 'any' | 'mean' | null;
	};
	'sheetScores.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
	};
	'sheetScores.recalculate': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
	};
	'sheetVersions.create': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Version name. Required when source_version_id is omitted. */
		name?: string | null;
		/** Existing version to restore from while creating a new version. */
		source_version_id?: string | null;
	};
	'sheetVersions.get': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Table sheet version ID. */
		version_id: string;
	};
	'sheetVersions.list': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Cursor returned from the previous page. Public table cursors encode the current sort, order, cursor value, and a hash of the active filters; reuse the cursor with the same sort, order, and filter parameters from the previous request. */
		cursor?: string;
		/** Number of versions to return. */
		limit?: number;
		/** Sort field. Currently supports version_number. */
		sort?: 'version_number';
		/** Sort order. */
		order?: 'asc' | 'desc';
	};
	'sheetVersions.listScoreHistory': {
		/** Table ID. */
		table_id: string;
		/** Table sheet ID. */
		sheet_id: string;
		/** Maximum points to return. */
		max_points?: number;
		/** History range. */
		range?: 'all' | 'last_25' | 'last_50' | 'last_100' | 'last_250';
		/** Point resolution. */
		resolution?: 'auto' | 'raw' | 'min_max_bucket';
	};
	'sheets.create': {
		table_id: string;
		/** Sheet title. Defaults to 'Sheet N' when source is omitted, or to the source file name / 'Request Logs' for imports. */
		title?: string | null;
		/** Display position within the table (0-based). Defaults to appending at the end. */
		index?: number | null;
		/** Optional idempotency key for import operations. Not allowed when source is omitted. */
		operation_id?: string | null;
		/** Optional data source for the sheet. Omit to create a blank sheet with a default Column A scaffold. */
		source?:
			| {
					type: 'file';
					/** Original file name (must end in .csv or .json). */
					file_name: string;
					/** Base64-encoded file content (max 100 MB). */
					file_content_base64: string;
			  }
			| {
					type: 'request_logs';
					/** Specific request log IDs to import. When omitted, filter params are used. */
					request_log_ids?: Array<number> | null;
					prompt_id?: number | null;
					prompt_version_id?: number | null;
					prompt_label_id?: number | null;
					start_time?: string | null;
					end_time?: string | null;
			  };
	};
	'sheets.delete': {
		table_id: string;
		sheet_id: string;
	};
	'sheets.get': {
		table_id: string;
		sheet_id: string;
	};
	'sheets.list': {
		table_id: string;
		cursor?: string;
		limit?: number;
		order?: 'asc' | 'desc';
		prompt_id?: number;
		prompt_version_id?: number;
		prompt_label_id?: number;
	};
	'sheets.update': {
		table_id: string;
		sheet_id: string;
		title?: string | null;
		/** New display position within the table (0-based). */
		index?: number | null;
	};
	'skillCollectionExternalIds.attach': {
		skill_collection_id: string;
		/** The external system or namespace that owns the ID. */
		source: string;
		/** The identifier for this entity in the external system. */
		external_id: string;
	};
	'skillCollectionExternalIds.delete': {
		skill_collection_id: string;
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
	};
	'skillCollectionExternalIds.list': {
		skill_collection_id: string;
	};
	'skillCollections.create': {
		name: string;
		folder_id?: number | null;
		provider?: string | null;
		files?: Array<PromptLayerInitialFileUpdateInput>;
		commit_message?: string | null;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput>;
	};
	'skillCollections.get': {
		/** Skill collection UUID, name, or root_path. */
		identifier: string;
		/** Fetch a version pinned by release label. Mutually exclusive with `version`. */
		label?: string;
		/** Fetch a specific version number. Mutually exclusive with `label`. */
		version?: number;
	};
	'skillCollections.list': {
		/** Filter by the creator's email address. */
		created_by_email?: string;
		/** Filter resources created at or after this timestamp. */
		created_after?: string;
		/** Filter resources created at or before this timestamp. */
		created_before?: string;
		/** Filter resources updated at or after this timestamp. */
		updated_after?: string;
		/** Filter resources updated at or before this timestamp. */
		updated_before?: string;
		/** External ID source to filter by. Must be provided with external_id. */
		external_source?: string;
		/** External ID value to filter by. Must be provided with external_source. */
		external_id?: string;
		/** Sort field. */
		sort_by?: 'created_at' | 'updated_at' | 'name' | 'id';
		/** Sort direction. */
		sort_order?: 'asc' | 'desc';
	};
	'skillCollections.saveVersion': {
		/** Skill collection UUID, name, or root_path. */
		identifier: string;
		file_updates?: Array<PromptLayerFileUpdateInput>;
		moves?: Array<PromptLayerFileMoveInput>;
		deletes?: Array<string>;
		commit_message?: string | null;
		release_label?: string | null;
	};
	'skillCollections.update': {
		/** Skill collection UUID, name, or root_path. */
		identifier: string;
		name?: string | null;
	};
	'tables.create': {
		/** Table title. Defaults to a unique 'Untitled Table' name if omitted. */
		title?: string | null;
		/** Folder to place the table in. */
		folder_id?: number | null;
		/** When true (default), creates Sheet 1 with a Column A text column and one empty row. When false, creates an empty table with no sheets. */
		create_default_sheet?: boolean;
	};
	'tables.delete': {
		table_id: string;
	};
	'tables.get': {
		table_id: string;
	};
	'tables.list': {
		/** Filter by folder ID. */
		folder_id?: number;
		/** Filter by title (case-insensitive contains match). */
		name?: string;
		/** Pagination cursor from a previous response. */
		cursor?: string;
		limit?: number;
		order?: 'asc' | 'desc';
		/** Filter to tables containing a column referencing this prompt. */
		prompt_id?: number;
		prompt_version_id?: number;
		prompt_label_id?: number;
	};
	'tables.update': {
		table_id: string;
		title?: string | null;
		folder_id?: number | null;
	};
	'toolExternalIds.attach': {
		tool_id: number;
		/** The external system or namespace that owns the ID. */
		source: string;
		/** The identifier for this entity in the external system. */
		external_id: string;
	};
	'toolExternalIds.delete': {
		tool_id: number;
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
	};
	'toolExternalIds.list': {
		tool_id: number;
	};
	'toolVariables.create': {
		/** Tool ID (numeric) or name */
		identifier: string;
		/** Environment variable name. Must start with a letter or underscore and contain only letters, digits, and underscores. */
		key: string;
		/** Value to store. May be empty to create a placeholder that the user will fill in later. */
		value?: string;
	};
	'toolVariables.delete': {
		/** Tool ID (numeric) or name */
		identifier: string;
		var_id: number;
	};
	'toolVariables.list': {
		/** Tool ID (numeric) or name */
		identifier: string;
	};
	'toolVariables.update': {
		/** Tool ID (numeric) or name */
		identifier: string;
		var_id: number;
		/** New value for the environment variable. Must be non-empty. */
		value: string;
	};
	'tools.create': {
		/** Tool name (unique per workspace) */
		name: string;
		/** Tool definition in OpenAI function-calling format */
		tool_definition: Record<string, PromptLayerJsonValue>;
		/** Optional human-readable description of the tool */
		description?: string | null;
		/** Folder ID to place tool in */
		folder_id?: number | null;
		/** Commit message for the initial version */
		commit_message?: string | null;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput>;
		/** Optional sandbox-executable body for the tool. When set, PromptLayer auto-runs the body between LLM turns. See the Auto Tool Execution feature page. */
		execution?: {
			type: 'code';
			language: 'python' | 'javascript';
			/** The function BODY only — the signature `def <name>(args):` (Python) or `function <name>(args) { ... }` (JavaScript) is generated automatically. The LLM's arguments arrive as a single `args` object. */
			code: string;
		} | null;
	};
	'tools.createVersion': {
		/** Tool ID (numeric) or name */
		identifier: string;
		/** Tool definition in OpenAI function-calling format */
		tool_definition: Record<string, PromptLayerJsonValue>;
		/** Optional sandbox-executable body. When set, PromptLayer auto-runs the body between LLM turns whenever a prompt uses this version. See Auto Tool Execution. */
		execution?: {
			type: 'code';
			language: 'python' | 'javascript';
			/** The function BODY only — the signature `def <name>(args):` (Python) or `function <name>(args) { ... }` (JavaScript) is generated automatically. LLM arguments arrive as a single `args` object. */
			code: string;
		} | null;
		/** Commit message for the new version */
		commit_message?: string | null;
	};
	'tools.get': {
		/** Tool ID (numeric) or name */
		identifier: string;
		/** Resolve version by label name (e.g. production) */
		label?: string;
		/** Resolve by specific version number */
		version?: string;
	};
	'tools.list': {
		/** Filter by the creator's email address. */
		created_by_email?: string;
		/** Filter resources created at or after this timestamp. */
		created_after?: string;
		/** Filter resources created at or before this timestamp. */
		created_before?: string;
		/** Filter resources updated at or after this timestamp. */
		updated_after?: string;
		/** Filter resources updated at or before this timestamp. */
		updated_before?: string;
		/** External ID source to filter by. Must be provided with external_id. */
		external_source?: string;
		/** External ID value to filter by. Must be provided with external_source. */
		external_id?: string;
		/** Sort field. */
		sort_by?: 'created_at' | 'updated_at' | 'name' | 'id';
		/** Sort direction. */
		sort_order?: 'asc' | 'desc';
	};
	'tools.testExecute': {
		/** Tool ID (numeric) or name */
		identifier: string;
		/** Resolve version by label name (e.g. production). Falls back to latest if neither label nor version supplied. */
		label?: string;
		/** Resolve by specific version number */
		version?: string;
		/** Arguments passed to the tool body. Same shape the LLM would emit — keys match the tool's parameter names. */
		inputs?: Record<string, PromptLayerJsonValue>;
		/** In-flight override of the stored execution config. Lets you test unsaved code. */
		execution?: {
			type: 'code';
			language: 'python' | 'javascript';
			code: string;
		} | null;
		/** In-flight override of the stored tool definition. Used to test against a different function name without saving. */
		tool_definition?: Record<string, PromptLayerJsonValue> | null;
	};
	'traces.close': {
		/** The trace ID to close. */
		trace_id: string;
	};
	'traces.get': {
		/** The trace ID to retrieve spans for. */
		trace_id: string;
	};
	'traces.ingestOtlp': {
		/** When true, all trace IDs in the request are marked as closed after ingestion. Subsequent span writes for those traces will be rejected with HTTP 409. Defaults to false. */
		close_after?: boolean;
		/** An array of ResourceSpans. Each element describes spans from a single instrumented resource. */
		resourceSpans?: Array<{
			/** The resource that produced the spans. */
			resource?: {
				/** Resource attributes as key-value pairs. */
				attributes?: Array<PromptLayerOtlpKeyValueInput>;
			};
			/** An array of ScopeSpans, grouping spans by instrumentation scope. */
			scopeSpans?: Array<{
				/** The instrumentation scope that produced the spans. */
				scope?: {
					name?: string;
					version?: string;
					attributes?: Array<PromptLayerOtlpKeyValueInput>;
					droppedAttributesCount?: number;
				};
				/** Array of Span objects. */
				spans?: Array<PromptLayerOtlpSpanInput>;
			}>;
		}>;
	};
	'traces.ingestSpans': {
		spans: Array<PromptLayerSpanInput>;
		/** When true, all trace IDs in this batch are marked as closed after the spans are persisted. Subsequent span writes for those traces will be rejected with a trace_closed rejection reason. Defaults to false. */
		close_after?: boolean;
	};
	'traces.queryAnalytics': {
		filter_group?: PromptLayerTraceStructuredFilterGroupInput;
		customCharts: Array<PromptLayerTraceCustomChartSpecInput>;
	};
	'workflowExternalIds.attach': {
		workflow_id: number;
		/** The external system or namespace that owns the ID. */
		source: string;
		/** The identifier for this entity in the external system. */
		external_id: string;
	};
	'workflowExternalIds.delete': {
		workflow_id: number;
		/** External ID source. */
		source: string;
		/** External ID value. URL-encode any reserved path characters. */
		external_id: string;
	};
	'workflowExternalIds.list': {
		workflow_id: number;
	};
	'workflowRuns.get': {
		/** The unique identifier of the workflow version execution whose results you want to retrieve. */
		workflow_version_execution_id: number;
		/** When set to true, the response includes all output nodes' results. If omitted or set to false, only the main output is returned. */
		return_all_outputs?: boolean;
	};
	'workflows.create': {
		/** The name for a new workflow. If not provided, a name will be auto-generated. */
		name?: string | null;
		/** The ID of an existing workflow to create a new version for. */
		workflow_id?: number | null;
		/** The name of an existing workflow to create a new version for. */
		workflow_name?: string | null;
		/** The folder ID to place the workflow in. */
		folder_id?: number | null;
		/** A message describing the changes in this version. */
		commit_message?: string | null;
		/** Complete list of workflow nodes. At least one node must be marked is_output_node=true. */
		nodes: Array<PromptLayerWorkflowNodeInput>;
		/** A mapping of variable names to their types. */
		required_input_variables?: Record<string, string>;
		/** Conditional edges between nodes. */
		edges?: Array<PromptLayerEdgeInput> | null;
		/** Labels to attach to this version. */
		release_labels?: Array<string> | null;
		/** Identifiers from other systems. */
		external_ids?: Array<PromptLayerExternalIdInput>;
	};
	'workflows.get': {
		/** The agent ID or name. */
		workflow_id_or_name: string;
		/** Specific version number to retrieve. Mutually exclusive with `label`. */
		version?: number;
		/** Release label name to retrieve (e.g. 'prod', 'staging'). Mutually exclusive with `version`. */
		label?: string;
	};
	'workflows.list': {
		/** Page number for pagination. */
		page?: number;
		/** Number of items per page. */
		per_page?: number;
		/** Filter by the creator's email address. */
		created_by_email?: string;
		/** Filter resources created at or after this timestamp. */
		created_after?: string;
		/** Filter resources created at or before this timestamp. */
		created_before?: string;
		/** Filter resources updated at or after this timestamp. */
		updated_after?: string;
		/** Filter resources updated at or before this timestamp. */
		updated_before?: string;
		/** External ID source to filter by. Must be provided with external_id. */
		external_source?: string;
		/** External ID value to filter by. Must be provided with external_source. */
		external_id?: string;
		/** Sort field. */
		sort_by?: 'created_at' | 'updated_at' | 'name' | 'id';
		/** Sort direction. */
		sort_order?: 'asc' | 'desc';
	};
	'workflows.listLabels': {
		/** The agent ID or name. */
		workflow_id_or_name: string;
	};
	'workflows.run': {
		/** The name of the workflow to execute. */
		workflow_name: string;
		/** Specify a workflow label name to run a specific labeled version. */
		workflow_label_name?: string | null;
		/** Specify a workflow version number to run a specific version. */
		workflow_version_number?: number | null;
		/** A dictionary of metadata key-value pairs. */
		metadata?: Record<string, string> | null;
		/** A dictionary of input variables required by the workflow. */
		input_variables?: Record<string, PromptLayerJsonValue>;
		/** If set to `true`, all outputs from the workflow execution will be returned. */
		return_all_outputs?: boolean;
		/** HTTP URL where execution results are posted asynchronously. When provided, the API returns 202 Accepted immediately. */
		callback_url?: string | null;
	};
	'workflows.update': {
		/** The ID or name of the workflow to update. */
		workflow_id_or_name: string;
		/** The version number to base changes on. Defaults to the latest version. */
		base_version?: number | null;
		/** A message describing the changes. */
		commit_message?: string | null;
		/** Node updates keyed by node name. Provide an object to add/update a node, or null to remove a node. Node configuration is deep-merged; dependencies are replaced. */
		nodes?: Record<string, PromptLayerNodeUpdateInput | null> | null;
		/** If provided, replaces the input variables entirely. */
		required_input_variables?: Record<string, string> | null;
		/** If provided, replaces edges entirely. If omitted, existing edges are copied except edges that reference removed nodes. */
		edges?: Array<PromptLayerEdgeInput> | null;
		/** Labels to move or attach to the newly created workflow version. */
		release_labels?: Array<string> | null;
	};
	'workspaceVariables.create': {
		/** Environment variable name. Must start with a letter or underscore and contain only letters, digits, and underscores. */
		key: string;
		/** Value to store. May be empty to create a placeholder that the user will fill in later. */
		value?: string;
	};
	'workspaceVariables.delete': {
		var_id: number;
	};
	'workspaceVariables.list': Record<string, never>;
	'workspaceVariables.update': {
		var_id: number;
		/** New value for the environment variable. Must be non-empty. */
		value: string;
	};
};

export type PromptLayerOperationOutputs = {
	'folderEntities.deleteMany': PromptLayerFolderEntitiesCountResponse;
	'folderEntities.list': PromptLayerListFolderEntitiesResponse;
	'folderEntities.move': PromptLayerFolderEntitiesCountResponse;
	'folderExternalIds.attach': PromptLayerExternalIdAttachResponse;
	'folderExternalIds.delete': PromptLayerExternalIdDeleteResponse;
	'folderExternalIds.list': PromptLayerExternalIdsListResponse;
	'folders.create': PromptLayerCreateFolderSuccessResponse;
	'folders.resolveId': PromptLayerResolveFolderIdResponse;
	'folders.update': PromptLayerCreateFolderSuccessResponse;
	'promptExternalIds.attach': PromptLayerExternalIdAttachResponse;
	'promptExternalIds.delete': PromptLayerExternalIdDeleteResponse;
	'promptExternalIds.list': PromptLayerExternalIdsListResponse;
	'promptLabels.create': {
		created_at?: string | null;
		id?: number | null;
		name?: string | null;
		prompt_id?: number | null;
		prompt_version_id?: number | null;
	};
	'promptLabels.delete': {
		/** PromptLayer accepted the call; it answered with no body. */
		success: true;
	};
	'promptLabels.list': PromptLayerGetPromptTemplateLabelResponse;
	'promptLabels.move': {
		created_at?: string | null;
		id?: number | null;
		name?: string | null;
		prompt_id?: number | null;
		prompt_version_id?: number | null;
	};
	'prompts.get': PromptLayerGetPromptTemplateResponse;
	'prompts.getRaw': PromptLayerGetPromptTemplateRawResponse;
	'prompts.list': PromptLayerListPromptTemplates;
	'prompts.listSnippetUsage': PromptLayerGetSnippetUsageResponse;
	'prompts.publish': PromptLayerCreatePromptTemplateResponse;
	'prompts.updateVersion': PromptLayerCreatePromptTemplateResponse;
	'prompts.upsertByExternalId': PromptLayerCreatePromptTemplateResponse;
	'requests.analyze': PromptLayerRequestAnalyticsResponse;
	'requests.get': PromptLayerRequestLogDetailResponse;
	'requests.listSuggestions': PromptLayerSearchRequestSuggestionsResponse;
	'requests.log': PromptLayerLogRequestResponse;
	'requests.queryAnalytics': PromptLayerRequestAnalyticsCustomAnalyticsResponse;
	'requests.search': PromptLayerSearchRequestLogsResponse;
	'requests.trackGroup': { success?: boolean | null; message?: string | null };
	'requests.trackMetadata': PromptLayerTrackResponse;
	'requests.trackPrompt': PromptLayerTrackResponse;
	'requests.trackScore': {
		success?: boolean | null;
		message?: string | null;
	};
	'scorecardCalculations.get': PromptLayerGetTableSheetScorecardCalculationResponse;
	'scorecardRows.get': PromptLayerGetTableSheetScorecardRowResponse;
	'scorecardRows.list': PromptLayerListTableSheetScorecardRowsResponse;
	'scorecards.cancel': PromptLayerCancelTableSheetScorecardResponse;
	'scorecards.configure': PromptLayerConfigureTableSheetScorecardResponse;
	'scorecards.delete': PromptLayerDeleteTableSheetScorecardResponse;
	'scorecards.get': PromptLayerTableSheetScorecardGetResponse;
	'scorecards.migrate': PromptLayerMigrateLegacyTableSheetScoreResponse;
	'scorecards.recalculate': PromptLayerRecalculateTableSheetScorecardResponse;
	'sheetCells.get': {
		success?: boolean | null;
		cell?: PromptLayerCell | null;
	};
	'sheetCells.recalculate':
		| PromptLayerErrorResponse
		| {
				success?: boolean | null;
				execution_id?: string | null;
				cell_count?: number | null;
		  };
	'sheetCells.recalculateMany':
		| PromptLayerErrorResponse
		| {
				success?: boolean | null;
				execution_id?: string | null;
				cell_count?: number | null;
				selected_cell_count?: number | null;
		  };
	'sheetCells.update': {
		success?: boolean | null;
		cell?: PromptLayerCell | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
		/** Number of downstream cells marked stale due to this edit. */
		stale_count?: number | null;
	};
	'sheetColumns.create': {
		success?: boolean | null;
		column?: PromptLayerColumn | null;
		cells?: Array<PromptLayerCell> | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
	};
	'sheetColumns.delete': {
		success?: boolean | null;
		message?: string | null;
		/** Number of stale cells on the sheet after downstream dependency propagation. */
		stale_count?: number | null;
		/** Current sheet version_count after the column is deleted. */
		version?: number | null;
	};
	'sheetColumns.list': {
		data?: Array<PromptLayerColumn> | null;
		next_cursor?: string | null;
		has_more?: boolean | null;
	};
	'sheetColumns.update': {
		success?: boolean | null;
		column?: PromptLayerColumn | null;
		requires_recalculation?: boolean | null;
		affected_column_ids?: Array<string> | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
	};
	'sheetImports.get': {
		success?: boolean | null;
		operation?: PromptLayerTableImportOperation | null;
	};
	'sheetImports.importFile': PromptLayerTableSheetImportStartResponse;
	'sheetImports.importRequests': PromptLayerTableSheetImportStartResponse;
	'sheetOperations.cancel': PromptLayerCancelTableSheetOperationResponse;
	'sheetOperations.create': PromptLayerCreateTableSheetOperationResponse;
	'sheetOperations.get': PromptLayerGetTableSheetOperationResponse;
	'sheetOperations.list': PromptLayerListTableSheetOperationsResponse;
	'sheetRows.append': {
		success?: boolean | null;
		rows_created?: number | null;
		start_row_index?: number | null;
		row_indices?: Array<number> | null;
		rows?: Array<{
			row_index?: number | null;
			cells?: Record<string, PromptLayerCell> | null;
		}> | null;
		cell_count?: number | null;
		row_count?: number | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
	};
	'sheetRows.list': {
		/** Each item represents one row. */
		data?: Array<{
			row_index?: number | null;
			/** Map of column_id (UUID string) → cell object. */
			cells?: Record<string, PromptLayerCell> | null;
		}> | null;
		next_cursor?: string | null;
		has_more?: boolean | null;
		row_count?: number | null;
		columns?: Array<PromptLayerColumn> | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
		/** Sheet-level and per-column aggregates for price and latency metrics. Only present when `include_execution_metadata_aggregates=true`. */
		execution_metadata_aggregates?: PromptLayerExecutionMetadataAggregates | null;
	};
	'sheetScores.configure': PromptLayerConfigureTableSheetScoreResponse;
	'sheetScores.get': PromptLayerTableSheetScoreResponse;
	'sheetScores.recalculate': PromptLayerRecalculateTableSheetScoreResponse;
	'sheetVersions.create': PromptLayerGetTableSheetVersionResponse;
	'sheetVersions.get': PromptLayerGetTableSheetVersionResponse;
	'sheetVersions.list': PromptLayerListTableSheetVersionsResponse;
	'sheetVersions.listScoreHistory': PromptLayerTableSheetScoreHistoryResponse;
	'sheets.create':
		| {
				success?: boolean | null;
				sheet?: PromptLayerSheet | null;
		  }
		| {
				success?: boolean | null;
				message?: string | null;
				operation_id?: string | null;
				operation?: PromptLayerTableImportOperation | null;
				sheet?: PromptLayerSheet | null;
		  };
	'sheets.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'sheets.get': {
		success?: boolean | null;
		sheet?: PromptLayerSheet | null;
	};
	'sheets.list': {
		data?: Array<PromptLayerSheet> | null;
		next_cursor?: string | null;
		has_more?: boolean | null;
	};
	'sheets.update': {
		success?: boolean | null;
		sheet?: PromptLayerSheet | null;
		/** Current sheet version_count for this response. It matches the sheet's version_count after any committed changes. */
		version?: number | null;
	};
	'skillCollectionExternalIds.attach': PromptLayerExternalIdAttachResponse;
	'skillCollectionExternalIds.delete': PromptLayerExternalIdDeleteResponse;
	'skillCollectionExternalIds.list': PromptLayerExternalIdsListResponse;
	'skillCollections.create': PromptLayerCreateSkillCollectionResponse;
	'skillCollections.get': PromptLayerGetSkillCollectionResponse;
	'skillCollections.list': PromptLayerListSkillCollectionsResponse;
	'skillCollections.saveVersion': PromptLayerSaveSkillCollectionVersionResponse;
	'skillCollections.update': PromptLayerUpdateSkillCollectionResponse;
	'tables.create': PromptLayerCreateTableResponse;
	'tables.delete': {
		success?: boolean | null;
		message?: string | null;
	};
	'tables.get': {
		success?: boolean | null;
		table?: PromptLayerTableDetail | null;
	};
	'tables.list': {
		data?: Array<PromptLayerTable> | null;
		next_cursor?: string | null;
		has_more?: boolean | null;
	};
	'tables.update': {
		success?: boolean | null;
		table?: PromptLayerTableDetail | null;
	};
	'toolExternalIds.attach': PromptLayerExternalIdAttachResponse;
	'toolExternalIds.delete': PromptLayerExternalIdDeleteResponse;
	'toolExternalIds.list': PromptLayerExternalIdsListResponse;
	'toolVariables.create': {
		success?: boolean | null;
		tool_env_var?: {
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		} | null;
	};
	'toolVariables.delete': {
		success?: boolean | null;
	};
	'toolVariables.list': {
		success?: boolean | null;
		tool_env_vars?: Array<{
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		}> | null;
	};
	'toolVariables.update': {
		success?: boolean | null;
		tool_env_var?: {
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		} | null;
	};
	'tools.create': {
		success?: boolean | null;
		tool_registry?: Record<string, PromptLayerJsonValue> | null;
		version?: Record<string, PromptLayerJsonValue> | null;
		/** External ID mappings for the tool. */
		external_ids?: Array<PromptLayerExternalId> | null;
	};
	'tools.createVersion': {
		success?: boolean | null;
		version?: Record<string, PromptLayerJsonValue> | null;
	};
	'tools.get': {
		success?: boolean | null;
		tool_registry?: {
			id?: number | null;
			name?: string | null;
			description?: string | null;
			workspace_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			labels?: Array<Record<string, PromptLayerJsonValue>> | null;
			/** Resolved version object — includes `tool_definition` and (if set) `execution: { type, language, code }`. */
			version?: Record<string, PromptLayerJsonValue> | null;
			tool_definition?: Record<string, PromptLayerJsonValue> | null;
		} | null;
	};
	'tools.list': {
		success?: boolean | null;
		tool_registries?: Array<{
			id?: number | null;
			name?: string | null;
			description?: string | null;
			workspace_id?: number | null;
			folder_id?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** External ID mappings attached to this tool. */
			external_ids?: Array<PromptLayerExternalId> | null;
		}> | null;
	};
	'tools.testExecute': {
		success?: boolean | null;
		message?: string | null;
		result?: {
			status?: string | null;
			/** The tool body's return value (any JSON-serializable type). Present on status="success". */
			result?: PromptLayerJsonValue | null;
			stdout?: string | null;
			stderr?: string | null;
			duration_ms?: number | null;
			/** Present on status="error". Includes `type` and `message`. */
			error?: Record<string, PromptLayerJsonValue> | null;
		} | null;
	};
	'traces.close': {
		success?: boolean | null;
		closure?: {
			id?: string | null;
			workspace_id?: number | null;
			trace_id?: string | null;
			status?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	};
	'traces.get': PromptLayerTraceDetailResponse;
	'traces.ingestOtlp': PromptLayerOtlpExportTraceServiceResponse;
	'traces.ingestSpans': PromptLayerCreateSpansBulkResponse;
	'traces.queryAnalytics': PromptLayerRequestAnalyticsCustomAnalyticsResponse;
	'workflowExternalIds.attach': PromptLayerExternalIdAttachResponse;
	'workflowExternalIds.delete': PromptLayerExternalIdDeleteResponse;
	'workflowExternalIds.list': PromptLayerExternalIdsListResponse;
	'workflowRuns.get':
		| Record<
				string,
				{
					/** The status of the node execution. */
					status?: string | null;
					/** The output value of the node. */
					value?: PromptLayerJsonValue | null;
					/** Error message if the node failed. */
					error_message?: string | null;
					/** Raw error message if the node failed. */
					raw_error_message?: string | null;
					/** Whether this node is an output node. */
					is_output_node?: boolean | null;
				}
		  >
		| PromptLayerJsonValue;
	'workflows.create': PromptLayerCreateWorkflowResponse;
	'workflows.get': {
		success?: boolean | null;
		/** Unique identifier for the agent */
		workflow_id?: number | null;
		/** Name of the agent */
		workflow_name?: string | null;
		/** Version number */
		version?: number | null;
		/** Unique identifier for this version */
		workflow_version_id?: number | null;
		/** Commit message for this version */
		commit_message?: string | null;
		/** Input variable names mapped to their types */
		required_input_variables?: Record<string, string> | null;
		/** Release labels attached to this version */
		release_labels?: Array<string> | null;
		/** ISO 8601 timestamp of when this version was created */
		created_at?: string | null;
		/** Full node definitions including configuration and dependencies */
		nodes?: Array<{
			/** UUID of the node */
			id?: string | null;
			/** Version ID this node belongs to */
			workflow_version_id?: number | null;
			/** Node name (unique within a version) */
			name?: string | null;
			/** Type of node (e.g. PROMPT_TEMPLATE, CODE_EXECUTION, VARIABLE) */
			node_type?: string | null;
			/** Whether this node is an output node */
			is_output_node?: boolean | null;
			/** Full node configuration (structure depends on node_type) */
			configuration?: Record<string, PromptLayerJsonValue> | null;
			/** Names of nodes this node depends on */
			dependencies?: Array<string> | null;
		}> | null;
		/** Connections between nodes with optional conditionals */
		edges?: Array<{
			/** UUID of the edge */
			id?: string | null;
			/** Name of the source node */
			source_node_name?: string | null;
			/** Name of the target node */
			target_node_name?: string | null;
			/** Whether all conditionals must be true (AND) or any (OR) */
			is_and?: boolean | null;
			/** Conditional rules for this edge */
			conditionals?: Array<Record<string, PromptLayerJsonValue>> | null;
		}> | null;
	};
	'workflows.list': {
		items?: Array<{
			/** Unique identifier for the workflow */
			id?: number | null;
			/** ID of the workspace this workflow belongs to */
			workspace_id?: number | null;
			/** ID of the user who created this workflow */
			user_id?: number | null;
			/** Name of the workflow */
			name?: string | null;
			/** Whether the workflow is deleted */
			is_deleted?: boolean | null;
			/** The latest version number of the workflow */
			latest_version_number?: number | null;
			/** Array of release label names associated with the workflow */
			release_labels?: Array<string> | null;
			/** External ID mappings attached to this workflow. */
			external_ids?: Array<PromptLayerExternalId> | null;
		}> | null;
		/** Current page number */
		page?: number | null;
		/** Number of items per page */
		per_page?: number | null;
		/** Total number of items */
		total?: number | null;
		/** Total number of pages */
		pages?: number | null;
		/** Whether there is a next page */
		has_next?: boolean | null;
		/** Whether there is a previous page */
		has_prev?: boolean | null;
		/** Next page number if available */
		next_num?: number | null;
		/** Previous page number if available */
		prev_num?: number | null;
	};
	'workflows.listLabels': {
		success?: boolean | null;
		release_labels?: Array<{
			/** Label name (e.g. 'prod', 'staging') */
			release_label?: string | null;
			/** Unique identifier for the label */
			release_label_id?: number | null;
			/** Version ID this label points to */
			workflow_version_id?: number | null;
			/** Version number this label points to */
			workflow_version_number?: number | null;
		}> | null;
	};
	'workflows.run': PromptLayerRunWorkflowResponse;
	'workflows.update': PromptLayerCreateWorkflowResponse;
	'workspaceVariables.create': {
		success?: boolean | null;
		workspace_env_var?: {
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		} | null;
	};
	'workspaceVariables.delete': {
		success?: boolean | null;
	};
	'workspaceVariables.list': {
		success?: boolean | null;
		workspace_env_vars?: Array<{
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		}> | null;
	};
	'workspaceVariables.update': {
		success?: boolean | null;
		workspace_env_var?: {
			id?: number | null;
			key?: string | null;
			/** Last 4 characters of the stored value. Null or empty when the value is empty. */
			value_suffix?: string | null;
			/** True when the value has not been set yet (placeholder created by the AI assistant). */
			is_empty?: boolean | null;
			created_at?: string | null;
			updated_at?: string | null;
			/** Present on workspace-scoped env vars. */
			workspace_id?: number | null;
			/** Present on tool-scoped env vars. */
			tool_registry_id?: number | null;
		} | null;
	};
};
