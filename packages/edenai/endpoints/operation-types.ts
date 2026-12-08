// Generated from Eden AI's OpenAPI spec (https://api.edenai.run/v3/openapi.json and https://api.edenai.run/v3/manage/openapi.json,
// fetched 2026-12-08); edenai-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type EdenAIJsonValue =
	| null
	| boolean
	| number
	| string
	| EdenAIJsonValue[]
	| { [key: string]: EdenAIJsonValue | undefined };

export const EDENAI_OPERATION_IDS = [
	'account.whoami',
	'apiKeys.create',
	'apiKeys.get',
	'apiKeys.getUsage',
	'apiKeys.list',
	'apiKeys.revoke',
	'apiKeys.rotate',
	'apiKeys.update',
	'asyncJobs.create',
	'asyncJobs.delete',
	'asyncJobs.get',
	'asyncJobs.list',
	'audio.listSpeechModels',
	'audio.listTranscriptionModels',
	'audio.listVoices',
	'audio.speak',
	'audio.transcribe',
	'batches.cancel',
	'batches.create',
	'batches.get',
	'batches.getResults',
	'batches.list',
	'billing.downloadStatementCsv',
	'billing.downloadStatementPdf',
	'billing.get',
	'billing.getContacts',
	'billing.getDetails',
	'billing.getInvoice',
	'billing.getStatement',
	'billing.listInvoices',
	'billing.listStatements',
	'chat.complete',
	'collections.addItem',
	'collections.create',
	'collections.delete',
	'collections.deleteItem',
	'collections.get',
	'collections.list',
	'collections.listItems',
	'decisions.create',
	'decisions.listModels',
	'embeddings.create',
	'embeddings.listModels',
	'files.deleteAll',
	'files.deleteMany',
	'files.download',
	'files.get',
	'files.list',
	'files.upload',
	'groups.get',
	'groups.list',
	'groups.removeRole',
	'groups.setRole',
	'guardrails.create',
	'guardrails.delete',
	'guardrails.get',
	'guardrails.list',
	'guardrails.setActive',
	'guardrails.update',
	'images.edit',
	'images.generate',
	'images.listModels',
	'info.getSubfeature',
	'info.listFeatures',
	'info.listSubfeatures',
	'info.listTtsVoices',
	'managementKeys.create',
	'managementKeys.list',
	'managementKeys.revoke',
	'members.get',
	'members.invite',
	'members.list',
	'members.remove',
	'members.removeRole',
	'members.setRole',
	'members.update',
	'messages.countTokens',
	'messages.create',
	'models.list',
	'moderations.create',
	'moderations.listModels',
	'organization.get',
	'organization.update',
	'permissions.list',
	'rerank.create',
	'rerank.listModels',
	'responses.create',
	'responses.delete',
	'responses.get',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.list',
	'roles.update',
	'routingPolicies.delete',
	'routingPolicies.get',
	'routingPolicies.list',
	'routingPolicies.put',
	'search.listModels',
	'search.run',
	'search.runWithProvider',
	'universalAi.run',
	'usage.exportRequests',
	'usage.get',
	'usage.getFacets',
	'usage.getLlm',
	'usage.getLlmModels',
	'usage.getRequest',
	'usage.getRequestVolume',
	'usage.listRequestAttempts',
	'usage.listRequests',
	'videos.create',
	'videos.delete',
	'videos.download',
	'videos.get',
	'videos.list',
	'videos.listModels',
] as const;

export type EdenAIOperationId = (typeof EDENAI_OPERATION_IDS)[number];

/** * `eu` - Europe * `us` - United States * `ap` - Asia-Pacific */
export type EdenAIAllowedRegionsEnumInput = 'eu' | 'us' | 'ap';

export type EdenAIAnthropicContentBlockInput = {
	type: string;
	text?: string | null;
	id?: string | null;
	name?: string | null;
	input?: Record<string, EdenAIJsonValue> | null;
	tool_use_id?: string | null;
	content?: (string | Array<EdenAIJsonValue>) | null;
	is_error?: boolean | null;
	source?: Record<string, EdenAIJsonValue> | null;
	thinking?: string | null;
	signature?: string | null;
};

export type EdenAIAnthropicMessageInput = {
	role: 'user' | 'assistant' | 'system';
	content: string | Array<EdenAIAnthropicContentBlockInput>;
	/** Optional prompt-cache marker. When set, this message becomes a cache boundary: prefix content is stored and reused on subsequent requests to reduce latency and cost. Silently ignored by providers that don't support prompt caching. */
	cache_control?: EdenAICacheControlInput | null;
};

/** * `none` - None * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
export type EdenAIBalanceResetPeriodEnumInput =
	| 'none'
	| 'daily'
	| 'weekly'
	| 'monthly';

/** * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
export type EdenAIBudgetPeriodEnumInput = 'daily' | 'weekly' | 'monthly';

/** Prompt-cache marker. Marks a message (or content part) as a cache boundary so that the prefix up to that point is stored and reused on subsequent requests, reducing latency and cost. Only a single contiguous cache-marked block is stored per request, and providers enforce a minimum token count… */
export type EdenAICacheControlInput = {
	/** Cache type. Currently only 'ephemeral' is supported. */
	type: 'ephemeral';
	/** Optional cache lifetime. */
	ttl?: ('5m' | '1h' | string) | null;
};

/** The trace this call joins. Other keys are accepted and ignored. */
export type EdenAICallerTraceInput = {
	/** The trace the call joins. 32 lowercase hex characters are used as is; any other string is hashed into a trace id, so a label such as `checkout-42` names the same trace every time. */
	trace_id?: string | null;
	/** The span of your app the call runs under. 16 lowercase hex characters are used as is; any other string is hashed into a span id. Without one, the call starts the trace's work under no span. */
	parent_span_id?: string | null;
};

/** One-of-N selection; ``criteria`` maps each option label to its description. */
export type EdenAIChoiceQuestionInput = {
	instructions?:
		| (string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>)
		| null;
	type: 'choice';
	criteria: Record<
		string,
		(string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>) | null
	>;
};

export type EdenAIEasyInputMessageInput = {
	role: 'user' | 'assistant' | 'system' | 'developer';
	content:
		| string
		| Array<
				| EdenAIResponseInputTextInput
				| EdenAIResponseInputImageInput
				| EdenAIResponseInputFileInput
				| Record<string, EdenAIJsonValue>
		  >;
	type?: 'message';
	id?: string | null;
	status?: string | null;
	/** Optional prompt-cache marker. When set, this message becomes a cache boundary: prefix content is stored and reused on subsequent requests to reduce latency and cost. Silently ignored by providers that don't support prompt caching. */
	cache_control?: EdenAICacheControlInput | null;
};

/** Image generation config for Gemini image models (google/gemini-2.5-flash-image). Values are passed through to Gemini's generationConfig.imageConfig. Allowed values may vary by model — see https://ai.google.dev/gemini-api/docs/image-generation. */
export type EdenAIGeminiImageConfigInput = {
	/** Output aspect ratio. Examples: '1:1', '16:9', '9:16', '4:3', '3:4', '21:9'. Allowed set varies by model; see Gemini docs. */
	aspect_ratio?: string | null;
	/** Output resolution. Examples: '1K', '2K', '4K'. '512' is valid on Gemini 3.1 Flash Image only. */
	image_size?: string | null;
};

/** One entry in ``images[]`` (or the ``mask`` value). Exactly one of ``file_id`` or ``image_url`` must be set. */
export type EdenAIImageRefInput = {
	file_id?: string | null;
	image_url?: string | null;
};

/** Extra data the feature listing can embed. */
export type EdenAIInfoIncludeInput = 'schemas';

/** * `sort` - sort * `sticky` - sticky * `allow_fallbacks` - allow_fallbacks * `allowed_providers` - allowed_providers * `ignored_providers` - ignored_providers * `order` - order * `quantizations` - quantizations * `max_price` - max_price * `zero_data_retention` - zero_data_retention * `region` -… */
export type EdenAILockEnumInput =
	| 'sort'
	| 'sticky'
	| 'allow_fallbacks'
	| 'allowed_providers'
	| 'ignored_providers'
	| 'order'
	| 'quantizations'
	| 'max_price'
	| 'zero_data_retention'
	| 'region';

/** * `api_token` - api_token * `sandbox_api_token` - sandbox_api_token */
export type EdenAIManagementKeyCreateTokenTypeEnumInput =
	| 'api_token'
	| 'sandbox_api_token';

/** A price ceiling in USD per MILLION tokens, one bar per direction, either one optional. Unknown keys are refused: a typo on one side (``ouput``) must not silently remove that bar. */
export type EdenAIMaxPriceInput = {
	/** Highest input rate accepted, in USD per million tokens. */
	input?: number | null;
	/** Highest output rate accepted, in USD per million tokens. */
	output?: number | null;
};

/** A per-million-token ceiling; at least one of the two sides. */
export type EdenAIMaxPriceRequestInput = {
	input?: number | null;
	output?: number | null;
};

export type EdenAIMessageInput = {
	/** The role of the message sender (e.g., 'user', 'assistant'). */
	role: 'user' | 'assistant' | 'system' | 'tool' | 'developer' | 'function';
	/** The content of the message: a string, or a list of content parts (text, image_url, input_audio, file, refusal). */
	content?:
		| (
				| string
				| Array<
						| EdenAIMessageTextContentInput
						| EdenAIMessageImageContentInput
						| EdenAIMessageAudioContentInput
						| EdenAIMessageFileContentInput
						| EdenAIMessageRefusalContentInput
				  >
		  )
		| null;
	/** Optional prompt-cache marker. When set, this message becomes a cache boundary: prefix content is stored and reused on subsequent requests to reduce latency and cost. Silently ignored by providers that don't support prompt caching. */
	cache_control?: EdenAICacheControlInput | null;
};

export type EdenAIMessageAudioContentInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'input_audio';
	input_audio: EdenAIMessageAudioInputInput;
};

export type EdenAIMessageAudioInputInput = {
	/** The audio data in base64 format or Http(s) link. */
	data: string;
	/** The format of the audio file (e.g., 'mp3', 'wav'). */
	format?: string | null;
};

export type EdenAIMessageFileB64InputInput = {
	/** The file data in base64 format. */
	file_data: string;
};

export type EdenAIMessageFileContentInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'file';
	file: EdenAIMessageFileUrlInputInput | EdenAIMessageFileB64InputInput;
};

export type EdenAIMessageFileUrlInputInput = {
	/** File identifier: a `file_id` from `POST /v3/upload` (like `file-eden-kuhiiahctna5jjywirtfkraaaa`) or an HTTP(S) URL. */
	file_id: string;
};

export type EdenAIMessageImageContentInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'image_url';
	image_url: EdenAIMessageImageUrlInput;
};

export type EdenAIMessageImageUrlInput = {
	url: string;
};

export type EdenAIMessageRefusalContentInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'refusal';
	/** The refusal message generated by the model. */
	refusal: string;
};

export type EdenAIMessageTextContentInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'text';
	/** The text content of the message. */
	text: string;
};

export type EdenAIModerationImageInputInput = {
	type: 'image_url';
	image_url: EdenAIModerationImageUrlInput;
};

export type EdenAIModerationImageUrlInput = {
	url: string;
};

export type EdenAIModerationTextInputInput = {
	type: 'text';
	text: string;
};

/** Yes/no question, answered as a probability; ``criteria`` may describe the ``true`` and ``false`` outcomes. */
export type EdenAINoulQuestionInput = {
	instructions?:
		| (string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>)
		| null;
	type: 'noul';
	criteria?: Record<
		string,
		(string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>) | null
	> | null;
};

/** Settings applied to every target unless the target overrides them. */
export type EdenAIPolicyDefaultsRequestInput = {
	routing?: EdenAIRoutingPreferencesRequestInput;
	retries?: number;
	/** Params for every model the policy names, as a target or a fallback, and for the caller's fallbacks, unless a target sets its own. A policy it names runs with its own params, never these. */
	params?: EdenAIPolicyParamsRequestInput;
};

/** Request params the policy sends in place of the caller's own value: what a policy saves is what runs, so to let the caller decide a param, don't save it. A ``null`` means unset and is not stored. A value a model cannot take is not sent, never an error; a max is capped at each model's output limit. */
export type EdenAIPolicyParamsRequestInput = {
	/** How much the model thinks before it answers; `none` turns thinking off. The same level buys a different amount of thinking from each provider, so set it per target. * `none` - none * `minimal` - minimal * `low` - low * `medium` - medium * `high` - high * `xhigh` - xhigh * `max` - max */
	reasoning_effort?: EdenAIReasoningEffortEnumInput | null;
	/** The most tokens the answer may use, capped at each model's output limit. Like a max the caller sends, one that does not fit beside the prompt fails the call, so keep it well under the smallest context window among the targets. */
	max_output_tokens?: number | null;
	/** Sampling temperature: higher is more varied, lower more focused. */
	temperature?: number | null;
	/** Nucleus sampling: the share of probability mass the next token is drawn from. */
	top_p?: number | null;
};

/** One candidate model and its per-target overrides. A plain string is ``{"model": …}``. */
export type EdenAIPolicyTargetRequestInput = {
	model: string;
	weight?: number;
	retries?: number;
	routing?: EdenAIRoutingPreferencesRequestInput;
	region?: string;
	/** This target's params, over `defaults.params` per param. */
	params?: EdenAIPolicyParamsRequestInput;
};

/** Marks the end of a reusable prompt prefix (OpenAI GPT-5.6 and newer). Set it on the last content part of the stable prefix you want cached: the prompt up to and including that part is stored and reused on later requests that share it, reducing latency and cost. Providers enforce a minimum token… */
export type EdenAIPromptCacheBreakpointInput = {
	/** Breakpoint mode. Currently only "explicit" is defined; the known value is advertised in the schema but not enforced, so a new provider value works without an Eden AI release. Leave unset for the provider default. */
	mode?: ('explicit' | string) | null;
};

/** Request-level prompt-cache settings (OpenAI GPT-5.6 and newer). Controls how this request's prompt cache behaves — whether caching happens automatically or only on the blocks you mark with ``prompt_cache_breakpoint``, and how long the cache is kept. Ignored by models that don't support prompt… */
export type EdenAIPromptCacheOptionsInput = {
	/** "implicit" (default) caches automatically and also honors any prompt_cache_breakpoint you set; "explicit" caches only the blocks you mark with prompt_cache_breakpoint. Known values are advertised in the schema but not enforced. */
	mode?: ('implicit' | 'explicit' | string) | null;
	/** How long to keep the prompt cache, e.g. "30m". Leave unset for the provider default. Known values are advertised in the schema but not enforced. */
	ttl?: ('30m' | string) | null;
};

/** How to choose between SELLERS of one model — and, with ``@edenai``, how far to trade quality for cost when the platform chooses the model. ``order``, ``allowed_providers``, ``ignored_providers`` and ``max_price`` shape WHICH sellers and in what order; ``sort`` ranks the rest. The seller fields… */
export type EdenAIProviderRoutingPreferencesInput = {
	/** What to optimise for when several providers serve the requested model. Without one, requests are spread across healthy providers on price, speed and reliability, and a provider far slower than the others is avoided. 'cost' picks the cheapest for this request's shape; 'speed' the highest… */
	sort?: 'cost' | 'speed' | 'latency' | 'exact' | null;
	/** Keep a conversation on the provider holding its prompt cache. On by default, and only ever active for models whose providers discount cache reads. Set false to route every request independently instead. Naming an explicit `sort` or an `order` also takes priority over cache affinity. */
	sticky?: boolean | null;
	/** Whether other providers of the same model may be tried when the chosen one fails. On by default. Set false to pin the request to the single best provider: it then fails rather than silently moving to another seller, useful when a cache-warm prompt would cold-miss elsewhere. This governs… */
	allow_fallbacks?: boolean | null;
	/** Only with model='@edenai': how far to trade answer quality for cost when the platform chooses the MODEL. 0 asks for the best model for the request, 10 for the cheapest model that can still handle it, values in between blend the two; omit it to leave the choice to the platform (quality first).… */
	quality_cost?: number | null;
	/** Restrict routing to these providers, e.g. ['openai', 'anthropic']. Only providers that serve the requested model are considered, so an entry that does not sell it is simply inert. If none of them do, the request fails rather than falling back to a provider you excluded. Case-insensitive. Applies… */
	allowed_providers?: Array<string> | null;
	/** Serve this request only from providers that keep no prompts or outputs, and save neither its content nor its response. Applies to every model in the request, including a concrete 'provider/model' and your `fallbacks`: one that is not zero data retention fails the request. It can only add the… */
	zero_data_retention?: boolean | null;
	/** Never route to these providers, e.g. ['deepinfra']. The mirror of `allowed_providers`: an entry that does not sell the requested model is inert, and if the list removes every seller the request fails rather than falling back to one you excluded. Case-insensitive. A provider named in both lists… */
	ignored_providers?: Array<string> | null;
	/** Providers to try first, in this order, e.g. ['azure', 'openai']. They become the head of the fallback chain; the remaining providers of the model follow, ranked by `sort` (or load-balanced on price when no `sort` is given). An entry that does not sell the model is inert. A provider our health… */
	order?: Array<string> | null;
	/** Only route to providers that serve the model at one of these weight precisions, e.g. ['fp8', 'bf16']: the `quantization` each endpoint lists on /v3/models. Include 'unknown' to also accept providers that do not state one, which covers every closed-weight model. If no provider of the model… */
	quantizations?: Array<
		| 'int4'
		| 'int8'
		| 'fp4'
		| 'fp6'
		| 'fp8'
		| 'fp16'
		| 'bf16'
		| 'fp32'
		| 'unknown'
	> | null;
	/** Only route to providers whose listed per-token rates are at or under this price, in USD per MILLION tokens, e.g. {'input': 2.5, 'output': 10}. Either side may be omitted. Providers priced by another unit (per image, per second) are unaffected. If no provider of the model is within the ceiling… */
	max_price?: EdenAIMaxPriceInput | null;
};

/** * `bf16` - bf16 * `fp16` - fp16 * `fp32` - fp32 * `fp4` - fp4 * `fp6` - fp6 * `fp8` - fp8 * `int4` - int4 * `int8` - int8 * `unknown` - unknown */
export type EdenAIQuantizationsEnumInput =
	| 'bf16'
	| 'fp16'
	| 'fp32'
	| 'fp4'
	| 'fp6'
	| 'fp8'
	| 'int4'
	| 'int8'
	| 'unknown';

