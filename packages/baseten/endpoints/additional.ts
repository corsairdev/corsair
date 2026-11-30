import type { ApiRequestOptions } from 'corsair/http';
import { z } from 'zod';
import type { BasetenContext } from '..';
import { requestBaseten } from '../client';

const pathSegment = z
	.string()
	.min(1)
	.regex(/^[^/\\]+$/)
	.refine(
		(value) => value !== '.' && value !== '..',
		'Expected a single path segment.',
	);

function operation<Input extends z.ZodType, Output>(
	input: Input,
	output: z.ZodType<Output>,
	request: (args: z.output<Input>) => ApiRequestOptions,
	target?: 'inference',
) {
	return {
		input,
		output,
		execute: (ctx: BasetenContext, args: z.input<Input>) =>
			requestBaseten(ctx.key, request(input.parse(args)), output, target),
	};
}

const outputModelV1 = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	name: z.string(),
	deployments_count: z.number().int(),
	production_deployment_id: z.union([z.string(), z.null()]),
	development_deployment_id: z.union([z.string(), z.null()]),
	instance_type_name: z.string(),
	team_name: z.string(),
});
const outputModelsV1 = z.looseObject({ models: z.array(outputModelV1) });
const outputDeploymentStatusV1 = z.string();
const outputAutoscalingSettingsV1 = z.looseObject({
	min_replica: z.number().int(),
	max_replica: z.number().int(),
	autoscaling_window: z.union([z.number().int(), z.null()]),
	scale_down_delay: z.union([z.number().int(), z.null()]),
	concurrency_target: z.number().int(),
	target_utilization_percentage: z.union([z.number().int(), z.null()]),
	target_in_flight_tokens: z.union([z.number().int(), z.null()]).optional(),
	max_scale_down_rate: z.union([z.number().int(), z.null()]).optional(),
});
const outputRegionV1 = z.looseObject({
	slug: z.string(),
	display_name: z.string(),
});
const outputRequestBackpressurePolicyV1 = z.string();
const outputRequestBackpressureSettingsV1 = z.looseObject({
	policy: z.union([outputRequestBackpressurePolicyV1, z.null()]).optional(),
});
const outputDeploymentV1 = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	name: z.string(),
	model_id: z.string(),
	is_production: z.boolean(),
	is_development: z.boolean(),
	status: outputDeploymentStatusV1,
	active_replica_count: z.number().int(),
	autoscaling_settings: z.union([outputAutoscalingSettingsV1, z.null()]),
	instance_type_name: z.union([z.string(), z.null()]),
	environment: z.union([z.string(), z.null()]),
	labels: z.union([z.looseObject({}), z.null()]).optional(),
	region: z.union([outputRegionV1, z.null()]).optional(),
	request_backpressure_settings: outputRequestBackpressureSettingsV1,
	failure_reason: z.union([z.string(), z.null()]).optional(),
});
const inputDeploymentReplicaStatusV1 = z.enum([
	'STARTING',
	'ACTIVE',
	'UNHEALTHY',
	'TERMINATING',
	'TERMINATED',
	'UNKNOWN',
]);
const outputDeploymentReplicaStatusV1 = z.string();
const outputDeploymentReplicaV1 = z.looseObject({
	id: z.string(),
	deployment_id: z.string(),
	deployment_name: z.string(),
	status: outputDeploymentReplicaStatusV1,
	created_at: z.string(),
	terminated_at: z.union([z.string(), z.null()]),
	age_seconds: z.number(),
	restart_count: z.union([z.number().int(), z.null()]),
});
const outputPaginationResponseV1 = z.looseObject({
	has_more: z.boolean(),
	cursor: z.union([z.string(), z.null()]).optional(),
});
const outputDeploymentReplicasV1 = z.looseObject({
	items: z.array(outputDeploymentReplicaV1),
	pagination: outputPaginationResponseV1,
});
const inputDeploymentConfigOutputFormat = z.enum(['raw', 'parsed', 'both']);
const outputDeploymentConfigResponseV1 = z.looseObject({
	config: z.union([z.looseObject({}), z.null()]).optional(),
	raw_config: z.union([z.string(), z.null()]).optional(),
});
const outputRegionsV1 = z.looseObject({ regions: z.array(outputRegionV1) });
const outputLimitTypeV1 = z.string();
const outputRateLimitUnitV1 = z.string();
const outputModelAPIServiceTierV1 = z.string();
const outputModelAPIRateLimitV1 = z.looseObject({
	type: outputLimitTypeV1,
	unit: outputRateLimitUnitV1,
	threshold: z.number().int().min(0),
	is_pooled: z.boolean(),
	service_tier: outputModelAPIServiceTierV1,
	baseline_threshold: z.number().int().min(0),
});
const outputModelAPIOrgDetailsV1 = z.looseObject({
	added_at: z.string(),
	last_used_at: z.union([z.string(), z.null()]).optional(),
});
const outputModelAPITeamDetailsV1 = z.looseObject({
	id: z.string(),
	team_id: z.string(),
	team_name: z.string(),
	added_at: z.string(),
	last_used_at: z.union([z.string(), z.null()]),
	rate_limits: z.array(outputModelAPIRateLimitV1),
	cost_per_million_input_tokens: z.union([z.number(), z.string(), z.null()]),
	cost_per_million_output_tokens: z.union([z.number(), z.string(), z.null()]),
});
const outputModelAPIV1 = z.looseObject({
	name: z.string(),
	display_name: z.string(),
	description: z.string(),
	model_family: z.union([z.string(), z.null()]).optional(),
	release_date: z.string(),
	invoke_url: z.string(),
	context_length: z.number().int(),
	cost_per_million_input_tokens: z.union([z.number(), z.string(), z.null()]),
	cost_per_million_cached_input_tokens: z.union([
		z.number(),
		z.string(),
		z.null(),
	]),
	cost_per_million_output_tokens: z.union([z.number(), z.string(), z.null()]),
	rate_limits: z.array(outputModelAPIRateLimitV1),
	org_details: z.union([outputModelAPIOrgDetailsV1, z.null()]).optional(),
	team_details: z.array(outputModelAPITeamDetailsV1).optional(),
});
const outputChainV1 = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	name: z.string(),
	deployments_count: z.number().int(),
	team_name: z.string(),
});
const outputChainsV1 = z.looseObject({ chains: z.array(outputChainV1) });
const outputChainletV1 = z.looseObject({
	id: z.string(),
	name: z.string(),
	autoscaling_settings: z.union([outputAutoscalingSettingsV1, z.null()]),
	instance_type_name: z.string(),
	active_replica_count: z.number().int(),
	status: outputDeploymentStatusV1,
});
const outputChainDeploymentV1 = z.looseObject({
	id: z.string(),
	created_at: z.string(),
	chain_id: z.string(),
	environment: z.union([z.string(), z.null()]),
	chainlets: z.array(outputChainletV1),
	status: outputDeploymentStatusV1,
});
const outputChainDeploymentsV1 = z.looseObject({
	deployments: z.array(outputChainDeploymentV1),
});
const outputActivateResponseV1 = z.looseObject({
	success: z.boolean().optional(),
	no_op: z.boolean().optional(),
});
const outputDeactivateResponseV1 = z.looseObject({
	success: z.boolean().optional(),
	no_op: z.boolean().optional(),
});
const inputUpdateModelRequestV1 = z.strictObject({
	name: z.union([z.string().min(1).max(255), z.null()]).optional(),
});
const outputModelTombstoneV1 = z.looseObject({
	id: z.string(),
	deleted: z.boolean(),
});
const inputSortOrderV1 = z.enum(['asc', 'desc']);
const inputLogLevelV1 = z.enum(['DEBUG', 'INFO', 'WARNING', 'ERROR']);
const outputLogLevelV1 = z.string();
const outputLogV1 = z.looseObject({
	timestamp: z.string(),
	message: z.string(),
	replica: z.union([z.string(), z.null()]),
	request_id: z.union([z.string(), z.null()]).optional(),
	level: z.union([outputLogLevelV1, z.null()]).optional(),
});
const outputGetLogsResponseV1 = z.looseObject({ logs: z.array(outputLogV1) });
const inputChatCompletionContentPartTextParam = z.strictObject({
	type: z.literal('text'),
	text: z.string(),
});
const inputImageURL = z.strictObject({
	url: z.string(),
	detail: z.enum(['auto', 'low', 'high']).optional(),
});
const inputChatCompletionContentPartImageParam = z.strictObject({
	type: z.literal('image_url'),
	image_url: inputImageURL,
});
const inputInputAudio = z.strictObject({
	data: z.string(),
	format: z.enum(['wav', 'mp3']),
});
const inputChatCompletionContentPartInputAudioParam = z.strictObject({
	type: z.literal('input_audio'),
	input_audio: inputInputAudio,
});
const inputFunction = z.strictObject({
	arguments: z.union([z.string(), z.looseObject({})]),
	name: z.string(),
});
const inputChatCompletionMessageToolCallParam = z.strictObject({
	id: z.string(),
	index: z.number().int().optional(),
	function: inputFunction,
	type: z.literal('function'),
});
const inputChatCompletionMessage = z.looseObject({
	role: z.enum(['system', 'user', 'assistant', 'tool']),
	content: z
		.union([
			z.string(),
			z.array(
				z.union([
					inputChatCompletionContentPartTextParam,
					inputChatCompletionContentPartImageParam,
					inputChatCompletionContentPartInputAudioParam,
				]),
			),
		])
		.optional(),
	name: z.string().optional(),
	tool_calls: z.array(inputChatCompletionMessageToolCallParam).optional(),
	tool_call_id: z.string().optional(),
});
const inputResponseFormatText = z.strictObject({ type: z.literal('text') });
const inputJsonSchema = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	schema: z.looseObject({}),
	strict: z.literal(true).optional(),
});
const inputResponseFormatJson = z.strictObject({
	type: z.literal('json_schema'),
	json_schema: inputJsonSchema,
});
const inputResponseFormatJsonObject = z.strictObject({
	type: z.literal('json_object'),
});
const inputResponseFormatGrammar = z.strictObject({
	type: z.literal('grammar'),
	grammar: z.string(),
});
const inputResponseFormatStructuralTag = z.strictObject({
	type: z.literal('structural_tag'),
	structural_tag: z.string(),
});
const inputStreamOptions = z.strictObject({
	include_usage: z.boolean().optional(),
	continuous_usage_stats: z.boolean().optional(),
});
const inputFunctionDefinition = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	parameters: z.looseObject({}).optional(),
	strict: z.boolean().optional(),
});
const inputChatCompletionToolsParam = z.strictObject({
	type: z.literal('function').optional(),
	function: inputFunctionDefinition,
});
const inputChatCompletionNamedFunction = z.strictObject({ name: z.string() });
const inputChatCompletionNamedToolChoiceParam = z.strictObject({
	function: inputChatCompletionNamedFunction,
	type: z.literal('function').optional(),
});
const inputDisaggregatedParams = z.strictObject({
	request_type: z.string(),
	first_gen_tokens: z.array(z.number().int()).optional(),
	ctx_request_id: z.number().int().optional(),
	opaque_state: z.string().optional(),
	draft_tokens: z.array(z.number().int()).optional(),
	multimodal_embedding_handles: z.array(z.looseObject({})).optional(),
	multimodal_hashes: z.array(z.array(z.number().int())).optional(),
});
const inputChatCompletionRequest = z.strictObject({
	messages: z.array(inputChatCompletionMessage),
	model: z.string(),
	frequency_penalty: z.number().optional(),
	logit_bias: z.record(z.string(), z.number()).optional(),
	logprobs: z.boolean().optional(),
	top_logprobs: z.number().int().optional(),
	max_tokens: z.number().int().min(1).max(262144).optional(),
	n: z.number().int().optional(),
	presence_penalty: z.number().optional(),
	response_format: z
		.union([
			inputResponseFormatText,
			inputResponseFormatJson,
			inputResponseFormatJsonObject,
			inputResponseFormatGrammar,
			inputResponseFormatStructuralTag,
		])
		.optional(),
	seed: z.number().int().optional(),
	stop: z
		.union([
			z.string().min(1).max(1000),
			z.array(z.string().min(1).max(1000)).max(32),
		])
		.optional(),
	stream: z.literal(false).optional(),
	stream_options: inputStreamOptions.optional(),
	temperature: z.number().min(0.0).max(4).optional(),
	top_p: z.number().max(1).gt(0.0).optional(),
	tools: z.array(inputChatCompletionToolsParam).optional(),
	tool_choice: z
		.union([
			z.enum(['none', 'required', 'auto']),
			inputChatCompletionNamedToolChoiceParam,
		])
		.optional(),
	parallel_tool_calls: z.boolean().optional(),
	user: z.string().optional(),
	best_of: z.number().int().min(1).max(1).optional(),
	top_k: z.number().int().optional(),
	top_p_min: z.number().optional(),
	min_p: z.number().optional(),
	reasoning: z
		.union([
			z.looseObject({
				max_tokens: z.union([z.number().int().min(1), z.null()]).optional(),
			}),
			z.null(),
		])
		.optional(),
	reasoning_effort: z
		.union([
			z.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max']),
			z.null(),
		])
		.optional(),
	repetition_penalty: z.number().optional(),
	length_penalty: z.number().optional(),
	early_stopping: z.boolean().optional(),
	bad: z.union([z.string(), z.array(z.string())]).optional(),
	bad_token_ids: z.array(z.number().int()).optional(),
	stop_token_ids: z.array(z.number().int()).optional(),
	include_stop_str_in_output: z.boolean().optional(),
	ignore_eos: z.boolean().optional(),
	min_tokens: z.number().int().optional(),
	skip_special_tokens: z.boolean().optional(),
	spaces_between_special_tokens: z.boolean().optional(),
	truncate_prompt_tokens: z.number().int().min(1).optional(),
	echo: z.boolean().optional(),
	add_generation_prompt: z.boolean().optional(),
	add_special_tokens: z.boolean().optional(),
	documents: z.array(z.record(z.string(), z.string())).optional(),
	chat_template: z.string().optional(),
	chat_template_args: z.looseObject({}).optional(),
	disaggregated_params: inputDisaggregatedParams.optional(),
});
const outputFunctionCall = z.looseObject({
	name: z.string().optional(),
	arguments: z.string(),
});
const outputToolCall = z.looseObject({
	index: z.number().int(),
	id: z.string().optional(),
	type: z.literal('function').optional(),
	function: outputFunctionCall,
});
const outputCompletionMessage = z.looseObject({
	role: z.string(),
	content: z.string().nullish(),
	tool_calls: z.array(outputToolCall.partial({ index: true })).optional(),
});
const outputChatCompletionLogProb = z.looseObject({
	token: z.string(),
	logprob: z.number().optional(),
	bytes: z.array(z.number().int()).optional(),
});
const outputChatCompletionLogProbsContent = z.looseObject({
	token: z.string(),
	logprob: z.number().optional(),
	bytes: z.array(z.number().int()).optional(),
	top_logprobs: z.array(outputChatCompletionLogProb).optional(),
});
const outputChatCompletionLogProbs = z.looseObject({
	content: z.array(outputChatCompletionLogProbsContent).optional(),
});
const outputChatCompletionChoice = z.looseObject({
	index: z.number().int(),
	message: outputCompletionMessage,
	logprobs: outputChatCompletionLogProbs.nullish(),
	finish_reason: z.string().nullish(),
	stop_reason: z.union([z.number().int(), z.string()]).nullish(),
});
const outputCompletionTokensDetails = z.looseObject({
	accepted_prediction_tokens: z.number().int().optional(),
	audio_tokens: z.number().int().optional(),
	reasoning_tokens: z.number().int().optional(),
	rejected_prediction_tokens: z.number().int().optional(),
});
const outputPromptTokensDetails = z.looseObject({
	audio_tokens: z.number().int().optional(),
	cached_tokens: z.number().int().optional(),
});
const outputUsageInfo = z.looseObject({
	completion_tokens: z.number().int().optional(),
	prompt_tokens: z.number().int().optional(),
	total_tokens: z.number().int().optional(),
	completion_tokens_details: outputCompletionTokensDetails.optional(),
	prompt_tokens_details: outputPromptTokensDetails.optional(),
});
const outputChatCompletionResponse = z.looseObject({
	id: z.string().optional(),
	object: z.literal('chat.completion').optional(),
	created: z.number().int().optional(),
	model: z.string(),
	choices: z.array(outputChatCompletionChoice),
	usage: outputUsageInfo.optional(),
});
const inputInputMessage = z.looseObject({
	role: z.enum(['user', 'assistant', 'system', 'developer']),
	content: z.union([
		z.string(),
		z.array(
			z.looseObject({
				type: z.enum(['input_text', 'output_text']),
				text: z.string(),
			}),
		),
	]),
	type: z.enum(['message']).optional(),
});
const inputReasoningItem = z.looseObject({
	type: z.enum(['reasoning']),
	id: z.string(),
	summary: z.array(z.looseObject({})).optional(),
	content: z
		.array(
			z.looseObject({ type: z.enum(['reasoning_text']), text: z.string() }),
		)
		.optional(),
});
const inputFunctionCall = z.looseObject({
	type: z.enum(['function_call']),
	id: z.string().optional(),
	call_id: z.string(),
	name: z.string(),
	arguments: z.string(),
});
const inputFunctionCallOutput = z.looseObject({
	type: z.enum(['function_call_output']),
	call_id: z.string(),
	output: z.string(),
});
const inputTextBlock = z.strictObject({
	type: z.literal('text'),
	text: z.string(),
});
const inputToolUseBlock = z.strictObject({
	type: z.literal('tool_use'),
	id: z.string(),
	name: z.string(),
	input: z.looseObject({}),
});
const inputToolResultBlock = z.strictObject({
	type: z.literal('tool_result'),
	tool_use_id: z.string(),
	content: z.union([z.string(), z.array(inputTextBlock)]),
	is_error: z.boolean().optional(),
});
const inputInputMessageVariant = z.strictObject({
	role: z.enum(['user', 'assistant']),
	content: z.union([
		z.string(),
		z.array(z.union([inputTextBlock, inputToolUseBlock, inputToolResultBlock])),
	]),
});
const inputToolDefinition = z.strictObject({
	name: z.string(),
	description: z.string().optional(),
	input_schema: z.looseObject({}),
});
const inputToolChoice = z.union([
	z.looseObject({
		type: z.literal('auto'),
		disable_parallel_tool_use: z.boolean().optional(),
	}),
	z.looseObject({ type: z.literal('any') }),
	z.looseObject({ type: z.literal('tool'), name: z.string() }),
	z.looseObject({ type: z.literal('none') }),
]);
const inputMessagesRequest = z.strictObject({
	model: z.string(),
	messages: z.array(inputInputMessageVariant),
	max_tokens: z.number().int().min(1),
	system: z.union([z.string(), z.array(inputTextBlock)]).optional(),
	temperature: z.number().min(0).max(1).optional(),
	top_p: z.number().max(1).gt(0).optional(),
	top_k: z.number().int().min(0).optional(),
	stop_sequences: z.array(z.string()).optional(),
	stream: z.literal(false).optional(),
	tools: z.array(inputToolDefinition).optional(),
	tool_choice: inputToolChoice.optional(),
	metadata: z.looseObject({ user_id: z.string().optional() }).optional(),
});
const outputTextBlock = z.looseObject({
	type: z.literal('text'),
	text: z.string(),
});
const outputToolUseBlock = z.looseObject({
	type: z.literal('tool_use'),
	id: z.string(),
	name: z.string(),
	input: z.looseObject({}),
});
const outputUsage = z.looseObject({
	input_tokens: z.number().int().optional(),
	output_tokens: z.number().int().optional(),
	cache_read_input_tokens: z.number().int().optional(),
});
const outputMessagesResponse = z.looseObject({
	id: z.string(),
	type: z.literal('message'),
	role: z.literal('assistant'),
	content: z.array(z.union([outputTextBlock, outputToolUseBlock])),
	model: z.string(),
	stop_reason: z.string(),
	stop_sequence: z.string().nullable().optional(),
	usage: outputUsage,
});

