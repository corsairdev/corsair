import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TogetherAIContext } from '../index';
import { routes } from './routes';
import {
	togetheraiEndpointInputSchemas as inputs,
	togetheraiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TogetherAIContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid TogetherAI ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty TogetherAI ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	projects: {
		endpointServiceListEndpoints: operation(
			'projects.endpointServiceListEndpoints',
		),
		endpointServiceGetEndpoint: operation(
			'projects.endpointServiceGetEndpoint',
		),
		rolloutServiceListRollouts: operation(
			'projects.rolloutServiceListRollouts',
		),
		rolloutServiceGetRollout: operation('projects.rolloutServiceGetRollout'),
		aBExperimentServiceListABExperiments: operation(
			'projects.aBExperimentServiceListABExperiments',
		),
		aBExperimentServiceGetABExperiment: operation(
			'projects.aBExperimentServiceGetABExperiment',
		),
		shadowExperimentServiceListShadowExperiments: operation(
			'projects.shadowExperimentServiceListShadowExperiments',
		),
		shadowExperimentServiceGetShadowExperiment: operation(
			'projects.shadowExperimentServiceGetShadowExperiment',
		),
		shadowExperimentServiceListTargets: operation(
			'projects.shadowExperimentServiceListTargets',
		),
		shadowExperimentServiceGetTarget: operation(
			'projects.shadowExperimentServiceGetTarget',
		),
		endpointServiceGetEndpointAnalytics: operation(
			'projects.endpointServiceGetEndpointAnalytics',
		),
		endpointServiceListEndpointEvents: operation(
			'projects.endpointServiceListEndpointEvents',
		),
		volumeServiceListModels: operation('projects.volumeServiceListModels'),
		volumeServiceGetModel: operation('projects.volumeServiceGetModel'),
		placementProfileServiceListPlacementProfiles: operation(
			'projects.placementProfileServiceListPlacementProfiles',
		),
		placementProfileServiceGetPlacementProfile: operation(
			'projects.placementProfileServiceGetPlacementProfile',
		),
		volumeServiceListModelRevisions: operation(
			'projects.volumeServiceListModelRevisions',
		),
		volumeServiceGetRevisionByModelType: operation(
			'projects.volumeServiceGetRevisionByModelType',
		),
		list: operation('projects.list'),
	},
	public: {
		endpointServiceListPublicEndpoints: operation(
			'public.endpointServiceListPublicEndpoints',
		),
		instanceTypeServiceListInferenceInstanceTypes: operation(
			'public.instanceTypeServiceListInferenceInstanceTypes',
		),
		instanceTypeServiceGetInferenceInstanceType: operation(
			'public.instanceTypeServiceGetInferenceInstanceType',
		),
	},
	supportedModels: {
		supportedModelsServiceListSupportedModels: operation(
			'supportedModels.supportedModelsServiceListSupportedModels',
		),
		supportedModelsServiceGetSupportedModel: operation(
			'supportedModels.supportedModelsServiceGetSupportedModel',
		),
	},
	voices: { fetchVoices: operation('voices.fetchVoices') },
	videos: {
		retrieveVideo: operation('videos.retrieveVideo'),
		createVideo: operation('videos.createVideo'),
	},
	chat: { complete: operation('chat.complete') },
	responses: { create: operation('responses.create') },
	completions: { create: operation('completions.create') },
	embeddings: { embeddings: operation('embeddings.embeddings') },
	images: { createImage: operation('images.createImage') },
	files: {
		listAllFiles: operation('files.listAllFiles'),
		retrieveFileMetadata: operation('files.retrieveFileMetadata'),
		deleteAFile: operation('files.deleteAFile'),
	},
	fineTunes: {
		listAllJobs: operation('fineTunes.listAllJobs'),
		listJob: operation('fineTunes.listJob'),
		listJobEvents: operation('fineTunes.listJobEvents'),
		listCheckpoints: operation('fineTunes.listCheckpoints'),
		cancelJob: operation('fineTunes.cancelJob'),
		getMetrics: operation('fineTunes.getMetrics'),
		listSupportedModels: operation('fineTunes.listSupportedModels'),
		getModelLimits: operation('fineTunes.getModelLimits'),
	},
	shaping: {
		listShapingJobs: operation('shaping.listShapingJobs'),
		getShapingJob: operation('shaping.getShapingJob'),
		getShapingEvents: operation('shaping.getShapingEvents'),
	},
	rerank: { rerank: operation('rerank.rerank') },
	compute: {
		gPUClusterServiceList: operation('compute.gPUClusterServiceList'),
		gPUClusterServiceGet: operation('compute.gPUClusterServiceGet'),
		capacityServiceCheckCapacity: operation(
			'compute.capacityServiceCheckCapacity',
		),
		regionServiceList: operation('compute.regionServiceList'),
		sharedVolumeServiceList: operation('compute.sharedVolumeServiceList'),
		sharedVolumeServiceGet: operation('compute.sharedVolumeServiceGet'),
		instanceClusterAddOnServiceList: operation(
			'compute.instanceClusterAddOnServiceList',
		),
		instanceClusterAddOnServiceGet: operation(
			'compute.instanceClusterAddOnServiceGet',
		),
		healthCheckServiceListPassiveHealthCheckAlerts: operation(
			'compute.healthCheckServiceListPassiveHealthCheckAlerts',
		),
	},
	batches: {
		listBatchJobs: operation('batches.listBatchJobs'),
		createABatchJob: operation('batches.createABatchJob'),
		getABatchJob: operation('batches.getABatchJob'),
		cancelABatchJob: operation('batches.cancelABatchJob'),
	},
	queue: {
		getQueueMetrics: operation('queue.getQueueMetrics'),
		getQueueJobStatus: operation('queue.getQueueJobStatus'),
	},
	rl: {
		listModelResources: operation('rl.listModelResources'),
		getModelResources: operation('rl.getModelResources'),
		listTrainingSessions: operation('rl.listTrainingSessions'),
		listSupportedModels: operation('rl.listSupportedModels'),
		getTrainingSession: operation('rl.getTrainingSession'),
		listCheckpoints: operation('rl.listCheckpoints'),
		getCheckpoint: operation('rl.getCheckpoint'),
	},
	account: { identity: operation('account.identity') },
};