/** * `none` - none * `minimal` - minimal * `low` - low * `medium` - medium * `high` - high * `xhigh` - xhigh * `max` - max */
export type EdenAIReasoningEffortEnumInput =
	| 'none'
	| 'minimal'
	| 'low'
	| 'medium'
	| 'high'
	| 'xhigh'
	| 'max';

export type EdenAIResponseInputFileInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'input_file';
	file_id?: string | null;
	file_url?: string | null;
	file_data?: string | null;
	filename?: string | null;
};

export type EdenAIResponseInputImageInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'input_image';
	image_url?: string | null;
	file_id?: string | null;
	detail?: 'low' | 'high' | 'auto';
};

/** Non-message input item forwarded to the provider as-is (reasoning, function_call, etc.). */
export type EdenAIResponseInputItemInput = {
	type: string;
	id?: string | null;
};

export type EdenAIResponseInputTextInput = {
	cache_control?: EdenAICacheControlInput | null;
	prompt_cache_breakpoint?: EdenAIPromptCacheBreakpointInput | null;
	type: 'input_text';
	text: string;
};

/** The request ``routing`` object as a policy stores it. A ``null`` means unset: the field then comes from the request or the platform default. */
export type EdenAIRoutingPreferencesRequestInput = {
	sort?: EdenAISortEnumInput | null;
	sticky?: boolean | null;
	allow_fallbacks?: boolean | null;
	allowed_providers?: Array<string> | null;
	ignored_providers?: Array<string> | null;
	order?: Array<string> | null;
	quantizations?: Array<EdenAIQuantizationsEnumInput> | null;
	max_price?: EdenAIMaxPriceRequestInput | null;
	zero_data_retention?: boolean | null;
};

/** Output format for schema information. */
export type EdenAISchemaFormatInput = 'simplified' | 'json_schema';

/** * `manage:read` - Read organization members, keys and usage * `manage:write` - Create, update and revoke keys and members * `manage:mint` - Issue new worker management keys (issuer key) */
export type EdenAIScopesEnumInput =
	| 'manage:read'
	| 'manage:write'
	| 'manage:mint';

/** Ordered rubric; ``criteria[i]`` describes score level ``i``. */
export type EdenAIScoreQuestionInput = {
	instructions?:
		| (string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>)
		| null;
	type: 'score';
	criteria: Array<
		string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>
	>;
};

/** * `cost` - cost * `speed` - speed * `latency` - latency * `exact` - exact */
export type EdenAISortEnumInput = 'cost' | 'speed' | 'latency' | 'exact';

/** * `fallback` - Fallback * `load_balance` - Load balance * `cheapest` - Cheapest * `fastest` - Fastest */
export type EdenAIStrategyEnumInput =
	| 'fallback'
	| 'load_balance'
	| 'cheapest'
	| 'fastest';

/** Reference image for image-to-video generation. Set exactly one of ``file_id`` (an image uploaded to ``POST /v3/upload``) or ``image_url`` (a public http(s) URL to a JPEG or PNG). Base64 data URLs are not accepted: upload the image and pass its ``file_id`` instead. */
export type EdenAIVideoInputReferenceInput = {
	/** Id of an image previously uploaded to /v3/upload. */
	file_id?: string | null;
	/** Public http(s) URL of a JPEG or PNG image. */
	image_url?: string | null;
};

/** * `eu` - Europe * `us` - United States * `ap` - Asia-Pacific */
export type EdenAIAllowedRegionsEnum = string;

export type EdenAIAnthropicContentBlock = {
	type?: string | null;
	text?: string | null;
	id?: string | null;
	name?: string | null;
	input?: Record<string, EdenAIJsonValue> | null;
	tool_use_id?: string | null;
	content?: (string | Array<EdenAIJsonValue>) | null;
	is_error?: boolean | null;
	source?: Record<string, EdenAIJsonValue> | null;
	thinking?: string | null;
	signature?: string | null;
};

/** Response body for POST /v1/messages/count_tokens. */
export type EdenAIAnthropicCountTokensResponse = {
	/** Number of input tokens the request would consume. */
	input_tokens?: number | null;
};

/** Response body for POST /v1/messages (non-streaming). */
export type EdenAIAnthropicMessagesResponse = {
	/** Unique identifier for the message. */
	id?: string | null;
	/** Object type. Always 'message' for this endpoint. */
	type?: string | null;
	/** Conversational role of the response. */
	role?: string | null;
	/** Model that generated the message. */
	model?: string | null;
	/** Ordered list of content blocks produced by the model. */
	content?: Array<EdenAIAnthropicContentBlock> | null;
	/** Reason generation stopped, if known. */
	stop_reason?: string | null;
	/** Custom stop sequence that triggered the stop, if any. */
	stop_sequence?: string | null;
	/** Token usage for the request. */
	usage?: EdenAIAnthropicUsage | null;
};

/** Token usage block returned by the Anthropic Messages API. */
export type EdenAIAnthropicUsage = {
	/** Number of input tokens consumed. */
	input_tokens?: number | null;
	/** Number of output tokens generated. */
	output_tokens?: number | null;
	/** Tokens written to the prompt cache (when prompt caching is used). */
	cache_creation_input_tokens?: number | null;
	/** Tokens read from the prompt cache (when prompt caching is used). */
	cache_read_input_tokens?: number | null;
};

/** * `none` - None * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
export type EdenAIBalanceResetPeriodEnum = string;

/** A page of the caller's batches, newest first. */
export type EdenAIBatchListResponse = {
	/** Always `list`. */
	object?: string | null;
	/** The batches on this page. */
	data?: Array<EdenAIBatchObject> | null;
	/** The id of the first batch on the page. */
	first_id?: string | null;
	/** The id of the last batch on the page: pass it as `after` for the next. */
	last_id?: string | null;
	/** Whether more batches follow this page. */
	has_more?: boolean | null;
};

/** A chat batch. */
export type EdenAIBatchObject = {
	/** The batch id. */
	id?: string | null;
	/** Always `batch`. */
	object?: string | null;
	/** The endpoint every request of the batch calls. */
	endpoint?: string | null;
	/** The model id every line of the batch named, as written: `openai/<model>`, `anthropic/<model>`, `mistral/<model>`, `amazon/<model>@eu` or `vertex/<model>@eu`, or an alias of it. */
	model?: string | null;
	/** Where the batch is in its lifecycle. */
	status?: string | null;
	/** How many requests have finished, refreshed every few minutes. */
	request_counts?: EdenAIBatchRequestCounts | null;
	/** The key/value pairs given at create. */
	metadata?: Record<string, string> | null;
	/** When the batch was created, Unix seconds. */
	created_at?: number | null;
	/** When the batch finished and settled, Unix seconds. */
	finished_at?: number | null;
	/** What the batch billed, in US dollars, once it finished; null before. Each request that succeeded bills its tokens at the model's batch rates; a failed one, or one that never ran, bills zero. A request that succeeded with no token count bills an estimate at the same rates: its prompt tokens, the… */
	cost?: string | null;
	/** Why the batch failed, when it did. */
	error?: string | null;
	/** Whether `GET /v3/batches/{batch_id}/results` is sure to serve this batch, read from the stored batch with no call to the provider: it has finished, was created at the provider, its recorded provider status is ended, and it was created less than 30 days ago, less one hour (29 days on Anthropic,… */
	results_available?: boolean | null;
};

/** How many of the batch's requests have finished, as the provider last reported them. */
export type EdenAIBatchRequestCounts = {
	/** Requests in the batch. */
	total?: number | null;
	/** Requests that succeeded. */
	completed?: number | null;
	/** Requests that failed. */
	failed?: number | null;
};

export type EdenAIBillingAddress = {
	line1?: string | null;
	line2?: string | null;
	city?: string | null;
	postal_code?: string | null;
	state?: string | null;
	country?: string | null;
};

export type EdenAIBillingContact = {
	id?: number | null;
	email?: string | null;
	is_member?: boolean | null;
	email_types?: EdenAIEmailTypesEnum | null;
	added_by?: string | null;
	created_at?: string | null;
};

export type EdenAIBillingContacts = {
	owner_email?: string | null;
	billing_managers?: Array<EdenAIBillingManager> | null;
	max_contacts?: number | null;
	contacts?: Array<EdenAIBillingContact> | null;
};

export type EdenAIBillingDetails = {
	address?: EdenAIBillingAddress | null;
	name?: string | null;
	email?: string | null;
	tax_ids?: Array<EdenAITaxId> | null;
};

export type EdenAIBillingManager = {
	email?: string | null;
	role?: string | null;
};

export type EdenAIBlankEnum = string;

/** * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
export type EdenAIBudgetPeriodEnum = string;

/** Model capability flags. Unknown flags are preserved so consumers keep working when new capabilities are introduced without a coordinated release. */
export type EdenAICapabilities = {
	input_modalities?: Array<string> | null;
	output_modalities?: Array<string> | null;
	supports_reasoning?: boolean | null;
	supports_web_search?: boolean | null;
	/** true when this entry passes the model checks of `/v3/batches`; false when a batch on it is refused (a provider batches do not run on, an id with a region tag or `:` suffix, a model served through region variants, its default variant included, no published batch rate, cached input priced with no… */
	supports_batch?: boolean | null;
	supports_tool_choice?: boolean | null;
	supports_computer_use?: boolean | null;
	supports_prompt_caching?: boolean | null;
	supports_response_schema?: boolean | null;
	supports_system_messages?: boolean | null;
	supports_function_calling?: boolean | null;
	supports_native_streaming?: boolean | null;
	supports_assistant_prefill?: boolean | null;
	supports_embedding_image_input?: boolean | null;
	supports_parallel_function_calling?: boolean | null;
};

/** A single choice in a chat completion response. */
export type EdenAIChatCompletionChoice = {
	/** Position of the choice in the list. */
	index?: number | null;
	/** Message produced by the model for this choice. */
	message?: EdenAIChatCompletionMessage | null;
	/** Reason the model stopped generating tokens. */
	finish_reason?: string | null;
	/** Log probability information for the choice, if requested. */
	logprobs?: Record<string, EdenAIJsonValue> | null;
};

/** Message returned in a chat completion choice. */
export type EdenAIChatCompletionMessage = {
	/** Role of the message author. */
	role?: string | null;
	/** Content of the message. */
	content?: string | null;
	/** Tool calls produced by the model, if any. */
	tool_calls?: Array<Record<string, EdenAIJsonValue>> | null;
	/** Refusal message from the model, if any. */
	refusal?: string | null;
	/** Reasoning trace from the model, when supported by the provider. */
	reasoning_content?: string | null;
};

/** Response body for POST /chat/completions (non-streaming). */
export type EdenAIChatCompletionResponse = {
	/** Unique identifier for the chat completion. */
	id?: string | null;
	/** Object type. Always 'chat.completion' for this endpoint. */
	object?: string | null;
	/** Unix timestamp (seconds) when the completion was created. */
	created?: number | null;
	/** Model that produced the completion. */
	model?: string | null;
	/** List of completion choices generated for the request. */
	choices?: Array<EdenAIChatCompletionChoice> | null;
	/** Token usage statistics for the request. */
	usage?: EdenAIChatCompletionUsage | null;
	/** Backend configuration fingerprint that produced the response. */
	system_fingerprint?: string | null;
	/** Service tier that processed the request. */
	service_tier?: string | null;
};

/** Token usage block returned by the OpenAI-compatible chat completion API. */
export type EdenAIChatCompletionUsage = {
	/** Tokens in the prompt. */
	prompt_tokens?: number | null;
	/** Tokens in the generated completion. */
	completion_tokens?: number | null;
	/** Total tokens consumed by the request. */
	total_tokens?: number | null;
	/** Breakdown of prompt tokens (e.g. cached_tokens, audio_tokens). */
	prompt_tokens_details?: Record<string, EdenAIJsonValue> | null;
	/** Breakdown of completion tokens (e.g. reasoning_tokens). */
	completion_tokens_details?: Record<string, EdenAIJsonValue> | null;
};

export type EdenAIChoiceAnswer = {
	type?: string | null;
	choice?: string | null;
	confidence?: number | null;
	probabilities?: Record<string, number> | null;
};

/** A collection owned by the authenticated user. */
export type EdenAICollectionResponse = {
	/** Client-facing collection id; use it in item operations and in /v3/universal-ai calls that take a collection_id input. */
	collection_id?: string | null;
	/** 'feature/subfeature/provider' string the collection is bound to. */
	model?: string | null;
	/** Collection name, if any. */
	name?: string | null;
};

export type EdenAIDecisionUsage = {
	input_tokens?: number | null;
	output_tokens?: number | null;
};

/** TypeSafe's response (typed answers, usage, request id) + Eden `cost` and `provider`. */
export type EdenAIDecisionsResponse = {
	cost?: number | null;
	provider?: string | null;
	/** TypeSafe request id (x-typesafe-request-id). */
	id?: string | null;
	model?: string | null;
	answers?: Record<
		string,
		| EdenAINoulAnswer
		| EdenAIChoiceAnswer
		| EdenAIScoreAnswer
		| EdenAIRefusalAnswer
	> | null;
	usage?: EdenAIDecisionUsage | null;
};

export type EdenAIDefaultGuardrail = {
	id?: number | null;
	name?: string | null;
	is_active?: boolean | null;
};

/** Result of deleting a collection. */
export type EdenAIDeleteCollectionResponse = {
	collection_id?: string | null;
	deleted?: boolean | null;
};

/** Response for file deletion. */
export type EdenAIDeleteFilesResponse = {
	/** Number of files deleted */
	deleted_count?: number | null;
};

/** Result of deleting an item from a collection. */
export type EdenAIDeleteItemResponse = {
	collection_id?: string | null;
	item_id?: string | null;
	deleted?: boolean | null;
};

export type EdenAIDeleteResponseObject = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
};

export type EdenAIDetails = {
	total_cost?: number | null;
	details?: number | null;
	cost_per_provider?: Record<string, number> | null;
};

/** * `all` - Invoices, receipts and alerts * `invoices` - Invoices and receipts only */
export type EdenAIEmailTypesEnum = string;

/** OpenAI embedding item with the wire-format quirk made explicit. The OpenAI SDK types ``embedding`` as ``list[float]`` only because the SDK transparently decodes base64 before populating the model. The actual API *wire* response returns a base64 string when ``encoding_format='base64'``. Eden is a… */
export type EdenAIEmbeddingItem = {
	embedding?: (Array<number> | string) | null;
	index?: number | null;
	object?: string | null;
};

/** OpenAI-compatible embeddings response + Eden `cost` and `provider` fields. `EmbeddingsDataClass` (from edenai-apis) already widens ``data[].embedding`` to ``list[float] | str`` so the base64 wire format validates here too. */
export type EdenAIEmbeddingsResponse = {
	cost?: number | null;
	provider?: string | null;
	data?: Array<EdenAIEmbeddingItem> | null;
	model?: string | null;
	object?: string | null;
	usage?: EdenAIUsage | null;
};

/** Info about a feature and its subfeatures. */
export type EdenAIFeatureInfo = {
	name?: string | null;
	fullname?: string | null;
	description?: string | null;
	subfeatures?: Array<EdenAISubfeatureInfo> | null;
};

/** Response for listing all features. */
export type EdenAIFeaturesListResponse = {
	features?: Array<EdenAIFeatureInfo> | null;
};

/** Response for a file. */
export type EdenAIFileResponse = {
	/** The file's id, to pass wherever an API call takes a file */
	file_id?: string | null;
	/** File name as uploaded, made safe to save on any system: no folder path or leading dot, characters not allowed in file names replaced with `_`, and cut to 255 bytes, keeping an extension of up to 16 characters. A name left empty becomes `upload`. */
	file_name?: string | null;
	/** File size in bytes */
	file_size?: number | null;
	/** Detected MIME type */
	file_mimetype?: string | null;
	/** Purpose of the file (e.g., 'general', 'assistants') */
	purpose?: string | null;
	/** File metadata (e.g., page_count for PDFs/documents) */
	metadata?: Record<string, EdenAIJsonValue> | null;
	/** Upload timestamp */
	created_at?: string | null;
	/** Expiration timestamp */
	expires_at?: string | null;
};

export type EdenAIGroupMappedRole = {
	id?: number | null;
	name?: string | null;
	priority?: number | null;
};

export type EdenAIGroupMappedTeam = {
	id?: string | null;
	name?: string | null;
};

export type EdenAIGuardrail = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	model_rules?: EdenAIJsonValue | null;
	rate_limit?: string | null;
	budget_cap?: number | null;
	budget_period?: (EdenAIBudgetPeriodEnum | EdenAIBlankEnum) | null;
	budget_alert_percent?: number | null;
	pii?: EdenAIJsonValue | null;
	is_active?: boolean | null;
	/** Whether this is its organization's default guardrail. Pass ``organization`` in the context (every guardrail view does) so a list reads the default off that one row instead of a query per guardrail. */
	is_default?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type EdenAIGuardrailRef = {
	id?: number | null;
	name?: string | null;
};

/** Single image entry inside the OpenAI-shaped ``data: [...]`` array. Providers return either ``url`` (most non-OpenAI providers) or ``b64_json`` (gpt-image-*); ``revised_prompt`` is OpenAI-specific. */
export type EdenAIImageDataItem = {
	url?: string | null;
	b64_json?: string | null;
	revised_prompt?: string | null;
};

/** OpenAI-compatible image response + Eden ``cost`` / ``provider`` fields. Shared by ``POST /v3/images/generations`` and ``POST /v3/images/edits`` — the wire shape is identical. */
export type EdenAIImageResponse = {
	cost?: number | null;
	provider?: string | null;
	created?: number | null;
	data?: Array<EdenAIImageDataItem> | null;
	usage?: Record<string, EdenAIJsonValue> | null;
};

/** A freshly created management key. `secret` is the full key value, shown only in this response; store it securely. */
export type EdenAIIssuedManagementKey = {
	key_id?: string | null;
	name?: string | null;
	scopes?: Array<EdenAIScopesEnum> | null;
	secret?: string | null;
	masked?: string | null;
	expires_at?: string | null;
};