const modelsListTeam = operation(
	z.object({
		teamId: pathSegment.pipe(z.string()),
		name: z.union([z.string(), z.null()]).optional(),
	}),
	outputModelsV1,
	(args) => ({
		method: 'GET',
		url: '/teams/{team_id}/models',
		path: { team_id: args.teamId },
		query: { name: args.name },
	}),
);
const deploymentsGetProduction = operation(
	z.object({ modelId: pathSegment.pipe(z.string()) }),
	outputDeploymentV1,
	(args) => ({
		method: 'GET',
		url: '/models/{model_id}/deployments/production',
		path: { model_id: args.modelId },
	}),
);
const deploymentsGetDevelopment = operation(
	z.object({ modelId: pathSegment.pipe(z.string()) }),
	outputDeploymentV1,
	(args) => ({
		method: 'GET',
		url: '/models/{model_id}/deployments/development',
		path: { model_id: args.modelId },
	}),
);
const replicasList = operation(
	z.object({
		modelId: pathSegment.pipe(z.string()),
		deploymentId: pathSegment.pipe(z.string()),
		cursor: z.union([z.string(), z.null()]).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		statuses: z.array(inputDeploymentReplicaStatusV1).optional(),
	}),
	outputDeploymentReplicasV1,
	(args) => ({
		method: 'GET',
		url: '/models/{model_id}/deployments/{deployment_id}/replicas',
		path: { model_id: args.modelId, deployment_id: args.deploymentId },
		query: { cursor: args.cursor, limit: args.limit, statuses: args.statuses },
	}),
);
const replicasGet = operation(
	z.object({
		modelId: pathSegment.pipe(z.string()),
		deploymentId: pathSegment.pipe(z.string()),
		replicaId: pathSegment.pipe(z.string()),
	}),
	outputDeploymentReplicaV1,
	(args) => ({
		method: 'GET',
		url: '/models/{model_id}/deployments/{deployment_id}/replicas/{replica_id}',
		path: {
			model_id: args.modelId,
			deployment_id: args.deploymentId,
			replica_id: args.replicaId,
		},
	}),
);
const deploymentsGetConfig = operation(
	z.object({
		modelId: pathSegment.pipe(z.string()),
		deploymentId: pathSegment.pipe(z.string()),
		outputFormat: inputDeploymentConfigOutputFormat.optional(),
	}),
	outputDeploymentConfigResponseV1,
	(args) => ({
		method: 'GET',
		url: '/models/{model_id}/deployments/{deployment_id}/config',
		path: { model_id: args.modelId, deployment_id: args.deploymentId },
		query: { output_format: args.outputFormat },
	}),
);
const regionsList = operation(z.object({}), outputRegionsV1, () => ({
	method: 'GET',
	url: '/regions',
}));
const modelApisGet = operation(
	z.object({
		modelApiName: pathSegment.pipe(z.string()),
		teamIds: z.array(z.string()).optional(),
	}),
	outputModelAPIV1,
	(args) => ({
		method: 'GET',
		url: '/model_apis/{model_api_name}',
		path: { model_api_name: args.modelApiName },
		query: { team_ids: args.teamIds },
	}),
);
const chainsList = operation(z.object({}), outputChainsV1, () => ({
	method: 'GET',
	url: '/chains',
}));
const chainsGet = operation(
	z.object({ chainId: pathSegment.pipe(z.string()) }),
	outputChainV1,
	(args) => ({
		method: 'GET',
		url: '/chains/{chain_id}',
		path: { chain_id: args.chainId },
	}),
);
const chainDeploymentsList = operation(
	z.object({ chainId: pathSegment.pipe(z.string()) }),
	outputChainDeploymentsV1,
	(args) => ({
		method: 'GET',
		url: '/chains/{chain_id}/deployments',
		path: { chain_id: args.chainId },
	}),
);
const chainDeploymentsGet = operation(
	z.object({
		chainId: pathSegment.pipe(z.string()),
		chainDeploymentId: pathSegment.pipe(z.string()),
	}),
	outputChainDeploymentV1,
	(args) => ({
		method: 'GET',
		url: '/chains/{chain_id}/deployments/{chain_deployment_id}',
		path: {
			chain_id: args.chainId,
			chain_deployment_id: args.chainDeploymentId,
		},
	}),
);
const deploymentsActivate = operation(
	z.object({
		modelId: pathSegment.pipe(z.string()),
		deploymentId: pathSegment.pipe(z.string()),
	}),
	outputActivateResponseV1,
	(args) => ({
		method: 'POST',
		url: '/models/{model_id}/deployments/{deployment_id}/activate',
		path: { model_id: args.modelId, deployment_id: args.deploymentId },
	}),
);
const deploymentsDeactivate = operation(
	z.object({
		modelId: pathSegment.pipe(z.string()),
		deploymentId: pathSegment.pipe(z.string()),
	}),
	outputDeactivateResponseV1,
	(args) => ({
		method: 'POST',
		url: '/models/{model_id}/deployments/{deployment_id}/deactivate',
		path: { model_id: args.modelId, deployment_id: args.deploymentId },
	}),
);
const modelsUpdate = operation(
	z.object({
		body: inputUpdateModelRequestV1,
		modelId: pathSegment.pipe(z.string()),
	}),
	outputModelV1,
	(args) => ({
		method: 'PATCH',
		url: '/models/{model_id}',
		path: { model_id: args.modelId },
		body: args.body,
		mediaType: 'application/json',
	}),
);
const modelsDelete = operation(
	z.object({ modelId: pathSegment.pipe(z.string()) }),
	outputModelTombstoneV1,
	(args) => ({
		method: 'DELETE',
		url: '/models/{model_id}',
		path: { model_id: args.modelId },
	}),
);
const deploymentsGetLogs = operation(
	z.object({
		deploymentId: pathSegment.pipe(z.string()),
		startEpochMillis: z.union([z.number().int(), z.null()]).optional(),
		endEpochMillis: z.union([z.number().int(), z.null()]).optional(),
		direction: z.union([inputSortOrderV1, z.null()]).optional(),
		limit: z.union([z.number().int().min(1).max(1000), z.null()]).optional(),
		minLevel: z.union([inputLogLevelV1, z.null()]).optional(),
	}),
	outputGetLogsResponseV1,
	(args) => ({
		method: 'GET',
		url: '/loops/deployments/{deployment_id}/logs',
		path: { deployment_id: args.deploymentId },
		query: {
			start_epoch_millis: args.startEpochMillis,
			end_epoch_millis: args.endEpochMillis,
			direction: args.direction,
			limit: args.limit,
			min_level: args.minLevel,
		},
	}),
);
const inferenceChatCompletions = operation(
	z.object({ body: inputChatCompletionRequest }),
	outputChatCompletionResponse,
	(args) => ({
		method: 'POST',
		url: '/v1/chat/completions',
		body: args.body,
		mediaType: 'application/json',
	}),
	'inference',
);
const inferenceResponses = operation(
	z.object({
		body: z.looseObject({
			model: z.string(),
			input: z.union([
				z.string(),
				z.array(
					z.union([
						inputInputMessage,
						inputReasoningItem,
						inputFunctionCall,
						inputFunctionCallOutput,
					]),
				),
			]),
			instructions: z.string().optional(),
			max_output_tokens: z.number().int().min(1).optional(),
			temperature: z.number().min(0).max(2).optional(),
			top_p: z.number().min(0).max(1).optional(),
			stream: z.literal(false).optional(),
			tools: z
				.array(
					z.looseObject({
						type: z.enum(['function']),
						name: z.string(),
						description: z.string().optional(),
						parameters: z.looseObject({}),
					}),
				)
				.optional(),
			tool_choice: z
				.union([
					z.enum(['auto', 'required', 'none']),
					z.looseObject({ type: z.enum(['function']), name: z.string() }),
				])
				.optional(),
			parallel_tool_calls: z.boolean().optional(),
			text: z
				.looseObject({
					format: z
						.union([
							z.looseObject({ type: z.enum(['text']) }),
							z.looseObject({
								type: z.enum(['json_schema']),
								name: z.string(),
								schema: z.looseObject({}),
								strict: z.boolean().optional(),
							}),
						])
						.optional(),
				})
				.optional(),
			reasoning: z
				.looseObject({
					effort: z.enum(['minimal', 'low', 'medium', 'high']).optional(),
				})
				.optional(),
			metadata: z.record(z.string(), z.string()).optional(),
			truncation: z.enum(['auto', 'disabled']).optional(),
		}),
	}),
	z.looseObject({
		id: z.string(),
		object: z.string(),
		created_at: z.number().int(),
		completed_at: z.number().int().nullable().optional(),
		status: z.string(),
		model: z.string(),
		output: z.array(
			z.union([
				z.looseObject({
					type: z.string(),
					id: z.string(),
					status: z.string().optional(),
					role: z.string(),
					content: z.array(
						z.looseObject({
							type: z.string(),
							text: z.string(),
							annotations: z.array(z.looseObject({})).optional(),
						}),
					),
				}),
				z.looseObject({
					type: z.string(),
					id: z.string(),
					summary: z.array(z.looseObject({})).optional(),
					content: z
						.array(z.looseObject({ type: z.string(), text: z.string() }))
						.optional(),
				}),
				z.looseObject({
					type: z.string(),
					id: z.string(),
					call_id: z.string(),
					name: z.string(),
					arguments: z.string(),
				}),
			]),
		),
		usage: z
			.looseObject({
				input_tokens: z.number().int().optional(),
				input_tokens_details: z
					.looseObject({
						cached_tokens: z.number().int().optional(),
						cache_write_tokens: z.number().int().optional(),
					})
					.optional(),
				output_tokens: z.number().int().optional(),
				output_tokens_details: z
					.looseObject({ reasoning_tokens: z.number().int().optional() })
					.optional(),
				total_tokens: z.number().int().optional(),
			})
			.nullable()
			.optional(),
		incomplete_details: z
			.looseObject({ reason: z.string().optional() })
			.nullable()
			.optional(),
		error: z.looseObject({}).nullable().optional(),
		metadata: z.record(z.string(), z.string()).optional(),
		instructions: z.string().nullable().optional(),
		max_output_tokens: z.number().int().nullable().optional(),
		parallel_tool_calls: z.boolean().optional(),
		temperature: z.number().optional(),
		top_p: z.number().optional(),
		tool_choice: z.string().optional(),
		tools: z.array(z.looseObject({})).optional(),
		truncation: z.string().optional(),
		service_tier: z.string().optional(),
		text: z.looseObject({}).optional(),
		reasoning: z.looseObject({}).nullable().optional(),
	}),
	(args) => ({
		method: 'POST',
		url: '/v1/responses',
		body: args.body,
		mediaType: 'application/json',
	}),
	'inference',
);
const inferenceMessages = operation(
	z.object({ body: inputMessagesRequest }),
	outputMessagesResponse,
	(args) => ({
		method: 'POST',
		url: '/v1/messages',
		body: args.body,
		mediaType: 'application/json',
	}),
	'inference',
);

