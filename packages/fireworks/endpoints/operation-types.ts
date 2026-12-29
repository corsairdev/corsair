// Generated from Fireworks's OpenAPI spec (https://docs.fireworks.ai/api-reference/introduction,
// fetched 2026-12-08); fireworks-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type FireworksJsonValue =
	| null
	| boolean
	| number
	| string
	| FireworksJsonValue[]
	| { [key: string]: FireworksJsonValue | undefined };

export const FIREWORKS_OPERATION_IDS = [
	'accelerators.getUsage',
	'accounts.get',
	'accounts.list',
	'auditLogs.list',
	'batchInferenceJobs.create',
	'batchInferenceJobs.delete',
	'batchInferenceJobs.get',
	'batchInferenceJobs.list',
	'billing.getSummary',
	'billing.getUsage',
	'billing.queryCosts',
	'datasets.delete',
	'datasets.get',
	'datasets.list',
	'deploymentShapes.get',
	'deploymentShapes.versions.get',
	'deploymentShapes.versions.list',
	'deploymentShapes.versions.match',
	'deployments.create',
	'deployments.delete',
	'deployments.get',
	'deployments.list',
	'deployments.scale',
	'deployments.undelete',
	'deployments.update',
	'dpoJobs.create',
	'dpoJobs.delete',
	'dpoJobs.get',
	'dpoJobs.getMetricsUrl',
	'dpoJobs.list',
	'dpoJobs.resume',
	'embeddings.create',
	'fineTuningJobs.create',
	'fineTuningJobs.delete',
	'fineTuningJobs.get',
	'fineTuningJobs.list',
	'fineTuningJobs.resume',
	'inference.generateChat',
	'inference.generateMessage',
	'inference.generateText',
	'loraAdapters.create',
	'loraAdapters.delete',
	'loraAdapters.get',
	'loraAdapters.list',
	'loraAdapters.update',
	'models.create',
	'models.delete',
	'models.get',
	'models.getDownloadUrl',
	'models.getUploadUrl',
	'models.list',
	'models.prepare',
	'models.update',
	'models.validateUpload',
	'policy.get',
	'policy.update',
	'quotas.get',
	'quotas.list',
	'quotas.update',
	'reinforcementJobs.create',
	'reinforcementJobs.delete',
	'reinforcementJobs.get',
	'reinforcementJobs.list',
	'reinforcementJobs.resume',
	'reranking.run',
	'reservations.get',
	'reservations.list',
	'responses.create',
	'responses.delete',
	'responses.get',
	'responses.list',
	'routers.create',
	'routers.delete',
	'routers.get',
	'routers.list',
	'routers.update',
	'secrets.create',
	'secrets.delete',
	'secrets.get',
	'secrets.list',
	'secrets.update',
	'users.apiKeys.create',
	'users.apiKeys.delete',
	'users.apiKeys.list',
	'users.create',
	'users.get',
	'users.list',
	'users.update',
] as const;

export type FireworksOperationId = (typeof FIREWORKS_OPERATION_IDS)[number];

export type FireworksAnthropicMessagesAnthropicBase64ImageSourceInput = {
	data: string;
	media_type: 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp';
	type: 'base64';
};

export type FireworksAnthropicMessagesAnthropicBase64PDFSourceInput = {
	data: string;
	media_type: 'application/pdf';
	type: 'base64';
};

export type FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput = {
	/** The time-to-live for the cache control breakpoint. This may be one the following values: - `5m`: 5 minutes - `1h`: 1 hour Defaults to `5m`. */
	ttl?: '5m' | '1h';
	type: 'ephemeral';
};

export type FireworksAnthropicMessagesAnthropicContentBlockSourceInput = {
	content:
		| string
		| Array<
				| FireworksAnthropicMessagesAnthropicRequestTextBlockInput
				| FireworksAnthropicMessagesAnthropicRequestImageBlockInput
		  >;
	type: 'content';
};

/** All possible effort levels. */
export type FireworksAnthropicMessagesAnthropicEffortLevelInput =
	| 'low'
	| 'medium'
	| 'high'
	| 'max';

export type FireworksAnthropicMessagesAnthropicInputContentBlockInput =
	| FireworksAnthropicMessagesAnthropicRequestTextBlockInput
	| FireworksAnthropicMessagesAnthropicRequestImageBlockInput
	| FireworksAnthropicMessagesAnthropicRequestDocumentBlockInput
	| FireworksAnthropicMessagesAnthropicRequestThinkingBlockInput
	| FireworksAnthropicMessagesAnthropicRequestRedactedThinkingBlockInput
	| FireworksAnthropicMessagesAnthropicRequestToolUseBlockInput
	| FireworksAnthropicMessagesAnthropicRequestToolResultBlockInput;

export type FireworksAnthropicMessagesAnthropicInputMessageInput = {
	content:
		| string
		| Array<FireworksAnthropicMessagesAnthropicInputContentBlockInput>;
	role: 'user' | 'assistant';
};

export type FireworksAnthropicMessagesAnthropicInputSchemaInput = {
	properties?: Record<string, FireworksJsonValue> | null;
	required?: Array<string> | null;
	type: 'object';
};

export type FireworksAnthropicMessagesAnthropicJsonOutputFormatInput = {
	/** The JSON schema of the format */
	schema: Record<string, FireworksJsonValue>;
	type: 'json_schema';
};

export type FireworksAnthropicMessagesAnthropicMetadataInput = {
	/** An external identifier for the user who is associated with the request. This should be a uuid, hash value, or other opaque identifier. This id may be used to help detect abuse. Do not include any identifying information such as name, email address, or phone number. */
	user_id?: string | null;
};

/** The model that will complete your prompt. See the [Fireworks Model Library](https://app.fireworks.ai/models) for available models. */
export type FireworksAnthropicMessagesAnthropicModelInput = string;

export type FireworksAnthropicMessagesAnthropicOutputConfigInput = {
	/** How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer. Valid values are `low`, `medium`, `high`, or `max`. **Fireworks behavior:** The `effort` level is converted to Fireworks… */
	effort?: FireworksAnthropicMessagesAnthropicEffortLevelInput | null;
	/** A schema to specify the model's output format in responses. See [structured outputs](/structured-responses/structured-output-grammar-based) */
	format?: FireworksAnthropicMessagesAnthropicJsonOutputFormatInput | null;
};

export type FireworksAnthropicMessagesAnthropicPlainTextSourceInput = {
	data: string;
	media_type: 'text/plain';
	type: 'text';
};

export type FireworksAnthropicMessagesAnthropicRequestCharLocationCitationInput =
	{
		cited_text: string;
		document_index: number;
		document_title: string | null;
		end_char_index: number;
		start_char_index: number;
		type: 'char_location';
	};

export type FireworksAnthropicMessagesAnthropicRequestCitationsConfigInput = {
	enabled?: boolean;
};

export type FireworksAnthropicMessagesAnthropicRequestContentBlockLocationCitationInput =
	{
		cited_text: string;
		document_index: number;
		document_title: string | null;
		end_block_index: number;
		start_block_index: number;
		type: 'content_block_location';
	};

export type FireworksAnthropicMessagesAnthropicRequestDocumentBlockInput = {
	/** Create a cache control breakpoint at this content block. */
	cache_control?: FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput | null;
	citations?: FireworksAnthropicMessagesAnthropicRequestCitationsConfigInput | null;
	context?: string | null;
	source:
		| FireworksAnthropicMessagesAnthropicBase64PDFSourceInput
		| FireworksAnthropicMessagesAnthropicPlainTextSourceInput
		| FireworksAnthropicMessagesAnthropicContentBlockSourceInput
		| FireworksAnthropicMessagesAnthropicURLPDFSourceInput;
	title?: string | null;
	type: 'document';
};

export type FireworksAnthropicMessagesAnthropicRequestImageBlockInput = {
	/** Create a cache control breakpoint at this content block. */
	cache_control?: FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput | null;
	source:
		| FireworksAnthropicMessagesAnthropicBase64ImageSourceInput
		| FireworksAnthropicMessagesAnthropicURLImageSourceInput;
	type: 'image';
};

export type FireworksAnthropicMessagesAnthropicRequestPageLocationCitationInput =
	{
		cited_text: string;
		document_index: number;
		document_title: string | null;
		end_page_number: number;
		start_page_number: number;
		type: 'page_location';
	};

export type FireworksAnthropicMessagesAnthropicRequestRedactedThinkingBlockInput =
	{
		data: string;
		type: 'redacted_thinking';
	};

export type FireworksAnthropicMessagesAnthropicRequestSearchResultLocationCitationInput =
	{
		cited_text: string;
		end_block_index: number;
		search_result_index: number;
		source: string;
		start_block_index: number;
		title: string | null;
		type: 'search_result_location';
	};

export type FireworksAnthropicMessagesAnthropicRequestTextBlockInput = {
	/** Create a cache control breakpoint at this content block. */
	cache_control?: FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput | null;
	citations?: Array<
		| FireworksAnthropicMessagesAnthropicRequestCharLocationCitationInput
		| FireworksAnthropicMessagesAnthropicRequestPageLocationCitationInput
		| FireworksAnthropicMessagesAnthropicRequestContentBlockLocationCitationInput
		| FireworksAnthropicMessagesAnthropicRequestWebSearchResultLocationCitationInput
		| FireworksAnthropicMessagesAnthropicRequestSearchResultLocationCitationInput
	> | null;
	text: string;
	type: 'text';
};

export type FireworksAnthropicMessagesAnthropicRequestThinkingBlockInput = {
	signature: string;
	thinking: string;
	type: 'thinking';
};

export type FireworksAnthropicMessagesAnthropicRequestToolResultBlockInput = {
	/** Create a cache control breakpoint at this content block. */
	cache_control?: FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput | null;
	content?:
		| string
		| Array<
				| FireworksAnthropicMessagesAnthropicRequestTextBlockInput
				| FireworksAnthropicMessagesAnthropicRequestImageBlockInput
				| FireworksAnthropicMessagesAnthropicRequestDocumentBlockInput
		  >;
	is_error?: boolean;
	tool_use_id: string;
	type: 'tool_result';
};

export type FireworksAnthropicMessagesAnthropicRequestToolUseBlockInput = {
	/** Create a cache control breakpoint at this content block. */
	cache_control?: FireworksAnthropicMessagesAnthropicCacheControlEphemeralInput | null;
	id: string;
	input: Record<string, FireworksJsonValue>;
	name: string;
	type: 'tool_use';
};

export type FireworksAnthropicMessagesAnthropicRequestWebSearchResultLocationCitationInput =
	{
		cited_text: string;
		encrypted_index: string;
		title: string | null;
		type: 'web_search_result_location';
		url: string;
	};

/** **Not supported yet.** */
export type FireworksAnthropicMessagesAnthropicThinkingConfigAdaptiveInput = {
	type: 'adaptive';
};

export type FireworksAnthropicMessagesAnthropicThinkingConfigDisabledInput = {
	type: 'disabled';
};

export type FireworksAnthropicMessagesAnthropicThinkingConfigEnabledInput = {
	/** Determines how many tokens the model can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality. Must be ≥1024 and less than `max_tokens`. See [reasoning](/guides/reasoning) for details. */
	budget_tokens: number;
	type: 'enabled';
};

/** Configuration for enabling the model's extended thinking. When enabled, responses include `thinking` content blocks showing the model's thinking process before the final answer. Requires a minimum budget of 1,024 tokens and counts towards your `max_tokens` limit. See… */
export type FireworksAnthropicMessagesAnthropicThinkingConfigParamInput =
	| FireworksAnthropicMessagesAnthropicThinkingConfigEnabledInput
	| FireworksAnthropicMessagesAnthropicThinkingConfigDisabledInput
	| FireworksAnthropicMessagesAnthropicThinkingConfigAdaptiveInput;

export type FireworksAnthropicMessagesAnthropicToolInput = {
	type?: 'custom' | null;
	/** Description of what this tool does. Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON… */
	description?: string;
	/** Name of the tool. This is how the tool will be called by the model and in `tool_use` blocks. */
	name: string;
	/** [JSON schema](https://json-schema.org/draft/2020-12) for this tool's input. This defines the shape of the `input` that your tool accepts and that the model will produce. */
	input_schema: FireworksAnthropicMessagesAnthropicInputSchemaInput;
	/** When true, guarantees schema validation on tool names and inputs */
	strict?: boolean;
};

/** How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all. */
export type FireworksAnthropicMessagesAnthropicToolChoiceInput =
	| FireworksAnthropicMessagesAnthropicToolChoiceAutoInput
	| FireworksAnthropicMessagesAnthropicToolChoiceAnyInput
	| FireworksAnthropicMessagesAnthropicToolChoiceToolInput
	| FireworksAnthropicMessagesAnthropicToolChoiceNoneInput;

/** The model will use any available tools. */
export type FireworksAnthropicMessagesAnthropicToolChoiceAnyInput = {
	/** Whether to disable parallel tool use. Defaults to `false`. If set to `true`, the model will output exactly one tool use. */
	disable_parallel_tool_use?: boolean;
	type: 'any';
};

/** The model will automatically decide whether to use tools. */
export type FireworksAnthropicMessagesAnthropicToolChoiceAutoInput = {
	/** Whether to disable parallel tool use. Defaults to `false`. If set to `true`, the model will output at most one tool use. */
	disable_parallel_tool_use?: boolean;
	type: 'auto';
};

/** The model will not be allowed to use tools. */
export type FireworksAnthropicMessagesAnthropicToolChoiceNoneInput = {
	type: 'none';
};

/** The model will use the specified tool with `tool_choice.name`. */
export type FireworksAnthropicMessagesAnthropicToolChoiceToolInput = {
	/** Whether to disable parallel tool use. Defaults to `false`. If set to `true`, the model will output exactly one tool use. */
	disable_parallel_tool_use?: boolean;
	/** The name of the tool to use. */
	name: string;
	type: 'tool';
};

export type FireworksAnthropicMessagesAnthropicURLImageSourceInput = {
	type: 'url';
	url: string;
};

export type FireworksAnthropicMessagesAnthropicURLPDFSourceInput = {
	type: 'url';
	url: string;
};

/** OpenAI-compatible allowed_tools sub-object. See https://platform.openai.com/docs/guides/function-calling#tool-choice The ``tools`` list mirrors the ``tools`` list passed at the top level: each entry must be ``{"type": "function", "function": {"name": "<fn>"}}``. Fireworks only supports function… */
export type FireworksCompletionsAllowedToolsConfigInput = {
	/** `auto` lets the model pick between generating a message and calling one of the allowed tools. `required` forces the model to call one of them. */
	mode: 'auto' | 'required';
	/** A list of tool references the model is allowed to invoke. Each entry must be of the form `{"type": "function", "function": {"name": "..."}}`. The referenced tools must also appear in the top-level `tools` list. */
	tools: Array<Record<string, FireworksJsonValue>>;
};

/** OpenAI-compatible ``tool_choice.type = "allowed_tools"`` selection. Restricts the model's tool calls to a subset of the top-level ``tools`` list *without modifying the prompt*, preserving prompt cache hits. The full set of tool definitions is still rendered into the prompt for the model; only… */
export type FireworksCompletionsAllowedToolsSelectionInput = {
	type: 'allowed_tools';
	allowed_tools: FireworksCompletionsAllowedToolsConfigInput;
};

export type FireworksCompletionsChatCompletionFunctionInput = {
	/** The name of the function to be called. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 128. */
	name: string;
	/** A description of what the function does, used by the model to choose when and how to call the function. */
	description?: string | null;
	/** The parameters the function accepts, described as a JSON Schema object. The JSON Schema object should have the following structure: ```json { "type": "object", "required": ["param1", "param2"], "properties": { "param1": { "type": "string", "description": "..." }, "param2": { "type": "number",… */
	parameters?: Record<string, FireworksJsonValue>;
	strict?: boolean | null;
};

export type FireworksCompletionsChatCompletionMessageToolCallInput = {
	/** The ID of the tool call. */
	id?: string | null;
	/** The type of the tool. Currently, only `function` is supported. */
	type?: string;
	/** The function that the model called. */
	function:
		| FireworksCompletionsChatCompletionMessageToolCallFunctionInput
		| string;
};

export type FireworksCompletionsChatCompletionMessageToolCallFunctionInput = {
	/** The name of the function to call. */
	name?: string | null;
	/** The arguments to call the function with, as generated by the model in JSON format. Note that the model does not always generate valid JSON, and may hallucinate parameters not defined by your function schema. Validate the arguments in your code before calling your function. */
	arguments?: (string | Record<string, FireworksJsonValue>) | null;
};

export type FireworksCompletionsChatCompletionToolInput = {
	/** The type of the tool. Currently, only `function` is supported. */
	type: 'function';
	/** Required for function tools. */
	function?: FireworksCompletionsChatCompletionFunctionInput | null;
};

/** A chat completion message. */
export type FireworksCompletionsChatMessageInput = {
	/** The role of the messages author. One of `system`, `user`, or `assistant`. */
	role: string;
	/** The contents of the message. `content` is required for all messages, and may be null for assistant messages with function calls. */
	content?:
		| (string | Array<FireworksCompletionsChatMessageContentInput>)
		| null;
	/** The reasoning or thinking process generated by the model. This field is only available for certain reasoning models (GLM 4.5, GLM 4.5 Air, GPT OSS 120B, GPT OSS 20B) and contains the model's internal reasoning that would otherwise appear in `<think></think>` tags within the content field. */
	reasoning_content?: string | null;
	/** The tool calls generated by the model, such as function calls. */
	tool_calls?: Array<FireworksCompletionsChatCompletionMessageToolCallInput> | null;
	tool_call_id?: string | null;
};

export type FireworksCompletionsChatMessageContentInput = {
	type: string;
	text?: string | null;
	image_url?: FireworksCompletionsChatMessageContentImageURLInput | null;
	video_url?: FireworksCompletionsChatMessageContentVideoURLInput | null;
};

export type FireworksCompletionsChatMessageContentImageURLInput = {
	/** Image link or base64 data URI. ``mm_file://{file_id}`` is also accepted for assets uploaded via the Files API. */
	url: string;
	/** Detail level for image understanding. One of ``low`` / ``default`` / ``high`` (model-specific defaults table). Used to pick a default ``max_long_side_pixel`` when that field is absent. */
	detail?: string | null;
	/** Per-image cap on the long side after resizing. When omitted, the model derives a default from ``detail``. Currently honored by MiniMax M3 VL preprocessing; other VL models ignore this field. See the M3 VL preprocessing spec (2026-05-29) for the full 3-step resize semantics (long-side cap →… */
	max_long_side_pixel?: number | null;
};

export type FireworksCompletionsChatMessageContentVideoURLInput = {
	/** Video link or base64 data URI. ``mm_file://{file_id}`` is accepted for assets uploaded via the Files API (recommended for files > 50 MB). */
	url: string;
	/** Detail level for video understanding. One of ``low`` / ``default`` / ``high``. */
	detail?: string | null;
	max_frames?: number | null;
	spatial_limit?: number | null;
	/** Frame sampling rate (Kimi K2.5 VL legacy name). For MiniMax M3 VL prefer the canonical ``fps`` field. */
	sample_fps?: number | null;
	/** Frame sampling rate, in [0.2, 5] Hz for MiniMax M3 VL (was [0.5, 2] in the pre-2026-05-29 spec). Higher values are more sensitive to motion at the cost of more tokens; lower values are cheaper but less responsive to fast scene changes. Equivalent to ``sample_fps`` on non-M3 video models. */
	fps?: number | null;
	/** Per-frame cap on the long side after resizing. When omitted, the model derives a default from ``detail``. Currently honored by MiniMax M3 VL preprocessing; other VL models ignore this field. */
	max_long_side_pixel?: number | null;
};

export type FireworksCompletionsFunctionNameSpecInput = {
	name: string;
};

export type FireworksCompletionsFunctionSelectionInput = {
	type: 'function';
	function?: FireworksCompletionsFunctionNameSpecInput | null;
};

/** OpenAI-compatible struct for the "speculation" field. */
export type FireworksCompletionsPredictedOutputInput = {
	content: string | Array<FireworksCompletionsChatMessageContentInput>;
	type?: 'content';
};

export type FireworksCompletionsResponseFormatInput = {
	type: 'json_object' | 'json_schema' | 'grammar' | 'text';
	schema?: (Record<string, FireworksJsonValue> | string) | null;
	grammar?: string | null;
	json_schema?: (Record<string, FireworksJsonValue> | string) | null;
};

export type FireworksCompletionsStreamOptionsInput = {
	/** Whether to include a trailing SSE chunk with usage totals (with an empty `choices` array). Unlike the OpenAI spec, Fireworks includes usage by default for streaming responses; set this to `false` to opt out. When emitted, usage rides a separate final chunk (before `data: [DONE]`), not the chunk… */
	include_usage?: boolean | null;
	/** When true, include an `internal_content` object (`token_ids`) inside each streaming delta — equivalent to `return_token_ids`, emitted under `choices[].delta.internal_content`. Omitted entirely from response chunks when false. */
	include_internal_content?: boolean | null;
	/** Coalesce streaming SSE chunks until this many text deltas (~tokens) accumulate before flushing a merged chunk. 0 disables the token threshold. Honored only on the vLLM backend; overrides the deployment default when set. */
	buffer_tokens?: number | null;
	/** Coalesce streaming SSE chunks for up to this many milliseconds before flushing a merged chunk. 0 disables the time threshold. Honored only on the vLLM backend; overrides the deployment default when set. */
	buffer_ms?: number | null;
	/** When both buffer_tokens and buffer_ms are set: 'any' flushes when either threshold is reached; 'all' flushes only when both are. Overrides the deployment default when set; defaults to 'any'. */
	buffer_mode?: 'any' | 'all' | null;
};

/** Configuration that lets the model decide whether to think (MiniMax M3). Per the M3 API spec (§1.4), `{"type": "adaptive"}` is M3's default — the model decides whether to emit a thinking phase. No forced first token is applied. Currently accepted only by MiniMax M3; other model families reject it. */
export type FireworksCompletionsThinkingConfigAdaptiveInput = {
	type: 'adaptive';
};

/** Configuration for disabling extended thinking (Anthropic-compatible format). */
export type FireworksCompletionsThinkingConfigDisabledInput = {
	type: 'disabled';
};

/** Configuration for enabling extended thinking (Anthropic-compatible format). */
export type FireworksCompletionsThinkingConfigEnabledInput = {
	type?: 'enabled';
	/** Determines how many tokens the model can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality. Must be >= 1024 if specified. */
	budget_tokens?: number | null;
	/** Controls whether historical reasoning content is preserved in the prompt. When set to `"all"`, all previous assistant turns' reasoning_content is included in the rendered prompt (equivalent to `reasoning_history: "preserved"`). When omitted (null), the model uses its default history behavior.… */
	keep?: 'all' | null;
	/** Natural-language transition phrase that the model is forced to emit just before the end-thinking token (`</think>`) when `budget_tokens` is exhausted. This produces a more natural conclusion than a hard token slam (matches vLLM's `reasoning_end_str` behavior). Defaults to a built-in phrase. Set… */
	budget_end_str?: string | null;
	/** Reasoning effort level (Kimi/Moonshot spec). Accepts the same values as top-level `reasoning_effort`; when set it takes precedence over (overwrites) `reasoning_effort`. */
	effort?:
		| (
				| 'low'
				| 'medium'
				| 'high'
				| 'xhigh'
				| 'max'
				| 'none'
				| 'adaptive'
				| number
				| boolean
		  )
		| null;
};

export type FireworksGatewayBaseModelDetailsCheckpointFormatInput =
	| 'CHECKPOINT_FORMAT_UNSPECIFIED'
	| 'NATIVE'
	| 'HUGGINGFACE'
	| 'UNINITIALIZED';

/** The inference API endpoint used for every row in this job. The control plane constructs the gateway URL from this value; dataset row URLs are validated but never used as transport destinations. Unspecified defaults to CHAT_COMPLETIONS for backwards compatibility. */
export type FireworksGatewayBatchInferenceJobInferenceEndpointInput =
	| 'INFERENCE_ENDPOINT_UNSPECIFIED'
	| 'CHAT_COMPLETIONS'
	| 'EMBEDDINGS';

export type FireworksGatewayDeploymentHotLoadBucketTypeInput =
	| 'BUCKET_TYPE_UNSPECIFIED'
	| 'MINIO'
	| 'S3'
	| 'NEBIUS'
	| 'FW_HOSTED';

export type FireworksGatewayDeploymentHotLoadTransitionTypeInput =
	| 'HOT_LOAD_TRANSITION_TYPE_UNSPECIFIED'
	| 'ASYNC'
	| 'SYNC';

export type FireworksGatewayDeploymentPrecisionInput =
	| 'PRECISION_UNSPECIFIED'
	| 'FP16'
	| 'FP8'
	| 'FP8_MM'
	| 'FP8_AR'
	| 'FP8_MM_KV_ATTN'
	| 'FP8_KV'
	| 'FP8_MM_V2'
	| 'FP8_V2'
	| 'FP8_MM_KV_ATTN_V2'
	| 'NF4'
	| 'FP4'
	| 'BF16'
	| 'FP4_BLOCKSCALED_MM'
	| 'FP4_MX_MOE';

export type FireworksGatewayModelSnapshotTypeInput =
	| 'FULL_SNAPSHOT'
	| 'INCREMENTAL_SNAPSHOT';

/** One per-model override. This is not a partial patch; it is a complete row replacing defaults for this model. */
export type FireworksGatewayPolicySettingsModelAccessRuleInput = {
	model: string;
	permissions: FireworksGatewayPolicySettingsModelPermissionsInput;
};

/** Each boolean is required when ModelPermissions is sent. Using `optional` gives the field presence tracking, and `(buf.validate.field).required` makes server-side validation reject messages with any unset boolean. This forces callers (frontend, firectl, scripts) to always send all four… */
export type FireworksGatewayPolicySettingsModelPermissionsInput = {
	allowServerless: boolean;
	allowDedicatedDeployments: boolean;
	allowTraining: boolean;
	/** Serverless inference through the model's Fast serving mode, which is served by a separate router rather than the base model id. Independent of allow_serverless: an account can be allowed standard serverless on a model while being denied its Fast variant. */
	allowServerlessFast: boolean;
};

/** One complete enablement override for a canonical third-party model. */
export type FireworksGatewayPolicySettingsThirdPartyModelAccessRuleInput = {
	/** Canonical `model_id` returned by `ListThirdPartyModels`. Matching is exact; aliases are not resolved. */
	modelId: string;
	/** Overrides third_party_models_disabled_by_default for this model. */
	enabled: boolean;
};

/** Zero Data Retention (ZDR) blocks new work that would retain customer inputs or outputs, such as stored responses, batch jobs, uploads, and training. Compatible stateless requests continue. Enabling ZDR does not delete existing data. Caches, non-content metadata, and third-party retention are… */
export type FireworksGatewayPolicySettingsZeroDataRetentionPolicyInput = {
	/** Account default for Inference and Training. Required whenever this policy is supplied; false means ZDR is off unless a scope enforces it. */
	defaultEnforced: boolean;
	/** Inference enforcement. Omit to inherit default_enforced. */
	inference?: FireworksGatewayZeroDataRetentionPolicyInferencePolicyInput;
	/** Training enforcement. Omit to inherit default_enforced. */
	training?: FireworksGatewayZeroDataRetentionPolicyTrainingPolicyInput;
};

export type FireworksGatewayReinforcementLearningLossConfigMethodInput =
	| 'METHOD_UNSPECIFIED'
	| 'GRPO'
	| 'DAPO'
	| 'DPO'
	| 'ORPO'
	| 'GSPO_TOKEN';

/** Enforcement for Inference, including chat and completion requests, stored or background responses, and batch inference. */
export type FireworksGatewayZeroDataRetentionPolicyInferencePolicyInput = {
	enforcement?: FireworksGatewayZeroDataRetentionPolicyInferencePolicyEnforcementInput;
};

/** - ENFORCEMENT_UNSPECIFIED: Inherits default_enforced. - ENFORCED: Blocks new Inference work that retains customer content. - NOT_ENFORCED: Allows Inference work that retains customer content. */
export type FireworksGatewayZeroDataRetentionPolicyInferencePolicyEnforcementInput =
	| 'ENFORCEMENT_UNSPECIFIED'
	| 'ENFORCED'
	| 'NOT_ENFORCED';

/** Enforcement for Training, including fine-tuning jobs, training sessions, checkpoints, and evaluations. Enforced Training blocks all new Training work because it retains datasets, checkpoints, and trained weights. */
export type FireworksGatewayZeroDataRetentionPolicyTrainingPolicyInput = {
	enforcement?: FireworksGatewayZeroDataRetentionPolicyTrainingPolicyEnforcementInput;
};

/** - ENFORCEMENT_UNSPECIFIED: Inherits default_enforced. - ENFORCED: Blocks new Training work. - NOT_ENFORCED: Allows new Training work. */
export type FireworksGatewayZeroDataRetentionPolicyTrainingPolicyEnforcementInput =
	| 'ENFORCEMENT_UNSPECIFIED'
	| 'ENFORCED'
	| 'NOT_ENFORCED';

export type FireworksGatewayGatewayAcceleratorTypeInput =
	| 'ACCELERATOR_TYPE_UNSPECIFIED'
	| 'NVIDIA_A100_80GB'
	| 'NVIDIA_H100_80GB'
	| 'AMD_MI300X_192GB'
	| 'NVIDIA_A10G_24GB'
	| 'NVIDIA_A100_40GB'
	| 'NVIDIA_L4_24GB'
	| 'NVIDIA_H200_141GB'
	| 'NVIDIA_B200_180GB'
	| 'AMD_MI325X_256GB'
	| 'AMD_MI350X_288GB'
	| 'NVIDIA_B300_288GB'
	| 'NVIDIA_GB200'
	| 'NVIDIA_GB300'
	| 'NVIDIA_VR200'
	| 'AMD_MI355X'
	| 'AMD_MI455X';

export type FireworksGatewayGatewayApiKeyInput = {
	/** Display name for the API key, defaults to "default" if not specified. */
	displayName?: string;
	/** Timestamp indicating when the API key will expire. On create, an omitted value defaults to 1 year. An explicit value must be in the future and at most 1 year out. */
	expireTime?: string;
	/** Optional key-value annotations for this API key. Max 8 KiB; developer_pass_id is reserved. */
	annotations?: Record<string, string>;
	/** True when this key is a FirePass inference key. */
	isFirepass?: boolean;
};

export type FireworksGatewayGatewayAutoTuneInput = {
	/** If true, this deployment is optimized for long prompt lengths. */
	longPrompt?: boolean;
};

export type FireworksGatewayGatewayAutoscalingPolicyInput = {
	/** The duration the autoscaler will wait before scaling up a deployment after observing increased load. Default is 30s. Must be less than or equal to 1 hour. */
	scaleUpWindow?: string;
	/** The duration the autoscaler will wait before scaling down a deployment after observing decreased load. Default is 10m. Must be less than or equal to 1 hour. */
	scaleDownWindow?: string;
	/** The duration after which there are no requests that the deployment will be scaled down to zero replicas, if min_replica_count==0. Default is 1h. This must be at least 5 minutes. */
	scaleToZeroWindow?: string;
	loadTargets?: Record<string, number>;
	/** Named scaling schedules that override min_replica_count on a time-based cron schedule. When multiple schedules are active simultaneously, the highest min_replica_count across all active schedules is used ("max wins"). When no schedule is active, the deployment's base min_replica_count applies.… */
	scalingSchedules?: Record<
		string,
		FireworksGatewayGatewayScalingScheduleInput
	>;
};

/** AwsS3Config is the configuration for AWS S3 dataset access which will be used by a training job. */
export type FireworksGatewayGatewayAwsS3ConfigInput = {
	credentialsSecret?: string;
	iamRoleArn?: string;
};

/** AzureBlobStorageConfig is the configuration for Azure Blob Storage dataset access which will be used by a training job. */
export type FireworksGatewayGatewayAzureBlobStorageConfigInput = {
	/** Reference to a Secret resource containing Azure credentials. Format: accounts/{account_id}/secrets/{secret_id} The secret value must be JSON: {"connection_string": "..."} or {"sas_token": "..."} or {"account_key": "..."} Mutually exclusive with managed_identity_client_id. */
	credentialsSecret?: string;
	/** Managed Identity Client ID for GCP-to-Azure Workload Identity Federation. Format: uuid Mutually exclusive with credentials_secret. */
	managedIdentityClientId?: string;
	tenantId?: string;
};

