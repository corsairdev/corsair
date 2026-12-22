// Contracts from https://docs.together.ai/openapi.yaml
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

import { FileInputSchema, FileOutputSchema } from 'corsair/http';

const inlineFile = z.strictObject({
	fileName: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[^\r\n/\\]+$/),
	contentType: z.string().regex(/^[\w.+-]+\/[\w.+-]+$/),
	contentBase64: z
		.string()
		.min(4)
		.max(32 * 1024 * 1024)
		.base64(),
});
const binaryFile = z.union([inlineFile, FileInputSchema]);
const download = FileOutputSchema;

// The provider leaves nested values open, so the schema preserves fields with no documented type.
const rollout = z
	.strictObject({
		sourceDeploymentId: z.string().min(1),
		targetDeploymentId: z.string().min(1),
		canary: z
			.strictObject({
				steps: z
					.array(
						z.strictObject({
							traffic: z.number().int(),
							replicas: z.number().int().optional(),
						}),
					)
					.optional(),
				stepInterval: z.string().min(1).optional(),
			})
			.optional(),
		blueGreen: z.record(z.string(), z.unknown()).optional(),
		rolling: z.record(z.string(), z.unknown()).optional(),
		metrics: z
			.array(
				z
					.strictObject({
						name: z.enum([
							'inflight_requests',
							'router_error_rate',
							'router_latency',
						]),
						stat: z
							.enum(['METRIC_STAT_TYPE_AVG', 'METRIC_STAT_TYPE_PERCENTILE'])
							.optional(),
						percentile: z.number().int().optional(),
						thresholdCheck: z
							.strictObject({
								value: z.number().optional(),
								operator: z.enum([
									'THRESHOLD_OPERATOR_GT',
									'THRESHOLD_OPERATOR_GTE',
									'THRESHOLD_OPERATOR_LT',
									'THRESHOLD_OPERATOR_LTE',
								]),
							})
							.optional(),
						regressionCheck: z
							.strictObject({
								maxRegressionPercent: z.number().optional(),
								direction: z.enum([
									'REGRESSION_DIRECTION_HIGHER_IS_WORSE',
									'REGRESSION_DIRECTION_LOWER_IS_WORSE',
								]),
							})
							.optional(),
						window: z.string().min(1).optional(),
					})
					.refine(
						(v) => Boolean(v.thresholdCheck) !== Boolean(v.regressionCheck),
						'Select exactly one metric check',
					),
			)
			.optional(),
		finalSourceReplicas: z.number().int().optional(),
		finalTargetReplicas: z.number().int().optional(),
		maxSurge: z.number().int().min(1).max(1000).optional(),
		maxUnavailable: z.number().int().min(0).max(1000).optional(),
	})
	.refine(
		(v) =>
			[v.canary, v.blueGreen, v.rolling].filter((s) => s !== undefined)
				.length === 1,
		'Choose exactly one rollout strategy',
	);
const audioSource = z.union([
	inlineFile.extend({
		contentBase64: z
			.string()
			.min(4)
			.max(106666668)
			.base64()
			.refine((v) => Buffer.byteLength(v, 'base64') <= 80000000),
	}),
	FileInputSchema,
]);