export const additionalEndpoints = {
	models: {
		listTeam: modelsListTeam.execute,
		update: modelsUpdate.execute,
		delete: modelsDelete.execute,
	},
	deployments: {
		getProduction: deploymentsGetProduction.execute,
		getDevelopment: deploymentsGetDevelopment.execute,
		getConfig: deploymentsGetConfig.execute,
		activate: deploymentsActivate.execute,
		deactivate: deploymentsDeactivate.execute,
		getLogs: deploymentsGetLogs.execute,
	},
	replicas: { list: replicasList.execute, get: replicasGet.execute },
	regions: { list: regionsList.execute },
	modelApis: { get: modelApisGet.execute },
	chains: { list: chainsList.execute, get: chainsGet.execute },
	chainDeployments: {
		list: chainDeploymentsList.execute,
		get: chainDeploymentsGet.execute,
	},
	inference: {
		chatCompletions: inferenceChatCompletions.execute,
		responses: inferenceResponses.execute,
		messages: inferenceMessages.execute,
	},
} as const;
export const additionalSchemas = {
	'models.listTeam': {
		input: modelsListTeam.input,
		output: modelsListTeam.output,
	},
	'deployments.getProduction': {
		input: deploymentsGetProduction.input,
		output: deploymentsGetProduction.output,
	},
	'deployments.getDevelopment': {
		input: deploymentsGetDevelopment.input,
		output: deploymentsGetDevelopment.output,
	},
	'replicas.list': { input: replicasList.input, output: replicasList.output },
	'replicas.get': { input: replicasGet.input, output: replicasGet.output },
	'deployments.getConfig': {
		input: deploymentsGetConfig.input,
		output: deploymentsGetConfig.output,
	},
	'regions.list': { input: regionsList.input, output: regionsList.output },
	'modelApis.get': { input: modelApisGet.input, output: modelApisGet.output },
	'chains.list': { input: chainsList.input, output: chainsList.output },
	'chains.get': { input: chainsGet.input, output: chainsGet.output },
	'chainDeployments.list': {
		input: chainDeploymentsList.input,
		output: chainDeploymentsList.output,
	},
	'chainDeployments.get': {
		input: chainDeploymentsGet.input,
		output: chainDeploymentsGet.output,
	},
	'deployments.activate': {
		input: deploymentsActivate.input,
		output: deploymentsActivate.output,
	},
	'deployments.deactivate': {
		input: deploymentsDeactivate.input,
		output: deploymentsDeactivate.output,
	},
	'models.update': { input: modelsUpdate.input, output: modelsUpdate.output },
	'models.delete': { input: modelsDelete.input, output: modelsDelete.output },
	'deployments.getLogs': {
		input: deploymentsGetLogs.input,
		output: deploymentsGetLogs.output,
	},
	'inference.chatCompletions': {
		input: inferenceChatCompletions.input,
		output: inferenceChatCompletions.output,
	},
	'inference.responses': {
		input: inferenceResponses.input,
		output: inferenceResponses.output,
	},
	'inference.messages': {
		input: inferenceMessages.input,
		output: inferenceMessages.output,
	},
} as const;
export const additionalMeta = {
	'models.listTeam': { riskLevel: 'read', description: 'Gets all models' },
	'deployments.getProduction': {
		riskLevel: 'read',
		description: "Gets a model's production deployment",
	},
	'deployments.getDevelopment': {
		riskLevel: 'read',
		description: "Gets a model's development deployment",
	},
	'replicas.list': {
		riskLevel: 'read',
		description: 'Lists replicas for a deployment',
	},
	'replicas.get': {
		riskLevel: 'read',
		description: 'Gets a replica in a deployment',
	},
	'deployments.getConfig': {
		riskLevel: 'read',
		description: "Gets a deployment's config",
	},
	'regions.list': {
		riskLevel: 'read',
		description: 'Lists regions available to the organization',
	},
	'modelApis.get': { riskLevel: 'read', description: 'Gets a Model API' },
	'chains.list': { riskLevel: 'read', description: 'Gets all chains' },
	'chains.get': { riskLevel: 'read', description: 'Gets a chain by ID' },
	'chainDeployments.list': {
		riskLevel: 'read',
		description: 'Gets all chain deployments',
	},
	'chainDeployments.get': {
		riskLevel: 'read',
		description: 'Gets a chain deployment by ID',
	},
	'deployments.activate': {
		riskLevel: 'destructive',
		description: 'Activates a deployment',
	},
	'deployments.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivates a deployment',
	},
	'models.update': { riskLevel: 'write', description: 'Updates a model by ID' },
	'models.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a model by ID',
	},
	'deployments.getLogs': {
		riskLevel: 'read',
		description: 'Gets logs for a Loops trainer deployment',
	},
	'inference.chatCompletions': {
		riskLevel: 'destructive',
		description: 'Create a chat completion',
	},
	'inference.responses': {
		riskLevel: 'destructive',
		description: 'Create a response',
	},
	'inference.messages': {
		riskLevel: 'destructive',
		description: 'Create a message',
	},
} as const;