/** Item ids stored in a collection (provider-side ids, passed through). */
export type EdenAIItemsResponse = {
	collection_id?: string | null;
	/** Provider-side item ids (face ids for image/face_recognition). */
	item_ids?: Array<string> | null;
};

/** Usage of one API key as a time series. */
export type EdenAIKeyUsageResponse = {
	usage?: Array<EdenAITokenData> | null;
};

export type EdenAILLMResponseObject = {
	cost?: number | null;
	provider?: string | null;
	id?: string | null;
	object?: string | null;
	created_at?: number | null;
	model?: string | null;
	status?: string | null;
	output?: Array<
		EdenAIResponseOutputMessage | Record<string, EdenAIJsonValue>
	> | null;
	instructions?: string | null;
	previous_response_id?: string | null;
	usage?: EdenAIResponseUsage | null;
	error?: Record<string, EdenAIJsonValue> | null;
	metadata?: Record<string, EdenAIJsonValue> | null;
};

/** Paginated list of the user's collections. */
export type EdenAIListCollectionsResponse = {
	/** List of items */
	items?: Array<EdenAICollectionResponse> | null;
	/** Total number of items */
	total?: number | null;
	/** Current page number */
	page?: number | null;
	/** Items per page */
	limit?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

/** Response for listing files with pagination. */
export type EdenAIListFilesResponse = {
	/** List of items */
	items?: Array<EdenAIFileResponse> | null;
	/** Total number of items */
	total?: number | null;
	/** Current page number */
	page?: number | null;
	/** Items per page */
	limit?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

/** List models response. */
export type EdenAIListModelsResponse = {
	/** Object type */
	object?: string | null;
	/** List of models */
	data?: Array<EdenAIModelObject> | null;
};

/** `?view=models` response: routable names, each with its provider endpoints. Named for the public vocabulary rather than the internal one: Pydantic class names become OpenAPI schema titles and generated SDK classes, and a caller never needs the word "canonical" -- to them these are simply models,… */
export type EdenAIListModelsWithEndpointsResponse = {
	/** Object type */
	object?: string | null;
	/** List of routable models */
	data?: Array<EdenAIModelWithEndpoints> | null;
};

/** * `sort` - sort * `sticky` - sticky * `allow_fallbacks` - allow_fallbacks * `allowed_providers` - allowed_providers * `ignored_providers` - ignored_providers * `order` - order * `quantizations` - quantizations * `max_price` - max_price * `zero_data_retention` - zero_data_retention * `region` -… */
export type EdenAILockEnum = string;

export type EdenAIManageAutoRefill = {
	enabled?: boolean | null;
	/** A refill starts when the balance falls below this many credits. */
	threshold?: number | null;
	/** Credits bought by each refill. */
	amount?: number | null;
	/** The most credits refills may buy in a calendar month; null for no limit. */
	monthly_limit?: number | null;
	credits_bought_this_month?: number | null;
	status?: string | null;
	/** Why the last refill failed (reason, decline code, when), until one succeeds. */
	last_failure?: EdenAIJsonValue | null;
};

export type EdenAIManageBilling = {
	/** `prepaid` (credits bought ahead) or `postpaid` (invoiced monthly). */
	billing_mode?: string | null;
	/** What payments are charged in, `usd` or `eur`; null until set. It is not the currency of `balance`. */
	currency?: string | null;
	/** Credits left, always in USD whatever `currency` says. */
	balance?: number | null;
	/** Usage not invoiced yet this period; null for a prepaid organization. */
	postpaid_unbilled_usage?: number | null;
	/** How far below zero the balance may go. */
	credit_overdraft_limit?: number | null;
	auto_refill?: EdenAIManageAutoRefill | null;
};

/** A group synced from your identity provider. `external_group_id` is the group's id in the identity provider and the identifier used in `/manage/groups/{external_group_id}` URLs; `members` lists the emails of the group's active members. `mapped_role` is the role the group's members get, or null: a… */
export type EdenAIManageGroup = {
	external_group_id?: string | null;
	name?: string | null;
	members?: Array<string> | null;
	mapped_role?: EdenAIGroupMappedRole | null;
	mapped_team?: EdenAIGroupMappedTeam | null;
	priority?: number | null;
};

/** A per-million-token ceiling; at least one of the two sides. */
export type EdenAIManageMaxPrice = {
	input?: number | null;
	output?: number | null;
};

/** The organization's settings. `rbac_enabled`: whether roles decide what members may do. `default_guardrail` applies to every member and key unless a closer guardrail (key, member, team) sets the same limit; it may be paused (`is_active: false`). `zero_data_retention`: Eden AI stores no request… */
export type EdenAIManageOrganization = {
	id?: number | null;
	name?: string | null;
	rbac_enabled?: boolean | null;
	default_guardrail?: EdenAIDefaultGuardrail | null;
	zero_data_retention?: boolean | null;
	allowed_regions?: Array<EdenAIAllowedRegionsEnum> | null;
	session_tracking?: boolean | null;
	sso_enabled?: boolean | null;
	sso_required?: boolean | null;
	scim_enabled?: boolean | null;
	audit_logs_enabled?: boolean | null;
};

export type EdenAIManageRequestLog = {
	request_id?: string | null;
	created_at?: string | null;
	/** The organization billed for the request. */
	org_id?: number | null;
	user_id?: string | null;
	user_email?: string | null;
	/** Whether the member has left the organization since. */
	user_former?: boolean | null;
	/** The API key's id, or 0 for a member's personal key. */
	custom_token_id?: number | null;
	custom_token_name?: string | null;
	/** The API key's masked value; null for a personal key. */
	custom_token_masked?: string | null;
	custom_token_revoked?: boolean | null;
	custom_token_expired?: boolean | null;
	/** A team key's team; null for a member's key. */
	custom_token_team?: string | null;
	call_type?: string | null;
	/** The path the request was sent to. */
	url?: string | null;
	method?: string | null;
	api_version?: string | null;
	feature?: string | null;
	subfeature?: string | null;
	/** The job of an asynchronous request. */
	job_id?: string | null;
	status_code?: number | null;
	/** `none` when the request succeeded. */
	error_kind?: string | null;
	error_message?: string | null;
	providers?: Array<string> | null;
	attempt_count?: number | null;
	is_streaming?: boolean | null;
	is_cached?: boolean | null;
	requested_model?: string | null;
	routing_strategy?: string | null;
	routing_mode?: string | null;
	/** What Eden AI charged for the request. */
	cost?: number | null;
	latency_ns?: number | null;
	/** The routing policy the request ran through; empty for none. */
	routing_policy?: string | null;
	/** That policy's version when the request ran; 0 for none. */
	routing_policy_version?: number | null;
	/** Whose policy it is: `user` or `organization`; empty for none. */
	routing_policy_scope?: string | null;
	/** The coding agent the request came from, such as `claude-code` or `codex`, detected on a best-effort basis from the request's headers. Values may be added or refined over time; empty when none was recognised. */
	coding_agent?: string | null;
	/** The session the request declared (`session_id` or `x-session-id`, or a coding agent's own session header); empty when it declared none. */
	session_id?: string | null;
	/** The trace id the caller sent in its `traceparent` header, 32 lowercase hexadecimal characters; empty when it sent none. */
	trace_id?: string | null;
	/** The end user the request named (`user`, or Anthropic's `metadata.user_id`), as sent; empty when it named none. */
	end_user?: string | null;
	/** The `User-Agent` header the client sent, up to 256 characters; empty when it sent none. */
	user_agent?: string | null;
	tags?: Record<string, string> | null;
};

/** A role. System roles (`is_system: true`) are shared by every organization and cannot be changed; the others are the organization's own. */
export type EdenAIManageRole = {
	id?: number | null;
	name?: string | null;
	description?: string | null;
	is_system?: boolean | null;
	permissions?: Array<string> | null;
};

/** Organization usage: a time series per API key, or one total per member when `group_by=user` is set. */
export type EdenAIManageUsageResponse = {
	usage?: (Array<EdenAITokenData> | Array<EdenAIUserCostTotal>) | null;
};

/** An API key belonging to the organization. The secret is never included: `masked` shows the key prefix and last characters for identification, and `id` is the stable identifier used in `/manage/keys/{key_id}` URLs. `balance` is the remaining spendable amount, including usage not yet settled, or… */
export type EdenAIManagementKey = {
	id?: string | null;
	/** The token name */
	name?: string | null;
	token_type?: EdenAITokenTypeD53Enum | null;
	member?: string | null;
	masked?: string | null;
	/** Weither to use the balance field or not. */
	active_balance?: boolean | null;
	balance?: number | null;
	/** The amount this token's balance is reset to at the start of each balance_reset_period. Null when balance_reset_period is 'none'. */
	balance_reset_amount?: number | null;
	/** How often this token's balance is reinitialized to balance_reset_amount. 'none' = one-time balance (default, current behaviour). * `none` - None * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
	balance_reset_period?: EdenAIBalanceResetPeriodEnum | null;
	/** Alert the key owner by email when this % of the periodic budget is used. */
	budget_alert_percent?: number | null;
	expire_time?: string | null;
	/** Tags added to every call made with this key. A tag the call sends itself wins on the same key. */
	default_tags?: EdenAIJsonValue | null;
	guardrail?: EdenAIGuardrailRef | null;
	created?: string | null;
	revoked?: boolean | null;
	revoked_at?: string | null;
};

export type EdenAIManagementKeyIdentity = {
	organization_id?: number | null;
	organization_name?: string | null;
	key_id?: string | null;
	name?: string | null;
	scopes?: Array<string> | null;
	expires_at?: string | null;
};

/** A management key of the organization. The secret is never included; `masked` shows the key prefix and last characters for identification. A revoked key has a non-null `revoked_at`. */
export type EdenAIManagementKeyRead = {
	key_id?: string | null;
	name?: string | null;
	scopes?: Array<EdenAIScopesEnum> | null;
	masked?: string | null;
	expire_time?: string | null;
	revoked_at?: string | null;
	created_at?: string | null;
};

export type EdenAIMemberInvitation = {
	email?: string | null;
	/** `invited`: a new account was created and the invitation sent. `resent`: the person was already invited and had not signed in yet; the invitation was sent again. `pending_acceptance`: the person already has an Eden AI account and joins once they accept the invitation. * `invited` - invited *… */
	status?: EdenAIMemberInvitationStatusEnum | null;
	member?: EdenAIOrganisationUsers | null;
};

/** * `invited` - invited * `resent` - resent * `pending_acceptance` - pending_acceptance */
export type EdenAIMemberInvitationStatusEnum = string;

/** A freshly created API key. Identical to the key resource plus `secret`, the full key value. The secret is shown only in this response and cannot be retrieved again; store it securely. */
export type EdenAIMintedManagementKey = {
	id?: string | null;
	/** The token name */
	name?: string | null;
	token_type?: EdenAITokenTypeD53Enum | null;
	member?: string | null;
	masked?: string | null;
	/** Weither to use the balance field or not. */
	active_balance?: boolean | null;
	balance?: number | null;
	/** The amount this token's balance is reset to at the start of each balance_reset_period. Null when balance_reset_period is 'none'. */
	balance_reset_amount?: number | null;
	/** How often this token's balance is reinitialized to balance_reset_amount. 'none' = one-time balance (default, current behaviour). * `none` - None * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
	balance_reset_period?: EdenAIBalanceResetPeriodEnum | null;
	/** Alert the key owner by email when this % of the periodic budget is used. */
	budget_alert_percent?: number | null;
	expire_time?: string | null;
	/** Tags added to every call made with this key. A tag the call sends itself wins on the same key. */
	default_tags?: EdenAIJsonValue | null;
	guardrail?: EdenAIGuardrailRef | null;
	created?: string | null;
	revoked?: boolean | null;
	revoked_at?: string | null;
	secret?: string | null;
};

/** One entry of models.list: a routable model with its endpoints nested (view `models`, the default), or one provider endpoint (view `endpoints`). */
export type EdenAIModelListEntry = {
	/** View `models`: The routable model name, with no provider prefix (e.g. 'gpt-oss-120b'), or a routing policy you can call (`policy/{name}`). Send this as `model` to let Eden AI choose which provider serves it. A model your organization hosts keeps its full id, as in the `endpoints` view: it runs… */
	id?: string | null;
	/** View `models`: Object type. View `endpoints`: Object type. */
	object?: string | null;
	/** View `models`: Unix timestamp of the newest endpoint serving this model. View `endpoints`: Unix timestamp of model creation/release. */
	created?: number | null;
	/** View `models`: Who authored the model, independent of who sells it; `private/{deployment}` for a model your organization hosts. View `endpoints`: Provider/organization that owns the model. */
	owned_by?: string | null;
	/** View `models` only. What the model does: 'chat', 'embedding', 'stt', 'tts' or 'image_generation'. Lets a caller tell an LLM from a voice. */
	mode?: string | null;
	/** View `models`: The largest context window among the endpoints. A request is only routed to endpoints whose window fits it. View `endpoints`: Context window in tokens: the prompt and the completion together. */
	context_length?: number | null;
	/** View `models`: The largest prompt an endpoint accepts, when at least one endpoint caps the prompt below its context window; an endpoint without that cap counts its window. A request is only routed to endpoints whose cap holds its prompt. null when no endpoint caps the prompt separately. View… */
	max_input_tokens?: number | null;
	/** View `models`: The smallest completion limit among the endpoints that state one: a `max_tokens` up to it is accepted by any of them, as routing may pick any. null when no endpoint states one. View `endpoints`: The most tokens one completion may hold. null when unknown. */
	max_output_tokens?: number | null;
	/** View `models`: What the model is: the text of the model's own lab when it serves the model, else the text every endpoint shares. null when the endpoints describe it differently. Each endpoint keeps its own. View `endpoints`: Model description. */
	description?: string | null;
	/** View `models`: What at least one endpoint supports: a flag is true, and a modality listed, when any endpoint has it. `endpoints` says which. View `endpoints`: Model capabilities. */
	capabilities?: EdenAICapabilities | null;
	/** View `models`: The full price list of the cheapest endpoint a call without a provider can reach, named by `pricing_endpoint`. Among endpoints at the same input and output prices, it is the one with the cheapest cache reads, then cache writes, then the model's own lab when it is one of them. A… */
	pricing?: Record<string, EdenAIJsonValue> | null;
	/** View `models` only. The endpoint whose prices `pricing` shows. */
	pricing_endpoint?: string | null;
	/** View `models`: Every region at least one endpoint runs in. View `endpoints`: Regions where this model is available. */
	regions?: Array<EdenAIRegionObject> | null;
	/** View `models`: The model's repository on Hugging Face (`owner/name`), where its weights, license and model card are published: https://huggingface.co/{hugging_face_id}. null for a closed-weight model, and for an open one whose repository we have no record of. View `endpoints`: The model's… */
	hugging_face_id?: string | null;
	/** View `models`: true when the model's weights are published for anyone to download and run (its `hugging_face_id`). This is not a claim the model is open source: its license, on the repository, says what it allows. null when we have no record of published weights, which includes every… */
	open_weights?: boolean | null;
	/** View `models`: The date the model's training data ends, as its lab states it. null when not published. View `endpoints`: The date the model's training data ends, as its lab states it. null when not published. */
	knowledge_cutoff?: string | null;
	/** View `models`: How the model reasons: whether it always does, the `reasoning_effort` values it accepts and its default, and whether it takes a reasoning token budget. null when we have no details, and on an entry whose `capabilities.supports_reasoning` is false. View `endpoints`: How the model… */
	reasoning?: EdenAIReasoningDetails | null;
	/** View `models`: Set when this entry is an alias (e.g. '~claude-sonnet-latest'): the routable model name it currently resolves to, whose values and endpoints it repeats. The id of such an alias starts with `~`. View `endpoints`: Set when this entry is an alias (e.g. 'google/gemini-pro-latest'):… */
	alias_of?: string | null;
	/** View `models` only. Every provider endpoint serving this model, each with its own pricing, context length, capabilities and regions. Empty for a routing policy: which of its targets serves a call is decided per request. */
	endpoints?: Array<EdenAIModelObject> | null;
	/** View `models` only. How many provider endpoints serve this model */
	endpoint_count?: number | null;
	/** View `endpoints` only. Model name without provider prefix */
	model_name?: string | null;
	/** View `endpoints` only. The weight precision this provider serves the model at, as the provider states it: one of int4, int8, fp4, fp6, fp8, fp16, bf16 or fp32. null when the provider does not say, which includes every closed-weight model */
	quantization?: string | null;
	/** View `endpoints` only. The date this provider has announced it will stop serving the model. null when no date is published, which does not promise the model stays */
	retirement_date?: string | null;
	/** View `endpoints` only. The request parameters that reach this provider for this model, e.g. ['temperature', 'tools', 'response_format']: those Eden AI passes on and, where the provider publishes its own list, that it accepts. A parameter left out may be dropped before the call, ignored, or… */
	supported_parameters?: Array<string> | null;
	/** View `endpoints` only. Model source URL */
	source?: string | null;
	/** View `endpoints` only. Provider list pricing, before any discounts are applied */
	list_pricing?: Record<string, EdenAIJsonValue> | null;
	/** View `endpoints` only. Discount applied to the model (0-1 range) */
	discount?: number | null;
	/** View `endpoints` only. When the discount ends (UTC); the model goes back to its list price then. null when there is no discount or it has no announced end */
	discount_ends_at?: string | null;
	/** View `endpoints` only. true when calls to this entry keep no prompts or outputs after the response (Zero Data Retention), under Eden AI's terms with its provider: the model's own terms when they differ, else the provider's; a customer-hosted model is always true. false when they are kept, null… */
	zero_data_retention?: boolean | null;
};

/** Extended model object with full metadata. */
export type EdenAIModelObject = {
	/** Model identifier (e.g., 'openai/gpt-4') */
	id?: string | null;
	/** Object type */
	object?: string | null;
	/** Unix timestamp of model creation/release */
	created?: number | null;
	/** Provider/organization that owns the model */
	owned_by?: string | null;
	/** Model name without provider prefix */
	model_name?: string | null;
	/** Context window in tokens: the prompt and the completion together */
	context_length?: number | null;
	/** The most tokens the prompt may hold. Below `context_length` when the provider caps the prompt separately. null when unknown */
	max_input_tokens?: number | null;
	/** The most tokens one completion may hold. null when unknown */
	max_output_tokens?: number | null;
	/** The weight precision this provider serves the model at, as the provider states it: one of int4, int8, fp4, fp6, fp8, fp16, bf16 or fp32. null when the provider does not say, which includes every closed-weight model */
	quantization?: string | null;
	/** The date this provider has announced it will stop serving the model. null when no date is published, which does not promise the model stays */
	retirement_date?: string | null;
	/** The model's repository on Hugging Face (`owner/name`), where its weights, license and model card are published: https://huggingface.co/{hugging_face_id}. null for a closed-weight model, and for an open one whose repository we have no record of */
	hugging_face_id?: string | null;
	/** true when the model's weights are published for anyone to download and run (its `hugging_face_id`). This is not a claim the model is open source: its license, on the repository, says what it allows. null when we have no record of published weights, which includes every closed-weight model */
	open_weights?: boolean | null;
	/** The date the model's training data ends, as its lab states it. null when not published */
	knowledge_cutoff?: string | null;
	/** How the model reasons: whether it always does, the `reasoning_effort` values it accepts and its default, and whether it takes a reasoning token budget. null when we have no details, and on an entry whose `capabilities.supports_reasoning` is false */
	reasoning?: EdenAIReasoningDetails | null;
	/** The request parameters that reach this provider for this model, e.g. ['temperature', 'tools', 'response_format']: those Eden AI passes on and, where the provider publishes its own list, that it accepts. A parameter left out may be dropped before the call, ignored, or refused by the provider.… */
	supported_parameters?: Array<string> | null;
	/** Model description */
	description?: string | null;
	/** Model source URL */
	source?: string | null;
	/** Model capabilities */
	capabilities?: EdenAICapabilities | null;
	/** Pricing information after any applicable discounts have been applied */
	pricing?: Record<string, EdenAIJsonValue> | null;
	/** Provider list pricing, before any discounts are applied */
	list_pricing?: Record<string, EdenAIJsonValue> | null;
	/** Discount applied to the model (0-1 range) */
	discount?: number | null;
	/** When the discount ends (UTC); the model goes back to its list price then. null when there is no discount or it has no announced end */
	discount_ends_at?: string | null;
	/** Regions where this model is available */
	regions?: Array<EdenAIRegionObject> | null;
	/** true when calls to this entry keep no prompts or outputs after the response (Zero Data Retention), under Eden AI's terms with its provider: the model's own terms when they differ, else the provider's; a customer-hosted model is always true. false when they are kept, null when not verified yet. */
	zero_data_retention?: boolean | null;
	/** Set when this entry is an alias (e.g. 'google/gemini-pro-latest'): the `provider/model` id it currently resolves to. None for concrete models. An alias of a routable model name (e.g. '~claude-sonnet-latest') names no single endpoint, so it is listed with `view=models` only. */
	alias_of?: string | null;
};

/** One routable model name and the provider endpoints behind it. The model-level values are derived from the endpoints by :meth:`from_endpoints`, the one way a catalogue entry is built, so a cached payload serves them as stored and the `zero_data_retention` filter rebuilds the entry from the… */
export type EdenAIModelWithEndpoints = {
	/** The routable model name, with no provider prefix (e.g. 'gpt-oss-120b'), or a routing policy you can call (`policy/{name}`). Send this as `model` to let Eden AI choose which provider serves it. A model your organization hosts keeps its full id, as in the `endpoints` view: it runs on your… */
	id?: string | null;
	/** Object type */
	object?: string | null;
	/** Unix timestamp of the newest endpoint serving this model */
	created?: number | null;
	/** Who authored the model, independent of who sells it; `private/{deployment}` for a model your organization hosts */
	owned_by?: string | null;
	/** What the model does: 'chat', 'embedding', 'stt', 'tts' or 'image_generation'. Lets a caller tell an LLM from a voice. */
	mode?: string | null;
	/** The largest context window among the endpoints. A request is only routed to endpoints whose window fits it. */
	context_length?: number | null;
	/** The largest prompt an endpoint accepts, when at least one endpoint caps the prompt below its context window; an endpoint without that cap counts its window. A request is only routed to endpoints whose cap holds its prompt. null when no endpoint caps the prompt separately. */
	max_input_tokens?: number | null;
	/** The smallest completion limit among the endpoints that state one: a `max_tokens` up to it is accepted by any of them, as routing may pick any. null when no endpoint states one. */
	max_output_tokens?: number | null;
	/** What the model is: the text of the model's own lab when it serves the model, else the text every endpoint shares. null when the endpoints describe it differently. Each endpoint keeps its own. */
	description?: string | null;
	/** What at least one endpoint supports: a flag is true, and a modality listed, when any endpoint has it. `endpoints` says which. */
	capabilities?: EdenAICapabilities | null;
	/** The full price list of the cheapest endpoint a call without a provider can reach, named by `pricing_endpoint`. Among endpoints at the same input and output prices, it is the one with the cheapest cache reads, then cache writes, then the model's own lab when it is one of them. A call routed… */
	pricing?: Record<string, EdenAIJsonValue> | null;
	/** The endpoint whose prices `pricing` shows. */
	pricing_endpoint?: string | null;
	/** Every region at least one endpoint runs in. */
	regions?: Array<EdenAIRegionObject> | null;
	/** The model's repository on Hugging Face (`owner/name`), where its weights, license and model card are published: https://huggingface.co/{hugging_face_id}. null for a closed-weight model, and for an open one whose repository we have no record of */
	hugging_face_id?: string | null;
	/** true when the model's weights are published for anyone to download and run (its `hugging_face_id`). This is not a claim the model is open source: its license, on the repository, says what it allows. null when we have no record of published weights, which includes every closed-weight model */
	open_weights?: boolean | null;
	/** The date the model's training data ends, as its lab states it. null when not published */
	knowledge_cutoff?: string | null;
	/** How the model reasons: whether it always does, the `reasoning_effort` values it accepts and its default, and whether it takes a reasoning token budget. null when we have no details, and on an entry whose `capabilities.supports_reasoning` is false */
	reasoning?: EdenAIReasoningDetails | null;
	/** Set when this entry is an alias (e.g. '~claude-sonnet-latest'): the routable model name it currently resolves to, whose values and endpoints it repeats. The id of such an alias starts with `~`. */
	alias_of?: string | null;
	/** Every provider endpoint serving this model, each with its own pricing, context length, capabilities and regions. Empty for a routing policy: which of its targets serves a call is decided per request. */
	endpoints?: Array<EdenAIModelObject> | null;
	/** How many provider endpoints serve this model */
	endpoint_count?: number | null;
};

export type EdenAIModerationResponse = {
	cost?: number | null;
	provider?: string | null;
	id?: string | null;
	model?: string | null;
	results?: Array<EdenAIOpenAIModerationResult> | null;
};

export type EdenAINoulAnswer = {
	type?: string | null;
	noul?: number | null;
};

export type EdenAIOpenAIModerationResult = {
	categories?: Record<string, EdenAIJsonValue> | null;
	category_applied_input_types?: Record<string, EdenAIJsonValue> | null;
	category_scores?: Record<string, EdenAIJsonValue> | null;
	flagged?: boolean | null;
};

/** A member of the organization: identity, role, rate limits, directory groups and the API keys attributed to them (never their secrets). */
export type EdenAIOrganisationUsers = {
	id?: string | null;
	email?: string | null;
	fullname?: string | null;
	is_confirmed?: boolean | null;
	/** The member's role, or null when none is set. */
	role?: EdenAIJsonValue | null;
	/** The member's guardrail, or null when none is set. */
	guardrail?: EdenAIJsonValue | null;
	/** The member's own limits, or null when none is set. */
	own_limits?: EdenAIJsonValue | null;
	effective_rate_limit?: string | null;
	/** The member's API keys (names and budgets; never the secret). */
	tokens?: Array<{
		name?: string | null;
		/** `api_token`, or `sandbox_api_token` for a Sandbox key. */
		token_type?: string | null;
		balance?: string | null;
		active_balance?: boolean | null;
		expire_time?: string | null;
		balance_reset_amount?: string | null;
		balance_reset_period?: string | null;
	}> | null;
	is_org_owner?: boolean | null;
	/** The directory (SCIM) groups the member belongs to. */
	directory_groups?: Array<EdenAIJsonValue> | null;
};

export type EdenAIPaginatedGuardrailList = {
	results?: Array<EdenAIGuardrail> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedManageGroupList = {
	results?: Array<EdenAIManageGroup> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedManageRequestLogList = {
	results?: Array<EdenAIManageRequestLog> | null;
	limit?: number | null;
	offset?: number | null;
	total_count?: number | null;
	next?: string | null;
	previous?: string | null;
};

export type EdenAIPaginatedManageRoleList = {
	results?: Array<EdenAIManageRole> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedManagementKeyList = {
	results?: Array<EdenAIManagementKey> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedOrganisationUsersList = {
	results?: Array<EdenAIOrganisationUsers> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedPermissionList = {
	results?: Array<EdenAIPermission> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedPostpaidInvoiceList = {
	results?: Array<EdenAIPostpaidInvoice> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

export type EdenAIPaginatedRoutingPolicyList = {
	results?: Array<EdenAIRoutingPolicy> | null;
	/** Page size applied to this response (max 100). */
	limit?: number | null;
	/** Index of the first item in this page. */
	offset?: number | null;
	/** Total number of items across all pages. */
	total_count?: number | null;
	/** Absolute URL of the next page, or null on the last page. */
	next?: string | null;
	/** Absolute URL of the previous page, or null on the first page. */
	previous?: string | null;
};

/** A permission a role can grant. */
export type EdenAIPermission = {
	code?: string | null;
	name?: string | null;
	description?: string | null;
};

/** Settings applied to every target unless the target overrides them. */
export type EdenAIPolicyDefaults = {
	routing?: EdenAIRoutingPreferences | null;
	retries?: number | null;
	/** Params for every model the policy names, as a target or a fallback, and for the caller's fallbacks, unless a target sets its own. A policy it names runs with its own params, never these. */
	params?: EdenAIPolicyParams | null;
};

/** Request params the policy sends in place of the caller's own value: what a policy saves is what runs, so to let the caller decide a param, don't save it. A ``null`` means unset and is not stored. A value a model cannot take is not sent, never an error; a max is capped at each model's output limit. */
export type EdenAIPolicyParams = {
	/** How much the model thinks before it answers; `none` turns thinking off. The same level buys a different amount of thinking from each provider, so set it per target. * `none` - none * `minimal` - minimal * `low` - low * `medium` - medium * `high` - high * `xhigh` - xhigh * `max` - max */
	reasoning_effort?: EdenAIReasoningEffortEnum | null;
	/** The most tokens the answer may use, capped at each model's output limit. Like a max the caller sends, one that does not fit beside the prompt fails the call, so keep it well under the smallest context window among the targets. */
	max_output_tokens?: number | null;
	/** Sampling temperature: higher is more varied, lower more focused. */
	temperature?: number | null;
	/** Nucleus sampling: the share of probability mass the next token is drawn from. */
	top_p?: number | null;
};

/** One candidate model and its per-target overrides. A plain string is ``{"model": …}``. */
export type EdenAIPolicyTarget = {
	model?: string | null;
	weight?: number | null;
	retries?: number | null;
	routing?: EdenAIRoutingPreferences | null;
	region?: string | null;
	/** This target's params, over `defaults.params` per param. */
	params?: EdenAIPolicyParams | null;
};

/** List payload for postpaid invoices. DB fields only — Stripe-hosted URLs are added in the detail serializer to keep the list endpoint a pure DB read. */
export type EdenAIPostpaidInvoice = {
	id?: string | null;
	status?: EdenAIStatusFddEnum | null;
	amount_cents?: number | null;
	currency?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	due_date?: string | null;
	paid_at?: string | null;
};

/** Detail payload — extends the list serializer with the Stripe-hosted invoice / PDF URLs and the invoice lines (usage, credit applied, fees), fetched on demand from Stripe (cached upstream). */
export type EdenAIPostpaidInvoiceDetail = {
	id?: string | null;
	status?: EdenAIStatusFddEnum | null;
	amount_cents?: number | null;
	currency?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	due_date?: string | null;
	paid_at?: string | null;
	hosted_invoice_url?: string | null;
	pdf_url?: string | null;
	/** The invoice lines: usage, credit applied and fees. */
	lines?: Array<EdenAIJsonValue> | null;
};

/** * `bf16` - bf16 * `fp16` - fp16 * `fp32` - fp32 * `fp4` - fp4 * `fp6` - fp6 * `fp8` - fp8 * `int4` - int4 * `int8` - int8 * `unknown` - unknown */
export type EdenAIQuantizationsEnum = string;

/** What a caller can set on a reasoning model. Each field is null when no source states it, which means unknown, not no. */
export type EdenAIReasoningDetails = {
	/** true when the model always reasons and it cannot be turned off, false when reasoning is optional. null when unknown */
	mandatory?: boolean | null;
	/** The `reasoning_effort` values the model accepts, lowest first. null when unknown */
	supported_efforts?: Array<string> | null;
	/** The effort the model uses when the request sets none. null when unknown */
	default_effort?: string | null;
	/** true when the model takes a token budget for its reasoning. null when unknown */
	supports_max_tokens?: boolean | null;
};

/** * `none` - none * `minimal` - minimal * `low` - low * `medium` - medium * `high` - high * `xhigh` - xhigh * `max` - max */
export type EdenAIReasoningEffortEnum = string;

/** The provider declined this one question without saying why; the other answers still stand. OpenAI's Decisions API returns these, TypeSafe's format has no equivalent. */
export type EdenAIRefusalAnswer = {
	type?: string | null;
};

/** Region where a model is available. */
export type EdenAIRegionObject = {
	/** Region code (e.g., 'us-east-1') */
	code?: string | null;
	/** Region display name */
	name?: string | null;
};

/** Cohere-compatible rerank response plus Eden `cost` and `provider`. `usage` carries the billed units: `search_units` or `total_tokens`. */
export type EdenAIRerankResponse = {
	/** Charge in USD from the row's rates; None when it cannot be computed in full (no row, an unusable rate, or no billable count for a priced unit). */
	cost?: number | null;
	provider?: string | null;
	/** Identifier of the rerank call, as the provider returned it. */
	id?: string | null;
	/** Documents ordered by relevance to the query, most relevant first. */
	results?: Array<EdenAIRerankResult> | null;
	/** The provider's own billing metadata, as the provider returned it. */
	meta?: Record<string, EdenAIJsonValue> | null;
	/** The priced units of the call; both counts are None when the provider reports neither. */
	usage?: EdenAIRerankUsage | null;
};

/** One ranked document: its position in the request and its relevance score. */
export type EdenAIRerankResult = {
	/** Position of the document in the request's `documents`. */
	index?: number | null;
	/** Relevance of the document to the query, higher is closer. */
	relevance_score?: number | null;
	/** The ranked document, present only when `return_documents` is true. */
	document?: EdenAIRerankResultDocument | null;
};

/** The ranked document echoed back, present only when ``return_documents`` is true. */
export type EdenAIRerankResultDocument = {
	/** The text of the ranked document. */
	text?: string | null;
};

/** The priced units of one rerank call. */
export type EdenAIRerankUsage = {
	/** Search units billed by a per-query provider (Cohere, Bedrock, Vertex). */
	search_units?: number | null;
	/** Tokens billed by a per-token provider (DeepInfra, Fireworks AI, Qwen). */
	total_tokens?: number | null;
};

export type EdenAIResponseOutputMessage = {
	id?: string | null;
	type?: string | null;
	role?: string | null;
	status?: string | null;
	content?: Array<
		| EdenAIResponseOutputText
		| EdenAIResponseOutputRefusal
		| Record<string, EdenAIJsonValue>
	> | null;
};

export type EdenAIResponseOutputRefusal = {
	type?: string | null;
	refusal?: string | null;
};

export type EdenAIResponseOutputText = {
	type?: string | null;
	text?: string | null;
	annotations?: Array<EdenAIJsonValue> | null;
};

export type EdenAIResponseUsage = {
	input_tokens?: number | null;
	output_tokens?: number | null;
	total_tokens?: number | null;
	input_tokens_details?: Record<string, EdenAIJsonValue> | null;
	output_tokens_details?: Record<string, EdenAIJsonValue> | null;
};

export type EdenAIRotatedApiKey = {
	/** The new key value. Shown only in this response; store it securely. */
	secret?: string | null;
	masked?: string | null;
	name?: string | null;
};

/** A routing policy as the management API returns it. */
export type EdenAIRoutingPolicy = {
	name?: string | null;
	/** `organization` for a shared policy, `user` for a personal one. * `organization` - Organization * `user` - User */
	scope?: EdenAIScopeEnum | null;
	description?: string | null;
	enabled?: boolean | null;
	strategy?: EdenAIStrategyEnum | null;
	targets?: Array<EdenAIPolicyTarget> | null;
	defaults?: EdenAIPolicyDefaults | null;
	lock?: Array<EdenAILockEnum> | null;
	fallbacks?: Array<string> | null;
	version?: number | null;
	/** The version, as the `If-Match` header expects it. */
	etag?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** Email of the creator, or null for an API write. */
	created_by?: string | null;
	/** Email of the last editor, or null for an API write. */
	updated_by?: string | null;
};

/** The request ``routing`` object as a policy stores it. A ``null`` means unset: the field then comes from the request or the platform default. */
export type EdenAIRoutingPreferences = {
	sort?: EdenAISortEnum | null;
	sticky?: boolean | null;
	allow_fallbacks?: boolean | null;
	allowed_providers?: Array<string> | null;
	ignored_providers?: Array<string> | null;
	order?: Array<string> | null;
	quantizations?: Array<EdenAIQuantizationsEnum> | null;
	max_price?: EdenAIManageMaxPrice | null;
	zero_data_retention?: boolean | null;
};

/** * `organization` - Organization * `user` - User */
export type EdenAIScopeEnum = string;

/** * `manage:read` - Read organization members, keys and usage * `manage:write` - Create, update and revoke keys and members * `manage:mint` - Issue new worker management keys (issuer key) */
export type EdenAIScopesEnum = string;

export type EdenAIScoreAnswer = {
	type?: string | null;
	score?: number | null;
	confidence?: number | null;
	legend?: Record<
		string,
		string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>
	> | null;
	probabilities?: Record<string, number> | null;
};

/** A search provider callable through ``POST /v3/search``. */
export type EdenAISearchModel = {
	/** Provider id to pass as `model` or in the path. */
	id?: string | null;
	object?: string | null;
	provider?: string | null;
	/** Base price: `price`, `price_unit_quantity`, `price_unit_type`. */
	pricing?: Record<string, EdenAIJsonValue> | null;
	regions?: Array<Record<string, EdenAIJsonValue>> | null;
	/** true when calls to this entry keep no prompts or outputs after the response (Zero Data Retention), under Eden AI's terms with its provider: the model's own terms when they differ, else the provider's; a customer-hosted model is always true. false when they are kept, null when not verified yet. */
	zero_data_retention?: boolean | null;
};

/** Search providers available in the caller's region. */
export type EdenAISearchModelsResponse = {
	object?: string | null;
	data?: Array<EdenAISearchModel> | null;
};

/** Search results, in Perplexity's response shape. `provider` and `cost` are Eden extensions. */
export type EdenAISearchResponse = {
	/** Eden AI request id; quote it when reporting a problem. */
	id?: string | null;
	results?: Array<EdenAISearchResult> | null;
	/** Eden extension: provider that ran the search. */
	provider?: string | null;
	/** Eden extension: cost in USD. */
	cost?: number | null;
};

/** One search result, in Perplexity's result shape. */
export type EdenAISearchResult = {
	/** Page title; empty when the provider returns none. */
	title?: string | null;
	/** Result URL. */
	url?: string | null;
	/** Text excerpt of the page. */
	snippet?: string | null;
	/** Always null: the date a provider may report is not carried through. */
	date?: string | null;
	/** Always null: the date a provider may report is not carried through. */
	last_updated?: string | null;
};

/** * `cost` - cost * `speed` - speed * `latency` - latency * `exact` - exact */
export type EdenAISortEnum = string;

/** * `draft` - Draft * `open` - Open * `paid` - Paid * `uncollectible` - Uncollectible * `voided` - Voided * `refunded` - Refunded */
export type EdenAIStatusFddEnum = string;

/** * `fallback` - Fallback * `load_balance` - Load balance * `cheapest` - Cheapest * `fastest` - Fastest */
export type EdenAIStrategyEnum = string;

/** Detailed response for a specific subfeature. */
export type EdenAISubfeatureDetailResponse = {
	feature?: string | null;
	feature_fullname?: string | null;
	subfeature?: string | null;
	subfeature_fullname?: string | null;
	description?: string | null;
	mode?: string | null;
	endpoints?: Record<string, EdenAIJsonValue> | null;
	/** Schema of the request body sent to `endpoints.create`. The fields of `input_schema` go inside its `input` field, and `model` takes one of the `models` ids. */
	request_schema?: Record<string, EdenAIJsonValue> | null;
	input_schema?: Record<string, EdenAIJsonValue> | null;
	output_schema?: Record<string, EdenAIJsonValue> | null;
	/** Models available for this subfeature: the `model` id to send, its `pricing` and `regions`, and `documentation_url`, the provider's documentation for that model (the model's own page when there is one, else the feature's, else the provider's; `null` when none is known).… */
	models?: Array<Record<string, EdenAIJsonValue>> | null;
	/** The `provider_params` each provider accepts; any other parameter is rejected with 400. Each entry is a parameter path in the provider's own request format, nested keys joined with dots (e.g. `videogenerationconfig.seed`), matched case-insensitively: send the keys in the provider's own casing… */
	provider_params?: Record<string, Array<string>> | null;
};

/** Info about a subfeature. */
export type EdenAISubfeatureInfo = {
	name?: string | null;
	fullname?: string | null;
	description?: string | null;
	mode?: string | null;
	/** Models available for this subfeature: the `model` id to send, its `pricing` and `regions`, and `documentation_url`, the provider's documentation for that model (the model's own page when there is one, else the feature's, else the provider's; `null` when none is known).… */
	models?: Array<Record<string, EdenAIJsonValue>> | null;
	/** Only with `include=schemas`: as on GET /v3/info/{feature}/{subfeature}. */
	endpoints?: Record<string, EdenAIJsonValue> | null;
	/** Only with `include=schemas`: as on GET /v3/info/{feature}/{subfeature}. */
	request_schema?: Record<string, EdenAIJsonValue> | null;
	/** Only with `include=schemas`: as on GET /v3/info/{feature}/{subfeature}. */
	input_schema?: Record<string, EdenAIJsonValue> | null;
	/** Only with `include=schemas`: as on GET /v3/info/{feature}/{subfeature}. */
	output_schema?: Record<string, EdenAIJsonValue> | null;
	/** Only with `include=schemas`: as on GET /v3/info/{feature}/{subfeature}. */
	provider_params?: Record<string, Array<string>> | null;
};

export type EdenAITaxId = {
	type?: string | null;
	value?: string | null;
};

export type EdenAITokenData = {
	token?: string | null;
	data?: Record<string, Record<string, EdenAIDetails>> | null;
};

/** * `sandbox_api_token` - Sandbox * `api_token` - Back */
export type EdenAITokenTypeD53Enum = string;

/** OpenAI-compatible transcription response, plus Eden ``cost`` / ``provider``. The provider's full transcript payload passes through — ``text`` plus any ``language``, ``duration``, ``words``, and ``segments`` the provider returns — alongside the Eden-added ``cost`` and ``provider`` fields. */
export type EdenAITranscriptionResponse = {
	cost?: number | null;
	provider?: string | null;
	text?: string | null;
	usage?: Record<string, EdenAIJsonValue> | null;
};

/** Summary item for job list. */
export type EdenAIUniversalAIAsyncJobListItem = {
	/** Job ID */
	public_id?: string | null;
	/** Job status */
	status?: string | null;
	/** Feature name */
	feature?: string | null;
	/** Subfeature name */
	subfeature?: string | null;
	/** Provider name */
	provider?: string | null;
	/** Model name */
	model?: string | null;
	/** Job creation timestamp */
	created_at?: string | null;
};

/** Response for listing async jobs. */
export type EdenAIUniversalAIAsyncJobListResponse = {
	/** List of items */
	items?: Array<EdenAIUniversalAIAsyncJobListItem> | null;
	/** Total number of items */
	total?: number | null;
	/** Current page number */
	page?: number | null;
	/** Items per page */
	limit?: number | null;
	/** Total number of pages */
	total_pages?: number | null;
};

/** Async response from universal-ai/async endpoint. Inherits base fields and adds job-specific fields for tracking async operations. Used for both job creation (202 Accepted) and job detail (GET) responses. */
export type EdenAIUniversalAIAsyncResponse = {
	/** Request status: success, fail, or processing (async only) */
	status?: string | null;
	/** Cost in credits for this request */
	cost?: string | null;
	/** Provider name that processed the request */
	provider?: string | null;
	/** Feature category (e.g., text, ocr, image) */
	feature?: string | null;
	/** Specific subfeature (e.g., ai_detection, sentiment) */
	subfeature?: string | null;
	/** Whether `output`, the normalized output, is whole (`full`) or trimmed for LLM callers (`compact`); echoes the request parameter. Unrelated to `original_response`, the raw provider payload behind `show_original_response`. */
	output_format?: string | null;
	/** Normalized output from the provider */
	output?: EdenAIJsonValue | null;
	/** Error details from the provider (only present when status is 'fail') */
	error?: Record<string, EdenAIJsonValue> | null;
	/** Raw response from the provider (if show_original_response=true) */
	original_response?: EdenAIJsonValue | null;
	/** Job ID for polling status */
	public_id?: string | null;
	/** Model name if specified in the request */
	model?: string | null;
	/** Job creation timestamp */
	created_at?: string | null;
};

/** Sync response from universal-ai endpoint. Inherits all fields from base, with status restricted to success/fail. */
export type EdenAIUniversalAIResponse = {
	/** Whether the request succeeded or failed */
	status?: string | null;
	/** Cost in credits for this request */
	cost?: string | null;
	/** Provider name that processed the request */
	provider?: string | null;
	/** Feature category (e.g., text, ocr, image) */
	feature?: string | null;
	/** Specific subfeature (e.g., ai_detection, sentiment) */
	subfeature?: string | null;
	/** Whether `output`, the normalized output, is whole (`full`) or trimmed for LLM callers (`compact`); echoes the request parameter. Unrelated to `original_response`, the raw provider payload behind `show_original_response`. */
	output_format?: string | null;
	/** Normalized output from the provider */
	output?: EdenAIJsonValue | null;
	/** Error details from the provider (only present when status is 'fail') */
	error?: Record<string, EdenAIJsonValue> | null;
	/** Raw response from the provider (if show_original_response=true) */
	original_response?: EdenAIJsonValue | null;
	/** How the request was served: the attempts in order and which one answered. Only present when the request sends `x-edenai-metadata: enabled` */
	edenai_metadata?: Record<string, EdenAIJsonValue> | null;
};

/** Response for a successful file upload. */
export type EdenAIUploadResponse = {
	/** The file's id, to pass wherever an API call takes a file */
	file_id?: string | null;
	/** File name as uploaded, made safe to save on any system: no folder path or leading dot, characters not allowed in file names replaced with `_`, and cut to 255 bytes, keeping an extension of up to 16 characters. A name left empty becomes `upload`. */
	file_name?: string | null;
	/** File size in bytes */
	file_size?: number | null;
	/** Detected MIME type */
	file_mimetype?: string | null;
	/** Purpose of the file (e.g., 'general', 'assistants') */
	purpose?: string | null;
	/** File metadata (e.g., page_count for PDFs/documents) */
	metadata?: Record<string, EdenAIJsonValue> | null;
	/** Upload timestamp */
	created_at?: string | null;
	/** Expiration timestamp */
	expires_at?: string | null;
};

/** The usage information for the request. */
export type EdenAIUsage = {
	prompt_tokens?: number | null;
	total_tokens?: number | null;
};

export type EdenAIUsageStatementMonth = {
	/** `YYYY-MM`. */
	period?: string | null;
	/** `preliminary`, `available` or `issued`. */
	status?: string | null;
	total_cents?: number | null;
	calls?: number | null;
	number?: string | null;
	invoice_number?: string | null;
	invoice_usage_cents?: number | null;
	issued_at?: string | null;
};

export type EdenAIUsageStatements = {
	levels?: Array<string> | null;
	email_monthly?: boolean | null;
	months?: Array<EdenAIUsageStatementMonth> | null;
};

/** Total cost of one member over the window. */
export type EdenAIUserCostTotal = {
	user?: string | null;
	total_cost?: number | null;
};

/** Confirmation that a video job was deleted. */
export type EdenAIVideoDeletedResponse = {
	id?: string | null;
	object?: string | null;
	deleted?: boolean | null;
};

/** Why a video job failed. */
export type EdenAIVideoError = {
	/** Machine-readable error code. */
	code?: string | null;
	/** Human-readable error message. */
	message?: string | null;
};

/** A page of the caller's video jobs, newest first. */
export type EdenAIVideoListResponse = {
	object?: string | null;
	data?: Array<EdenAIVideoObject> | null;
	first_id?: string | null;
	last_id?: string | null;
	has_more?: boolean | null;
};

/** A video model callable through ``POST /v3/videos``. */
export type EdenAIVideoModel = {
	/** `provider/model` id to pass as `model`. */
	id?: string | null;
	object?: string | null;
	provider?: string | null;
	/** Base price: `price`, `price_unit_quantity`, `price_unit_type`. */
	pricing?: Record<string, EdenAIJsonValue> | null;
	regions?: Array<Record<string, EdenAIJsonValue>> | null;
	/** true when calls to this entry keep no prompts or outputs after the response (Zero Data Retention), under Eden AI's terms with its provider: the model's own terms when they differ, else the provider's; a customer-hosted model is always true. false when they are kept, null when not verified yet. */
	zero_data_retention?: boolean | null;
};

/** Video models available in the caller's region. */
export type EdenAIVideoModelsResponse = {
	object?: string | null;
	data?: Array<EdenAIVideoModel> | null;
};

/** A video generation job, in OpenAI's video object shape. `provider` and `cost` are Eden extensions. Download the finished video from ``GET /v3/videos/{video_id}/content``. */
export type EdenAIVideoObject = {
	/** Job id. Use it to poll, download and delete. */
	id?: string | null;
	object?: string | null;
	/** queued, in_progress, completed or failed. */
	status?: string | null;
	/** 0 while running or failed, 100 when completed. */
	progress?: number | null;
	/** Unix timestamp (seconds) of job creation. */
	created_at?: number | null;
	/** Unix timestamp (seconds) when the job finished. */
	completed_at?: number | null;
	/** Always null: Eden AI keeps the result. */
	expires_at?: number | null;
	/** The `provider/model` that ran the job. */
	model?: string | null;
	/** Clip length in seconds, as a string. */
	seconds?: string | null;
	/** Requested resolution as `WIDTHxHEIGHT`. */
	size?: string | null;
	/** Always null: remix is not supported. */
	remixed_from_video_id?: string | null;
	/** Set when status is failed. */
	error?: EdenAIVideoError | null;
	/** Eden extension: provider that ran the job. */
	provider?: string | null;
	/** Eden extension: cost in USD. 0 while the job is queued or in progress (the reserved estimate is not surfaced); the settled amount once the job completes or fails. */
	cost?: number | null;
};

/** List of voices. */
export type EdenAIVoiceListResponse = {
	/** Object type */
	object?: string | null;
	/** Voices, sorted by provider then name. */
	data?: Array<EdenAIVoiceObject> | null;
};

/** One text-to-speech voice and the models that accept it. */
export type EdenAIVoiceObject = {
	/** Voice identifier. Send this value as `voice`. */
	id?: string | null;
	/** Object type */
	object?: string | null;
	/** Display name. Also accepted as `voice`, case-insensitively. */
	name?: string | null;
	/** Provider that serves the voice. */
	provider?: string | null;
	/** Model identifiers that accept this voice, in this endpoint's id format. */
	models?: Array<string> | null;
	/** BCP-47 locales the voice speaks. Empty when the voice is multilingual. */
	languages?: Array<string> | null;
	/** Voice gender as published by the provider. */
	gender?: string | null;
	/** Provider-hosted audio sample, when available. */
	preview_url?: string | null;
	/** Used when a request omits `voice` for one of these models. */
	default?: boolean | null;
};

export type EdenAIOperationInputs = {
	'account.whoami': Record<string, never>;
	'apiKeys.create': {
		name: string;
		token_type?: EdenAIManagementKeyCreateTokenTypeEnumInput;
		member?: string;
		balance?: string;
		expire_time?: string;
		active_balance?: boolean;
		balance_reset_amount?: string;
		balance_reset_period?: EdenAIBalanceResetPeriodEnumInput;
		budget_alert_percent?: number | null;
		default_tags?: EdenAIJsonValue | null;
		guardrail_id?: number | null;
	};
	'apiKeys.get': {
		key_id: string;
	};
	'apiKeys.getUsage': {
		/** First day of the window (inclusive). Provide both `begin` and `end`, or neither to get the last 7 days. Usage before 2026-09-03 is not available here; contact support. */
		begin?: string;
		/** Day after the last day of the window (exclusive). The window may not exceed 366 days. */
		end?: string;
		/** Only count this feature. */
		feature?: string;
		key_id: string;
		/** Only count this phase. */
		phase?: string;
		/** Only count this provider. */
		provider?: string;
		/** Granularity of the time series: 1 = day, 2 = week, 3 = month, 4 = year. */
		step: number;
		/** Only count this subfeature. */
		subfeature?: string;
	};
	'apiKeys.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** Only the keys attributed to the member with this email. */
		member?: string;
		/** The initial index from which to return the results. */
		offset?: number;
		/** `false` for the keys still in use, `true` for the revoked ones. */
		revoked?: boolean;
	};
	'apiKeys.revoke': {
		key_id: string;
	};
	'apiKeys.rotate': {
		key_id: string;
	};
	'apiKeys.update': {
		key_id: string;
		/** The token name */
		name?: string;
		/** Weither to use the balance field or not. */
		active_balance?: boolean;
		/** Optional remaining credits balance for this Token, if `active_balance` is set to True and the balance reaches 0, this token will become unusable */
		balance?: string | null;
		/** The amount this token's balance is reset to at the start of each balance_reset_period. Null when balance_reset_period is 'none'. */
		balance_reset_amount?: string | null;
		/** How often this token's balance is reinitialized to balance_reset_amount. 'none' = one-time balance (default, current behaviour). * `none` - None * `daily` - Daily * `weekly` - Weekly * `monthly` - Monthly */
		balance_reset_period?: EdenAIBalanceResetPeriodEnumInput;
		/** Alert the key owner by email when this % of the periodic budget is used. */
		budget_alert_percent?: number | null;
		/** Tags added to every call made with this key. A tag the call sends itself wins on the same key. */
		default_tags?: EdenAIJsonValue | null;
		expire_time?: string | null;
		guardrail_id?: number | null;
	};
	'asyncJobs.create': {
		/** Groups this call with others of your app in one trace, in Monitoring and in the traces exported to your tools, for an app that sends no W3C `traceparent` header. The header wins when both are sent. */
		trace?: EdenAICallerTraceInput | null;
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** Model in format: feature/subfeature/provider[/model] */
		model: string;
		/** Native parameters in the provider's own request format, forwarded to the provider alongside `input`. On some features each provider accepts only an allowlist of parameters, and any other returns 400. */
		provider_params?: Record<string, EdenAIJsonValue> | null;
		/** Feature-specific input fields, nested here rather than at the top level of the body. The fields accepted for the feature/subfeature named in `model` are its `input_schema`, served by GET /v3/info/{feature}/{subfeature}. Examples: - text/ai_detection: {'text': 'content to analyze'} - ocr/ocr:… */
		input: Record<string, EdenAIJsonValue>;
		/** Fallback providers to try if the primary provider fails, in order. Accepted formats: - 'provider' or 'provider/model' (e.g. 'amazon', 'openai/gpt-4') - full model id (e.g 'text/moderation/google', 'image/generation/minimax/image-01') */
		fallbacks?: Array<string>;
		/** Lists this call with the other requests of one session in Monitoring: an agent run, a conversation or a pipeline, LLM calls included. Any stable string you choose. Also accepted as the `x-session-id` header; the body field wins if both are sent. */
		session_id?: string | null;
		/** Include raw provider response in the output */
		show_original_response?: boolean | null;
		/** `compact` trims `output` for LLM and agent callers: base64-encoded media is dropped wherever it appears (the `*_resource_url` download link next to it stays), and so is dense position data such as per-word OCR boxes, table cell boxes and face landmarks; one box per detected item stays. Fields… */
		output_format?: 'full' | 'compact';
		/** Webhook URL to receive job completion notification */
		webhook_receiver?: string | null;
		/** Custom parameters to include in webhook payload */
		user_webhook_parameters?: Record<string, EdenAIJsonValue> | null;
	};
	'asyncJobs.delete': {
		job_id: string;
	};
	'asyncJobs.get': {
		job_id: string;
		/** `compact` trims `output` for LLM and agent callers: base64-encoded media is dropped wherever it appears (the `*_resource_url` download link next to it stays), and so is dense position data such as per-word OCR boxes, table cell boxes and face landmarks; one box per detected item stays. Fields… */
		output_format?: 'full' | 'compact';
	};
	'asyncJobs.list': {
		/** Filter by feature */
		feature?: string | null;
		/** Filter by subfeature */
		subfeature?: string | null;
		/** Filter by status */
		status?: string | null;
		/** Page number (1-indexed) */
		page?: number;
		/** Maximum number of items per page */
		limit?: number;
	};
	'audio.listSpeechModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'audio.listTranscriptionModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'audio.listVoices': {
		/** Restrict to one model, e.g. 'openai/tts-1'. Accepts a model id or any of its active aliases. Default: every speech model available to you. */
		model?: string | null;
		/** Keep voices speaking this language. A bare code ('fr') matches every region; 'fr-CA' matches that locale only. Multilingual voices are always kept. */
		language?: string | null;
		/** Keep voices of this gender. */
		gender?: 'male' | 'female' | 'unknown' | null;
	};
	'audio.speak': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** provider/model, e.g. 'openai/tts-1' */
		model: string;
		/** The text to synthesize into audio. */
		input: string;
		/** Voice to synthesize with: a voice `id` or `name` from `GET /v3/audio/voices?model=...`, matched case-insensitively (e.g. 'alloy'). Omit it to use the model's default voice. A voice id the catalog does not know is sent to the provider unchanged. */
		voice?: string | null;
		/** Audio format: 'mp3', 'opus', 'aac', 'flac', 'wav', or 'pcm'. Defaults to 'mp3'. Note: Gemini TTS models always return WAV and ignore this field. */
		response_format?: string | null;
		/** Playback speed. OpenAI/Azure TTS accept 0.25-4.0; other providers may use a different range or ignore it. */
		speed?: number | null;
		/** Optional guidance for voice and delivery style. */
		instructions?: string | null;
	};
	'audio.transcribe': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** provider/model, e.g. 'mistral/voxtral-mini-transcribe-latest' */
		model: string;
		/** ISO-639-1 language code of the input audio (e.g. 'en'). Omit to let the provider auto-detect where supported. */
		language?: string | null;
		/** Optional text to guide the model's style or continue a prior audio segment's context. */
		prompt?: string | null;
		/** Transcript format: 'json', 'text', 'srt', 'verbose_json', or 'vtt'. Provider support varies; forwarded as-is. */
		response_format?: string | null;
		/** Timestamp granularities to populate with 'verbose_json' (['word'] and/or ['segment']). */
		timestamp_granularities?: Array<string> | null;
		/** Sampling temperature between 0 and 1. */
		temperature?: number | null;
		/** Label who speaks when. Not an OpenAI parameter; forwarded as-is. Mistral (Voxtral) models return a `speaker_id` per segment and require `timestamp_granularities=['segment']`; Deepgram models prefix the `text` with speaker labels. Other providers may reject it. */
		diarize?: boolean | null;
		/** End-user identifier for abuse tracking. */
		user?: string | null;
		/** Id of a file previously uploaded to Eden AI. */
		file_id?: string | null;
		/** An https URL or a base64 data URL pointing at the audio. */
		file_url?: string | null;
	};
	'batches.cancel': {
		/** The batch id: the `id` the create call returned. */
		batch_id: string;
	};
	'batches.create': {
		/** The `file_id` `POST /v3/upload` returned for the JSONL file of requests. */
		input_file_id: string;
		/** The endpoint every line calls. Only `/v1/chat/completions` is accepted. */
		endpoint?: string;
		/** Only `24h` is accepted. */
		completion_window?: string;
		/** Up to 14 string pairs attached to the batch, keys at most 64 characters and values at most 512. The keys `eden_batch_id` and `eden_request_id` are reserved. */
		metadata?: Record<string, string> | null;
		/** URL notified once the batch has finished and settled. */
		webhook_receiver?: string | null;
	};
	'batches.get': {
		/** The batch id: the `id` the create call returned. */
		batch_id: string;
	};
	'batches.getResults': {
		/** The batch id: the `id` the create call returned. */
		batch_id: string;
	};
	'batches.list': {
		/** Batches to return (1-100). */
		limit?: number;
		/** Cursor: return the batches created before this batch id (the previous page's `last_id`). */
		after?: string | null;
		/** Only the batches run on this model (`<provider>/<model>`, such as `openai/<model>` or `anthropic/<model>`), whether their lines named it or one of its aliases, deactivated aliases included. A batch whose lines named an alias since deleted is listed under that alias name only. */
		model?: string | null;
	};
	'billing.downloadStatementCsv': {
		/** The month, as `YYYY-MM`. */
		period: string;
	};
	'billing.downloadStatementPdf': {
		/** The month, as `YYYY-MM`. */
		period: string;
	};
	'billing.get': Record<string, never>;
	'billing.getContacts': Record<string, never>;
	'billing.getDetails': Record<string, never>;
	'billing.getInvoice': {
		/** The invoice's id, as the invoice list returns it. */
		invoice_id: string;
	};
	'billing.getStatement': {
		/** The month, as `YYYY-MM`. */
		period: string;
	};
	'billing.listInvoices': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'billing.listStatements': Record<string, never>;
	'chat.complete': {
		/** Groups this call with others of your app in one trace, in Monitoring and in the traces exported to your tools, for an app that sends no W3C `traceparent` header. The header wins when both are sent. */
		trace?: EdenAICallerTraceInput | null;
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** List of fallback model IDs to try if the primary model fails. Models are tried in order. Example: ['anthropic/claude-3-opus', 'openai/gpt-4o'] */
		fallbacks?: Array<string> | null;
		/** Identifies a conversation, so its requests keep reaching the provider that holds its prompt cache and are listed together as one session in Monitoring. Any stable string you choose: a thread id, a ticket number, an agent run. Also accepted as the `x-session-id` header, for clients that cannot… */
		session_id?: string | null;
		/** Models the '@edenai' router may choose BETWEEN — it picks the model, whereas `routing` picks the provider for a model you already named. Used only when model='@edenai'. Each entry is a bare model name (e.g. 'gpt-5.5' — the winner's provider is then picked like any provider-less request) or a… */
		router_candidates?: Array<string> | null;
		/** List of hooks to run before the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'pdf_text_extract', 'params': {'method': 'default'}}] */
		pre_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		/** List of hooks to run after the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'json_heal', 'params': {'json_schema': {...}}}] */
		post_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		/** The name of the LLM model to use. */
		model: string;
		/** The messages to send to the LLM model. */
		messages: Array<EdenAIMessageInput>;
		/** The number of completions to generate for each prompt. Defaults to 1. */
		n?: number | null;
		/** The reasoning effort level for the LLM model. */
		reasoning_effort?:
			| 'minimal'
			| 'low'
			| 'medium'
			| 'high'
			| 'max'
			| 'xhigh'
			| 'disable'
			| 'none'
			| null;
		/** Object of metadata associated with the chat request. Can be used to provide additional context or tracking information. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Penalty for repeated tokens in the output. */
		frequency_penalty?: number | null;
		/** Logit bias to influence token generation. */
		logit_bias?: Record<string, number> | null;
		/** Whether to include log probabilities of tokens in the output. Defaults to False. */
		logprobs?: boolean | null;
		/** Number of top log probabilities to return with each token. An integer between 0 and 20. */
		top_logprobs?: number | null;
		/** The maximum number of tokens to generate in the chat completion */
		max_tokens?: number | null;
		/** An upper bound for the number of tokens that can be generated for a completion, including visible output tokens and reasoning tokens. */
		max_completion_tokens?: number | null;
		/** List of supported input/output modalities for the chat. */
		modalities?: Array<string> | null;
		/** field for storing prediction-related information. */
		prediction?: Record<string, EdenAIJsonValue> | null;
		/** dictionary for audio-related parameters or metadata. */
		audio?: Record<string, EdenAIJsonValue> | null;
		/** Penalty for new tokens based on their presence in the text so far. */
		presence_penalty?: number | null;
		/** Specify the desired response format for the completion. */
		response_format?: Record<string, EdenAIJsonValue> | null;
		/** Seed for random number generation. */
		seed?: number | null;
		/** 'auto': Automatically select appropriate tier 'default': Use the default service tier 'flex': 50% cheaper processing with increased latency (OpenAI o3/o4-mini) 'scale' / 'priority': OpenAI scale and priority processing tiers */
		service_tier?: 'auto' | 'default' | 'flex' | 'scale' | 'priority' | null;
		/** Stop sequence(s) that end generation: a single string or a list of up to 4 strings. */
		stop?: (string | Array<string>) | null;
		/** Streaming is off here: the call returns the whole response once the model finishes. */
		stream?: false;
		/** Options for streaming responses, such as chunk size or format. */
		stream_options?: Record<string, EdenAIJsonValue> | null;
		/** Sampling temperature for controlling randomness in output. */
		temperature?: number | null;
		/** Nucleus sampling parameter for controlling diversity in output. Defaults to 1.0. */
		top_p?: number | null;
		/** List of tools that can be used by the model to assist in generating responses. */
		tools?: Array<Record<string, EdenAIJsonValue>> | null;
		/** Specify how tools should be used. Can be 'auto', 'required', 'none', or an object to force a specific tool. */
		tool_choice?: (string | Record<string, EdenAIJsonValue>) | null;
		/** Whether to allow parallel tool calls in the completion. */
		parallel_tool_calls?: boolean | null;
		/** Your id for the end user behind the request. Recorded as the request's end user in Monitoring and trace export. */
		user?: string | null;
		/** Stable, non-identifying end-user identifier for OpenAI's safety checks (up to 128 characters). Forwarded to OpenAI only when the call runs on your own OpenAI key. */
		safety_identifier?: string | null;
		/** Controls function calling (legacy). The string 'none' or 'auto', or an object forcing a specific function, e.g. {'name': 'my_function'}. */
		function_call?: ('none' | 'auto' | Record<string, EdenAIJsonValue>) | null;
		/** List of functions that can be called by the model to assist in generating responses. */
		functions?: Array<Record<string, EdenAIJsonValue>> | null;
		/** Parameters related to the model's reasoning or thinking process. */
		thinking?: Record<string, EdenAIJsonValue> | null;
		/** Options for web search integration. Example: json web_search_options={ "search_context_size": "medium" # Options: "low", "medium", "high" } */
		web_search_options?: Record<string, EdenAIJsonValue> | null;
		/** Hint the model to be more or less expansive in its replies. Values: "low", "medium", "high". low (gpt5 models) */
		verbosity?: 'low' | 'medium' | 'high' | null;
		/** Prompt-cache routing hint (OpenAI): requests sharing a key and a common prompt prefix are routed to the same cache shard, improving hit rates for high-volume shared prefixes. Forwarded to providers that support it, dropped elsewhere. Also read for provider stickiness when no `session_id` or… */
		prompt_cache_key?: string | null;
		/** How long the provider retains the prompt cache — OpenAI currently accepts "in_memory" (provider default, typically 5-10 minutes) and "24h" (extended retention, supported on gpt-5.x and gpt-4.1). The known values are advertised in the schema but not enforced: the value is passed through verbatim… */
		prompt_cache_retention?: ('in_memory' | '24h' | string) | null;
		/** Request-level prompt-cache settings (mode and ttl) for OpenAI GPT-5.6 and newer models. Ignored by models that don't support prompt caching. */
		prompt_cache_options?: EdenAIPromptCacheOptionsInput | null;
		/** Additional parameters to pass in the request body to the provider API. */
		extra_body?: Record<string, EdenAIJsonValue> | null;
		/** Image generation configuration for Google Gemini image models (e.g. google/gemini-2.5-flash-image). */
		image_config?: EdenAIGeminiImageConfigInput | null;
		/** Additional HTTP headers to pass to the provider API. */
		extra_headers?: Record<string, string> | null;
	};
	'collections.addItem': {
		collection_id: string;
		/** File to add, as a file id from /v3/upload or a URL. Accepted MIME types depend on the collection's subfeature (images for image/face_recognition). */
		file: string;
	};
	'collections.create': {
		/** Model string the collection binds to, as 'feature/subfeature/provider' (e.g. 'image/face_recognition/amazon'). Fixed at creation: item operations and /v3/universal-ai calls against this collection all run on that provider. */
		model: string;
		/** Optional human-readable name for the collection. */
		name?: string | null;
	};
	'collections.delete': {
		collection_id: string;
	};
	'collections.deleteItem': {
		collection_id: string;
		item_id: string;
	};
	'collections.get': {
		collection_id: string;
	};
	'collections.list': {
		/** Filter by 'feature/subfeature' or 'feature/subfeature/provider' */
		model?: string | null;
		/** Page number (1-indexed) */
		page?: number;
		/** Maximum number of items per page */
		limit?: number;
	};
	'collections.listItems': {
		collection_id: string;
	};
	'decisions.create': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** The content to decide about: a plain string, or a JSON object / array of related context. */
		state: string | Record<string, EdenAIJsonValue> | Array<EdenAIJsonValue>;
		/** Typed questions keyed by name: `noul` (yes/no probability), `choice` (one of the `criteria` keys) or `score` (position on the ordered `criteria` rubric). */
		questions: Record<
			string,
			| EdenAINoulQuestionInput
			| EdenAIChoiceQuestionInput
			| EdenAIScoreQuestionInput
		>;
		/** Model identifier in 'provider/model' format, e.g. 'typesafe/jev-latest'. */
		model: string;
		/** Stable, non-identifying end-user identifier for OpenAI's safety checks (up to 128 characters). Forwarded to OpenAI only when the call runs on your own OpenAI key. */
		safety_identifier?: string | null;
		/** Decision models to try, in order, if the primary model fails. Each is a 'provider/model' id or a model name with no provider prefix. Example: ['typesafe/jev-latest']. */
		fallbacks?: Array<string> | null;
		/** Arbitrary metadata attached to the request. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Additional HTTP headers forwarded to the provider API. */
		extra_headers?: Record<string, string> | null;
		/** Additional body fields forwarded to the provider API. */
		extra_body?: Record<string, EdenAIJsonValue> | null;
	};
	'decisions.listModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'embeddings.create': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** Input to embed: string, list of strings, pre-tokenized list of ints, or pre-tokenized batch (list of int lists). Max 2048 items for OpenAI. */
		input: string | Array<string> | Array<number> | Array<Array<number>>;
		/** Model identifier in 'provider/model' format, e.g. 'openai/text-embedding-3-small'. */
		model: string;
		/** Output encoding: 'float' (default) or 'base64'. */
		encoding_format?: 'float' | 'base64' | null;
		/** Reduce output vector size. 3-series models only. */
		dimensions?: number | null;
		/** End-user identifier for abuse tracking. Recorded as the request's end user in Monitoring and trace export. */
		user?: string | null;
		/** Embedding models to try, in order, if the primary model fails. Each is a 'provider/model' id or a model name with no provider prefix. Example: ['openai/text-embedding-3-small']. */
		fallbacks?: Array<string> | null;
		/** Arbitrary metadata attached to the request. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Additional HTTP headers forwarded to the provider API. */
		extra_headers?: Record<string, string> | null;
		/** Additional body fields forwarded to the provider API. */
		extra_body?: Record<string, EdenAIJsonValue> | null;
	};
	'embeddings.listModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'files.deleteAll': Record<string, never>;
	'files.deleteMany': {
		/** List of file IDs to delete (1-100) */
		file_ids: Array<string>;
	};
	'files.download': {
		file_id: string;
	};
	'files.get': {
		file_id: string;
	};
	'files.list': {
		/** Filter by purpose */
		purpose?: string | null;
		/** Page number (1-indexed) */
		page?: number;
		/** Maximum number of items per page */
		limit?: number;
	};
	'files.upload': {
		/** File to upload */
		file: FileInput;
		/** Expiration in days (1-30) */
		expires_in_days?: number;
		/** Purpose of the file */
		purpose?: string;
	};
	'groups.get': {
		external_group_id: string;
	};
	'groups.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'groups.removeRole': {
		/** The group's id in your identity provider. */
		external_group_id: string;
	};
	'groups.setRole': {
		/** The group's id in your identity provider. */
		external_group_id: string;
		role_id: number;
		priority?: number;
	};
	'guardrails.create': {
		name: string;
		description?: string | null;
		model_rules?: EdenAIJsonValue | null;
		rate_limit?: string | null;
		budget_cap?: number | null;
		budget_period?: EdenAIBudgetPeriodEnumInput | null;
		budget_alert_percent?: number | null;
		pii?: EdenAIJsonValue | null;
	};
	'guardrails.delete': {
		/** The guardrail's id. */
		guardrail_id: number;
	};
	'guardrails.get': {
		/** The guardrail's id. */
		guardrail_id: number;
	};
	'guardrails.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'guardrails.setActive': {
		/** The guardrail's id. */
		guardrail_id: number;
		is_active: boolean;
	};
	'guardrails.update': {
		/** The guardrail's id. */
		guardrail_id: number;
		name: string;
		description?: string | null;
		model_rules?: EdenAIJsonValue | null;
		rate_limit?: string | null;
		budget_cap?: number | null;
		budget_period?: EdenAIBudgetPeriodEnumInput | null;
		budget_alert_percent?: number | null;
		pii?: EdenAIJsonValue | null;
	};
	'images.edit': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** provider/model, e.g. 'openai/gpt-image-2' */
		model: string;
		prompt: string;
		n?: number | null;
		/** Provider-specific size string. OpenAI accepts '1024x1024', '1536x1024', '1024x1536', 'auto'. Vertex Imagen accepts square or aspect-ratio strings. Validation is delegated to the provider. */
		size?: string | null;
		/** End-user identifier for abuse tracking. */
		user?: string | null;
		/** Stable, non-identifying end-user identifier for OpenAI's safety checks (up to 128 characters). Forwarded to OpenAI only when the call runs on your own OpenAI key. */
		safety_identifier?: string | null;
		/** Arbitrary metadata attached to the request. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Additional HTTP headers forwarded to the provider API. Credential headers (Authorization, x-api-key, ...) are rejected. */
		extra_headers?: Record<string, string> | null;
		/** One or more input images. Each entry references one image via exactly one of `file_id` (an Eden upload id) or `image_url` (https URL or base64 data URL). The first image is the canvas; subsequent images are inpaint references. */
		images: Array<EdenAIImageRefInput>;
		/** Optional mask image (PNG with transparent pixels marking the regions to edit). Same shape as an `images[]` entry. */
		mask?: EdenAIImageRefInput | null;
	};
	'images.generate': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** provider/model, e.g. 'openai/gpt-image-2' */
		model: string;
		prompt: string;
		n?: number | null;
		/** Provider-specific size string. OpenAI accepts '1024x1024', '1536x1024', '1024x1536', 'auto'. Vertex Imagen accepts square or aspect-ratio strings. Validation is delegated to the provider. */
		size?: string | null;
		/** End-user identifier for abuse tracking. */
		user?: string | null;
		/** Stable, non-identifying end-user identifier for OpenAI's safety checks (up to 128 characters). Forwarded to OpenAI only when the call runs on your own OpenAI key. */
		safety_identifier?: string | null;
		/** Arbitrary metadata attached to the request. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Additional HTTP headers forwarded to the provider API. Credential headers (Authorization, x-api-key, ...) are rejected. */
		extra_headers?: Record<string, string> | null;
		/** Provider-specific quality string (e.g. 'low', 'medium', 'high', 'standard', 'hd', 'auto'). Accepted values depend on the model. */
		quality?: string | null;
		/** Legacy DALL-E parameter. Ignored by gpt-image-* and forwarded to the provider for any model that still honors it. */
		response_format?: string | null;
	};
	'images.listModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'info.getSubfeature': {
		feature: string;
		subfeature: string;
		/** Schema format: 'simplified' for flat readable format, 'json_schema' for full Pydantic JSON Schema */
		format?: EdenAISchemaFormatInput;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
	};
	'info.listFeatures': {
		/** 'schemas' embeds in every subfeature what GET /v3/info/{feature}/{subfeature} adds: endpoints, request, input and output schemas, and provider_params. */
		include?: EdenAIInfoIncludeInput | null;
		/** Schema format: 'simplified' for flat readable format, 'json_schema' for full Pydantic JSON Schema */
		format?: EdenAISchemaFormatInput;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
	};
	'info.listSubfeatures': {
		feature: string;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
	};
	'info.listTtsVoices': {
		/** Restrict to one model, e.g. 'audio/tts/google/wavenet'. Default: every text-to-speech model available to you. */
		model?: string | null;
		/** Keep voices speaking this language. A bare code ('fr') matches every region; 'fr-CA' matches that locale only. Multilingual voices are always kept. */
		language?: string | null;
		/** Keep voices of this gender. */
		gender?: 'male' | 'female' | 'unknown' | null;
	};
	'managementKeys.create': {
		name: string;
		scopes: Array<EdenAIScopesEnumInput>;
		expire_time?: string | null;
	};
	'managementKeys.list': Record<string, never>;
	'managementKeys.revoke': {
		key_id: string;
	};
	'members.get': {
		/** The member's email address. */
		email: string;
	};
	'members.invite': {
		email: string;
		first_name?: string;
		last_name?: string;
	};
	'members.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'members.remove': {
		/** The member's email address. */
		email: string;
	};
	'members.removeRole': {
		/** The member's email address. */
		email: string;
	};
	'members.setRole': {
		/** The member's email address. */
		email: string;
		role_id?: number;
	};
	'members.update': {
		/** The member's email address. */
		email: string;
		guardrail_id?: number | null;
	};
	'messages.countTokens': {
		model: string;
		messages: Array<EdenAIAnthropicMessageInput>;
		system?: (string | Array<Record<string, EdenAIJsonValue>>) | null;
		tools?: Array<Record<string, EdenAIJsonValue>> | null;
		tool_choice?: Record<string, EdenAIJsonValue> | null;
	};
	'messages.create': {
		/** Groups this call with others of your app in one trace, in Monitoring and in the traces exported to your tools, for an app that sends no W3C `traceparent` header. The header wins when both are sent. */
		trace?: EdenAICallerTraceInput | null;
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** List of fallback model IDs to try if the primary model fails. Models are tried in order. Example: ['anthropic/claude-3-opus', 'openai/gpt-4o'] */
		fallbacks?: Array<string> | null;
		/** Identifies a conversation, so its requests keep reaching the provider that holds its prompt cache and are listed together as one session in Monitoring. Any stable string you choose: a thread id, a ticket number, an agent run. Also accepted as the `x-session-id` header, for clients that cannot… */
		session_id?: string | null;
		/** Models the '@edenai' router may choose BETWEEN — it picks the model, whereas `routing` picks the provider for a model you already named. Used only when model='@edenai'. Each entry is a bare model name (e.g. 'gpt-5.5' — the winner's provider is then picked like any provider-less request) or a… */
		router_candidates?: Array<string> | null;
		/** List of hooks to run before the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'pdf_text_extract', 'params': {'method': 'default'}}] */
		pre_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		/** List of hooks to run after the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'json_heal', 'params': {'json_schema': {...}}}] */
		post_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		model: string;
		messages: Array<EdenAIAnthropicMessageInput>;
		max_tokens?: number | null;
		system?: (string | Array<Record<string, EdenAIJsonValue>>) | null;
		temperature?: number | null;
		top_p?: number | null;
		top_k?: number | null;
		/** Streaming is off here: the call returns the whole response once the model finishes. */
		stream?: false;
		stop_sequences?: Array<string> | null;
		tools?: Array<Record<string, EdenAIJsonValue>> | null;
		tool_choice?: Record<string, EdenAIJsonValue> | null;
		metadata?: Record<string, EdenAIJsonValue> | null;
		thinking?: Record<string, EdenAIJsonValue> | null;
		extra_headers?: Record<string, string> | null;
	};
	'models.list': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'moderations.create': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** Text or multimodal content to classify. */
		input:
			| string
			| Array<string>
			| Array<EdenAIModerationTextInputInput | EdenAIModerationImageInputInput>;
		/** Model identifier in 'provider/model' format, e.g. 'openai/omni-moderation-latest'. */
		model?: string;
	};
	'moderations.listModels': {
		/** How to group the listing. 'endpoints' is one entry per provider/model id. 'models' (default) is one entry per routable model name with its provider endpoints nested underneath, plus one per routing policy you can call — send that name as `model` to let Eden AI choose the provider. Models your… */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'organization.get': Record<string, never>;
	'organization.update': {
		name?: string;
		zero_data_retention?: boolean;
		allowed_regions?: Array<EdenAIAllowedRegionsEnumInput>;
		session_tracking?: boolean;
		rbac_enabled?: boolean;
		default_guardrail_id?: number | null;
		sso_required?: boolean;
	};
	'permissions.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'rerank.create': {
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** Model identifier in 'provider/model' format, e.g. 'vertex/semantic-ranker-default-004'. */
		model: string;
		/** The search query to rank the documents against. */
		query: string;
		/** The texts to rank, at most 1000. */
		documents: Array<string>;
		/** Return only the `top_n` most relevant results. Defaults to all documents. */
		top_n?: number | null;
		/** Echo each ranked document's text in its result under `document.text`. */
		return_documents?: boolean;
		/** Arbitrary metadata attached to the request. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Additional HTTP headers forwarded to the provider API. */
		extra_headers?: Record<string, string> | null;
	};
	'rerank.listModels': {
		/** How to group the listing. 'endpoints' (default) is one entry per provider/model id, each callable as `model`. 'models' groups those entries under their model name; the name itself cannot be called on this endpoint, so send one of its `endpoints[].id` (provider/model) as `model`. */
		view?: 'endpoints' | 'models' | null;
		/** Keeps entries whose `id` contains this text, ignoring case. */
		q?: string | null;
		/** Keeps entries whose `owned_by` is one of these, e.g. `anthropic,openai`: the provider with `view=endpoints`, the model's author with `view=models`. Several values: separate them with commas or repeat the parameter. */
		owned_by?: Array<string> | null;
		/** Keeps entries that accept all of these inputs, e.g. `image,file`. Several values: separate them with commas or repeat the parameter. */
		input_modalities?: Array<string> | null;
		/** Keeps entries that produce all of these outputs, e.g. `image`. Several values: separate them with commas or repeat the parameter. */
		output_modalities?: Array<string> | null;
		/** Keeps entries with all of these `capabilities` flags true, named without `supports_`, e.g. `function_calling,reasoning`. Several values: separate them with commas or repeat the parameter. */
		capabilities?: Array<string> | null;
		/** Keeps entries whose `context_length` is at least this many tokens. */
		context?: number | null;
		/** Keeps entries whose input rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_input_price?: number | null;
		/** Keeps entries whose output rate is at most this, in USD per million tokens. Entries priced by another unit (per image, per second) are kept. */
		max_output_price?: number | null;
		/** Keeps entries served in this region: a `regions[].code` such as `eu` or `us`. */
		region?: string | null;
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
		/** Orders the listing: 'newest' first, 'price' by lowest input rate, 'context' by largest `context_length`. Entries without that value come last. */
		sort?: 'newest' | 'price' | 'context' | null;
	};
	'responses.create': {
		/** Groups this call with others of your app in one trace, in Monitoring and in the traces exported to your tools, for an app that sends no W3C `traceparent` header. The header wins when both are sent. */
		trace?: EdenAICallerTraceInput | null;
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** How to pick between the providers that serve the requested model. Applies when `model` is a model name with no provider prefix (e.g. 'gpt-5.5'); ignored for a concrete 'provider/model' id, which already names its provider, except `zero_data_retention`, which holds every model in the request to… */
		routing?: EdenAIProviderRoutingPreferencesInput | null;
		/** List of fallback model IDs to try if the primary model fails. Models are tried in order. Example: ['anthropic/claude-3-opus', 'openai/gpt-4o'] */
		fallbacks?: Array<string> | null;
		/** Identifies a conversation, so its requests keep reaching the provider that holds its prompt cache and are listed together as one session in Monitoring. Any stable string you choose: a thread id, a ticket number, an agent run. Also accepted as the `x-session-id` header, for clients that cannot… */
		session_id?: string | null;
		/** Models the '@edenai' router may choose BETWEEN — it picks the model, whereas `routing` picks the provider for a model you already named. Used only when model='@edenai'. Each entry is a bare model name (e.g. 'gpt-5.5' — the winner's provider is then picked like any provider-less request) or a… */
		router_candidates?: Array<string> | null;
		/** List of hooks to run before the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'pdf_text_extract', 'params': {'method': 'default'}}] */
		pre_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		/** List of hooks to run after the LLM provider call. Each entry must have an 'action' key and optional 'params'. Example: [{'action': 'json_heal', 'params': {'json_schema': {...}}}] */
		post_hooks?: Array<Record<string, EdenAIJsonValue>> | null;
		/** Model identifier, e.g. 'openai/gpt-4o' */
		model: string;
		/** Text, image, or file inputs to the model. Optional when continuing a conversation via previous_response_id. */
		input?:
			| (
					| string
					| Array<EdenAIEasyInputMessageInput | EdenAIResponseInputItemInput>
			  )
			| null;
		/** System/developer instructions prepended to input. Not carried over when using previous_response_id. */
		instructions?: string | null;
		/** ID of a prior response to continue a multi-turn conversation. The provider manages conversation state server-side. */
		previous_response_id?: string | null;
		/** Streaming is off here: the call returns the whole response once the model finishes. */
		stream?: false;
		/** List of tools the model may call (function, web_search, file_search, etc.). */
		tools?: Array<Record<string, EdenAIJsonValue>> | null;
		/** Controls which tool is called. 'auto', 'required', 'none', or a specific tool object. */
		tool_choice?: (string | Record<string, EdenAIJsonValue>) | null;
		temperature?: number | null;
		top_p?: number | null;
		max_output_tokens?: number | null;
		/** Reasoning configuration, e.g. {'effort': 'low'|'medium'|'high'}. */
		reasoning?: Record<string, EdenAIJsonValue> | null;
		/** How to handle context that exceeds the model's context window. */
		truncation?: 'auto' | 'disabled' | null;
		/** Whether the provider should store the response server-side for later retrieval. */
		store?: boolean | null;
		/** Up to 16 key-value pairs for tagging. */
		metadata?: Record<string, EdenAIJsonValue> | null;
		/** Stable end-user identifier for abuse detection. Recorded as the request's end user in Monitoring and trace export. */
		user?: string | null;
		/** Stable, non-identifying end-user identifier for OpenAI's safety checks (up to 128 characters). Forwarded to OpenAI only when the call runs on your own OpenAI key. */
		safety_identifier?: string | null;
		/** Prompt-cache routing hint (OpenAI): requests sharing a key and a common prompt prefix are routed to the same cache shard, improving hit rates for high-volume shared prefixes. Forwarded to providers that support it, dropped elsewhere. Also read for provider stickiness when no `session_id` or… */
		prompt_cache_key?: string | null;
		/** How long the provider retains the prompt cache — OpenAI currently accepts "in_memory" (provider default, typically 5-10 minutes) and "24h" (extended retention, supported on gpt-5.x and gpt-4.1). The known values are advertised in the schema but not enforced: the value is passed through verbatim… */
		prompt_cache_retention?: ('in_memory' | '24h' | string) | null;
		/** Request-level prompt-cache settings (mode and ttl) for OpenAI GPT-5.6 and newer models. Ignored by models that don't support prompt caching. */
		prompt_cache_options?: EdenAIPromptCacheOptionsInput | null;
		parallel_tool_calls?: boolean | null;
		/** Text output configuration, e.g. {'format': {'type': 'json_schema', ...}}. */
		text?: Record<string, EdenAIJsonValue> | null;
		/** Additional output data to include, e.g. 'file_search_call.results'. */
		include?: Array<string> | null;
		/** Whether to run the model response in the background. */
		background?: boolean | null;
		/** Processing tier, billed at that tier's rates (e.g. 'ultrafast' on openai/gpt-6.1-sol and openai/gpt-6-astra). A model that has no rates for the requested priority or ultrafast tier runs on the default tier; the response's service_tier reports the tier that ran. */
		service_tier?:
			| 'auto'
			| 'default'
			| 'flex'
			| 'scale'
			| 'priority'
			| 'ultrafast'
			| null;
	};
	'responses.delete': {
		response_id: string;
	};
	'responses.get': {
		response_id: string;
	};
	'roles.create': {
		name: string;
		description?: string | null;
		permissions: Array<string>;
	};
	'roles.delete': {
		/** The role's id. */
		role_id: number;
	};
	'roles.get': {
		/** The role's id. */
		role_id: number;
	};
	'roles.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
	};
	'roles.update': {
		/** The role's id. */
		role_id: number;
		name: string;
		description?: string | null;
		permissions: Array<string>;
	};
	'routingPolicies.delete': {
		/** The policy's handle, as called with `policy/{name}`. */
		name: string;
		/** Optional, and only ever the scope your credential writes: `organization` with a management key, `user` with your own API key or session token. Naming the other one is refused (403) rather than silently written elsewhere. */
		scope?: 'organization' | 'user';
	};
	'routingPolicies.get': {
		/** The policy's handle, as called with `policy/{name}`. */
		name: string;
		/** Only policies of this scope: `user` for your personal ones, `organization` for the organization's. Without it, both. A management key only ever sees the organization's. */
		scope?: 'organization' | 'user';
	};
	'routingPolicies.list': {
		/** Number of results to return per page. */
		limit?: number;
		/** The initial index from which to return the results. */
		offset?: number;
		/** Only policies of this scope: `user` for your personal ones, `organization` for the organization's. Without it, both. A management key only ever sees the organization's. */
		scope?: 'organization' | 'user';
	};
	'routingPolicies.put': {
		/** The policy's handle, as called with `policy/{name}`. */
		name: string;
		/** Optional, and only ever the scope your credential writes: `organization` with a management key, `user` with your own API key or session token. Naming the other one is refused (403) rather than silently written elsewhere. */
		scope?: 'organization' | 'user';
		/** The policy `version` you read, in double quotes (`"3"`): the replace happens only if that version is still current, else 412 with the current version. `"0"` creates the policy only when none is stored yet. */
		ifMatch?: string;
		description?: string;
		enabled?: boolean;
		strategy: EdenAIStrategyEnumInput;
		/** A model id, a canonical name, an alias, or another policy as `policy/{name}` (one level deep; it takes only a `weight`). */
		targets: Array<EdenAIPolicyTargetRequestInput>;
		defaults?: EdenAIPolicyDefaultsRequestInput;
		lock?: Array<EdenAILockEnumInput>;
		/** A model id, a canonical name, an alias, or another policy as `policy/{name}` (one level deep; it takes only a `weight`). */
		fallbacks?: Array<string>;
	};
	'search.listModels': {
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
	};
	'search.run': {
		/** The search query. At most 128 characters on `deepseek`. */
		query: string;
		/** Search provider, e.g. `tavily`. Optional when the provider is in the path (`POST /v3/search/{provider}`). List the ids with GET /v3/search/models. */
		model?: string | null;
		/** Most results to return (1-20). A provider may return fewer; on `zai` the results are cut to this number after the search. */
		max_results?: number;
		/** Domains to restrict results to, or, with a leading `-`, domains to exclude (`-pinterest.com`). Allow and deny entries cannot be mixed. Up to 20. */
		search_domain_filter?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code to bias results toward, e.g. `US`. */
		country?: string | null;
	};
	'search.runWithProvider': {
		provider: string;
		/** The search query. At most 128 characters on `deepseek`. */
		query: string;
		/** Search provider, e.g. `tavily`. Optional when the provider is in the path (`POST /v3/search/{provider}`). List the ids with GET /v3/search/models. */
		model?: string | null;
		/** Most results to return (1-20). A provider may return fewer; on `zai` the results are cut to this number after the search. */
		max_results?: number;
		/** Domains to restrict results to, or, with a leading `-`, domains to exclude (`-pinterest.com`). Allow and deny entries cannot be mixed. Up to 20. */
		search_domain_filter?: Array<string> | null;
		/** ISO 3166-1 alpha-2 country code to bias results toward, e.g. `US`. */
		country?: string | null;
	};
	'universalAi.run': {
		/** Groups this call with others of your app in one trace, in Monitoring and in the traces exported to your tools, for an app that sends no W3C `traceparent` header. The header wins when both are sent. */
		trace?: EdenAICallerTraceInput | null;
		/** Up to 10 key/value labels recorded with this call, for filtering and grouping usage. Merged with the `X-EdenAI-Tags` header. */
		tags?: EdenAIJsonValue;
		/** Model in format: feature/subfeature/provider[/model] */
		model: string;
		/** Native parameters in the provider's own request format, forwarded to the provider alongside `input`. On some features each provider accepts only an allowlist of parameters, and any other returns 400. */
		provider_params?: Record<string, EdenAIJsonValue> | null;
		/** Feature-specific input fields, nested here rather than at the top level of the body. The fields accepted for the feature/subfeature named in `model` are its `input_schema`, served by GET /v3/info/{feature}/{subfeature}. Examples: - text/ai_detection: {'text': 'content to analyze'} - ocr/ocr:… */
		input: Record<string, EdenAIJsonValue>;
		/** Fallback providers to try if the primary provider fails, in order. Accepted formats: - 'provider' or 'provider/model' (e.g. 'amazon', 'openai/gpt-4') - full model id (e.g 'text/moderation/google', 'image/generation/minimax/image-01') */
		fallbacks?: Array<string>;
		/** Lists this call with the other requests of one session in Monitoring: an agent run, a conversation or a pipeline, LLM calls included. Any stable string you choose. Also accepted as the `x-session-id` header; the body field wins if both are sent. */
		session_id?: string | null;
		/** Include raw provider response in the output */
		show_original_response?: boolean | null;
		/** `compact` trims `output` for LLM and agent callers: base64-encoded media is dropped wherever it appears (the `*_resource_url` download link next to it stays), and so is dense position data such as per-word OCR boxes, table cell boxes and face landmarks; one box per detected item stays. Fields… */
		output_format?: 'full' | 'compact';
	};
	'usage.exportRequests': {
		api_key?: string;
		api_version?: string;
		begin?: string;
		call_type?: string;
		end?: string;
		error_kind?: string;
		exclude_api_key?: string;
		exclude_api_version?: string;
		exclude_call_type?: string;
		exclude_error_kind?: string;
		exclude_feature?: string;
		exclude_provider?: string;
		exclude_status_code?: string;
		exclude_subfeature?: string;
		exclude_team?: string;
		exclude_user?: string;
		feature?: string;
		/** * `any` - any * `success` - success * `error` - error * `provider_fault` - provider_fault * `caller_fault` - caller_fault * `rate_limit` - rate_limit */
		outcome?:
			| 'any'
			| 'success'
			| 'error'
			| 'provider_fault'
			| 'caller_fault'
			| 'rate_limit';
		provider?: string;
		search?: string;
		/** Only the requests of this session, by the exact id the caller declared. */
		session_id?: string;
		status_code?: string;
		streaming?: boolean | null;
		subfeature?: string;
		team?: string;
		/** Only the requests of this trace: the 32 hexadecimal characters of the trace id the caller sent in its `traceparent` header. */
		trace_id?: string;
		user?: string;
	};
	'usage.get': {
		/** First day of the window (inclusive). Provide both `begin` and `end`, or neither to get the last 7 days. Usage before 2026-09-03 is not available here; contact support. */
		begin?: string;
		/** Day after the last day of the window (exclusive). The window may not exceed 366 days. */
		end?: string;
		/** Only count this feature. */
		feature?: string;
		/** Break the totals down per member. * `user` - user */
		group_by?: 'user';
		/** Only count usage of this API key (404 if not in the organization). */
		key_id?: string;
		/** Only count this phase. */
		phase?: string;
		/** Only count this provider. */
		provider?: string;
		/** Granularity of the time series: 1 = day, 2 = week, 3 = month, 4 = year. */
		step: number;
		/** Only count this subfeature. */
		subfeature?: string;
		/** Only count usage of the API keys with this name. Use `base_token` for usage not attributed to any key. Ignored when `key_id` is given. */
		token?: string;
		/** Only count usage of this member (404 if not in the organization). */
		user?: string;
	};
	'usage.getFacets': {
		begin?: string;
		/** * `all` - all * `eden` - eden * `own_keys` - own_keys */
		billing?: 'all' | 'eden' | 'own_keys';
		end?: string;
		tag_key?: string;
	};
	'usage.getLlm': {
		api_key?: string;
		begin?: string;
		/** * `all` - all * `eden` - eden * `own_keys` - own_keys */
		billing?: 'all' | 'eden' | 'own_keys';
		end?: string;
		exclude_api_key?: string;
		exclude_model?: string;
		exclude_provider?: string;
		exclude_subfeature?: string;
		exclude_team?: string;
		exclude_user?: string;
		/** * `hour` - hour * `day` - day */
		interval?: 'hour' | 'day';
		model?: string;
		provider?: string;
		subfeature?: string;
		team?: string;
		user?: string;
	};
	'usage.getLlmModels': {
		api_key?: string;
		begin?: string;
		/** * `all` - all * `eden` - eden * `own_keys` - own_keys */
		billing?: 'all' | 'eden' | 'own_keys';
		end?: string;
		exclude_api_key?: string;
		exclude_model?: string;
		exclude_provider?: string;
		exclude_subfeature?: string;
		exclude_team?: string;
		exclude_user?: string;
		limit?: number;
		model?: string;
		/** * `desc` - desc * `asc` - asc */
		order?: 'desc' | 'asc';
		provider?: string;
		/** * `attempts` - attempts * `cost` - cost * `cache_hit_rate` - cache_hit_rate * `error_rate` - error_rate * `ttft_p50_ns` - ttft_p50_ns * `latency_p95_ns` - latency_p95_ns */
		sort?:
			| 'attempts'
			| 'cost'
			| 'cache_hit_rate'
			| 'error_rate'
			| 'ttft_p50_ns'
			| 'latency_p95_ns';
		subfeature?: string;
		team?: string;
		user?: string;
	};
	'usage.getRequest': {
		created_at?: string;
		/** The request's id, as the request list returns it. */
		request_id: string;
	};
	'usage.getRequestVolume': {
		api_key?: string;
		api_version?: string;
		begin?: string;
		call_type?: string;
		end?: string;
		error_kind?: string;
		exclude_api_key?: string;
		exclude_api_version?: string;
		exclude_call_type?: string;
		exclude_error_kind?: string;
		exclude_feature?: string;
		exclude_provider?: string;
		exclude_status_code?: string;
		exclude_subfeature?: string;
		exclude_team?: string;
		exclude_user?: string;
		feature?: string;
		/** * `hour` - hour * `day` - day */
		interval?: 'hour' | 'day';
		/** * `any` - any * `success` - success * `error` - error * `provider_fault` - provider_fault * `caller_fault` - caller_fault * `rate_limit` - rate_limit */
		outcome?:
			| 'any'
			| 'success'
			| 'error'
			| 'provider_fault'
			| 'caller_fault'
			| 'rate_limit';
		provider?: string;
		search?: string;
		/** Only the requests of this session, by the exact id the caller declared. */
		session_id?: string;
		status_code?: string;
		streaming?: boolean | null;
		subfeature?: string;
		team?: string;
		/** Only the requests of this trace: the 32 hexadecimal characters of the trace id the caller sent in its `traceparent` header. */
		trace_id?: string;
		user?: string;
	};
	'usage.listRequestAttempts': {
		created_at?: string;
		/** The request's id, as the request list returns it. */
		request_id: string;
	};
	'usage.listRequests': {
		api_key?: string;
		api_version?: string;
		begin?: string;
		call_type?: string;
		end?: string;
		error_kind?: string;
		exclude_api_key?: string;
		exclude_api_version?: string;
		exclude_call_type?: string;
		exclude_error_kind?: string;
		exclude_feature?: string;
		exclude_provider?: string;
		exclude_status_code?: string;
		exclude_subfeature?: string;
		exclude_team?: string;
		exclude_user?: string;
		feature?: string;
		limit?: number;
		offset?: number;
		/** * `newest` - newest * `oldest` - oldest */
		order?: 'newest' | 'oldest';
		/** * `any` - any * `success` - success * `error` - error * `provider_fault` - provider_fault * `caller_fault` - caller_fault * `rate_limit` - rate_limit */
		outcome?:
			| 'any'
			| 'success'
			| 'error'
			| 'provider_fault'
			| 'caller_fault'
			| 'rate_limit';
		provider?: string;
		search?: string;
		/** Only the requests of this session, by the exact id the caller declared. */
		session_id?: string;
		status_code?: string;
		streaming?: boolean | null;
		subfeature?: string;
		team?: string;
		/** Only the requests of this trace: the 32 hexadecimal characters of the trace id the caller sent in its `traceparent` header. */
		trace_id?: string;
		user?: string;
	};
	'videos.create': {
		/** Video model as `provider/model`, e.g. `pruna/p-video` or `minimax/MiniMax-Hailuo-2.3`. List the available ids with GET /v3/videos/models. */
		model: string;
		/** Text describing the video to generate. */
		prompt: string;
		/** Clip length in seconds. Accepts OpenAI's string form ("4", "8", "12") or an integer. Omit to use the model's default duration. */
		seconds?: number | null;
		/** Output resolution as `WIDTHxHEIGHT`, e.g. `1280x720` or `1920x1080`. Omitted uses the provider's default; each provider maps it to its nearest tier. */
		size?: string | null;
		/** Eden extension: random seed for reproducible output. */
		seed?: number | null;
		/** Eden extension: provider-native parameters merged into the provider request, subject to the per-provider allow-list. */
		provider_params?: Record<string, EdenAIJsonValue> | null;
		/** Eden extension: URL notified when the job finishes. */
		webhook_receiver?: string | null;
		/** Eden extension: custom fields echoed in the webhook payload. */
		user_webhook_parameters?: Record<string, EdenAIJsonValue> | null;
		/** Optional reference image that seeds an image-to-video generation. */
		input_reference?: EdenAIVideoInputReferenceInput | null;
	};
	'videos.delete': {
		video_id: string;
	};
	'videos.download': {
		video_id: string;
		/** Only `video` is supported. */
		variant?: string;
	};
	'videos.get': {
		video_id: string;
	};
	'videos.list': {
		/** Number of jobs to return (1-100). */
		limit?: number;
		/** Cursor: return jobs created before this video id (use the previous page's `last_id`). */
		after?: string | null;
	};
	'videos.listModels': {
		/** true keeps only models whose provider keeps no prompts or outputs after the response (Zero Data Retention); false keeps only those known to keep them. Models not verified yet (`zero_data_retention: null`) match neither. */
		zero_data_retention?: boolean | null;
	};
};

