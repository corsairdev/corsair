import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { xAIContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<xAIContext, z.input<I>, z.output<O>> = async (
		ctx,
		args,
	) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid xAI input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		// An error-only envelope is not a successful result, even with HTTP 200.
		if (
			!result.success ||
			(result.data &&
				typeof result.data === 'object' &&
				'error' in result.data &&
				Object.keys(result.data).length === 1 &&
				result.data.error != null)
		)
			throw new Error(
				'Unexpected xAI response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const responseTokenLogProb = z.looseObject({
	bytes: z.json().nullish(),
	logprob: z.json(),
	token: z.json(),
	top_logprobs: z.json(),
});
const responseLogProbs = z.looseObject({
	content: z.array(responseTokenLogProb).nullable().nullish(),
});
const responseToolCall = z.looseObject({
	function: z.looseObject({ arguments: z.json(), name: z.json() }),
	id: z.string(),
	index: z.int().nullable().nullish(),
	type: z.string().nullable().nullish(),
});
const responseChoiceMessage = z.looseObject({
	content: z.string().nullable().nullish(),
	reasoning_content: z.string().nullable().nullish(),
	refusal: z.string().nullable().nullish(),
	role: z.string(),
	tool_calls: z.array(responseToolCall).nullable().nullish(),
});
const responseChoice = z.looseObject({
	finish_reason: z.string().nullable().nullish(),
	index: z.int(),
	logprobs: z.union([z.null(), responseLogProbs]).nullish(),
	message: responseChoiceMessage,
});
const responseCompletionUsageDetail = z.looseObject({
	accepted_prediction_tokens: z.int(),
	audio_tokens: z.int(),
	reasoning_tokens: z.int(),
	rejected_prediction_tokens: z.int(),
});
const responsePromptUsageDetail = z.looseObject({
	audio_tokens: z.int(),
	cached_tokens: z.int(),
	image_tokens: z.int(),
	text_tokens: z.int(),
});
const responseServerSideToolUsageDetails = z.looseObject({
	code_interpreter_calls: z.int(),
	document_search_calls: z.int(),
	file_search_calls: z.int(),
	image_generation_calls: z.int(),
	mcp_calls: z.int(),
	web_search_calls: z.int(),
	x_posts_fetched: z.int(),
	x_search_calls: z.int(),
	x_users_fetched: z.int(),
});
const responseUsage = z.looseObject({
	completion_tokens: z.int(),
	completion_tokens_details: responseCompletionUsageDetail,
	cost_in_usd_ticks: z.int().nullish(),
	num_sources_used: z.int().nullish(),
	prompt_tokens: z.int(),
	prompt_tokens_details: responsePromptUsageDetail,
	server_side_tool_usage_details: z
		.union([z.null(), responseServerSideToolUsageDetails])
		.nullish(),
	total_tokens: z.int(),
});
const responseChatResponse = z.looseObject({
	choices: z.array(responseChoice),
	citations: z.array(z.string()).nullable().nullish(),
	created: z.int(),
	id: z.string(),
	model: z.string(),
	object: z.string(),
	output_files: z
		.array(z.looseObject({ file_id: z.string(), name: z.string() }))
		.nullable()
		.nullish(),
	service_tier: z.enum(['default', 'priority', 'fast']).nullish(),
	system_fingerprint: z.string().nullable().nullish(),
	usage: z.union([z.null(), responseUsage]).nullish(),
});
const requestGuideline = z.strictObject({
	behavior: z.enum(['decline', 'allow']),
	category: z.enum(['nsfw', 'violence', 'profanity', 'cyber']),
	type: z.string(),
});
const requestContentPart = z.strictObject({
	file: z.json().optional(),
	image_url: z.json().optional(),
	text: z.json().optional(),
	type: z.json(),
});
const requestToolCall = z.strictObject({
	function: z.strictObject({ arguments: z.json(), name: z.json() }),
	id: z.string(),
	index: z.int().nullable().optional(),
	type: z.string().nullable().optional(),
});
const requestMessage = z.union([
	z.strictObject({
		content: z.union([z.string(), z.array(requestContentPart)]),
		name: z.string().nullable().optional(),
		role: z.enum(['system']),
	}),
	z.strictObject({
		content: z.union([z.string(), z.array(requestContentPart)]),
		name: z.string().nullable().optional(),
		role: z.enum(['developer']),
	}),
	z.strictObject({
		content: z.union([z.string(), z.array(requestContentPart)]),
		name: z.string().nullable().optional(),
		role: z.enum(['user']),
	}),
	z.strictObject({
		content: z
			.union([z.null(), z.union([z.string(), z.array(z.json())])])
			.optional(),
		name: z.string().nullable().optional(),
		reasoning_content: z.string().nullable().optional(),
		role: z.enum(['assistant']),
		tool_calls: z.array(requestToolCall).nullable().optional(),
	}),
	z.strictObject({
		content: z.union([z.string(), z.array(requestContentPart)]),
		role: z.enum(['tool']),
		tool_call_id: z.string().nullable().optional(),
	}),
	z.strictObject({
		content: z.union([z.string(), z.array(requestContentPart)]),
		name: z.string().nullable().optional(),
		role: z.enum(['function']),
	}),
]);
const requestResponseFormat = z.union([
	z.strictObject({ type: z.enum(['text']) }),
	z.strictObject({ type: z.enum(['json_object']) }),
	z.strictObject({ json_schema: z.json(), type: z.enum(['json_schema']) }),
]);
const requestSearchSource = z.union([
	z.strictObject({
		excluded_x_handles: z.array(z.json()).nullable().optional(),
		included_x_handles: z.array(z.json()).nullable().optional(),
		post_favorite_count: z.int().nullable().optional(),
		post_view_count: z.int().nullable().optional(),
		type: z.enum(['x']),
		x_handles: z.array(z.json()).nullable().optional(),
	}),
	z.strictObject({
		allowed_websites: z.array(z.json()).nullable().optional(),
		country: z.string().nullable().optional(),
		excluded_websites: z.array(z.json()).nullable().optional(),
		safe_search: z.boolean().nullable().optional(),
		type: z.enum(['web']),
	}),
	z.strictObject({
		country: z.string().nullable().optional(),
		excluded_websites: z.array(z.json()).nullable().optional(),
		safe_search: z.boolean().nullable().optional(),
		type: z.enum(['news']),
	}),
	z.strictObject({ links: z.array(z.json()), type: z.enum(['rss']) }),
]);
const requestSearchParameters = z.strictObject({
	from_date: z.string().nullable().optional(),
	max_search_results: z.int().nullable().optional(),
	mode: z.string().nullable().optional(),
	return_citations: z.boolean().nullable().optional(),
	sources: z.array(requestSearchSource).nullable().optional(),
	to_date: z.string().nullable().optional(),
});
const requestToolChoice = z.union([
	z.string(),
	z.strictObject({
		function: z
			.union([z.null(), z.strictObject({ name: z.string() })])
			.optional(),
		type: z.string(),
	}),
]);
const requestFunctionDefinition = z.strictObject({
	defer_loading: z.boolean().nullable().optional(),
	description: z.string().nullable().optional(),
	name: z.string(),
	parameters: z.json(),
	strict: z.boolean().nullable().optional(),
});
const requestTool = z.union([
	z.strictObject({
		function: requestFunctionDefinition,
		type: z.enum(['function']),
	}),
	z.strictObject({
		sources: z.array(requestSearchSource),
		type: z.enum(['live_search']),
	}),
]);
const requestWebSearchOptions = z.strictObject({
	filters: z.json().optional(),
	search_context_size: z.string().nullable().optional(),
	user_location: z.json().optional(),
});
const requestChatRequest = z.strictObject({
	deferred: z.boolean().nullable().optional(),
	frequency_penalty: z.number().nullable().optional(),
	guidelines: z.array(requestGuideline).nullable().optional(),
	logit_bias: z.record(z.string(), z.number()).nullable().optional(),
	logprobs: z.boolean().nullable().optional(),
	max_completion_tokens: z.int().nullable().optional(),
	max_tokens: z.int().nullable().optional(),
	messages: z.array(requestMessage),
	model: z.string(),
	n: z.int().nullable().optional(),
	parallel_tool_calls: z.boolean().nullable().optional(),
	presence_penalty: z.number().nullable().optional(),
	prompt_cache_key: z.string().nullable().optional(),
	reasoning_effort: z.string().nullable().optional(),
	response_format: z.union([z.null(), requestResponseFormat]).optional(),
	safety_identifier: z.string().nullable().optional(),
	search_parameters: z.union([z.null(), requestSearchParameters]).optional(),
	seed: z.int().nullable().optional(),
	service_tier: z
		.union([z.null(), z.enum(['default', 'priority', 'fast'])])
		.optional(),
	stop: z.array(z.string()).nullable().optional(),
	stream: z.literal(false).optional(),
	stream_options: z
		.union([z.null(), z.strictObject({ include_usage: z.boolean() })])
		.optional(),
	temperature: z.number().nullable().optional(),
	tool_choice: z.union([z.null(), requestToolChoice]).optional(),
	tools: z.array(requestTool).nullable().optional(),
	top_logprobs: z.int().nullable().optional(),
	top_p: z.number().nullable().optional(),
	user: z.string().nullable().optional(),
	web_search_options: z.union([z.null(), requestWebSearchOptions]).optional(),
});
const requestMessageMetadata = z.strictObject({
	user_id: z.string().nullable().optional(),
});
const requestCompleteRequest = z.strictObject({
	max_tokens_to_sample: z.int().optional(),
	metadata: z.union([z.null(), requestMessageMetadata]).optional(),
	model: z.string(),
	prompt: z.string(),
	stop_sequences: z.array(z.string()).nullable().optional(),
	stream: z.literal(false).optional(),
	temperature: z.number().nullable().optional(),
	top_k: z.int().nullable().optional(),
	top_p: z.number().nullable().optional(),
});
const responseCompleteResponse = z.looseObject({
	completion: z.string(),
	id: z.string(),
	model: z.string(),
	stop_reason: z.string().nullable().nullish(),
	type: z.string(),
});
const requestSampleRequest = z.strictObject({
	best_of: z.int().nullable().optional(),
	echo: z.boolean().nullable().optional(),
	frequency_penalty: z.number().nullable().optional(),
	logit_bias: z.record(z.string(), z.number()).nullable().optional(),
	logprobs: z.boolean().nullable().optional(),
	max_tokens: z.int().nullable().optional(),
	model: z.string(),
	n: z.int().nullable().optional(),
	presence_penalty: z.number().nullable().optional(),
	prompt: z.union([z.string(), z.array(z.string())]),
	seed: z.int().nullable().optional(),
	stop: z.array(z.string()).nullable().optional(),
	stream: z.literal(false).optional(),
	stream_options: z
		.union([z.null(), z.strictObject({ include_usage: z.boolean() })])
		.optional(),
	suffix: z.string().nullable().optional(),
	temperature: z.number().nullable().optional(),
	top_p: z.number().nullable().optional(),
	user: z.string().nullable().optional(),
});
const responseSampleChoice = z.looseObject({
	finish_reason: z.string(),
	index: z.int(),
	text: z.string(),
});
const responseSampleResponse = z.looseObject({
	choices: z.array(responseSampleChoice),
	created: z.int(),
	id: z.string(),
	model: z.string(),
	object: z.string(),
	system_fingerprint: z.string().nullable().nullish(),
	usage: z.union([z.null(), responseUsage]).nullish(),
});
const requestGroupByAggregate = z.union([
	z.strictObject({ min_k: z.strictObject({ k: z.json(), keys: z.json() }) }),
	z.strictObject({ max_k: z.strictObject({ k: z.json(), keys: z.json() }) }),
]);
const requestGroupBy = z.strictObject({
	aggregate: z.union([z.null(), requestGroupByAggregate]).optional(),
	keys: z.array(z.string()),
});
const requestRankingMetric = z.enum([
	'RANKING_METRIC_UNKNOWN',
	'RANKING_METRIC_L2_DISTANCE',
	'RANKING_METRIC_COSINE_SIMILARITY',
]);
const requestHybridReranker = z.union([
	z.strictObject({
		instructions: z.json().optional(),
		model: z.json().optional(),
		type: z.json(),
	}),
	z.strictObject({
		embedding_weight: z.json().optional(),
		k: z.json().optional(),
		text_weight: z.json().optional(),
		type: z.json(),
	}),
]);
const requestRerankerModel = z.strictObject({
	instructions: z.string().nullable().optional(),
	model: z.string().nullable().optional(),
});
const requestRetrievalMode = z.union([
	z.strictObject({
		reranker: z.union([z.null(), requestHybridReranker]).optional(),
		search_multiplier: z.int().nullable().optional(),
		type: z.enum(['hybrid']),
	}),
	z.strictObject({
		reranker: z.union([z.null(), requestRerankerModel]).optional(),
		type: z.enum(['semantic']),
	}),
	z.strictObject({
		reranker: z.union([z.null(), requestRerankerModel]).optional(),
		type: z.enum(['keyword']),
	}),
]);
const requestDocumentsSource = z.strictObject({
	collection_ids: z.array(z.string()),
	rag_pipeline: z.union([z.null(), z.enum(['chroma_db', 'es'])]).optional(),
});
const requestSearchRequest = z.strictObject({
	filter: z.string().nullable().optional(),
	group_by: z.union([z.null(), requestGroupBy]).optional(),
	instructions: z.string().nullable().optional(),
	limit: z.int().nullable().optional(),
	query: z.string(),
	ranking_metric: z.union([z.null(), requestRankingMetric]).optional(),
	retrieval_mode: z.union([z.null(), requestRetrievalMode]).optional(),
	source: requestDocumentsSource,
});
const responseSearchMatch = z.looseObject({
	chunk_content: z.string(),
	chunk_id: z.string(),
	collection_ids: z.array(z.string()),
	fields: z.record(z.string(), z.string()).nullish(),
	file_id: z.string(),
	page_number: z.int().nullish(),
	score: z.number(),
});
const responseEmbeddingModel = z.looseObject({
	aliases: z.array(z.string()),
	created: z.int(),
	fingerprint: z.string().nullish(),
	id: z.string(),
	input_modalities: z.array(z.string()),
	object: z.string(),
	output_modalities: z.array(z.string()).nullish(),
	owned_by: z.string(),
	prompt_image_token_price: z.int(),
	prompt_text_token_price: z.int(),
	version: z.string(),
});
const responseListEmbeddingModelsResponse = z.looseObject({
	models: z.array(responseEmbeddingModel),
});
const requestEmbeddingRequest = z.strictObject({
	dimensions: z.int().nullable().optional(),
	encoding_format: z.string().nullable().optional(),
	input: z.union([
		z.string(),
		z.array(z.string()),
		z.array(z.int()),
		z.array(z.array(z.int())),
	]),
	model: z.string(),
	preview: z.boolean().nullable().optional(),
	user: z.string().nullable().optional(),
});
const responseEmbedding = z.looseObject({
	embedding: z.union([z.string(), z.array(z.number())]),
	index: z.int(),
	object: z.string(),
});
const responseEmbeddingUsage = z.looseObject({
	prompt_tokens: z.int(),
	total_tokens: z.int(),
});
const responseEmbeddingResponse = z.looseObject({
	data: z.array(responseEmbedding),
	model: z.string(),
	object: z.string(),
	usage: z.union([z.null(), responseEmbeddingUsage]).nullish(),
});
const responseFile = z.looseObject({
	bytes: z.int(),
	created_at: z.int(),
	expires_at: z.int().nullable().nullish(),
	filename: z.string(),
	id: z.string(),
	object: z.string(),
	public_url: z.string().nullable().nullish(),
	public_url_expires_at: z.int().nullable().nullish(),
	purpose: z.string().nullish(),
});
const responseListFilesResponse = z.looseObject({
	data: z.array(responseFile),
	pagination_token: z.string().nullable().nullish(),
});
const responseDeleteFileResponse = z.looseObject({
	deleted: z.boolean(),
	id: z.string(),
	object: z.string().nullish(),
});
const requestCreatePublicUrlRequest = z.strictObject({
	expires_after: z.int().nullable().optional(),
});
const responseCreatePublicUrlResponse = z.looseObject({
	expires_at: z.int().nullable().nullish(),
	public_url: z.string(),
});
const responseRevokePublicUrlResponse = z.looseObject({
	id: z.string(),
	public_url: z.string().nullable().nullish(),
	revoked: z.boolean(),
});
const responseImagePricingTier = z.looseObject({
	price_per_image: z.int(),
	quality: z.string(),
	resolution: z.string(),
});
const responseImageGenerationModel = z.looseObject({
	aliases: z.array(z.string()),
	created: z.int(),
	fingerprint: z.string(),
	id: z.string(),
	image_price: z.int().nullish(),
	input_modalities: z.array(z.string()).nullish(),
	max_prompt_length: z.int(),
	object: z.string(),
	output_modalities: z.array(z.string()).nullish(),
	owned_by: z.string(),
	pricing: z.array(responseImagePricingTier).nullish(),
	version: z.string(),
});
const responseListImageGenerationModelsResponse = z.looseObject({
	models: z.array(responseImageGenerationModel),
});
const responseFileOutput = z.looseObject({
	expires_at: z.int().nullable().nullish(),
	file_id: z.string(),
	filename: z.string(),
	public_url: z.string().nullable().nullish(),
	public_url_error: z.string().nullable().nullish(),
	public_url_expires_at: z.int().nullable().nullish(),
});
const responseGeneratedImage = z.looseObject({
	b64_json: z.string().nullable().nullish(),
	file_output: z.union([z.null(), responseFileOutput]).nullish(),
	mime_type: z.string().nullable().nullish(),
	storage_error: z.string().nullable().nullish(),
	url: z.string().nullable().nullish(),
});
const responseMediaInputTokensDetails = z.looseObject({
	cached_tokens: z.int(),
	image_tokens: z.int(),
	text_tokens: z.int(),
});
const responseMediaOutputTokensDetails = z.looseObject({
	image_tokens: z.int(),
	reasoning_tokens: z.int(),
	text_tokens: z.int(),
});
const responseMediaUsage = z.looseObject({
	cost_in_usd_ticks: z.int().nullish(),
	input_tokens: z.int().nullable().nullish(),
	input_tokens_details: z
		.union([z.null(), responseMediaInputTokensDetails])
		.nullish(),
	output_tokens: z.int().nullable().nullish(),
	output_tokens_details: z
		.union([z.null(), responseMediaOutputTokensDetails])
		.nullish(),
	total_tokens: z.int().nullable().nullish(),
});
const responseGeneratedImageResponse = z.looseObject({
	data: z.array(responseGeneratedImage),
	usage: z.union([z.null(), responseMediaUsage]).nullish(),
});
const requestImageAspectRatio = z.enum([
	'1:1',
	'3:4',
	'4:3',
	'9:16',
	'16:9',
	'2:3',
	'3:2',
	'9:19.5',
	'19.5:9',
	'9:20',
	'20:9',
	'1:2',
	'2:1',
	'21:9',
	'5:2',
	'auto',
]);
const requestImageUrl = z.strictObject({
	file_id: z.string().nullable().optional(),
	url: z.string().optional(),
});
const requestPublicUrlOptions = z.strictObject({
	expires_after: z.int().nullable().optional(),
});
const requestStorageOptions = z.strictObject({
	expires_after: z.int().nullable().optional(),
	filename: z.string(),
	public_url: z
		.union([z.null(), z.union([z.boolean(), requestPublicUrlOptions])])
		.optional(),
});
// Inline batches can exceed the response limit after the provider has billed the job.
function fitsInlineLimit(body: {
	n?: number | null;
	response_format?: string | null;
}) {
	return body.response_format !== 'b64_json' || (body.n ?? 1) <= 1;
}
const requestEditImageRequest = z
	.strictObject({
		aspect_ratio: z.union([z.null(), requestImageAspectRatio]).optional(),
		deferred: z.boolean().nullable().optional(),
		image: z.union([z.null(), requestImageUrl]).optional(),
		images: z.array(requestImageUrl).optional(),
		model: z.string().nullable(),
		n: z.int().nullable().optional(),
		output: z
			.union([z.null(), z.strictObject({ upload_urls: z.array(z.string()) })])
			.optional(),
		prompt: z.string(),
		quality: z.enum(['low', 'medium', 'auto']).optional(),
		resolution: z.union([z.null(), z.enum(['1k', '2k', '1.5k'])]).optional(),
		response_format: z.string().nullable().optional(),
		storage_options: z.union([z.null(), requestStorageOptions]).optional(),
		user: z.string().nullable().optional(),
	})
	.refine(fitsInlineLimit);
