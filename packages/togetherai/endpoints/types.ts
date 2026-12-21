// Contracts from https://docs.together.ai/openapi.yaml
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine((s) => s !== '.' && s !== '..' && !/[\\/?#%\u0000-\u001f]/.test(s));
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

export const togetheraiEndpointInputSchemas = {
	'projects.endpointServiceListEndpoints': z.strictObject({
		projectId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'projects.endpointServiceGetEndpoint': z.strictObject({
		projectId: pathId,
		id: pathId,
	}),
	'projects.rolloutServiceListRollouts': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		filter: z
			.enum(['ROLLOUT_FILTER_ACTIVE', 'ROLLOUT_FILTER_TERMINAL'])
			.optional(),
	}),
	'projects.rolloutServiceGetRollout': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		id: pathId,
	}),
	'projects.aBExperimentServiceListABExperiments': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.aBExperimentServiceGetABExperiment': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		id: pathId,
	}),
	'projects.shadowExperimentServiceListShadowExperiments': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		includeTargets: z.boolean().optional(),
	}),
	'projects.shadowExperimentServiceGetShadowExperiment': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		id: pathId,
	}),
	'projects.shadowExperimentServiceListTargets': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		experimentId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.shadowExperimentServiceGetTarget': z.strictObject({
		projectId: pathId,
		endpointId: pathId,
		experimentId: pathId,
		id: pathId,
	}),
	'projects.endpointServiceGetEndpointAnalytics': z.strictObject({
		projectId: pathId,
		id: pathId,
		deploymentId: z.string().min(1).optional(),
		startTime: z.string().min(1).optional(),
		endTime: z.string().min(1).optional(),
		includeTimeSeries: z.boolean().optional(),
		granularity: z.string().min(1).optional(),
	}),
	'projects.endpointServiceListEndpointEvents': z.strictObject({
		projectId: pathId,
		id: pathId,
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
	'projects.volumeServiceListModels': z.strictObject({
		projectId: pathId,
		visibility: z
			.enum(['VISIBILITY_PRIVATE', 'VISIBILITY_INTERNAL'])
			.optional(),
		organizationId: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
	}),
	'projects.volumeServiceGetModel': z.strictObject({
		projectId: pathId,
		id: pathId,
	}),
	'projects.placementProfileServiceListPlacementProfiles': z.strictObject({
		projectId: pathId,
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
	}),
	'projects.placementProfileServiceGetPlacementProfile': z.strictObject({
		projectId: pathId,
		id: pathId,
	}),
	'projects.volumeServiceListModelRevisions': z.strictObject({
		projectId: pathId,
		id: pathId,
	}),
	'projects.volumeServiceGetRevisionByModelType': z.strictObject({
		projectId: pathId,
		id: pathId,
		revisionId: pathId,
	}),
	'public.endpointServiceListPublicEndpoints': z.strictObject({
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		orderBy: z.string().min(1).optional(),
		filter: z.string().min(1).optional(),
	}),
	'public.instanceTypeServiceListInferenceInstanceTypes': z.strictObject({}),
	'public.instanceTypeServiceGetInferenceInstanceType': z.strictObject({
		id: pathId,
	}),
	'supportedModels.supportedModelsServiceListSupportedModels': z.strictObject({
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
	'supportedModels.supportedModelsServiceGetSupportedModel': z.strictObject({
		id: pathId,
	}),
	'voices.fetchVoices': z.strictObject({}),
	'videos.retrieveVideo': z.strictObject({ id: pathId }),
	'videos.createVideo': z.strictObject({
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
					z.looseObject({
						role: z.enum(['system', 'user', 'assistant', 'tool', 'developer']),
						content: z
							.union([z.string(), z.array(z.record(z.string(), z.unknown()))])
							.nullable(),
					}),
				)
				.min(1),
			max_tokens: z.number().int().positive().optional(),
			temperature: z.number().nonnegative().optional(),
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
	'embeddings.embeddings': z.strictObject({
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
	'images.createImage': z.strictObject({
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
	'files.listAllFiles': z.strictObject({}),
	'files.retrieveFileMetadata': z.strictObject({ id: pathId }),
	'files.deleteAFile': z.strictObject({ id: pathId }),
	'fineTunes.listAllJobs': z.strictObject({}),
	'fineTunes.listJob': z.strictObject({ id: pathId }),
	'fineTunes.listJobEvents': z.strictObject({ id: pathId }),
	'fineTunes.listCheckpoints': z.strictObject({ id: pathId }),
	'fineTunes.cancelJob': z.strictObject({ id: pathId }),
	'fineTunes.getMetrics': z.strictObject({
		id: pathId,
		global_step_from: z.number().int().optional(),
		global_step_to: z.number().int().optional(),
		logged_at_from: z.string().min(1).optional(),
		logged_at_to: z.string().min(1).optional(),
		resolution: z.number().int().optional(),
	}),
	'fineTunes.listSupportedModels': z.strictObject({}),
	'fineTunes.getModelLimits': z.strictObject({ model_name: z.string().min(1) }),
	'shaping.listShapingJobs': z.strictObject({}),
	'shaping.getShapingJob': z.strictObject({ id: pathId }),
	'shaping.getShapingEvents': z.strictObject({ id: pathId }),
	'rerank.rerank': z.strictObject({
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
	'compute.gPUClusterServiceList': z.strictObject({
		projectId: z.string().min(1).optional(),
	}),
	'compute.gPUClusterServiceGet': z.strictObject({ cluster_id: pathId }),
	'compute.capacityServiceCheckCapacity': z.strictObject({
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
	'compute.regionServiceList': z.strictObject({}),
	'compute.sharedVolumeServiceList': z.strictObject({
		projectId: z.string().min(1).optional(),
	}),
	'compute.sharedVolumeServiceGet': z.strictObject({ volume_id: pathId }),
	'batches.listBatchJobs': z.strictObject({}),
	'batches.createABatchJob': z.strictObject({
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
	'batches.getABatchJob': z.strictObject({ id: pathId }),
	'batches.cancelABatchJob': z.strictObject({ id: pathId }),
	'queue.getQueueMetrics': z.strictObject({ model: z.string().min(1) }),
	'queue.getQueueJobStatus': z.strictObject({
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
	'rl.getModelResources': z.strictObject({ model_resources_id: pathId }),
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
	'rl.getTrainingSession': z.strictObject({ session_id: pathId }),
	'rl.listCheckpoints': z.strictObject({
		session_id: z.string().min(1).optional(),
		base_model: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		after: z.string().min(1).optional(),
		type: z
			.enum(['CHECKPOINT_TYPE_TRAINING', 'CHECKPOINT_TYPE_INFERENCE'])
			.optional(),
	}),
	'rl.getCheckpoint': z.strictObject({ id: pathId }),
	'compute.instanceClusterAddOnServiceList': z.strictObject({
		cluster_id: pathId,
	}),
	'compute.instanceClusterAddOnServiceGet': z.strictObject({
		cluster_id: pathId,
		addon_id: pathId,
	}),
	'compute.healthCheckServiceListPassiveHealthCheckAlerts': z.strictObject({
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
	'account.identity': z.strictObject({}),
};
export const togetheraiEndpointOutputSchemas = {
	'projects.endpointServiceListEndpoints': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.endpointServiceGetEndpoint': z.looseObject({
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
	'projects.rolloutServiceListRollouts': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.rolloutServiceGetRollout': z.looseObject({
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
	'projects.aBExperimentServiceListABExperiments': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.aBExperimentServiceGetABExperiment': z.looseObject({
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
	'projects.shadowExperimentServiceListShadowExperiments': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				projectId: z.string(),
				endpointId: z.string(),
				name: z.string(),
				source: z.looseObject({
					endpoint: z.looseObject({ sampling: z.unknown() }),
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
		object: z.unknown(),
	}),
	'projects.shadowExperimentServiceGetShadowExperiment': z.looseObject({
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
	'projects.shadowExperimentServiceListTargets': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.shadowExperimentServiceGetTarget': z.looseObject({
		id: z.string(),
		experimentId: z.string(),
		name: z.string(),
		targetDeploymentId: z.string(),
		description: z.string().optional().nullable(),
		createdAt: z.string(),
		updatedAt: z.string(),
		etag: z.string(),
	}),
	'projects.endpointServiceGetEndpointAnalytics': z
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
	'projects.endpointServiceListEndpointEvents': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.volumeServiceListModels': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.volumeServiceGetModel': z.looseObject({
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
	'projects.placementProfileServiceListPlacementProfiles': z.looseObject({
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
		object: z.unknown(),
	}),
	'projects.placementProfileServiceGetPlacementProfile': z.looseObject({
		id: z.string(),
		projectId: z.string(),
		organizationId: z.string(),
		name: z.string(),
		preferredRegions: z.array(z.string()),
	}),
	'projects.volumeServiceListModelRevisions': z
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
		}),
	'projects.volumeServiceGetRevisionByModelType': z.looseObject({
		revisionId: z.string(),
		createdAt: z.string(),
		validationStatus: z.string().optional().nullable(),
		lastValidatedAt: z.string().optional().nullable(),
		validationErrors: z
			.array(z.record(z.string(), z.unknown()))
			.optional()
			.nullable(),
	}),
	'public.endpointServiceListPublicEndpoints': z.looseObject({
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
		object: z.unknown(),
	}),
	'public.instanceTypeServiceListInferenceInstanceTypes': z.looseObject({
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
		object: z.unknown(),
	}),
	'public.instanceTypeServiceGetInferenceInstanceType': z.looseObject({
		id: z.string(),
		name: z.string(),
		description: z.string(),
		gpuType: z.string(),
		gpuCount: numeric,
		gpuMemoryGib: numeric,
		priceCentsPerHour: numeric,
		regions: z.array(z.looseObject({ name: z.string() })),
	}),
	'supportedModels.supportedModelsServiceListSupportedModels': z.looseObject({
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
		object: z.unknown(),
	}),
	'supportedModels.supportedModelsServiceGetSupportedModel': z.looseObject({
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
	'voices.fetchVoices': z.looseObject({
		data: z.array(
			z.looseObject({
				model: z.string(),
				voices: z.array(z.looseObject({ id: z.string(), name: z.string() })),
			}),
		),
	}),
	'videos.retrieveVideo': z.looseObject({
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
	'videos.createVideo': z.looseObject({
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
	'chat.complete': z.looseObject({
		id: z.string(),
		model: z.string(),
		choices: z.array(
			z.looseObject({
				index: numeric.nullish(),
				message: z.looseObject({ content: z.string().nullish() }).nullish(),
			}),
		),
	}),
	'responses.create': z.looseObject({
		id: z.string(),
		output: z.array(z.record(z.string(), z.unknown())),
	}),
	'completions.create': z.looseObject({
		id: z.string(),
		choices: z.array(z.record(z.string(), z.unknown())),
		prompt: z.array(z.record(z.string(), z.unknown())),
		usage: z.looseObject({
			prompt_tokens: numeric,
			completion_tokens: numeric,
			total_tokens: numeric,
		}),
		created: numeric,
		model: z.string(),
		object: z.unknown(),
	}),
	'embeddings.embeddings': z.looseObject({
		object: z.unknown(),
		model: z.string(),
		data: z.array(
			z.looseObject({
				object: z.unknown(),
				embedding: z.array(numeric),
				index: numeric,
			}),
		),
	}),
	'images.createImage': z.looseObject({
		id: z.string(),
		model: z.string(),
		object: z.unknown(),
		data: z.array(
			z.union([
				z.looseObject({
					index: numeric,
					b64_json: z.string(),
					type: z.string(),
				}),
				z.looseObject({ index: numeric, url: z.string(), type: z.string() }),
			]),
		),
	}),
	'files.listAllFiles': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				object: z.unknown(),
				created_at: numeric,
				filename: z.string(),
				bytes: numeric,
				purpose: z.string(),
				FileType: z.string(),
			}),
		),
	}),
	'files.retrieveFileMetadata': z.looseObject({
		id: z.string(),
		object: z.unknown(),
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
	'files.deleteAFile': z
		.looseObject({
			id: z.string().optional().nullable(),
			deleted: z.boolean().optional().nullable(),
		})
		.extend({ deleted: z.boolean() }),
	'fineTunes.listAllJobs': z.looseObject({
		data: z.array(
			z.looseObject({
				id: z.string(),
				status: z.string(),
				created_at: z.string(),
				updated_at: z.string(),
				user_id: z.string(),
			}),
		),
	}),
	'fineTunes.listJob': z.looseObject({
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
					object: z.unknown(),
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
	'fineTunes.listJobEvents': z.looseObject({
		data: z.array(
			z.looseObject({
				object: z.unknown(),
				created_at: z.string(),
				message: z.string(),
				type: z.string(),
			}),
		),
	}),
	'fineTunes.listCheckpoints': z.looseObject({
		data: z.array(
			z.looseObject({
				step: numeric,
				created_at: z.string(),
				path: z.string(),
				checkpoint_type: z.string(),
			}),
		),
	}),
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
					object: z.unknown(),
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
	'fineTunes.listSupportedModels': z.looseObject({
		models: z.array(z.string()),
		detailed_models: z.array(
			z.looseObject({ name: z.string(), parent_model: z.string() }),
		),
	}),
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
	'shaping.listShapingJobs': z.looseObject({
		data: z.array(
			z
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
						events: z.array(
							z
								.looseObject({
									object: z.unknown(),
									created_at: z.unknown(),
									level: z.unknown(),
									message: z.unknown(),
									type: z.unknown(),
								})
								.and(z.record(z.string(), z.unknown())),
						),
					}),
				),
		),
		object: z.string(),
	}),
	'shaping.getShapingJob': z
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
	'shaping.getShapingEvents': z.looseObject({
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
	'rerank.rerank': z.looseObject({
		object: z.unknown(),
		id: z.string().optional().nullable(),
		model: z.string(),
		results: z.array(
			z.looseObject({
				index: numeric,
				relevance_score: numeric,
				document: z.record(z.string(), z.unknown()),
			}),
		),
		usage: z
			.looseObject({
				prompt_tokens: numeric,
				completion_tokens: numeric,
				total_tokens: numeric,
			})
			.optional()
			.nullable(),
	}),
	'compute.gPUClusterServiceList': z.looseObject({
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
								phase: z.unknown(),
								transition_time: z.unknown(),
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
								phase: z.unknown(),
								transition_time: z.unknown(),
							}),
						),
					}),
				),
				kube_config: z.string(),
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
	}),
	'compute.gPUClusterServiceGet': z.looseObject({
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
		kube_config: z.string(),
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
	'compute.capacityServiceCheckCapacity': z.looseObject({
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
	'compute.regionServiceList': z.looseObject({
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
	}),
	'compute.sharedVolumeServiceList': z.looseObject({
		volumes: z.array(
			z.looseObject({
				volume_id: z.string(),
				volume_name: z.string(),
				size_tib: numeric,
				status: z.string(),
			}),
		),
	}),
	'compute.sharedVolumeServiceGet': z.looseObject({
		volume_id: z.string(),
		volume_name: z.string(),
		size_tib: numeric,
		status: z.string(),
	}),
	'batches.listBatchJobs': z.array(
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
	'batches.createABatchJob': z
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
	'batches.getABatchJob': z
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
	'batches.cancelABatchJob': z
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
	'queue.getQueueMetrics': z.looseObject({
		messages_running: numeric,
		messages_waiting: numeric,
		total_jobs: numeric,
	}),
	'queue.getQueueJobStatus': z.looseObject({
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
	'rl.listModelResources': z.looseObject({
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
	}),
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
		}),
	'rl.listSupportedModels': z.looseObject({
		data: z.array(
			z.looseObject({ base_model: z.string(), default_gpu_type: z.string() }),
		),
	}),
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
	'rl.listCheckpoints': z.looseObject({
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
	}),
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
	'compute.instanceClusterAddOnServiceList': z.looseObject({
		add_ons: z.array(
			z.looseObject({
				name: z.string(),
				add_on_type: z.string(),
				config: z.record(z.string(), z.unknown()),
				state: z.record(z.string(), z.unknown()),
			}),
		),
	}),
	'compute.instanceClusterAddOnServiceGet': z.looseObject({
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
	'compute.healthCheckServiceListPassiveHealthCheckAlerts': z.looseObject({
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
	}),
	'projects.list': z.looseObject({
		data: z.array(
			z.looseObject({ id: z.string(), name: z.string().nullish() }),
		),
		next_cursor: z.string().nullish(),
	}),
	'account.identity': z.looseObject({
		type: z.string(),
		organization: z
			.looseObject({ id: z.string().nullish(), name: z.string().nullish() })
			.nullish(),
		project: z
			.looseObject({ id: z.string().nullish(), slug: z.string().nullish() })
			.nullish(),
	}),
};