export type EdenAIOperationOutputs = {
	'account.whoami': EdenAIManagementKeyIdentity;
	'apiKeys.create': EdenAIMintedManagementKey;
	'apiKeys.get': EdenAIManagementKey;
	'apiKeys.getUsage': EdenAIKeyUsageResponse;
	'apiKeys.list': EdenAIPaginatedManagementKeyList;
	'apiKeys.revoke': EdenAIManagementKey;
	'apiKeys.rotate': EdenAIRotatedApiKey;
	'apiKeys.update': EdenAIManagementKey;
	'asyncJobs.create': EdenAIUniversalAIAsyncResponse;
	'asyncJobs.delete': Record<string, EdenAIJsonValue>;
	'asyncJobs.get': EdenAIUniversalAIAsyncResponse;
	'asyncJobs.list': EdenAIUniversalAIAsyncJobListResponse;
	'audio.listSpeechModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'audio.listTranscriptionModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'audio.listVoices': EdenAIVoiceListResponse;
	'audio.speak': FileOutput;
	'audio.transcribe': EdenAITranscriptionResponse;
	'batches.cancel': EdenAIBatchObject;
	'batches.create': EdenAIBatchObject;
	'batches.get': EdenAIBatchObject;
	'batches.getResults': FileOutput;
	'batches.list': EdenAIBatchListResponse;
	'billing.downloadStatementCsv': FileOutput;
	'billing.downloadStatementPdf': FileOutput;
	'billing.get': EdenAIManageBilling;
	'billing.getContacts': EdenAIBillingContacts;
	'billing.getDetails': EdenAIBillingDetails;
	'billing.getInvoice': EdenAIPostpaidInvoiceDetail;
	'billing.getStatement': Record<string, EdenAIJsonValue>;
	'billing.listInvoices': EdenAIPaginatedPostpaidInvoiceList;
	'billing.listStatements': EdenAIUsageStatements;
	'chat.complete': EdenAIChatCompletionResponse;
	'collections.addItem': EdenAIItemsResponse;
	'collections.create': EdenAICollectionResponse;
	'collections.delete': EdenAIDeleteCollectionResponse;
	'collections.deleteItem': EdenAIDeleteItemResponse;
	'collections.get': EdenAICollectionResponse;
	'collections.list': EdenAIListCollectionsResponse;
	'collections.listItems': EdenAIItemsResponse;
	'decisions.create': EdenAIDecisionsResponse;
	'decisions.listModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'embeddings.create': EdenAIEmbeddingsResponse;
	'embeddings.listModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'files.deleteAll': EdenAIDeleteFilesResponse;
	'files.deleteMany': EdenAIDeleteFilesResponse;
	'files.download': FileOutput;
	'files.get': EdenAIFileResponse;
	'files.list': EdenAIListFilesResponse;
	'files.upload': EdenAIUploadResponse;
	'groups.get': EdenAIManageGroup;
	'groups.list': EdenAIPaginatedManageGroupList;
	'groups.removeRole': EdenAIManageGroup;
	'groups.setRole': EdenAIManageGroup;
	'guardrails.create': EdenAIGuardrail;
	'guardrails.delete': {
		/** Eden AI accepted the call; it answered with no body. */
		success: true;
	};
	'guardrails.get': EdenAIGuardrail;
	'guardrails.list': EdenAIPaginatedGuardrailList;
	'guardrails.setActive': EdenAIGuardrail;
	'guardrails.update': EdenAIGuardrail;
	'images.edit': EdenAIImageResponse;
	'images.generate': EdenAIImageResponse;
	'images.listModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'info.getSubfeature': EdenAISubfeatureDetailResponse;
	'info.listFeatures': EdenAIFeaturesListResponse;
	'info.listSubfeatures': EdenAIFeatureInfo;
	'info.listTtsVoices': EdenAIVoiceListResponse;
	'managementKeys.create': EdenAIIssuedManagementKey;
	'managementKeys.list': Array<EdenAIManagementKeyRead>;
	'managementKeys.revoke': EdenAIManagementKeyRead;
	'members.get': EdenAIOrganisationUsers;
	'members.invite': EdenAIMemberInvitation;
	'members.list': EdenAIPaginatedOrganisationUsersList;
	'members.remove': {
		/** Eden AI accepted the call; it answered with no body. */
		success: true;
	};
	'members.removeRole': EdenAIOrganisationUsers;
	'members.setRole': EdenAIOrganisationUsers;
	'members.update': EdenAIOrganisationUsers;
	'messages.countTokens': EdenAIAnthropicCountTokensResponse;
	'messages.create': EdenAIAnthropicMessagesResponse;
	'models.list': {
		/** Object type */
		object?: string | null;
		/** The models, in the shape the `view` asks for. */
		data?: Array<EdenAIModelListEntry> | null;
	};
	'moderations.create': EdenAIModerationResponse;
	'moderations.listModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'organization.get': EdenAIManageOrganization;
	'organization.update': EdenAIManageOrganization;
	'permissions.list': EdenAIPaginatedPermissionList;
	'rerank.create': EdenAIRerankResponse;
	'rerank.listModels':
		| EdenAIListModelsResponse
		| EdenAIListModelsWithEndpointsResponse;
	'responses.create': EdenAILLMResponseObject;
	'responses.delete': EdenAIDeleteResponseObject;
	'responses.get': EdenAILLMResponseObject;
	'roles.create': EdenAIManageRole;
	'roles.delete': {
		/** Eden AI accepted the call; it answered with no body. */
		success: true;
	};
	'roles.get': EdenAIManageRole;
	'roles.list': EdenAIPaginatedManageRoleList;
	'roles.update': EdenAIManageRole;
	'routingPolicies.delete': {
		/** Eden AI accepted the call; it answered with no body. */
		success: true;
	};
	'routingPolicies.get': EdenAIRoutingPolicy;
	'routingPolicies.list': EdenAIPaginatedRoutingPolicyList;
	'routingPolicies.put': EdenAIRoutingPolicy;
	'search.listModels': EdenAISearchModelsResponse;
	'search.run': EdenAISearchResponse;
	'search.runWithProvider': EdenAISearchResponse;
	'universalAi.run': EdenAIUniversalAIResponse;
	'usage.exportRequests': FileOutput;
	'usage.get': EdenAIManageUsageResponse;
	'usage.getFacets': Record<string, EdenAIJsonValue>;
	'usage.getLlm': Record<string, EdenAIJsonValue>;
	'usage.getLlmModels': Record<string, EdenAIJsonValue>;
	'usage.getRequest': EdenAIManageRequestLog;
	'usage.getRequestVolume': Record<string, EdenAIJsonValue>;
	'usage.listRequestAttempts': Record<string, EdenAIJsonValue>;
	'usage.listRequests': EdenAIPaginatedManageRequestLogList;
	'videos.create': EdenAIVideoObject;
	'videos.delete': EdenAIVideoDeletedResponse;
	'videos.download': FileOutput;
	'videos.get': EdenAIVideoObject;
	'videos.list': EdenAIVideoListResponse;
	'videos.listModels': EdenAIVideoModelsResponse;
};