const requestGenerateImageRequest = z
	.strictObject({
		aspect_ratio: z.union([z.null(), requestImageAspectRatio]).optional(),
		deferred: z.boolean().nullable().optional(),
		model: z.string().nullable(),
		n: z.int().nullable().optional(),
		output: z
			.union([z.null(), z.strictObject({ upload_urls: z.array(z.string()) })])
			.optional(),
		prompt: z.string(),
		quality: z.enum(['low', 'medium', 'auto']).optional(),
		resolution: z.union([z.null(), z.enum(['1k', '2k', '1.5k'])]).optional(),
		response_format: z.string().nullable().optional(),
		storage_options: z.union([z.null(), requestStorageOptions]).optional(),
		user: z.string().nullable().optional(),
	})
	.refine(fitsInlineLimit);
const responseGetDeferredImageResponse = z.looseObject({
	data: z.array(responseGeneratedImage).nullable().nullish(),
	error: z
		.union([z.null(), z.looseObject({ code: z.string(), message: z.string() })])
		.nullish(),
	request_id: z.string(),
	status: z.string(),
	usage: z.union([z.null(), responseMediaUsage]).nullish(),
});
const responseModelCapabilities = z.looseObject({
	default_reasoning_effort: z.string().nullable().nullish(),
	reasoning_effort: z.array(z.string()),
});
const responseLanguageModel = z.looseObject({
	aliases: z.array(z.string()),
	cached_prompt_text_token_price: z.int(),
	cached_prompt_text_token_price_long_context: z.int().nullish(),
	capabilities: z.union([z.null(), responseModelCapabilities]).nullish(),
	completion_text_token_price: z.int(),
	completion_text_token_price_long_context: z.int().nullish(),
	created: z.int(),
	fingerprint: z.string(),
	id: z.string(),
	input_modalities: z.array(z.string()),
	long_context_threshold: z.int().nullish(),
	object: z.string(),
	output_modalities: z.array(z.string()),
	owned_by: z.string(),
	prompt_image_token_price: z.int(),
	prompt_text_token_price: z.int(),
	prompt_text_token_price_long_context: z.int().nullish(),
	search_price: z.int().nullish(),
	version: z.string(),
});
const responseListLanguageModelsResponse = z.looseObject({
	models: z.array(responseLanguageModel),
});
const responseMeApiKeyInfo = z.looseObject({
	api_key_id: z.string(),
	blocked: z.boolean(),
	disabled: z.boolean(),
	redacted_api_key: z.string(),
});
const responseGetMeResponse = z.looseObject({
	api_key: z.union([z.null(), responseMeApiKeyInfo]).nullish(),
	oauth: z
		.union([z.null(), z.looseObject({ client_id: z.string() })])
		.nullish(),
	team_blocked: z.boolean(),
	team_id: z.string(),
	user_id: z.string(),
	zdr_status: z.enum(['no_zdr', 'zdr', 'pii_scrubbing']),
});
const requestMessageContentPart = z.union([
	z.strictObject({
		cache_control: z.json().optional(),
		text: z.json(),
		type: z.json(),
	}),
	z.strictObject({
		cache_control: z.json().optional(),
		source: z.json(),
		type: z.json(),
	}),
	z.strictObject({
		cache_control: z.json().optional(),
		id: z.json(),
		input: z.json(),
		name: z.json(),
		type: z.json(),
	}),
	z.strictObject({
		cache_control: z.json().optional(),
		content: z.json(),
		is_error: z.json().optional(),
		tool_use_id: z.json(),
		type: z.json(),
	}),
	z.strictObject({ data: z.json(), type: z.json() }),
	z.strictObject({
		signature: z.json().optional(),
		thinking: z.json(),
		type: z.json(),
	}),
]);
const requestMessageContent = z.union([
	z.string(),
	z.array(requestMessageContentPart),
]);
const requestMessageBody = z.strictObject({
	content: requestMessageContent,
	role: z.string(),
});
const requestSystemMessagePart = z.strictObject({
	cache_control: z.json().optional(),
	text: z.string(),
	type: z.string(),
});
const requestMessageToolChoice = z.union([
	z.strictObject({ type: z.enum(['auto']) }),
	z.strictObject({ type: z.enum(['any']) }),
	z.strictObject({ name: z.string(), type: z.enum(['tool']) }),
]);
const requestMessageToolInputSchema = z.strictObject({
	properties: z.json(),
	required: z.array(z.string()).nullable().optional(),
	type: z.string(),
});
const requestMessageTools = z.strictObject({
	cache_control: z.json().optional(),
	description: z.string(),
	input_schema: requestMessageToolInputSchema,
	name: z.string(),
});
const requestMessageRequest = z.strictObject({
	max_tokens: z.int().optional(),
	messages: z.array(requestMessageBody),
	metadata: z.union([z.null(), requestMessageMetadata]).optional(),
	model: z.string(),
	stop_sequences: z.array(z.string()).nullable().optional(),
	stream: z.literal(false).optional(),
	system: z
		.union([z.null(), z.union([z.string(), z.array(requestSystemMessagePart)])])
		.optional(),
	temperature: z.number().nullable().optional(),
	tool_choice: z.union([z.null(), requestMessageToolChoice]).optional(),
	tools: z.array(requestMessageTools).nullable().optional(),
	top_k: z.int().nullable().optional(),
	top_p: z.number().nullable().optional(),
});
const responseMessageResponseContent = z.union([
	z.looseObject({ text: z.string(), type: z.enum(['text']) }),
	z.looseObject({
		signature: z.string(),
		thinking: z.string(),
		type: z.enum(['thinking']),
	}),
	z.looseObject({ data: z.string(), type: z.enum(['redacted_thinking']) }),
	z.looseObject({
		id: z.string(),
		input: z.json(),
		name: z.string(),
		type: z.enum(['tool_use']),
	}),
]);
const responseMessageUsage = z.looseObject({
	cache_creation_input_tokens: z.int(),
	cache_read_input_tokens: z.int(),
	input_tokens: z.int(),
	output_tokens: z.int(),
});
const responseMessageResponse = z.looseObject({
	content: z.array(responseMessageResponseContent),
	id: z.string(),
	model: z.string(),
	role: z.string(),
	stop_reason: z.string().nullable().nullish(),
	stop_sequence: z.string().nullable().nullish(),
	type: z.string(),
	usage: responseMessageUsage,
});
const responseModel = z.looseObject({
	aliases: z.array(z.string()).nullish(),
	cached_prompt_text_token_price: z.int().nullable().nullish(),
	cached_prompt_text_token_price_long_context: z.int().nullable().nullish(),
	capabilities: z.union([z.null(), responseModelCapabilities]).nullish(),
	completion_text_token_price: z.int().nullable().nullish(),
	completion_text_token_price_long_context: z.int().nullable().nullish(),
	context_length: z.int().nullable().nullish(),
	created: z.int(),
	id: z.string(),
	image_price: z.int().nullable().nullish(),
	long_context_threshold: z.int().nullable().nullish(),
	object: z.string(),
	owned_by: z.string(),
	pricing: z.array(responseImagePricingTier).nullish(),
	prompt_image_token_price: z.int().nullable().nullish(),
	prompt_text_token_price: z.int().nullable().nullish(),
	prompt_text_token_price_long_context: z.int().nullable().nullish(),
});
const responseListModelsResponse = z.looseObject({
	data: z.array(responseModel),
	object: z.string(),
});
const requestShellCallOutputResult = z.strictObject({
	outcome: z.json(),
	stderr: z.json().optional(),
	stdout: z.json().optional(),
});
const requestModelInputPart = z.union([
	z.strictObject({
		content: z.union([z.string(), z.array(z.json())]),
		name: z.string().nullable().optional(),
		role: z.string(),
		type: z.string().nullable().optional(),
	}),
	z.json(),
	z.strictObject({
		call_id: z.string(),
		output: z.union([z.string(), z.array(z.json())]),
		type: z.string(),
	}),
	z.strictObject({
		call_id: z.string(),
		max_output_length: z.int().nullable().optional(),
		output: z.array(requestShellCallOutputResult),
		type: z.string(),
	}),
	z.strictObject({
		encrypted_content: z.string(),
		id: z.string().nullable().optional(),
		type: z.enum(['compaction']),
	}),
]);
const requestReasoningConfiguration = z.strictObject({
	effort: z.string().nullable().optional(),
	generate_summary: z.string().nullable().optional(),
	summary: z.string().nullable().optional(),
});
const requestModelResponseFormat = z.union([
	z.strictObject({ type: z.enum(['text']) }),
	z.strictObject({ type: z.enum(['json_object']) }),
	z.strictObject({
		description: z.string().nullable().optional(),
		name: z.string().nullable().optional(),
		schema: z.json(),
		strict: z.boolean().nullable().optional(),
		type: z.enum(['json_schema']),
	}),
]);
const requestModelResponseConfiguration = z.strictObject({
	format: z.union([z.null(), requestModelResponseFormat]).optional(),
});
const requestModelToolChoice = z.union([
	z.string(),
	z.strictObject({ name: z.string(), type: z.string() }),
]);
const requestWebSearchFilters = z.strictObject({
	allowed_domains: z.array(z.json()).nullable().optional(),
	excluded_domains: z.array(z.json()).nullable().optional(),
});
const requestWebSearchUserLocation = z.strictObject({
	city: z.string().nullable().optional(),
	country: z.string().nullable().optional(),
	region: z.string().nullable().optional(),
	timezone: z.string().nullable().optional(),
	type: z.string(),
});
const requestLocalShellSkill = z.strictObject({
	description: z.json(),
	name: z.json(),
	path: z.json(),
});
const requestShellEnvironment = z.strictObject({
	skills: z.array(requestLocalShellSkill).optional(),
	type: z.string(),
});
const requestModelTool = z.union([
	z.strictObject({
		defer_loading: z.boolean().nullable().optional(),
		description: z.string().nullable().optional(),
		name: z.string(),
		parameters: z.json(),
		strict: z.boolean().nullable().optional(),
		type: z.enum(['function']),
	}),
	z.strictObject({
		filters: z.union([z.null(), requestWebSearchFilters]).optional(),
		search_context_size: z.string().nullable().optional(),
		user_location: z.union([z.null(), requestWebSearchUserLocation]).optional(),
		allowed_domains: z.array(z.string()).nullable().optional(),
		enable_image_search: z.boolean().nullable().optional(),
		enable_image_understanding: z.boolean().nullable().optional(),
		excluded_domains: z.array(z.string()).nullable().optional(),
		external_web_access: z.boolean().nullable().optional(),
		type: z.enum(['web_search']),
	}),
	z.strictObject({
		allowed_x_handles: z.array(z.string()).nullable().optional(),
		enable_image_understanding: z.boolean().nullable().optional(),
		enable_video_understanding: z.boolean().nullable().optional(),
		excluded_x_handles: z.array(z.string()).nullable().optional(),
		from_date: z.string().nullable().optional(),
		to_date: z.string().nullable().optional(),
		type: z.enum(['x_search']),
	}),
	z.strictObject({
		action: z.string().nullable().optional(),
		type: z.enum(['image_generation']),
	}),
	z.strictObject({
		filters: z.json().optional(),
		max_num_results: z.int().nullable().optional(),
		ranking_options: z.json().optional(),
		type: z.enum(['file_search']),
		vector_store_ids: z.array(z.string()),
	}),
	z.strictObject({
		container: z.json().optional(),
		type: z.enum(['code_interpreter']),
	}),
	z.strictObject({
		allowed_tools: z.array(z.string()).nullable().optional(),
		authorization: z.string().nullable().optional(),
		connector_id: z.string().nullable().optional(),
		defer_loading: z.boolean().nullable().optional(),
		headers: z.record(z.string(), z.string()).nullable().optional(),
		require_approval: z.string().nullable().optional(),
		server_description: z.string().nullable().optional(),
		server_label: z.string(),
		server_url: z.string(),
		type: z.enum(['mcp']),
	}),
	z.strictObject({
		environment: requestShellEnvironment,
		type: z.enum(['shell']),
	}),
	z.strictObject({
		execution: z.string().nullable().optional(),
		type: z.enum(['tool_search']),
	}),
]);
const requestModelRequest = z.strictObject({
	background: z.boolean().nullable().optional(),
	context_management: z.array(z.json()).nullable().optional(),
	guidelines: z.array(requestGuideline).nullable().optional(),
	include: z.array(z.string()).nullable().optional(),
	input: z.union([z.string(), z.array(requestModelInputPart)]),
	instructions: z.string().nullable().optional(),
	logprobs: z.boolean().nullable().optional(),
	max_output_tokens: z.int().nullable().optional(),
	max_turns: z.int().nullable().optional(),
	metadata: z.json().optional(),
	min_p: z.number().nullable().optional(),
	model: z.string(),
	parallel_tool_calls: z.boolean().nullable().optional(),
	previous_response_id: z.string().nullable().optional(),
	prompt_cache_key: z.string().nullable().optional(),
	reasoning: z.union([z.null(), requestReasoningConfiguration]).optional(),
	reasoning_effort: z.string().nullable().optional(),
	safety_identifier: z.string().nullable().optional(),
	search_parameters: z.union([z.null(), requestSearchParameters]).optional(),
	service_tier: z
		.union([z.null(), z.enum(['default', 'priority', 'fast'])])
		.optional(),
	store: z.boolean().nullable().optional(),
	stream: z.literal(false).optional(),
	temperature: z.number().nullable().optional(),
	text: z.union([z.null(), requestModelResponseConfiguration]).optional(),
	tool_choice: z.union([z.null(), requestModelToolChoice]).optional(),
	tools: z.array(requestModelTool).nullable().optional(),
	top_k: z.int().nullable().optional(),
	top_logprobs: z.int().nullable().optional(),
	top_p: z.number().nullable().optional(),
	truncation: z.string().nullable().optional(),
	user: z.string().nullable().optional(),
});
const responseIncompleteDetails = z.union([
	z.looseObject({ reason: z.enum(['max_output_tokens']) }),
	z.looseObject({ reason: z.enum(['max_prompt_tokens']) }),
	z.looseObject({ reason: z.enum(['max_time_limit']) }),
	z.looseObject({ reason: z.enum(['content_filter']) }),
]);
const responseReasoningConfiguration = z.looseObject({
	effort: z.string().nullable().nullish(),
	generate_summary: z.string().nullable().nullish(),
	summary: z.string().nullable().nullish(),
});
const responseModelResponseFormat = z.union([
	z.looseObject({ type: z.enum(['text']) }),
	z.looseObject({ type: z.enum(['json_object']) }),
	z.looseObject({
		description: z.string().nullable().nullish(),
		name: z.string().nullable().nullish(),
		schema: z.json(),
		strict: z.boolean().nullable().nullish(),
		type: z.enum(['json_schema']),
	}),
]);
const responseModelResponseConfiguration = z.looseObject({
	format: z.union([z.null(), responseModelResponseFormat]).nullish(),
});
const responseModelToolChoice = z.union([
	z.string(),
	z.looseObject({ name: z.string(), type: z.string() }),
]);
const responseWebSearchFilters = z.looseObject({
	allowed_domains: z.array(z.json()).nullable().nullish(),
	excluded_domains: z.array(z.json()).nullable().nullish(),
});
const responseWebSearchUserLocation = z.looseObject({
	city: z.string().nullable().nullish(),
	country: z.string().nullable().nullish(),
	region: z.string().nullable().nullish(),
	timezone: z.string().nullable().nullish(),
	type: z.string(),
});
const responseLocalShellSkill = z.looseObject({
	description: z.json(),
	name: z.json(),
	path: z.json(),
});
const responseShellEnvironment = z.looseObject({
	skills: z.array(responseLocalShellSkill).nullish(),
	type: z.string(),
});
const responseModelTool = z.union([
	z.looseObject({
		defer_loading: z.boolean().nullable().nullish(),
		description: z.string().nullable().nullish(),
		name: z.string(),
		parameters: z.json(),
		strict: z.boolean().nullable().nullish(),
		type: z.enum(['function']),
	}),
	z.looseObject({
		filters: z.union([z.null(), responseWebSearchFilters]).nullish(),
		search_context_size: z.string().nullable().nullish(),
		user_location: z.union([z.null(), responseWebSearchUserLocation]).nullish(),
		allowed_domains: z.array(z.string()).nullable().nullish(),
		enable_image_search: z.boolean().nullable().nullish(),
		enable_image_understanding: z.boolean().nullable().nullish(),
		excluded_domains: z.array(z.string()).nullable().nullish(),
		external_web_access: z.boolean().nullable().nullish(),
		type: z.enum(['web_search']),
	}),
	z.looseObject({
		allowed_x_handles: z.array(z.string()).nullable().nullish(),
		enable_image_understanding: z.boolean().nullable().nullish(),
		enable_video_understanding: z.boolean().nullable().nullish(),
		excluded_x_handles: z.array(z.string()).nullable().nullish(),
		from_date: z.string().nullable().nullish(),
		to_date: z.string().nullable().nullish(),
		type: z.enum(['x_search']),
	}),
	z.looseObject({
		action: z.string().nullable().nullish(),
		type: z.enum(['image_generation']),
	}),
	z.looseObject({
		filters: z.json().nullish(),
		max_num_results: z.int().nullable().nullish(),
		ranking_options: z.json().nullish(),
		type: z.enum(['file_search']),
		vector_store_ids: z.array(z.string()),
	}),
	z.looseObject({
		container: z.json().nullish(),
		type: z.enum(['code_interpreter']),
	}),
	z.looseObject({
		allowed_tools: z.array(z.string()).nullable().nullish(),
		authorization: z.string().nullable().nullish(),
		connector_id: z.string().nullable().nullish(),
		defer_loading: z.boolean().nullable().nullish(),
		headers: z.record(z.string(), z.string()).nullable().nullish(),
		require_approval: z.string().nullable().nullish(),
		server_description: z.string().nullable().nullish(),
		server_label: z.string(),
		server_url: z.string(),
		type: z.enum(['mcp']),
	}),
	z.looseObject({
		environment: responseShellEnvironment,
		type: z.enum(['shell']),
	}),
	z.looseObject({
		execution: z.string().nullable().nullish(),
		type: z.enum(['tool_search']),
	}),
]);
const responseContextDetails = z.looseObject({
	input_tokens: z.int(),
	output_tokens: z.int(),
});
const responseModelUsage = z.looseObject({
	context_details: z.union([z.null(), responseContextDetails]).nullish(),
	cost_in_nano_usd: z.int().nullable().nullish(),
	cost_in_usd_ticks: z.int().nullable().nullish(),
	input_tokens: z.int(),
	input_tokens_details: z.looseObject({ cached_tokens: z.int() }),
	num_server_side_tools_used: z.int(),
	num_sources_used: z.int(),
	output_tokens: z.int(),
	output_tokens_details: z.looseObject({ reasoning_tokens: z.int() }),
	server_side_tool_usage_details: z
		.union([z.null(), responseServerSideToolUsageDetails])
		.nullish(),
	total_tokens: z.int(),
});
const responseModelResponse = z.looseObject({
	background: z.boolean().nullish(),
	completed_at: z.int().nullable().nullish(),
	created_at: z.int(),
	error: z.json().nullish(),
	frequency_penalty: z.number().nullish(),
	id: z.string(),
	incomplete_details: z.union([z.null(), responseIncompleteDetails]).nullish(),
	instructions: z.string().nullable().nullish(),
	max_output_tokens: z.int().nullable().nullish(),
	max_tool_calls: z.int().nullable().nullish(),
	metadata: z.json().nullish(),
	model: z.string(),
	object: z.string(),
	output: z.array(z.json()),
	parallel_tool_calls: z.boolean(),
	presence_penalty: z.number().nullish(),
	previous_response_id: z.string().nullable().nullish(),
	prompt_cache_key: z.string().nullable().nullish(),
	reasoning: z.union([z.null(), responseReasoningConfiguration]).nullish(),
	safety_identifier: z.string().nullable().nullish(),
	service_tier: z.enum(['default', 'priority', 'fast']).nullish(),
	status: z.string(),
	store: z.boolean(),
	temperature: z.number().nullable().nullish(),
	text: responseModelResponseConfiguration,
	tool_choice: responseModelToolChoice,
	tools: z.array(responseModelTool),
	top_logprobs: z.int().nullish(),
	top_p: z.number().nullable().nullish(),
	truncation: z.string().nullish(),
	usage: z.union([z.null(), responseModelUsage, responseUsage]).nullish(),
	user: z.string().nullable().nullish(),
});
const requestCompactRequest = z.strictObject({
	input: z.union([z.string(), z.array(requestModelInputPart)]),
	model: z.string(),
});
const responseShellCallOutputResult = z.looseObject({
	outcome: z.json(),
	stderr: z.string().nullish(),
	stdout: z.string().nullish(),
});
const responseModelInputPart = z.union([
	z.looseObject({
		content: z.union([z.string(), z.array(z.json())]),
		name: z.string().nullable().nullish(),
		role: z.string(),
		type: z.string().nullable().nullish(),
	}),
	z.json(),
	z.looseObject({
		call_id: z.string(),
		output: z.union([z.string(), z.array(z.json())]),
		type: z.string(),
	}),
	z.looseObject({
		call_id: z.string(),
		max_output_length: z.int().nullable().nullish(),
		output: z.array(responseShellCallOutputResult),
		type: z.string(),
	}),
	z.looseObject({
		encrypted_content: z.string(),
		id: z.string().nullable().nullish(),
		type: z.enum(['compaction']),
	}),
]);
const responseCompactUsage = z.looseObject({
	dropped_message_count: z.int(),
	input_tokens: z.int(),
	input_tokens_details: z.looseObject({ cached_tokens: z.int() }),
	output_tokens: z.int(),
	output_tokens_details: z.looseObject({ reasoning_tokens: z.int() }),
	total_tokens: z.int(),
});
const responseCompactResponse = z.looseObject({
	created_at: z.int().nullish(),
	id: z.string().nullish(),
	model: z.string().nullish(),
	object: z.string().nullish(),
	output: z.array(responseModelInputPart).nullish(),
	usage: z.union([z.null(), responseCompactUsage]).nullish(),
});
const responseDeleteStoredCompletionResponse = z.looseObject({
	deleted: z.boolean(),
	id: z.string(),
	object: z.string(),
});
const responseListInputItemsResponse = z.looseObject({
	data: z.array(z.looseObject({ id: z.string() })),
	first_id: z.string().nullable().nullish(),
	has_more: z.boolean(),
	last_id: z.string().nullable().nullish(),
	object: z.string(),
});
const responseSkill = z.looseObject({
	created_at: z.int(),
	default_version: z.string(),
	description: z.string(),
	id: z.string(),
	latest_version: z.string(),
	name: z.string(),
	object: z.string(),
});
const responseSkillList = z.looseObject({
	data: z.array(responseSkill),
	first_id: z.string(),
	has_more: z.boolean(),
	last_id: z.string(),
	object: z.string(),
});
const responseDeletedSkill = z.looseObject({
	deleted: z.boolean(),
	id: z.string(),
	object: z.string(),
});
const requestTokenizeRequest = z.strictObject({
	model: z.string(),
	text: z.string(),
	user: z.string().nullable().optional(),
});
const responseTokenizeResponseToken = z.looseObject({
	string_token: z.string(),
	token_bytes: z.array(z.int()),
	token_id: z.int(),
});
const responseTokenizeResponse = z.looseObject({
	token_ids: z.array(responseTokenizeResponseToken),
});
const responseVideoGenerationModel = z.looseObject({
	aliases: z.array(z.string()),
	created: z.int(),
	fingerprint: z.string(),
	id: z.string(),
	input_modalities: z.array(z.string()),
	object: z.string(),
	output_modalities: z.array(z.string()),
	owned_by: z.string(),
	version: z.string(),
});
const responseListVideoGenerationModelsResponse = z.looseObject({
	models: z.array(responseVideoGenerationModel),
});
const requestVideoUrl = z.strictObject({
	file_id: z.string().nullable().optional(),
	url: z.string().optional(),
});
const requestEditVideoRequest = z.strictObject({
	model: z.string().nullable(),
	output: z
		.union([z.null(), z.strictObject({ upload_url: z.string() })])
		.optional(),
	prompt: z.string(),
	storage_options: z.union([z.null(), requestStorageOptions]).optional(),
	user: z.string().nullable().optional(),
	video: requestVideoUrl,
});
const requestExtendVideoRequest = z.strictObject({
	duration: z.int().nullable().optional(),
	model: z.string().nullable(),
	output: z
		.union([z.null(), z.strictObject({ upload_url: z.string() })])
		.optional(),
	prompt: z.string(),
	storage_options: z.union([z.null(), requestStorageOptions]).optional(),
	video: requestVideoUrl,
});
const requestVideoAspectRatio = z.enum([
	'1:1',
	'16:9',
	'9:16',
	'4:3',
	'3:4',
	'3:2',
	'2:3',
	'21:9',
	'5:2',
]);
const requestVideoKeyframe = z.strictObject({
	image: requestImageUrl,
	timestamp_s: z.number(),
});
const requestAudioUrl = z.strictObject({
	url: z.string().nullable().optional(),
	voice_id: z.string().nullable().optional(),
});
const videoDuration = z
	.union([z.int(), z.string().regex(/^\d+$/).transform(Number)])
	.pipe(z.int().min(1).max(15));