export type FireworksGatewayGatewayBaseModelDetailsInput = {
	/** The default number of GPUs the model is served with. If not specified, the default is 1. */
	worldSize?: number;
	checkpointFormat?: FireworksGatewayBaseModelDetailsCheckpointFormatInput;
	/** A list of Hugging Face files associated with this model. Specified if and only if the checkpoint_format is HUGGINGFACE. */
	huggingfaceFiles?: Array<string>;
	/** The number of model parameters. For serverless models, this determines the price per token. */
	parameterCount?: string;
	/** If true, this is a Mixture of Experts (MoE) model. For serverless models, this affects the price per token. */
	moe?: boolean;
	/** Deprecated: V1 training stack only. Use per-category tunable flags on Model instead. */
	tunable?: boolean;
	/** The type of the model. */
	modelType?: string;
	/** Whether this model supports fireattention. */
	supportsFireattention?: boolean;
	/** If true, this model supports MTP. */
	supportsMtp?: boolean;
};

export type FireworksGatewayGatewayBaseTrainingConfigInput = {
	/** The model ID to be assigned to the resulting fine-tuned model. If not specified, the job ID will be used. */
	outputModel?: string;
	/** The name of the base model to be fine-tuned Only one of 'base_model' or 'warm_start_from' should be specified. */
	baseModel?: string;
	/** The PEFT addon model in Fireworks format to be fine-tuned from Only one of 'base_model' or 'warm_start_from' should be specified. */
	warmStartFrom?: string;
	/** Deprecated: literal Jinja templates are not supported by Training V2. Conversation rendering is selected from the base model's registered renderer configuration instead. */
	jinjaTemplate?: string;
	/** The learning rate used for training. */
	learningRate?: number;
	/** The maximum context length to use with the model. */
	maxContextLength?: number;
	/** The rank of the LoRA layers. */
	loraRank?: number;
	/** The number of epochs to train for. */
	epochs?: number;
	/** Legacy V1 token-packing budget. V1 SFT, DPO, RFT, and RLOR training paths use this together with the optional batch_size_samples control. Training V2 SFT and DPO reject nonzero values and batch by samples via batch_size_samples. */
	batchSize?: number;
	/** Deprecated: legacy V1 gradient accumulation. Training V2 batches by samples via batch_size_samples and rejects this field when set. */
	gradientAccumulationSteps?: number;
	learningRateWarmupSteps?: number;
	/** Sample-count batching control. On V1 training paths this works alongside batch_size: batch_size limits packed tokens per microbatch while this field limits samples per gradient batch. On Training V2 SFT and DPO, this maps to examples or preference pairs per optimizer step. */
	batchSizeSamples?: number;
	/** Weight decay (L2 regularization) for optimizer. */
	optimizerWeightDecay?: number;
	/** Structured trainer sharding/parallelism configuration. */
	trainerShardingScheme?: FireworksGatewayGatewayTrainerShardingSchemeInput;
	/** LoRA alpha scaling factor. If not specified (or 0), trainer defaults are used. */
	loraAlpha?: number;
	/** LoRA dropout probability. */
	loraDropout?: number;
	/** Optional LoRA target module names (e.g. q_proj, k_proj, v_proj). */
	loraTargetModules?: Array<string>;
	/** The learning-rate schedule (constant/linear/cosine + per-type knobs). When unset, the trainer uses the legacy constant schedule. */
	lrScheduler?: FireworksGatewayGatewayLearningRateSchedulerInput;
	/** Step interval for promotable sampler checkpoints in managed SFT/DPO/ORPO jobs. A positive value enables periodic sampler checkpoints at this cadence. When unset or set to 0, no intermediate sampler checkpoints are saved. Resumable DCP checkpoints use a separate server-managed cadence. */
	samplerCheckpointSaveIntervalSteps?: number;
	/** Adds a trainable linear projection over each token's final hidden state, separate from the language-model logits. The value specifies the number of outputs per token: use 1 for scalar value prediction, such as a critic, or a larger value for vector or categorical predictions. Projection outputs… */
	projectionHeadDim?: number;
	/** Optimizer family for a trainable service-mode trainer: "adamw" or "dimuon". Supported only for dedicated trainers; managed jobs reject an explicit value. Fixed at trainer creation, independently of the training shape. When omitted, uses AdamW. DiMuon requires LoRA and no projection head. Model… */
	optimizer?: string;
};

export type FireworksGatewayGatewayBatchInferenceJobInferenceParametersInput = {
	/** Maximum number of tokens to generate per response. */
	maxTokens?: number;
	/** Sampling temperature, typically between 0 and 2. */
	temperature?: number;
	/** Top-p sampling parameter, typically between 0 and 1. */
	topP?: number;
	/** Number of response candidates to generate per input. */
	n?: number;
	/** Additional parameters for the inference request as a JSON string. For example: "{\"stop\": [\"\\n\"]}". */
	extraBody?: string;
	/** Top-k sampling parameter, limits the token selection to the top k tokens. */
	topK?: number;
};

/** Constant learning rate held flat after warmup (legacy default). No decay knobs. */
export type FireworksGatewayGatewayConstantLRScheduleInput = Record<
	string,
	FireworksJsonValue
>;

export type FireworksGatewayGatewayConversationConfigInput = {
	/** The chat template to use. */
	style: string;
	/** The system prompt (if the chat style supports it). */
	system?: string;
	/** The Jinja template (if style is "jinja"). */
	template?: string;
};

/** Cosine annealing from the peak learning rate toward min_lr_ratio after warmup. */
export type FireworksGatewayGatewayCosineLRScheduleInput = {
	/** Floor learning rate as a fraction of the peak learning rate (0.0 = decay to zero, 0.1 = decay to 10% of the peak learning rate). */
	minLrRatio?: number;
	/** Fraction of total training steps over which to decay. 0 (unset) decays over the full run. */
	decayRatio?: number;
};

export type FireworksGatewayGatewayCreateDeploymentRequestInput = {
	/** The resource name of the parent account. */
	parent: string;
	/** The properties of the deployment being created. */
	deployment: FireworksGatewayGatewayDeploymentInput;
	/** By default, a deployment created with a currently undeployed base model will be deployed to this deployment. If true, this auto-deploy function is disabled. */
	disableAutoDeploy?: boolean;
	/** Omission inherits the deployment shape's speculation default, then model defaults. True disables drafting. False allows shape/model defaults to apply. */
	disableSpeculativeDecoding?: boolean;
	/** The ID of the deployment. If not specified, a random ID will be generated. */
	deploymentId?: string;
	/** If true, this will not create the deployment, but will return the deployment that would be created. */
	validateOnly?: boolean;
	/** By default, a deployment will ensure the deployment shape provided is validated. If true, we will not require the deployment shape to be validated. */
	skipShapeValidation?: boolean;
	/** If true, skip the image tag policy validation that blocks certain image tags. This allows creating deployments with image tags that would otherwise be blocked. */
	skipImageTagValidation?: boolean;
	/** Explicit opt-out of deployment shapes, allowing a custom config directly. Mutually exclusive with setting deployment.deployment_shape. Warning: shapeless deployments skip pre-validated configurations and are much more likely to fail at creation. Currently accepted but not enforced. */
	acceptShapelessRisk?: boolean;
};

export type FireworksGatewayGatewayDeploymentInput = {
	/** Human-readable display name of the deployment. e.g. "My Deployment" Must be fewer than 64 characters long. */
	displayName?: string;
	/** Description of the deployment. */
	description?: string;
	/** Annotations to identify deployment properties. Key/value pairs may be used by external tools or other services. Responses to regular account users include only customer-owned tags with keys under the "custom/" prefix. */
	annotations?: Record<string, string>;
	/** The minimum number of replicas. If not specified, the default is 0. */
	minReplicaCount?: number;
	/** The maximum number of replicas. If not specified, the default is max(min_replica_count, 1). May be set to 0 to downscale the deployment to 0. */
	maxReplicaCount?: number;
	/** Deprecated: revocable deployment capacity is no longer supported. Existing deployments may clear this field by setting it to 0. */
	maxWithRevocableReplicaCount?: number;
	autoscalingPolicy?: FireworksGatewayGatewayAutoscalingPolicyInput;
	baseModel: string;
	/** The number of accelerators used per replica. If not specified, the default is the estimated minimum required by the base model. */
	acceleratorCount?: number;
	/** The type of accelerator to use. */
	acceleratorType?: FireworksGatewayGatewayAcceleratorTypeInput;
	/** The precision with which the model should be served. */
	precision?: FireworksGatewayDeploymentPrecisionInput;
	/** The maximum number of concurrent (in-flight) requests a single replica will accept before shedding load. Requests that arrive while a replica is already at this limit are rejected early with HTTP 429 instead of queueing — a per-replica admission gate for controlling tail latency. Availability… */
	maxConcurrencyPerReplica?: number;
	/** If true, PEFT addons are enabled for this deployment. */
	enableAddons?: boolean;
	/** The number of candidate tokens to generate per step for speculative decoding. Defaults from the base model or its compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to true to disable this defaulting behavior. */
	draftTokenCount?: number;
	/** The draft model name for speculative decoding. e.g. accounts/fireworks/models/my-draft-model, or the in-checkpoint literals "mtp" or "dspark". If empty, defaults from the base model or auto-selects a compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to… */
	draftModel?: string;
	/** The length of previous input sequence to be considered for N-gram speculation. */
	ngramSpeculationLength?: number;
	/** Whether to apply sticky routing based on `user` field. Serverless will be set to true when creating deployment. */
	enableSessionAffinity?: boolean;
	/** The set of API keys used to access the direct route deployment. If direct routing is not enabled, this field is unused. */
	directRouteApiKeys?: Array<string>;
	numPeftDeviceCached?: number;
	/** If set, this deployment will expose an endpoint that bypasses the Fireworks API gateway. */
	directRouteType?: FireworksGatewayGatewayDirectRouteTypeInput;
	/** The name of the deployment template to use for this deployment. Only available to enterprise accounts. */
	deploymentTemplate?: string;
	/** The performance profile to use for this deployment. */
	autoTune?: FireworksGatewayGatewayAutoTuneInput;
	/** The desired geographic region where the deployment must be placed. If unspecified, the default is the GLOBAL multi-region. */
	placement?: FireworksGatewayGatewayPlacementInput;
	/** The maximum context length supported by the model (context window). If set to 0 or not specified, the model's default maximum context length will be used. */
	maxContextLength?: number;
	/** Whether the deployment size validation is disabled. */
	disableDeploymentSizeValidation?: boolean;
	/** Whether to use hot load for this deployment. */
	enableHotLoad?: boolean;
	hotLoadBucketType?: FireworksGatewayDeploymentHotLoadBucketTypeInput;
	/** Allows up to 1 addon at a time to be loaded, and will merge it into the base model. */
	enableHotReloadLatestAddon?: boolean;
	/** The name of the deployment shape that this deployment is using. On the server side, this will be replaced with the deployment shape version name. On create, may also be "default": the server picks a default validated shape version for the base model. Prefer this over manual… */
	deploymentShape?: string;
	/** Deprecated: the model-version rollout path has no production usage. The model version that is currently active and applied to running replicas of a deployment. */
	activeModelVersion?: string;
	/** Deprecated: the model-version rollout path has no production usage. The target model version that is being rolled out to the deployment. In a ready steady state, the target model version is the same as the active model version. */
	targetModelVersion?: string;
	hotLoadBucketUrl?: string;
	/** Optional pricing plan ID for custom billing configuration. If set, this deployment will use the pricing plan's billing rules instead of default billing behavior. */
	pricingPlanId?: string;
	/** Whether to hide the accelerator count and type for deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
	hideAcceleratorCount?: boolean;
	hotLoadTrainerJob?: string;
	/** Whether to hide the replica count and related stats for the deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
	hideReplicaCount?: boolean;
	/** Controls hot-load reload semantics for this deployment. ASYNC (default when enable_hot_load is set) pauses the generator/prefiller mid-flight and skips draining in-flight requests during hot load. SYNC drains in-flight requests before applying the new model. */
	hotLoadTransitionType?: FireworksGatewayDeploymentHotLoadTransitionTypeInput;
	/** When true, this deployment runs as preemptible. */
	preemptible?: boolean;
	/** If specified, this deployment will consume from the specified reservation. If not specified, the deployment consume non-targeted reservations or use the on-demand pool. */
	reservationTarget?: string;
	/** Opaque Microsoft Foundry tenant ID associated with this single-tenant PTU deployment. May be set only for deployments in accounts/msft-foundry-prod and is immutable after creation. When omitted for that account, it defaults to `msft-foundry-prod`. Customer-specific values must start with the… */
	tenantId?: string;
	/** Map of load metric names to the thresholds used for dedicated-deployment rate limiting. Keys and values use the same units as autoscaling_policy.load_targets so the two thresholds can be compared. An empty map disables dedicated-deployment rate limiting. */
	rateLimitLoadTargets?: Record<string, number>;
};

export type FireworksGatewayGatewayDirectRouteTypeInput =
	| 'DIRECT_ROUTE_TYPE_UNSPECIFIED'
	| 'INTERNET'
	| 'GCP_PRIVATE_SERVICE_CONNECT'
	| 'AWS_PRIVATELINK';

/** Hyperparameters for Direct Preference Optimization (DPO) training. */
export type FireworksGatewayGatewayDpoConfigInput = {
	/** DPO temperature parameter (beta in the paper). Must be > 0 and < 0.5. */
	beta?: number;
	/** Max concurrent reference forward passes during cache warm-up. */
	refCacheConcurrency?: number;
	/** Number of preference pairs per reference forward call during caching. */
	refCacheBatchSize?: number;
};

/** Dynamically adjust traffic allocation to balance the load per replica across the deployments as much as possible. */
export type FireworksGatewayGatewayEvenLoadStrategyInput = Record<
	string,
	FireworksJsonValue
>;

/** Learning-rate scheduler applied on top of the base learning rate (after the shared learning_rate_warmup_steps warmup). It mirrors the trainer-side fireworks.training.sdk.training_spec.LRSchedulerSpec discriminated union: the schedule variant that is set selects the shape, and each variant… */
export type FireworksGatewayGatewayLearningRateSchedulerInput = {
	constant?: FireworksGatewayGatewayConstantLRScheduleInput;
	linear?: FireworksGatewayGatewayLinearLRScheduleInput;
	cosine?: FireworksGatewayGatewayCosineLRScheduleInput;
};

/** Linear decay from the peak learning rate toward min_lr_ratio after warmup. */
export type FireworksGatewayGatewayLinearLRScheduleInput = {
	/** Floor learning rate as a fraction of the peak learning rate (0.0 = decay to zero, 0.1 = decay to 10% of the peak learning rate). */
	minLrRatio?: number;
	/** Fraction of total training steps over which to decay. 0 (unset) decays over the full run. */
	decayRatio?: number;
};

export type FireworksGatewayGatewayModelInput = {
	/** Human-readable display name of the model. e.g. "My Model" Must be fewer than 64 characters long. */
	displayName?: string;
	/** The description of the model. Must be fewer than 1000 characters long. */
	description?: string;
	/** The kind of model. If not specified, the default is HF_PEFT_ADDON. */
	kind?: FireworksGatewayGatewayModelKindInput;
	/** The URL to GitHub repository of the model. */
	githubUrl?: string;
	/** The URL to the Hugging Face model. */
	huggingFaceUrl?: string;
	/** Base model details. Required if kind is HF_BASE_MODEL. Must not be set otherwise. */
	baseModelDetails?: FireworksGatewayGatewayBaseModelDetailsInput;
	/** PEFT addon details. Required if kind is HF_PEFT_ADDON or HF_TEFT_ADDON. */
	peftDetails?: FireworksGatewayGatewayPEFTDetailsInput;
	/** TEFT addon details. Required if kind is HF_TEFT_ADDON. Must not be set otherwise. */
	teftDetails?: FireworksGatewayGatewayTEFTDetailsInput;
	/** If true, the model will be publicly readable. */
	public?: boolean;
	/** If set, the Chat Completions API will be enabled for this model. */
	conversationConfig?: FireworksGatewayGatewayConversationConfigInput;
	/** The maximum context length supported by the model. */
	contextLength?: number;
	/** If set, images can be provided as input to the model. */
	supportsImageInput?: boolean;
	/** If set, tools (i.e. functions) can be provided as input to the model, and the model may respond with one or more tool calls. */
	supportsTools?: boolean;
	/** The default draft model to use when creating a deployment. May be a model resource name or the in-checkpoint literals "mtp" or "dspark". A deployment may still auto-select a compatible in-checkpoint drafter when this is empty. */
	defaultDraftModel?: string;
	/** The default draft token count to use when creating a deployment. Must be specified if default_draft_model is specified. */
	defaultDraftTokenCount?: number;
	/** If specified, this is the date when the serverless deployment of the model will be taken down. */
	deprecationDate?: FireworksGatewayTypeDateInput;
	/** Whether this model supports LoRA. */
	supportsLora?: boolean;
	/** If true, the model will use the Hugging Face apply_chat_template API to apply the chat template. */
	useHfApplyChatTemplate?: boolean;
	/** The maximum context length supported by the model. */
	trainingContextLength?: number;
	snapshotType?: FireworksGatewayModelSnapshotTypeInput;
	/** If true, SFT jobs for this base model use service-mode (StatefulSet + orchestration sidecar) instead of the legacy batch Job path. */
	useTrainingV2?: boolean;
};

/** - HF_BASE_MODEL: An LLM base model. - HF_PEFT_ADDON: A parameter-efficent fine-tuned addon. - HF_TEFT_ADDON: A token-eficient fine-tuned addon. - FLUMINA_BASE_MODEL: A Flumina base model. - FLUMINA_ADDON: A Flumina addon. - DRAFT_ADDON: A draft model used for speculative decoding in a… */
export type FireworksGatewayGatewayModelKindInput =
	| 'KIND_UNSPECIFIED'
	| 'HF_BASE_MODEL'
	| 'HF_PEFT_ADDON'
	| 'HF_TEFT_ADDON'
	| 'FLUMINA_BASE_MODEL'
	| 'FLUMINA_ADDON'
	| 'DRAFT_ADDON'
	| 'LIVE_MERGE'
	| 'CUSTOM_MODEL'
	| 'EMBEDDING_MODEL'
	| 'SNAPSHOT_MODEL';

/** - NOT_US: All regions outside the US multi-region. - NA: The US and CANADA multi-regions combined, for North America locality. */
export type FireworksGatewayGatewayMultiRegionInput =
	| 'MULTI_REGION_UNSPECIFIED'
	| 'GLOBAL'
	| 'US'
	| 'EUROPE'
	| 'APAC'
	| 'CANADA'
	| 'NOT_US'
	| 'NA';

/** Hyperparameters for Odds Ratio Preference Optimization (ORPO) training. */
export type FireworksGatewayGatewayOrpoConfigInput = {
	/** Weight for the ORPO odds-ratio loss term. */
	lambda?: number;
};

export type FireworksGatewayGatewayPEFTDetailsInput = {
	baseModel: string;
	/** The rank of the update matrices. Must be between 4 and 64, inclusive. */
	r: number;
	targetModules: Array<string>;
	mergeAddonModelName?: string;
};

/** The desired geographic region where the deployment must be placed. Exactly one field will be specified. */
export type FireworksGatewayGatewayPlacementInput = {
	/** The region where the deployment must be placed. */
	region?: FireworksGatewayGatewayRegionInput;
	/** The multi-region where the deployment must be placed. */
	multiRegion?: FireworksGatewayGatewayMultiRegionInput;
	regions?: Array<FireworksGatewayGatewayRegionInput>;
};

/** Scheduling purpose for training jobs and deployments. */
export type FireworksGatewayGatewayPurposeInput =
	| 'PURPOSE_UNSPECIFIED'
	| 'PURPOSE_PILOT';

/** - SERVICE_TIER: Groups costs by the requested service tier as recorded on the usage. Use MODEL_TIER to group by the serving capability tier used to price model usage. - JOB_ID: Training dimensions, valid only for TRAINING queries. */
export type FireworksGatewayGatewayQueryUsageCostsRequestDimensionInput =
	| 'DIMENSION_UNSPECIFIED'
	| 'HOUR'
	| 'MODEL'
	| 'USER'
	| 'API_KEY'
	| 'DAY'
	| 'MODEL_TIER'
	| 'SERVICE_TIER'
	| 'JOB_ID'
	| 'JOB_TYPE'
	| 'OFFERING'
	| 'TRAINING_SESSION';

/** - PRODUCT_UNSPECIFIED: Same as SERVERLESS_INFERENCE. - SERVERLESS_INFERENCE: Serverless text-generation tokens. - TRAINING: Usage billed by training prices: managed jobs, dedicated training and serverless training sessions. GPU time of RFT rollout deployments is billed as dedicated deployment… */
export type FireworksGatewayGatewayQueryUsageCostsRequestProductInput =
	| 'PRODUCT_UNSPECIFIED'
	| 'SERVERLESS_INFERENCE'
	| 'TRAINING';

export type FireworksGatewayGatewayQueryUsageCostsRequestScopeInput =
	| 'SCOPE_UNSPECIFIED'
	| 'ACCOUNT'
	| 'SELF';

export type FireworksGatewayGatewayRegionInput =
	| 'REGION_UNSPECIFIED'
	| 'US_IOWA_1'
	| 'US_VIRGINIA_1'
	| 'US_VIRGINIA_2'
	| 'US_ILLINOIS_1'
	| 'AP_TOKYO_1'
	| 'US_ARIZONA_1'
	| 'US_TEXAS_1'
	| 'US_ILLINOIS_2'
	| 'EU_FRANKFURT_1'
	| 'US_TEXAS_2'
	| 'EU_ICELAND_2'
	| 'US_WASHINGTON_1'
	| 'US_WASHINGTON_2'
	| 'US_WASHINGTON_3'
	| 'AP_TOKYO_2'
	| 'US_CALIFORNIA_1'
	| 'US_UTAH_1'
	| 'US_ARIZONA_3'
	| 'US_GEORGIA_1'
	| 'US_GEORGIA_2'
	| 'US_WASHINGTON_4'
	| 'NA_BRITISHCOLUMBIA_1'
	| 'US_GEORGIA_4'
	| 'US_NEWYORK_1'
	| 'EU_NETHERLANDS_1'
	| 'US_WASHINGTON_5'
	| 'US_MINNESOTA_1'
	| 'US_CALIFORNIA_2'
	| 'NA_BRITISHCOLUMBIA_2'
	| 'AP_MALAYSIA_2'
	| 'US_OREGON_1'
	| 'NA_BRITISHCOLUMBIA_3'
	| 'AP_NEWSOUTHWALES_1'
	| 'AP_TAIWAN_1'
	| 'AP_INDIA_1'
	| 'AP_MALAYSIA_3'
	| 'AP_INDIA_3';

/** Loss method + hyperparameters for reinforcement-learning-style fine-tuning (e.g. RFT / RL trainers). For preference jobs (DPO API), the default loss method is GRPO when METHOD_UNSPECIFIED. */
export type FireworksGatewayGatewayReinforcementLearningLossConfigInput = {
	method?: FireworksGatewayReinforcementLearningLossConfigMethodInput;
	/** KL coefficient (beta) override for GRPO-like methods. If unset, the trainer default is used. */
	klBeta?: number;
	/** DPO-specific configuration. Intended for METHOD=DPO. */
	dpo?: FireworksGatewayGatewayDpoConfigInput;
	/** ORPO-specific configuration. Intended for METHOD=ORPO. */
	orpo?: FireworksGatewayGatewayOrpoConfigInput;
};

export type FireworksGatewayGatewayScalingScheduleInput = {
	/** Minimum number of replicas guaranteed when this schedule is active. When multiple schedules overlap, the effective minimum is the highest min_replica_count across all active schedules ("max wins"). Must be >= 0 and <= the deployment's max_replica_count. */
	minReplicaCount: number;
	/** Cron expression defining when this schedule's window starts. Standard 5-field cron format: minute hour day-of-month month day-of-week. Examples: "0 8 * * Mon-Fri" (8am weekdays), "0 0 1 * *" (midnight on 1st of month). */
	schedule: string;
	/** Duration that the schedule remains active after the cron trigger. Must be between 300 seconds (5 minutes) and 604,800 seconds (7 days), and use whole-second precision. Schedules needing longer windows should raise the deployment's base min_replica_count instead. Example: "36000s" = 10 hours… */
	duration: string;
	/** IANA timezone for the cron expression. e.g., "America/New_York", "Europe/London", "UTC". Required because cron expressions without a timezone are ambiguous. DST transitions are handled automatically. */
	timezone: string;
	/** Human-readable description of the schedule. e.g., "Weekday business hours", "Wednesday peak load". */
	description?: string;
	/** If true, this schedule is temporarily disabled without being deleted. Useful for holidays or temporary schedule changes. */
	disabled?: boolean;
};

export type FireworksGatewayGatewayTEFTDetailsInput = Record<
	string,
	FireworksJsonValue
>;

/** Controls whether assistant thinking traces from earlier user turns remain in later training contexts. This is independent from whether the model emits thinking traces. - THINKING_TRACE_HISTORY_MODE_UNSPECIFIED: Use the registered model's default renderer. For models without a registered… */
export type FireworksGatewayGatewayThinkingTraceHistoryModeInput =
	| 'THINKING_TRACE_HISTORY_MODE_UNSPECIFIED'
	| 'THINKING_TRACE_HISTORY_MODE_INTERLEAVED'
	| 'THINKING_TRACE_HISTORY_MODE_PRESERVED';

/** Structured parallelism/sharding profile used by trainer launches. */
export type FireworksGatewayGatewayTrainerShardingSchemeInput = {
	/** Tensor-parallel degree. 0 means unspecified (server defaults to 1). */
	tensorParallelism?: number;
	/** Pipeline-parallel degree. 0 means unspecified (server defaults to 1). */
	pipelineParallelism?: number;
	/** Context-parallel degree. 0 means unspecified (server defaults to 1). */
	contextParallelism?: number;
	/** Expert-parallel degree. 0 means unspecified (server defaults to 1). */
	expertParallelism?: number;
	/** Whether sequence parallelism should be enabled. */
	sequenceParallelism?: boolean;
};

/** Training product offering. A training price belongs to exactly one offering, derived from its billable metric. - DEDICATED_TRAINING: GPU-hour billed training: Training API trainers and GPU-billed reinforcement fine-tuning. - SERVERLESS_TRAINING: Token-billed serverless training sessions. -… */
export type FireworksGatewayGatewayTrainingOfferingInput =
	| 'TRAINING_OFFERING_UNSPECIFIED'
	| 'DEDICATED_TRAINING'
	| 'SERVERLESS_TRAINING'
	| 'MANAGED_TRAINING';

/** Exact property filters for a usage cost query. Populated fields are ANDed. */
export type FireworksGatewayGatewayUsageCostFilterInput = {
	model?: string;
	user?: string;
	/** Stable API key ID. This is never plaintext key material. */
	apiKeyId?: string;
	/** Exact client session ID. Valid only for self-scoped queries. This value is used only as a filter and is never returned in the response. */
	sessionId?: string;
	/** Exact model tier returned by MODEL_TIER grouping. */
	modelTier?: string;
	/** Exact, case-sensitive SERVICE_TIER value. Use up to 64 ASCII letters, digits, underscores, periods, or hyphens. Cannot select unattributed usage. */
	serviceTier?: string;
	/** Training job ID, as returned by JOB_ID grouping. Valid only for TRAINING queries. */
	jobId?: string;
	/** Serverless training session ID, as returned by TRAINING_SESSION grouping. Valid only for TRAINING queries. This is unrelated to session_id, which is a client session for serverless inference. */
	trainingSessionId?: string;
	/** Training offering. Valid only for TRAINING queries. */
	offering?: FireworksGatewayGatewayTrainingOfferingInput;
};

/** WandbConfig is the configuration for the Weights & Biases (wandb) logging which will be used by a training job. */
export type FireworksGatewayGatewayWandbConfigInput = {
	/** Whether to enable wandb logging. */
	enabled?: boolean;
	/** The API key for the wandb service. */
	apiKey?: string;
	/** The project name for the wandb service. */
	project?: string;
	/** The entity name for the wandb service. */
	entity?: string;
	/** The run ID for the wandb service. */
	runId?: string;
};

/** Use replica count as weight. */
export type FireworksGatewayGatewayWeightedRandomStrategyInput = Record<
	string,
	FireworksJsonValue
>;

/** * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are… */
export type FireworksGatewayTypeDateInput = {
	/** Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year. */
	year?: number;
	/** Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day. */
	month?: number;
	/** Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant. */
	day?: number;
};

export type FireworksAnthropicMessagesAnthropicContentBlock =
	| FireworksAnthropicMessagesAnthropicResponseTextBlock
	| FireworksAnthropicMessagesAnthropicResponseThinkingBlock
	| FireworksAnthropicMessagesAnthropicResponseRedactedThinkingBlock
	| FireworksAnthropicMessagesAnthropicResponseToolUseBlock;

export type FireworksAnthropicMessagesAnthropicMessage = {
	/** Unique object identifier. The format and length of IDs may change over time. */
	id?: string | null;
	/** Object type. For Messages, this is always `"message"`. */
	type?: string | null;
	/** Conversational role of the generated message. This will always be `"assistant"`. */
	role?: string | null;
	/** Content generated by the model. This is an array of content blocks, each of which has a `type` that determines its shape. Example: ```json [{"type": "text", "text": "Hi, I'm here to help."}] ``` If the request input `messages` ended with an `assistant` turn, then the response `content` will… */
	content?: Array<FireworksAnthropicMessagesAnthropicContentBlock> | null;
	model?: FireworksAnthropicMessagesAnthropicModel | null;
	/** The reason that the model stopped. This may be one the following values: * `"end_turn"`: the model reached a natural stopping point * `"max_tokens"`: the model exceeded the requested `max_tokens` or the model's maximum * `"stop_sequence"`: one of your provided custom `stop_sequences` was… */
	stop_reason?: FireworksAnthropicMessagesAnthropicStopReason | null;
	/** Which custom stop sequence was generated, if any. This value will be a non-null string if one of your custom stop sequences was generated. */
	stop_sequence?: string | null;
	raw_output?: FireworksAnthropicMessagesAnthropicRawOutput | null;
};

/** The model that will complete your prompt. See the [Fireworks Model Library](https://app.fireworks.ai/models) for available models. */
export type FireworksAnthropicMessagesAnthropicModel = string;