export const togetheraiEndpointInputSchemas = {
	'projects.listEndpoints': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'projects.getEndpoint': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listRollouts': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		filter: z
			.enum(['ROLLOUT_FILTER_ACTIVE', 'ROLLOUT_FILTER_TERMINAL'])
			.optional(),
	}),
	'projects.getRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listAbExperiments': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.getAbExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listShadowExperiments': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		includeTargets: z.boolean().optional(),
	}),
	'projects.getShadowExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listTargets': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		experimentId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.getTarget': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		experimentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.getEndpointAnalytics': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.string().min(1).optional(),
		startTime: z.string().min(1).optional(),
		endTime: z.string().min(1).optional(),
		includeTimeSeries: z.boolean().optional(),
		granularity: z.string().min(1).optional(),
	}),
	'projects.listEndpointEvents': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		types: z.array(z.string().min(1)).optional(),
		minLevel: z
			.enum(['LEVEL_DEBUG', 'LEVEL_INFO', 'LEVEL_WARN', 'LEVEL_ERROR'])
			.optional(),
		since: z.string().min(1).optional(),
		until: z.string().min(1).optional(),
		deploymentIds: z.array(z.string().min(1)).optional(),
		sourceKinds: z
			.array(z.enum(['SOURCE_KIND_ENDPOINT', 'SOURCE_KIND_DEPLOYMENT']))
			.optional(),
		subjectId: z.string().min(1).optional(),
	}),
	'projects.listModels': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		visibility: z
			.enum(['VISIBILITY_PRIVATE', 'VISIBILITY_INTERNAL'])
			.optional(),
		organizationId: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'projects.getModel': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listPlacementProfiles': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.getPlacementProfile': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listModelRevisions': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.getRevisionByModelType': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		revisionId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'public.listEndpoints': z.strictObject({
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'public.listInferenceInstanceTypes': z.strictObject({}),
	'public.getInferenceInstanceType': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'supportedModels.list': z.strictObject({
		modality: z
			.enum([
				'MODALITY_TEXT',
				'MODALITY_IMAGE',
				'MODALITY_AUDIO',
				'MODALITY_VIDEO',
			])
			.optional(),
		product: z
			.enum(['PRODUCT_SERVERLESS', 'PRODUCT_DEDICATED', 'PRODUCT_FINE_TUNING'])
			.optional(),
		search: z.string().min(1).optional(),
		adapterMode: z
			.enum([
				'ADAPTER_MODE_FIXED',
				'ADAPTER_MODE_DYNAMIC',
				'ADAPTER_MODE_DISABLED',
			])
			.optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'supportedModels.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'voices.list': z.strictObject({}),
	'videos.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'videos.create': z.strictObject({
		body: z
			.strictObject({
				model: z.string().min(1),
				prompt: z.string().min(1).optional(),
				height: z.number().int().optional(),
				width: z.number().int().optional(),
				resolution: z.string().min(1).optional(),
				ratio: z.string().min(1).optional(),
				seconds: z.string().min(1).optional(),
				fps: z.number().int().optional(),
				steps: z.number().int().min(10).max(50).optional(),
				seed: z.number().int().optional(),
				guidance_scale: z.number().int().optional(),
				output_format: z.enum(['MP4', 'WEBM']).optional(),
				output_quality: z.number().int().optional(),
				negative_prompt: z.string().min(1).optional(),
				generate_audio: z.boolean().optional(),
				media: z
					.strictObject({
						frame_images: z
							.array(
								z.strictObject({
									input_image: z.string().min(1),
									frame: z
										.union([z.number(), z.enum(['first', 'last'])])
										.optional(),
								}),
							)
							.optional(),
						frame_videos: z
							.array(z.strictObject({ video: z.string().min(1) }))
							.optional(),
						reference_images: z.array(z.string().min(1)).optional(),
						reference_videos: z
							.array(z.strictObject({ video: z.string().min(1) }))
							.optional(),
						source_video: z
							.union([
								z.string().min(1),
								z.strictObject({ video: z.string().min(1) }),
							])
							.optional(),
						audio_inputs: z
							.array(
								z.union([
									z.string().min(1),
									z.strictObject({ audio: z.string().min(1) }),
								]),
							)
							.optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'chat.complete': z.strictObject({
		body: z.looseObject({
			model: z.string().min(1),
			messages: z
				.array(
					z.union([
						z.looseObject({
							role: z.literal('assistant'),
							content: z.string().nullish(),
							tool_calls: z.array(z.record(z.string(), z.unknown())).min(1),
						}),
						z.looseObject({
							role: z.enum([
								'system',
								'user',
								'assistant',
								'tool',
								'developer',
							]),
							content: z.union([
								z.string(),
								z.array(z.record(z.string(), z.unknown())),
							]),
						}),
					]),
				)
				.min(1),
			max_tokens: z.number().int().positive().optional(),
			temperature: z.number().nonnegative().optional(),
			stop: z.array(z.string()).optional(),
			top_p: z.number().optional(),
			top_k: z.number().int().optional(),
			context_length_exceeded_behavior: z
				.enum(['truncate', 'error'])
				.optional(),
			repetition_penalty: z.number().optional(),
			logprobs: z.number().int().min(0).max(20).optional(),
			echo: z.boolean().optional(),
			n: z.number().int().min(1).max(128).optional(),
			min_p: z.number().optional(),
			presence_penalty: z.number().optional(),
			frequency_penalty: z.number().optional(),
			logit_bias: z.record(z.string(), z.number()).optional(),
			seed: z.number().int().optional(),
			function_call: z
				.union([z.string(), z.looseObject({ name: z.string() })])
				.optional(),
			response_format: z
				.looseObject({
					type: z.enum(['text', 'json_object', 'json_schema']),
					json_schema: z.record(z.string(), z.unknown()).optional(),
				})
				.optional(),
			tools: z
				.array(
					z.looseObject({
						type: z.literal('function'),
						function: z.looseObject({
							name: z.string(),
							description: z.string().optional(),
							parameters: z.record(z.string(), z.unknown()).optional(),
						}),
					}),
				)
				.optional(),
			tool_choice: z
				.union([z.string(), z.record(z.string(), z.unknown())])
				.optional(),
			compliance: z.literal('hipaa').optional(),
			chat_template_kwargs: z.record(z.string(), z.unknown()).optional(),
			safety_model: z.string().optional(),
			reasoning_effort: z.enum(['low', 'medium', 'high']).optional(),
			reasoning: z.looseObject({ enabled: z.boolean().optional() }).optional(),
			stream: z.literal(false).optional(),
		}),
	}),
	'responses.create': z.strictObject({
		body: z.looseObject({
			model: z.string().min(1),
			input: z.union([z.string(), z.array(z.record(z.string(), z.unknown()))]),
			stream: z.literal(false).optional(),
		}),
	}),
	'completions.create': z.strictObject({
		body: z
			.strictObject({
				prompt: z.string().min(1),
				model: z.union([
					z.enum([
						'meta-llama/Llama-2-70b-hf',
						'mistralai/Mistral-7B-v0.1',
						'mistralai/Mixtral-8x7B-v0.1',
						'Meta-Llama/Llama-Guard-7b',
					]),
					z.string().min(1),
				]),
				max_tokens: z.number().int().optional(),
				stop: z.array(z.string().min(1)).optional(),
				temperature: z.number().optional(),
				top_p: z.number().optional(),
				top_k: z.number().int().optional(),
				repetition_penalty: z.number().optional(),
				stream: z.literal(false).optional(),
				logprobs: z.number().int().min(0).max(20).optional(),
				echo: z.boolean().optional(),
				n: z.number().int().min(1).max(128).optional(),
				safety_model: z
					.union([z.enum(['Meta-Llama/Llama-Guard-7b']), z.string().min(1)])
					.optional(),
				min_p: z.number().optional(),
				presence_penalty: z.number().optional(),
				frequency_penalty: z.number().optional(),
				logit_bias: z.record(z.string(), z.unknown()).optional(),
				seed: z.number().int().optional(),
			})
			.optional(),
	}),
	'embeddings.create': z.strictObject({
		body: z
			.strictObject({
				model: z.union([
					z.enum([
						'WhereIsAI/UAE-Large-V1',
						'BAAI/bge-large-en-v1.5',
						'BAAI/bge-base-en-v1.5',
						'togethercomputer/m2-bert-80M-8k-retrieval',
					]),
					z.string().min(1),
				]),
				input: z.union([z.string().min(1), z.array(z.string().min(1))]),
			})
			.optional(),
	}),
	'images.create': z.strictObject({
		body: z.strictObject({
			prompt: z.string().min(1),
			model: z.union([
				z.enum([
					'black-forest-labs/FLUX.1-schnell-Free',
					'black-forest-labs/FLUX.1-schnell',
					'black-forest-labs/FLUX.1.1-pro',
				]),
				z.string().min(1),
			]),
			steps: z.number().int().optional(),
			image_url: z.string().min(1).optional(),
			seed: z.number().int().optional(),
			n: z.number().int().optional(),
			height: z.number().int().optional(),
			width: z.number().int().optional(),
			negative_prompt: z.string().min(1).optional(),
			response_format: z.enum(['base64', 'url']).optional(),
			guidance_scale: z.number().optional(),
			output_format: z.enum(['jpeg', 'png']).optional(),
			image_loras: z
				.array(z.strictObject({ path: z.string().min(1), scale: z.number() }))
				.optional(),
			reference_images: z.array(z.string().min(1)).optional(),
			disable_safety_checker: z.boolean().optional(),
		}),
	}),
	'files.list': z.strictObject({}),
	'files.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'files.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.list': z.strictObject({}),
	'fineTunes.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.listJobEvents': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.listCheckpoints': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.cancelJob': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.getMetrics': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		global_step_from: z.number().int().optional(),
		global_step_to: z.number().int().optional(),
		logged_at_from: z.string().min(1).optional(),
		logged_at_to: z.string().min(1).optional(),
		resolution: z.number().int().optional(),
	}),
	'fineTunes.listSupportedModels': z.strictObject({}),
	'fineTunes.getModelLimits': z.strictObject({ model_name: z.string().min(1) }),
	'shaping.listJobs': z.strictObject({}),
	'shaping.getJob': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'shaping.getEvents': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rerank.rank': z.strictObject({
		body: z
			.strictObject({
				model: z.union([
					z.enum(['Salesforce/Llama-Rank-v1']),
					z.string().min(1),
				]),
				query: z.string().min(1),
				documents: z.union([
					z.array(z.record(z.string(), z.unknown())),
					z.array(z.string().min(1)),
				]),
				top_n: z.number().int().optional(),
				return_documents: z.boolean().optional(),
				rank_fields: z.array(z.string().min(1)).optional(),
			})
			.optional(),
	}),
	'compute.listClusters': z.strictObject({
		projectId: z.string().min(1).optional(),
	}),
	'compute.getCluster': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.checkCapacity': z.strictObject({
		project_id: z.string().min(1),
		region: z.string().min(1).optional(),
		instance_type: z.string().min(1).optional(),
		num_gpus: z.number().int().optional(),
		shared_volume_size_gib: z.number().int().optional(),
		capacity_pool_id: z.string().min(1).optional(),
		provision_at: z.string().min(1).optional(),
		decommission_at: z.string().min(1).optional(),
		duration_days: z.number().int().optional(),
		instance_cluster_id: z.string().min(1).optional(),
	}),
	'compute.listRegions': z.strictObject({}),
	'compute.listVolumes': z.strictObject({
		projectId: z.string().min(1).optional(),
	}),
	'compute.getVolume': z.strictObject({
		volume_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'batches.list': z.strictObject({}),
	'batches.create': z.strictObject({
		body: z.strictObject({
			endpoint: z.enum([
				'/v1/chat/completions',
				'/v1/audio/transcriptions',
				'/v1/audio/translations',
			]),
			input_file_id: z.string().min(1),
			completion_window: z.string().min(1).optional(),
			priority: z.number().int().optional(),
			model_id: z.string().min(1).optional(),
		}),
	}),
	'batches.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'batches.cancel': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'queue.getMetrics': z.strictObject({ model: z.string().min(1) }),
	'queue.getJobStatus': z.strictObject({
		request_id: z.string().min(1),
		model: z.string().min(1),
	}),
	'rl.listModelResources': z.strictObject({
		status: z
			.array(
				z.enum([
					'MODEL_RESOURCES_STATUS_PENDING',
					'MODEL_RESOURCES_STATUS_CREATING',
					'MODEL_RESOURCES_STATUS_READY',
					'MODEL_RESOURCES_STATUS_ERROR',
					'MODEL_RESOURCES_STATUS_STOPPED',
					'MODEL_RESOURCES_STATUS_STOPPING',
				]),
			)
			.optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		created_by: z.string().min(1).optional(),
	}),
	'rl.getModelResources': z.strictObject({
		model_resources_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.listTrainingSessions': z.strictObject({
		status: z
			.array(
				z.enum([
					'TRAINING_SESSION_STATUS_CREATING',
					'TRAINING_SESSION_STATUS_RUNNING',
					'TRAINING_SESSION_STATUS_STOPPED',
					'TRAINING_SESSION_STATUS_STOPPING',
					'TRAINING_SESSION_STATUS_ERROR',
					'TRAINING_SESSION_STATUS_EXPIRED',
				]),
			)
			.optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		model_resources_id: z.string().min(1).optional(),
		created_by: z.string().min(1).optional(),
		order_by: z
			.enum([
				'created_at',
				'created_at asc',
				'created_at desc',
				'updated_at',
				'updated_at asc',
				'updated_at desc',
			])
			.optional(),
	}),
	'rl.listSupportedModels': z.strictObject({}),
	'rl.getTrainingSession': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.listCheckpoints': z.strictObject({
		session_id: z.string().min(1).optional(),
		base_model: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		type: z
			.enum(['CHECKPOINT_TYPE_TRAINING', 'CHECKPOINT_TYPE_INFERENCE'])
			.optional(),
	}),
	'rl.getCheckpoint': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.listAddons': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.getAddon': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		addon_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.listPassiveHealthCheckAlerts': z.strictObject({
		intent_id: z.string().min(1).optional(),
		instance_id: z.string().min(1).optional(),
		cluster_id: z.string().min(1).optional(),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		status: z
			.enum([
				'PHC_ALERT_STATUS_FIRING',
				'PHC_ALERT_STATUS_RESOLVED',
				'PHC_ALERT_STATUS_ALL',
			])
			.optional(),
		severity_filter: z
			.array(
				z.enum([
					'PHC_SEVERITY_INFO',
					'PHC_SEVERITY_WARNING',
					'PHC_SEVERITY_CRITICAL',
				]),
			)
			.optional(),
		order_by: z
			.enum([
				'PHC_ALERT_ORDER_STARTED_AT_ASC',
				'PHC_ALERT_ORDER_STARTED_AT_DESC',
			])
			.optional(),
	}),
	'projects.list': z.strictObject({
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'account.getIdentity': z.strictObject({}),
	'organizations.listEndpoints': z.strictObject({
		organizationId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'organizations.listModels': z.strictObject({
		organizationId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'organizations.getModel': z.strictObject({
		organizationId: z.union([pathId, z.number().int().nonnegative()]),
		modelId: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.createEndpoint': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			visibility: z
				.enum(['VISIBILITY_PRIVATE', 'VISIBILITY_INTERNAL'])
				.optional(),
			ipAllowlist: z
				.strictObject({ cidrs: z.array(z.string().min(1)) })
				.optional(),
		}),
	}),
	'projects.updateEndpoint': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1).optional(),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			etag: z.string().min(1).optional(),
			trafficSplit: z
				.array(
					z.strictObject({
						deploymentId: z.string().min(1),
						weight: z.number(),
					}),
				)
				.optional(),
			visibility: z
				.enum(['VISIBILITY_PRIVATE', 'VISIBILITY_INTERNAL'])
				.optional(),
			ipAllowlist: z
				.strictObject({ cidrs: z.array(z.string().min(1)) })
				.optional(),
		}),
	}),
	'projects.deleteEndpoint': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.listDeployments': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'projects.createDeployment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		validateOnly: z.boolean().optional(),
		body: z.strictObject({
			name: z.string().min(1),
			modelId: z.string().min(1).optional(),
			modelRevisionId: z.string().min(1).optional(),
			configId: z.string().min(1).optional(),
			model: z.string().min(1).optional(),
			autoscaling: z.strictObject({
				minReplicas: z.number().int().optional(),
				maxReplicas: z.number().int().optional(),
				scaleDownWindow: z.string().min(1).optional(),
				scaleUpWindow: z.string().min(1).optional(),
				scaleToZeroWindow: z.string().min(1).optional(),
				scalingMetrics: z
					.array(
						z.strictObject({
							name: z.enum([
								'active_sessions',
								'cache_hit_rate',
								'decoding_speed',
								'e2e_latency',
								'gpu_utilization',
								'inflight_requests',
								'throughput_per_replica',
								'token_utilization',
								'ttft',
							]),
							type: z.enum([
								'METRIC_TARGET_TYPE_VALUE',
								'METRIC_TARGET_TYPE_UTILIZATION',
								'METRIC_TARGET_TYPE_AVERAGE_VALUE',
							]),
							target: z.number(),
							percentile: z.string().min(1).optional(),
						}),
					)
					.optional(),
				scaleUp: z
					.strictObject({
						policies: z
							.array(
								z.strictObject({
									type: z.unknown(),
									value: z.unknown(),
									periodSeconds: z.unknown(),
								}),
							)
							.optional(),
						selectPolicy: z
							.enum([
								'SCALING_POLICY_SELECT_MAX',
								'SCALING_POLICY_SELECT_MIN',
								'SCALING_POLICY_SELECT_DISABLED',
							])
							.optional(),
					})
					.optional(),
				scaleDown: z
					.strictObject({
						policies: z
							.array(
								z.strictObject({
									type: z.unknown(),
									value: z.unknown(),
									periodSeconds: z.unknown(),
								}),
							)
							.optional(),
						selectPolicy: z
							.enum([
								'SCALING_POLICY_SELECT_MAX',
								'SCALING_POLICY_SELECT_MIN',
								'SCALING_POLICY_SELECT_DISABLED',
							])
							.optional(),
					})
					.optional(),
			}),
			config: z.string().min(1).optional(),
			inactiveTimeout: z.number().int().optional(),
			maxConcurrentRequestsPerReplica: z.string().min(1).optional(),
			placement: z
				.union([
					z.strictObject({
						inline: z.strictObject({
							regions: z.array(z.unknown()).optional(),
							constraint: z
								.enum(['ENFORCEMENT_REQUIRED', 'ENFORCEMENT_PREFERRED'])
								.optional(),
							compliancePolicy: z.unknown().optional(),
						}),
					}),
					z.strictObject({ profile: z.string().min(1) }),
				])
				.optional(),
		}),
	}),
	'projects.updateDeployment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1).optional(),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			autoscaling: z
				.strictObject({
					minReplicas: z.number().int().optional(),
					maxReplicas: z.number().int().optional(),
					scaleDownWindow: z.string().min(1).optional(),
					scaleUpWindow: z.string().min(1).optional(),
					scaleToZeroWindow: z.string().min(1).optional(),
					scalingMetrics: z
						.array(
							z.strictObject({
								name: z.enum([
									'active_sessions',
									'cache_hit_rate',
									'decoding_speed',
									'e2e_latency',
									'gpu_utilization',
									'inflight_requests',
									'throughput_per_replica',
									'token_utilization',
									'ttft',
								]),
								type: z.enum([
									'METRIC_TARGET_TYPE_VALUE',
									'METRIC_TARGET_TYPE_UTILIZATION',
									'METRIC_TARGET_TYPE_AVERAGE_VALUE',
								]),
								target: z.number(),
								percentile: z.string().min(1).optional(),
							}),
						)
						.optional(),
					scaleUp: z
						.strictObject({
							policies: z
								.array(
									z.strictObject({
										type: z.unknown(),
										value: z.unknown(),
										periodSeconds: z.unknown(),
									}),
								)
								.optional(),
							selectPolicy: z
								.enum([
									'SCALING_POLICY_SELECT_MAX',
									'SCALING_POLICY_SELECT_MIN',
									'SCALING_POLICY_SELECT_DISABLED',
								])
								.optional(),
						})
						.optional(),
					scaleDown: z
						.strictObject({
							policies: z
								.array(
									z.strictObject({
										type: z.unknown(),
										value: z.unknown(),
										periodSeconds: z.unknown(),
									}),
								)
								.optional(),
							selectPolicy: z
								.enum([
									'SCALING_POLICY_SELECT_MAX',
									'SCALING_POLICY_SELECT_MIN',
									'SCALING_POLICY_SELECT_DISABLED',
								])
								.optional(),
						})
						.optional(),
				})
				.optional(),
			inactiveTimeout: z.number().int().optional(),
			maxConcurrentRequestsPerReplica: z.string().min(1).optional(),
			etag: z.string().min(1).optional(),
		}),
	}),
	'projects.getDeployment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.deleteDeployment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.listAdapters': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.addAdapter': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			adapterModelId: z.string().min(1),
			adapterRevisionId: z.string().min(1).optional(),
			force: z.boolean().optional(),
		}),
	}),
	'projects.getAdapter': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.removeAdapter': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1),
	}),
	'projects.updateAdapter': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		deploymentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			adapterRevisionId: z.string().min(1),
			etag: z.string().min(1),
		}),
	}),
	'projects.createRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		body: rollout,
	}),
	'projects.previewRolloutDefaults': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		body: rollout,
	}),
	'projects.deleteRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.startRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.pauseRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			etag: z.string().min(1).optional(),
			reason: z.string().min(1).optional(),
		}),
	}),
	'projects.resumeRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ etag: z.string().min(1).optional() }),
	}),
	'projects.cancelRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			reason: z.string().min(1),
			etag: z.string().min(1).optional(),
			disposition: z
				.enum(['CANCEL_DISPOSITION_FREEZE', 'CANCEL_DISPOSITION_REVERT'])
				.optional(),
		}),
	}),
	'projects.promoteRollout': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ etag: z.string().min(1).optional() }),
	}),
	'projects.createAbExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			description: z.string().min(1).optional(),
			members: z.array(
				z.strictObject({
					deploymentId: z.string().min(1),
					role: z.enum([
						'AB_EXPERIMENT_MEMBER_ROLE_CONTROL',
						'AB_EXPERIMENT_MEMBER_ROLE_VARIANT',
					]),
					percent: z.number().int(),
				}),
			),
		}),
	}),
	'projects.updateAbExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1).optional(),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			members: z
				.array(
					z.strictObject({
						deploymentId: z.string().min(1),
						role: z.enum([
							'AB_EXPERIMENT_MEMBER_ROLE_CONTROL',
							'AB_EXPERIMENT_MEMBER_ROLE_VARIANT',
						]),
						percent: z.number().int(),
					}),
				)
				.optional(),
			etag: z.string().min(1).optional(),
		}),
	}),
	'projects.deleteAbExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.createShadowExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			source: z.strictObject({
				endpoint: z.strictObject({
					sampling: z.union([
						z.unknown(),
						z.unknown(),
						z.unknown(),
						z.unknown(),
					]),
				}),
			}),
			targets: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						targetDeploymentId: z.string().min(1),
						description: z.string().min(1).optional(),
					}),
				)
				.optional(),
		}),
	}),
	'projects.updateShadowExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1),
		body: z.strictObject({
			description: z.string().min(1).optional(),
			source: z
				.strictObject({
					endpoint: z.strictObject({
						sampling: z.union([
							z.unknown(),
							z.unknown(),
							z.unknown(),
							z.unknown(),
						]),
					}),
				})
				.optional(),
			etag: z.string().min(1).optional(),
		}),
	}),
	'projects.deleteShadowExperiment': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.createTarget': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		experimentId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			targetDeploymentId: z.string().min(1),
			description: z.string().min(1).optional(),
		}),
	}),
	'projects.updateTarget': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		experimentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			targetDeploymentId: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			etag: z.string().min(1).optional(),
		}),
	}),
	'projects.deleteTarget': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		endpointId: z.union([pathId, z.number().int().nonnegative()]),
		experimentId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		etag: z.string().min(1).optional(),
	}),
	'projects.createModel': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			type: z.string().min(1),
			description: z.string().min(1).optional(),
			baseModelId: z.string().min(1),
		}),
	}),
	'projects.deleteModel': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.updateModel': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		updateMask: z.string().min(1).optional(),
		body: z.strictObject({
			name: z.string().min(1).optional(),
			description: z.string().min(1).optional(),
			visibility: z
				.enum(['VISIBILITY_PRIVATE', 'VISIBILITY_INTERNAL'])
				.optional(),
		}),
	}),
	'projects.listModelFiles': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		revisionId: z.string().min(1).optional(),
	}),
	'projects.listRemoteModelUploads': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.createRemoteModelUpload': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			modelId: z.string().min(1),
			remoteUrl: z.string().min(1),
			token: z.string().min(1).optional(),
		}),
	}),
	'projects.getRemoteModelUpload': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'projects.listRemoteModelUploadEvents': z.strictObject({
		projectId: z.union([pathId, z.number().int().nonnegative()]),
		id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'deployments.listVolumes': z.strictObject({}),
	'deployments.createVolume': z.strictObject({
		body: z.strictObject({
			content: z.strictObject({
				origin: z
					.strictObject({
						s3: z.strictObject({
							role_arn: z.string().min(1),
							uri: z.string().min(1),
						}),
					})
					.optional(),
				source_prefix: z.string().min(1).optional(),
				type: z.enum(['files']).optional(),
			}),
			name: z.string().min(1),
			type: z.enum(['readOnly']),
		}),
	}),
	'deployments.deleteVolume': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'deployments.getVolume': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		version: z.number().int().optional(),
	}),
	'deployments.updateVolume': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			content: z
				.strictObject({
					origin: z
						.strictObject({
							s3: z.strictObject({
								role_arn: z.string().min(1),
								uri: z.string().min(1),
							}),
						})
						.optional(),
					source_prefix: z.string().min(1).optional(),
					type: z.enum(['files']).optional(),
				})
				.optional(),
			name: z.string().min(1).optional(),
			type: z.enum(['readOnly']).optional(),
		}),
	}),
	'files.download': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'files.upload': z.strictObject({
		body: z.strictObject({
			purpose: z.enum(['fine-tune', 'calibration', 'eval', 'batch-api']),
			file_name: z.string().min(1),
			file_type: z.enum(['csv', 'jsonl', 'parquet']).optional(),
			file: binaryFile,
		}),
	}),
	'fineTunes.createJob': z.strictObject({
		body: z.strictObject({
			training_file: z.string().min(1),
			validation_file: z.string().min(1).optional(),
			packing: z.boolean().optional(),
			max_seq_length: z.number().int().optional(),
			model: z.string().min(1),
			n_epochs: z.number().int().optional(),
			n_checkpoints: z.number().int().max(10).optional(),
			n_evals: z.number().int().optional(),
			batch_size: z.union([z.number().int(), z.enum(['max'])]).optional(),
			gradient_accumulation_steps: z.number().int().min(0).optional(),
			learning_rate: z.number().optional(),
			lr_scheduler: z
				.strictObject({
					lr_scheduler_type: z.enum(['linear', 'cosine']),
					lr_scheduler_args: z
						.union([
							z.strictObject({ min_lr_ratio: z.number().optional() }),
							z.strictObject({
								min_lr_ratio: z.number(),
								num_cycles: z.number(),
							}),
						])
						.optional(),
				})
				.optional(),
			warmup_ratio: z.number().optional(),
			max_grad_norm: z.number().optional(),
			weight_decay: z.number().optional(),
			random_seed: z.number().int().optional().nullable(),
			early_stopping_enabled: z.boolean().optional(),
			early_stopping_patience: z.number().int().min(1).optional(),
			early_stopping_min_delta: z.number().min(0).optional(),
			early_stopping_warmup_evals: z
				.number()
				.int()
				.min(0)
				.optional()
				.nullable(),
			suffix: z.string().min(1).optional(),
			wandb_api_key: z.string().min(1).optional(),
			wandb_base_url: z.string().min(1).optional(),
			wandb_project_name: z.string().min(1).optional(),
			wandb_name: z.string().min(1).optional(),
			wandb_entity: z.string().min(1).optional(),
			training_method: z
				.union([
					z.strictObject({
						method: z.enum(['sft']),
						train_on_inputs: z.union([z.boolean(), z.enum(['auto'])]),
					}),
					z.strictObject({
						method: z.enum(['dpo']),
						dpo_beta: z.number().optional(),
						rpo_alpha: z.number().optional(),
						dpo_normalize_logratios_by_length: z.boolean().optional(),
						dpo_reference_free: z.boolean().optional(),
						simpo_gamma: z.number().optional(),
					}),
				])
				.optional(),
			training_type: z
				.union([
					z.strictObject({ type: z.enum(['Full']) }),
					z.strictObject({
						type: z.enum(['Lora']),
						lora_r: z.number().int(),
						lora_alpha: z.number().int(),
						lora_dropout: z.number().optional(),
						lora_trainable_modules: z.string().min(1).optional(),
					}),
				])
				.optional()
				.nullable(),
			multimodal_params: z
				.strictObject({ train_vision: z.boolean().optional() })
				.optional(),
			from_checkpoint: z.string().min(1).optional(),
			from_hf_model: z.string().min(1).optional(),
			hf_model_revision: z.string().min(1).optional(),
			hf_api_token: z.string().min(1).optional(),
			hf_output_repo_name: z.string().min(1).optional(),
		}),
	}),
	'fineTunes.estimatePrice': z.strictObject({
		body: z.strictObject({
			training_file: z.string().min(1),
			validation_file: z.string().min(1).optional(),
			model: z.string().min(1).optional(),
			n_epochs: z.number().int().optional(),
			n_evals: z.number().int().optional(),
			training_method: z
				.union([
					z.strictObject({
						method: z.enum(['sft']),
						train_on_inputs: z.union([z.boolean(), z.enum(['auto'])]),
					}),
					z.strictObject({
						method: z.enum(['dpo']),
						dpo_beta: z.number().optional(),
						rpo_alpha: z.number().optional(),
						dpo_normalize_logratios_by_length: z.boolean().optional(),
						dpo_reference_free: z.boolean().optional(),
						simpo_gamma: z.number().optional(),
					}),
				])
				.optional(),
			training_type: z
				.union([
					z.strictObject({ type: z.enum(['Full']) }),
					z.strictObject({
						type: z.enum(['Lora']),
						lora_r: z.number().int(),
						lora_alpha: z.number().int(),
						lora_dropout: z.number().optional(),
						lora_trainable_modules: z.string().min(1).optional(),
					}),
				])
				.optional()
				.nullable(),
			from_checkpoint: z.string().min(1).optional(),
		}),
	}),
	'fineTunes.previewTokenizedData': z.strictObject({
		body: z.strictObject({
			model: z.string().min(1),
			training_file: z.string().min(1),
			training_method: z.enum(['sft']).optional(),
			train_on_inputs: z.boolean().optional(),
			top_k: z.number().int().min(1).max(50).optional(),
		}),
	}),
	'fineTunes.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'fineTunes.downloadTokenizedDataset': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'shaping.createQuantizationJob': z.strictObject({
		body: z.strictObject({
			inputs: z.strictObject({
				model_object_id: z.string().min(1).optional(),
				model_revision_id: z.string().min(1).optional(),
				calibration_file_id: z.string().min(1).optional(),
			}),
		}),
	}),
	'shaping.estimateQuantizationJob': z.strictObject({
		body: z.strictObject({
			inputs: z.strictObject({
				model_object_id: z.string().min(1).optional(),
				model_revision_id: z.string().min(1).optional(),
				calibration_file_id: z.string().min(1).optional(),
			}),
		}),
	}),
	'shaping.cancelJob': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'audio.synthesizeSpeech': z.strictObject({
		body: z
			.strictObject({
				model: z.union([
					z.enum(['cartesia/sonic', 'hexgrad/Kokoro-82M']),
					z.string().min(1),
				]),
				input: z.string().min(1),
				voice: z.string().min(1),
				response_format: z.enum(['mp3', 'wav', 'raw']).optional(),
				language: z.string().min(1).optional(),
				response_encoding: z
					.enum(['pcm_f32le', 'pcm_s16le', 'pcm_mulaw', 'pcm_alaw'])
					.optional(),
				sample_rate: z.number().int().optional(),
				bit_rate: numeric.optional(),
				stream: z.literal(false).optional(),
				extra_params: z
					.strictObject({
						pronunciation_dict: z.array(z.string().min(1)).optional(),
					})
					.optional(),
			})
			.optional(),
	}),
	'audio.transcribe': z.strictObject({
		body: z.strictObject({
			file: audioSource,
			model: z.enum(['openai/whisper-large-v3']).optional(),
			language: z.string().min(1).optional(),
			prompt: z.string().min(1).optional(),
			response_format: z.enum(['json', 'verbose_json']).optional(),
			temperature: z.number().min(0.0).max(1.0).optional(),
			timestamp_granularities: z
				.union([
					z.enum(['segment', 'word']),
					z.array(z.enum(['segment', 'word'])).min(1),
				])
				.optional(),
			diarize: z.boolean().optional(),
			min_speakers: z.number().int().optional(),
			max_speakers: z.number().int().optional(),
		}),
	}),
	'audio.translate': z.strictObject({
		body: z.strictObject({
			file: audioSource,
			model: z.enum(['openai/whisper-large-v3']).optional(),
			language: z.string().min(1).optional(),
			prompt: z.string().min(1).optional(),
			response_format: z.enum(['json', 'verbose_json']).optional(),
			temperature: z.number().min(0.0).max(1.0).optional(),
			timestamp_granularities: z
				.union([
					z.enum(['segment', 'word']),
					z.array(z.enum(['segment', 'word'])).min(1),
				])
				.optional(),
		}),
	}),
	'compute.createCluster': z.strictObject({
		body: z.union([
			z
				.strictObject({
					cluster_type: z.enum(['KUBERNETES', 'SLURM']).optional(),
					region: z.string().min(1),
					gpu_type: z.enum([
						'H100_SXM',
						'H200_SXM',
						'RTX_6000_PCI',
						'L40_PCIE',
						'B200_SXM',
						'H100_SXM_INF',
						'B300_SXM',
						'GB200_NVL',
					]),
					num_gpus: z.number().int(),
					cluster_name: z.string().min(1),
					duration_days: z.number().int().optional(),
					shared_volume: z
						.strictObject({
							volume_name: z.string().min(1),
							size_tib: z.number().int(),
							region: z.string().min(1),
							is_lifecycle_independent: z.boolean().optional(),
							project_id: z.string().min(1).optional(),
							instance_cluster_id: z.string().min(1).optional(),
						})
						.optional(),
					volume_id: z.string().min(1).optional(),
					billing_type: z.enum(['RESERVED', 'ON_DEMAND', 'SCHEDULED_CAPACITY']),
					auto_scale_max_gpus: z.number().int().optional(),
					slurm_shm_size_gib: z.number().int().optional(),
					capacity_pool_id: z.string().min(1).optional(),
					reservation_start_time: z.string().min(1).optional(),
					reservation_end_time: z.string().min(1).optional(),
					install_traefik: z.boolean().optional(),
					cuda_version: z.string().min(1).optional(),
					nvidia_driver_version: z.string().min(1).optional(),
					nvidia_version_id: z.string().min(1).optional(),
					slurm_image: z.string().min(1).optional(),
					oidc_config: z
						.strictObject({
							issuer_url: z.string().min(1),
							client_id: z.string().min(1),
							username_claim: z.string().min(1),
							username_prefix: z.string().min(1),
							group_claim: z.string().min(1),
							group_prefix: z.string().min(1),
							ca_cert: z.string().min(1).optional(),
						})
						.optional(),
					project_id: z.string().min(1).optional(),
					acceptance_tests_params: z
						.strictObject({
							enabled: z.boolean().optional(),
							dcgm_diag_level: z
								.enum([
									'DCGM_DIAG_LEVEL_SHORT',
									'DCGM_DIAG_LEVEL_MEDIUM',
									'DCGM_DIAG_LEVEL_LONG',
									'DCGM_DIAG_LEVEL_EXTENDED',
								])
								.optional(),
							gpu_burn_duration: z.number().int().optional(),
							nccl_single_node_skipped: z.boolean().optional(),
							gpu_burn_skipped: z.boolean().optional(),
							dcgm_diag_skipped: z.boolean().optional(),
							nccl_multi_node_skipped: z.boolean().optional(),
							storage_skipped: z.boolean().optional(),
						})
						.optional(),
					cluster_config: z
						.strictObject({
							load_balancer: z.enum(['NONE', 'TRAEFIK', 'NGINX', 'ISTIO']),
							kubernetes_dashboard_enabled: z.boolean().optional(),
							jumphost_enabled: z.boolean().optional(),
							slurm_startup_scripts: z
								.strictObject({
									worker_prolog: z.string().min(1).optional(),
									worker_epilog: z.string().min(1).optional(),
									controller_prolog: z.string().min(1).optional(),
									controller_epilog: z.string().min(1).optional(),
									login_init_script: z.string().min(1).optional(),
									nodeset_init_script: z.string().min(1).optional(),
									extra_slurm_conf: z.string().min(1).optional(),
								})
								.optional(),
							ingress: z
								.strictObject({ enabled: z.boolean().optional() })
								.optional(),
							observability: z
								.strictObject({ enabled: z.boolean().optional() })
								.optional(),
							gpu_operator_version: z.string().min(1).optional(),
							network_operator_version: z.string().min(1).optional(),
							ssh_ca_enabled: z.boolean().optional(),
						})
						.optional(),
					num_capacity_pool_gpus: z.number().int().optional(),
					auto_scale: z.boolean().optional(),
					num_preemptible_gpus: z.number().int().optional(),
					num_reserved_gpus: z.number().int().optional(),
					add_ons: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								add_on_type: z.string().min(1),
								config: z
									.strictObject({
										dashboard: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										ingress: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										slurm_web: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										headlamp: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
									})
									.optional(),
							}),
						)
						.optional(),
				})
				.and(z.record(z.string(), z.unknown())),
			z
				.strictObject({
					cluster_type: z.enum(['KUBERNETES', 'SLURM']).optional(),
					region: z.string().min(1),
					gpu_type: z.enum([
						'H100_SXM',
						'H200_SXM',
						'RTX_6000_PCI',
						'L40_PCIE',
						'B200_SXM',
						'H100_SXM_INF',
						'B300_SXM',
						'GB200_NVL',
					]),
					num_gpus: z.number().int(),
					cluster_name: z.string().min(1),
					duration_days: z.number().int().optional(),
					shared_volume: z
						.strictObject({
							volume_name: z.string().min(1),
							size_tib: z.number().int(),
							region: z.string().min(1),
							is_lifecycle_independent: z.boolean().optional(),
							project_id: z.string().min(1).optional(),
							instance_cluster_id: z.string().min(1).optional(),
						})
						.optional(),
					volume_id: z.string().min(1).optional(),
					billing_type: z.enum(['RESERVED', 'ON_DEMAND', 'SCHEDULED_CAPACITY']),
					auto_scale_max_gpus: z.number().int().optional(),
					slurm_shm_size_gib: z.number().int().optional(),
					capacity_pool_id: z.string().min(1).optional(),
					reservation_start_time: z.string().min(1).optional(),
					reservation_end_time: z.string().min(1).optional(),
					install_traefik: z.boolean().optional(),
					cuda_version: z.string().min(1).optional(),
					nvidia_driver_version: z.string().min(1).optional(),
					nvidia_version_id: z.string().min(1).optional(),
					slurm_image: z.string().min(1).optional(),
					oidc_config: z
						.strictObject({
							issuer_url: z.string().min(1),
							client_id: z.string().min(1),
							username_claim: z.string().min(1),
							username_prefix: z.string().min(1),
							group_claim: z.string().min(1),
							group_prefix: z.string().min(1),
							ca_cert: z.string().min(1).optional(),
						})
						.optional(),
					project_id: z.string().min(1).optional(),
					acceptance_tests_params: z
						.strictObject({
							enabled: z.boolean().optional(),
							dcgm_diag_level: z
								.enum([
									'DCGM_DIAG_LEVEL_SHORT',
									'DCGM_DIAG_LEVEL_MEDIUM',
									'DCGM_DIAG_LEVEL_LONG',
									'DCGM_DIAG_LEVEL_EXTENDED',
								])
								.optional(),
							gpu_burn_duration: z.number().int().optional(),
							nccl_single_node_skipped: z.boolean().optional(),
							gpu_burn_skipped: z.boolean().optional(),
							dcgm_diag_skipped: z.boolean().optional(),
							nccl_multi_node_skipped: z.boolean().optional(),
							storage_skipped: z.boolean().optional(),
						})
						.optional(),
					cluster_config: z
						.strictObject({
							load_balancer: z.enum(['NONE', 'TRAEFIK', 'NGINX', 'ISTIO']),
							kubernetes_dashboard_enabled: z.boolean().optional(),
							jumphost_enabled: z.boolean().optional(),
							slurm_startup_scripts: z
								.strictObject({
									worker_prolog: z.string().min(1).optional(),
									worker_epilog: z.string().min(1).optional(),
									controller_prolog: z.string().min(1).optional(),
									controller_epilog: z.string().min(1).optional(),
									login_init_script: z.string().min(1).optional(),
									nodeset_init_script: z.string().min(1).optional(),
									extra_slurm_conf: z.string().min(1).optional(),
								})
								.optional(),
							ingress: z
								.strictObject({ enabled: z.boolean().optional() })
								.optional(),
							observability: z
								.strictObject({ enabled: z.boolean().optional() })
								.optional(),
							gpu_operator_version: z.string().min(1).optional(),
							network_operator_version: z.string().min(1).optional(),
							ssh_ca_enabled: z.boolean().optional(),
						})
						.optional(),
					num_capacity_pool_gpus: z.number().int().optional(),
					auto_scale: z.boolean().optional(),
					num_preemptible_gpus: z.number().int().optional(),
					num_reserved_gpus: z.number().int().optional(),
					add_ons: z
						.array(
							z.strictObject({
								name: z.string().min(1),
								add_on_type: z.string().min(1),
								config: z
									.strictObject({
										dashboard: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										ingress: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										slurm_web: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
										headlamp: z
											.strictObject({ enabled: z.unknown().optional() })
											.optional(),
									})
									.optional(),
							}),
						)
						.optional(),
				})
				.and(z.record(z.string(), z.unknown())),
		]),
	}),
	'compute.updateCluster': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			cluster_type: z.enum(['KUBERNETES', 'SLURM']).optional(),
			num_gpus: z.number().int().optional(),
			reservation_end_time: z.string().min(1).optional(),
			cluster_config: z
				.strictObject({
					load_balancer: z.enum(['NONE', 'TRAEFIK', 'NGINX', 'ISTIO']),
					kubernetes_dashboard_enabled: z.boolean().optional(),
					jumphost_enabled: z.boolean().optional(),
					slurm_startup_scripts: z
						.strictObject({
							worker_prolog: z.string().min(1).optional(),
							worker_epilog: z.string().min(1).optional(),
							controller_prolog: z.string().min(1).optional(),
							controller_epilog: z.string().min(1).optional(),
							login_init_script: z.string().min(1).optional(),
							nodeset_init_script: z.string().min(1).optional(),
							extra_slurm_conf: z.string().min(1).optional(),
						})
						.optional(),
					ingress: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					observability: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					gpu_operator_version: z.string().min(1).optional(),
					network_operator_version: z.string().min(1).optional(),
					ssh_ca_enabled: z.boolean().optional(),
				})
				.optional(),
			num_reserved_gpus: z.number().int().optional(),
			num_preemptible_gpus: z.number().int().optional(),
			num_capacity_pool_gpus: z.number().int().optional(),
			add_ons: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						config: z
							.strictObject({
								dashboard: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
								ingress: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
								slurm_web: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
								headlamp: z
									.strictObject({ enabled: z.boolean().optional() })
									.optional(),
							})
							.optional(),
					}),
				)
				.optional(),
		}),
	}),
	'compute.deleteCluster': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.updateVolume': z.strictObject({
		body: z.strictObject({
			volume_id: z.string().min(1),
			size_tib: z.number().int().optional(),
		}),
	}),
	'compute.createVolume': z.strictObject({
		body: z.strictObject({
			volume_name: z.string().min(1),
			size_tib: z.number().int(),
			region: z.string().min(1),
			is_lifecycle_independent: z.boolean().optional(),
			project_id: z.string().min(1).optional(),
			instance_cluster_id: z.string().min(1).optional(),
		}),
	}),
	'compute.deleteVolume': z.strictObject({
		volume_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'queue.cancelJob': z.strictObject({
		body: z.strictObject({
			model: z.string().min(1),
			request_id: z.string().min(1),
		}),
	}),
	'queue.clear': z.strictObject({
		body: z.strictObject({ model: z.string().min(1) }),
	}),
	'queue.submitJob': z.strictObject({
		body: z.strictObject({
			info: z.record(z.string(), z.unknown()).optional(),
			model: z.string().min(1),
			payload: z.record(z.string(), z.unknown()),
			priority: z.number().int().optional(),
		}),
	}),
	'rl.createModelResources': z.strictObject({
		body: z.strictObject({
			base_model: z.string().min(1),
			base_weights_ref: z.string().min(1).optional(),
			compute_config: z
				.strictObject({
					num_generator_replicas: z.number().int().optional(),
					gpu_type: z.enum(['B200-SXM']).optional(),
					num_trainer_replicas: z.number().int().min(0).max(1).optional(),
				})
				.optional(),
			lora_enabled: z.boolean().optional(),
			optimizer_config: z
				.strictObject({
					adam: z.record(z.string(), z.unknown()).optional(),
					muon: z
						.strictObject({
							scaling_strategy: z
								.enum([
									'MUON_SCALING_STRATEGY_UNSPECIFIED',
									'MUON_SCALING_STRATEGY_MATCH_ADAM',
									'MUON_SCALING_STRATEGY_ORIGINAL',
								])
								.optional(),
						})
						.optional(),
				})
				.optional(),
			inactive_timeout: z.number().int().min(300).max(86400).optional(),
		}),
	}),
	'rl.estimateModelResourcesCost': z.strictObject({
		body: z.strictObject({
			base_model: z.string().min(1),
			base_weights_ref: z.string().min(1).optional(),
			compute_config: z
				.strictObject({
					num_generator_replicas: z.number().int().optional(),
					gpu_type: z.enum(['B200-SXM']).optional(),
					num_trainer_replicas: z.number().int().min(0).max(1).optional(),
				})
				.optional(),
			lora_enabled: z.boolean().optional(),
			optimizer_config: z
				.strictObject({
					adam: z.record(z.string(), z.unknown()).optional(),
					muon: z
						.strictObject({
							scaling_strategy: z
								.enum([
									'MUON_SCALING_STRATEGY_UNSPECIFIED',
									'MUON_SCALING_STRATEGY_MATCH_ADAM',
									'MUON_SCALING_STRATEGY_ORIGINAL',
								])
								.optional(),
						})
						.optional(),
				})
				.optional(),
			inactive_timeout: z.number().int().min(300).max(86400).optional(),
		}),
	}),
	'rl.stopModelResources': z.strictObject({
		model_resources_id: z.union([pathId, z.number().int().nonnegative()]),
		force: z.boolean().optional(),
	}),
	'rl.extendModelResourcesExpiry': z.strictObject({
		model_resources_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ seconds: z.number().int().min(60).max(86400) }),
	}),
	'rl.estimateRollout': z.strictObject({
		body: z.strictObject({
			episodes: z.number().int().min(1).max(10000000),
			concurrency: z.number().int().min(1),
			prompt_tokens: z.number().int().min(1),
			turns: z.number().int().min(1).max(1024),
			added_tokens_per_turn: z.number().int(),
			generated_tokens_per_turn: z.number().int().min(1),
			distinct_prompts_per_replica: z.number().int().min(1).optional(),
			episodes_per_prompt: z.number().int().min(1).optional(),
			shared_prefix_tokens: z.number().int().optional(),
			base_model: z.string().min(1),
			compute_config: z
				.strictObject({
					num_generator_replicas: z.number().int().optional(),
					gpu_type: z.enum(['B200-SXM']).optional(),
					num_trainer_replicas: z.number().int().min(0).max(1).optional(),
				})
				.optional(),
			lora_enabled: z.boolean().optional(),
		}),
	}),
	'rl.startTrainingSession': z.strictObject({
		body: z.strictObject({
			resume_from_checkpoint_id: z.string().min(1).optional(),
			lora_config: z
				.strictObject({
					rank: z.number().int().optional(),
					alpha: z.number().int().optional(),
					dropout: z.number().optional(),
					seed: z.union([z.string().min(1), z.number().int()]).optional(),
					train_unembed: z.boolean().optional(),
				})
				.optional(),
			model_resources_id: z.string().min(1),
			display_name: z.string().min(1).optional(),
			metadata: z
				.strictObject({
					wandb: z
						.strictObject({
							entity: z.string().min(1).optional(),
							project: z.string().min(1).optional(),
							group: z.string().min(1).optional(),
							run_name: z.string().min(1).optional(),
							run_id: z.string().min(1).optional(),
							url: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
			load_optimizer: z.boolean().optional(),
		}),
	}),
	'rl.updateTrainingSession': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			display_name: z.string().min(1).optional(),
			metadata: z
				.strictObject({
					wandb: z
						.strictObject({
							entity: z.string().min(1).optional(),
							project: z.string().min(1).optional(),
							group: z.string().min(1).optional(),
							run_name: z.string().min(1).optional(),
							run_id: z.string().min(1).optional(),
							url: z.string().min(1).optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'rl.stopTrainingSession': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getForwardBackwardOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getOptimStepOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getWeightsSyncOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getSample': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.forwardBackward': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			samples: z.array(
				z.strictObject({
					model_input: z.strictObject({
						chunks: z.array(
							z.strictObject({
								encoded_text: z.strictObject({ tokens: z.unknown() }),
							}),
						),
					}),
					loss_fn_inputs: z.record(z.string(), z.unknown()),
					routed_experts_key: z.string().min(1).optional(),
					stability_info_segments: z
						.array(
							z.strictObject({
								key: z.string().min(1),
								offset: z.number().int().min(0),
								length: z.number().int().min(1).optional(),
							}),
						)
						.optional(),
				}),
			),
			loss: z.strictObject({
				type: z.enum([
					'LOSS_TYPE_UNSPECIFIED',
					'LOSS_TYPE_CROSS_ENTROPY',
					'LOSS_TYPE_GRPO',
					'LOSS_TYPE_IMPORTANCE_SAMPLING',
					'LOSS_TYPE_PPO',
					'LOSS_TYPE_CISPO',
					'LOSS_TYPE_DRO',
					'LOSS_TYPE_DPPO',
					'LOSS_TYPE_SCORE_CENTERING',
				]),
				cross_entropy_params: z.record(z.string(), z.unknown()).optional(),
				grpo_params: z
					.strictObject({
						clip_low_threshold: z.number().optional(),
						clip_high_threshold: z.number().optional(),
						beta: z.number().optional(),
						agg_type: z
							.enum([
								'GRPO_LOSS_AGGREGATION_TYPE_UNSPECIFIED',
								'GRPO_LOSS_AGGREGATION_TYPE_FIXED_HORIZON',
								'GRPO_LOSS_AGGREGATION_TYPE_TOKEN_MEAN',
								'GRPO_LOSS_AGGREGATION_TYPE_SEQUENCE_MEAN',
							])
							.optional(),
						ratio_type: z
							.enum([
								'GRPO_LOSS_RATIO_TYPE_TOKEN',
								'GRPO_LOSS_RATIO_TYPE_SEQUENCE',
							])
							.optional(),
					})
					.optional(),
				ppo_params: z
					.strictObject({
						clip_low_threshold: z.number().optional(),
						clip_high_threshold: z.number().optional(),
					})
					.optional(),
				cispo_params: z
					.strictObject({
						clip_low_threshold: z.number().optional(),
						clip_high_threshold: z.number().optional(),
					})
					.optional(),
				dro_params: z.strictObject({ beta: z.number() }).optional(),
				dppo_params: z
					.strictObject({
						delta_low: z.number().min(0).max(1).optional(),
						delta_high: z.number().min(0).max(1).optional(),
					})
					.optional(),
				score_centering_params: z
					.strictObject({
						importance_weighting: z
							.enum([
								'SCORE_CENTERING_IMPORTANCE_WEIGHTING_UNSPECIFIED',
								'SCORE_CENTERING_IMPORTANCE_WEIGHTING_NONE',
								'SCORE_CENTERING_IMPORTANCE_WEIGHTING_TIS',
								'SCORE_CENTERING_IMPORTANCE_WEIGHTING_MIS',
							])
							.optional(),
						tis_clip: z.number().optional(),
						mis_low: z.number().min(0).optional(),
						mis_high: z.number().optional(),
						kl_coeff: z.number().min(0).optional(),
						kl_estimator: z
							.enum([
								'SCORE_CENTERING_KL_ESTIMATOR_UNSPECIFIED',
								'SCORE_CENTERING_KL_ESTIMATOR_K3',
								'SCORE_CENTERING_KL_ESTIMATOR_K1',
							])
							.optional(),
					})
					.optional(),
			}),
			return_loss_fn_outputs: z.boolean().optional(),
			forward_only: z.boolean().optional(),
		}),
	}),
	'rl.customForwardBackward': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			samples: z.array(
				z.strictObject({
					model_input: z.strictObject({
						chunks: z.array(
							z.strictObject({
								encoded_text: z.strictObject({ tokens: z.unknown() }),
							}),
						),
					}),
					loss_fn_inputs: z.record(z.string(), z.unknown()),
					routed_experts_key: z.string().min(1).optional(),
					stability_info_segments: z
						.array(
							z.strictObject({
								key: z.string().min(1),
								offset: z.number().int().min(0),
								length: z.number().int().min(1).optional(),
							}),
						)
						.optional(),
				}),
			),
			gradients: z.array(
				z.strictObject({
					data: z.array(z.number()),
					dtype: z
						.enum([
							'D_TYPE_UNSPECIFIED',
							'D_TYPE_INT64',
							'D_TYPE_FLOAT32',
							'D_TYPE_BFLOAT16',
						])
						.optional(),
				}),
			),
		}),
	}),
	'rl.getCustomForwardBackwardOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.optimStep': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			adam_params: z
				.strictObject({
					learning_rate: z.number().optional(),
					beta1: z.number().optional(),
					beta2: z.number().optional(),
					eps: z.number().optional(),
					weight_decay: z.number().optional(),
					grad_clip_norm: z.number().optional(),
				})
				.optional(),
			muon_params: z
				.strictObject({
					learning_rate: z.number().optional(),
					momentum: z.number().optional(),
					newton_schulz_steps: z.number().int().optional(),
					weight_decay: z.number().optional(),
					grad_clip_norm: z.number().optional(),
					adam: z
						.strictObject({
							learning_rate: z.number().optional(),
							beta1: z.number().optional(),
							beta2: z.number().optional(),
							eps: z.number().optional(),
							weight_decay: z.number().optional(),
							grad_clip_norm: z.number().optional(),
						})
						.optional(),
				})
				.optional(),
		}),
	}),
	'rl.weightsSync': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			weight_sync_type: z.enum([
				'WEIGHT_SYNC_TYPE_SYNCHRONOUS',
				'WEIGHT_SYNC_TYPE_BACKGROUND_PUBLISH',
				'WEIGHT_SYNC_TYPE_PIPELINE',
			]),
		}),
	}),
	'rl.sample': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			model_inputs: z.array(
				z.strictObject({
					chunks: z.array(
						z.strictObject({
							encoded_text: z.strictObject({ tokens: z.array(z.unknown()) }),
						}),
					),
				}),
			),
			sampling_params: z
				.strictObject({
					max_tokens: z.number().int().optional(),
					temperature: z.number().optional(),
					top_p: z.number().optional(),
					top_k: z.number().int().optional(),
					stop: z.array(z.string().min(1)).optional(),
					seed: z.union([z.string().min(1), z.number().int()]).optional(),
				})
				.optional(),
			num_samples: z.number().int().optional(),
			prompt_logprobs: z.boolean().optional(),
			topk_prompt_logprobs: z.number().int().min(0).max(20).optional(),
			return_routed_experts: z.boolean().optional(),
			capture_stability_info: z.boolean().optional(),
		}),
	}),
	'rl.createInferenceCheckpoint': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getInferenceCheckpointOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.createTrainingCheckpoint': z.strictObject({
		idempotencyKey: z.string().regex(/^[!-~]+$/),
		session_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.getTrainingCheckpointOperation': z.strictObject({
		session_id: z.union([pathId, z.number().int().nonnegative()]),
		operation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'rl.downloadCheckpoint': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		variant: z.enum([
			'CHECKPOINT_VARIANT_UNSPECIFIED',
			'CHECKPOINT_VARIANT_MERGED',
			'CHECKPOINT_VARIANT_ADAPTER',
		]),
	}),
	'compute.createAddon': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			name: z.string().min(1),
			add_on_type: z.string().min(1),
			config: z
				.strictObject({
					dashboard: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					ingress: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					slurm_web: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					headlamp: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'compute.updateAddon': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		addon_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			config: z
				.strictObject({
					dashboard: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					ingress: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					slurm_web: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
					headlamp: z
						.strictObject({ enabled: z.boolean().optional() })
						.optional(),
				})
				.optional(),
		}),
	}),
	'compute.deleteAddon': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		addon_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.listRemediations': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		page_size: z.number().int().optional(),
		page_token: z.string().min(1).optional(),
		state: z
			.array(
				z.enum([
					'PENDING_APPROVAL',
					'PENDING',
					'RUNNING',
					'SUCCEEDED',
					'FAILED',
					'CANCELLED',
					'AUTO_RESOLVED',
					'QUARANTINING',
					'QUARANTINED',
				]),
			)
			.optional(),
		order_by: z.string().min(1).optional(),
		trigger: z
			.array(
				z.enum(['REMEDIATION_TRIGGER_MANUAL', 'REMEDIATION_TRIGGER_AUTOMATED']),
			)
			.optional(),
		mode: z
			.array(
				z.enum([
					'REMEDIATION_MODE_VM_ONLY',
					'REMEDIATION_MODE_HOST_AWARE',
					'REMEDIATION_MODE_EVICT_WITHOUT_REPLACEMENT',
					'REMEDIATION_MODE_REBOOT_VM',
					'REMEDIATION_MODE_HOST_POWER_CYCLE',
				]),
			)
			.optional(),
	}),
	'compute.createRemediation': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			mode: z.enum([
				'REMEDIATION_MODE_VM_ONLY',
				'REMEDIATION_MODE_HOST_AWARE',
				'REMEDIATION_MODE_EVICT_WITHOUT_REPLACEMENT',
				'REMEDIATION_MODE_REBOOT_VM',
				'REMEDIATION_MODE_HOST_POWER_CYCLE',
			]),
			reason: z.string().min(1).optional(),
		}),
	}),
	'compute.getRemediation': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		remediation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.approveRemediation': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		remediation_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			comment: z.string().min(1).optional(),
			mode: z
				.enum([
					'REMEDIATION_MODE_VM_ONLY',
					'REMEDIATION_MODE_HOST_AWARE',
					'REMEDIATION_MODE_EVICT_WITHOUT_REPLACEMENT',
					'REMEDIATION_MODE_REBOOT_VM',
					'REMEDIATION_MODE_HOST_POWER_CYCLE',
				])
				.optional(),
		}),
	}),
	'compute.cancelRemediation': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		remediation_id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'compute.rejectRemediation': z.strictObject({
		cluster_id: z.union([pathId, z.number().int().nonnegative()]),
		instance_id: z.union([pathId, z.number().int().nonnegative()]),
		remediation_id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ comment: z.string().min(1).optional() }),
	}),
	'billing.getUsage': z.strictObject({
		month: z.string().min(1).optional(),
		organization_id: z.string().min(1).optional(),
		granularity: z.enum(['day', 'hour']).optional(),
		limit: z.number().int().min(1).max(1000).optional(),
		after: z.string().min(1).optional(),
	}),
	'org.getBillingUsage': z.strictObject({
		month: z.string().min(1).optional(),
		granularity: z.enum(['day', 'hour']).optional(),
		limit: z.number().int().min(1).max(100).optional(),
		after: z.string().min(1).optional(),
		prorate_fixed_spend: z.boolean().optional(),
	}),
	'deployments.list': z.strictObject({}),
	'deployments.create': z.strictObject({
		body: z.strictObject({
			args: z.array(z.string().min(1)).optional(),
			autoscaling: z
				.union([
					z.strictObject({
						metric: z
							.enum(['HTTPTotalRequests', 'HTTPAvgRequestDuration'])
							.optional(),
						target: z.number().optional(),
						time_interval_minutes: z.number().int().optional(),
					}),
					z.strictObject({
						metric: z.enum(['QueueBacklogPerWorker']).optional(),
						model: z.string().min(1).optional(),
						target: z.number().optional(),
					}),
					z.strictObject({
						custom_metric_name: z.string().min(1).optional(),
						metric: z.enum(['CustomMetric']).optional(),
						target: z.number().optional(),
					}),
				])
				.optional(),
			capacity_type: z.enum(['stable', 'preemptible']).optional(),
			command: z.array(z.string().min(1)).optional(),
			cpu: z.number().min(0.1).optional(),
			description: z.string().min(1).optional(),
			environment_variables: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						value: z.string().min(1).optional(),
						value_from_secret: z.string().min(1).optional(),
					}),
				)
				.optional(),
			gpu_count: z.number().int().optional(),
			gpu_type: z.enum([
				'h100-80gb',
				'h100-40gb-mig',
				'h200-140gb',
				'b200-192gb',
			]),
			health_check_path: z.string().min(1).optional(),
			image: z.string().min(1),
			max_replicas: z.number().int().optional(),
			memory: z.number().max(1000).optional(),
			min_replicas: z.number().int().optional(),
			model_mounts: z
				.array(
					z.strictObject({
						model_id: z.string().min(1),
						mount_path: z.string().min(1),
						revision_id: z.string().min(1).optional(),
					}),
				)
				.optional(),
			model_name: z.string().min(1).optional(),
			name: z.string().min(1),
			placement_group: z.string().min(1).optional(),
			port: z.number().int().min(1).max(65535).optional(),
			regions: z.array(z.string().min(1)).optional(),
			storage: z.number().int().max(400).optional(),
			termination_grace_period_seconds: z.number().int().optional(),
			traffic_weight: z.number().int().min(0).max(10000).optional(),
			volumes: z
				.array(
					z.strictObject({
						mount_path: z.string().min(1),
						name: z.string().min(1),
						version: z.number().int().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'deployments.delete': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'deployments.get': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
	}),
	'deployments.update': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({
			args: z.array(z.string().min(1)).optional(),
			autoscaling: z
				.union([
					z.strictObject({
						metric: z
							.enum(['HTTPTotalRequests', 'HTTPAvgRequestDuration'])
							.optional(),
						target: z.number().optional(),
						time_interval_minutes: z.number().int().optional(),
					}),
					z.strictObject({
						metric: z.enum(['QueueBacklogPerWorker']).optional(),
						model: z.string().min(1).optional(),
						target: z.number().optional(),
					}),
					z.strictObject({
						custom_metric_name: z.string().min(1).optional(),
						metric: z.enum(['CustomMetric']).optional(),
						target: z.number().optional(),
					}),
				])
				.optional(),
			capacity_type: z.enum(['stable', 'preemptible']).optional(),
			command: z.array(z.string().min(1)).optional(),
			cpu: z.number().min(0.1).optional(),
			description: z.string().min(1).optional(),
			environment_variables: z
				.array(
					z.strictObject({
						name: z.string().min(1),
						value: z.string().min(1).optional(),
						value_from_secret: z.string().min(1).optional(),
					}),
				)
				.optional(),
			gpu_count: z.number().int().optional(),
			gpu_type: z
				.enum(['h100-80gb', 'h100-40gb-mig', 'h200-140gb', 'b200-192gb'])
				.optional(),
			health_check_path: z.string().min(1).optional(),
			image: z.string().min(1).optional(),
			max_replicas: z.number().int().optional(),
			memory: z.number().max(1000).optional(),
			min_replicas: z.number().int().optional(),
			model_mounts: z
				.array(
					z.strictObject({
						model_id: z.string().min(1),
						mount_path: z.string().min(1),
						revision_id: z.string().min(1).optional(),
					}),
				)
				.optional(),
			model_name: z.string().min(1).optional(),
			name: z.string().min(1).optional(),
			placement_group: z.string().min(1).optional(),
			port: z.number().int().min(1).max(65535).optional(),
			regions: z.array(z.string().min(1)).optional(),
			storage: z.number().int().max(400).optional(),
			termination_grace_period_seconds: z.number().int().optional(),
			traffic_weight: z.number().int().min(0).max(10000).optional(),
			volumes: z
				.array(
					z.strictObject({
						mount_path: z.string().min(1),
						name: z.string().min(1),
						version: z.number().int().optional(),
					}),
				)
				.optional(),
		}),
	}),
	'deployments.listRevisions': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		limit: z.number().int().optional(),
		before: z.number().int().optional(),
	}),
	'deployments.getRevision': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		revisionIdentifier: pathId,
	}),
	'deployments.rollback': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		body: z.strictObject({ revision_identifier: z.string().min(1) }),
	}),
	'deployments.getDownloadUrl': z.strictObject({ filename: pathId }),
	'deployments.listLogs': z.strictObject({
		id: z.union([pathId, z.number().int().nonnegative()]),
		replica_id: z.string().min(1).optional(),
		version: z.string().min(1).optional(),
		revision: z.string().min(1).optional(),
	}),
};
export const togetheraiEndpointOutputSchemas = {
	'projects.listEndpoints': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					etag: z.string(),
					trafficSplit: z.array(
						z.looseObject({ deploymentId: z.string(), weight: numeric }),
					),
					visibility: z.string(),
					endpointType: z.string(),
					deployments: z.array(
						z.looseObject({
							id: z.string(),
							modelId: z.string(),
							trafficMode: z.string(),
							state: z.string(),
							name: z.string(),
							createdAt: z.string(),
							autoscaling: z.unknown().and(z.unknown()),
							model: z.string(),
							estimatedEffectiveTrafficShare: numeric,
						}),
					),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getEndpoint': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		trafficSplit: z.array(
			z.looseObject({ deploymentId: z.string(), weight: numeric }),
		),
		visibility: z.string(),
		endpointType: z.string(),
		deployments: z.array(
			z.looseObject({
				id: z.string(),
				modelId: z.string(),
				trafficMode: z.string(),
				state: z.string(),
				name: z.string(),
				createdAt: z.string(),
				autoscaling: z
					.record(z.string(), z.unknown())
					.and(z.record(z.string(), z.unknown())),
				model: z.string(),
				estimatedEffectiveTrafficShare: numeric,
			}),
		),
		activeRolloutId: z.string().optional().nullable(),
		ipAllowlist: z
			.looseObject({ cidrs: z.array(z.string()) })
			.optional()
			.nullable(),
	}),
	'projects.listRollouts': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					endpointId: z.string(),
					sourceDeploymentId: z.string(),
					targetDeploymentId: z.string(),
					strategy: z.string(),
					state: z.string(),
					createdAt: z.string(),
					status: z.looseObject({
						totalSteps: numeric,
						steps: z.array(z.record(z.string(), z.unknown())),
					}),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.listAbExperiments': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					endpointId: z.string(),
					name: z.string(),
					members: z.array(
						z.looseObject({
							deploymentId: z.string(),
							role: z.string(),
							percent: numeric,
						}),
					),
					createdBy: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					etag: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getAbExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		members: z.array(
			z.looseObject({
				deploymentId: z.string(),
				role: z.string(),
				percent: numeric,
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.listShadowExperiments': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					endpointId: z.string(),
					name: z.string(),
					source: z.looseObject({
						endpoint: z.looseObject({ sampling: z.unknown().optional() }),
					}),
					targets: z.array(
						z.looseObject({
							id: z.string(),
							experimentId: z.string(),
							name: z.string(),
							targetDeploymentId: z.string(),
							createdAt: z.string(),
							updatedAt: z.string(),
							etag: z.string(),
						}),
					),
					createdBy: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					etag: z.string(),
					state: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getShadowExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		source: z.looseObject({
			endpoint: z.looseObject({
				sampling: z.union([z.unknown(), z.unknown(), z.unknown(), z.unknown()]),
			}),
		}),
		targets: z.array(
			z.looseObject({
				id: z.string(),
				experimentId: z.string(),
				name: z.string(),
				targetDeploymentId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				etag: z.string(),
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		state: z.string(),
	}),
	'projects.listTargets': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					experimentId: z.string(),
					name: z.string(),
					targetDeploymentId: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					etag: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getTarget': z.looseObject({
		id: z.string(),
		experimentId: z.string(),
		name: z.string(),
		targetDeploymentId: z.string(),
		description: z.string().optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.getEndpointAnalytics': z
		.looseObject({
			endpointId: z.string().optional().nullable(),
			timeRange: z
				.looseObject({
					startTime: z.string().optional().nullable(),
					endTime: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
			metrics: z.record(z.string(), z.unknown()).optional().nullable(),
			timeSeries: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
			deploymentAnalytics: z
				.array(z.record(z.string(), z.unknown()))
				.optional()
				.nullable(),
		})
		.extend({ endpointId: z.string() }),
	'projects.listEndpointEvents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					createdAt: z.string(),
					level: z.string(),
					type: z.string(),
					source: z.string(),
					sourceKind: z.string(),
					endpointId: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.listModels': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					organizationId: z.string(),
					name: z.string(),
					weights: z.record(z.string(), z.unknown()),
					visibility: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getModel': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		weights: z.looseObject({
			type: z.string().optional().nullable(),
			speculatorMechanism: z.string().optional().nullable(),
			draftSpeculatorType: z.string().optional().nullable(),
			architecture: z.string().optional().nullable(),
			contextLength: z.string().optional().nullable(),
			parameters: z
				.looseObject({
					total: z.string(),
					byDtype: z.array(
						z.looseObject({ dtype: z.string(), count: z.string() }),
					),
				})
				.optional()
				.nullable(),
		}),
		baseModelId: z.string().optional().nullable(),
		baseModel: z.string().optional().nullable(),
		visibility: z.string(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.listPlacementProfiles': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					organizationId: z.string(),
					name: z.string(),
					preferredRegions: z.array(z.string()),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getPlacementProfile': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		preferredRegions: z.array(z.string()),
	}),
	'projects.listModelRevisions': z
		.looseObject({
			data: z
				.array(z.looseObject({ revisionId: z.string(), createdAt: z.string() }))
				.optional()
				.nullable(),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional().nullable(),
		})
		.extend({
			data: z.array(
				z.looseObject({ revisionId: z.string(), createdAt: z.string() }),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.getRevisionByModelType': z.looseObject({
		revisionId: z.string(),
		createdAt: z.string(),
		validationStatus: z.string().optional().nullable(),
		lastValidatedAt: z.string().optional().nullable(),
		validationErrors: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'public.listEndpoints': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					visibility: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'public.listInferenceInstanceTypes': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					description: z.string(),
					gpuType: z.string(),
					gpuCount: numeric,
					gpuMemoryGib: numeric,
					priceCentsPerHour: numeric,
					regions: z.array(z.looseObject({ name: z.string() })),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'public.getInferenceInstanceType': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		gpuType: z.string(),
		gpuCount: numeric,
		gpuMemoryGib: numeric,
		priceCentsPerHour: numeric,
		regions: z.array(z.looseObject({ name: z.string() })),
	}),
	'supportedModels.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					name: z.string(),
					displayName: z.string(),
					inputModalities: z.array(z.string()),
					outputModalities: z.array(z.string()),
					products: z.array(z.string()),
					capabilities: z.array(z.string()),
					publisher: z.string(),
					status: z.string(),
					displayType: z.string(),
					baseModelId: z.string(),
					baseModel: z.string(),
					deploymentProfiles: z.array(
						z.looseObject({
							profileId: z.string(),
							certifiedConfigRevisionId: z.string(),
							certifiedModelRevisionId: z.string(),
							gpuType: z.string(),
							gpuCount: numeric,
							quantization: z.string(),
							performanceBenchmarks: z.record(z.string(), z.unknown()),
							config: z.string(),
							model: z.string(),
							parallelism: z.string(),
							modelName: z.string(),
						}),
					),
					createdAt: z.string(),
					updatedAt: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'supportedModels.get': z.looseObject({
		id: z.string(),
		name: z.string(),
		displayName: z.string(),
		description: z.string().optional().nullable(),
		inputModalities: z.array(z.string()),
		outputModalities: z.array(z.string()),
		products: z.array(z.string()),
		features: z.array(z.string()).optional().nullable(),
		capabilities: z.array(z.string()),
		architecture: z.string().optional().nullable(),
		contextLength: z.string().optional().nullable(),
		publisher: z.string(),
		status: z.string(),
		tags: z.array(z.string()).optional().nullable(),
		inputFormat: z.string().optional().nullable(),
		outputFormat: z.string().optional().nullable(),
		serverlessEndpoint: z.string().optional().nullable(),
		pricing: z
			.looseObject({
				input: numeric.optional().nullable(),
				output: numeric.optional().nullable(),
				cachedInput: numeric.optional().nullable(),
			})
			.optional()
			.nullable(),
		unitPrices: z
			.array(
				z.looseObject({
					unit: z.string(),
					tier: z.string(),
					priceUsd: numeric,
				}),
			)
			.optional()
			.nullable(),
		familyId: z.string().optional().nullable(),
		displayType: z.string(),
		baseModelId: z.string(),
		baseModel: z.string(),
		deploymentProfiles: z.array(
			z.looseObject({
				profileId: z.string(),
				certifiedConfigRevisionId: z.string(),
				certifiedModelRevisionId: z.string(),
				gpuType: z.string(),
				gpuCount: numeric,
				quantization: z.string(),
				performanceBenchmarks: z.record(z.string(), z.unknown()),
				config: z.string(),
				model: z.string(),
				parallelism: z.string(),
				modelName: z.string(),
			}),
		),
		createdAt: z.string(),
		updatedAt: z.string(),
	}),
	'voices.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					model: z.string(),
					voices: z.array(z.looseObject({ id: z.string(), name: z.string() })),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'videos.get': z.looseObject({
		id: z.string(),
		object: z.unknown().optional().nullable(),
		model: z.string(),
		status: z.string(),
		created_at: numeric,
		completed_at: numeric.optional().nullable(),
		estimated_done_at: numeric.optional().nullable(),
		size: z.string(),
		seconds: z.string(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string(),
			})
			.optional()
			.nullable(),
		outputs: z
			.looseObject({ cost: numeric, video_url: z.string() })
			.optional()
			.nullable(),
	}),
	'videos.create': z.looseObject({
		id: z.string().min(1),
		status: z.string().nullish(),
	}),
	'chat.complete': z.looseObject({
		id: z.string().nullish(),
		model: z.string().nullish(),
		choices: z.array(
			z.looseObject({
				index: numeric.nullish(),
				message: z.looseObject({ content: z.string().nullish() }).nullish(),
			}),
		),
	}),
	'responses.create': z.looseObject({
		id: z.string().nullish(),
		output: z.array(z.record(z.string(), z.unknown())),
	}),
	'completions.create': z.looseObject({
		choices: z.array(z.record(z.string(), z.unknown())),
		id: z.string().nullish(),
		usage: z
			.looseObject({
				prompt_tokens: numeric.nullish(),
				completion_tokens: numeric.nullish(),
				total_tokens: numeric.nullish(),
			})
			.nullish(),
		model: z.string().nullish(),
	}),
	'embeddings.create': z.looseObject({
		model: z.string().nullish(),
		data: z.array(
			z.looseObject({
				index: numeric.nullish(),
				embedding: z.union([z.array(numeric), z.string()]),
			}),
		),
	}),
	'images.create': z.looseObject({
		id: z.string().nullish(),
		model: z.string().nullish(),
		data: z.array(
			z.looseObject({
				index: numeric.nullish(),
				type: z.string().nullish(),
				url: z.string().nullish(),
				file: FileOutputSchema.nullish(),
			}),
		),
	}),
	'files.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					object: z.unknown().optional(),
					created_at: numeric,
					filename: z.string(),
					bytes: numeric,
					purpose: z.string(),
					FileType: z.string(),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'files.get': z.looseObject({
		id: z.string(),
		object: z.unknown().optional(),
		created_at: numeric,
		filename: z.string(),
		bytes: numeric,
		purpose: z.string(),
		FileType: z.string(),
		processing_status: z.string().optional().nullable(),
		validation_report: z
			.looseObject({
				valid: z.boolean(),
				dataset_format: z.string().optional().nullable(),
				dataset_has_sample_weights: z.boolean().optional().nullable(),
				dataset_has_message_weights: z.boolean().optional().nullable(),
				dataset_is_multimodal: z.boolean().optional().nullable(),
				dataset_has_tools: z.boolean().optional().nullable(),
				dataset_has_parallel_tool_calls: z.boolean().optional().nullable(),
				dataset_has_reasoning: z.boolean().optional().nullable(),
				nlines: numeric.optional().nullable(),
				file_id: z.string().optional().nullable(),
				error_type: z.string().optional().nullable(),
				error: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'files.delete': z
		.looseObject({
			id: z.string().optional().nullable(),
			deleted: z.boolean().optional().nullable(),
		})
		.extend({ deleted: z.boolean() }),
	'fineTunes.list': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					status: z.string(),
					created_at: z.string(),
					updated_at: z.string(),
					user_id: z.string(),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'fineTunes.get': z.looseObject({
		id: z.string(),
		training_file: z.string().optional().nullable(),
		validation_file: z.string().optional().nullable(),
		model: z.string().optional().nullable(),
		model_output_name: z.string().optional().nullable(),
		model_output_path: z.string().optional().nullable(),
		tokenized_dataset_path: z.string().optional().nullable(),
		tokenized_dataset_uploaded_at: z.string().optional().nullable(),
		model_object_id: z.string().optional().nullable(),
		model_object_name: z.string().optional().nullable(),
		model_object_revision_id: z.string().optional().nullable(),
		adapter_object_id: z.string().optional().nullable(),
		adapter_object_name: z.string().optional().nullable(),
		adapter_object_revision_id: z.string().optional().nullable(),
		user_id: z.string(),
		trainingfile_numlines: numeric.optional().nullable(),
		trainingfile_size: numeric.optional().nullable(),
		created_at: z.string().optional().nullable(),
		updated_at: z.string().optional().nullable(),
		started_at: z.string().optional().nullable(),
		n_epochs: numeric.optional().nullable(),
		n_checkpoints: numeric.optional().nullable(),
		n_evals: numeric.optional().nullable(),
		batch_size: z.union([numeric, z.string()]).optional().nullable(),
		learning_rate: numeric.optional().nullable(),
		lr_scheduler: z
			.looseObject({
				lr_scheduler_type: z.string(),
				lr_scheduler_args: z
					.union([
						z.record(z.string(), z.unknown()),
						z.looseObject({ min_lr_ratio: numeric, num_cycles: numeric }),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		warmup_ratio: numeric.optional().nullable(),
		max_grad_norm: numeric.optional().nullable(),
		weight_decay: numeric.optional().nullable(),
		eval_steps: numeric.optional().nullable(),
		train_on_inputs: z.union([z.boolean(), z.string()]).optional().nullable(),
		training_method: z
			.union([
				z.looseObject({
					method: z.string(),
					train_on_inputs: z.union([z.boolean(), z.string()]),
				}),
				z.looseObject({ method: z.string() }),
			])
			.optional()
			.nullable(),
		training_type: z
			.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({
					type: z.string(),
					lora_r: numeric,
					lora_alpha: numeric,
				}),
			])
			.optional()
			.nullable(),
		multimodal_params: z
			.looseObject({ train_vision: z.boolean().optional().nullable() })
			.optional()
			.nullable(),
		status: z.string(),
		job_id: z.string().optional().nullable(),
		events: z
			.array(
				z.looseObject({
					object: z.unknown().optional(),
					created_at: z.string(),
					message: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		token_count: numeric.optional().nullable(),
		param_count: numeric.optional().nullable(),
		total_price: numeric.optional().nullable(),
		epochs_completed: numeric.optional().nullable(),
		queue_depth: numeric.optional().nullable(),
		wandb_project_name: z.string().optional().nullable(),
		wandb_url: z.string().optional().nullable(),
		from_checkpoint: z.string().optional().nullable(),
		from_hf_model: z.string().optional().nullable(),
		hf_model_revision: z.string().optional().nullable(),
		progress: z
			.looseObject({
				estimate_available: z.boolean(),
				seconds_remaining: numeric,
			})
			.optional()
			.nullable(),
		early_stopped: z.boolean().optional().nullable(),
		early_stopping_best_step: numeric.optional().nullable(),
		early_stopping_best_metric: numeric.optional().nullable(),
	}),
	'fineTunes.listJobEvents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					object: z.unknown().optional(),
					created_at: z.string(),
					message: z.string(),
					type: z.string(),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'fineTunes.listCheckpoints': z
		.looseObject({
			data: z.array(
				z.looseObject({
					step: numeric,
					created_at: z.string(),
					path: z.string(),
					checkpoint_type: z.string(),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'fineTunes.cancelJob': z.looseObject({
		id: z.string(),
		status: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		started_at: z.string().optional().nullable(),
		user_id: z.string(),
		owner_address: z.string().optional().nullable(),
		total_price: numeric.optional().nullable(),
		token_count: numeric.optional().nullable(),
		events: z
			.array(
				z.looseObject({
					object: z.unknown().optional(),
					created_at: z.string(),
					message: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		training_file: z.string().optional().nullable(),
		validation_file: z.string().optional().nullable(),
		packing: z.boolean().optional().nullable(),
		max_seq_length: numeric.optional().nullable(),
		model: z.string().optional().nullable(),
		model_output_name: z.string().optional().nullable(),
		suffix: z.string().optional().nullable(),
		n_epochs: numeric.optional().nullable(),
		n_evals: numeric.optional().nullable(),
		n_checkpoints: numeric.optional().nullable(),
		batch_size: numeric.optional().nullable(),
		training_type: z
			.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({
					type: z.string(),
					lora_r: numeric,
					lora_alpha: numeric,
				}),
			])
			.optional()
			.nullable(),
		training_method: z
			.union([
				z.looseObject({
					method: z.string(),
					train_on_inputs: z.union([z.boolean(), z.string()]),
				}),
				z.looseObject({ method: z.string() }),
			])
			.optional()
			.nullable(),
		learning_rate: numeric.optional().nullable(),
		lr_scheduler: z
			.looseObject({
				lr_scheduler_type: z.string(),
				lr_scheduler_args: z
					.union([
						z.record(z.string(), z.unknown()),
						z.looseObject({ min_lr_ratio: numeric, num_cycles: numeric }),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		warmup_ratio: numeric.optional().nullable(),
		max_grad_norm: numeric.optional().nullable(),
		weight_decay: numeric.optional().nullable(),
		random_seed: numeric.optional().nullable(),
		wandb_project_name: z.string().optional().nullable(),
		wandb_name: z.string().optional().nullable(),
		from_checkpoint: z.string().optional().nullable(),
		from_hf_model: z.string().optional().nullable(),
		hf_model_revision: z.string().optional().nullable(),
		progress: z
			.looseObject({
				estimate_available: z.boolean(),
				seconds_remaining: numeric,
			})
			.optional()
			.nullable(),
		early_stopped: z.boolean().optional().nullable(),
		early_stopping_best_step: numeric.optional().nullable(),
		early_stopping_best_metric: numeric.optional().nullable(),
	}),
	'fineTunes.getMetrics': z
		.looseObject({
			metrics: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
		})
		.extend({ metrics: z.array(z.record(z.string(), z.unknown())) }),
	'fineTunes.listSupportedModels': z
		.looseObject({
			models: z.array(z.string()),
			detailed_models: z.array(
				z.looseObject({ name: z.string(), parent_model: z.string() }),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'fineTunes.getModelLimits': z.looseObject({
		model_name: z.string(),
		full_training: z
			.looseObject({
				max_batch_size: numeric,
				max_batch_size_dpo: numeric,
				min_batch_size: numeric,
			})
			.optional()
			.nullable(),
		lora_training: z.looseObject({
			max_batch_size: numeric,
			max_batch_size_dpo: numeric,
			min_batch_size: numeric,
			max_rank: numeric,
			default_rank: numeric,
			target_modules: z.array(z.string()),
		}),
		max_num_epochs: numeric,
		max_num_evals: numeric,
		max_learning_rate: numeric,
		min_learning_rate: numeric,
		supports_full_training: z.boolean(),
		supports_vision: z.boolean(),
		supports_tools: z.boolean(),
		supports_reasoning: z.boolean(),
		merge_output_lora: z.boolean(),
		default_gradient_accumulation_steps: numeric,
		max_num_checkpoints: numeric,
		min_max_seq_length: numeric,
		max_seq_length_sft: numeric,
		max_seq_length_dpo: numeric,
	}),
	'shaping.listJobs': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string().nullish(),
					params: z.record(z.string(), z.unknown()).nullish(),
				}),
			),
			next_cursor: z.string().nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'shaping.getJob': z
		.looseObject({
			id: z.string(),
			job_type: z.string(),
			status: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			user_id: z.string(),
		})
		.and(
			z.looseObject({
				params: z.looseObject({
					inputs: z.record(z.string(), z.unknown()),
					configuration: z.looseObject({
						user_id: z.string(),
						model_project_id: z.string(),
						model_revision_id: z.string(),
						model_name: z.string(),
						base_object_id: z.string(),
						base_revision_id: z.string(),
						base_model_name: z.string(),
					}),
				}),
				results: z.record(z.string(), z.unknown()).optional().nullable(),
				events: z.array(
					z
						.looseObject({
							object: z.string(),
							created_at: z.string(),
							level: z.string(),
							message: z.string(),
							type: z.string(),
						})
						.and(z.record(z.string(), z.unknown())),
				),
			}),
		),
	'shaping.getEvents': z.looseObject({
		data: z.array(
			z
				.looseObject({
					object: z.string(),
					created_at: z.string(),
					level: z.string(),
					message: z.string(),
					type: z.string(),
				})
				.and(z.record(z.string(), z.unknown())),
		),
		object: z.string(),
	}),
	'rerank.rank': z.looseObject({
		results: z.array(
			z.looseObject({
				index: numeric.nullish(),
				relevance_score: numeric.nullish(),
				document: z.unknown().optional(),
			}),
		),
		model: z.string().nullish(),
	}),
	'compute.listClusters': z
		.looseObject({
			clusters: z.array(
				z.looseObject({
					cluster_id: z.string(),
					cluster_type: z.string(),
					region: z.string(),
					gpu_type: z.string(),
					cluster_name: z.string(),
					volumes: z.array(
						z.looseObject({
							volume_id: z.string(),
							volume_name: z.string(),
							size_tib: numeric,
							status: z.string(),
						}),
					),
					status: z.string(),
					control_plane_nodes: z.array(
						z.looseObject({
							node_id: z.string(),
							status: z.string(),
							host_name: z.string(),
							num_cpu_cores: numeric,
							memory_gib: numeric,
							network: z.string(),
							phase_transitions: z.array(
								z.looseObject({
									phase: z.unknown().optional(),
									transition_time: z.unknown().optional(),
								}),
							),
						}),
					),
					gpu_worker_nodes: z.array(
						z.looseObject({
							node_id: z.string(),
							status: z.string(),
							host_name: z.string(),
							num_cpu_cores: numeric,
							num_gpus: numeric,
							memory_gib: numeric,
							networks: z.array(z.string()),
							phase_transitions: z.array(
								z.looseObject({
									phase: z.unknown().optional(),
									transition_time: z.unknown().optional(),
								}),
							),
						}),
					),
					num_gpus: numeric,
					cuda_version: z.string(),
					nvidia_driver_version: z.string(),
					project_id: z.string(),
					num_cpu_workers: numeric,
					phase_transitions: z.array(
						z.looseObject({ phase: z.string(), transition_time: z.string() }),
					),
					desired_preemptible_gpus: numeric,
					allocated_preemptible_gpus: numeric,
					billing_type: z.string(),
					add_ons: z.array(
						z.looseObject({
							name: z.string(),
							add_on_type: z.string(),
							config: z.record(z.string(), z.unknown()),
							state: z.record(z.string(), z.unknown()),
						}),
					),
					num_capacity_pool_gpus: numeric,
					num_reserved_gpus: numeric,
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'compute.getCluster': z.looseObject({
		cluster_id: z.string(),
		cluster_type: z.string(),
		region: z.string(),
		gpu_type: z.string(),
		cluster_name: z.string(),
		duration_hours: numeric.optional().nullable(),
		volumes: z.array(
			z.looseObject({
				volume_id: z.string(),
				volume_name: z.string(),
				size_tib: numeric,
				status: z.string(),
			}),
		),
		status: z.string(),
		control_plane_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				memory_gib: numeric,
				network: z.string(),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		gpu_worker_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				num_gpus: numeric,
				memory_gib: numeric,
				networks: z.array(z.string()),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		num_gpus: numeric,
		slurm_shm_size_gib: numeric.optional().nullable(),
		capacity_pool_id: z.string().optional().nullable(),
		reservation_start_time: z.string().optional().nullable(),
		reservation_end_time: z.string().optional().nullable(),
		install_traefik: z.boolean().optional().nullable(),
		cuda_version: z.string(),
		nvidia_driver_version: z.string(),
		created_at: z.string().optional().nullable(),
		oidc_config: z
			.looseObject({
				issuer_url: z.string(),
				client_id: z.string(),
				username_claim: z.string(),
				username_prefix: z.string(),
				group_claim: z.string(),
				group_prefix: z.string(),
				ca_cert: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		project_id: z.string(),
		cluster_config: z
			.looseObject({
				load_balancer: z.string(),
				kubernetes_dashboard_enabled: z.boolean().optional().nullable(),
				jumphost_enabled: z.boolean().optional().nullable(),
				slurm_startup_scripts: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				ingress: z.record(z.string(), z.unknown()).optional().nullable(),
				observability: z.record(z.string(), z.unknown()).optional().nullable(),
				gpu_operator_version: z.string().optional().nullable(),
				network_operator_version: z.string().optional().nullable(),
				ssh_ca_enabled: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		num_cpu_workers: numeric,
		phase_transitions: z.array(
			z.looseObject({ phase: z.string(), transition_time: z.string() }),
		),
		desired_preemptible_gpus: numeric,
		allocated_preemptible_gpus: numeric,
		billing_type: z.string(),
		add_ons: z.array(
			z.looseObject({
				name: z.string(),
				add_on_type: z.string(),
				config: z.record(z.string(), z.unknown()),
				state: z.record(z.string(), z.unknown()),
			}),
		),
		machine_cluster_id: z.string().optional().nullable(),
		first_ready_at: z.string().optional().nullable(),
		is_in_substrate: z.boolean().optional().nullable(),
		control_plane_ready: z.boolean().optional().nullable(),
		ums_project_id: z.string().optional().nullable(),
		ums_org_id: z.string().optional().nullable(),
		os_image: z.string().optional().nullable(),
		nvidia_driver_version_id: z.string().optional().nullable(),
		num_capacity_pool_gpus: numeric,
		num_reserved_gpus: numeric,
		deleted_gpu_worker_nodes: z
			.array(
				z.looseObject({
					node_id: z.string(),
					status: z.string(),
					host_name: z.string(),
					num_cpu_cores: numeric,
					num_gpus: numeric,
					memory_gib: numeric,
					networks: z.array(z.string()),
					phase_transitions: z.array(
						z.looseObject({ phase: z.string(), transition_time: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		node_lifecycle_events: z
			.array(
				z.looseObject({
					node_id: z.string(),
					reason: z.string(),
					message: z.string(),
					timestamp: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.checkCapacity': z.looseObject({
		has_capacity: z.boolean(),
		gpu_capacity: numeric,
		shared_storage_capacity: numeric,
		has_capacity_pool_capacity: z.boolean(),
		capacity_pool_ids: z.array(z.string()),
		capacity_pool_gpu_capacity: numeric,
		capacity_pool_shared_storage_capacity: numeric,
		preemptible_eligible: z.boolean(),
		preemptible_gpu_capacity: numeric,
	}),
	'compute.listRegions': z
		.looseObject({
			regions: z.array(
				z.looseObject({
					name: z.string(),
					driver_versions: z.array(
						z.looseObject({
							cuda_version: z.string(),
							nvidia_driver_version: z.string(),
							id: z.string(),
							os: z.string(),
						}),
					),
					supported_instance_types: z.array(z.string()),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'compute.listVolumes': z
		.looseObject({
			volumes: z.array(
				z.looseObject({
					volume_id: z.string(),
					volume_name: z.string(),
					size_tib: numeric,
					status: z.string(),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'compute.getVolume': z.looseObject({
		volume_id: z.string(),
		volume_name: z.string(),
		size_tib: numeric,
		status: z.string(),
	}),
	'batches.list': z.array(
		z.looseObject({
			id: z.string().optional().nullable(),
			user_id: z.string().optional().nullable(),
			input_file_id: z.string().optional().nullable(),
			file_size_bytes: numeric.optional().nullable(),
			status: z.string().optional().nullable(),
			job_deadline: z.string().optional().nullable(),
			created_at: z.string().optional().nullable(),
			endpoint: z.string().optional().nullable(),
			progress: numeric.optional().nullable(),
			model_id: z.string().optional().nullable(),
			output_file_id: z.string().optional().nullable(),
			error_file_id: z.string().optional().nullable(),
			error: z.string().optional().nullable(),
			completed_at: z.string().optional().nullable(),
		}),
	),
	'batches.create': z
		.looseObject({
			job: z
				.looseObject({
					id: z.string().optional().nullable(),
					user_id: z.string().optional().nullable(),
					input_file_id: z.string().optional().nullable(),
					file_size_bytes: numeric.optional().nullable(),
					status: z.string().optional().nullable(),
					job_deadline: z.string().optional().nullable(),
					created_at: z.string().optional().nullable(),
					endpoint: z.string().optional().nullable(),
					progress: numeric.optional().nullable(),
					model_id: z.string().optional().nullable(),
					output_file_id: z.string().optional().nullable(),
					error_file_id: z.string().optional().nullable(),
					error: z.string().optional().nullable(),
					completed_at: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
			warning: z.string().optional().nullable(),
		})
		.extend({ job: z.looseObject({ id: z.string() }) }),
	'batches.get': z
		.looseObject({
			id: z.string().optional().nullable(),
			user_id: z.string().optional().nullable(),
			input_file_id: z.string().optional().nullable(),
			file_size_bytes: numeric.optional().nullable(),
			status: z.string().optional().nullable(),
			job_deadline: z.string().optional().nullable(),
			created_at: z.string().optional().nullable(),
			endpoint: z.string().optional().nullable(),
			progress: numeric.optional().nullable(),
			model_id: z.string().optional().nullable(),
			output_file_id: z.string().optional().nullable(),
			error_file_id: z.string().optional().nullable(),
			error: z.string().optional().nullable(),
			completed_at: z.string().optional().nullable(),
		})
		.extend({ id: z.string() }),
	'batches.cancel': z
		.looseObject({
			id: z.string().optional().nullable(),
			user_id: z.string().optional().nullable(),
			input_file_id: z.string().optional().nullable(),
			file_size_bytes: numeric.optional().nullable(),
			status: z.string().optional().nullable(),
			job_deadline: z.string().optional().nullable(),
			created_at: z.string().optional().nullable(),
			endpoint: z.string().optional().nullable(),
			progress: numeric.optional().nullable(),
			model_id: z.string().optional().nullable(),
			output_file_id: z.string().optional().nullable(),
			error_file_id: z.string().optional().nullable(),
			error: z.string().optional().nullable(),
			completed_at: z.string().optional().nullable(),
		})
		.extend({ id: z.string() }),
	'queue.getMetrics': z.looseObject({
		messages_running: numeric,
		messages_waiting: numeric,
		total_jobs: numeric,
	}),
	'queue.getJobStatus': z.looseObject({
		claimed_at: z.string().optional().nullable(),
		created_at: z.string().optional().nullable(),
		done_at: z.string().optional().nullable(),
		info: z.record(z.string(), z.unknown()).optional().nullable(),
		inputs: z.record(z.string(), z.unknown()).optional().nullable(),
		model: z.string(),
		outputs: z.record(z.string(), z.unknown()).optional().nullable(),
		priority: numeric.optional().nullable(),
		request_id: z.string(),
		retries: numeric.optional().nullable(),
		status: z.string(),
		warnings: z.array(z.string()).optional().nullable(),
	}),
	'rl.listModelResources': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					status: z.string(),
					status_details: z.record(z.string(), z.unknown()),
					base_model: z.string(),
					compute_config: z.looseObject({
						num_generator_replicas: numeric,
						num_trainer_replicas: numeric,
					}),
					lora_enabled: z.boolean(),
					created_at: z.string(),
					updated_at: z.string(),
					optimizer_config: z.record(z.string(), z.unknown()),
					created_by: z.string(),
					inactive_timeout: numeric,
				}),
			),
			meta: z.looseObject({
				limit: numeric.optional().nullable(),
				has_more: z.boolean().optional().nullable(),
				next_cursor: z.string().optional().nullable(),
			}),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'rl.getModelResources': z.looseObject({
		id: z.string(),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		status_details: z.looseObject({
			queue_position: numeric.optional().nullable(),
		}),
		base_model: z.string(),
		base_weights_ref: z.string().optional().nullable(),
		compute_config: z.looseObject({
			num_generator_replicas: numeric,
			gpu_type: z.string().optional().nullable(),
			num_trainer_replicas: numeric,
		}),
		lora_enabled: z.boolean(),
		created_at: z.string(),
		updated_at: z.string(),
		optimizer_config: z.looseObject({
			adam: z.record(z.string(), z.unknown()).optional().nullable(),
			muon: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		created_by: z.string(),
		inactive_timeout: numeric,
		expires_at: z.string().optional().nullable(),
	}),
	'rl.listTrainingSessions': z
		.looseObject({
			data: z
				.array(
					z.looseObject({
						id: z.string(),
						metadata: z.record(z.string(), z.unknown()),
						status: z.string(),
						inference_checkpoints: z.array(
							z.looseObject({
								id: z.string(),
								step: z.union([z.string(), numeric]),
								created_at: z.string(),
							}),
						),
						training_checkpoints: z.array(
							z.looseObject({
								id: z.string(),
								step: z.union([z.string(), numeric]),
								created_at: z.string(),
							}),
						),
						step: z.union([z.string(), numeric]),
						created_at: z.string(),
						updated_at: z.string(),
						model_resources_id: z.string(),
						base_model: z.string(),
						created_by: z.string(),
						policy_state: z.looseObject({
							trainer_step: z.union([z.string(), numeric]),
							target_weights_version: z.union([z.string(), numeric]),
							applied_weights_version: z.union([z.string(), numeric]),
							pending_publish: z.boolean(),
						}),
					}),
				)
				.optional()
				.nullable(),
			meta: z
				.looseObject({
					limit: numeric.optional().nullable(),
					has_more: z.boolean().optional().nullable(),
					next_cursor: z.string().optional().nullable(),
				})
				.optional()
				.nullable(),
		})
		.extend({
			data: z.array(z.looseObject({ id: z.string(), status: z.string() })),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'rl.listSupportedModels': z
		.looseObject({
			data: z.array(
				z.looseObject({ base_model: z.string(), default_gpu_type: z.string() }),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'rl.getTrainingSession': z.looseObject({
		id: z.string(),
		display_name: z.string().optional().nullable(),
		metadata: z.looseObject({
			wandb: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		inference_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		training_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		resume_from_checkpoint_id: z.string().optional().nullable(),
		step: z.union([z.string(), numeric]),
		created_at: z.string(),
		updated_at: z.string(),
		lora_config: z
			.looseObject({
				rank: numeric.optional().nullable(),
				alpha: numeric.optional().nullable(),
				dropout: numeric.optional().nullable(),
				seed: z.union([z.string(), numeric]).optional().nullable(),
				train_unembed: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		model_resources_id: z.string(),
		base_model: z.string(),
		created_by: z.string(),
		policy_state: z.looseObject({
			trainer_step: z.union([z.string(), numeric]),
			target_weights_version: z.union([z.string(), numeric]),
			applied_weights_version: z.union([z.string(), numeric]),
			pending_publish: z.boolean(),
		}),
	}),
	'rl.listCheckpoints': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					session_id: z.string(),
					base_model: z.string(),
					type: z.string(),
					step: z.union([z.string(), numeric]),
					created_at: z.string(),
				}),
			),
			meta: z.looseObject({
				limit: numeric.optional().nullable(),
				has_more: z.boolean().optional().nullable(),
				next_cursor: z.string().optional().nullable(),
			}),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'rl.getCheckpoint': z.looseObject({
		id: z.string(),
		session_id: z.string(),
		base_model: z.string(),
		type: z.string(),
		step: z.union([z.string(), numeric]),
		lora_rank: numeric.optional().nullable(),
		created_at: z.string(),
		inference_registration: z
			.looseObject({
				model: z
					.looseObject({ id: z.string(), revision_id: z.string() })
					.optional()
					.nullable(),
				adapter: z
					.looseObject({ id: z.string(), revision_id: z.string() })
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		training_registration: z
			.looseObject({ id: z.string(), revision_id: z.string() })
			.optional()
			.nullable(),
	}),
	'compute.listAddons': z
		.looseObject({
			add_ons: z.array(
				z.looseObject({
					name: z.string(),
					add_on_type: z.string(),
					config: z.record(z.string(), z.unknown()),
					state: z.record(z.string(), z.unknown()),
				}),
			),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'compute.getAddon': z.looseObject({
		name: z.string(),
		add_on_type: z.string(),
		config: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		state: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
	}),
	'compute.listPassiveHealthCheckAlerts': z
		.looseObject({
			alerts: z.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			),
			next_page_token: z.string(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.list': z
		.looseObject({
			data: z.array(
				z.looseObject({ id: z.string(), name: z.string().nullish() }),
			),
			next_cursor: z.string().nullish(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'account.getIdentity': z.looseObject({
		type: z.string(),
		organization: z
			.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
			.nullish(),
		project: z
			.looseObject({ id: z.string().nullish(), slug: z.string().nullish() })
			.nullish(),
	}),
	'organizations.listEndpoints': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					etag: z.string(),
					trafficSplit: z.array(
						z.looseObject({ deploymentId: z.string(), weight: numeric }),
					),
					visibility: z.string(),
					endpointType: z.string(),
					deployments: z.array(
						z.looseObject({
							id: z.string(),
							modelId: z.string(),
							trafficMode: z.string(),
							state: z.string(),
							name: z.string(),
							createdAt: z.string(),
							autoscaling: z.unknown().and(z.unknown()),
							model: z.string(),
							estimatedEffectiveTrafficShare: numeric,
						}),
					),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'organizations.listModels': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					organizationId: z.string(),
					name: z.string(),
					weights: z.record(z.string(), z.unknown()),
					visibility: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'organizations.getModel': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		weights: z.looseObject({
			type: z.string().optional().nullable(),
			speculatorMechanism: z.string().optional().nullable(),
			draftSpeculatorType: z.string().optional().nullable(),
			architecture: z.string().optional().nullable(),
			contextLength: z.string().optional().nullable(),
			parameters: z
				.looseObject({
					total: z.string(),
					byDtype: z.array(
						z.looseObject({ dtype: z.string(), count: z.string() }),
					),
				})
				.optional()
				.nullable(),
		}),
		baseModelId: z.string().optional().nullable(),
		baseModel: z.string().optional().nullable(),
		visibility: z.string(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.createEndpoint': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		trafficSplit: z.array(
			z.looseObject({ deploymentId: z.string(), weight: numeric }),
		),
		visibility: z.string(),
		endpointType: z.string(),
		deployments: z.array(
			z.looseObject({
				id: z.string(),
				modelId: z.string(),
				trafficMode: z.string(),
				state: z.string(),
				name: z.string(),
				createdAt: z.string(),
				autoscaling: z
					.record(z.string(), z.unknown())
					.and(z.record(z.string(), z.unknown())),
				model: z.string(),
				estimatedEffectiveTrafficShare: numeric,
			}),
		),
		activeRolloutId: z.string().optional().nullable(),
		ipAllowlist: z
			.looseObject({ cidrs: z.array(z.string()) })
			.optional()
			.nullable(),
	}),
	'projects.updateEndpoint': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		trafficSplit: z.array(
			z.looseObject({ deploymentId: z.string(), weight: numeric }),
		),
		visibility: z.string(),
		endpointType: z.string(),
		deployments: z.array(
			z.looseObject({
				id: z.string(),
				modelId: z.string(),
				trafficMode: z.string(),
				state: z.string(),
				name: z.string(),
				createdAt: z.string(),
				autoscaling: z
					.record(z.string(), z.unknown())
					.and(z.record(z.string(), z.unknown())),
				model: z.string(),
				estimatedEffectiveTrafficShare: numeric,
			}),
		),
		activeRolloutId: z.string().optional().nullable(),
		ipAllowlist: z
			.looseObject({ cidrs: z.array(z.string()) })
			.optional()
			.nullable(),
	}),
	'projects.deleteEndpoint': z.record(z.string(), z.unknown()),
	'projects.listDeployments': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					endpointId: z.string(),
					name: z.string(),
					createdAt: z.string(),
					updatedAt: z.string(),
					modelId: z.string(),
					modelRevisionId: z.string(),
					model: z.string(),
					autoscaling: z
						.record(z.string(), z.unknown())
						.and(z.record(z.string(), z.unknown())),
					configId: z.string(),
					config: z.string(),
					etag: z.string(),
					hardware: z.string(),
					trafficMode: z.string(),
					status: z.looseObject({ state: z.string(), message: z.string() }),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.createDeployment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		modelId: z.string(),
		modelRevisionId: z.string(),
		model: z.string(),
		autoscaling: z
			.record(z.string(), z.unknown())
			.and(z.record(z.string(), z.unknown())),
		configId: z.string(),
		config: z.string(),
		speculatorId: z.string().optional().nullable(),
		speculatorRevisionId: z.string().optional().nullable(),
		speculator: z.string().optional().nullable(),
		estimatedEffectiveTrafficShare: numeric.optional().nullable(),
		maxConcurrentRequestsPerReplica: z.string().optional().nullable(),
		inactiveTimeout: numeric.optional().nullable(),
		etag: z.string(),
		hardware: z.string(),
		trafficMode: z.string(),
		runtimeInfo: z.record(z.string(), z.unknown()).optional().nullable(),
		desiredReplicas: numeric.optional().nullable(),
		status: z.looseObject({ state: z.string(), message: z.string() }),
		placement: z
			.union([
				z.looseObject({ inline: z.record(z.string(), z.unknown()) }),
				z.looseObject({ profile: z.string() }),
			])
			.optional()
			.nullable(),
	}),
	'projects.updateDeployment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		modelId: z.string(),
		modelRevisionId: z.string(),
		model: z.string(),
		autoscaling: z
			.record(z.string(), z.unknown())
			.and(z.record(z.string(), z.unknown())),
		configId: z.string(),
		config: z.string(),
		speculatorId: z.string().optional().nullable(),
		speculatorRevisionId: z.string().optional().nullable(),
		speculator: z.string().optional().nullable(),
		estimatedEffectiveTrafficShare: numeric.optional().nullable(),
		maxConcurrentRequestsPerReplica: z.string().optional().nullable(),
		inactiveTimeout: numeric.optional().nullable(),
		etag: z.string(),
		hardware: z.string(),
		trafficMode: z.string(),
		runtimeInfo: z.record(z.string(), z.unknown()).optional().nullable(),
		desiredReplicas: numeric.optional().nullable(),
		status: z.looseObject({ state: z.string(), message: z.string() }),
		placement: z
			.union([
				z.looseObject({ inline: z.record(z.string(), z.unknown()) }),
				z.looseObject({ profile: z.string() }),
			])
			.optional()
			.nullable(),
	}),
	'projects.getDeployment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		modelId: z.string(),
		modelRevisionId: z.string(),
		model: z.string(),
		autoscaling: z
			.record(z.string(), z.unknown())
			.and(z.record(z.string(), z.unknown())),
		configId: z.string(),
		config: z.string(),
		speculatorId: z.string().optional().nullable(),
		speculatorRevisionId: z.string().optional().nullable(),
		speculator: z.string().optional().nullable(),
		estimatedEffectiveTrafficShare: numeric.optional().nullable(),
		maxConcurrentRequestsPerReplica: z.string().optional().nullable(),
		inactiveTimeout: numeric.optional().nullable(),
		etag: z.string(),
		hardware: z.string(),
		trafficMode: z.string(),
		runtimeInfo: z.record(z.string(), z.unknown()).optional().nullable(),
		desiredReplicas: numeric.optional().nullable(),
		status: z.looseObject({ state: z.string(), message: z.string() }),
		placement: z
			.union([
				z.looseObject({ inline: z.record(z.string(), z.unknown()) }),
				z.looseObject({ profile: z.string() }),
			])
			.optional()
			.nullable(),
	}),
	'projects.deleteDeployment': z.record(z.string(), z.unknown()),
	'projects.listAdapters': z
		.looseObject({
			data: z.array(
				z.looseObject({
					adapterModelId: z.string(),
					desiredRevisionId: z.string(),
					perCluster: z.array(
						z.looseObject({
							adapterModelId: z.string(),
							clusterId: z.string(),
							state: z.string(),
							readyPodCount: numeric,
							failedPodCount: numeric,
							totalPodCount: numeric,
						}),
					),
					etag: z.string(),
					id: z.string(),
					servingState: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.addAdapter': z.looseObject({
		adapterModelId: z.string(),
		desiredRevisionId: z.string(),
		perCluster: z.array(
			z.looseObject({
				adapterModelId: z.string(),
				clusterId: z.string(),
				state: z.string(),
				readyPodCount: numeric,
				failedPodCount: numeric,
				totalPodCount: numeric,
			}),
		),
		etag: z.string(),
		adapterModel: z.string().optional().nullable(),
		desiredRevision: z.string().optional().nullable(),
		id: z.string(),
		servingState: z.string(),
	}),
	'projects.getAdapter': z.looseObject({
		adapterModelId: z.string(),
		desiredRevisionId: z.string(),
		perCluster: z.array(
			z.looseObject({
				adapterModelId: z.string(),
				clusterId: z.string(),
				state: z.string(),
				readyPodCount: numeric,
				failedPodCount: numeric,
				totalPodCount: numeric,
			}),
		),
		etag: z.string(),
		adapterModel: z.string().optional().nullable(),
		desiredRevision: z.string().optional().nullable(),
		id: z.string(),
		servingState: z.string(),
	}),
	'projects.removeAdapter': z.record(z.string(), z.unknown()),
	'projects.updateAdapter': z.looseObject({
		adapterModelId: z.string(),
		desiredRevisionId: z.string(),
		perCluster: z.array(
			z.looseObject({
				adapterModelId: z.string(),
				clusterId: z.string(),
				state: z.string(),
				readyPodCount: numeric,
				failedPodCount: numeric,
				totalPodCount: numeric,
			}),
		),
		etag: z.string(),
		adapterModel: z.string().optional().nullable(),
		desiredRevision: z.string().optional().nullable(),
		id: z.string(),
		servingState: z.string(),
	}),
	'projects.createRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.previewRolloutDefaults': z.looseObject({
		spec: rollout,
		estimatedEffectiveSteps: z
			.array(z.looseObject({ traffic: numeric }))
			.optional()
			.nullable(),
		frozenPair: z.boolean().optional().nullable(),
		estimatedSeedPercent: numeric.optional().nullable(),
		sourceReplicas: numeric,
		targetReplicas: numeric,
		targetMinReplicas: numeric,
		targetMaxReplicas: numeric,
		warnings: z.array(z.looseObject({ code: z.string(), message: z.string() })),
		landingMinReplicas: numeric.optional().nullable(),
		landingMaxReplicas: numeric.optional().nullable(),
	}),
	'projects.deleteRollout': z.record(z.string(), z.unknown()),
	'projects.startRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.pauseRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.resumeRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.cancelRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.promoteRollout': z.looseObject({
		id: z.string(),
		endpointId: z.string(),
		sourceDeploymentId: z.string(),
		targetDeploymentId: z.string(),
		strategy: z.string(),
		state: z.string(),
		currentStep: numeric.optional().nullable(),
		currentTrafficPercent: numeric.optional().nullable(),
		createdAt: z.string(),
		startedAt: z.string().optional().nullable(),
		completedAt: z.string().optional().nullable(),
		etag: z.string().optional().nullable(),
		status: z.looseObject({
			totalSteps: numeric,
			steps: z.array(z.record(z.string(), z.unknown())),
		}),
		pauseInfo: z.looseObject({ pausedAt: z.string() }).optional().nullable(),
		maxSurge: numeric.optional().nullable(),
		maxUnavailable: numeric.optional().nullable(),
	}),
	'projects.createAbExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		members: z.array(
			z.looseObject({
				deploymentId: z.string(),
				role: z.string(),
				percent: numeric,
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.updateAbExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		members: z.array(
			z.looseObject({
				deploymentId: z.string(),
				role: z.string(),
				percent: numeric,
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.deleteAbExperiment': z.record(z.string(), z.unknown()),
	'projects.createShadowExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		source: z.looseObject({
			endpoint: z.looseObject({
				sampling: z.union([z.unknown(), z.unknown(), z.unknown(), z.unknown()]),
			}),
		}),
		targets: z.array(
			z.looseObject({
				id: z.string(),
				experimentId: z.string(),
				name: z.string(),
				targetDeploymentId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				etag: z.string(),
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		state: z.string(),
	}),
	'projects.updateShadowExperiment': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		endpointId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		source: z.looseObject({
			endpoint: z.looseObject({
				sampling: z.union([z.unknown(), z.unknown(), z.unknown(), z.unknown()]),
			}),
		}),
		targets: z.array(
			z.looseObject({
				id: z.string(),
				experimentId: z.string(),
				name: z.string(),
				targetDeploymentId: z.string(),
				createdAt: z.string(),
				updatedAt: z.string(),
				etag: z.string(),
			}),
		),
		createdBy: z.string(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
		state: z.string(),
	}),
	'projects.deleteShadowExperiment': z.record(z.string(), z.unknown()),
	'projects.createTarget': z.looseObject({
		id: z.string(),
		experimentId: z.string(),
		name: z.string(),
		targetDeploymentId: z.string(),
		description: z.string().optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.updateTarget': z.looseObject({
		id: z.string(),
		experimentId: z.string(),
		name: z.string(),
		targetDeploymentId: z.string(),
		description: z.string().optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.deleteTarget': z.record(z.string(), z.unknown()),
	'projects.createModel': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		weights: z.looseObject({
			type: z.string().optional().nullable(),
			speculatorMechanism: z.string().optional().nullable(),
			draftSpeculatorType: z.string().optional().nullable(),
			architecture: z.string().optional().nullable(),
			contextLength: z.string().optional().nullable(),
			parameters: z
				.looseObject({
					total: z.string(),
					byDtype: z.array(
						z.looseObject({ dtype: z.string(), count: z.string() }),
					),
				})
				.optional()
				.nullable(),
		}),
		baseModelId: z.string().optional().nullable(),
		baseModel: z.string().optional().nullable(),
		visibility: z.string(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.deleteModel': z.record(z.string(), z.unknown()),
	'projects.updateModel': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		description: z.string().optional().nullable(),
		weights: z.looseObject({
			type: z.string().optional().nullable(),
			speculatorMechanism: z.string().optional().nullable(),
			draftSpeculatorType: z.string().optional().nullable(),
			architecture: z.string().optional().nullable(),
			contextLength: z.string().optional().nullable(),
			parameters: z
				.looseObject({
					total: z.string(),
					byDtype: z.array(
						z.looseObject({ dtype: z.string(), count: z.string() }),
					),
				})
				.optional()
				.nullable(),
		}),
		baseModelId: z.string().optional().nullable(),
		baseModel: z.string().optional().nullable(),
		visibility: z.string(),
		createdAt: z.string().optional().nullable(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.listModelFiles': z
		.looseObject({
			data: z.array(z.record(z.string(), z.unknown())),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
			revisionId: z.string().optional().nullable(),
			revisionCreatedAt: z.string().optional().nullable(),
			totalSizeBytes: z.string().optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.listRemoteModelUploads': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					projectId: z.string(),
					modelId: z.string(),
					remoteUrl: z.string(),
					status: z.string(),
					createdAt: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'projects.createRemoteModelUpload': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		modelId: z.string(),
		remoteUrl: z.string(),
		status: z.string(),
		statusMessage: z.string().optional().nullable(),
		restartCount: numeric.optional().nullable(),
		maxRestarts: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.getRemoteModelUpload': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		modelId: z.string(),
		remoteUrl: z.string(),
		status: z.string(),
		statusMessage: z.string().optional().nullable(),
		restartCount: numeric.optional().nullable(),
		maxRestarts: numeric.optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string().optional().nullable(),
	}),
	'projects.listRemoteModelUploadEvents': z
		.looseObject({
			data: z.array(
				z.looseObject({
					id: z.string(),
					createdAt: z.string(),
					level: z.string(),
					type: z.string(),
					message: z.string(),
				}),
			),
			next_cursor: z.string().optional().nullable(),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'deployments.listVolumes': z
		.looseObject({
			data: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			object: z.unknown().optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'deployments.createVolume': z.looseObject({
		content: z
			.looseObject({
				files: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				origin: z
					.looseObject({
						s3: z.looseObject({ role_arn: z.string(), uri: z.string() }),
					})
					.optional()
					.nullable(),
				source_prefix: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		created_at: z.string().optional().nullable(),
		current_version: numeric.optional().nullable(),
		id: z.string().optional().nullable(),
		mounted_by: z.array(z.string()).optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
		status_message: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		updated_at: z.string().optional().nullable(),
		version_history: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'deployments.deleteVolume': z.record(z.string(), z.unknown()),
	'deployments.getVolume': z.looseObject({
		content: z
			.looseObject({
				files: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				origin: z
					.looseObject({
						s3: z.looseObject({ role_arn: z.string(), uri: z.string() }),
					})
					.optional()
					.nullable(),
				source_prefix: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		created_at: z.string().optional().nullable(),
		current_version: numeric.optional().nullable(),
		id: z.string().optional().nullable(),
		mounted_by: z.array(z.string()).optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
		status_message: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		updated_at: z.string().optional().nullable(),
		version_history: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'deployments.updateVolume': z.looseObject({
		content: z
			.looseObject({
				files: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
				origin: z
					.looseObject({
						s3: z.looseObject({ role_arn: z.string(), uri: z.string() }),
					})
					.optional()
					.nullable(),
				source_prefix: z.string().optional().nullable(),
				type: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		created_at: z.string().optional().nullable(),
		current_version: numeric.optional().nullable(),
		id: z.string().optional().nullable(),
		mounted_by: z.array(z.string()).optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.string().optional().nullable(),
		status: z.string().optional().nullable(),
		status_message: z.string().optional().nullable(),
		type: z.string().optional().nullable(),
		updated_at: z.string().optional().nullable(),
		version_history: z.record(z.string(), z.unknown()).optional().nullable(),
	}),
	'files.download': download,
	'files.upload': z.looseObject({
		id: z.string(),
		object: z.unknown().optional(),
		created_at: numeric,
		filename: z.string(),
		bytes: numeric,
		purpose: z.string(),
		FileType: z.string(),
		processing_status: z.string().optional().nullable(),
		validation_report: z
			.looseObject({
				valid: z.boolean(),
				dataset_format: z.string().optional().nullable(),
				dataset_has_sample_weights: z.boolean().optional().nullable(),
				dataset_has_message_weights: z.boolean().optional().nullable(),
				dataset_is_multimodal: z.boolean().optional().nullable(),
				dataset_has_tools: z.boolean().optional().nullable(),
				dataset_has_parallel_tool_calls: z.boolean().optional().nullable(),
				dataset_has_reasoning: z.boolean().optional().nullable(),
				nlines: numeric.optional().nullable(),
				file_id: z.string().optional().nullable(),
				error_type: z.string().optional().nullable(),
				error: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'fineTunes.createJob': z.looseObject({
		id: z.string(),
		status: z.string(),
		created_at: z.string(),
		updated_at: z.string(),
		started_at: z.string().optional().nullable(),
		user_id: z.string(),
		owner_address: z.string().optional().nullable(),
		total_price: numeric.optional().nullable(),
		token_count: numeric.optional().nullable(),
		events: z
			.array(
				z.looseObject({
					object: z.unknown().optional(),
					created_at: z.string(),
					message: z.string(),
					type: z.string(),
				}),
			)
			.optional()
			.nullable(),
		training_file: z.string().optional().nullable(),
		validation_file: z.string().optional().nullable(),
		packing: z.boolean().optional().nullable(),
		max_seq_length: numeric.optional().nullable(),
		model: z.string().optional().nullable(),
		model_output_name: z.string().optional().nullable(),
		suffix: z.string().optional().nullable(),
		n_epochs: numeric.optional().nullable(),
		n_evals: numeric.optional().nullable(),
		n_checkpoints: numeric.optional().nullable(),
		batch_size: numeric.optional().nullable(),
		training_type: z
			.union([
				z.looseObject({ type: z.string() }),
				z.looseObject({
					type: z.string(),
					lora_r: numeric,
					lora_alpha: numeric,
				}),
			])
			.optional()
			.nullable(),
		training_method: z
			.union([
				z.looseObject({
					method: z.string(),
					train_on_inputs: z.union([z.boolean(), z.string()]),
				}),
				z.looseObject({ method: z.string() }),
			])
			.optional()
			.nullable(),
		learning_rate: numeric.optional().nullable(),
		lr_scheduler: z
			.looseObject({
				lr_scheduler_type: z.string(),
				lr_scheduler_args: z
					.union([
						z.record(z.string(), z.unknown()),
						z.looseObject({ min_lr_ratio: numeric, num_cycles: numeric }),
					])
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		warmup_ratio: numeric.optional().nullable(),
		max_grad_norm: numeric.optional().nullable(),
		weight_decay: numeric.optional().nullable(),
		random_seed: numeric.optional().nullable(),
		wandb_project_name: z.string().optional().nullable(),
		wandb_name: z.string().optional().nullable(),
		from_checkpoint: z.string().optional().nullable(),
		from_hf_model: z.string().optional().nullable(),
		hf_model_revision: z.string().optional().nullable(),
		progress: z
			.looseObject({
				estimate_available: z.boolean(),
				seconds_remaining: numeric,
			})
			.optional()
			.nullable(),
		early_stopped: z.boolean().optional().nullable(),
		early_stopping_best_step: numeric.optional().nullable(),
		early_stopping_best_metric: numeric.optional().nullable(),
	}),
	'fineTunes.estimatePrice': z.union([
		z.looseObject({
			estimation_available: z.boolean(),
			estimated_total_price: numeric.optional().nullable(),
			allowed_to_proceed: z.boolean().optional().nullable(),
			user_limit: numeric.optional().nullable(),
			estimated_train_token_count: numeric.optional().nullable(),
			estimated_eval_token_count: numeric.optional().nullable(),
		}),
		z.looseObject({
			estimation_available: z.boolean(),
			unavailable_reason: z.string(),
		}),
	]),
	'fineTunes.previewTokenizedData': z.looseObject({
		model: z.string(),
		dataset_format: z.string(),
		max_seq_length: numeric,
		train_on_inputs: z.boolean(),
		rows: z.array(
			z.looseObject({
				input_ids: z.array(numeric),
				tokens: z.array(z.string()),
				labels: z.array(numeric),
				trained_spans: z.array(z.array(numeric)),
				num_tokens: numeric,
				num_trained_tokens: numeric,
				truncated: z.boolean(),
			}),
		),
	}),
	'fineTunes.delete': z.looseObject({
		message: z.string().optional().nullable(),
	}),
	'fineTunes.downloadTokenizedDataset': z.looseObject({
		url: z.string(),
		filename: z.string(),
		size: numeric,
		content_type: z.string(),
		expires_at: z.string(),
	}),
	'shaping.createQuantizationJob': z
		.looseObject({
			id: z.string(),
			job_type: z.string(),
			status: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			user_id: z.string(),
		})
		.and(
			z.looseObject({
				params: z.looseObject({
					inputs: z.record(z.string(), z.unknown()),
					configuration: z.looseObject({
						user_id: z.string(),
						model_project_id: z.string(),
						model_revision_id: z.string(),
						model_name: z.string(),
						base_object_id: z.string(),
						base_revision_id: z.string(),
						base_model_name: z.string(),
					}),
				}),
				results: z.record(z.string(), z.unknown()).optional().nullable(),
				events: z.array(
					z
						.looseObject({
							object: z.string(),
							created_at: z.string(),
							level: z.string(),
							message: z.string(),
							type: z.string(),
						})
						.and(z.record(z.string(), z.unknown())),
				),
			}),
		),
	'shaping.estimateQuantizationJob': z.looseObject({
		price_usd: numeric,
		time_hours: numeric,
		credit_limit: numeric,
		allowed_to_proceed: z.boolean(),
	}),
	'shaping.cancelJob': z
		.looseObject({
			id: z.string(),
			job_type: z.string(),
			status: z.string(),
			created_at: z.string(),
			updated_at: z.string(),
			user_id: z.string(),
		})
		.and(
			z.looseObject({
				params: z.looseObject({
					inputs: z.record(z.string(), z.unknown()),
					configuration: z.looseObject({
						user_id: z.string(),
						model_project_id: z.string(),
						model_revision_id: z.string(),
						model_name: z.string(),
						base_object_id: z.string(),
						base_revision_id: z.string(),
						base_model_name: z.string(),
					}),
				}),
				results: z.record(z.string(), z.unknown()).optional().nullable(),
				events: z.array(
					z
						.looseObject({
							object: z.string(),
							created_at: z.string(),
							level: z.string(),
							message: z.string(),
							type: z.string(),
						})
						.and(z.record(z.string(), z.unknown())),
				),
			}),
		),
	'audio.synthesizeSpeech': download,
	'audio.transcribe': z.looseObject({ text: z.string() }),
	'audio.translate': z.looseObject({ text: z.string() }),
	'compute.createCluster': z.looseObject({
		cluster_id: z.string(),
		cluster_type: z.string(),
		region: z.string(),
		gpu_type: z.string(),
		cluster_name: z.string(),
		duration_hours: numeric.optional().nullable(),
		volumes: z.array(
			z.looseObject({
				volume_id: z.string(),
				volume_name: z.string(),
				size_tib: numeric,
				status: z.string(),
			}),
		),
		status: z.string(),
		control_plane_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				memory_gib: numeric,
				network: z.string(),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		gpu_worker_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				num_gpus: numeric,
				memory_gib: numeric,
				networks: z.array(z.string()),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		num_gpus: numeric,
		slurm_shm_size_gib: numeric.optional().nullable(),
		capacity_pool_id: z.string().optional().nullable(),
		reservation_start_time: z.string().optional().nullable(),
		reservation_end_time: z.string().optional().nullable(),
		install_traefik: z.boolean().optional().nullable(),
		cuda_version: z.string(),
		nvidia_driver_version: z.string(),
		created_at: z.string().optional().nullable(),
		oidc_config: z
			.looseObject({
				issuer_url: z.string(),
				client_id: z.string(),
				username_claim: z.string(),
				username_prefix: z.string(),
				group_claim: z.string(),
				group_prefix: z.string(),
				ca_cert: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		project_id: z.string(),
		cluster_config: z
			.looseObject({
				load_balancer: z.string(),
				kubernetes_dashboard_enabled: z.boolean().optional().nullable(),
				jumphost_enabled: z.boolean().optional().nullable(),
				slurm_startup_scripts: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				ingress: z.record(z.string(), z.unknown()).optional().nullable(),
				observability: z.record(z.string(), z.unknown()).optional().nullable(),
				gpu_operator_version: z.string().optional().nullable(),
				network_operator_version: z.string().optional().nullable(),
				ssh_ca_enabled: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		num_cpu_workers: numeric,
		phase_transitions: z.array(
			z.looseObject({ phase: z.string(), transition_time: z.string() }),
		),
		desired_preemptible_gpus: numeric,
		allocated_preemptible_gpus: numeric,
		billing_type: z.string(),
		add_ons: z.array(
			z.looseObject({
				name: z.string(),
				add_on_type: z.string(),
				config: z.record(z.string(), z.unknown()),
				state: z.record(z.string(), z.unknown()),
			}),
		),
		machine_cluster_id: z.string().optional().nullable(),
		first_ready_at: z.string().optional().nullable(),
		is_in_substrate: z.boolean().optional().nullable(),
		control_plane_ready: z.boolean().optional().nullable(),
		ums_project_id: z.string().optional().nullable(),
		ums_org_id: z.string().optional().nullable(),
		os_image: z.string().optional().nullable(),
		nvidia_driver_version_id: z.string().optional().nullable(),
		num_capacity_pool_gpus: numeric,
		num_reserved_gpus: numeric,
		deleted_gpu_worker_nodes: z
			.array(
				z.looseObject({
					node_id: z.string(),
					status: z.string(),
					host_name: z.string(),
					num_cpu_cores: numeric,
					num_gpus: numeric,
					memory_gib: numeric,
					networks: z.array(z.string()),
					phase_transitions: z.array(
						z.looseObject({ phase: z.string(), transition_time: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		node_lifecycle_events: z
			.array(
				z.looseObject({
					node_id: z.string(),
					reason: z.string(),
					message: z.string(),
					timestamp: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.updateCluster': z.looseObject({
		cluster_id: z.string(),
		cluster_type: z.string(),
		region: z.string(),
		gpu_type: z.string(),
		cluster_name: z.string(),
		duration_hours: numeric.optional().nullable(),
		volumes: z.array(
			z.looseObject({
				volume_id: z.string(),
				volume_name: z.string(),
				size_tib: numeric,
				status: z.string(),
			}),
		),
		status: z.string(),
		control_plane_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				memory_gib: numeric,
				network: z.string(),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		gpu_worker_nodes: z.array(
			z.looseObject({
				node_id: z.string(),
				status: z.string(),
				host_name: z.string(),
				num_cpu_cores: numeric,
				num_gpus: numeric,
				memory_gib: numeric,
				networks: z.array(z.string()),
				phase_transitions: z.array(
					z.looseObject({ phase: z.string(), transition_time: z.string() }),
				),
			}),
		),
		num_gpus: numeric,
		slurm_shm_size_gib: numeric.optional().nullable(),
		capacity_pool_id: z.string().optional().nullable(),
		reservation_start_time: z.string().optional().nullable(),
		reservation_end_time: z.string().optional().nullable(),
		install_traefik: z.boolean().optional().nullable(),
		cuda_version: z.string(),
		nvidia_driver_version: z.string(),
		created_at: z.string().optional().nullable(),
		oidc_config: z
			.looseObject({
				issuer_url: z.string(),
				client_id: z.string(),
				username_claim: z.string(),
				username_prefix: z.string(),
				group_claim: z.string(),
				group_prefix: z.string(),
				ca_cert: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
		project_id: z.string(),
		cluster_config: z
			.looseObject({
				load_balancer: z.string(),
				kubernetes_dashboard_enabled: z.boolean().optional().nullable(),
				jumphost_enabled: z.boolean().optional().nullable(),
				slurm_startup_scripts: z
					.record(z.string(), z.unknown())
					.optional()
					.nullable(),
				ingress: z.record(z.string(), z.unknown()).optional().nullable(),
				observability: z.record(z.string(), z.unknown()).optional().nullable(),
				gpu_operator_version: z.string().optional().nullable(),
				network_operator_version: z.string().optional().nullable(),
				ssh_ca_enabled: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		num_cpu_workers: numeric,
		phase_transitions: z.array(
			z.looseObject({ phase: z.string(), transition_time: z.string() }),
		),
		desired_preemptible_gpus: numeric,
		allocated_preemptible_gpus: numeric,
		billing_type: z.string(),
		add_ons: z.array(
			z.looseObject({
				name: z.string(),
				add_on_type: z.string(),
				config: z.record(z.string(), z.unknown()),
				state: z.record(z.string(), z.unknown()),
			}),
		),
		machine_cluster_id: z.string().optional().nullable(),
		first_ready_at: z.string().optional().nullable(),
		is_in_substrate: z.boolean().optional().nullable(),
		control_plane_ready: z.boolean().optional().nullable(),
		ums_project_id: z.string().optional().nullable(),
		ums_org_id: z.string().optional().nullable(),
		os_image: z.string().optional().nullable(),
		nvidia_driver_version_id: z.string().optional().nullable(),
		num_capacity_pool_gpus: numeric,
		num_reserved_gpus: numeric,
		deleted_gpu_worker_nodes: z
			.array(
				z.looseObject({
					node_id: z.string(),
					status: z.string(),
					host_name: z.string(),
					num_cpu_cores: numeric,
					num_gpus: numeric,
					memory_gib: numeric,
					networks: z.array(z.string()),
					phase_transitions: z.array(
						z.looseObject({ phase: z.string(), transition_time: z.string() }),
					),
				}),
			)
			.optional()
			.nullable(),
		node_lifecycle_events: z
			.array(
				z.looseObject({
					node_id: z.string(),
					reason: z.string(),
					message: z.string(),
					timestamp: z.string(),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.deleteCluster': z.looseObject({ cluster_id: z.string() }),
	'compute.updateVolume': z.looseObject({
		volume_id: z.string(),
		volume_name: z.string(),
		size_tib: numeric,
		status: z.string(),
	}),
	'compute.createVolume': z.looseObject({
		volume_id: z.string(),
		volume_name: z.string(),
		size_tib: numeric,
		status: z.string(),
	}),
	'compute.deleteVolume': z.looseObject({ success: z.boolean() }),
	'queue.cancelJob': z.looseObject({ status: z.string() }),
	'queue.clear': z.looseObject({ canceled_count: numeric }),
	'queue.submitJob': z.looseObject({ requestId: z.string() }),
	'rl.createModelResources': z.looseObject({
		id: z.string(),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		status_details: z.looseObject({
			queue_position: numeric.optional().nullable(),
		}),
		base_model: z.string(),
		base_weights_ref: z.string().optional().nullable(),
		compute_config: z.looseObject({
			num_generator_replicas: numeric,
			gpu_type: z.string().optional().nullable(),
			num_trainer_replicas: numeric,
		}),
		lora_enabled: z.boolean(),
		created_at: z.string(),
		updated_at: z.string(),
		optimizer_config: z.looseObject({
			adam: z.record(z.string(), z.unknown()).optional().nullable(),
			muon: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		created_by: z.string(),
		inactive_timeout: numeric,
		expires_at: z.string().optional().nullable(),
	}),
	'rl.estimateModelResourcesCost': z.looseObject({
		price_per_hour: numeric,
		currency: z.string(),
	}),
	'rl.stopModelResources': z.looseObject({
		id: z.string(),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		status_details: z.looseObject({
			queue_position: numeric.optional().nullable(),
		}),
		base_model: z.string(),
		base_weights_ref: z.string().optional().nullable(),
		compute_config: z.looseObject({
			num_generator_replicas: numeric,
			gpu_type: z.string().optional().nullable(),
			num_trainer_replicas: numeric,
		}),
		lora_enabled: z.boolean(),
		created_at: z.string(),
		updated_at: z.string(),
		optimizer_config: z.looseObject({
			adam: z.record(z.string(), z.unknown()).optional().nullable(),
			muon: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		created_by: z.string(),
		inactive_timeout: numeric,
		expires_at: z.string().optional().nullable(),
	}),
	'rl.extendModelResourcesExpiry': z.looseObject({
		id: z.string(),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		status_details: z.looseObject({
			queue_position: numeric.optional().nullable(),
		}),
		base_model: z.string(),
		base_weights_ref: z.string().optional().nullable(),
		compute_config: z.looseObject({
			num_generator_replicas: numeric,
			gpu_type: z.string().optional().nullable(),
			num_trainer_replicas: numeric,
		}),
		lora_enabled: z.boolean(),
		created_at: z.string(),
		updated_at: z.string(),
		optimizer_config: z.looseObject({
			adam: z.record(z.string(), z.unknown()).optional().nullable(),
			muon: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		created_by: z.string(),
		inactive_timeout: numeric,
		expires_at: z.string().optional().nullable(),
	}),
	'rl.estimateRollout': z.looseObject({
		wall_seconds: numeric,
		allocated_gpu_hours: numeric,
		submitted_prompt_tokens: z.union([z.string(), numeric]),
		generated_tokens: z.union([z.string(), numeric]),
		effective_decode_tokens_per_second: numeric,
		effective_distinct_prompts_per_replica: numeric,
		effective_episodes_per_prompt: numeric,
		effective_shared_prefix_tokens: numeric,
		lora_enabled: z.boolean(),
		billed_gpu_hours: numeric,
		estimated_price: numeric,
		currency: z.string(),
		effective_prefill_tokens_per_second: numeric,
	}),
	'rl.startTrainingSession': z.looseObject({
		id: z.string(),
		display_name: z.string().optional().nullable(),
		metadata: z.looseObject({
			wandb: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		inference_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		training_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		resume_from_checkpoint_id: z.string().optional().nullable(),
		step: z.union([z.string(), numeric]),
		created_at: z.string(),
		updated_at: z.string(),
		lora_config: z
			.looseObject({
				rank: numeric.optional().nullable(),
				alpha: numeric.optional().nullable(),
				dropout: numeric.optional().nullable(),
				seed: z.union([z.string(), numeric]).optional().nullable(),
				train_unembed: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		model_resources_id: z.string(),
		base_model: z.string(),
		created_by: z.string(),
		policy_state: z.looseObject({
			trainer_step: z.union([z.string(), numeric]),
			target_weights_version: z.union([z.string(), numeric]),
			applied_weights_version: z.union([z.string(), numeric]),
			pending_publish: z.boolean(),
		}),
	}),
	'rl.updateTrainingSession': z.looseObject({
		id: z.string(),
		display_name: z.string().optional().nullable(),
		metadata: z.looseObject({
			wandb: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		inference_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		training_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		resume_from_checkpoint_id: z.string().optional().nullable(),
		step: z.union([z.string(), numeric]),
		created_at: z.string(),
		updated_at: z.string(),
		lora_config: z
			.looseObject({
				rank: numeric.optional().nullable(),
				alpha: numeric.optional().nullable(),
				dropout: numeric.optional().nullable(),
				seed: z.union([z.string(), numeric]).optional().nullable(),
				train_unembed: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		model_resources_id: z.string(),
		base_model: z.string(),
		created_by: z.string(),
		policy_state: z.looseObject({
			trainer_step: z.union([z.string(), numeric]),
			target_weights_version: z.union([z.string(), numeric]),
			applied_weights_version: z.union([z.string(), numeric]),
			pending_publish: z.boolean(),
		}),
	}),
	'rl.stopTrainingSession': z.looseObject({
		id: z.string(),
		display_name: z.string().optional().nullable(),
		metadata: z.looseObject({
			wandb: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		status: z.string(),
		error: z
			.looseObject({
				code: z.string(),
				message: z.string(),
				occurred_at: z.string(),
			})
			.optional()
			.nullable(),
		inference_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		training_checkpoints: z.array(
			z.looseObject({
				id: z.string(),
				step: z.union([z.string(), numeric]),
				created_at: z.string(),
			}),
		),
		resume_from_checkpoint_id: z.string().optional().nullable(),
		step: z.union([z.string(), numeric]),
		created_at: z.string(),
		updated_at: z.string(),
		lora_config: z
			.looseObject({
				rank: numeric.optional().nullable(),
				alpha: numeric.optional().nullable(),
				dropout: numeric.optional().nullable(),
				seed: z.union([z.string(), numeric]).optional().nullable(),
				train_unembed: z.boolean().optional().nullable(),
			})
			.optional()
			.nullable(),
		model_resources_id: z.string(),
		base_model: z.string(),
		created_by: z.string(),
		policy_state: z.looseObject({
			trainer_step: z.union([z.string(), numeric]),
			target_weights_version: z.union([z.string(), numeric]),
			applied_weights_version: z.union([z.string(), numeric]),
			pending_publish: z.boolean(),
		}),
	}),
	'rl.getForwardBackwardOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				loss: numeric,
				metrics: z.record(z.string(), z.unknown()).optional().nullable(),
				loss_fn_outputs: z
					.array(z.looseObject({ tensors: z.record(z.string(), z.unknown()) }))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getOptimStepOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({ step: z.union([z.string(), numeric]) })
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getWeightsSyncOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({ weights_version: z.union([z.string(), numeric]) })
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getSample': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				results: z.array(
					z.looseObject({
						sequences: z.array(
							z.looseObject({
								tokens: z.array(z.unknown()),
								stop_reason: z.string(),
								prompt_cache_hit_tokens: numeric,
							}),
						),
						policy_segments: z.array(
							z.looseObject({ version: numeric, start_token: numeric }),
						),
					}),
				),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.forwardBackward': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				loss: numeric,
				metrics: z.record(z.string(), z.unknown()).optional().nullable(),
				loss_fn_outputs: z
					.array(z.looseObject({ tensors: z.record(z.string(), z.unknown()) }))
					.optional()
					.nullable(),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.customForwardBackward': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z.record(z.string(), z.unknown()).optional().nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getCustomForwardBackwardOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z.record(z.string(), z.unknown()).optional().nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.optimStep': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({ step: z.union([z.string(), numeric]) })
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.weightsSync': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({ weights_version: z.union([z.string(), numeric]) })
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.sample': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				results: z.array(
					z.looseObject({
						sequences: z.array(
							z.looseObject({
								tokens: z.array(z.unknown()),
								stop_reason: z.string(),
								prompt_cache_hit_tokens: numeric,
							}),
						),
						policy_segments: z.array(
							z.looseObject({ version: numeric, start_token: numeric }),
						),
					}),
				),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.createInferenceCheckpoint': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				checkpoint: z.looseObject({
					id: z.string(),
					step: z.union([z.string(), numeric]),
					created_at: z.string(),
				}),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getInferenceCheckpointOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				checkpoint: z.looseObject({
					id: z.string(),
					step: z.union([z.string(), numeric]),
					created_at: z.string(),
				}),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.createTrainingCheckpoint': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				checkpoint: z.looseObject({
					id: z.string(),
					step: z.union([z.string(), numeric]),
					created_at: z.string(),
				}),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.getTrainingCheckpointOperation': z.looseObject({
		id: z.string(),
		status: z.string(),
		output: z
			.looseObject({
				checkpoint: z.looseObject({
					id: z.string(),
					step: z.union([z.string(), numeric]),
					created_at: z.string(),
				}),
			})
			.optional()
			.nullable(),
		error: z
			.looseObject({
				code: z.string().optional().nullable(),
				message: z.string().optional().nullable(),
			})
			.optional()
			.nullable(),
	}),
	'rl.downloadCheckpoint': z.looseObject({
		data: z.array(
			z.looseObject({
				filename: z.string(),
				url: z.string(),
				size: z.union([z.string(), numeric]),
			}),
		),
	}),
	'compute.createAddon': z.looseObject({
		name: z.string(),
		add_on_type: z.string(),
		config: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		state: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
	}),
	'compute.updateAddon': z.looseObject({
		name: z.string(),
		add_on_type: z.string(),
		config: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
		state: z.looseObject({
			dashboard: z.record(z.string(), z.unknown()).optional().nullable(),
			ingress: z.record(z.string(), z.unknown()).optional().nullable(),
			slurm_web: z.record(z.string(), z.unknown()).optional().nullable(),
			headlamp: z.record(z.string(), z.unknown()).optional().nullable(),
		}),
	}),
	'compute.deleteAddon': z.record(z.string(), z.unknown()),
	'compute.listRemediations': z
		.looseObject({
			remediations: z.array(
				z.looseObject({
					id: z.string(),
					cluster_id: z.string(),
					instance_id: z.string(),
					mode: z.string(),
					trigger: z.string(),
					state: z.string(),
				}),
			),
			next_page_token: z.string(),
			has_next: z.boolean(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'compute.createRemediation': z.looseObject({
		id: z.string(),
		cluster_id: z.string(),
		instance_id: z.string(),
		mode: z.string(),
		trigger: z.string(),
		state: z.string(),
		reason: z.string().optional().nullable(),
		active_health_check_run_id: z.string().optional().nullable(),
		passive_health_check_event_id: z.string().optional().nullable(),
		requested_by: z.string().optional().nullable(),
		create_time: z.string().optional().nullable(),
		reviewed_by: z.string().optional().nullable(),
		review_time: z.string().optional().nullable(),
		review_comment: z.string().optional().nullable(),
		start_time: z.string().optional().nullable(),
		end_time: z.string().optional().nullable(),
		error_message: z.string().optional().nullable(),
		update_time: z.string().optional().nullable(),
		instance_name: z.string().optional().nullable(),
		linked_alerts: z
			.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.getRemediation': z.looseObject({
		id: z.string(),
		cluster_id: z.string(),
		instance_id: z.string(),
		mode: z.string(),
		trigger: z.string(),
		state: z.string(),
		reason: z.string().optional().nullable(),
		active_health_check_run_id: z.string().optional().nullable(),
		passive_health_check_event_id: z.string().optional().nullable(),
		requested_by: z.string().optional().nullable(),
		create_time: z.string().optional().nullable(),
		reviewed_by: z.string().optional().nullable(),
		review_time: z.string().optional().nullable(),
		review_comment: z.string().optional().nullable(),
		start_time: z.string().optional().nullable(),
		end_time: z.string().optional().nullable(),
		error_message: z.string().optional().nullable(),
		update_time: z.string().optional().nullable(),
		instance_name: z.string().optional().nullable(),
		linked_alerts: z
			.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.approveRemediation': z.looseObject({
		id: z.string(),
		cluster_id: z.string(),
		instance_id: z.string(),
		mode: z.string(),
		trigger: z.string(),
		state: z.string(),
		reason: z.string().optional().nullable(),
		active_health_check_run_id: z.string().optional().nullable(),
		passive_health_check_event_id: z.string().optional().nullable(),
		requested_by: z.string().optional().nullable(),
		create_time: z.string().optional().nullable(),
		reviewed_by: z.string().optional().nullable(),
		review_time: z.string().optional().nullable(),
		review_comment: z.string().optional().nullable(),
		start_time: z.string().optional().nullable(),
		end_time: z.string().optional().nullable(),
		error_message: z.string().optional().nullable(),
		update_time: z.string().optional().nullable(),
		instance_name: z.string().optional().nullable(),
		linked_alerts: z
			.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.cancelRemediation': z.looseObject({
		id: z.string(),
		cluster_id: z.string(),
		instance_id: z.string(),
		mode: z.string(),
		trigger: z.string(),
		state: z.string(),
		reason: z.string().optional().nullable(),
		active_health_check_run_id: z.string().optional().nullable(),
		passive_health_check_event_id: z.string().optional().nullable(),
		requested_by: z.string().optional().nullable(),
		create_time: z.string().optional().nullable(),
		reviewed_by: z.string().optional().nullable(),
		review_time: z.string().optional().nullable(),
		review_comment: z.string().optional().nullable(),
		start_time: z.string().optional().nullable(),
		end_time: z.string().optional().nullable(),
		error_message: z.string().optional().nullable(),
		update_time: z.string().optional().nullable(),
		instance_name: z.string().optional().nullable(),
		linked_alerts: z
			.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			)
			.optional()
			.nullable(),
	}),
	'compute.rejectRemediation': z.looseObject({
		id: z.string(),
		cluster_id: z.string(),
		instance_id: z.string(),
		mode: z.string(),
		trigger: z.string(),
		state: z.string(),
		reason: z.string().optional().nullable(),
		active_health_check_run_id: z.string().optional().nullable(),
		passive_health_check_event_id: z.string().optional().nullable(),
		requested_by: z.string().optional().nullable(),
		create_time: z.string().optional().nullable(),
		reviewed_by: z.string().optional().nullable(),
		review_time: z.string().optional().nullable(),
		review_comment: z.string().optional().nullable(),
		start_time: z.string().optional().nullable(),
		end_time: z.string().optional().nullable(),
		error_message: z.string().optional().nullable(),
		update_time: z.string().optional().nullable(),
		instance_name: z.string().optional().nullable(),
		linked_alerts: z
			.array(
				z.looseObject({
					passive_health_check_alert_id: z.string(),
					cluster_id: z.string(),
					target_vm: z.string(),
					alert_name: z.string(),
					severity: z.string(),
					annotations: z.record(z.string(), z.unknown()),
					started_at: z.string(),
					annotation: z.looseObject({
						title: z.string(),
						description: z.string(),
						summary_line: z.string(),
					}),
				}),
			)
			.optional()
			.nullable(),
	}),
	'billing.getUsage': z.looseObject({
		object: z.string(),
		organization_id: z.string(),
		billing_period: z.string(),
		earliest_window_start: z.string().nullable(),
		latest_window_end: z.string().nullable(),
		currency: z.string(),
		data: z.array(
			z.looseObject({
				date: z.string(),
				start_time: z.string(),
				end_time: z.string(),
				line_items: z.array(
					z.union([
						z.looseObject({
							type: z.string(),
							product_name: z.string(),
							quantity: z.string(),
							unit_price: z.string(),
							cost: z.string(),
							pricing_dimensions: z.record(z.string(), z.unknown()),
							attributes: z.record(z.string(), z.unknown()),
						}),
						z.looseObject({
							type: z.string(),
							product_name: z.string(),
							cost: z.string(),
							pricing_dimensions: z.record(z.string(), z.unknown()),
							attributes: z.record(z.string(), z.unknown()),
						}),
					]),
				),
			}),
		),
		next_cursor: z.string().nullable(),
	}),
	'org.getBillingUsage': z.looseObject({
		object: z.string(),
		organization_id: z.string(),
		billing_period: z.string(),
		earliest_window_start: z.string().nullable(),
		latest_window_end: z.string().nullable(),
		currency: z.string(),
		data: z.array(
			z.looseObject({
				date: z.string(),
				start_time: z.string(),
				end_time: z.string(),
				line_items: z.array(
					z.union([
						z.looseObject({
							type: z.string(),
							product_name: z.string(),
							quantity: z.string(),
							unit_price: z.string(),
							cost: z.string(),
							pricing_dimensions: z.record(z.string(), z.unknown()),
							attributes: z.record(z.string(), z.unknown()),
						}),
						z.looseObject({
							type: z.string(),
							product_name: z.string(),
							cost: z.string(),
							pricing_dimensions: z.record(z.string(), z.unknown()),
							attributes: z.record(z.string(), z.unknown()),
						}),
					]),
				),
			}),
		),
		next_cursor: z.string().nullable(),
	}),
	'deployments.list': z
		.looseObject({
			data: z.array(z.record(z.string(), z.unknown())).optional().nullable(),
			object: z.unknown().optional().nullable(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'deployments.create': z.looseObject({
		args: z.array(z.string()).optional().nullable(),
		autoscaling: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		capacity_type: z.string().optional().nullable(),
		command: z.array(z.string()).optional().nullable(),
		cpu: numeric.optional().nullable(),
		created_at: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		desired_replicas: numeric.optional().nullable(),
		gpu_count: numeric.optional().nullable(),
		gpu_type: z.string().optional().nullable(),
		health_check_path: z.string().optional().nullable(),
		id: z.string().optional().nullable(),
		image: z.string().optional().nullable(),
		max_replicas: numeric.optional().nullable(),
		memory: numeric.optional().nullable(),
		min_replicas: numeric.optional().nullable(),
		model_mounts: z
			.array(z.looseObject({ model_id: z.string(), mount_path: z.string() }))
			.optional()
			.nullable(),
		model_name: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.unknown().optional().nullable(),
		placement_group: z.string().optional().nullable(),
		port: numeric.optional().nullable(),
		ready_replicas: numeric.optional().nullable(),
		regions: z.array(z.string()).optional().nullable(),
		replica_events: z.record(z.string(), z.unknown()).optional().nullable(),
		status: z.string().optional().nullable(),
		storage: numeric.optional().nullable(),
		termination_grace_period_seconds: numeric.optional().nullable(),
		traffic_weight: numeric.optional().nullable(),
		updated_at: z.string().optional().nullable(),
		volumes: z
			.array(z.looseObject({ mount_path: z.string(), name: z.string() }))
			.optional()
			.nullable(),
	}),
	'deployments.delete': z.record(z.string(), z.unknown()),
	'deployments.get': z.looseObject({
		args: z.array(z.string()).optional().nullable(),
		autoscaling: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		capacity_type: z.string().optional().nullable(),
		command: z.array(z.string()).optional().nullable(),
		cpu: numeric.optional().nullable(),
		created_at: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		desired_replicas: numeric.optional().nullable(),
		gpu_count: numeric.optional().nullable(),
		gpu_type: z.string().optional().nullable(),
		health_check_path: z.string().optional().nullable(),
		id: z.string().optional().nullable(),
		image: z.string().optional().nullable(),
		max_replicas: numeric.optional().nullable(),
		memory: numeric.optional().nullable(),
		min_replicas: numeric.optional().nullable(),
		model_mounts: z
			.array(z.looseObject({ model_id: z.string(), mount_path: z.string() }))
			.optional()
			.nullable(),
		model_name: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.unknown().optional().nullable(),
		placement_group: z.string().optional().nullable(),
		port: numeric.optional().nullable(),
		ready_replicas: numeric.optional().nullable(),
		regions: z.array(z.string()).optional().nullable(),
		replica_events: z.record(z.string(), z.unknown()).optional().nullable(),
		status: z.string().optional().nullable(),
		storage: numeric.optional().nullable(),
		termination_grace_period_seconds: numeric.optional().nullable(),
		traffic_weight: numeric.optional().nullable(),
		updated_at: z.string().optional().nullable(),
		volumes: z
			.array(z.looseObject({ mount_path: z.string(), name: z.string() }))
			.optional()
			.nullable(),
	}),
	'deployments.update': z.looseObject({
		args: z.array(z.string()).optional().nullable(),
		autoscaling: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		capacity_type: z.string().optional().nullable(),
		command: z.array(z.string()).optional().nullable(),
		cpu: numeric.optional().nullable(),
		created_at: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		desired_replicas: numeric.optional().nullable(),
		gpu_count: numeric.optional().nullable(),
		gpu_type: z.string().optional().nullable(),
		health_check_path: z.string().optional().nullable(),
		id: z.string().optional().nullable(),
		image: z.string().optional().nullable(),
		max_replicas: numeric.optional().nullable(),
		memory: numeric.optional().nullable(),
		min_replicas: numeric.optional().nullable(),
		model_mounts: z
			.array(z.looseObject({ model_id: z.string(), mount_path: z.string() }))
			.optional()
			.nullable(),
		model_name: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.unknown().optional().nullable(),
		placement_group: z.string().optional().nullable(),
		port: numeric.optional().nullable(),
		ready_replicas: numeric.optional().nullable(),
		regions: z.array(z.string()).optional().nullable(),
		replica_events: z.record(z.string(), z.unknown()).optional().nullable(),
		status: z.string().optional().nullable(),
		storage: numeric.optional().nullable(),
		termination_grace_period_seconds: numeric.optional().nullable(),
		traffic_weight: numeric.optional().nullable(),
		updated_at: z.string().optional().nullable(),
		volumes: z
			.array(z.looseObject({ mount_path: z.string(), name: z.string() }))
			.optional()
			.nullable(),
	}),
	'deployments.listRevisions': z
		.looseObject({
			data: z.array(
				z.looseObject({
					object: z.unknown().optional(),
					event_number: numeric,
					revision_id: z.string(),
					revision_number: numeric,
					image: z.string(),
					action: z.string(),
					activated_at: z.string(),
				}),
			),
			object: z.unknown().optional(),
		})
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
	'deployments.getRevision': z.looseObject({
		object: z.unknown().optional(),
		revision_id: z.string(),
		image: z.string(),
		min_replicas: numeric,
		max_replicas: numeric,
		placement_group: z.string().optional().nullable(),
		port: numeric,
		protocol: z.string(),
		regions: z.array(z.string()).optional().nullable(),
		capacity_type: z.string(),
		command: z.array(z.string()),
		args: z.array(z.string()),
		volumes: z.array(
			z.looseObject({ mount_path: z.string(), name: z.string() }),
		),
		gpu_type: z.string(),
		gpu_count: numeric,
		cpu: numeric,
		memory: numeric,
		storage: numeric,
		health_check_path: z.string(),
		autoscaling: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		termination_grace_period_seconds: numeric.optional().nullable(),
		created_at: z.string(),
	}),
	'deployments.rollback': z.looseObject({
		args: z.array(z.string()).optional().nullable(),
		autoscaling: z
			.union([
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
				z.record(z.string(), z.unknown()),
			])
			.optional()
			.nullable(),
		capacity_type: z.string().optional().nullable(),
		command: z.array(z.string()).optional().nullable(),
		cpu: numeric.optional().nullable(),
		created_at: z.string().optional().nullable(),
		description: z.string().optional().nullable(),
		desired_replicas: numeric.optional().nullable(),
		gpu_count: numeric.optional().nullable(),
		gpu_type: z.string().optional().nullable(),
		health_check_path: z.string().optional().nullable(),
		id: z.string().optional().nullable(),
		image: z.string().optional().nullable(),
		max_replicas: numeric.optional().nullable(),
		memory: numeric.optional().nullable(),
		min_replicas: numeric.optional().nullable(),
		model_mounts: z
			.array(z.looseObject({ model_id: z.string(), mount_path: z.string() }))
			.optional()
			.nullable(),
		model_name: z.string().optional().nullable(),
		name: z.string().optional().nullable(),
		object: z.unknown().optional().nullable(),
		placement_group: z.string().optional().nullable(),
		port: numeric.optional().nullable(),
		ready_replicas: numeric.optional().nullable(),
		regions: z.array(z.string()).optional().nullable(),
		replica_events: z.record(z.string(), z.unknown()).optional().nullable(),
		status: z.string().optional().nullable(),
		storage: numeric.optional().nullable(),
		termination_grace_period_seconds: numeric.optional().nullable(),
		traffic_weight: numeric.optional().nullable(),
		updated_at: z.string().optional().nullable(),
		volumes: z
			.array(z.looseObject({ mount_path: z.string(), name: z.string() }))
			.optional()
			.nullable(),
	}),
	'deployments.getDownloadUrl': z.looseObject({
		url: z.string().optional().nullable(),
	}),
	'deployments.listLogs': z
		.looseObject({ lines: z.array(z.string()).optional().nullable() })
		.refine(
			(value) => Object.keys(value ?? {}).length > 0,
			'Missing collection',
		),
};