const requestGenerateVideoRequest = z
	.strictObject({
		aspect_ratio: z.union([z.null(), requestVideoAspectRatio]).optional(),
		duration: videoDuration.nullish(),
		seconds: videoDuration.optional(),
		generate_audio: z.boolean().optional(),
		last_frame: requestImageUrl.optional(),
		image: z.union([z.null(), requestImageUrl]).optional(),
		keyframes: z.array(requestVideoKeyframe).optional(),
		model: z.string().nullable(),
		output: z
			.union([z.null(), z.strictObject({ upload_url: z.string() })])
			.optional(),
		prompt: z.string().min(1).optional(),
		reference_audios: z.array(requestAudioUrl).optional(),
		reference_images: z.array(requestImageUrl).optional(),
		resolution: z
			.union([z.null(), z.enum(['480p', '720p', '1080p'])])
			.optional(),
		storage_options: z.union([z.null(), requestStorageOptions]).optional(),
		user: z.string().nullable().optional(),
	})
	.refine((v) => v.seconds === undefined || v.duration === undefined)
	.refine(
		(v) =>
			!!(
				v.prompt?.trim() ||
				v.image ||
				v.last_frame ||
				v.keyframes?.length ||
				v.reference_images?.length
			),
	);
const responseVideoErrorCode = z.enum([
	'invalid_argument',
	'permission_denied',
	'failed_precondition',
	'service_unavailable',
	'internal_error',
]);
const responseVideoError = z.looseObject({
	code: responseVideoErrorCode,
	message: z.string(),
});
const responseGeneratedVideo = z.looseObject({
	duration: z.int(),
	file_output: z.union([z.null(), responseFileOutput]).nullish(),
	respect_moderation: z.boolean(),
	storage_error: z.string().nullable().nullish(),
	url: z.string().nullable().nullish(),
});
const responseVideoResponse = z.looseObject({
	error: z.union([z.null(), responseVideoError]).nullish(),
	model: z.string().nullable().nullish(),
	progress: z.int().nullable().nullish(),
	status: z.string(),
	usage: z.union([z.null(), responseMediaUsage]).nullish(),
	video: z.union([z.null(), responseGeneratedVideo]).nullish(),
});
const batch = z.looseObject({
	batch_id: z.string(),
	name: z.string(),
	state: z.record(z.string(), z.json()),
});
const operations = {
	'models.list': operation(
		'List all models available to the authenticating API key, including model names (ID), creation times, and pricing.',
		'read',
		z.strictObject({}),
		responseListModelsResponse,
		(a) => ({ path: `/v1/models` }),
	),
	'chat.get': operation(
		'Tries to fetch a result for a previously-started deferred completion. Returns `200 Success` with the response body, if the request has been completed. Returns `202 Accepted` when the request is pending processing.',
		'read',
		z.strictObject({ request_id: segment }),
		z.union([
			responseChatResponse,
			z.looseObject({ httpStatus: z.literal(202) }),
		]),
		(a) => ({
			path: `/v1/chat/deferred-completion/${encodeURIComponent(a['request_id'])}`,
			pending: true,
		}),
	),
	'documents.search': operation(
		'Search for content related to the query within the given collections.',
		'read',
		z.strictObject({ body: requestSearchRequest }),
		z.looseObject({ matches: z.array(responseSearchMatch) }),
		(a) => ({ path: `/v1/documents/search`, method: 'POST', body: a.body }),
	),
	'embeddingModels.list': operation(
		'List all embedding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).',
		'read',
		z.strictObject({}),
		responseListEmbeddingModelsResponse,
		(a) => ({ path: `/v1/embedding-models` }),
	),
	'embeddingModels.get': operation(
		'Get full information about an embedding model with its model_id.',
		'read',
		z.strictObject({ model_id: segment }),
		responseEmbeddingModel,
		(a) => ({
			path: `/v1/embedding-models/${encodeURIComponent(a['model_id'])}`,
		}),
	),
	'files.list': operation(
		'List files owned by the authenticated team, paginated. The response\nalways returns a `pagination_token`; pass it back as a query parameter\nto fetch the next page. The end of the list is reached when the\nreturned `data` array is shorter than `limit`.',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			order: z.string().optional(),
			sort_by: z.string().optional(),
			pagination_token: z.string().optional(),
			after: z.string().optional(),
			filter: z.string().optional(),
		}),
		responseListFilesResponse,
		(a) => ({
			path: `/v1/files`,
			query: {
				limit: a['limit'],
				order: a['order'],
				sort_by: a['sort_by'],
				pagination_token: a['pagination_token'],
				after: a['after'],
				filter: a['filter'],
			},
		}),
	),
	'files.get': operation(
		"Retrieve metadata for a single file by ID. Errors with 404 if the file\ndoesn't exist, has been deleted, or has passed its `expires_at`.",
		'read',
		z.strictObject({ file_id: segment }),
		responseFile,
		(a) => ({ path: `/v1/files/${encodeURIComponent(a['file_id'])}` }),
	),
	'imageGenerationModels.list': operation(
		'List all image generation models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).',
		'read',
		z.strictObject({}),
		responseListImageGenerationModelsResponse,
		(a) => ({ path: `/v1/image-generation-models` }),
	),
	'imageGenerationModels.get': operation(
		'Get full information about an image generation model with its model_id.',
		'read',
		z.strictObject({ model_id: segment }),
		responseImageGenerationModel,
		(a) => ({
			path: `/v1/image-generation-models/${encodeURIComponent(a['model_id'])}`,
		}),
	),
	'images.get': operation(
		'`GET /v1/images/{request_id}`: 202 while pending, 200 with `data` when\ndone or with `error` when failed (a failed generation is a body, not an\nHTTP error, so pollers do not retry-storm).',
		'read',
		z.strictObject({ request_id: segment }),
		z.union([
			responseGetDeferredImageResponse,
			z.looseObject({ httpStatus: z.literal(202) }),
		]),
		(a) => ({
			path: `/v1/images/${encodeURIComponent(a['request_id'])}`,
			pending: true,
		}),
	),
	'languageModels.list': operation(
		'List all chat and image understanding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).',
		'read',
		z.strictObject({}),
		responseListLanguageModelsResponse,
		(a) => ({ path: `/v1/language-models` }),
	),
	'languageModels.get': operation(
		'Get full information about a chat or image understanding model with its model_id.',
		'read',
		z.strictObject({ model_id: segment }),
		responseLanguageModel,
		(a) => ({
			path: `/v1/language-models/${encodeURIComponent(a['model_id'])}`,
		}),
	),
	'account.me': operation(
		'Get information about the currently authenticated caller.\nWorks with both API keys and OAuth tokens. Returns identity, team, and ZDR status.',
		'read',
		z.strictObject({}),
		responseGetMeResponse,
		(a) => ({ path: `/v1/me` }),
	),
	'models.get': operation(
		'Get information about a model with its model_id, including pricing.',
		'read',
		z.strictObject({ model_id: segment }),
		responseModel,
		(a) => ({ path: `/v1/models/${encodeURIComponent(a['model_id'])}` }),
	),
	'responses.get': operation(
		'Retrieve a previously generated response.',
		'read',
		z.strictObject({ response_id: segment }),
		responseModelResponse,
		(a) => ({ path: `/v1/responses/${encodeURIComponent(a['response_id'])}` }),
	),
	'responses.inputItems': operation(
		'List input items for a previously generated response.',
		'read',
		z.strictObject({
			response_id: segment,
			limit: z.int().optional(),
			order: z.enum(['asc', 'desc']).optional(),
			after: z.string().optional(),
		}),
		responseListInputItemsResponse,
		(a) => ({
			path: `/v1/responses/${encodeURIComponent(a['response_id'])}/input_items`,
			query: { limit: a['limit'], order: a['order'], after: a['after'] },
		}),
	),
	'skills.list': operation(
		'skills list',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			after: z.string().optional(),
			order: z.string().optional(),
		}),
		responseSkillList,
		(a) => ({
			path: `/v1/skills`,
			query: { limit: a['limit'], after: a['after'], order: a['order'] },
		}),
	),
	'skills.get': operation(
		'skills get',
		'read',
		z.strictObject({ skill_id: segment }),
		responseSkill,
		(a) => ({ path: `/v1/skills/${encodeURIComponent(a['skill_id'])}` }),
	),
	'tokens.tokenize': operation(
		'Tokenize text with the specified model',
		'read',
		z.strictObject({ body: requestTokenizeRequest }),
		responseTokenizeResponse,
		(a) => ({ path: `/v1/tokenize-text`, method: 'POST', body: a.body }),
	),
	'videoGenerationModels.list': operation(
		'List all video generation models available to the authenticating API key with full information.',
		'read',
		z.strictObject({}),
		responseListVideoGenerationModelsResponse,
		(a) => ({ path: `/v1/video-generation-models` }),
	),
	'videoGenerationModels.get': operation(
		'Get full information about a video generation model with its model_id.',
		'read',
		z.strictObject({ model_id: segment }),
		responseVideoGenerationModel,
		(a) => ({
			path: `/v1/video-generation-models/${encodeURIComponent(a['model_id'])}`,
		}),
	),
	'videos.get': operation(
		'Get the result of a deferred video generation request.',
		'read',
		z.strictObject({ request_id: segment }),
		z.union([
			responseVideoResponse,
			z.looseObject({ httpStatus: z.literal(202) }),
		]),
		(a) => ({
			path: `/v1/videos/${encodeURIComponent(a['request_id'])}`,
			pending: true,
		}),
	),
	'batches.list': operation(
		'List batch',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			pagination_token: z.string().optional(),
		}),
		z.looseObject({
			batches: z.array(batch),
			pagination_token: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/batches`,
			query: { limit: a['limit'], pagination_token: a['pagination_token'] },
		}),
	),
	'batches.get': operation(
		'Get batch',
		'read',
		z.strictObject({ batch_id: segment }),
		batch,
		(a) => ({ path: `/v1/batches/${encodeURIComponent(a['batch_id'])}` }),
	),
	'batches.requests': operation(
		'Requests batch batch request metadata',
		'read',
		z.strictObject({
			batch_id: segment,
			limit: z.int().optional(),
			pagination_token: z.string().optional(),
		}),
		z.looseObject({
			batch_request_metadata: z.array(z.record(z.string(), z.json())),
			pagination_token: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/batches/${encodeURIComponent(a['batch_id'])}/requests`,
			query: { limit: a['limit'], pagination_token: a['pagination_token'] },
		}),
	),
	'batches.results': operation(
		'Results batch results',
		'read',
		z.strictObject({
			batch_id: segment,
			limit: z.int().optional(),
			pagination_token: z.string().optional(),
		}),
		z.looseObject({
			results: z.array(z.record(z.string(), z.json())),
			pagination_token: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/batches/${encodeURIComponent(a['batch_id'])}/results`,
			query: { limit: a['limit'], pagination_token: a['pagination_token'] },
		}),
	),
	'voice.list': operation(
		'List speech voices',
		'read',
		z.strictObject({}),
		z.looseObject({
			voices: z.array(
				z.looseObject({ voice_id: z.string(), name: z.string() }),
			),
		}),
		(a) => ({ path: `/v1/tts/voices` }),
	),
	'voice.get': operation(
		'Get a speech voice',
		'read',
		z.strictObject({ voice_id: segment }),
		z.looseObject({ voice_id: z.string(), name: z.string() }),
		(a) => ({ path: `/v1/tts/voices/${encodeURIComponent(a['voice_id'])}` }),
	),
	'legacy.complete': operation(
		'(Legacy - Not supported by reasoning models) Create a text completion response. This endpoint is compatible with the Anthropic API.',
		'destructive',
		z.strictObject({ body: requestCompleteRequest }),
		responseCompleteResponse,
		(a) => ({ path: `/v1/complete`, method: 'POST', body: a.body }),
	),
	'legacy.completions': operation(
		'(Legacy - Not supported by reasoning models) Create a text completion response for a given prompt. Replaced by /v1/chat/completions.',
		'destructive',
		z.strictObject({ body: requestSampleRequest }),
		responseSampleResponse,
		(a) => ({ path: `/v1/completions`, method: 'POST', body: a.body }),
	),
	'embeddings.create': operation(
		'Create an embedding vector representation corresponding to the input text. This is the endpoint for making requests to embedding models.',
		'destructive',
		z.strictObject({ body: requestEmbeddingRequest }),
		responseEmbeddingResponse,
		(a) => ({ path: `/v1/embeddings`, method: 'POST', body: a.body }),
	),
	'files.delete': operation(
		'Delete a file by ID. After this returns, the file no longer appears in\n`GET /v1/files`, content download returns 404, and the ID can no longer\nbe referenced in chat attachments.',
		'destructive',
		z.strictObject({ file_id: segment }),
		responseDeleteFileResponse,
		(a) => ({
			path: `/v1/files/${encodeURIComponent(a['file_id'])}`,
			method: 'DELETE',
		}),
	),
	'files.share': operation(
		'Create a permanent, unauthenticated public URL for an existing file. The\nunderlying file is unaffected and can still be fetched through the\nauthenticated content endpoint. Use this when you want to share a stored\nasset (image, video, PDF) outside your API-keyed environment. Public URLs\ncan be revoked at any time via `POST /v1/files/{file_id}/public-url/revoke`.',
		'destructive',
		z.strictObject({ file_id: segment, body: requestCreatePublicUrlRequest }),
		responseCreatePublicUrlResponse,
		(a) => ({
			path: `/v1/files/${encodeURIComponent(a['file_id'])}/public-url`,
			method: 'POST',
			body: a.body,
		}),
	),
	'files.revoke': operation(
		'Revoke the active public URL for a file. The underlying file remains\navailable through the authenticated content endpoint. Revoke is idempotent\n\u2014 calling it on a file without an active public URL returns\n`revoked: false` without an error.',
		'destructive',
		z.strictObject({ file_id: segment }),
		responseRevokePublicUrlResponse,
		(a) => ({
			path: `/v1/files/${encodeURIComponent(a['file_id'])}/public-url/revoke`,
			method: 'POST',
		}),
	),
	'images.edit': operation(
		'Edit an image based on a prompt. This is the endpoint for making edit requests to image generation models.',
		'destructive',
		z.strictObject({ body: requestEditImageRequest }),
		z.union([
			responseGeneratedImageResponse,
			z.looseObject({ request_id: z.string().min(1) }),
		]),
		(a) => ({ path: `/v1/images/edits`, method: 'POST', body: a.body }),
	),
	'images.create': operation(
		'Generate an image based on a prompt. This is the endpoint for making generation requests to image generation models.',
		'destructive',
		z.strictObject({ body: requestGenerateImageRequest }),
		z.union([
			responseGeneratedImageResponse,
			z.looseObject({ request_id: z.string().min(1) }),
		]),
		(a) => ({ path: `/v1/images/generations`, method: 'POST', body: a.body }),
	),
	'messages.create': operation(
		'Create a messages response. This endpoint is compatible with the Anthropic API.',
		'destructive',
		z.strictObject({ body: requestMessageRequest }),
		responseMessageResponse,
		(a) => ({ path: `/v1/messages`, method: 'POST', body: a.body }),
	),
	'responses.create': operation(
		'Generates a response based on text or image prompts. The response ID can be used to retrieve the response later or to continue the conversation without repeating prior context. New responses will be stored for 30 days and then permanently deleted.',
		'destructive',
		z.strictObject({ body: requestModelRequest }),
		responseModelResponse,
		(a) => ({ path: `/v1/responses`, method: 'POST', body: a.body }),
	),
	'responses.compact': operation(
		'Compacts a full Responses API input window into a shorter canonical window.',
		'destructive',
		z.strictObject({ body: requestCompactRequest }),
		responseCompactResponse,
		(a) => ({ path: `/v1/responses/compact`, method: 'POST', body: a.body }),
	),
	'responses.delete': operation(
		'Delete a previously generated response.',
		'destructive',
		z.strictObject({ response_id: segment }),
		responseDeleteStoredCompletionResponse,
		(a) => ({
			path: `/v1/responses/${encodeURIComponent(a['response_id'])}`,
			method: 'DELETE',
		}),
	),
	'skills.delete': operation(
		'skills delete',
		'destructive',
		z.strictObject({ skill_id: segment }),
		responseDeletedSkill,
		(a) => ({
			path: `/v1/skills/${encodeURIComponent(a['skill_id'])}`,
			method: 'DELETE',
		}),
	),
	'videos.edit': operation(
		'Edit a video based on a prompt.\nThis is an asynchronous operation that returns a request_id for polling.',
		'destructive',
		z.strictObject({ body: requestEditVideoRequest }),
		z.looseObject({ request_id: z.string() }),
		(a) => ({ path: `/v1/videos/edits`, method: 'POST', body: a.body }),
	),
	'videos.extend': operation(
		'Extend a video by generating continuation content.\nThis is an asynchronous operation that returns a request_id for polling.',
		'destructive',
		z.strictObject({ body: requestExtendVideoRequest }),
		z.looseObject({ request_id: z.string() }),
		(a) => ({ path: `/v1/videos/extensions`, method: 'POST', body: a.body }),
	),
	'videos.create': operation(
		'Generate a video from a text prompt and optionally an image.\nThis is an asynchronous operation that returns a request_id for polling.',
		'destructive',
		z.strictObject({ body: requestGenerateVideoRequest }),
		z.looseObject({ request_id: z.string() }),
		({ body: { seconds, ...body } }) => ({
			path: '/v1/videos/generations',
			method: 'POST',
			body: seconds === undefined ? body : { ...body, duration: seconds },
		}),
	),
	'batches.cancel': operation(
		'Cancel batch',
		'destructive',
		z.strictObject({ batch_id: segment }),
		batch,
		(a) => ({
			path: `/v1/batches/${encodeURIComponent(a['batch_id'])}:cancel`,
			method: 'POST',
		}),
	),
	'batches.create': operation(
		'Create batch',
		'write',
		z.strictObject({ body: z.strictObject({ name: z.string().min(1) }) }),
		batch,
		(a) => ({ path: `/v1/batches`, method: 'POST', body: a.body }),
	),
	'batches.submit': operation(
		'Submit batch',
		'destructive',
		z.strictObject({
			batch_id: segment,
			body: z.strictObject({
				batch_requests: z
					.array(
						z.strictObject({
							batch_request_id: z.string().optional(),
							batch_request: z.strictObject({
								chat_get_completion: requestChatRequest,
							}),
						}),
					)
					.min(1),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/batches/${encodeURIComponent(a['batch_id'])}/requests`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'chat.create': operation(
		'Create a chat response from text/image chat prompts. This is the endpoint for making requests to chat and image understanding models.',
		'destructive',
		z.strictObject({ body: requestChatRequest }),
		z.union([
			responseChatResponse,
			z.looseObject({ request_id: z.string().min(1) }),
		]),
		(a) => ({ path: `/v1/chat/completions`, method: 'POST', body: a.body }),
	),
};
export const xaiEndpoints = {
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
	},
	chat: {
		get: operations['chat.get'].endpoint,
		create: operations['chat.create'].endpoint,
	},
	documents: { search: operations['documents.search'].endpoint },
	embeddingModels: {
		list: operations['embeddingModels.list'].endpoint,
		get: operations['embeddingModels.get'].endpoint,
	},
	files: {
		list: operations['files.list'].endpoint,
		get: operations['files.get'].endpoint,
		delete: operations['files.delete'].endpoint,
		share: operations['files.share'].endpoint,
		revoke: operations['files.revoke'].endpoint,
	},
	imageGenerationModels: {
		list: operations['imageGenerationModels.list'].endpoint,
		get: operations['imageGenerationModels.get'].endpoint,
	},
	images: {
		get: operations['images.get'].endpoint,
		edit: operations['images.edit'].endpoint,
		create: operations['images.create'].endpoint,
	},
	languageModels: {
		list: operations['languageModels.list'].endpoint,
		get: operations['languageModels.get'].endpoint,
	},
	account: { me: operations['account.me'].endpoint },
	responses: {
		get: operations['responses.get'].endpoint,
		inputItems: operations['responses.inputItems'].endpoint,
		create: operations['responses.create'].endpoint,
		compact: operations['responses.compact'].endpoint,
		delete: operations['responses.delete'].endpoint,
	},
	skills: {
		list: operations['skills.list'].endpoint,
		get: operations['skills.get'].endpoint,
		delete: operations['skills.delete'].endpoint,
	},
	tokens: { tokenize: operations['tokens.tokenize'].endpoint },
	videoGenerationModels: {
		list: operations['videoGenerationModels.list'].endpoint,
		get: operations['videoGenerationModels.get'].endpoint,
	},
	videos: {
		get: operations['videos.get'].endpoint,
		edit: operations['videos.edit'].endpoint,
		extend: operations['videos.extend'].endpoint,
		create: operations['videos.create'].endpoint,
	},
	batches: {
		list: operations['batches.list'].endpoint,
		get: operations['batches.get'].endpoint,
		requests: operations['batches.requests'].endpoint,
		results: operations['batches.results'].endpoint,
		cancel: operations['batches.cancel'].endpoint,
		create: operations['batches.create'].endpoint,
		submit: operations['batches.submit'].endpoint,
	},
	voice: {
		list: operations['voice.list'].endpoint,
		get: operations['voice.get'].endpoint,
	},
	legacy: {
		complete: operations['legacy.complete'].endpoint,
		completions: operations['legacy.completions'].endpoint,
	},
	embeddings: { create: operations['embeddings.create'].endpoint },
	messages: { create: operations['messages.create'].endpoint },
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const xaiEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const xaiEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const xaiEndpointInputSchemas = selectOperations(({ input }) => input);
export const xaiEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