/** Fireworks extension that returns low-level details of what the model sees, including the formatted prompt and function calls. */
export type FireworksAnthropicMessagesAnthropicRawOutput = {
	/** Pieces of the prompt (like individual messages) before truncation and concatenation. Depending on prompt_truncate_len some of the messages might be dropped. Contains a mix of strings to be tokenized and individual tokens (if dictated by the conversation template) */
	prompt_fragments?: Array<string | number> | null;
	/** Fully processed prompt as seen by the model */
	prompt_token_ids?: Array<number> | null;
	/** Raw completion produced by the model before any tool calls are parsed */
	completion?: string | null;
	/** Token IDs for the raw completion */
	completion_token_ids?: Array<number> | null;
	/** Images in the prompt */
	images?: Array<string> | null;
	/** Grammar used for constrained decoding, can be either user provided (directly or JSON schema) or inferred by the chat template */
	grammar?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseCharLocationCitation = {
	cited_text?: string | null;
	document_index?: number | null;
	document_title?: string | null;
	end_char_index?: number | null;
	file_id?: string | null;
	start_char_index?: number | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseContentBlockLocationCitation =
	{
		cited_text?: string | null;
		document_index?: number | null;
		document_title?: string | null;
		end_block_index?: number | null;
		file_id?: string | null;
		start_block_index?: number | null;
		type?: string | null;
	};

export type FireworksAnthropicMessagesAnthropicResponsePageLocationCitation = {
	cited_text?: string | null;
	document_index?: number | null;
	document_title?: string | null;
	end_page_number?: number | null;
	file_id?: string | null;
	start_page_number?: number | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseRedactedThinkingBlock = {
	data?: string | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseSearchResultLocationCitation =
	{
		cited_text?: string | null;
		end_block_index?: number | null;
		search_result_index?: number | null;
		source?: string | null;
		start_block_index?: number | null;
		title?: string | null;
		type?: string | null;
	};

export type FireworksAnthropicMessagesAnthropicResponseTextBlock = {
	/** Citations supporting the text block. The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`. */
	citations?: Array<
		| FireworksAnthropicMessagesAnthropicResponseCharLocationCitation
		| FireworksAnthropicMessagesAnthropicResponsePageLocationCitation
		| FireworksAnthropicMessagesAnthropicResponseContentBlockLocationCitation
		| FireworksAnthropicMessagesAnthropicResponseWebSearchResultLocationCitation
		| FireworksAnthropicMessagesAnthropicResponseSearchResultLocationCitation
	> | null;
	text?: string | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseThinkingBlock = {
	signature?: string | null;
	thinking?: string | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseToolUseBlock = {
	id?: string | null;
	input?: Record<string, FireworksJsonValue> | null;
	name?: string | null;
	type?: string | null;
};

export type FireworksAnthropicMessagesAnthropicResponseWebSearchResultLocationCitation =
	{
		cited_text?: string | null;
		encrypted_index?: string | null;
		title?: string | null;
		type?: string | null;
		url?: string | null;
	};

export type FireworksAnthropicMessagesAnthropicStopReason = string;

export type FireworksCompletionsChatCompletionMessageToolCall = {
	/** The ID of the tool call. */
	id?: string | null;
	/** The type of the tool. Currently, only `function` is supported. */
	type?: string | null;
	/** The function that the model called. */
	function?:
		| (FireworksCompletionsChatCompletionMessageToolCallFunction | string)
		| null;
};

export type FireworksCompletionsChatCompletionMessageToolCallFunction = {
	/** The name of the function to call. */
	name?: string | null;
	/** The arguments to call the function with, as generated by the model in JSON format. Note that the model does not always generate valid JSON, and may hallucinate parameters not defined by your function schema. Validate the arguments in your code before calling your function. */
	arguments?: (string | Record<string, FireworksJsonValue>) | null;
};

/** The response message from a /v1/chat/completions call. */
export type FireworksCompletionsChatCompletionResponse = {
	/** A unique identifier of the response */
	id?: string | null;
	/** The object type, which is always "chat.completion" */
	object?: string | null;
	/** The Unix time in seconds when the response was generated */
	created?: number | null;
	/** The model used for the chat completion */
	model?: string | null;
	/** The list of chat completion choices */
	choices?: Array<FireworksCompletionsChatCompletionResponseChoice> | null;
	usage?: FireworksCompletionsUsageInfo | null;
	/** See parameter [perf_metrics_in_response](#body-perf-metrics-in-response) */
	perf_metrics?: Record<string, FireworksJsonValue> | null;
	/** Token IDs for the prompt (when return_token_ids=true) */
	prompt_token_ids?: Array<number> | null;
};

/** A chat completion choice generated by a chat model. Attributes: index (int): The index of the chat completion choice. message (ChatMessage): The chat completion message. finish_reason (Optional[str]): The reason the model stopped generating tokens. This will be "stop" if the model hit a natural… */
export type FireworksCompletionsChatCompletionResponseChoice = {
	index?: number | null;
	message?: FireworksCompletionsChatMessage | null;
	finish_reason?: string | null;
	logprobs?:
		| (FireworksCompletionsLogProbs | FireworksCompletionsNewLogProbs)
		| null;
	raw_output?: FireworksCompletionsRawOutput | null;
	token_ids?: Array<number> | null;
};

/** A chat completion message. */
export type FireworksCompletionsChatMessage = {
	/** The role of the messages author. One of `system`, `user`, or `assistant`. */
	role?: string | null;
	/** The contents of the message. `content` is required for all messages, and may be null for assistant messages with function calls. */
	content?: (string | Array<FireworksCompletionsChatMessageContent>) | null;
	/** The reasoning or thinking process generated by the model. This field is only available for certain reasoning models (GLM 4.5, GLM 4.5 Air, GPT OSS 120B, GPT OSS 20B) and contains the model's internal reasoning that would otherwise appear in `<think></think>` tags within the content field. */
	reasoning_content?: string | null;
	/** The tool calls generated by the model, such as function calls. */
	tool_calls?: Array<FireworksCompletionsChatCompletionMessageToolCall> | null;
	tool_call_id?: string | null;
};

export type FireworksCompletionsChatMessageContent = {
	type?: string | null;
	text?: string | null;
	image_url?: FireworksCompletionsChatMessageContentImageURL | null;
	video_url?: FireworksCompletionsChatMessageContentVideoURL | null;
};

export type FireworksCompletionsChatMessageContentImageURL = {
	/** Image link or base64 data URI. ``mm_file://{file_id}`` is also accepted for assets uploaded via the Files API. */
	url?: string | null;
	/** Detail level for image understanding. One of ``low`` / ``default`` / ``high`` (model-specific defaults table). Used to pick a default ``max_long_side_pixel`` when that field is absent. */
	detail?: string | null;
	/** Per-image cap on the long side after resizing. When omitted, the model derives a default from ``detail``. Currently honored by MiniMax M3 VL preprocessing; other VL models ignore this field. See the M3 VL preprocessing spec (2026-05-29) for the full 3-step resize semantics (long-side cap →… */
	max_long_side_pixel?: number | null;
};

export type FireworksCompletionsChatMessageContentVideoURL = {
	/** Video link or base64 data URI. ``mm_file://{file_id}`` is accepted for assets uploaded via the Files API (recommended for files > 50 MB). */
	url?: string | null;
	/** Detail level for video understanding. One of ``low`` / ``default`` / ``high``. */
	detail?: string | null;
	max_frames?: number | null;
	spatial_limit?: number | null;
	/** Frame sampling rate (Kimi K2.5 VL legacy name). For MiniMax M3 VL prefer the canonical ``fps`` field. */
	sample_fps?: number | null;
	/** Frame sampling rate, in [0.2, 5] Hz for MiniMax M3 VL (was [0.5, 2] in the pre-2026-05-29 spec). Higher values are more sensitive to motion at the cost of more tokens; lower values are cheaper but less responsive to fast scene changes. Equivalent to ``sample_fps`` on non-M3 video models. */
	fps?: number | null;
	/** Per-frame cap on the long side after resizing. When omitted, the model derives a default from ``detail``. Currently honored by MiniMax M3 VL preprocessing; other VL models ignore this field. */
	max_long_side_pixel?: number | null;
};

/** A completion choice. */
export type FireworksCompletionsChoice = {
	/** The index of the completion choice */
	index?: number | null;
	/** The completion response */
	text?: string | null;
	/** The log probabilities of the most likely tokens */
	logprobs?:
		| (FireworksCompletionsLogProbs | FireworksCompletionsNewLogProbs)
		| null;
	/** The reason the model stopped generating tokens. This will be "stop" if the model hit a natural stop point or a provided stop sequence, or "length" if the maximum number of tokens specified in the request was reached */
	finish_reason?: string | null;
	raw_output?: FireworksCompletionsRawOutput | null;
	/** Token IDs for the prompt (when return_token_ids=true) */
	prompt_token_ids?: Array<number> | null;
	/** Token IDs for the generated completion (when return_token_ids=true) */
	token_ids?: Array<number> | null;
};

/** The response message from a /v1/completions call. */
export type FireworksCompletionsCompletionResponse = {
	/** A unique identifier of the response */
	id?: string | null;
	/** The object type, which is always "text_completion" */
	object?: string | null;
	/** The Unix time in seconds when the response was generated */
	created?: number | null;
	/** The model used for the completion */
	model?: string | null;
	/** The list of generated completion choices */
	choices?: Array<FireworksCompletionsChoice> | null;
	/** Usage statistics for the completion */
	usage?: FireworksCompletionsUsageInfo | null;
	/** See parameter [perf_metrics_in_response](#body-perf-metrics-in-response) */
	perf_metrics?: Record<string, FireworksJsonValue> | null;
};

export type FireworksCompletionsCompletionTokensDetails = {
	reasoning_tokens?: number | null;
};

/** Legacy log probabilities format */
export type FireworksCompletionsLogProbs = {
	tokens?: Array<string> | null;
	token_logprobs?: Array<number> | null;
	top_logprobs?: Array<Record<string, number>> | null;
	text_offset?: Array<number> | null;
	token_ids?: Array<number> | null;
};

/** OpenAI-compatible log probabilities format */
export type FireworksCompletionsNewLogProbs = {
	content?: Array<FireworksCompletionsNewLogProbsContent> | null;
};

export type FireworksCompletionsNewLogProbsContent = {
	token?: string | null;
	logprob?: number | null;
	sampling_logprob?: number | null;
	sampling_mask_count?: number | null;
	sampling_mask?: (Array<number> | string) | null;
	bytes?: Array<number> | null;
	top_logprobs?: Array<FireworksCompletionsNewLogProbsContentTopLogProbs> | null;
	token_id?: number | null;
	text_offset?: number | null;
	last_activation?: string | null;
	routing_matrix?: string | null;
};

export type FireworksCompletionsNewLogProbsContentTopLogProbs = {
	token?: string | null;
	logprob?: number | null;
	token_id?: number | null;
	bytes?: Array<number> | null;
};

export type FireworksCompletionsPromptTokensDetails = {
	cached_tokens?: number | null;
};

/** Extension of OpenAI that returns low-level interaction of what the model sees, including the formatted prompt and function calls */
export type FireworksCompletionsRawOutput = {
	/** Pieces of the prompt (like individual messages) before truncation and concatenation. Depending on prompt_truncate_len some of the messages might be dropped. Contains a mix of strings to be tokenized and individual tokens (if dictated by the conversation template) */
	prompt_fragments?: Array<string | number> | null;
	/** Fully processed prompt as seen by the model */
	prompt_token_ids?: Array<number> | null;
	/** Raw completion produced by the model before any tool calls are parsed */
	completion?: string | null;
	/** Token IDs for the raw completion */
	completion_token_ids?: Array<number> | null;
	/** Log probabilities for the completion. Only populated if logprobs is specified in the request */
	completion_logprobs?: FireworksCompletionsNewLogProbs | null;
	/** Images in the prompt */
	images?: Array<string> | null;
	/** Videos in the prompt */
	videos?: Array<string> | null;
	/** Grammar used for constrained decoding, can be either user provided (directly or JSON schema) or inferred by the chat template */
	grammar?: string | null;
};

/** Usage statistics. */
export type FireworksCompletionsUsageInfo = {
	/** The number of tokens in the prompt */
	prompt_tokens?: number | null;
	/** The total number of tokens used in the request (prompt + completion) */
	total_tokens?: number | null;
	/** The number of tokens in the generated completion */
	completion_tokens?: number | null;
	/** Details about prompt tokens, including cached tokens */
	prompt_tokens_details?: FireworksCompletionsPromptTokensDetails | null;
	/** Details about completion tokens, including reasoning tokens */
	completion_tokens_details?: FireworksCompletionsCompletionTokensDetails | null;
	/** Details about output tokens, including reasoning tokens */
	output_tokens_details?: FireworksCompletionsCompletionTokensDetails | null;
};

export type FireworksCreatesAnEmbeddingVectorRepresentingTheInputTextCreateEmbeddingResponse =
	{
		/** The list of embeddings generated by the model. */
		data?: Array<FireworksCreatesAnEmbeddingVectorRepresentingTheInputTextEmbedding> | null;
		/** The name of the model used to generate the embedding. */
		model?: string | null;
		/** The object type, which is always "list". */
		object?: string | null;
		/** The usage information for the request. */
		usage?: {
			/** The number of tokens used by the prompt. */
			prompt_tokens?: number | null;
			/** The total number of tokens used by the request. */
			total_tokens?: number | null;
		} | null;
	};

/** Represents an embedding vector returned by embedding endpoint. */
export type FireworksCreatesAnEmbeddingVectorRepresentingTheInputTextEmbedding =
	{
		/** The index of the embedding in the list of embeddings. */
		index?: number | null;
		/** The embedding vector, which is a list of floats. The length of vector depends on the model as listed in the [embedding guide](/guides/querying-embedding-models). */
		embedding?: Array<number> | null;
		/** The object type, which is always "embedding". */
		object?: string | null;
	};

export type FireworksGatewayAccountAccountType = string;

/** - NOT_VERIFIED: Not verified, or the verification was cleared by a newer risk signal. - CARD_3DS_VERIFIED: A card passed 3D Secure (three_d_secure.result = authenticated). - BANK_ACCOUNT_VERIFIED: A US bank account was linked through Stripe Financial Connections. */
export type FireworksGatewayAccountAccountVerification = string;

export type FireworksGatewayAccountSuspendState = string;

/** One dedicated deployment usage aggregation bucket. */
export type FireworksGatewayAccountUsageDedicatedDeploymentUsage = {
	deploymentId?: string | null;
	acceleratorType?: string | null;
	acceleratorSeconds?: string | null;
	/** Start timestamp of the usage. Note: Dedicated deployment usage events are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. */
	startTime?: string | null;
	/** End timestamp of the usage. Note: Dedicated deployment usage events are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. */
	endTime?: string | null;
	baseModel?: string | null;
	usageType?: string | null;
	/** Deployment placement as a string (e.g. US_IOWA_1, GLOBAL, US, EUROPE). Set to REGION_UNSPECIFIED when unknown. */
	placement?: string | null;
	/** Group-by dimension key-values (deployment_name, accelerator_type, team, project, environment). */
	group?: Record<string, string> | null;
};

/** One serverless usage aggregation bucket. */
export type FireworksGatewayAccountUsageServerlessUsage = {
	/** Deprecated: use group["model_name"] instead. */
	modelName?: string | null;
	promptTokens?: string | null;
	completionTokens?: string | null;
	/** Number of prompt tokens served from cache (for text inference). Subset of prompt_tokens. */
	cachedPromptTokens?: string | null;
	/** Number of prompt tokens not served from cache (for text inference). prompt_tokens - cached_prompt_tokens. */
	uncachedPromptTokens?: string | null;
	startTime?: string | null;
	endTime?: string | null;
	audioInputSeconds?: number | null;
	usageType?: string | null;
	/** Deprecated: use group["api_key_id"] instead. */
	apiKeyId?: string | null;
	/** Group-by dimension key-values (model_name, api_key_id, api_key_name, user_id, session_id, team, project, environment). session_id is present only for buckets that had an opaque client session; no-session usage omits the key (all such usage collapses into a single "no session" bucket). */
	group?: Record<string, string> | null;
	/** Cost in nano-USD (1e-9 USD), summed from properties.cost. 0 when absent (not "free"). Only huggingface currently stamps authoritative cost. */
	costNanoUsd?: number | null;
};

/** One training usage aggregation bucket. Training usage is emitted by the trainer-side billing pipeline. SFT / DPO usage is metered in tokens; RFT and full-param (service-mode) trainer usage is metered in accelerator-seconds. Both metrics are returned on the same message; consumers should use… */
export type FireworksGatewayAccountUsageTrainingUsage = {
	/** The managed training job id (e.g. supervised_fine_tuning_job id, rlor_trainer_job id). Empty for serverless training token rows; use `training_session_id` for those. Best-effort: extracted from billing event_id for legacy records that did not emit it as an explicit property. */
	jobId?: string | null;
	/** The serverless training session id. Populated for SERVERLESS_TRAINING_TOKENS rows and empty for managed training jobs. */
	trainingSessionId?: string | null;
	/** High-level training job kind: "sft", "dpo", "rft", "trainer", etc. Best-effort for legacy records. */
	jobType?: string | null;
	/** The underlying billing usage_type as emitted to the billing pipeline, e.g. "SUPERVISED_FINE_TUNING_USAGE", "REINFORCEMENT_FINE_TUNING_GPU_SECONDS", "FULL_PARAM_FINE_TUNING_GPU_HOURS". Frontends can use this to pick the right metric to display (tokens vs. accelerator_seconds). */
	usageType?: string | null;
	/** Total tokens billed for this bucket. Populated for SFT / DPO usage; 0 for accelerator-second usage types. */
	tokens?: string | null;
	/** Accelerator type for accelerator-second usage (e.g. "NVIDIA_H100_80GB"). Empty for token-based usage. */
	acceleratorType?: string | null;
	/** Total accelerator seconds billed for this bucket. Frontends typically display this as GPU hours (seconds / 3600). 0 for token-based usage. */
	acceleratorSeconds?: string | null;
	/** Base model for the training job, when known. */
	baseModel?: string | null;
	/** Start timestamp of the usage bucket. Note: Training usage events are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. */
	startTime?: string | null;
	/** End timestamp of the usage bucket. Note: Training usage events are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. */
	endTime?: string | null;
	/** Group-by dimension key-values for the requested group_by. May include any of: job_id, training_session_id, job_type, usage_type, accelerator_type, base_model, annotations.team, annotations.project, annotations.environment. Empty values are omitted. Annotation values will typically be empty for… */
	group?: Record<string, string> | null;
	/** Annotation key-values associated with this bucket (team, project, environment). Mirrors the annotation entries in `group` for API symmetry with future per-stream consumers. Typically empty for training usage today until trainer-side billing emitters populate properties.annotation_* on every record. */
	annotations?: Record<string, string> | null;
};

export type FireworksGatewayBaseModelDetailsCheckpointFormat = string;

/** The inference API endpoint used for every row in this job. The control plane constructs the gateway URL from this value; dataset row URLs are validated but never used as transport destinations. Unspecified defaults to CHAT_COMPLETIONS for backwards compatibility. */
export type FireworksGatewayBatchInferenceJobInferenceEndpoint = string;

/** Observed execution milestone timestamps for the job, grouped into one sub-message so the job's lifecycle reads as a single cohesive unit rather than a scatter of top-level time fields. All OUTPUT_ONLY. */
export type FireworksGatewayBatchInferenceJobLifecycleTimestamps = {
	/** When dataset validation completed and the job left VALIDATING. Unset for jobs that skip validation or that fail before validating. */
	validatedTime?: string | null;
	/** When the runner first started processing (the job first became RUNNING). */
	runStartTime?: string | null;
	/** The terminal time of the job (when it reached COMPLETED, FAILED, EXPIRED, or CANCELLED). */
	endTime?: string | null;
};

export type FireworksGatewayDatasetFormat = string;

export type FireworksGatewayDeploymentHotLoadBucketType = string;

export type FireworksGatewayDeploymentHotLoadTransitionType = string;

export type FireworksGatewayDeploymentPrecision = string;

export type FireworksGatewayDeploymentShapePresetType = string;

/** A capability that a deployment shape version supports. - BATCH_INFERENCE: The shape supports batch inference with deployEnvoy=false and no Envoy-dependent features. */
export type FireworksGatewayDeploymentShapeVersionCapability = string;

/** Accelerator capacity and usage counts for one accelerator type. */
export type FireworksGatewayGetAccountAcceleratorUsageResponseAcceleratorUsageByType =
	{
		/** The accelerator type. */
		acceleratorType?: FireworksGatewayGatewayAcceleratorType | null;
		/** Accelerators held by deployment replicas downloading model weights. */
		downloadingModelAcceleratorCount?: string | null;
		/** Accelerators held by deployment replicas starting up, including replicas that are restarting or retrying. */
		initializingAcceleratorCount?: string | null;
		/** Accelerators held by deployment replicas that are ready and serving traffic. */
		readyAcceleratorCount?: string | null;
		/** Accelerators requested by deployment replicas still waiting for capacity. */
		pendingSchedulingAcceleratorCount?: string | null;
		/** Total accelerators currently allocated across deployments and training jobs. */
		allocatedAcceleratorCount?: string | null;
		/** Total accelerators requested by deployments and training jobs that are not allocated yet. */
		pendingAcceleratorCount?: string | null;
		/** Accelerators reserved by the account's reservations that are in effect. */
		reservedAcceleratorCount?: string | null;
		/** Allocated accelerators that count toward the account's reservations. */
		reservedAllocatedAcceleratorCount?: string | null;
		/** Allocated accelerators that do not count toward the account's reservations. */
		onDemandAllocatedAcceleratorCount?: string | null;
	};

export type FireworksGatewayModelSnapshotType = string;

/** One per-model override. This is not a partial patch; it is a complete row replacing defaults for this model. */
export type FireworksGatewayPolicySettingsModelAccessRule = {
	model?: string | null;
	permissions?: FireworksGatewayPolicySettingsModelPermissions | null;
};

/** Each boolean is required when ModelPermissions is sent. Using `optional` gives the field presence tracking, and `(buf.validate.field).required` makes server-side validation reject messages with any unset boolean. This forces callers (frontend, firectl, scripts) to always send all four… */
export type FireworksGatewayPolicySettingsModelPermissions = {
	allowServerless?: boolean | null;
	allowDedicatedDeployments?: boolean | null;
	allowTraining?: boolean | null;
	/** Serverless inference through the model's Fast serving mode, which is served by a separate router rather than the base model id. Independent of allow_serverless: an account can be allowed standard serverless on a model while being denied its Fast variant. */
	allowServerlessFast?: boolean | null;
};

/** One complete enablement override for a canonical third-party model. */
export type FireworksGatewayPolicySettingsThirdPartyModelAccessRule = {
	/** Canonical `model_id` returned by `ListThirdPartyModels`. Matching is exact; aliases are not resolved. */
	modelId?: string | null;
	/** Overrides third_party_models_disabled_by_default for this model. */
	enabled?: boolean | null;
};

/** Zero Data Retention (ZDR) blocks new work that would retain customer inputs or outputs, such as stored responses, batch jobs, uploads, and training. Compatible stateless requests continue. Enabling ZDR does not delete existing data. Caches, non-content metadata, and third-party retention are… */
export type FireworksGatewayPolicySettingsZeroDataRetentionPolicy = {
	/** Account default for Inference and Training. Required whenever this policy is supplied; false means ZDR is off unless a scope enforces it. */
	defaultEnforced?: boolean | null;
	/** Inference enforcement. Omit to inherit default_enforced. */
	inference?: FireworksGatewayZeroDataRetentionPolicyInferencePolicy | null;
	/** Training enforcement. Omit to inherit default_enforced. */
	training?: FireworksGatewayZeroDataRetentionPolicyTrainingPolicy | null;
};

export type FireworksGatewayQueryUsageCostsResponseAttributionCompleteness =
	string;

export type FireworksGatewayReinforcementLearningLossConfigMethod = string;

/** Enforcement for Inference, including chat and completion requests, stored or background responses, and batch inference. */
export type FireworksGatewayZeroDataRetentionPolicyInferencePolicy = {
	enforcement?: FireworksGatewayZeroDataRetentionPolicyInferencePolicyEnforcement | null;
};

/** - ENFORCEMENT_UNSPECIFIED: Inherits default_enforced. - ENFORCED: Blocks new Inference work that retains customer content. - NOT_ENFORCED: Allows Inference work that retains customer content. */
export type FireworksGatewayZeroDataRetentionPolicyInferencePolicyEnforcement =
	string;

/** Enforcement for Training, including fine-tuning jobs, training sessions, checkpoints, and evaluations. Enforced Training blocks all new Training work because it retains datasets, checkpoints, and trained weights. */
export type FireworksGatewayZeroDataRetentionPolicyTrainingPolicy = {
	enforcement?: FireworksGatewayZeroDataRetentionPolicyTrainingPolicyEnforcement | null;
};

/** - ENFORCEMENT_UNSPECIFIED: Inherits default_enforced. - ENFORCED: Blocks new Training work. - NOT_ENFORCED: Allows new Training work. */
export type FireworksGatewayZeroDataRetentionPolicyTrainingPolicyEnforcement =
	string;

export type FireworksGatewayGatewayAcceleratorType = string;

export type FireworksGatewayGatewayAccount = {
	name?: string | null;
	/** Human-readable display name of the account. e.g. "My Account" Must be fewer than 64 characters long. */
	displayName?: string | null;
	/** The creation time of the account. */
	createTime?: string | null;
	/** The type of the account. */
	accountType?: FireworksGatewayAccountAccountType | null;
	/** The primary email for the account. This is used for billing invoices and account notifications. */
	email?: string | null;
	/** The state of the account. */
	state?: FireworksGatewayGatewayAccountState | null;
	/** Contains information about the account status. */
	status?: FireworksGatewayGatewayStatus | null;
	suspendState?: FireworksGatewayAccountSuspendState | null;
	/** The update time for the account. */
	updateTime?: string | null;
	/** Notification settings for this account. */
	notificationSettings?: FireworksGatewayGatewayNotificationSettings | null;
	/** Marks this account as productivity/coding-only. Set once at account creation. */
	productivityOnly?: boolean | null;
	/** Deprecated: whether a WorkOS organization ID is configured. This is a legacy compatibility signal and does not indicate directory readiness. */
	scimEnabled?: boolean | null;
	ratelimitTier?: number | null;
	accountVerification?: FireworksGatewayAccountAccountVerification | null;
	accountVerifyTime?: string | null;
};

export type FireworksGatewayGatewayAccountState = string;

export type FireworksGatewayGatewayAccountUsage = {
	serverlessCosts?: Array<FireworksGatewayAccountUsageServerlessUsage> | null;
	dedicatedCosts?: Array<FireworksGatewayAccountUsageDedicatedDeploymentUsage> | null;
	/** List of training costs (SFT / DPO token usage and RFT / service-mode accelerator-second usage). Empty when training usage was not requested or when the account has training usage hidden. */
	trainingCosts?: Array<FireworksGatewayAccountUsageTrainingUsage> | null;
};

export type FireworksGatewayGatewayApiKey = {
	/** Unique identifier (Key ID) for the API key, used primarily for deletion. */
	keyId?: string | null;
	/** Display name for the API key, defaults to "default" if not specified. */
	displayName?: string | null;
	/** The actual API key value, only available upon creation and not stored thereafter. */
	key?: string | null;
	/** Timestamp indicating when the API key was created. */
	createTime?: string | null;
	/** Indicates whether the plaintext value of the API key is unknown to Fireworks. If true, Fireworks does not know this API key's plaintext value. If false, Fireworks does know the plaintext value. */
	secure?: boolean | null;
	/** Email of the user who owns this API key. */
	email?: string | null;
	prefix?: string | null;
	/** Timestamp indicating when the API key will expire. On create, an omitted value defaults to 1 year. An explicit value must be in the future and at most 1 year out. */
	expireTime?: string | null;
	/** Optional key-value annotations for this API key. Max 8 KiB; developer_pass_id is reserved. */
	annotations?: Record<string, string> | null;
	/** Timestamp indicating when the API key was last used. Not set if the key has never been used. */
	lastUsed?: string | null;
	/** True when this key is a FirePass inference key. */
	isFirepass?: boolean | null;
};

export type FireworksGatewayGatewayAuditLogEntry = {
	/** Audit log entry id. */
	id?: string | null;
	/** The gRPC method name. */
	method?: string | null;
	/** The email of the principal user who performed this action. */
	principal?: string | null;
	/** The payload as JSON. */
	payload?: Record<string, FireworksJsonValue> | null;
	/** The response status. */
	status?: FireworksGatewayGatewayStatus | null;
	/** The timestamp when the request was received. */
	timestamp?: string | null;
	message?: string | null;
	resource?: string | null;
	isAdminAction?: boolean | null;
	/** The user agent that made the request (e.g. "firectl/1.2.3 grpc-go/1.73.0"). */
	userAgent?: string | null;
	/** The client IP when known. */
	clientIp?: string | null;
	/** Unkey API key ID when the action was authenticated with an API key (empty for bearer/OIDC). */
	apiKeyId?: string | null;
};

export type FireworksGatewayGatewayAutoTune = {
	/** If true, this deployment is optimized for long prompt lengths. */
	longPrompt?: boolean | null;
};

export type FireworksGatewayGatewayAutoscalingPolicy = {
	/** The duration the autoscaler will wait before scaling up a deployment after observing increased load. Default is 30s. Must be less than or equal to 1 hour. */
	scaleUpWindow?: string | null;
	/** The duration the autoscaler will wait before scaling down a deployment after observing decreased load. Default is 10m. Must be less than or equal to 1 hour. */
	scaleDownWindow?: string | null;
	/** The duration after which there are no requests that the deployment will be scaled down to zero replicas, if min_replica_count==0. Default is 1h. This must be at least 5 minutes. */
	scaleToZeroWindow?: string | null;
	loadTargets?: Record<string, number> | null;
	/** Named scaling schedules that override min_replica_count on a time-based cron schedule. When multiple schedules are active simultaneously, the highest min_replica_count across all active schedules is used ("max wins"). When no schedule is active, the deployment's base min_replica_count applies.… */
	scalingSchedules?: Record<
		string,
		FireworksGatewayGatewayScalingSchedule
	> | null;
};

/** AwsS3Config is the configuration for AWS S3 dataset access which will be used by a training job. */
export type FireworksGatewayGatewayAwsS3Config = {
	credentialsSecret?: string | null;
	iamRoleArn?: string | null;
};

/** AzureBlobStorageConfig is the configuration for Azure Blob Storage dataset access which will be used by a training job. */
export type FireworksGatewayGatewayAzureBlobStorageConfig = {
	/** Reference to a Secret resource containing Azure credentials. Format: accounts/{account_id}/secrets/{secret_id} The secret value must be JSON: {"connection_string": "..."} or {"sas_token": "..."} or {"account_key": "..."} Mutually exclusive with managed_identity_client_id. */
	credentialsSecret?: string | null;
	/** Managed Identity Client ID for GCP-to-Azure Workload Identity Federation. Format: uuid Mutually exclusive with credentials_secret. */
	managedIdentityClientId?: string | null;
	tenantId?: string | null;
};

export type FireworksGatewayGatewayBaseModelDetails = {
	/** The default number of GPUs the model is served with. If not specified, the default is 1. */
	worldSize?: number | null;
	checkpointFormat?: FireworksGatewayBaseModelDetailsCheckpointFormat | null;
	/** A list of Hugging Face files associated with this model. Specified if and only if the checkpoint_format is HUGGINGFACE. */
	huggingfaceFiles?: Array<string> | null;
	/** The number of model parameters. For serverless models, this determines the price per token. */
	parameterCount?: string | null;
	/** If true, this is a Mixture of Experts (MoE) model. For serverless models, this affects the price per token. */
	moe?: boolean | null;
	/** Deprecated: V1 training stack only. Use per-category tunable flags on Model instead. */
	tunable?: boolean | null;
	/** The type of the model. */
	modelType?: string | null;
	/** Whether this model supports fireattention. */
	supportsFireattention?: boolean | null;
	/** Default precision of the model. */
	defaultPrecision?: FireworksGatewayDeploymentPrecision | null;
	/** If true, this model supports MTP. */
	supportsMtp?: boolean | null;
};

export type FireworksGatewayGatewayBaseTrainingConfig = {
	/** The model ID to be assigned to the resulting fine-tuned model. If not specified, the job ID will be used. */
	outputModel?: string | null;
	/** The name of the base model to be fine-tuned Only one of 'base_model' or 'warm_start_from' should be specified. */
	baseModel?: string | null;
	/** The PEFT addon model in Fireworks format to be fine-tuned from Only one of 'base_model' or 'warm_start_from' should be specified. */
	warmStartFrom?: string | null;
	/** Deprecated: literal Jinja templates are not supported by Training V2. Conversation rendering is selected from the base model's registered renderer configuration instead. */
	jinjaTemplate?: string | null;
	/** The learning rate used for training. */
	learningRate?: number | null;
	/** The maximum context length to use with the model. */
	maxContextLength?: number | null;
	/** The rank of the LoRA layers. */
	loraRank?: number | null;
	/** The number of epochs to train for. */
	epochs?: number | null;
	/** Legacy V1 token-packing budget. V1 SFT, DPO, RFT, and RLOR training paths use this together with the optional batch_size_samples control. Training V2 SFT and DPO reject nonzero values and batch by samples via batch_size_samples. */
	batchSize?: number | null;
	/** Deprecated: legacy V1 gradient accumulation. Training V2 batches by samples via batch_size_samples and rejects this field when set. */
	gradientAccumulationSteps?: number | null;
	learningRateWarmupSteps?: number | null;
	/** Sample-count batching control. On V1 training paths this works alongside batch_size: batch_size limits packed tokens per microbatch while this field limits samples per gradient batch. On Training V2 SFT and DPO, this maps to examples or preference pairs per optimizer step. */
	batchSizeSamples?: number | null;
	/** Weight decay (L2 regularization) for optimizer. */
	optimizerWeightDecay?: number | null;
	/** Structured trainer sharding/parallelism configuration. */
	trainerShardingScheme?: FireworksGatewayGatewayTrainerShardingScheme | null;
	/** LoRA alpha scaling factor. If not specified (or 0), trainer defaults are used. */
	loraAlpha?: number | null;
	/** LoRA dropout probability. */
	loraDropout?: number | null;
	/** Optional LoRA target module names (e.g. q_proj, k_proj, v_proj). */
	loraTargetModules?: Array<string> | null;
	/** The learning-rate schedule (constant/linear/cosine + per-type knobs). When unset, the trainer uses the legacy constant schedule. */
	lrScheduler?: FireworksGatewayGatewayLearningRateScheduler | null;
	/** Step interval for promotable sampler checkpoints in managed SFT/DPO/ORPO jobs. A positive value enables periodic sampler checkpoints at this cadence. When unset or set to 0, no intermediate sampler checkpoints are saved. Resumable DCP checkpoints use a separate server-managed cadence. */
	samplerCheckpointSaveIntervalSteps?: number | null;
	/** Adds a trainable linear projection over each token's final hidden state, separate from the language-model logits. The value specifies the number of outputs per token: use 1 for scalar value prediction, such as a critic, or a larger value for vector or categorical predictions. Projection outputs… */
	projectionHeadDim?: number | null;
	/** Optimizer family for a trainable service-mode trainer: "adamw" or "dimuon". Supported only for dedicated trainers; managed jobs reject an explicit value. Fixed at trainer creation, independently of the training shape. When omitted, uses AdamW. DiMuon requires LoRA and no projection head. Model… */
	optimizer?: string | null;
};

export type FireworksGatewayGatewayBatchInferenceJob = {
	name?: string | null;
	displayName?: string | null;
	/** The creation time of the batch inference job. */
	createTime?: string | null;
	/** The time when the batch inference job will expire (stop running); any completed requests will have been written to the output dataset by then. This is the job's effective execution deadline, derived by the server as create_time + the bounded run window (see max_job_duration). It is exposed so… */
	expireTime?: string | null;
	/** The email address of the user who initiated this batch inference job. */
	createdBy?: string | null;
	/** JobState represents the state an asynchronous job can be in. */
	state?: FireworksGatewayGatewayJobState | null;
	status?: FireworksGatewayGatewayStatus | null;
	/** The name of the model to use for inference. This is required, except when continued_from_job_name is specified. */
	model?: string | null;
	/** The name of the dataset used for inference. This is required, except when continued_from_job_name is specified. */
	inputDatasetId?: string | null;
	/** The name of the dataset used for storing the results. This will also contain the error file. */
	outputDatasetId?: string | null;
	/** Optional job-level system prompt. When set, it is injected as a leading system message into every input row that does NOT already begin with a system message (a row's own leading system message takes precedence). This lets callers avoid repeating a large, static system prompt on every row of the… */
	systemPrompt?: string | null;
	/** Parameters controlling the inference process. */
	inferenceParameters?: FireworksGatewayGatewayBatchInferenceJobInferenceParameters | null;
	inferenceEndpoint?: FireworksGatewayBatchInferenceJobInferenceEndpoint | null;
	/** The update time for the batch inference job. */
	updateTime?: string | null;
	/** The precision with which the model should be served. If PRECISION_UNSPECIFIED, a default will be chosen based on the model. */
	precision?: FireworksGatewayDeploymentPrecision | null;
	/** Job progress. */
	jobProgress?: FireworksGatewayGatewayJobProgress | null;
	/** The resource name of the batch inference job that this job continues from. Used for lineage tracking to understand job continuation chains. */
	continuedFromJobName?: string | null;
	/** The desired geographic region where the batch inference job runs. Set `multi_region` to limit the job to a region group (US, NOT_US, EUROPE, APAC, CANADA, or GLOBAL). If unspecified, the job runs in any supported region. */
	placement?: FireworksGatewayGatewayPlacement | null;
	/** The customer-requested wall-clock run window for the job: how long it may run before it is expired. This is the single public input that controls the job's lifetime. The server bounds it to [12h, 72h]; if unset it defaults to 24h. The resulting concrete deadline is surfaced as expire_time (=… */
	maxJobDuration?: string | null;
	/** Lifecycle milestone timestamps (validated / run-start / end) for the job. */
	lifecycle?: FireworksGatewayBatchInferenceJobLifecycleTimestamps | null;
	/** True while the job is waiting for compute capacity. Set when a job that had started is interrupted by preemption or a stockout, and when a job that has not started is still waiting for its deployment to be scheduled. A job that is downloading or initializing its model is not waiting on capacity.… */
	waitingOnCapacity?: boolean | null;
};

export type FireworksGatewayGatewayBatchInferenceJobInferenceParameters = {
	/** Maximum number of tokens to generate per response. */
	maxTokens?: number | null;
	/** Sampling temperature, typically between 0 and 2. */
	temperature?: number | null;
	/** Top-p sampling parameter, typically between 0 and 1. */
	topP?: number | null;
	/** Number of response candidates to generate per input. */
	n?: number | null;
	/** Additional parameters for the inference request as a JSON string. For example: "{\"stop\": [\"\\n\"]}". */
	extraBody?: string | null;
	/** Top-k sampling parameter, limits the token selection to the top k tokens. */
	topK?: number | null;
};

/** - OK: Not an error; returned on success. HTTP Mapping: 200 OK - CANCELLED: The operation was cancelled, typically by the caller. HTTP Mapping: 499 Client Closed Request - UNKNOWN: Unknown error. For example, this error may be returned when a `Status` value received from another address space… */
export type FireworksGatewayGatewayCode = string;

/** Constant learning rate held flat after warmup (legacy default). No decay knobs. */
export type FireworksGatewayGatewayConstantLRSchedule = Record<
	string,
	FireworksJsonValue
>;

export type FireworksGatewayGatewayConversationConfig = {
	/** The chat template to use. */
	style?: string | null;
	/** The system prompt (if the chat style supports it). */
	system?: string | null;
	/** The Jinja template (if style is "jinja"). */
	template?: string | null;
};

/** Cosine annealing from the peak learning rate toward min_lr_ratio after warmup. */
export type FireworksGatewayGatewayCosineLRSchedule = {
	/** Floor learning rate as a fraction of the peak learning rate (0.0 = decay to zero, 0.1 = decay to 10% of the peak learning rate). */
	minLrRatio?: number | null;
	/** Fraction of total training steps over which to decay. 0 (unset) decays over the full run. */
	decayRatio?: number | null;
};

export type FireworksGatewayGatewayDataset = {
	name?: string | null;
	displayName?: string | null;
	createTime?: string | null;
	state?: FireworksGatewayGatewayDatasetState | null;
	status?: FireworksGatewayGatewayStatus | null;
	exampleCount?: string | null;
	userUploaded?: FireworksGatewayGatewayUserUploaded | null;
	evaluationResult?: FireworksGatewayGatewayEvaluationResult | null;
	transformed?: FireworksGatewayGatewayTransformed | null;
	splitted?: FireworksGatewayGatewaySplitted | null;
	evalProtocol?: FireworksGatewayGatewayEvalProtocol | null;
	externalUrl?: string | null;
	format?: FireworksGatewayDatasetFormat | null;
	/** The email address of the user who initiated this fine-tuning job. */
	createdBy?: string | null;
	/** The update time for the dataset. */
	updateTime?: string | null;
	/** The resource name of the job that created this dataset (e.g., batch inference job). Used for lineage tracking to understand dataset provenance. */
	sourceJobName?: string | null;
	/** The estimated number of tokens in the dataset. */
	estimatedTokenCount?: string | null;
	/** An estimate of the average number of turns per sample in the dataset. */
	averageTurnCount?: number | null;
	/** CMEK encryption state (authoritative, immutable, stamped at creation). */
	encryptionState?: FireworksGatewayGatewayEncryptionState | null;
};

export type FireworksGatewayGatewayDatasetState = string;

export type FireworksGatewayGatewayDeployedModel = {
	name?: string | null;
	displayName?: string | null;
	/** Description of the resource. */
	description?: string | null;
	/** The creation time of the resource. */
	createTime?: string | null;
	/** The email address of the user who created this deployed model. */
	createdBy?: string | null;
	model?: string | null;
	/** The resource name of the base deployment the model is deployed to. */
	deployment?: string | null;
	/** If true, this is the default target when querying this model without the `#<deployment>` suffix. The first deployment a model is deployed to will have this field set to true. */
	default?: boolean | null;
	/** The state of the deployed model. */
	state?: FireworksGatewayGatewayDeployedModelState | null;
	serverless?: boolean | null;
	/** Contains model deploy/undeploy details. */
	status?: FireworksGatewayGatewayStatus | null;
	/** If true, the deployed model will be publicly reachable. */
	public?: boolean | null;
	/** The update time for the deployed model. */
	updateTime?: string | null;
};

export type FireworksGatewayGatewayDeployedModelRef = {
	name?: string | null;
	/** The resource name of the base deployment the model is deployed to. */
	deployment?: string | null;
	/** The state of the deployed model. */
	state?: FireworksGatewayGatewayDeployedModelState | null;
	/** If true, this is the default target when querying this model without the `#<deployment>` suffix. The first deployment a model is deployed to will have this field set to true automatically. */
	default?: boolean | null;
	/** If true, the deployed model will be publicly reachable. */
	public?: boolean | null;
};

/** - UNDEPLOYING: The model is being undeployed. - DEPLOYING: The model is being deployed. - DEPLOYED: The model is deployed and ready for inference. - UPDATING: there are updates happening with the deployed model */
export type FireworksGatewayGatewayDeployedModelState = string;

export type FireworksGatewayGatewayDeployment = {
	name?: string | null;
	/** Human-readable display name of the deployment. e.g. "My Deployment" Must be fewer than 64 characters long. */
	displayName?: string | null;
	/** Description of the deployment. */
	description?: string | null;
	/** The creation time of the deployment. */
	createTime?: string | null;
	/** The time at which the resource will be hard deleted. */
	purgeTime?: string | null;
	/** The time at which the resource will be soft deleted. */
	deleteTime?: string | null;
	/** The email address of the user who created this deployment. */
	createdBy?: string | null;
	/** The state of the deployment. */
	state?: FireworksGatewayGatewayDeploymentState | null;
	/** Detailed status information regarding the most recent operation. */
	status?: FireworksGatewayGatewayStatus | null;
	/** Annotations to identify deployment properties. Key/value pairs may be used by external tools or other services. Responses to regular account users include only customer-owned tags with keys under the "custom/" prefix. */
	annotations?: Record<string, string> | null;
	/** The minimum number of replicas. If not specified, the default is 0. */
	minReplicaCount?: number | null;
	/** The maximum number of replicas. If not specified, the default is max(min_replica_count, 1). May be set to 0 to downscale the deployment to 0. */
	maxReplicaCount?: number | null;
	/** Deprecated: revocable deployment capacity is no longer supported. Existing deployments may clear this field by setting it to 0. */
	maxWithRevocableReplicaCount?: number | null;
	/** The desired number of replicas for this deployment. This represents the target replica count that the system is trying to achieve. */
	desiredReplicaCount?: number | null;
	replicaCount?: number | null;
	autoscalingPolicy?: FireworksGatewayGatewayAutoscalingPolicy | null;
	baseModel?: string | null;
	/** The number of accelerators used per replica. If not specified, the default is the estimated minimum required by the base model. */
	acceleratorCount?: number | null;
	/** The type of accelerator to use. */
	acceleratorType?: FireworksGatewayGatewayAcceleratorType | null;
	/** The precision with which the model should be served. */
	precision?: FireworksGatewayDeploymentPrecision | null;
	/** The maximum number of concurrent (in-flight) requests a single replica will accept before shedding load. Requests that arrive while a replica is already at this limit are rejected early with HTTP 429 instead of queueing — a per-replica admission gate for controlling tail latency. Availability… */
	maxConcurrencyPerReplica?: number | null;
	/** If set, this deployment is deployed to a cloud-premise cluster. */
	cluster?: string | null;
	/** If true, PEFT addons are enabled for this deployment. */
	enableAddons?: boolean | null;
	/** The number of candidate tokens to generate per step for speculative decoding. Defaults from the base model or its compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to true to disable this defaulting behavior. */
	draftTokenCount?: number | null;
	/** The draft model name for speculative decoding. e.g. accounts/fireworks/models/my-draft-model, or the in-checkpoint literals "mtp" or "dspark". If empty, defaults from the base model or auto-selects a compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to… */
	draftModel?: string | null;
	/** The length of previous input sequence to be considered for N-gram speculation. */
	ngramSpeculationLength?: number | null;
	/** Whether to apply sticky routing based on `user` field. Serverless will be set to true when creating deployment. */
	enableSessionAffinity?: boolean | null;
	/** The set of API keys used to access the direct route deployment. If direct routing is not enabled, this field is unused. */
	directRouteApiKeys?: Array<string> | null;
	numPeftDeviceCached?: number | null;
	/** If set, this deployment will expose an endpoint that bypasses the Fireworks API gateway. */
	directRouteType?: FireworksGatewayGatewayDirectRouteType | null;
	/** The handle for calling a direct route. The meaning of the handle depends on the direct route type of the deployment: INTERNET -> The host name for accessing the deployment GCP_PRIVATE_SERVICE_CONNECT -> The service attachment name used to create the PSC endpoint. AWS_PRIVATELINK -> The service… */
	directRouteHandle?: string | null;
	/** The name of the deployment template to use for this deployment. Only available to enterprise accounts. */
	deploymentTemplate?: string | null;
	/** The performance profile to use for this deployment. */
	autoTune?: FireworksGatewayGatewayAutoTune | null;
	/** The desired geographic region where the deployment must be placed. If unspecified, the default is the GLOBAL multi-region. */
	placement?: FireworksGatewayGatewayPlacement | null;
	/** The geographic region where the deployment is presently located. This region may change over time, but within the `placement` constraint. */
	region?: FireworksGatewayGatewayRegion | null;
	/** The maximum context length supported by the model (context window). If set to 0 or not specified, the model's default maximum context length will be used. */
	maxContextLength?: number | null;
	/** The update time for the deployment. */
	updateTime?: string | null;
	/** Whether the deployment size validation is disabled. */
	disableDeploymentSizeValidation?: boolean | null;
	/** Whether to use hot load for this deployment. */
	enableHotLoad?: boolean | null;
	hotLoadBucketType?: FireworksGatewayDeploymentHotLoadBucketType | null;
	/** Allows up to 1 addon at a time to be loaded, and will merge it into the base model. */
	enableHotReloadLatestAddon?: boolean | null;
	/** The name of the deployment shape that this deployment is using. On the server side, this will be replaced with the deployment shape version name. On create, may also be "default": the server picks a default validated shape version for the base model. Prefer this over manual… */
	deploymentShape?: string | null;
	/** Deprecated: the model-version rollout path has no production usage. The model version that is currently active and applied to running replicas of a deployment. */
	activeModelVersion?: string | null;
	/** Deprecated: the model-version rollout path has no production usage. The target model version that is being rolled out to the deployment. In a ready steady state, the target model version is the same as the active model version. */
	targetModelVersion?: string | null;
	/** Per-replica deployment status counters. Provides visibility into the deployment process by tracking replicas in different stages of the deployment lifecycle. */
	replicaStats?: FireworksGatewayGatewayReplicaStats | null;
	hotLoadBucketUrl?: string | null;
	/** Optional pricing plan ID for custom billing configuration. If set, this deployment will use the pricing plan's billing rules instead of default billing behavior. */
	pricingPlanId?: string | null;
	/** Whether to hide the accelerator count and type for deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
	hideAcceleratorCount?: boolean | null;
	hotLoadTrainerJob?: string | null;
	/** Whether to hide the replica count and related stats for the deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
	hideReplicaCount?: boolean | null;
	/** Controls hot-load reload semantics for this deployment. ASYNC (default when enable_hot_load is set) pauses the generator/prefiller mid-flight and skips draining in-flight requests during hot load. SYNC drains in-flight requests before applying the new model. */
	hotLoadTransitionType?: FireworksGatewayDeploymentHotLoadTransitionType | null;
	/** When true, this deployment runs as preemptible. */
	preemptible?: boolean | null;
	/** If specified, this deployment will consume from the specified reservation. If not specified, the deployment consume non-targeted reservations or use the on-demand pool. */
	reservationTarget?: string | null;
	/** Opaque Microsoft Foundry tenant ID associated with this single-tenant PTU deployment. May be set only for deployments in accounts/msft-foundry-prod and is immutable after creation. When omitted for that account, it defaults to `msft-foundry-prod`. Customer-specific values must start with the… */
	tenantId?: string | null;
	/** Whether the deployment's engine is autoscaling-eligible (not whether an autoscaling policy is set). Derived from `engine`, which is superuser-only. */
	supportsAutoscaling?: boolean | null;
	/** Map of load metric names to the thresholds used for dedicated-deployment rate limiting. Keys and values use the same units as autoscaling_policy.load_targets so the two thresholds can be compared. An empty map disables dedicated-deployment rate limiting. */
	rateLimitLoadTargets?: Record<string, number> | null;
};

export type FireworksGatewayGatewayDeploymentShape = {
	name?: string | null;
	/** Human-readable display name of the deployment shape. e.g. "My Deployment Shape" Must be fewer than 64 characters long. */
	displayName?: string | null;
	/** The description of the deployment shape. Must be fewer than 1000 characters long. */
	description?: string | null;
	/** The creation time of the deployment shape. */
	createTime?: string | null;
	/** The update time for the deployment shape. */
	updateTime?: string | null;
	/** The email address of the user who created this deployment shape. */
	createdBy?: string | null;
	/** Mutable, but only via UpdateDeploymentShape and only to a compatible model: one with the same model_type, parameter_count, and embedding status. The derived model_type / parameter_count fields (OUTPUT_ONLY, IMMUTABLE) are therefore preserved across a swap. Any incompatible change is rejected. */
	baseModel?: string | null;
	/** The model type of the base model. */
	modelType?: string | null;
	/** The parameter count of the base model . */
	parameterCount?: string | null;
	/** The number of accelerators used per replica. If not specified, the default is the estimated minimum required by the base model. */
	acceleratorCount?: number | null;
	/** The type of accelerator to use. If not specified, the default is NVIDIA_A100_80GB. */
	acceleratorType?: FireworksGatewayGatewayAcceleratorType | null;
	/** The precision with which the model should be served. */
	precision?: FireworksGatewayDeploymentPrecision | null;
	/** If true, the deployment size validation is disabled. */
	disableDeploymentSizeValidation?: boolean | null;
	/** If true, LORA addons are enabled for deployments created from this shape. Deprecated: set enable_addons on the deployment instead. */
	enableAddons?: boolean | null;
	/** The number of candidate tokens to generate per step for speculative decoding. Optional creation default, applied before model defaults. Explicit deployment values win. */
	draftTokenCount?: number | null;
	/** The draft model name for speculative decoding. e.g. accounts/fireworks/models/my-draft-model Optional creation default, applied before model defaults. Empty leaves model selection unchanged. */
	draftModel?: string | null;
	/** The length of previous input sequence to be considered for N-gram speculation. */
	ngramSpeculationLength?: number | null;
	/** Creation default used when the request omits its speculation switch and draft settings. A true request switch disables drafting; false or omission inherits this default. Explicit deployment draft fields override shape defaults. */
	disableSpeculativeDecoding?: boolean | null;
	/** Whether to apply sticky routing based on `user` field. */
	enableSessionAffinity?: boolean | null;
	numLoraDeviceCached?: number | null;
	/** The maximum context length supported by the model (context window). If set to 0 or not specified, the model's default maximum context length will be used. */
	maxContextLength?: number | null;
	/** Type of deployment shape for different deployment configurations. */
	presetType?: FireworksGatewayDeploymentShapePresetType | null;
	/** Whether deployments created from this shape are autoscaling-eligible. Derived from `engine`, which is superuser-only. */
	supportsAutoscaling?: boolean | null;
};

export type FireworksGatewayGatewayDeploymentShapeVersion = {
	name?: string | null;
	/** The creation time of the deployment shape version. Lists will be ordered by this field. */
	createTime?: string | null;
	/** Full snapshot of the Deployment Shape at this version. */
	snapshot?: FireworksGatewayGatewayDeploymentShape | null;
	/** If true, this version has been validated. */
	validated?: boolean | null;
	/** If true, this version will be publicly readable. */
	public?: boolean | null;
	/** If true, this version is the latest validated version. Only one version of the shape can be the latest validated version. */
	latestValidated?: boolean | null;
	/** The capabilities supported by this deployment shape version. */
	capabilities?: Array<FireworksGatewayDeploymentShapeVersionCapability> | null;
};

/** - CREATING: The deployment is still being created. - READY: The deployment is ready to be used. - DELETING: The deployment is being deleted. - FAILED: The deployment failed to be created. See the `status` field for additional details on why it failed. - UPDATING: There are in-progress updates… */
export type FireworksGatewayGatewayDeploymentState = string;

export type FireworksGatewayGatewayDirectRouteType = string;

/** Hyperparameters for Direct Preference Optimization (DPO) training. */
export type FireworksGatewayGatewayDpoConfig = {
	/** DPO temperature parameter (beta in the paper). Must be > 0 and < 0.5. */
	beta?: number | null;
	/** Max concurrent reference forward passes during cache warm-up. */
	refCacheConcurrency?: number | null;
	/** Number of preference pairs per reference forward call during caching. */
	refCacheBatchSize?: number | null;
};

export type FireworksGatewayGatewayDpoJob = {
	name?: string | null;
	displayName?: string | null;
	createTime?: string | null;
	completedTime?: string | null;
	/** The name of the dataset used for training. */
	dataset?: string | null;
	state?: FireworksGatewayGatewayJobState | null;
	/** When the job entered each state, oldest first. A new entry is appended only when the state changes. Jobs created before this field existed have an empty list; missing entries mean the time is unknown. */
	stateTimestamps?: Array<FireworksGatewayGatewayJobStateTimestamp> | null;
	status?: FireworksGatewayGatewayStatus | null;
	/** The email address of the user who initiated this dpo job. */
	createdBy?: string | null;
	/** Common training configurations. */
	trainingConfig?: FireworksGatewayGatewayBaseTrainingConfig | null;
	/** The Weights & Biases team/user account for logging job progress. */
	wandbConfig?: FireworksGatewayGatewayWandbConfig | null;
	/** The signed URL for the trainer logs file (stdout/stderr). Only populated if the account has trainer log reading enabled. */
	trainerLogsSignedUrl?: string | null;
	/** Loss configuration for the training job. If not specified, defaults to DPO loss. Set method to ORPO for ORPO training. */
	lossConfig?: FireworksGatewayGatewayReinforcementLearningLossConfig | null;
	/** The AWS configuration for S3 dataset access. */
	awsS3Config?: FireworksGatewayGatewayAwsS3Config | null;
	/** The Azure configuration for Azure Blob Storage dataset access. */
	azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfig | null;
	/** Scheduling purpose for this job. */
	purpose?: FireworksGatewayGatewayPurpose | null;
	/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
	useReservation?: boolean | null;
	/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
	reservationTarget?: string | null;
	/** Controls whether assistant thinking traces from earlier turns remain in later preference-training contexts. This does not enable or disable thinking generation. When unspecified, the registered model's default renderer (or the existing renderer fallback for an unregistered model) is used. */
	thinkingTraceHistoryMode?: FireworksGatewayGatewayThinkingTraceHistoryMode | null;
	/** Curated renderer Hugging Face repo ID used by Training V2 to select the concrete chat renderer for this job. This is selected from Fireworks' supported renderer list, for example "meta-llama/Llama-3.1-8B-Instruct". It is only used for renderer selection; tokenizer loading still uses the managed… */
	rendererHuggingFaceRepoId?: string | null;
	/** The name of a separate preference dataset to use for held-out evaluation. Supported for DPO only, not ORPO. */
	evaluationDataset?: string | null;
	/** Whether to auto-carve the dataset for eval. Supported for DPO only, not ORPO. */
	evalAutoCarveout?: boolean | null;
};

/** EncryptionState records how a resource's customer-data artifacts are stored. Readers use the recorded state rather than the account's current key configuration, so legacy and encrypted resources can coexist. A plaintext resource may move to an encrypted state only after its ciphertext is… */
export type FireworksGatewayGatewayEncryptionState = string;

export type FireworksGatewayGatewayEvalProtocol = Record<
	string,
	FireworksJsonValue
>;

export type FireworksGatewayGatewayEvaluationResult = {
	evaluationJobId?: string | null;
};

/** Dynamically adjust traffic allocation to balance the load per replica across the deployments as much as possible. */
export type FireworksGatewayGatewayEvenLoadStrategy = Record<
	string,
	FireworksJsonValue
>;

/** Response with the account's reserved accelerator capacity, allocated accelerators, and pending accelerator demand across deployments and training jobs. */
export type FireworksGatewayGatewayGetAccountAcceleratorUsageResponse = {
	/** Accelerator counts by accelerator type. Groups with no reserved, allocated, or pending accelerators are omitted. */
	usageByType?: Array<FireworksGatewayGetAccountAcceleratorUsageResponseAcceleratorUsageByType> | null;
};

/** - USAGE_TYPE_UNSPECIFIED: Default value. When specified (or when usage_type field is not set), returns usage data for all deployment types: serverless requests, dedicated deployments, and training jobs. - SERVERLESS: Returns only serverless usage data. Filters the response to include only usage… */
export type FireworksGatewayGatewayGetAccountUsageRequestUsageType = string;

export type FireworksGatewayGatewayGetBillingSummaryResponse = {
	lineItems?: Array<FireworksGatewayGatewayLineItem> | null;
	/** Per-bucket breakdown, populated only when the request sets a non-UNSPECIFIED granularity. One bucket per period at that granularity. */
	usageBuckets?: Array<FireworksGatewayGatewayUsageBucket> | null;
};

export type FireworksGatewayGatewayGetDpoJobMetricsFileResponse = {
	signedUrl?: string | null;
};

export type FireworksGatewayGatewayGetModelDownloadEndpointResponse = {
	filenameToSignedUrls?: Record<string, string> | null;
};

export type FireworksGatewayGatewayGetModelUploadEndpointResponse = {
	filenameToSignedUrls?: Record<string, string> | null;
	/** Unsigned URIs (e.g. s3://bucket/key, gs://bucket/key) for uploading model files. Returned when the caller has permission to upload to the URIs. */
	filenameToUnsignedUris?: Record<string, string> | null;
	/** Requested files the server refused to accept: artifacts that can carry executable code (trust_remote_code is banned platform-wide). No upload URL/URI was issued for them, so the upload proceeds without them. The files are never executed or used by Fireworks serving; models that require custom… */
	skippedFiles?: Array<string> | null;
};

/** Progress of a job, e.g. RLOR, EVJ, BIJ etc. */
export type FireworksGatewayGatewayJobProgress = {
	/** Progress percent, within the range from 0 to 100. */
	percent?: number | null;
	/** The epoch for which the progress percent is reported, usually starting from 0. This is optional for jobs that don't run in an epoch fasion, e.g. BIJ, EVJ. */
	epoch?: number | null;
	/** Total number of input requests/rows in the job. */
	totalInputRequests?: number | null;
	/** Total number of requests that have been processed (successfully or failed). */
	totalProcessedRequests?: number | null;
	/** Number of requests that were processed successfully. */
	successfullyProcessedRequests?: number | null;
	/** Number of requests that failed to process. */
	failedRequests?: number | null;
	/** Number of output rows generated. */
	outputRows?: number | null;
	/** Total number of input tokens processed. */
	inputTokens?: number | null;
	/** Total number of output tokens generated. */
	outputTokens?: number | null;
	/** The number of input tokens that hit the prompt cache. */
	cachedInputTokenCount?: number | null;
	/** Number of processed requests whose completion finish_reason was "length". These rows stay in successfully_processed_requests and in the output dataset. Callers use this count to know a retry is needed and how many rows it covers. */
	lengthCappedRequests?: number | null;
};

/** JobState represents the state an asynchronous job can be in. - JOB_STATE_PAUSED: Job is paused, typically due to account suspension or manual intervention. - JOB_STATE_DELETED: Job has been deleted. - JOB_STATE_ARCHIVED: User-facing state for jobs whose row is retained post-delete (e.g. RLOR… */
export type FireworksGatewayGatewayJobState = string;

/** JobStateTimestamp records one entry into a job state. A job keeps these in the order they happened, appending a row only when the state changes. Clients use consecutive entries to show how long each stage lasted. */
export type FireworksGatewayGatewayJobStateTimestamp = {
	/** The state the job entered. */
	state?: FireworksGatewayGatewayJobState | null;
	/** When the job entered `state`. */
	transitionTime?: string | null;
};

/** Learning-rate scheduler applied on top of the base learning rate (after the shared learning_rate_warmup_steps warmup). It mirrors the trainer-side fireworks.training.sdk.training_spec.LRSchedulerSpec discriminated union: the schedule variant that is set selects the shape, and each variant… */
export type FireworksGatewayGatewayLearningRateScheduler = {
	constant?: FireworksGatewayGatewayConstantLRSchedule | null;
	linear?: FireworksGatewayGatewayLinearLRSchedule | null;
	cosine?: FireworksGatewayGatewayCosineLRSchedule | null;
};

export type FireworksGatewayGatewayLineItem = {
	category?: string | null;
	groupingKey?: string | null;
	groupingValue?: string | null;
	secondaryGroupingKey?: string | null;
	secondaryGroupingValue?: string | null;
	quantity?: number | null;
	unitAmount?: FireworksGatewayTypeMoney | null;
	totalCost?: FireworksGatewayTypeMoney | null;
	/** Product-line series for this line item (serverless / dedicated / training). Defaults to USAGE_TYPE_UNSPECIFIED when not classified. */
	series?: FireworksGatewayGatewayGetAccountUsageRequestUsageType | null;
};

/** Linear decay from the peak learning rate toward min_lr_ratio after warmup. */
export type FireworksGatewayGatewayLinearLRSchedule = {
	/** Floor learning rate as a fraction of the peak learning rate (0.0 = decay to zero, 0.1 = decay to 10% of the peak learning rate). */
	minLrRatio?: number | null;
	/** Fraction of total training steps over which to decay. 0 (unset) decays over the full run. */
	decayRatio?: number | null;
};

export type FireworksGatewayGatewayListAccountsResponse = {
	accounts?: Array<FireworksGatewayGatewayAccount> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of accounts. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListApiKeysResponse = {
	/** List of API keys retrieved. */
	apiKeys?: Array<FireworksGatewayGatewayApiKey> | null;
	nextPageToken?: string | null;
	/** The total number of API keys. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListAuditLogsResponse = {
	auditLogs?: Array<FireworksGatewayGatewayAuditLogEntry> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of request logs matching the request. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListBatchInferenceJobsResponse = {
	batchInferenceJobs?: Array<FireworksGatewayGatewayBatchInferenceJob> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of batch inference jobs. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListDatasetsResponse = {
	datasets?: Array<FireworksGatewayGatewayDataset> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListDeployedModelsResponse = {
	deployedModels?: Array<FireworksGatewayGatewayDeployedModel> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListDeploymentShapeVersionsResponse = {
	deploymentShapeVersions?: Array<FireworksGatewayGatewayDeploymentShapeVersion> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of deployment shape versions. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListDeploymentsResponse = {
	deployments?: Array<FireworksGatewayGatewayDeployment> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of deployments. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListDpoJobsResponse = {
	dpoJobs?: Array<FireworksGatewayGatewayDpoJob> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListModelsResponse = {
	models?: Array<FireworksGatewayGatewayModel> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListQuotasResponse = {
	quotas?: Array<FireworksGatewayGatewayQuota> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListReservationsResponse = {
	reservations?: Array<FireworksGatewayGatewayReservation> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of reservations. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListRlorTrainerJobsResponse = {
	rlorTrainerJobs?: Array<FireworksGatewayGatewayRlorTrainerJob> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListRoutersResponse = {
	routers?: Array<FireworksGatewayGatewayRouter> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListSecretsResponse = {
	secrets?: Array<FireworksGatewayGatewaySecret> | null;
	nextPageToken?: string | null;
	/** The total number of secrets. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListSupervisedFineTuningJobsResponse = {
	supervisedFineTuningJobs?: Array<FireworksGatewayGatewaySupervisedFineTuningJob> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	totalSize?: number | null;
};

export type FireworksGatewayGatewayListUsersResponse = {
	users?: Array<FireworksGatewayGatewayUser> | null;
	/** A token, which can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages. */
	nextPageToken?: string | null;
	/** The total number of users. */
	totalSize?: number | null;
};

export type FireworksGatewayGatewayModel = {
	name?: string | null;
	/** Human-readable display name of the model. e.g. "My Model" Must be fewer than 64 characters long. */
	displayName?: string | null;
	/** The description of the model. Must be fewer than 1000 characters long. */
	description?: string | null;
	/** The creation time of the model. */
	createTime?: string | null;
	/** The email address of the user who created this model. */
	createdBy?: string | null;
	/** The state of the model. */
	state?: FireworksGatewayGatewayModelState | null;
	/** Contains detailed message when the last model operation fails. */
	status?: FireworksGatewayGatewayStatus | null;
	/** The kind of model. If not specified, the default is HF_PEFT_ADDON. */
	kind?: FireworksGatewayGatewayModelKind | null;
	/** The URL to GitHub repository of the model. */
	githubUrl?: string | null;
	/** The URL to the Hugging Face model. */
	huggingFaceUrl?: string | null;
	/** Base model details. Required if kind is HF_BASE_MODEL. Must not be set otherwise. */
	baseModelDetails?: FireworksGatewayGatewayBaseModelDetails | null;
	/** PEFT addon details. Required if kind is HF_PEFT_ADDON or HF_TEFT_ADDON. */
	peftDetails?: FireworksGatewayGatewayPEFTDetails | null;
	/** TEFT addon details. Required if kind is HF_TEFT_ADDON. Must not be set otherwise. */
	teftDetails?: FireworksGatewayGatewayTEFTDetails | null;
	/** If true, the model will be publicly readable. */
	public?: boolean | null;
	/** If set, the Chat Completions API will be enabled for this model. */
	conversationConfig?: FireworksGatewayGatewayConversationConfig | null;
	/** The maximum context length supported by the model. */
	contextLength?: number | null;
	/** If set, images can be provided as input to the model. */
	supportsImageInput?: boolean | null;
	/** If set, tools (i.e. functions) can be provided as input to the model, and the model may respond with one or more tool calls. */
	supportsTools?: boolean | null;
	/** The name of the the model from which this was imported. This field is empty if the model was not imported. */
	importedFrom?: string | null;
	/** If the model was created from a fine-tuning job, this is the fine-tuning job name. */
	fineTuningJob?: string | null;
	/** The default draft model to use when creating a deployment. May be a model resource name or the in-checkpoint literals "mtp" or "dspark". A deployment may still auto-select a compatible in-checkpoint drafter when this is empty. */
	defaultDraftModel?: string | null;
	/** The default draft token count to use when creating a deployment. Must be specified if default_draft_model is specified. */
	defaultDraftTokenCount?: number | null;
	/** Populated from GetModel API call only. */
	deployedModelRefs?: Array<FireworksGatewayGatewayDeployedModelRef> | null;
	/** The resource name of the BYOC cluster to which this model belongs. e.g. accounts/my-account/clusters/my-cluster. Empty if it belongs to a Fireworks cluster. */
	cluster?: string | null;
	/** If specified, this is the date when the serverless deployment of the model will be taken down. */
	deprecationDate?: FireworksGatewayTypeDate | null;
	/** If true, the model is calibrated and can be deployed to non-FP16 precisions. */
	calibrated?: boolean | null;
	/** Whether this model supports LoRA. */
	supportsLora?: boolean | null;
	/** If true, the model will use the Hugging Face apply_chat_template API to apply the chat template. */
	useHfApplyChatTemplate?: boolean | null;
	/** The update time for the model. */
	updateTime?: string | null;
	/** A json object that contains the default sampling parameters for the model. */
	defaultSamplingParams?: Record<string, number> | null;
	/** Deprecated: V1 training stack only — LoRA only, limited architecture support. If the model has use_training_v2=true, use rl_lora_tunable and rl_full_parameter_tunable instead. */
	rlTunable?: boolean | null;
	/** The maximum context length supported by the model. */
	trainingContextLength?: number | null;
	snapshotType?: FireworksGatewayModelSnapshotType | null;
	/** If true, the model has a serverless deployment. */
	supportsServerless?: boolean | null;
	/** Whether this model supports serverless SFT and optional generation evaluation. Account eligibility and capacity are checked when creating a job. */
	supportsServerlessTraining?: boolean | null;
	/** If true, SFT jobs for this base model use service-mode (StatefulSet + orchestration sidecar) instead of the legacy batch Job path. */
	useTrainingV2?: boolean | null;
	/** V2 only. Whether the model supports LoRA supervised fine-tuning and DPO (lora_rank > 0). True when a validated LORA_TRAINER training shape exists, or when this model supports serverless training. */
	supervisedLoraTunable?: boolean | null;
	/** V2 only. Whether the model supports LoRA reinforcement learning (lora_rank > 0). True when a validated LORA_TRAINER training shape exists plus a deployment shape. */
	rlLoraTunable?: boolean | null;
	/** CMEK encryption state (authoritative, stamped at creation). */
	encryptionState?: FireworksGatewayGatewayEncryptionState | null;
	/** The serverless modes this base model is available on — the serverless read shape. Populated on read (e.g. the serverless catalog read path); one entry per serving mode. Empty for non-serverless models. */
	serverlessModes?: Array<FireworksGatewayGatewayServerlessMode> | null;
	/** Whether managed SFT can apply LoRA to the language model and vision encoder. Derived on read from approved, validated public training shapes, including compatible shapes for uploaded models and the base model of PEFT addons. Job creation still validates the requested context length and other… */
	enableVisionEncoderTuning?: boolean | null;
	/** Whether LoRA adapters can be loaded onto serverless for this base model, or for a LoRA addon's base model. True when a shared serverless LoRA host serves the base model. Account eligibility and capacity are checked at load time. */
	supportsServerlessLora?: boolean | null;
	/** Immutable trained targets for a reward model, readable only by its owning account and administrators. */
	rewardModelDetails?: FireworksGatewayGatewayRewardModelDetails | null;
	/** Details from the most recent upload validation. Unset until the model is first validated, and cleared when a new validation starts. */
	uploadValidation?: FireworksGatewayGatewayUploadValidation | null;
};

/** - HF_BASE_MODEL: An LLM base model. - HF_PEFT_ADDON: A parameter-efficent fine-tuned addon. - HF_TEFT_ADDON: A token-eficient fine-tuned addon. - FLUMINA_BASE_MODEL: A Flumina base model. - FLUMINA_ADDON: A Flumina addon. - DRAFT_ADDON: A draft model used for speculative decoding in a… */
export type FireworksGatewayGatewayModelKind = string;

/** - UPLOADING: The model is still being uploaded (upload is asynchronous). - VALIDATING: The upload is complete and the files are being validated. Files can't be changed until validation finishes. - READY: The model is ready to be used. - FAILED: Validation failed and status says why. If… */
export type FireworksGatewayGatewayModelState = string;

/** - NOT_US: All regions outside the US multi-region. - NA: The US and CANADA multi-regions combined, for North America locality. */
export type FireworksGatewayGatewayMultiRegion = string;

/** NotificationSettings configures notification preferences for an account. (accounts/{account}/notificationSettings) when more notification categories are added. Requires adding singleton support to the resource generator. */
export type FireworksGatewayGatewayNotificationSettings = {
	/** Spend thresholds at which to send monthly usage warning emails. These should be below the account's monthly spend quota. Example: [{currency_code: "USD", units: 500}, {currency_code: "USD", units: 800}] would alert at $500 and $800. Note: An alert at 80% of the monthly spend limit is always… */
	monthlySpendThresholds?: Array<FireworksGatewayTypeMoney> | null;
};

/** Hyperparameters for Odds Ratio Preference Optimization (ORPO) training. */
export type FireworksGatewayGatewayOrpoConfig = {
	/** Weight for the ORPO odds-ratio loss term. */
	lambda?: number | null;
};

export type FireworksGatewayGatewayPEFTDetails = {
	baseModel?: string | null;
	/** The rank of the update matrices. Must be between 4 and 64, inclusive. */
	r?: number | null;
	targetModules?: Array<string> | null;
	/** The type of the model. */
	baseModelType?: string | null;
	mergeAddonModelName?: string | null;
};

/** The desired geographic region where the deployment must be placed. Exactly one field will be specified. */
export type FireworksGatewayGatewayPlacement = {
	/** The region where the deployment must be placed. */
	region?: FireworksGatewayGatewayRegion | null;
	/** The multi-region where the deployment must be placed. */
	multiRegion?: FireworksGatewayGatewayMultiRegion | null;
	regions?: Array<FireworksGatewayGatewayRegion> | null;
};

/** Account-level policy settings (singleton per account). Holds model access and may grow with other policy sections (e.g. regional residency) without separate top-level API resources. */
export type FireworksGatewayGatewayPolicySettings = {
	name?: string | null;
	/** Per-account default permissions. If unset, defaults to allow-all. This powers the UI's "Default" row. */
	defaultPermissions?: FireworksGatewayPolicySettingsModelPermissions | null;
	/** Per-model override rows. A model not listed here uses default_permissions. */
	rules?: Array<FireworksGatewayPolicySettingsModelAccessRule> | null;
	updateTime?: string | null;
	/** Whether new customer-data resources for this account must be CMEK-encrypted. Readable by the account, but only a Fireworks superuser can change it (the write path gates this explicitly). Enabling requires a READY primary ExternalKey. */
	cmekRequired?: boolean | null;
	/** Restricts serving to one geography when set. An absent value leaves the account unrestricted. */
	residency?: FireworksGatewayGatewayMultiRegion | null;
	/** Zero Data Retention policy for the account. When absent, ZDR is not enforced. Independent of model access permissions and CMEK. */
	zeroDataRetention?: FireworksGatewayPolicySettingsZeroDataRetentionPolicy | null;
	/** How long trace request and response content is kept after each trace starts: a whole number of days from 1 to 90. Unset means 90 days, and responses report the effective value. Trace metadata is kept regardless. */
	traceContentRetention?: string | null;
	/** Public IPv4 or IPv6 addresses and CIDR ranges the account's API keys may be used from. Empty means the allowlist is off. Saved in canonical CIDR form, deduplicated, in the order given; a single address is saved as a /32 or /128. Changes only when named in the update mask. */
	ipAllowlist?: Array<string> | null;
	/** When true, third-party models are disabled unless a rule enables them. False, the zero value, keeps today's enabled-by-default behavior. */
	thirdPartyModelsDisabledByDefault?: boolean | null;
	/** Per-model overrides, keyed by `model_id` from `ListThirdPartyModels`. Unlisted models follow third_party_models_disabled_by_default. Writes do not check the catalog, so a rule is kept when its model is delisted. */
	thirdPartyModelRules?: Array<FireworksGatewayPolicySettingsThirdPartyModelAccessRule> | null;
};

/** Scheduling purpose for training jobs and deployments. */
export type FireworksGatewayGatewayPurpose = string;

/** - SERVICE_TIER: Groups costs by the requested service tier as recorded on the usage. Use MODEL_TIER to group by the serving capability tier used to price model usage. - JOB_ID: Training dimensions, valid only for TRAINING queries. */
export type FireworksGatewayGatewayQueryUsageCostsRequestDimension = string;

export type FireworksGatewayGatewayQueryUsageCostsResponse = {
	/** Cost rows for the requested dimensions. A successful response contains at most 10,100 rows and is limited to 4 MiB. */
	rows?: Array<FireworksGatewayGatewayUsageCostRow> | null;
	/** Opaque token for the next page. Empty when no additional page is available. */
	nextPageToken?: string | null;
	/** Subtotal for the complete query. */
	subtotal?: FireworksGatewayTypeMoney | null;
	/** Time when this result was evaluated. */
	evaluationTime?: string | null;
	/** Whether the result may omit usage without a user ID. INCOMPLETE means the query filters by user, so historical unattributed usage may be excluded. The amount excluded is unknown. */
	attributionCompleteness?: FireworksGatewayQueryUsageCostsResponseAttributionCompleteness | null;
};

export type FireworksGatewayGatewayQuota = {
	name?: string | null;
	/** The value of the quota being enforced. This may be lower than the max_value if the user manually lowers it. */
	value?: string | null;
	/** The maximum approved value. */
	maxValue?: string | null;
	/** The usage of the quota. */
	usage?: number | null;
	/** The update time for the quota. */
	updateTime?: string | null;
};

export type FireworksGatewayGatewayRegion = string;

/** Loss method + hyperparameters for reinforcement-learning-style fine-tuning (e.g. RFT / RL trainers). For preference jobs (DPO API), the default loss method is GRPO when METHOD_UNSPECIFIED. */
export type FireworksGatewayGatewayReinforcementLearningLossConfig = {
	method?: FireworksGatewayReinforcementLearningLossConfigMethod | null;
	/** KL coefficient (beta) override for GRPO-like methods. If unset, the trainer default is used. */
	klBeta?: number | null;
	/** DPO-specific configuration. Intended for METHOD=DPO. */
	dpo?: FireworksGatewayGatewayDpoConfig | null;
	/** ORPO-specific configuration. Intended for METHOD=ORPO. */
	orpo?: FireworksGatewayGatewayOrpoConfig | null;
};

export type FireworksGatewayGatewayReplicaStats = {
	/** Number of replicas waiting to be scheduled to a node. */
	pendingSchedulingReplicaCount?: number | null;
	/** Number of replicas downloading model weights. */
	downloadingModelReplicaCount?: number | null;
	/** Number of replicas initializing the model server. */
	initializingReplicaCount?: number | null;
	/** Number of replicas that are ready and serving traffic. */
	readyReplicaCount?: number | null;
	revocableReplicaCount?: number | null;
	/** The effective number of replicas currently serving traffic, including fractional progress toward a replica that is not yet fully ready. Equals ready_replica_count when no replica is partially ready. */
	effectiveReplicaCount?: number | null;
};

export type FireworksGatewayGatewayReservation = {
	/** The resource name of the reservation, e.g. "accounts/my-account/reservations/abcdef". */
	name?: string | null;
	/** Human-readable display name of the reservation. e.g. "My Reservation" Must be fewer than 64 characters long. */
	displayName?: string | null;
	/** Description of the reservation. */
	description?: string | null;
	/** The creation time of the reservation. */
	createTime?: string | null;
	/** The email address of the user who created this reservation. */
	createdBy?: string | null;
	/** The region for this reservation. */
	region?: FireworksGatewayGatewayRegion | null;
	/** The multi-region for this reservation. */
	multiRegion?: FireworksGatewayGatewayMultiRegion | null;
	/** The type of accelerator for this reservation. */
	acceleratorType?: FireworksGatewayGatewayAcceleratorType | null;
	/** The number of accelerators reserved. */
	reservedCount?: number | null;
	/** The timestamp at which the reservation starts (inclusive). */
	startTime?: string | null;
	/** The timestamp at which the reservation ends (exclusive). */
	endTime?: string | null;
	/** The update time for the reservation. */
	updateTime?: string | null;
	state?: FireworksGatewayGatewayReservationState | null;
	/** Reserved for future use. Currently has no effect. */
	targetedConsumption?: boolean | null;
};

/** The lifecycle state of the reservation. - ACTIVE: The reservation's capacity is available. - EXPIRED: The reservation has ended. - DELETING: The reservation is being deleted. - DELETED: The reservation has been deleted. - UPDATING: The reservation's capacity is being provisioned or updated. */
export type FireworksGatewayGatewayReservationState = string;

/** Frozen targets for a trained Model. Each training run publishes a new Model. Its producing job and base model use the existing Model.fine_tuning_job and Model.peft_details fields. */
export type FireworksGatewayGatewayRewardModelDetails = {
	/** Signal and criterion copied from the producing reward-model training job's config.targets. This uses the same target type as the job input. */
	targets?: Array<FireworksGatewayGatewayRewardTrainingTarget> | null;
};

/** Selects existing session-attached Signals by producer and field name across the selected sessions. Trace-attached observations are ineligible. */
export type FireworksGatewayGatewayRewardRawSignalSource = {
	/** Logical producer of the signal. */
	source?: string | null;
	/** Exact business field name emitted by the producer. */
	signalName?: string | null;
};

/** A criterion-conditioned target labeled by a session Signal's int_value or finite double_value, including fractional, zero and negative values. Labels retain their source scale, with larger values meaning better outcomes. */
export type FireworksGatewayGatewayRewardTrainingTarget = {
	/** Natural-language scoring criterion supplied to the judge. The exact text is frozen with the job and published target; changing it requires a new training job and Model. */
	criterion?: string | null;
	/** Signal whose unmodified numeric values label retained trajectories and turns. Its source/name pair identifies the target; missing labels are excluded. */
	rawSignal?: FireworksGatewayGatewayRewardRawSignalSource | null;
};

export type FireworksGatewayGatewayRlorTrainerJob = {
	name?: string | null;
	displayName?: string | null;
	createTime?: string | null;
	completedTime?: string | null;
	/** The name of the dataset used for training. */
	dataset?: string | null;
	/** The name of a separate dataset to use for evaluation. */
	evaluationDataset?: string | null;
	/** Whether to auto-carve the dataset for eval. */
	evalAutoCarveout?: boolean | null;
	state?: FireworksGatewayGatewayJobState | null;
	status?: FireworksGatewayGatewayStatus | null;
	/** The email address of the user who initiated this fine-tuning job. */
	createdBy?: string | null;
	/** Common training configurations. */
	trainingConfig?: FireworksGatewayGatewayBaseTrainingConfig | null;
	/** A list of reward metrics to use for training in format of "<reward_name>=<weight>". */
	rewardWeights?: Array<string> | null;
	/** The Weights & Biases team/user account for logging training progress. */
	wandbConfig?: FireworksGatewayGatewayWandbConfig | null;
	/** The AWS configuration for S3 dataset access. */
	awsS3Config?: FireworksGatewayGatewayAwsS3Config | null;
	/** The Azure configuration for Azure Blob Storage dataset access. */
	azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfig | null;
	/** Job progress. */
	jobProgress?: FireworksGatewayGatewayJobProgress | null;
	keepAlive?: boolean | null;
	/** Rollout deployment name associated with this RLOR trainer job. This is optional. If not set, trainer will not trigger weight sync to rollout engine. */
	rolloutDeploymentName?: string | null;
	/** Reinforcement learning loss method + hyperparameters for the underlying trainer. */
	lossConfig?: FireworksGatewayGatewayReinforcementLearningLossConfig | null;
	/** The number of nodes to use for the fine-tuning job. If not specified, the default is 1. */
	nodeCount?: number | null;
	/** Accelerator seconds used by the job, keyed by accelerator type (e.g., "NVIDIA_H100_80GB"). Updated periodically. */
	acceleratorSeconds?: Record<string, string> | null;
	serviceMode?: boolean | null;
	/** The deployment ID used for hot loading. When set, checkpoints are saved to this deployment's hot load bucket, enabling weight swaps on inference. Only valid for service-mode or keep-alive jobs. */
	hotLoadDeploymentId?: string | null;
	/** Scheduling purpose for this job. */
	purpose?: FireworksGatewayGatewayPurpose | null;
	/** When true, run the trainer in forward-only mode (no backward/optimizer). Used for reference models in GRPO that only need forward passes. */
	forwardOnly?: boolean | null;
	/** For managed service use only. Users do not need to set this field. */
	managedBy?: string | null;
	/** Data-parallel replica count for service-mode trainers. When unset or 0, defaults to 1. Values greater than 1 launch replicated HSDP training. */
	trainerReplicaCount?: number | null;
	/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
	useReservation?: boolean | null;
	/** Trainer inactivity timeout. The trainer reports tracked activity, including trainer API operations and active-session heartbeats. If no tracked activity is observed for this duration, the trainer is automatically stopped. When unset or 0, defaults to 60 minutes. Values above 3 hours are rejected. */
	inactivityTimeout?: string | null;
	/** Disable trainer inactivity cleanup. Only supported for trainers created under the fireworks account. Existing trainers may still return this value. */
	disableInactivityCleanup?: boolean | null;
	/** CMEK encryption state (authoritative, stamped at creation). */
	encryptionState?: FireworksGatewayGatewayEncryptionState | null;
	/** The resolved training shape version selected at creation time. Empty for legacy and non-service-mode jobs that did not resolve a training shape. */
	trainingShapeVersion?: string | null;
	/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
	reservationTarget?: string | null;
};

export type FireworksGatewayGatewayRouter = {
	name?: string | null;
	displayName?: string | null;
	createTime?: string | null;
	createdBy?: string | null;
	/** The state of the router. */
	state?: FireworksGatewayGatewayRouterState | null;
	status?: FireworksGatewayGatewayStatus | null;
	/** The deployment names to be covered by the router. */
	deployments?: Array<string> | null;
	/** The model name to route requests to. model is only applicable to single-region deployments. For multi-region deployments, model must be empty. */
	model?: string | null;
	weightedRandom?: FireworksGatewayGatewayWeightedRandomStrategy | null;
	evenLoad?: FireworksGatewayGatewayEvenLoadStrategy | null;
	aliases?: Array<string> | null;
	/** auto_generated indicates this router was generated by the system for a deployment. Auto-generated routers cannot be updated or deleted by the user. */
	autoGenerated?: boolean | null;
	/** True if the router is public (any account can query the underlying workload), false if the router is private (only the account that owns the router can query the underlying workload). */
	public?: boolean | null;
};

/** - CREATING: The router is being created. - READY: The router is ready for access. - UPDATING: There are in-progress updates happening with the router. - DELETING: The router is being deleted. */
export type FireworksGatewayGatewayRouterState = string;

export type FireworksGatewayGatewaySKUInfo = {
	sku?: string | null;
	amount?: FireworksGatewayTypeMoney | null;
	unit?: string | null;
	/** Stable ID of the billing price this entry reads, the same for every surface that reports the price. Changes when the price changes. Empty where a surface does not identify prices. */
	skuId?: string | null;
};

export type FireworksGatewayGatewayScalingSchedule = {
	/** Minimum number of replicas guaranteed when this schedule is active. When multiple schedules overlap, the effective minimum is the highest min_replica_count across all active schedules ("max wins"). Must be >= 0 and <= the deployment's max_replica_count. */
	minReplicaCount?: number | null;
	/** Cron expression defining when this schedule's window starts. Standard 5-field cron format: minute hour day-of-month month day-of-week. Examples: "0 8 * * Mon-Fri" (8am weekdays), "0 0 1 * *" (midnight on 1st of month). */
	schedule?: string | null;
	/** Duration that the schedule remains active after the cron trigger. Must be between 300 seconds (5 minutes) and 604,800 seconds (7 days), and use whole-second precision. Schedules needing longer windows should raise the deployment's base min_replica_count instead. Example: "36000s" = 10 hours… */
	duration?: string | null;
	/** IANA timezone for the cron expression. e.g., "America/New_York", "Europe/London", "UTC". Required because cron expressions without a timezone are ambiguous. DST transitions are handled automatically. */
	timezone?: string | null;
	/** Human-readable description of the schedule. e.g., "Weekday business hours", "Wednesday peak load". */
	description?: string | null;
	/** If true, this schedule is temporarily disabled without being deleted. Useful for holidays or temporary schedule changes. */
	disabled?: boolean | null;
};

export type FireworksGatewayGatewaySecret = {
	name?: string | null;
	keyName?: string | null;
	/** The secret value. This field is INPUT_ONLY and will not be returned in GET or LIST responses for security reasons. The value is only accepted when creating or updating secrets. */
	value?: string | null;
};

/** ServerlessMode is one way a serverless base model can be invoked — standard serverless (default), Priority, Fast, or Spot — together with the invocation recipe customers must use for it. It is a child resource of the base Model: the {ServerlessModeId} segment encodes the mode and inference geo… */
export type FireworksGatewayGatewayServerlessMode = {
	/** The resource name, e.g. accounts/fireworks/models/kimi-k2p6/serverlessModes/fast. {AccountId} must be a serverless account (fireworks, ...); {ModelId} is the base model's id; {ServerlessModeId} encodes the mode and optional non-global inference geo (for example priority--us). */
	name?: string | null;
	/** Invocation recipe: the value to pass as "model" in inference requests. Empty means use the base model id. May reference a DIFFERENT resource than the base model — a model OR a router, e.g. accounts/fireworks/routers/kimi-k2p6-fast for fast. */
	usageIdentifier?: string | null;
	/** Invocation recipe: the service_tier request-body flag layered on top of the model id (e.g. "priority"). Priority sets it; Spot may set "spot". */
	serviceTier?: string | null;
	/** Per-path token pricing, sourced live from Orb on the read path. Reuses the same SKUInfo type as Model.sku_infos (e.g. "LLM input tokens (uncached)", "LLM input tokens (cached)", "LLM output tokens"; google.type.Money at unit="1M tokens"). Resolved per tier (DEFAULT/PRIORITY/FAST/...). Empty on… */
	skuInfos?: Array<FireworksGatewayGatewaySKUInfo> | null;
	/** Billing tier of the prices in sku_infos, such as "GLM 5.2 (Fast)". This is the tier of the listed price, not a usage join key: requests above a long-context input threshold can bill under another tier. Join QueryUsageCostReport rows to ListModelPrices on the row's model_tier and sku_id within… */
	modelTier?: string | null;
	/** Curated use-case tags driving discovery filters (e.g. "coding"). */
	useCases?: Array<string> | null;
	/** The user who last mutated this mode (audit). */
	updatedBy?: string | null;
	createTime?: string | null;
	updateTime?: string | null;
	/** Alternate invocation ids for this mode. Populated on the catalog read path from the public fireworks router backing the mode. */
	aliases?: Array<string> | null;
	/** The inference geo this mode is served in, with the same values as the inference_geo request parameter: "global" (the default, omitted from legacy resource-name segments) or "us". */
	inferenceGeo?: string | null;
};

export type FireworksGatewayGatewaySplitted = {
	sourceDatasetId?: string | null;
};

export type FireworksGatewayGatewayStatus = {
	/** The status code. */
	code?: FireworksGatewayGatewayCode | null;
	/** A developer-facing error message in English. */
	message?: string | null;
};

export type FireworksGatewayGatewaySupervisedFineTuningJob = {
	name?: string | null;
	displayName?: string | null;
	createTime?: string | null;
	completedTime?: string | null;
	/** The name of the dataset used for training. */
	dataset?: string | null;
	/** The AWS configuration for S3 dataset access. */
	awsS3Config?: FireworksGatewayGatewayAwsS3Config | null;
	/** The Azure configuration for Azure Blob Storage dataset access. */
	azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfig | null;
	state?: FireworksGatewayGatewayJobState | null;
	/** When the job entered each state, oldest first. A new entry is appended only when the state changes. Jobs created before this field existed have an empty list; missing entries mean the time is unknown. */
	stateTimestamps?: Array<FireworksGatewayGatewayJobStateTimestamp> | null;
	status?: FireworksGatewayGatewayStatus | null;
	/** The email address of the user who initiated this fine-tuning job. */
	createdBy?: string | null;
	/** The model ID to be assigned to the resulting fine-tuned model. If not specified, the job ID will be used. */
	outputModel?: string | null;
	/** The name of the base model to be fine-tuned Only one of 'base_model' or 'warm_start_from' should be specified. */
	baseModel?: string | null;
	/** The PEFT addon model in Fireworks format to be fine-tuned from Only one of 'base_model' or 'warm_start_from' should be specified. */
	warmStartFrom?: string | null;
	/** Deprecated: literal Jinja templates are not supported by Training V2. Conversation rendering is selected from the base model's registered renderer configuration instead. */
	jinjaTemplate?: string | null;
	/** Deprecated: early stopping is not supported by managed training. */
	earlyStop?: boolean | null;
	/** The number of epochs to train for. */
	epochs?: number | null;
	/** The learning rate used for training. */
	learningRate?: number | null;
	/** The maximum context length to use with the model. */
	maxContextLength?: number | null;
	/** The rank of the LoRA layers. */
	loraRank?: number | null;
	/** Whether to add vision-encoder LoRA adapters to the default text targets. Defaults to false. Requires LoRA training and an approved, validated training shape. Unsupported shapes are rejected. */
	tuneVisionEncoder?: boolean | null;
	/** LoRA alpha scaling factor. If not specified (or 0), defaults to 32. */
	loraAlpha?: number | null;
	/** The Weights & Biases team/user account for logging training progress. */
	wandbConfig?: FireworksGatewayGatewayWandbConfig | null;
	/** The name of a separate dataset to use for evaluation. */
	evaluationDataset?: string | null;
	/** Whether to run the fine-tuning job in turbo mode. */
	isTurbo?: boolean | null;
	/** Whether to auto-carve the dataset for eval. */
	evalAutoCarveout?: boolean | null;
	/** Save paired base-model and trained-model answers on held-out data, without automatic scoring. Requires serverless SFT and text-only prompts. */
	generationEval?: boolean | null;
	/** Signed URL for paired answers and evaluation status (including failures). */
	generationEvalSignedUrl?: string | null;
	/** The update time for the supervised fine-tuning job. */
	updateTime?: string | null;
	/** Deprecated: legacy V1 token budget. Training V2 batches by samples via batch_size_samples. */
	batchSize?: number | null;
	/** Deprecated: MTP is no longer supported by managed training. This field is retained for API wire compatibility only. */
	mtpEnabled?: boolean | null;
	/** Deprecated: see mtp_enabled. */
	mtpNumDraftTokens?: number | null;
	/** Deprecated: see mtp_enabled. */
	mtpFreezeBaseModel?: boolean | null;
	/** Job progress. */
	jobProgress?: FireworksGatewayGatewayJobProgress | null;
	metricsFileSignedUrl?: string | null;
	/** The signed URL for the trainer logs file (stdout/stderr). Only populated if the account has trainer log reading enabled. */
	trainerLogsSignedUrl?: string | null;
	/** The signed URL for orchestrator-rendered token IDs and loss masks. */
	renderSamplesSignedUrl?: string | null;
	/** Deprecated: legacy V1 gradient accumulation. Training V2 batches by samples via batch_size_samples and rejects this field when set. */
	gradientAccumulationSteps?: number | null;
	learningRateWarmupSteps?: number | null;
	/** The learning-rate schedule (constant/linear/cosine + per-type knobs). When unset, the trainer uses the legacy constant schedule. */
	lrScheduler?: FireworksGatewayGatewayLearningRateScheduler | null;
	/** The number of samples per gradient batch. */
	batchSizeSamples?: number | null;
	/** The estimated cost of the job. */
	estimatedCost?: FireworksGatewayTypeMoney | null;
	/** Weight decay (L2 regularization) for optimizer. */
	optimizerWeightDecay?: number | null;
	/** Scheduling purpose for this job. */
	purpose?: FireworksGatewayGatewayPurpose | null;
	/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
	useReservation?: boolean | null;
	/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
	reservationTarget?: string | null;
	/** Controls whether assistant thinking traces from earlier turns remain in later training contexts. This does not enable or disable thinking generation. When unspecified, the registered model's default renderer (or the existing renderer fallback for an unregistered model) is used. */
	thinkingTraceHistoryMode?: FireworksGatewayGatewayThinkingTraceHistoryMode | null;
	/** Curated renderer Hugging Face repo ID used by Training V2 to select the concrete chat renderer for this job. This is selected from Fireworks' supported renderer list, for example "meta-llama/Llama-3.1-8B-Instruct". It is only used for renderer selection; tokenizer loading still uses the managed… */
	rendererHuggingFaceRepoId?: string | null;
	/** CMEK encryption state (authoritative, stamped at creation). */
	encryptionState?: FireworksGatewayGatewayEncryptionState | null;
	/** Step interval for promotable sampler checkpoints. A positive value enables periodic sampler checkpoints at this cadence. When unset or set to 0, no intermediate sampler checkpoints are saved. Resumable DCP checkpoints use a separate server-managed cadence. */
	samplerCheckpointSaveIntervalSteps?: number | null;
};

export type FireworksGatewayGatewayTEFTDetails = Record<
	string,
	FireworksJsonValue
>;

/** Controls whether assistant thinking traces from earlier user turns remain in later training contexts. This is independent from whether the model emits thinking traces. - THINKING_TRACE_HISTORY_MODE_UNSPECIFIED: Use the registered model's default renderer. For models without a registered… */
export type FireworksGatewayGatewayThinkingTraceHistoryMode = string;

/** Structured parallelism/sharding profile used by trainer launches. */
export type FireworksGatewayGatewayTrainerShardingScheme = {
	/** Tensor-parallel degree. 0 means unspecified (server defaults to 1). */
	tensorParallelism?: number | null;
	/** Pipeline-parallel degree. 0 means unspecified (server defaults to 1). */
	pipelineParallelism?: number | null;
	/** Context-parallel degree. 0 means unspecified (server defaults to 1). */
	contextParallelism?: number | null;
	/** Expert-parallel degree. 0 means unspecified (server defaults to 1). */
	expertParallelism?: number | null;
	/** Whether sequence parallelism should be enabled. */
	sequenceParallelism?: boolean | null;
};

/** Kind of training job recorded on a training billing event. - TRAINING_JOB_TYPE_SFT: Supervised fine-tuning. - TRAINING_JOB_TYPE_DPO: Direct preference optimization. - TRAINING_JOB_TYPE_ORPO: Odds-ratio preference optimization. - TRAINING_JOB_TYPE_RFT: Reinforcement fine-tuning, such as GRPO. -… */
export type FireworksGatewayGatewayTrainingJobType = string;

/** Training product offering. A training price belongs to exactly one offering, derived from its billable metric. - DEDICATED_TRAINING: GPU-hour billed training: Training API trainers and GPU-billed reinforcement fine-tuning. - SERVERLESS_TRAINING: Token-billed serverless training sessions. -… */
export type FireworksGatewayGatewayTrainingOffering = string;

export type FireworksGatewayGatewayTransformed = {
	sourceDatasetId?: string | null;
	originalFormat?: FireworksGatewayDatasetFormat | null;
};

export type FireworksGatewayGatewayUploadValidation = {
	/** Problems that didn't fail the validation, such as files that were removed because they can carry executable code. Empty when there were none. */
	warnings?: Array<string> | null;
};

/** Line items for a single time bucket. The bucket size matches the request's granularity (one day for DAILY, the only granularity supported today; coarser buckets such as monthly may be added later). */
export type FireworksGatewayGatewayUsageBucket = {
	/** Start of the bucket. */
	startTime?: string | null;
	/** End of the bucket. */
	endTime?: string | null;
	lineItems?: Array<FireworksGatewayGatewayLineItem> | null;
};

/** Grouping values for one usage cost row. Fields not requested in group_by are left empty. */
export type FireworksGatewayGatewayUsageCostDimensions = {
	/** Start of the UTC HOUR or DAY bucket intersected with the requested range. The first bucket may start at the request's start_time. */
	startTime?: string | null;
	/** Canonical model resource name. */
	model?: string | null;
	/** User resource name. */
	user?: string | null;
	/** Stable API key ID. */
	apiKeyId?: string | null;
	/** Requested dimensions that were absent from the billing event. More than one dimension may be absent when the query groups by two dimensions. */
	unattributedDimensions?: Array<FireworksGatewayGatewayQueryUsageCostsRequestDimension> | null;
	/** Whether a populated billing model could not be mapped to a public model. The internal model value is not exposed. */
	unknownModel?: boolean | null;
	/** Serving capability tier used to price model usage, such as "GLM 5.2 (Fast)". */
	modelTier?: string | null;
	/** Friendly API-key name from Unkey. Empty when the name is unavailable. The stable API key ID remains the grouping identity. */
	apiKeyDisplayName?: string | null;
	/** Service tier the request asked for, as recorded on the usage. */
	serviceTier?: string | null;
	/** Training job ID, such as a supervised fine-tuning or trainer job ID. Serverless training sessions have no job ID, so a JOB_ID breakdown lists their usage with JOB_ID in unattributed_dimensions; group by TRAINING_SESSION for per-session serverless training spend. */
	jobId?: string | null;
	/** Serverless training session ID. Managed training jobs have no session ID, so a TRAINING_SESSION breakdown lists their usage with TRAINING_SESSION in unattributed_dimensions. */
	trainingSessionId?: string | null;
	/** Kind of training job. */
	jobType?: FireworksGatewayGatewayTrainingJobType | null;
	/** Offering of the price that billed this usage. */
	offering?: FireworksGatewayGatewayTrainingOffering | null;
};

/** One row in a usage cost query. */
export type FireworksGatewayGatewayUsageCostRow = {
	dimensions?: FireworksGatewayGatewayUsageCostDimensions | null;
	/** Usage priced with the applicable subscription prices. This excludes fixed fees and invoice-level discounts, minimums, credits, and taxes. */
	subtotal?: FireworksGatewayTypeMoney | null;
};

export type FireworksGatewayGatewayUser = {
	name?: string | null;
	/** Human-readable display name of the user. e.g. "Alice" Must be fewer than 64 characters long. */
	displayName?: string | null;
	serviceAccount?: boolean | null;
	/** The creation time of the user. */
	createTime?: string | null;
	/** The user's role: admin, user, contributor, inference-user, or custom. When set to "custom", the user's permissions are governed by permission_preset. */
	role?: string | null;
	/** The user's email address. */
	email?: string | null;
	/** The state of the user. */
	state?: FireworksGatewayGatewayUserState | null;
	/** Contains information about the user status. */
	status?: FireworksGatewayGatewayStatus | null;
	/** The update time for the user. */
	updateTime?: string | null;
	/** The permission preset for this user. Only valid when role is "custom". */
	permissionPreset?: string | null;
};

export type FireworksGatewayGatewayUserState = string;

export type FireworksGatewayGatewayUserUploaded = Record<
	string,
	FireworksJsonValue
>;

export type FireworksGatewayGatewayValidateModelUploadResponse = {
	warnings?: Array<string> | null;
};

/** WandbConfig is the configuration for the Weights & Biases (wandb) logging which will be used by a training job. */
export type FireworksGatewayGatewayWandbConfig = {
	/** Whether to enable wandb logging. */
	enabled?: boolean | null;
	/** The API key for the wandb service. */
	apiKey?: string | null;
	/** The project name for the wandb service. */
	project?: string | null;
	/** The entity name for the wandb service. */
	entity?: string | null;
	/** The run ID for the wandb service. */
	runId?: string | null;
	/** The URL for the wandb service. */
	url?: string | null;
};

/** Use replica count as weight. */
export type FireworksGatewayGatewayWeightedRandomStrategy = Record<
	string,
	FireworksJsonValue
>;

/** * A full date, with non-zero year, month, and day values * A month and day value, with a zero year, such as an anniversary * A year on its own, with zero month and day values * A year and month value, with a zero day, such as a credit card expiration date Related types are… */
export type FireworksGatewayTypeDate = {
	/** Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year. */
	year?: number | null;
	/** Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day. */
	month?: number | null;
	/** Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant. */
	day?: number | null;
};

/** Represents an amount of money with its currency type. */
export type FireworksGatewayTypeMoney = {
	/** The three-letter currency code defined in ISO 4217. */
	currencyCode?: string | null;
	/** The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar. */
	units?: string | null;
	/** Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For… */
	nanos?: number | null;
};

export type FireworksRerankDocumentsCreateRerankResponse = {
	/** The object type, which is always "list". */
	object?: string | null;
	/** The name of the model used for reranking. */
	model?: string | null;
	/** The list of reranked documents, ordered by relevance score (highest first). */
	data?: Array<FireworksRerankDocumentsRerankResult> | null;
	/** The usage information for the request. */
	usage?: {
		/** The number of tokens used by the prompt. */
		prompt_tokens?: number | null;
		/** The total number of tokens used by the request. */
		total_tokens?: number | null;
	} | null;
};

/** Represents a reranked document result. */
export type FireworksRerankDocumentsRerankResult = {
	/** The original index of the document in the input array. */
	index?: number | null;
	/** The relevance score between 0 and 1, with higher scores indicating greater relevance. */
	relevance_score?: number | null;
	/** The document text. Only included if return_documents is true. */
	document?: string | null;
};

/** Response model for deleting a response. */
export type FireworksResponsesDeleteResponse = {
	/** Confirmation message */
	message?: string | null;
};

/** Represents a message in a conversation. */
export type FireworksResponsesMessage = {
	/** The unique identifier of the message. */
	id?: string | null;
	/** The object type, always 'message'. */
	type?: string | null;
	/** The role of the message sender. Can be 'user', 'assistant', or 'system'. */
	role?: string | null;
	/** An array of content parts that make up the message. Each part has a type and associated data. */
	content?: Array<FireworksResponsesMessageContent> | null;
	/** The status of the message. Can be 'in_progress' or 'completed'. */
	status?: string | null;
};

/** Represents a piece of content within a message. */
export type FireworksResponsesMessageContent = {
	/** The type of the content part. Can be 'input_text', 'output_text', 'image', etc. */
	type?: string | null;
	/** The text content, if applicable. */
	text?: string | null;
};

/** Represents a response object returned from the API. A response includes the model output, token usage, configuration parameters, and metadata about the conversation state. */
export type FireworksResponsesResponse = {
	/** The unique identifier of the response. Will be None if store=False. */
	id?: string | null;
	/** The object type, which is always 'response'. */
	object?: string | null;
	/** The Unix timestamp (in seconds) when the response was created. */
	created_at?: number | null;
	/** The status of the response. Can be 'completed', 'in_progress', 'incomplete', 'failed', or 'cancelled'. */
	status?: string | null;
	/** The model used to generate the response (e.g., `accounts/<ACCOUNT_ID>/models/<MODEL_ID>`). */
	model?: string | null;
	/** An array of output items produced by the model. Can contain messages, tool calls, and tool outputs. */
	output?: Array<
		| FireworksResponsesMessage
		| FireworksResponsesToolCall
		| FireworksResponsesToolOutput
	> | null;
	/** The ID of the previous response in the conversation, if this response continues a conversation. */
	previous_response_id?: string | null;
	/** Token usage information for the request. Contains 'prompt_tokens', 'completion_tokens', and 'total_tokens'. */
	usage?: Record<string, FireworksJsonValue> | null;
	/** Error information if the response failed. Contains 'type', 'code', and 'message' fields. */
	error?: Record<string, FireworksJsonValue> | null;
	/** Details about why the response is incomplete, if status is 'incomplete'. Contains 'reason' field which can be 'max_output_tokens', 'max_tool_calls', or 'content_filter'. */
	incomplete_details?: Record<string, FireworksJsonValue> | null;
	/** System instructions that guide the model's behavior. Similar to a system message. */
	instructions?: string | null;
	/** The maximum number of tokens that can be generated in the response. Must be at least 1. */
	max_output_tokens?: number | null;
	/** The maximum number of tool calls allowed in a single response. Must be at least 1. */
	max_tool_calls?: number | null;
	/** Whether to enable parallel function calling during tool use. Default is True. */
	parallel_tool_calls?: boolean | null;
	/** Reasoning output from the model, if reasoning is enabled. Contains 'content' and 'type' fields. */
	reasoning?: Record<string, FireworksJsonValue> | null;
	/** Whether to store this response for future retrieval. If False, the response will not be persisted and previous_response_id cannot reference it. Default is True. */
	store?: boolean | null;
	/** The sampling temperature to use, between 0 and 2. Higher values like 0.8 make output more random, while lower values like 0.2 make it more focused and deterministic. Default is 1.0. */
	temperature?: number | null;
	/** Text generation configuration parameters, if applicable. */
	text?: Record<string, FireworksJsonValue> | null;
	/** Controls which (if any) tool the model should use. Can be 'none', 'auto', 'required', or an object specifying a particular tool. Default is 'auto'. */
	tool_choice?: (string | Record<string, FireworksJsonValue>) | null;
	/** A list of tools the model may call. Each tool is defined with a type and function specification following the OpenAI tool format. Supports 'function', 'mcp', 'sse', and 'python' tool types. */
	tools?: Array<Record<string, FireworksJsonValue>> | null;
	/** An alternative to temperature sampling, called nucleus sampling, where the model considers the results of tokens with top_p probability mass. So 0.1 means only tokens comprising the top 10% probability mass are considered. Default is 1.0. */
	top_p?: number | null;
	/** The truncation strategy to use for the context. Can be 'auto' or 'disabled'. Default is 'disabled'. */
	truncation?: string | null;
	/** A unique identifier representing your end-user, which can help Fireworks to monitor and detect abuse. */
	user?: string | null;
	/** Set of up to 16 key-value pairs that can be attached to the response. Useful for storing additional information about the response in a structured format. */
	metadata?: Record<string, FireworksJsonValue> | null;
};

/** Response model for listing responses. Returned from the GET /v1/responses endpoint. Provides a paginated list of response objects with cursor-based pagination support. */
export type FireworksResponsesResponseList = {
	/** The object type, which is always 'list'. */
	object?: string | null;
	/** An array of response objects, sorted by creation time in descending order (most recent first). */
	data?: Array<FireworksResponsesResponse> | null;
	/** Indicates whether there are more responses available beyond this page. If true, use the 'last_id' value as the 'after' cursor to fetch the next page. */
	has_more?: boolean | null;
	/** The ID of the first response in the current page. Used for pagination. */
	first_id?: string | null;
	/** The ID of the last response in the current page. Use this as the 'after' cursor to fetch the next page if has_more is true. */
	last_id?: string | null;
};

/** Represents a tool call made by the model. */
export type FireworksResponsesToolCall = {
	/** The unique identifier of the tool call. */
	id?: string | null;
	/** The type of tool call. Can be 'function_call' or 'mcp_call'. */
	type?: string | null;
	/** The call ID for function calls, used to match with function_call_output. */
	call_id?: string | null;
	/** The name of the function to call (for function_call type). */
	name?: string | null;
	/** The arguments for the function call as a JSON string (for function_call type). */
	arguments?: string | null;
	/** The status of the tool call. Can be 'in_progress', 'completed', or 'incomplete'. */
	status?: string | null;
	/** The function definition for function tool calls. Contains 'name' and 'arguments' keys. Deprecated for function_call type. */
	function?: Record<string, FireworksJsonValue> | null;
	/** The MCP (Model Context Protocol) tool call definition for MCP tool calls. */
	mcp?: Record<string, FireworksJsonValue> | null;
};

/** Represents the output/result of a tool call. */
export type FireworksResponsesToolOutput = {
	/** The object type, always 'tool_output'. */
	type?: string | null;
	/** The ID of the tool call that this output corresponds to. */
	tool_call_id?: string | null;
	/** The output content from the tool execution. */
	output?: string | null;
};

export type FireworksOperationInputs = {
	'accelerators.getUsage': {
		/** The Account Id */
		account_id: string;
	};
	'accounts.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'accounts.list': {
		/** The maximum number of accounts to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListAccounts call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListAccounts must match the call that provided the page token. */
		pageToken?: string;
		/** Only accounts satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** Not supported. Accounts will be returned ordered by `name`. */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
	};
	'auditLogs.list': {
		/** Start time of the audit logs to retrieve. If unspecified, the default is 30 days before now. */
		startTime?: string;
		/** End time of the audit logs to retrieve. If unspecified, the default is the current time. */
		endTime?: string;
		/** Optional. Filter audit logs for user email associated with the account. */
		email?: string;
		/** The maximum number of audit logs to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 10. */
		pageSize?: number;
		/** A page token, received from a previous ListAuditLogs call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListAuditLogs must match the call that provided the page token, except that `version` may be left at VERSION_UNSPECIFIED when continuing a V2… */
		pageToken?: string;
		/** Unused but required to use existing ListRequest functionality. */
		filter?: string;
		/** Unused but required to use existing ListRequest functionality. */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The audit log version to read. Defaults to VERSION_UNSPECIFIED. Any other value is rejected with INVALID_ARGUMENT. A page_token can only be used with the version that issued it, except that VERSION_UNSPECIFIED continues a V2 read; a mismatch is rejected with INVALID_ARGUMENT. -… */
		version?: 'VERSION_UNSPECIFIED' | 'V1' | 'V2';
		/** The Account Id */
		account_id: string;
	};
	'batchInferenceJobs.create': {
		/** ID of the batch inference job. */
		batchInferenceJobId?: string;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** The name of the model to use for inference. This is required, except when continued_from_job_name is specified. */
		model?: string;
		/** The name of the dataset used for inference. This is required, except when continued_from_job_name is specified. */
		inputDatasetId?: string;
		/** The name of the dataset used for storing the results. This will also contain the error file. */
		outputDatasetId?: string;
		/** Optional job-level system prompt. When set, it is injected as a leading system message into every input row that does NOT already begin with a system message (a row's own leading system message takes precedence). This lets callers avoid repeating a large, static system prompt on every row of the… */
		systemPrompt?: string;
		/** Parameters controlling the inference process. */
		inferenceParameters?: FireworksGatewayGatewayBatchInferenceJobInferenceParametersInput;
		inferenceEndpoint?: FireworksGatewayBatchInferenceJobInferenceEndpointInput;
		/** The precision with which the model should be served. If PRECISION_UNSPECIFIED, a default will be chosen based on the model. */
		precision?: FireworksGatewayDeploymentPrecisionInput;
		/** The resource name of the batch inference job that this job continues from. Used for lineage tracking to understand job continuation chains. */
		continuedFromJobName?: string;
		/** The desired geographic region where the batch inference job runs. Set `multi_region` to limit the job to a region group (US, NOT_US, EUROPE, APAC, CANADA, or GLOBAL). If unspecified, the job runs in any supported region. */
		placement?: FireworksGatewayGatewayPlacementInput;
		/** The customer-requested wall-clock run window for the job: how long it may run before it is expired. This is the single public input that controls the job's lifetime. The server bounds it to [12h, 72h]; if unset it defaults to 24h. The resulting concrete deadline is surfaced as expire_time (=… */
		maxJobDuration?: string;
	};
	'batchInferenceJobs.delete': {
		/** The Account Id */
		account_id: string;
		/** The Batch Inference Job Id */
		batch_inference_job_id: string;
	};
	'batchInferenceJobs.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Batch Inference Job Id */
		batch_inference_job_id: string;
	};
	'batchInferenceJobs.list': {
		/** The maximum number of batch inference jobs to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListBatchInferenceJobs call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListBatchInferenceJobs must match the call that provided the page token. */
		pageToken?: string;
		/** Only jobs satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by… */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'billing.getSummary': {
		/** Start time for the billing period. Note: Costs are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. For example, 2025-10-05T07:18:29Z and 2025-10-05T23:59:59Z are treated the same as 2025-10-05T00:00:00Z. */
		startTime: string;
		/** End time for the billing period (exclusive). Note: Costs are aggregated daily. Only the date portion (YYYY-MM-DD) is used; the time portion is ignored. Costs for the end date are NOT included. For example, to get costs for Oct 5 and Oct 6, use: start_time: 2025-10-05T00:00:00Z end_time:… */
		endTime: string;
		/** Requested breakdown granularity. Defaults to UNSPECIFIED (no breakdown). */
		granularity?: 'GRANULARITY_UNSPECIFIED' | 'DAILY';
		/** The Account Id */
		account_id: string;
	};
	'billing.getUsage': {
		/** Costs returned are inclusive of `start_time`. start_time must be before end_time. */
		startTime: string;
		/** Costs returned are exclusive of `end_time`. end_time must not be more than 31 days after start_time. */
		endTime: string;
		/** Usage type to query usage for If not specified, returns all usage types (serverless, dedicated deployments, and training). - USAGE_TYPE_UNSPECIFIED: Default value. When specified (or when usage_type field is not set), returns usage data for all deployment types: serverless requests, dedicated… */
		usageType?:
			| 'USAGE_TYPE_UNSPECIFIED'
			| 'SERVERLESS'
			| 'DEDICATED_DEPLOYMENT'
			| 'TRAINING';
		/** IANA timezone identifier for daily aggregation (e.g., "America/Los_Angeles", "Europe/London"). When specified, the returned data will be aggregated into daily buckets based on this timezone. If not specified or empty, defaults to "UTC". See:… */
		timezone?: string;
		/** Dimensions to group usage by (multiple values allowed; each is a separate GROUP BY column). Serverless: "model_name", "api_key_id", "api_key_name", "user_id", "session_id", "annotations.team", "annotations.project", "annotations.environment". Dedicated: "deployment_name", "accelerator_type", and… */
		groupBy?: Array<string>;
		/** This is a request variable of the map type. The query format is "map_name[key]=value", e.g. If the map name is Age, the key type is string, and the value type is integer, the query parameter is expressed as Age["bob"]=18 */
		filter?: string;
		/** The Account Id */
		account_id: string;
	};
	'billing.queryCosts': {
		/** The Account Id */
		account_id: string;
		/** Inclusive lower bound for usage event timestamps. */
		startTime: string;
		/** Exclusive upper bound for usage event timestamps. */
		endTime: string;
		/** ACCOUNT requires account administrator access. SELF derives the user ID from the authenticated principal. */
		scope: FireworksGatewayGatewayQueryUsageCostsRequestScopeInput;
		/** Dimensions to group by. At most three dimensions may be combined, of which at most two may be non-time. A three-dimension breakdown is served only for an unfiltered ACCOUNT query over at most 32 days. HOUR and DAY are mutually exclusive. SESSION is intentionally filter-only to prevent… */
		groupBy: Array<FireworksGatewayGatewayQueryUsageCostsRequestDimensionInput>;
		/** Optional exact-match filters. All populated fields are ANDed. */
		filter?: FireworksGatewayGatewayUsageCostFilterInput;
		/** For paginated queries, the maximum number of grouped values to return. A page can contain more rows when each value spans multiple time buckets. Zero uses the server default; values above the maximum are clamped. */
		pageSize?: number;
		/** Opaque token from a previous response. Set this to retrieve the next page while keeping all other request fields unchanged. */
		pageToken?: string;
		/** Product whose usage is priced. Unset means SERVERLESS_INFERENCE. */
		product?: FireworksGatewayGatewayQueryUsageCostsRequestProductInput;
	};
	'datasets.delete': {
		/** The Account Id */
		account_id: string;
		/** The Dataset Id */
		dataset_id: string;
	};
	'datasets.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Dataset Id */
		dataset_id: string;
	};
	'datasets.list': {
		/** The maximum number of datasets to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListDatasets call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListDatasets must match the call that provided the page token. */
		pageToken?: string;
		/** Only model satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'deploymentShapes.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** If true, returns the latest version regardless of validation status. By default, returns the latest validated version. */
		skipShapeValidation?: boolean;
		/** The Account Id */
		account_id: string;
		/** The Deployment Shape Id */
		deployment_shape_id: string;
	};
	'deploymentShapes.versions.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Deployment Shape Id */
		deployment_shape_id: string;
		/** The Version Id */
		version_id: string;
	};
	'deploymentShapes.versions.list': {
		/** The maximum number of deployment shape versions to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListDeploymentShapeVersions call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListDeploymentShapeVersions must match the call that provided the page token. */
		pageToken?: string;
		/** Only deployment shape versions satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by… */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Deployment Shape Id */
		deployment_shape_id: string;
	};
	'deploymentShapes.versions.match': {
		/** The Account Id */
		account_id: string;
		/** The deployment create request to match deployment shape versions for. */
		createDeploymentRequest: FireworksGatewayGatewayCreateDeploymentRequestInput;
	};
	'deployments.create': {
		/** By default, a deployment created with a currently undeployed base model will be deployed to this deployment. If true, this auto-deploy function is disabled. */
		disableAutoDeploy?: boolean;
		/** Omission inherits the deployment shape's speculation default, then model defaults. True disables drafting. False allows shape/model defaults to apply. */
		disableSpeculativeDecoding?: boolean;
		/** The ID of the deployment. If not specified, a random ID will be generated. */
		deploymentId?: string;
		/** If true, this will not create the deployment, but will return the deployment that would be created. */
		validateOnly?: boolean;
		/** By default, a deployment will ensure the deployment shape provided is validated. If true, we will not require the deployment shape to be validated. */
		skipShapeValidation?: boolean;
		/** If true, skip the image tag policy validation that blocks certain image tags. This allows creating deployments with image tags that would otherwise be blocked. */
		skipImageTagValidation?: boolean;
		/** Explicit opt-out of deployment shapes, allowing a custom config directly. Mutually exclusive with setting deployment.deployment_shape. Warning: shapeless deployments skip pre-validated configurations and are much more likely to fail at creation. Currently accepted but not enforced. */
		acceptShapelessRisk?: boolean;
		/** The Account Id */
		account_id: string;
		/** Human-readable display name of the deployment. e.g. "My Deployment" Must be fewer than 64 characters long. */
		displayName?: string;
		/** Description of the deployment. */
		description?: string;
		/** Annotations to identify deployment properties. Key/value pairs may be used by external tools or other services. Responses to regular account users include only customer-owned tags with keys under the "custom/" prefix. */
		annotations?: Record<string, string>;
		/** The minimum number of replicas. If not specified, the default is 0. */
		minReplicaCount?: number;
		/** The maximum number of replicas. If not specified, the default is max(min_replica_count, 1). May be set to 0 to downscale the deployment to 0. */
		maxReplicaCount?: number;
		/** Deprecated: revocable deployment capacity is no longer supported. Existing deployments may clear this field by setting it to 0. */
		maxWithRevocableReplicaCount?: number;
		autoscalingPolicy?: FireworksGatewayGatewayAutoscalingPolicyInput;
		baseModel: string;
		/** The number of accelerators used per replica. If not specified, the default is the estimated minimum required by the base model. */
		acceleratorCount?: number;
		/** The type of accelerator to use. */
		acceleratorType?: FireworksGatewayGatewayAcceleratorTypeInput;
		/** The precision with which the model should be served. */
		precision?: FireworksGatewayDeploymentPrecisionInput;
		/** The maximum number of concurrent (in-flight) requests a single replica will accept before shedding load. Requests that arrive while a replica is already at this limit are rejected early with HTTP 429 instead of queueing — a per-replica admission gate for controlling tail latency. Availability… */
		maxConcurrencyPerReplica?: number;
		/** If true, PEFT addons are enabled for this deployment. */
		enableAddons?: boolean;
		/** The number of candidate tokens to generate per step for speculative decoding. Defaults from the base model or its compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to true to disable this defaulting behavior. */
		draftTokenCount?: number;
		/** The draft model name for speculative decoding. e.g. accounts/fireworks/models/my-draft-model, or the in-checkpoint literals "mtp" or "dspark". If empty, defaults from the base model or auto-selects a compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to… */
		draftModel?: string;
		/** The length of previous input sequence to be considered for N-gram speculation. */
		ngramSpeculationLength?: number;
		/** Whether to apply sticky routing based on `user` field. Serverless will be set to true when creating deployment. */
		enableSessionAffinity?: boolean;
		/** The set of API keys used to access the direct route deployment. If direct routing is not enabled, this field is unused. */
		directRouteApiKeys?: Array<string>;
		numPeftDeviceCached?: number;
		/** If set, this deployment will expose an endpoint that bypasses the Fireworks API gateway. */
		directRouteType?: FireworksGatewayGatewayDirectRouteTypeInput;
		/** The name of the deployment template to use for this deployment. Only available to enterprise accounts. */
		deploymentTemplate?: string;
		/** The performance profile to use for this deployment. */
		autoTune?: FireworksGatewayGatewayAutoTuneInput;
		/** The desired geographic region where the deployment must be placed. If unspecified, the default is the GLOBAL multi-region. */
		placement?: FireworksGatewayGatewayPlacementInput;
		/** The maximum context length supported by the model (context window). If set to 0 or not specified, the model's default maximum context length will be used. */
		maxContextLength?: number;
		/** Whether the deployment size validation is disabled. */
		disableDeploymentSizeValidation?: boolean;
		/** Whether to use hot load for this deployment. */
		enableHotLoad?: boolean;
		hotLoadBucketType?: FireworksGatewayDeploymentHotLoadBucketTypeInput;
		/** Allows up to 1 addon at a time to be loaded, and will merge it into the base model. */
		enableHotReloadLatestAddon?: boolean;
		/** The name of the deployment shape that this deployment is using. On the server side, this will be replaced with the deployment shape version name. On create, may also be "default": the server picks a default validated shape version for the base model. Prefer this over manual… */
		deploymentShape?: string;
		/** Deprecated: the model-version rollout path has no production usage. The model version that is currently active and applied to running replicas of a deployment. */
		activeModelVersion?: string;
		/** Deprecated: the model-version rollout path has no production usage. The target model version that is being rolled out to the deployment. In a ready steady state, the target model version is the same as the active model version. */
		targetModelVersion?: string;
		hotLoadBucketUrl?: string;
		/** Optional pricing plan ID for custom billing configuration. If set, this deployment will use the pricing plan's billing rules instead of default billing behavior. */
		pricingPlanId?: string;
		/** Whether to hide the accelerator count and type for deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
		hideAcceleratorCount?: boolean;
		hotLoadTrainerJob?: string;
		/** Whether to hide the replica count and related stats for the deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
		hideReplicaCount?: boolean;
		/** Controls hot-load reload semantics for this deployment. ASYNC (default when enable_hot_load is set) pauses the generator/prefiller mid-flight and skips draining in-flight requests during hot load. SYNC drains in-flight requests before applying the new model. */
		hotLoadTransitionType?: FireworksGatewayDeploymentHotLoadTransitionTypeInput;
		/** When true, this deployment runs as preemptible. */
		preemptible?: boolean;
		/** If specified, this deployment will consume from the specified reservation. If not specified, the deployment consume non-targeted reservations or use the on-demand pool. */
		reservationTarget?: string;
		/** Opaque Microsoft Foundry tenant ID associated with this single-tenant PTU deployment. May be set only for deployments in accounts/msft-foundry-prod and is immutable after creation. When omitted for that account, it defaults to `msft-foundry-prod`. Customer-specific values must start with the… */
		tenantId?: string;
		/** Map of load metric names to the thresholds used for dedicated-deployment rate limiting. Keys and values use the same units as autoscaling_policy.load_targets so the two thresholds can be compared. An empty map disables dedicated-deployment rate limiting. */
		rateLimitLoadTargets?: Record<string, number>;
	};
	'deployments.delete': {
		/** If true, this will perform a hard deletion. */
		hard?: boolean;
		/** If true, this will ignore checks and force the deletion of a deployment that is currently deployed and is in use. */
		ignoreChecks?: boolean;
		/** The Account Id */
		account_id: string;
		/** The Deployment Id */
		deployment_id: string;
	};
	'deployments.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Deployment Id */
		deployment_id: string;
	};
	'deployments.list': {
		/** The maximum number of deployments to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListDeployments call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListDeployments must match the call that provided the page token. */
		pageToken?: string;
		/** Only deployment satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by… */
		orderBy?: string;
		/** If set, DELETED deployments will be included. */
		showDeleted?: boolean;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'deployments.scale': {
		/** The Account Id */
		account_id: string;
		/** The Deployment Id */
		deployment_id: string;
		/** The desired number of replicas. */
		replicaCount?: number;
	};
	'deployments.undelete': {
		/** The Account Id */
		account_id: string;
		/** The Deployment Id */
		deployment_id: string;
	};
	'deployments.update': {
		/** By default, updating a deployment shape will ensure the new deployment shape provided is validated. If true, we will not require the deployment shape to be validated. */
		skipShapeValidation?: boolean;
		/** The Account Id */
		account_id: string;
		/** The Deployment Id */
		deployment_id: string;
		/** Human-readable display name of the deployment. e.g. "My Deployment" Must be fewer than 64 characters long. */
		displayName?: string;
		/** Description of the deployment. */
		description?: string;
		/** Annotations to identify deployment properties. Key/value pairs may be used by external tools or other services. Responses to regular account users include only customer-owned tags with keys under the "custom/" prefix. */
		annotations?: Record<string, string>;
		/** The minimum number of replicas. If not specified, the default is 0. */
		minReplicaCount?: number;
		/** The maximum number of replicas. If not specified, the default is max(min_replica_count, 1). May be set to 0 to downscale the deployment to 0. */
		maxReplicaCount?: number;
		/** Deprecated: revocable deployment capacity is no longer supported. Existing deployments may clear this field by setting it to 0. */
		maxWithRevocableReplicaCount?: number;
		autoscalingPolicy?: FireworksGatewayGatewayAutoscalingPolicyInput;
		baseModel: string;
		/** The number of accelerators used per replica. If not specified, the default is the estimated minimum required by the base model. */
		acceleratorCount?: number;
		/** The type of accelerator to use. */
		acceleratorType?: FireworksGatewayGatewayAcceleratorTypeInput;
		/** The precision with which the model should be served. */
		precision?: FireworksGatewayDeploymentPrecisionInput;
		/** The maximum number of concurrent (in-flight) requests a single replica will accept before shedding load. Requests that arrive while a replica is already at this limit are rejected early with HTTP 429 instead of queueing — a per-replica admission gate for controlling tail latency. Availability… */
		maxConcurrencyPerReplica?: number;
		/** If true, PEFT addons are enabled for this deployment. */
		enableAddons?: boolean;
		/** The number of candidate tokens to generate per step for speculative decoding. Defaults from the base model or its compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to true to disable this defaulting behavior. */
		draftTokenCount?: number;
		/** The draft model name for speculative decoding. e.g. accounts/fireworks/models/my-draft-model, or the in-checkpoint literals "mtp" or "dspark". If empty, defaults from the base model or auto-selects a compatible in-checkpoint drafter. Set CreateDeploymentRequest.disable_speculative_decoding to… */
		draftModel?: string;
		/** The length of previous input sequence to be considered for N-gram speculation. */
		ngramSpeculationLength?: number;
		/** Whether to apply sticky routing based on `user` field. Serverless will be set to true when creating deployment. */
		enableSessionAffinity?: boolean;
		/** The set of API keys used to access the direct route deployment. If direct routing is not enabled, this field is unused. */
		directRouteApiKeys?: Array<string>;
		numPeftDeviceCached?: number;
		/** If set, this deployment will expose an endpoint that bypasses the Fireworks API gateway. */
		directRouteType?: FireworksGatewayGatewayDirectRouteTypeInput;
		/** The name of the deployment template to use for this deployment. Only available to enterprise accounts. */
		deploymentTemplate?: string;
		/** The performance profile to use for this deployment. */
		autoTune?: FireworksGatewayGatewayAutoTuneInput;
		/** The desired geographic region where the deployment must be placed. If unspecified, the default is the GLOBAL multi-region. */
		placement?: FireworksGatewayGatewayPlacementInput;
		/** The maximum context length supported by the model (context window). If set to 0 or not specified, the model's default maximum context length will be used. */
		maxContextLength?: number;
		/** Whether the deployment size validation is disabled. */
		disableDeploymentSizeValidation?: boolean;
		/** Whether to use hot load for this deployment. */
		enableHotLoad?: boolean;
		hotLoadBucketType?: FireworksGatewayDeploymentHotLoadBucketTypeInput;
		/** Allows up to 1 addon at a time to be loaded, and will merge it into the base model. */
		enableHotReloadLatestAddon?: boolean;
		/** The name of the deployment shape that this deployment is using. On the server side, this will be replaced with the deployment shape version name. On create, may also be "default": the server picks a default validated shape version for the base model. Prefer this over manual… */
		deploymentShape?: string;
		/** Deprecated: the model-version rollout path has no production usage. The model version that is currently active and applied to running replicas of a deployment. */
		activeModelVersion?: string;
		/** Deprecated: the model-version rollout path has no production usage. The target model version that is being rolled out to the deployment. In a ready steady state, the target model version is the same as the active model version. */
		targetModelVersion?: string;
		hotLoadBucketUrl?: string;
		/** Optional pricing plan ID for custom billing configuration. If set, this deployment will use the pricing plan's billing rules instead of default billing behavior. */
		pricingPlanId?: string;
		/** Whether to hide the accelerator count and type for deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
		hideAcceleratorCount?: boolean;
		hotLoadTrainerJob?: string;
		/** Whether to hide the replica count and related stats for the deployment. Output-only signal used by the console to hide infra details; setting it is restricted to superusers. */
		hideReplicaCount?: boolean;
		/** Controls hot-load reload semantics for this deployment. ASYNC (default when enable_hot_load is set) pauses the generator/prefiller mid-flight and skips draining in-flight requests during hot load. SYNC drains in-flight requests before applying the new model. */
		hotLoadTransitionType?: FireworksGatewayDeploymentHotLoadTransitionTypeInput;
		/** When true, this deployment runs as preemptible. */
		preemptible?: boolean;
		/** If specified, this deployment will consume from the specified reservation. If not specified, the deployment consume non-targeted reservations or use the on-demand pool. */
		reservationTarget?: string;
		/** Opaque Microsoft Foundry tenant ID associated with this single-tenant PTU deployment. May be set only for deployments in accounts/msft-foundry-prod and is immutable after creation. When omitted for that account, it defaults to `msft-foundry-prod`. Customer-specific values must start with the… */
		tenantId?: string;
		/** Map of load metric names to the thresholds used for dedicated-deployment rate limiting. Keys and values use the same units as autoscaling_policy.load_targets so the two thresholds can be compared. An empty map disables dedicated-deployment rate limiting. */
		rateLimitLoadTargets?: Record<string, number>;
	};
	'dpoJobs.create': {
		/** ID of the DPO job, a random ID will be generated if not specified. */
		dpoJobId?: string;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** The name of the dataset used for training. */
		dataset: string;
		/** Common training configurations. */
		trainingConfig?: FireworksGatewayGatewayBaseTrainingConfigInput;
		/** The Weights & Biases team/user account for logging job progress. */
		wandbConfig?: FireworksGatewayGatewayWandbConfigInput;
		/** Loss configuration for the training job. If not specified, defaults to DPO loss. Set method to ORPO for ORPO training. */
		lossConfig?: FireworksGatewayGatewayReinforcementLearningLossConfigInput;
		/** The AWS configuration for S3 dataset access. */
		awsS3Config?: FireworksGatewayGatewayAwsS3ConfigInput;
		/** The Azure configuration for Azure Blob Storage dataset access. */
		azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfigInput;
		/** Scheduling purpose for this job. */
		purpose?: FireworksGatewayGatewayPurposeInput;
		/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
		useReservation?: boolean;
		/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
		reservationTarget?: string;
		/** Controls whether assistant thinking traces from earlier turns remain in later preference-training contexts. This does not enable or disable thinking generation. When unspecified, the registered model's default renderer (or the existing renderer fallback for an unregistered model) is used. */
		thinkingTraceHistoryMode?: FireworksGatewayGatewayThinkingTraceHistoryModeInput;
		/** Curated renderer Hugging Face repo ID used by Training V2 to select the concrete chat renderer for this job. This is selected from Fireworks' supported renderer list, for example "meta-llama/Llama-3.1-8B-Instruct". It is only used for renderer selection; tokenizer loading still uses the managed… */
		rendererHuggingFaceRepoId?: string;
		/** The name of a separate preference dataset to use for held-out evaluation. Supported for DPO only, not ORPO. */
		evaluationDataset?: string;
		/** Whether to auto-carve the dataset for eval. Supported for DPO only, not ORPO. */
		evalAutoCarveout?: boolean;
	};
	'dpoJobs.delete': {
		/** The Account Id */
		account_id: string;
		/** The Dpo Job Id */
		dpo_job_id: string;
	};
	'dpoJobs.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Dpo Job Id */
		dpo_job_id: string;
	};
	'dpoJobs.getMetricsUrl': {
		/** The Account Id */
		account_id: string;
		/** The Dpo Job Id */
		dpo_job_id: string;
	};
	'dpoJobs.list': {
		/** The maximum number of dpo jobs to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListDpoJobs call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListDpoJobs must match the call that provided the page token. */
		pageToken?: string;
		/** Filter criteria for the returned jobs. See https://google.aip.dev/160 for the filter syntax specification. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** If true, include archived (post-delete retention) jobs in the response. Archived jobs are inert (no resources running, no further billing) but their checkpoints remain promotable until the retention window expires. */
		includeArchived?: boolean;
		/** The Account Id */
		account_id: string;
	};
	'dpoJobs.resume': {
		/** The Account Id */
		account_id: string;
		/** The Dpo Job Id */
		dpo_job_id: string;
	};
	'embeddings.create': {
		/** Input text to embed, encoded as a string. To embed multiple inputs in a single request, pass an array of strings. You can pass structured object(s) to use along with the prompt_template. The input must not exceed the max input tokens for the model (8192 tokens for… */
		input:
			| string
			| Array<string>
			| Record<string, FireworksJsonValue>
			| Array<Record<string, FireworksJsonValue>>;
		/** The model to use for generating embeddings. */
		model: string;
		/** Template string for processing input data before embedding. When provided, fields from the input object are substituted using [Jinja2](https://jinja.palletsprojects.com/en/stable/). For example, simple substitution is done using `{field_name}` syntax. The resulting string(s) are then embedded.… */
		prompt_template?: string;
		/** The number of dimensions the resulting output embeddings should have. Only supported in `nomic-ai/nomic-embed-text-v1.5` and later models. */
		dimensions?: number;
		/** If provided, returns raw model logits (pre-softmax scores) for specified token or class indices. If an empty list is provided, returns logits for all available tokens/classes. Otherwise, only the specified indices are returned. When used with normalize=true, softmax is applied to create… */
		return_logits?: Array<number>;
		/** Controls normalization of the output. When return_logits is not provided, embeddings are L2 normalized (unit vectors). When return_logits is provided, softmax is applied to the selected logits to create probability distributions. */
		normalize?: boolean;
	};
	'fineTuningJobs.create': {
		/** ID of the supervised fine-tuning job, a random UUID will be generated if not specified. */
		supervisedFineTuningJobId?: string;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** The name of the dataset used for training. */
		dataset: string;
		/** The AWS configuration for S3 dataset access. */
		awsS3Config?: FireworksGatewayGatewayAwsS3ConfigInput;
		/** The Azure configuration for Azure Blob Storage dataset access. */
		azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfigInput;
		/** The model ID to be assigned to the resulting fine-tuned model. If not specified, the job ID will be used. */
		outputModel?: string;
		/** The name of the base model to be fine-tuned Only one of 'base_model' or 'warm_start_from' should be specified. */
		baseModel?: string;
		/** The PEFT addon model in Fireworks format to be fine-tuned from Only one of 'base_model' or 'warm_start_from' should be specified. */
		warmStartFrom?: string;
		/** Deprecated: literal Jinja templates are not supported by Training V2. Conversation rendering is selected from the base model's registered renderer configuration instead. */
		jinjaTemplate?: string;
		/** Deprecated: early stopping is not supported by managed training. */
		earlyStop?: boolean;
		/** The number of epochs to train for. */
		epochs?: number;
		/** The learning rate used for training. */
		learningRate?: number;
		/** The maximum context length to use with the model. */
		maxContextLength?: number;
		/** The rank of the LoRA layers. */
		loraRank?: number;
		/** Whether to add vision-encoder LoRA adapters to the default text targets. Defaults to false. Requires LoRA training and an approved, validated training shape. Unsupported shapes are rejected. */
		tuneVisionEncoder?: boolean;
		/** LoRA alpha scaling factor. If not specified (or 0), defaults to 32. */
		loraAlpha?: number;
		/** The Weights & Biases team/user account for logging training progress. */
		wandbConfig?: FireworksGatewayGatewayWandbConfigInput;
		/** The name of a separate dataset to use for evaluation. */
		evaluationDataset?: string;
		/** Whether to run the fine-tuning job in turbo mode. */
		isTurbo?: boolean;
		/** Whether to auto-carve the dataset for eval. */
		evalAutoCarveout?: boolean;
		/** Save paired base-model and trained-model answers on held-out data, without automatic scoring. Requires serverless SFT and text-only prompts. */
		generationEval?: boolean;
		/** Deprecated: legacy V1 token budget. Training V2 batches by samples via batch_size_samples. */
		batchSize?: number;
		/** Deprecated: MTP is no longer supported by managed training. This field is retained for API wire compatibility only. */
		mtpEnabled?: boolean;
		/** Deprecated: see mtp_enabled. */
		mtpNumDraftTokens?: number;
		/** Deprecated: see mtp_enabled. */
		mtpFreezeBaseModel?: boolean;
		metricsFileSignedUrl?: string;
		/** Deprecated: legacy V1 gradient accumulation. Training V2 batches by samples via batch_size_samples and rejects this field when set. */
		gradientAccumulationSteps?: number;
		learningRateWarmupSteps?: number;
		/** The learning-rate schedule (constant/linear/cosine + per-type knobs). When unset, the trainer uses the legacy constant schedule. */
		lrScheduler?: FireworksGatewayGatewayLearningRateSchedulerInput;
		/** The number of samples per gradient batch. */
		batchSizeSamples?: number;
		/** Weight decay (L2 regularization) for optimizer. */
		optimizerWeightDecay?: number;
		/** Scheduling purpose for this job. */
		purpose?: FireworksGatewayGatewayPurposeInput;
		/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
		useReservation?: boolean;
		/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
		reservationTarget?: string;
		/** Controls whether assistant thinking traces from earlier turns remain in later training contexts. This does not enable or disable thinking generation. When unspecified, the registered model's default renderer (or the existing renderer fallback for an unregistered model) is used. */
		thinkingTraceHistoryMode?: FireworksGatewayGatewayThinkingTraceHistoryModeInput;
		/** Curated renderer Hugging Face repo ID used by Training V2 to select the concrete chat renderer for this job. This is selected from Fireworks' supported renderer list, for example "meta-llama/Llama-3.1-8B-Instruct". It is only used for renderer selection; tokenizer loading still uses the managed… */
		rendererHuggingFaceRepoId?: string;
		/** Step interval for promotable sampler checkpoints. A positive value enables periodic sampler checkpoints at this cadence. When unset or set to 0, no intermediate sampler checkpoints are saved. Resumable DCP checkpoints use a separate server-managed cadence. */
		samplerCheckpointSaveIntervalSteps?: number;
	};
	'fineTuningJobs.delete': {
		/** The Account Id */
		account_id: string;
		/** The Supervised Fine-tuning Job Id */
		supervised_fine_tuning_job_id: string;
	};
	'fineTuningJobs.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Supervised Fine-tuning Job Id */
		supervised_fine_tuning_job_id: string;
	};
	'fineTuningJobs.list': {
		/** The maximum number of fine-tuning jobs to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListSupervisedFineTuningJobs call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListSupervisedFineTuningJobs must match the call that provided the page token. */
		pageToken?: string;
		/** Filter criteria for the returned jobs. See https://google.aip.dev/160 for the filter syntax specification. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'fineTuningJobs.resume': {
		/** The Account Id */
		account_id: string;
		/** The Supervised Fine-tuning Job Id */
		supervised_fine_tuning_job_id: string;
	};
	'inference.generateChat': {
		/** The name of the model to use. Example: `"accounts/fireworks/models/kimi-k2-instruct-0905"` */
		model: string;
		/** A list of messages comprising the conversation so far. When ``prompt_token_ids`` is supplied this field is ignored (the caller is taking responsibility for chat-template rendering and tokenization upstream). */
		messages?: Array<FireworksCompletionsChatMessageInput>;
		/** A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. See the our [model library](https://app.fireworks.ai/models/?filter=LLM&functionCalling=true) for the list of supported models */
		tools?: Array<FireworksCompletionsChatCompletionToolInput>;
		/** Controls which (if any) tool is called by the model. - `none`: the model will not call any tool and instead generates a message. - `auto`: the model can pick between generating a message or calling one or more tools. - `required` (alias: `any`): the model must call one or more tools. To force a… */
		tool_choice?:
			| 'auto'
			| 'none'
			| 'any'
			| 'required'
			| FireworksCompletionsFunctionSelectionInput
			| FireworksCompletionsAllowedToolsSelectionInput;
		stream?: false;
		/** Allows to force the model to produce specific output format. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is valid JSON. If `"type"` is `"json_schema"`, a JSON schema must be provided. E.g., `response_format = {"type": "json_schema",… */
		response_format?: FireworksCompletionsResponseFormatInput | null;
		/** What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or top_p but not both. Required range: `0 <= x <= 2` Example: `1` */
		temperature?: number | null;
		/** Top-k sampling is another sampling method where the k most probable next tokens are filtered and the probability mass is redistributed among only those k next tokens. The value of k controls the number of candidates for the next token at each step during text generation. Must be between 0 and… */
		top_k?: number | null;
		/** A unique identifier representing your end-user, which can help monitor and detect abuse. */
		user?: string | null;
		/** A key used for prompt caching session affinity. Requests with the same prompt_cache_key are routed to the same backend to maximize KV cache hit rates. This is the preferred field for session affinity (takes priority over the 'user' field). */
		prompt_cache_key?: string | null;
		/** Isolation key for prompt caching to separate cache entries. */
		prompt_cache_isolation_key?: string | null;
		/** Return raw output from the model. */
		raw_output?: boolean | null;
		/** Whether to include performance metrics in the response body. **Non-streaming requests:** Performance metrics are always included in response headers (e.g., `fireworks-prompt-tokens`, `fireworks-server-time-to-first-token`). Setting this to `true` additionally includes the same metrics in the… */
		perf_metrics_in_response?: boolean | null;
		/** Options for streaming responses. Only valid with ``stream=true``. Fireworks includes a final SSE chunk carrying usage totals by default; set ``include_usage=false`` to opt out. The ``buffer_tokens`` / ``buffer_ms`` / ``buffer_mode`` fields coalesce SSE chunks by token count and/or time (vLLM… */
		stream_options?: FireworksCompletionsStreamOptionsInput | null;
		/** How many completions to generate for each prompt. **Note:** Because this parameter generates many completions, it can quickly consume your token quota. Use carefully and ensure that you have reasonable settings for `max_tokens` and `stop`. Required range: `1 <= x <= 128` Example: `1` */
		n?: number;
		/** The service tier to use for the request. Set "priority" for Priority tier or "spot" for Spot. */
		service_tier?: 'auto' | 'default' | 'flex' | 'priority' | 'spot';
		/** Up to 4 sequences where the API will stop generating further tokens. The returned text will NOT contain the stop sequence. */
		stop?: (string | Array<string>) | null;
		/** The maximum number of tokens to generate in the completion. If the token count of your prompt plus max_tokens exceeds the model's context length, the behavior depends on context_length_exceeded_behavior. By default, max_tokens will be lowered to fit in the context window instead of returning an… */
		max_tokens?: number | null;
		/** Alias for max_tokens. Cannot be specified together with max_tokens. */
		max_completion_tokens?: number | null;
		/** An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or temperature but not… */
		top_p?: number | null;
		/** Minimum probability threshold for token selection. Only tokens with probability >= min_p are considered for selection. This is an alternative to `top_p` and `top_k` sampling. Required range: `0 <= x <= 1` */
		min_p?: number | null;
		/** Typical-p sampling is an alternative to nucleus sampling. It considers the most typical tokens whose cumulative probability is at most typical_p. Required range: `0 <= x <= 1` */
		typical_p?: number | null;
		/** Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim. Reasonable value is around 0.1 to 1 if the aim is to just reduce repetitive samples somewhat. If the aim is… */
		frequency_penalty?: number | null;
		/** Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics. Reasonable value is around 0.1 to 1 if the aim is to just reduce repetitive samples somewhat. If the aim is to strongly… */
		presence_penalty?: number | null;
		/** Applies a penalty to repeated tokens to discourage or encourage repetition. A value of `1.0` means no penalty, allowing free repetition. Values above `1.0` penalize repetition, reducing the likelihood of repeating tokens. Values between `0.0` and `1.0` reward repetition, increasing the chance of… */
		repetition_penalty?: number | null;
		/** Defines the target perplexity for the Mirostat algorithm. Perplexity measures the unpredictability of the generated text, with higher values encouraging more diverse and creative outputs, while lower values prioritize predictability and coherence. The algorithm dynamically adjusts the token… */
		mirostat_target?: number | null;
		/** Specifies the learning rate for the Mirostat sampling algorithm, which controls how quickly the model adjusts its token distribution to maintain the target perplexity. A smaller value slows down the adjustments, leading to more stable but gradual shifts, while higher values speed up corrections… */
		mirostat_lr?: number | null;
		/** Random seed for deterministic sampling. */
		seed?: number | null;
		/** Include log probabilities in the response. This accepts either a boolean or an integer: If set to `true`, log probabilities are included and the number of alternatives can be controlled via `top_logprobs` (OpenAI-compatible behavior). If set to an integer N, include log probabilities for up to N… */
		logprobs?: (number | boolean) | null;
		/** An integer specifying the number of most likely tokens to return at each token position, each with an associated log probability. Must be between 0 and the deployment's `--max-logprobs` limit (5 by default). When `logprobs` is set, `top_logprobs` can be used to modify how many top log… */
		top_logprobs?: number | null;
		/** Opt-in sampling mask metadata for generated tokens. When set to `"count"`, each generated token in the new logprobs format includes the number of token logits still eligible for sampling after filters such as top_p and top_k are applied. `"non_zero_list"` additionally returns active token IDs in… */
		sampling_mask?: 'count' | 'non_zero_list' | 'non_zero_buffer' | null;
		/** Echo back the prompt in addition to the completion. */
		echo?: boolean | null;
		/** Echo back the last N tokens of the prompt in addition to the completion. This is useful for obtaining logprobs of the prompt suffix but without transferring too much data. Passing `echo_last=len(prompt)` is the same as `echo=True` */
		echo_last?: number | null;
		/** This setting controls whether the model should ignore the End of Sequence (EOS) token. When set to `True`, the model will continue generating tokens even after the EOS token is produced. By default, it stops when the EOS token is reached. */
		ignore_eos?: boolean;
		/** What to do if the token count of prompt plus `max_tokens` exceeds the model's context window. Passing `truncate` limits the `max_tokens` to at most `context_window_length - prompt_length`. This is the default. Passing `error` would trigger a request error. The default of `'truncate'` is selected… */
		context_length_exceeded_behavior?: 'error' | 'truncate';
		/** Modify the likelihood of specified tokens appearing in the completion. Accepts a json object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. */
		logit_bias?: Record<string, number> | null;
		/** Speculative decoding prompt or token IDs to speed up generation. */
		speculation?: (string | Array<number>) | null;
		/** OpenAI-compatible predicted output for speculative decoding. Can be a PredictedOutput object or a simple string. Automatically transformed to speculation. */
		prediction?: (FireworksCompletionsPredictedOutputInput | string) | null;
		/** Additional metadata to store with the request for tracing/distillation. */
		metadata?: Record<string, string> | null;
		/** Controls reasoning behavior for supported models. When enabled, the model's reasoning appears in the `reasoning_content` field of the response, separate from the final answer in `content`. **Accepted values:** - **String** (OpenAI-compatible): `'low'`, `'medium'`, `'high'`, `'xhigh'`, or `'max'`… */
		reasoning_effort?:
			| (
					| 'low'
					| 'medium'
					| 'high'
					| 'xhigh'
					| 'max'
					| 'none'
					| 'adaptive'
					| number
					| boolean
			  )
			| null;
		/** Controls how historical assistant reasoning content is included in the prompt for multi-turn conversations. **Accepted values:** - `null`: Use model/template default behavior (for **GLM-4.7**, the model/template default is `'interleaved'`, i.e. historical reasoning is cleared by default) -… */
		reasoning_history?: 'disabled' | 'interleaved' | 'preserved' | null;
		/** Configuration for enabling extended thinking (Anthropic-compatible format). This is an alternative to `reasoning_effort` for controlling reasoning behavior. **Format:** - `{"type": "enabled"}` - Enable thinking (equivalent to `reasoning_effort: true`) - `{"type": "enabled", "budget_tokens":… */
		thinking?:
			| (
					| FireworksCompletionsThinkingConfigEnabledInput
					| FireworksCompletionsThinkingConfigDisabledInput
					| FireworksCompletionsThinkingConfigAdaptiveInput
			  )
			| null;
		/** Return token IDs alongside text to avoid retokenization drift. */
		return_token_ids?: boolean | null;
		/** Pre-tokenized prompt. When set, the server skips chat-template rendering and tokenization for the input — the supplied token IDs are fed directly to generation. Generation, the response formatter (incl. ``--formatter-backend vllm`` parsers), and tool-call routing all run as usual on the model's… */
		prompt_token_ids?: Array<number> | null;
		/** Deprecated in OpenAI. Use 'tools' instead. This will be automatically transformed to tools. */
		functions?: Array<FireworksCompletionsChatCompletionFunctionInput>;
		/** The size (in tokens) to which to truncate chat prompts. This includes the system prompt (if any), previous user/assistant messages, and the current user message. Earlier user/assistant messages will be evicted first to fit the prompt into this length. The system prompt is preserved whenever… */
		prompt_truncate_len?: number | null;
		/** Enable parallel function calling. */
		parallel_tool_calls?: boolean | null;
		/** When true, special tokens in user-provided content are never interpreted as actual special tokens during tokenization. This prevents prompt injection via special token strings (e.g. <|im_start|>, <｜User｜>). Supported for models using Jinja or HuggingFace chat templates with HuggingFace… */
		safe_tokenization?: boolean | null;
		/** Deprecated in OpenAI. Use 'tool_choice' instead. This will be automatically transformed to tool_choice. */
		function_call?:
			| ('auto' | 'none' | FireworksCompletionsFunctionNameSpecInput)
			| null;
	};
	'inference.generateMessage': {
		model: FireworksAnthropicMessagesAnthropicModelInput;
		/** Input messages. Models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive… */
		messages: Array<FireworksAnthropicMessagesAnthropicInputMessageInput>;
		/** The maximum number of tokens to generate before stopping. Note that models may stop _before_ reaching this maximum. This parameter only specifies the absolute maximum number of tokens to generate. Different models have different maximum values for this parameter. See… */
		max_tokens?: number;
		/** An object describing metadata about the request. */
		metadata?: FireworksAnthropicMessagesAnthropicMetadataInput;
		/** Configuration options for the model's output, such as the output format. */
		output_config?: FireworksAnthropicMessagesAnthropicOutputConfigInput;
		/** Custom text sequences that will cause the model to stop generating. Models will normally stop when they have naturally completed their turn, which will result in a response `stop_reason` of `"end_turn"`. If you want the model to stop generating when it encounters custom strings of text, you can… */
		stop_sequences?: Array<string>;
		stream?: false;
		/** The service tier to use for the request. Set "priority" for Priority tier or "spot" for Spot. */
		service_tier?: 'auto' | 'standard_only' | 'priority' | 'spot';
		/** System prompt. A system prompt is a way of providing context and instructions to the model, such as specifying a particular goal or role. See the [guide to system prompts](/guides/querying-text-models). */
		system?:
			| string
			| Array<FireworksAnthropicMessagesAnthropicRequestTextBlockInput>;
		/** Amount of randomness injected into the response. Defaults to `1.0`. Ranges from `0.0` to `1.0`. Use `temperature` closer to `0.0` for analytical / multiple choice, and closer to `1.0` for creative and generative tasks. Note that even with `temperature` of `0.0`, the results will not be fully… */
		temperature?: number;
		thinking?: FireworksAnthropicMessagesAnthropicThinkingConfigParamInput;
		tool_choice?: FireworksAnthropicMessagesAnthropicToolChoiceInput;
		/** Definitions of tools that the model may use. If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back… */
		tools?: Array<FireworksAnthropicMessagesAnthropicToolInput>;
		/** Only sample from the top K options for each subsequent token. Used to remove "long tail" low probability responses. [Learn more technical details here](https://towardsdatascience.com/how-to-sample-from-language-models-682bceb97277). Recommended for advanced use cases only. You usually only need… */
		top_k?: number;
		/** Use nucleus sampling. In nucleus sampling, we compute the cumulative distribution over all the options for each subsequent token in decreasing probability order and cut it off once it reaches a particular probability specified by `top_p`. You should either alter `temperature` or `top_p`, but not… */
		top_p?: number;
		/** Return raw output from the model. */
		raw_output?: boolean | null;
	};
	'inference.generateText': {
		/** The name of the model to use. Example: `"accounts/fireworks/models/kimi-k2-instruct-0905"` */
		model: string;
		/** A unique identifier representing your end-user, which can help monitor and detect abuse. */
		user?: string | null;
		/** A key used for prompt caching session affinity. Requests with the same prompt_cache_key are routed to the same backend to maximize KV cache hit rates. This is the preferred field for session affinity (takes priority over the 'user' field). */
		prompt_cache_key?: string | null;
		/** Isolation key for prompt caching to separate cache entries. */
		prompt_cache_isolation_key?: string | null;
		/** Return raw output from the model. */
		raw_output?: boolean | null;
		/** Whether to include performance metrics in the response body. **Non-streaming requests:** Performance metrics are always included in response headers (e.g., `fireworks-prompt-tokens`, `fireworks-server-time-to-first-token`). Setting this to `true` additionally includes the same metrics in the… */
		perf_metrics_in_response?: boolean | null;
		stream?: false;
		/** Options for streaming responses. Only valid with ``stream=true``. Fireworks includes a final SSE chunk carrying usage totals by default; set ``include_usage=false`` to opt out. The ``buffer_tokens`` / ``buffer_ms`` / ``buffer_mode`` fields coalesce SSE chunks by token count and/or time (vLLM… */
		stream_options?: FireworksCompletionsStreamOptionsInput | null;
		/** How many completions to generate for each prompt. **Note:** Because this parameter generates many completions, it can quickly consume your token quota. Use carefully and ensure that you have reasonable settings for `max_tokens` and `stop`. Required range: `1 <= x <= 128` Example: `1` */
		n?: number;
		/** The service tier to use for the request. Set "priority" for Priority tier or "spot" for Spot. */
		service_tier?: 'auto' | 'default' | 'flex' | 'priority' | 'spot';
		/** Up to 4 sequences where the API will stop generating further tokens. The returned text will NOT contain the stop sequence. */
		stop?: (string | Array<string>) | null;
		/** The maximum number of tokens to generate in the completion. If the token count of your prompt plus max_tokens exceeds the model's context length, the behavior depends on context_length_exceeded_behavior. By default, max_tokens will be lowered to fit in the context window instead of returning an… */
		max_tokens?: number | null;
		/** Alias for max_tokens. Cannot be specified together with max_tokens. */
		max_completion_tokens?: number | null;
		/** What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or top_p but not both. Required range: `0 <= x <= 2` Example: `1` */
		temperature?: number | null;
		/** Top-k sampling is another sampling method where the k most probable next tokens are filtered and the probability mass is redistributed among only those k next tokens. The value of k controls the number of candidates for the next token at each step during text generation. Must be between 0 and… */
		top_k?: number | null;
		/** An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or temperature but not… */
		top_p?: number | null;
		/** Minimum probability threshold for token selection. Only tokens with probability >= min_p are considered for selection. This is an alternative to `top_p` and `top_k` sampling. Required range: `0 <= x <= 1` */
		min_p?: number | null;
		/** Typical-p sampling is an alternative to nucleus sampling. It considers the most typical tokens whose cumulative probability is at most typical_p. Required range: `0 <= x <= 1` */
		typical_p?: number | null;
		/** Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim. Reasonable value is around 0.1 to 1 if the aim is to just reduce repetitive samples somewhat. If the aim is… */
		frequency_penalty?: number | null;
		/** Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics. Reasonable value is around 0.1 to 1 if the aim is to just reduce repetitive samples somewhat. If the aim is to strongly… */
		presence_penalty?: number | null;
		/** Applies a penalty to repeated tokens to discourage or encourage repetition. A value of `1.0` means no penalty, allowing free repetition. Values above `1.0` penalize repetition, reducing the likelihood of repeating tokens. Values between `0.0` and `1.0` reward repetition, increasing the chance of… */
		repetition_penalty?: number | null;
		/** Defines the target perplexity for the Mirostat algorithm. Perplexity measures the unpredictability of the generated text, with higher values encouraging more diverse and creative outputs, while lower values prioritize predictability and coherence. The algorithm dynamically adjusts the token… */
		mirostat_target?: number | null;
		/** Specifies the learning rate for the Mirostat sampling algorithm, which controls how quickly the model adjusts its token distribution to maintain the target perplexity. A smaller value slows down the adjustments, leading to more stable but gradual shifts, while higher values speed up corrections… */
		mirostat_lr?: number | null;
		/** Random seed for deterministic sampling. */
		seed?: number | null;
		/** Include log probabilities in the response. This accepts either a boolean or an integer: If set to `true`, log probabilities are included and the number of alternatives can be controlled via `top_logprobs` (OpenAI-compatible behavior). If set to an integer N, include log probabilities for up to N… */
		logprobs?: (number | boolean) | null;
		/** An integer specifying the number of most likely tokens to return at each token position, each with an associated log probability. Must be between 0 and the deployment's `--max-logprobs` limit (5 by default). When `logprobs` is set, `top_logprobs` can be used to modify how many top log… */
		top_logprobs?: number | null;
		/** Opt-in sampling mask metadata for generated tokens. When set to `"count"`, each generated token in the new logprobs format includes the number of token logits still eligible for sampling after filters such as top_p and top_k are applied. `"non_zero_list"` additionally returns active token IDs in… */
		sampling_mask?: 'count' | 'non_zero_list' | 'non_zero_buffer' | null;
		/** Echo back the prompt in addition to the completion. */
		echo?: boolean | null;
		/** Echo back the last N tokens of the prompt in addition to the completion. This is useful for obtaining logprobs of the prompt suffix but without transferring too much data. Passing `echo_last=len(prompt)` is the same as `echo=True` */
		echo_last?: number | null;
		/** This setting controls whether the model should ignore the End of Sequence (EOS) token. When set to `True`, the model will continue generating tokens even after the EOS token is produced. By default, it stops when the EOS token is reached. */
		ignore_eos?: boolean;
		/** What to do if the token count of prompt plus `max_tokens` exceeds the model's context window. Passing `truncate` limits the `max_tokens` to at most `context_window_length - prompt_length`. This is the default. Passing `error` would trigger a request error. The default of `'truncate'` is selected… */
		context_length_exceeded_behavior?: 'error' | 'truncate';
		/** Allows to force the model to produce specific output format. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is valid JSON. If `"type"` is `"json_schema"`, a JSON schema must be provided. E.g., `response_format = {"type": "json_schema",… */
		response_format?: FireworksCompletionsResponseFormatInput | null;
		/** Modify the likelihood of specified tokens appearing in the completion. Accepts a json object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. */
		logit_bias?: Record<string, number> | null;
		/** Speculative decoding prompt or token IDs to speed up generation. */
		speculation?: (string | Array<number>) | null;
		/** OpenAI-compatible predicted output for speculative decoding. Can be a PredictedOutput object or a simple string. Automatically transformed to speculation. */
		prediction?: (FireworksCompletionsPredictedOutputInput | string) | null;
		/** Additional metadata to store with the request for tracing/distillation. */
		metadata?: Record<string, string> | null;
		/** Controls reasoning generation for raw completions. A positive integer sets a hard thinking-token cap and forces the model''s end-thinking delimiter. On DeepSeek V4.1, integers below 1024 are not a token cap (1-100 is the prompt scale and 101-1023 maps to `''low''`); 1024 or more is sent as… */
		reasoning_effort?:
			| (
					| 'low'
					| 'medium'
					| 'high'
					| 'xhigh'
					| 'max'
					| 'none'
					| 'adaptive'
					| number
					| boolean
			  )
			| null;
		/** Controls how historical assistant reasoning content is included in the prompt for multi-turn conversations. **Accepted values:** - `null`: Use model/template default behavior (for **GLM-4.7**, the model/template default is `'interleaved'`, i.e. historical reasoning is cleared by default) -… */
		reasoning_history?: 'disabled' | 'interleaved' | 'preserved' | null;
		/** Alternative reasoning configuration for raw completions. `budget_tokens` sets a hard thinking-token cap. Raw completions do not apply a conversation template, so the prompt must establish the intended reasoning state. */
		thinking?:
			| (
					| FireworksCompletionsThinkingConfigEnabledInput
					| FireworksCompletionsThinkingConfigDisabledInput
					| FireworksCompletionsThinkingConfigAdaptiveInput
			  )
			| null;
		/** Return token IDs alongside text to avoid retokenization drift. */
		return_token_ids?: boolean | null;
		/** The prompt to generate completions for. It can be a single string or an array of strings. It can also be an array of integers or an array of integer arrays, which allows to pass already tokenized prompt. If multiple prompts are specified, several choices with corresponding `index` will be… */
		prompt: string | Array<string> | Array<number> | Array<Array<number>>;
		/** The list of base64 encoded images for visual language completition generation. They should be formatted as MIME_TYPE,<base64 encoded str> eg. data:image/jpeg;base64,<base64 encoded str> Additionally, the number of images provided should match the number of image placeholder tokens in the prompt… */
		images?: (Array<string> | Array<Array<string>>) | null;
	};
	'loraAdapters.create': {
		/** Merges new addon to the base model, while unmerging/deleting any existing addon in the deployment. Must be specified for hot reload deployments */
		replaceMergedAddon?: boolean;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** Description of the resource. */
		description?: string;
		model?: string;
		/** The resource name of the base deployment the model is deployed to. */
		deployment?: string;
		/** If true, this is the default target when querying this model without the `#<deployment>` suffix. The first deployment a model is deployed to will have this field set to true. */
		default?: boolean;
		serverless?: boolean;
		/** If true, the deployed model will be publicly reachable. */
		public?: boolean;
	};
	'loraAdapters.delete': {
		/** The Account Id */
		account_id: string;
		/** The Deployed Model Id */
		deployed_model_id: string;
	};
	'loraAdapters.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Deployed Model Id */
		deployed_model_id: string;
	};
	'loraAdapters.list': {
		/** The maximum number of deployed models to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListDeployedModels call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListDeployedModels must match the call that provided the page token. */
		pageToken?: string;
		/** Only depoyed models satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'loraAdapters.update': {
		/** The Account Id */
		account_id: string;
		/** The Deployed Model Id */
		deployed_model_id: string;
		displayName?: string;
		/** Description of the resource. */
		description?: string;
		model?: string;
		/** The resource name of the base deployment the model is deployed to. */
		deployment?: string;
		/** If true, this is the default target when querying this model without the `#<deployment>` suffix. The first deployment a model is deployed to will have this field set to true. */
		default?: boolean;
		serverless?: boolean;
		/** If true, the deployed model will be publicly reachable. */
		public?: boolean;
	};
	'models.create': {
		/** The Account Id */
		account_id: string;
		/** The properties of the Model being created. */
		model?: FireworksGatewayGatewayModelInput;
		/** ID of the model. */
		modelId: string;
		/** The resource name of the BYOC cluster to which this model belongs. e.g. accounts/my-account/clusters/my-cluster. Empty if it belongs to a Fireworks cluster. */
		cluster?: string;
	};
	'models.delete': {
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
	};
	'models.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
	};
	'models.getDownloadUrl': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
	};
	'models.getUploadUrl': {
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
		/** A mapping from the file name to its size in bytes. */
		filenameToSize: Record<string, string>;
		/** If true, enable resumable upload instead of PUT. */
		enableResumableUpload?: boolean;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** Required for FIREWORKS_MANAGED models. The caller sends plaintext bytes to the storage proxy, which encrypts before writing the object. Older clients that encrypt locally must fail closed rather than double-encrypt. */
		acceptServerSideEncryption?: boolean;
	};
	'models.list': {
		/** The maximum number of models to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListModels call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListModels must match the call that provided the page token. */
		pageToken?: string;
		/** Only model satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'models.prepare': {
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
		precision?: FireworksGatewayDeploymentPrecisionInput;
		readMask?: string;
		/** Number of accelerators (GPUs) to use for quantization. Defaults to 8 if unset. */
		acceleratorCount?: number;
		/** If true, abort an active prepare job and clear prepare tracking state. No new prepare job is launched in this request. */
		abort?: boolean;
	};
	'models.update': {
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
		/** Human-readable display name of the model. e.g. "My Model" Must be fewer than 64 characters long. */
		displayName?: string;
		/** The description of the model. Must be fewer than 1000 characters long. */
		description?: string;
		/** The kind of model. If not specified, the default is HF_PEFT_ADDON. */
		kind?: FireworksGatewayGatewayModelKindInput;
		/** The URL to GitHub repository of the model. */
		githubUrl?: string;
		/** The URL to the Hugging Face model. */
		huggingFaceUrl?: string;
		/** Base model details. Required if kind is HF_BASE_MODEL. Must not be set otherwise. */
		baseModelDetails?: FireworksGatewayGatewayBaseModelDetailsInput;
		/** PEFT addon details. Required if kind is HF_PEFT_ADDON or HF_TEFT_ADDON. */
		peftDetails?: FireworksGatewayGatewayPEFTDetailsInput;
		/** TEFT addon details. Required if kind is HF_TEFT_ADDON. Must not be set otherwise. */
		teftDetails?: FireworksGatewayGatewayTEFTDetailsInput;
		/** If true, the model will be publicly readable. */
		public?: boolean;
		/** If set, the Chat Completions API will be enabled for this model. */
		conversationConfig?: FireworksGatewayGatewayConversationConfigInput;
		/** The maximum context length supported by the model. */
		contextLength?: number;
		/** If set, images can be provided as input to the model. */
		supportsImageInput?: boolean;
		/** If set, tools (i.e. functions) can be provided as input to the model, and the model may respond with one or more tool calls. */
		supportsTools?: boolean;
		/** The default draft model to use when creating a deployment. May be a model resource name or the in-checkpoint literals "mtp" or "dspark". A deployment may still auto-select a compatible in-checkpoint drafter when this is empty. */
		defaultDraftModel?: string;
		/** The default draft token count to use when creating a deployment. Must be specified if default_draft_model is specified. */
		defaultDraftTokenCount?: number;
		/** If specified, this is the date when the serverless deployment of the model will be taken down. */
		deprecationDate?: FireworksGatewayTypeDateInput;
		/** Whether this model supports LoRA. */
		supportsLora?: boolean;
		/** If true, the model will use the Hugging Face apply_chat_template API to apply the chat template. */
		useHfApplyChatTemplate?: boolean;
		/** The maximum context length supported by the model. */
		trainingContextLength?: number;
		snapshotType?: FireworksGatewayModelSnapshotTypeInput;
		/** If true, SFT jobs for this base model use service-mode (StatefulSet + orchestration sidecar) instead of the legacy batch Job path. */
		useTrainingV2?: boolean;
	};
	'models.validateUpload': {
		/** If true, skip the Hugging Face config validation. */
		skipHfConfigValidation?: boolean;
		/** Deprecated and ignored. Config validation never executes remote model code. */
		trustRemoteCode?: boolean;
		/** If true, skip tokenizer and parameter name validation. */
		configOnly?: boolean;
		/** The Account Id */
		account_id: string;
		/** The Model Id */
		model_id: string;
	};
	'policy.get': {
		/** The Account Id */
		account_id: string;
	};
	'policy.update': {
		/** The Account Id */
		account_id: string;
		/** Per-account default permissions. If unset, defaults to allow-all. This powers the UI's "Default" row. */
		defaultPermissions?: FireworksGatewayPolicySettingsModelPermissionsInput;
		/** Per-model override rows. A model not listed here uses default_permissions. */
		rules?: Array<FireworksGatewayPolicySettingsModelAccessRuleInput>;
		/** Whether new customer-data resources for this account must be CMEK-encrypted. Readable by the account, but only a Fireworks superuser can change it (the write path gates this explicitly). Enabling requires a READY primary ExternalKey. */
		cmekRequired?: boolean;
		/** Restricts serving to one geography when set. An absent value leaves the account unrestricted. */
		residency?: FireworksGatewayGatewayMultiRegionInput;
		/** Zero Data Retention policy for the account. When absent, ZDR is not enforced. Independent of model access permissions and CMEK. */
		zeroDataRetention?: FireworksGatewayPolicySettingsZeroDataRetentionPolicyInput;
		/** How long trace request and response content is kept after each trace starts: a whole number of days from 1 to 90. Unset means 90 days, and responses report the effective value. Trace metadata is kept regardless. */
		traceContentRetention?: string;
		/** Public IPv4 or IPv6 addresses and CIDR ranges the account's API keys may be used from. Empty means the allowlist is off. Saved in canonical CIDR form, deduplicated, in the order given; a single address is saved as a /32 or /128. Changes only when named in the update mask. */
		ipAllowlist?: Array<string>;
		/** When true, third-party models are disabled unless a rule enables them. False, the zero value, keeps today's enabled-by-default behavior. */
		thirdPartyModelsDisabledByDefault?: boolean;
		/** Per-model overrides, keyed by `model_id` from `ListThirdPartyModels`. Unlisted models follow third_party_models_disabled_by_default. Writes do not check the catalog, so a rule is kept when its model is delisted. */
		thirdPartyModelRules?: Array<FireworksGatewayPolicySettingsThirdPartyModelAccessRuleInput>;
	};
	'quotas.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Quota Id */
		quota_id: string;
	};
	'quotas.list': {
		/** The maximum number of quotas to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListQuotas call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListQuotas must match the call that provided the page token. */
		pageToken?: string;
		/** Only quota satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'quotas.update': {
		/** If true, and the quota does not exist, it will be created. */
		allowMissing?: boolean;
		/** The Account Id */
		account_id: string;
		/** The Quota Id */
		quota_id: string;
		/** The value of the quota being enforced. This may be lower than the max_value if the user manually lowers it. */
		value?: string;
		/** The maximum approved value. */
		maxValue?: string;
	};
	'reinforcementJobs.create': {
		/** ID of the RLOR trainer job, a random UUID will be generated if not specified. */
		rlorTrainerJobId?: string;
		/** Optional validated training-shape selector for service-mode launches. Accepted formats: - accounts/{account}/trainingShapes/{shape} - accounts/{account}/trainingShapes/{shape}/versions/{version} - accounts/{account}/trainingShapes/{shape}/versions/latest When a shape (without /versions/*) is… */
		trainingShape?: string;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** The name of the dataset used for training. */
		dataset?: string;
		/** The name of a separate dataset to use for evaluation. */
		evaluationDataset?: string;
		/** Whether to auto-carve the dataset for eval. */
		evalAutoCarveout?: boolean;
		/** Common training configurations. */
		trainingConfig?: FireworksGatewayGatewayBaseTrainingConfigInput;
		/** A list of reward metrics to use for training in format of "<reward_name>=<weight>". */
		rewardWeights?: Array<string>;
		/** The Weights & Biases team/user account for logging training progress. */
		wandbConfig?: FireworksGatewayGatewayWandbConfigInput;
		/** The AWS configuration for S3 dataset access. */
		awsS3Config?: FireworksGatewayGatewayAwsS3ConfigInput;
		/** The Azure configuration for Azure Blob Storage dataset access. */
		azureBlobStorageConfig?: FireworksGatewayGatewayAzureBlobStorageConfigInput;
		keepAlive?: boolean;
		/** Rollout deployment name associated with this RLOR trainer job. This is optional. If not set, trainer will not trigger weight sync to rollout engine. */
		rolloutDeploymentName?: string;
		/** Reinforcement learning loss method + hyperparameters for the underlying trainer. */
		lossConfig?: FireworksGatewayGatewayReinforcementLearningLossConfigInput;
		/** The number of nodes to use for the fine-tuning job. If not specified, the default is 1. */
		nodeCount?: number;
		serviceMode?: boolean;
		/** The deployment ID used for hot loading. When set, checkpoints are saved to this deployment's hot load bucket, enabling weight swaps on inference. Only valid for service-mode or keep-alive jobs. */
		hotLoadDeploymentId?: string;
		/** Scheduling purpose for this job. */
		purpose?: FireworksGatewayGatewayPurposeInput;
		/** When true, run the trainer in forward-only mode (no backward/optimizer). Used for reference models in GRPO that only need forward passes. */
		forwardOnly?: boolean;
		/** For managed service use only. Users do not need to set this field. */
		managedBy?: string;
		/** Data-parallel replica count for service-mode trainers. When unset or 0, defaults to 1. Values greater than 1 launch replicated HSDP training. */
		trainerReplicaCount?: number;
		/** Whether to require the account's reservation capacity. Shared trainer capacity is not used. */
		useReservation?: boolean;
		/** Trainer inactivity timeout. The trainer reports tracked activity, including trainer API operations and active-session heartbeats. If no tracked activity is observed for this duration, the trainer is automatically stopped. When unset or 0, defaults to 60 minutes. Values above 3 hours are rejected. */
		inactivityTimeout?: string;
		/** Disable trainer inactivity cleanup. Only supported for trainers created under the fireworks account. Existing trainers may still return this value. */
		disableInactivityCleanup?: boolean;
		/** If specified, this job will consume from the specified reservation. If not specified, the job consumes non-targeted reservations or uses the on-demand pool. */
		reservationTarget?: string;
	};
	'reinforcementJobs.delete': {
		/** The Account Id */
		account_id: string;
		/** The Rlor Trainer Job Id */
		rlor_trainer_job_id: string;
	};
	'reinforcementJobs.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Rlor Trainer Job Id */
		rlor_trainer_job_id: string;
	};
	'reinforcementJobs.list': {
		/** The maximum number of fine-tuning jobs to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListRlorTuningJobs call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListRlorTuningJobs must match the call that provided the page token. */
		pageToken?: string;
		/** Filter criteria for the returned jobs. See https://google.aip.dev/160 for the filter syntax specification. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** If true, include archived (post-delete retention) jobs in the response. Archived jobs are inert (no resources running, no further billing) but their checkpoints remain promotable until the retention window expires. Default false matches the customer-facing list semantics — archived jobs are… */
		includeArchived?: boolean;
		/** The Account Id */
		account_id: string;
	};
	'reinforcementJobs.resume': {
		/** The Account Id */
		account_id: string;
		/** The Rlor Trainer Job Id */
		rlor_trainer_job_id: string;
	};
	'reranking.run': {
		/** The name of the reranker model to use. */
		model?: string | null;
		/** The search query to use for reranking documents. */
		query: string;
		/** A list of documents to rerank. Each document is a string. */
		documents: Array<string>;
		/** The number of most relevant documents to return. If not specified, all documents are returned. */
		top_n?: number | null;
		/** Whether to return the document text in the response. Defaults to true. */
		return_documents?: boolean;
		/** Optional task description to guide the reranking process. */
		task?: string | null;
	};
	'reservations.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Reservation Id */
		reservation_id: string;
	};
	'reservations.list': {
		/** The maximum number of reservations to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListReservations call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListReservations must match the call that provided the page token. */
		pageToken?: string;
		/** Only reservations satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by… */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'responses.create': {
		/** The model to use for generating the response. Example: `accounts/<ACCOUNT_ID>/models/<MODEL_ID>`. */
		model: string;
		/** The input to the model. Can be a simple text string or a list of message objects for complex inputs with multiple content types. */
		input: string | Array<Record<string, FireworksJsonValue>>;
		/** The ID of a previous response to continue the conversation from. When provided, the conversation history from that response will be automatically loaded. */
		previous_response_id?: string | null;
		/** System instructions that guide the model's behavior throughout the conversation. Similar to a system message. */
		instructions?: string | null;
		/** The maximum number of tokens that can be generated in the response. Must be at least 1. If not specified, the model will generate up to its maximum context length. */
		max_output_tokens?: number | null;
		/** The maximum number of tool calls allowed in a single response. Useful for controlling costs and limiting tool execution. Must be at least 1. */
		max_tool_calls?: number | null;
		/** Set of up to 16 key-value pairs that can be attached to the response. Useful for storing additional information in a structured format. */
		metadata?: Record<string, FireworksJsonValue> | null;
		/** Whether to enable parallel function calling during tool use. When true, the model can call multiple tools simultaneously. Default is True. */
		parallel_tool_calls?: boolean | null;
		/** Configuration for reasoning output. When enabled, the model will return its reasoning process along with the response. */
		reasoning?: Record<string, FireworksJsonValue> | null;
		/** Whether to store the response. When set to false, the response will not be stored and will not be retrievable via the API. This is useful for ephemeral or sensitive data. Default is True. */
		store?: boolean | null;
		stream?: false;
		/** The sampling temperature to use, between 0 and 2. Higher values like 0.8 make output more random, while lower values like 0.2 make it more focused and deterministic. Default is 1.0. */
		temperature?: number | null;
		/** Text generation configuration parameters. Used for advanced text generation settings. */
		text?: Record<string, FireworksJsonValue> | null;
		/** Controls which (if any) tool the model should use. Can be 'none' (never call tools), 'auto' (model decides), 'required' (must call at least one tool), or an object specifying a particular tool to call. Default is 'auto'. */
		tool_choice?: (string | Record<string, FireworksJsonValue>) | null;
		/** A list of MCP tools the model may call. */
		tools?: Array<Record<string, FireworksJsonValue>> | null;
		/** An alternative to temperature sampling, called nucleus sampling, where the model considers the results of tokens with top_p probability mass. So 0.1 means only tokens comprising the top 10% probability mass are considered. Default is 1.0. We generally recommend altering this or temperature but… */
		top_p?: number | null;
		/** The truncation strategy to use for the context when it exceeds the model's maximum length. Can be 'auto' (automatically truncate) or 'disabled' (return error if context too long). Default is 'disabled'. */
		truncation?: string | null;
		/** A unique identifier representing your end-user, which can help Fireworks to monitor and detect abuse. This can be a username, email, or any other unique identifier. */
		user?: string | null;
	};
	'responses.delete': {
		/** The ID of the response to delete */
		response_id: string;
	};
	'responses.get': {
		response_id: string;
	};
	'responses.list': {
		limit?: number;
		after?: string | null;
		before?: string | null;
	};
	'routers.create': {
		/** ID of the router. */
		routerId?: string;
		/** The Account Id */
		account_id: string;
		displayName?: string;
		/** The deployment names to be covered by the router. */
		deployments?: Array<string>;
		/** The model name to route requests to. model is only applicable to single-region deployments. For multi-region deployments, model must be empty. */
		model?: string;
		weightedRandom?: FireworksGatewayGatewayWeightedRandomStrategyInput;
		evenLoad?: FireworksGatewayGatewayEvenLoadStrategyInput;
		/** True if the router is public (any account can query the underlying workload), false if the router is private (only the account that owns the router can query the underlying workload). */
		public?: boolean;
	};
	'routers.delete': {
		/** The Account Id */
		account_id: string;
		/** The Router Id */
		router_id: string;
	};
	'routers.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Router Id */
		router_id: string;
	};
	'routers.list': {
		/** The maximum number of routers to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListRouters call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListRouters must match the call that provided the page token. */
		pageToken?: string;
		/** Filter criteria for the returned routers. See https://google.aip.dev/160 for the filter syntax specification. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'routers.update': {
		/** The Account Id */
		account_id: string;
		/** The Router Id */
		router_id: string;
		displayName?: string;
		/** The deployment names to be covered by the router. */
		deployments?: Array<string>;
		/** The model name to route requests to. model is only applicable to single-region deployments. For multi-region deployments, model must be empty. */
		model?: string;
		weightedRandom?: FireworksGatewayGatewayWeightedRandomStrategyInput;
		evenLoad?: FireworksGatewayGatewayEvenLoadStrategyInput;
		/** True if the router is public (any account can query the underlying workload), false if the router is private (only the account that owns the router can query the underlying workload). */
		public?: boolean;
	};
	'secrets.create': {
		/** The Account Id */
		account_id: string;
		name: string;
		keyName: string;
		/** The secret value. This field is INPUT_ONLY and will not be returned in GET or LIST responses for security reasons. The value is only accepted when creating or updating secrets. */
		value?: string;
	};
	'secrets.delete': {
		/** The Account Id */
		account_id: string;
		/** The Secret Id */
		secret_id: string;
	};
	'secrets.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The Secret Id */
		secret_id: string;
	};
	'secrets.list': {
		pageSize?: number;
		pageToken?: string;
		/** Unused but required to use existing ListRequest functionality. */
		filter?: string;
		/** Unused but required to use existing ListRequest functionality. */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'secrets.update': {
		/** The Account Id */
		account_id: string;
		/** The Secret Id */
		secret_id: string;
		keyName: string;
		/** The secret value. This field is INPUT_ONLY and will not be returned in GET or LIST responses for security reasons. The value is only accepted when creating or updating secrets. */
		value?: string;
	};
	'users.apiKeys.create': {
		/** The Account Id */
		account_id: string;
		/** The User Id */
		user_id: string;
		/** The API key to be created. */
		apiKey: FireworksGatewayGatewayApiKeyInput;
	};
	'users.apiKeys.delete': {
		/** The Account Id */
		account_id: string;
		/** The User Id */
		user_id: string;
		/** The key ID for the API key. */
		keyId: string;
	};
	'users.apiKeys.list': {
		/** Number of API keys to return in the response. Pagination support to be added. */
		pageSize?: number;
		/** Token for fetching the next page of results. Pagination support to be added. */
		pageToken?: string;
		/** Field for filtering results. */
		filter?: string;
		/** Field for ordering results. */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The User Id */
		user_id: string;
	};
	'users.create': {
		/** The user ID to use in the user name. e.g. my-user If not specified, a default ID is generated from user.email. */
		userId?: string;
		/** The Account Id */
		account_id: string;
		/** Human-readable display name of the user. e.g. "Alice" Must be fewer than 64 characters long. */
		displayName?: string;
		serviceAccount?: boolean;
		/** The user's role: admin, user, contributor, inference-user, or custom. When set to "custom", the user's permissions are governed by permission_preset. */
		role: string;
		/** The user's email address. */
		email?: string;
		/** The permission preset for this user. Only valid when role is "custom". */
		permissionPreset?: string;
	};
	'users.get': {
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
		/** The User Id */
		user_id: string;
	};
	'users.list': {
		/** The maximum number of users to return. The maximum page_size is 200, values above 200 will be coerced to 200. If unspecified, the default is 50. */
		pageSize?: number;
		/** A page token, received from a previous ListUsers call. Provide this to retrieve the subsequent page. When paginating, all other parameters provided to ListUsers must match the call that provided the page token. */
		pageToken?: string;
		/** Only users satisfying the provided filter (if specified) will be returned. See https://google.aip.dev/160 for the filter grammar. */
		filter?: string;
		/** A comma-separated list of fields to order by. e.g. "foo,bar" The default sort order is ascending. To specify a descending order for a field, append a " desc" suffix. e.g. "foo desc,bar" Subfields are specified with a "." character. e.g. "foo.bar" If not specified, the default order is by "name". */
		orderBy?: string;
		/** The fields to be returned in the response. If empty or "*", all fields will be returned. */
		readMask?: string;
		/** The Account Id */
		account_id: string;
	};
	'users.update': {
		/** The Account Id */
		account_id: string;
		/** The User Id */
		user_id: string;
		/** Human-readable display name of the user. e.g. "Alice" Must be fewer than 64 characters long. */
		displayName?: string;
		serviceAccount?: boolean;
		/** The user's role: admin, user, contributor, inference-user, or custom. When set to "custom", the user's permissions are governed by permission_preset. */
		role: string;
		/** The user's email address. */
		email?: string;
		/** The permission preset for this user. Only valid when role is "custom". */
		permissionPreset?: string;
	};
};

export type FireworksOperationOutputs = {
	'accelerators.getUsage': FireworksGatewayGatewayGetAccountAcceleratorUsageResponse;
	'accounts.get': FireworksGatewayGatewayAccount;
	'accounts.list': FireworksGatewayGatewayListAccountsResponse;
	'auditLogs.list': FireworksGatewayGatewayListAuditLogsResponse;
	'batchInferenceJobs.create': FireworksGatewayGatewayBatchInferenceJob;
	'batchInferenceJobs.delete': Record<string, FireworksJsonValue>;
	'batchInferenceJobs.get': FireworksGatewayGatewayBatchInferenceJob;
	'batchInferenceJobs.list': FireworksGatewayGatewayListBatchInferenceJobsResponse;
	'billing.getSummary': FireworksGatewayGatewayGetBillingSummaryResponse;
	'billing.getUsage': FireworksGatewayGatewayAccountUsage;
	'billing.queryCosts': FireworksGatewayGatewayQueryUsageCostsResponse;
	'datasets.delete': Record<string, FireworksJsonValue>;
	'datasets.get': FireworksGatewayGatewayDataset;
	'datasets.list': FireworksGatewayGatewayListDatasetsResponse;
	'deploymentShapes.get': FireworksGatewayGatewayDeploymentShape;
	'deploymentShapes.versions.get': FireworksGatewayGatewayDeploymentShapeVersion;
	'deploymentShapes.versions.list': FireworksGatewayGatewayListDeploymentShapeVersionsResponse;
	'deploymentShapes.versions.match': FireworksGatewayGatewayListDeploymentShapeVersionsResponse;
	'deployments.create': FireworksGatewayGatewayDeployment;
	'deployments.delete': Record<string, FireworksJsonValue>;
	'deployments.get': FireworksGatewayGatewayDeployment;
	'deployments.list': FireworksGatewayGatewayListDeploymentsResponse;
	'deployments.scale': Record<string, FireworksJsonValue>;
	'deployments.undelete': FireworksGatewayGatewayDeployment;
	'deployments.update': FireworksGatewayGatewayDeployment;
	'dpoJobs.create': FireworksGatewayGatewayDpoJob;
	'dpoJobs.delete': Record<string, FireworksJsonValue>;
	'dpoJobs.get': FireworksGatewayGatewayDpoJob;
	'dpoJobs.getMetricsUrl': FireworksGatewayGatewayGetDpoJobMetricsFileResponse;
	'dpoJobs.list': FireworksGatewayGatewayListDpoJobsResponse;
	'dpoJobs.resume': FireworksGatewayGatewayDpoJob;
	'embeddings.create': FireworksCreatesAnEmbeddingVectorRepresentingTheInputTextCreateEmbeddingResponse;
	'fineTuningJobs.create': FireworksGatewayGatewaySupervisedFineTuningJob;
	'fineTuningJobs.delete': Record<string, FireworksJsonValue>;
	'fineTuningJobs.get': FireworksGatewayGatewaySupervisedFineTuningJob;
	'fineTuningJobs.list': FireworksGatewayGatewayListSupervisedFineTuningJobsResponse;
	'fineTuningJobs.resume': FireworksGatewayGatewaySupervisedFineTuningJob;
	'inference.generateChat': FireworksCompletionsChatCompletionResponse;
	'inference.generateMessage': FireworksAnthropicMessagesAnthropicMessage;
	'inference.generateText': FireworksCompletionsCompletionResponse;
	'loraAdapters.create': FireworksGatewayGatewayDeployedModel;
	'loraAdapters.delete': Record<string, FireworksJsonValue>;
	'loraAdapters.get': FireworksGatewayGatewayDeployedModel;
	'loraAdapters.list': FireworksGatewayGatewayListDeployedModelsResponse;
	'loraAdapters.update': FireworksGatewayGatewayDeployedModel;
	'models.create': FireworksGatewayGatewayModel;
	'models.delete': Record<string, FireworksJsonValue>;
	'models.get': FireworksGatewayGatewayModel;
	'models.getDownloadUrl': FireworksGatewayGatewayGetModelDownloadEndpointResponse;
	'models.getUploadUrl': FireworksGatewayGatewayGetModelUploadEndpointResponse;
	'models.list': FireworksGatewayGatewayListModelsResponse;
	'models.prepare': Record<string, FireworksJsonValue>;
	'models.update': FireworksGatewayGatewayModel;
	'models.validateUpload': FireworksGatewayGatewayValidateModelUploadResponse;
	'policy.get': FireworksGatewayGatewayPolicySettings;
	'policy.update': FireworksGatewayGatewayPolicySettings;
	'quotas.get': FireworksGatewayGatewayQuota;
	'quotas.list': FireworksGatewayGatewayListQuotasResponse;
	'quotas.update': FireworksGatewayGatewayQuota;
	'reinforcementJobs.create': FireworksGatewayGatewayRlorTrainerJob;
	'reinforcementJobs.delete': Record<string, FireworksJsonValue>;
	'reinforcementJobs.get': FireworksGatewayGatewayRlorTrainerJob;
	'reinforcementJobs.list': FireworksGatewayGatewayListRlorTrainerJobsResponse;
	'reinforcementJobs.resume': FireworksGatewayGatewayRlorTrainerJob;
	'reranking.run': FireworksRerankDocumentsCreateRerankResponse;
	'reservations.get': FireworksGatewayGatewayReservation;
	'reservations.list': FireworksGatewayGatewayListReservationsResponse;
	'responses.create': FireworksResponsesResponse;
	'responses.delete': FireworksResponsesDeleteResponse;
	'responses.get': FireworksResponsesResponse;
	'responses.list': FireworksResponsesResponseList;
	'routers.create': FireworksGatewayGatewayRouter;
	'routers.delete': Record<string, FireworksJsonValue>;
	'routers.get': FireworksGatewayGatewayRouter;
	'routers.list': FireworksGatewayGatewayListRoutersResponse;
	'routers.update': FireworksGatewayGatewayRouter;
	'secrets.create': FireworksGatewayGatewaySecret;
	'secrets.delete': Record<string, FireworksJsonValue>;
	'secrets.get': FireworksGatewayGatewaySecret;
	'secrets.list': FireworksGatewayGatewayListSecretsResponse;
	'secrets.update': FireworksGatewayGatewaySecret;
	'users.apiKeys.create': FireworksGatewayGatewayApiKey;
	'users.apiKeys.delete': Record<string, FireworksJsonValue>;
	'users.apiKeys.list': FireworksGatewayGatewayListApiKeysResponse;
	'users.create': FireworksGatewayGatewayUser;
	'users.get': FireworksGatewayGatewayUser;
	'users.list': FireworksGatewayGatewayListUsersResponse;
	'users.update': FireworksGatewayGatewayUser;
};
