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
		if (!input.success)
			throw new Error(
				'Invalid TogetherAI ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		listEndpoints: operation('projects.listEndpoints'),
		getEndpoint: operation('projects.getEndpoint'),
		listRollouts: operation('projects.listRollouts'),
		getRollout: operation('projects.getRollout'),
		listAbExperiments: operation('projects.listAbExperiments'),
		getAbExperiment: operation('projects.getAbExperiment'),
		listShadowExperiments: operation('projects.listShadowExperiments'),
		getShadowExperiment: operation('projects.getShadowExperiment'),
		listTargets: operation('projects.listTargets'),
		getTarget: operation('projects.getTarget'),
		getEndpointAnalytics: operation('projects.getEndpointAnalytics'),
		listEndpointEvents: operation('projects.listEndpointEvents'),
		listModels: operation('projects.listModels'),
		getModel: operation('projects.getModel'),
		listPlacementProfiles: operation('projects.listPlacementProfiles'),
		getPlacementProfile: operation('projects.getPlacementProfile'),
		listModelRevisions: operation('projects.listModelRevisions'),
		getRevisionByModelType: operation('projects.getRevisionByModelType'),
		list: operation('projects.list'),
		createEndpoint: operation('projects.createEndpoint'),
		updateEndpoint: operation('projects.updateEndpoint'),
		deleteEndpoint: operation('projects.deleteEndpoint'),
		listDeployments: operation('projects.listDeployments'),
		createDeployment: operation('projects.createDeployment'),
		updateDeployment: operation('projects.updateDeployment'),
		getDeployment: operation('projects.getDeployment'),
		deleteDeployment: operation('projects.deleteDeployment'),
		listAdapters: operation('projects.listAdapters'),
		addAdapter: operation('projects.addAdapter'),
		getAdapter: operation('projects.getAdapter'),
		removeAdapter: operation('projects.removeAdapter'),
		updateAdapter: operation('projects.updateAdapter'),
		createRollout: operation('projects.createRollout'),
		previewRolloutDefaults: operation('projects.previewRolloutDefaults'),
		deleteRollout: operation('projects.deleteRollout'),
		startRollout: operation('projects.startRollout'),
		pauseRollout: operation('projects.pauseRollout'),
		resumeRollout: operation('projects.resumeRollout'),
		cancelRollout: operation('projects.cancelRollout'),
		promoteRollout: operation('projects.promoteRollout'),
		createAbExperiment: operation('projects.createAbExperiment'),
		updateAbExperiment: operation('projects.updateAbExperiment'),
		deleteAbExperiment: operation('projects.deleteAbExperiment'),
		createShadowExperiment: operation('projects.createShadowExperiment'),
		updateShadowExperiment: operation('projects.updateShadowExperiment'),
		deleteShadowExperiment: operation('projects.deleteShadowExperiment'),
		createTarget: operation('projects.createTarget'),
		updateTarget: operation('projects.updateTarget'),
		deleteTarget: operation('projects.deleteTarget'),
		createModel: operation('projects.createModel'),
		deleteModel: operation('projects.deleteModel'),
		updateModel: operation('projects.updateModel'),
		listModelFiles: operation('projects.listModelFiles'),
		listRemoteModelUploads: operation('projects.listRemoteModelUploads'),
		createRemoteModelUpload: operation('projects.createRemoteModelUpload'),
		getRemoteModelUpload: operation('projects.getRemoteModelUpload'),
		listRemoteModelUploadEvents: operation(
			'projects.listRemoteModelUploadEvents',
		),
	},
	public: {
		listEndpoints: operation('public.listEndpoints'),
		listInferenceInstanceTypes: operation('public.listInferenceInstanceTypes'),
		getInferenceInstanceType: operation('public.getInferenceInstanceType'),
	},
	supportedModels: {
		list: operation('supportedModels.list'),
		get: operation('supportedModels.get'),
	},
	voices: { list: operation('voices.list') },
	videos: { get: operation('videos.get'), create: operation('videos.create') },
	chat: { complete: operation('chat.complete') },
	responses: { create: operation('responses.create') },
	completions: { create: operation('completions.create') },
	embeddings: { create: operation('embeddings.create') },
	images: { create: operation('images.create') },
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		delete: operation('files.delete'),
		download: operation('files.download'),
		upload: operation('files.upload'),
	},
	fineTunes: {
		list: operation('fineTunes.list'),
		get: operation('fineTunes.get'),
		listJobEvents: operation('fineTunes.listJobEvents'),
		listCheckpoints: operation('fineTunes.listCheckpoints'),
		cancelJob: operation('fineTunes.cancelJob'),
		getMetrics: operation('fineTunes.getMetrics'),
		listSupportedModels: operation('fineTunes.listSupportedModels'),
		getModelLimits: operation('fineTunes.getModelLimits'),
		createJob: operation('fineTunes.createJob'),
		estimatePrice: operation('fineTunes.estimatePrice'),
		previewTokenizedData: operation('fineTunes.previewTokenizedData'),
		delete: operation('fineTunes.delete'),
		downloadTokenizedDataset: operation('fineTunes.downloadTokenizedDataset'),
	},
	shaping: {
		listJobs: operation('shaping.listJobs'),
		getJob: operation('shaping.getJob'),
		getEvents: operation('shaping.getEvents'),
		createQuantizationJob: operation('shaping.createQuantizationJob'),
		estimateQuantizationJob: operation('shaping.estimateQuantizationJob'),
		cancelJob: operation('shaping.cancelJob'),
	},
	rerank: { rank: operation('rerank.rank') },
	compute: {
		listClusters: operation('compute.listClusters'),
		getCluster: operation('compute.getCluster'),
		checkCapacity: operation('compute.checkCapacity'),
		listRegions: operation('compute.listRegions'),
		listVolumes: operation('compute.listVolumes'),
		getVolume: operation('compute.getVolume'),
		listAddons: operation('compute.listAddons'),
		getAddon: operation('compute.getAddon'),
		listPassiveHealthCheckAlerts: operation(
			'compute.listPassiveHealthCheckAlerts',
		),
		createCluster: operation('compute.createCluster'),
		updateCluster: operation('compute.updateCluster'),
		deleteCluster: operation('compute.deleteCluster'),
		updateVolume: operation('compute.updateVolume'),
		createVolume: operation('compute.createVolume'),
		deleteVolume: operation('compute.deleteVolume'),
		createAddon: operation('compute.createAddon'),
		updateAddon: operation('compute.updateAddon'),
		deleteAddon: operation('compute.deleteAddon'),
		listRemediations: operation('compute.listRemediations'),
		createRemediation: operation('compute.createRemediation'),
		getRemediation: operation('compute.getRemediation'),
		approveRemediation: operation('compute.approveRemediation'),
		cancelRemediation: operation('compute.cancelRemediation'),
		rejectRemediation: operation('compute.rejectRemediation'),
	},
	batches: {
		list: operation('batches.list'),
		create: operation('batches.create'),
		get: operation('batches.get'),
		cancel: operation('batches.cancel'),
	},
	queue: {
		getMetrics: operation('queue.getMetrics'),
		getJobStatus: operation('queue.getJobStatus'),
		cancelJob: operation('queue.cancelJob'),
		clear: operation('queue.clear'),
		submitJob: operation('queue.submitJob'),
	},
	rl: {
		listModelResources: operation('rl.listModelResources'),
		getModelResources: operation('rl.getModelResources'),
		listTrainingSessions: operation('rl.listTrainingSessions'),
		listSupportedModels: operation('rl.listSupportedModels'),
		getTrainingSession: operation('rl.getTrainingSession'),
		listCheckpoints: operation('rl.listCheckpoints'),
		getCheckpoint: operation('rl.getCheckpoint'),
		createModelResources: operation('rl.createModelResources'),
		estimateModelResourcesCost: operation('rl.estimateModelResourcesCost'),
		stopModelResources: operation('rl.stopModelResources'),
		extendModelResourcesExpiry: operation('rl.extendModelResourcesExpiry'),
		estimateRollout: operation('rl.estimateRollout'),
		startTrainingSession: operation('rl.startTrainingSession'),
		updateTrainingSession: operation('rl.updateTrainingSession'),
		stopTrainingSession: operation('rl.stopTrainingSession'),
		getForwardBackwardOperation: operation('rl.getForwardBackwardOperation'),
		getOptimStepOperation: operation('rl.getOptimStepOperation'),
		getWeightsSyncOperation: operation('rl.getWeightsSyncOperation'),
		getSample: operation('rl.getSample'),
		forwardBackward: operation('rl.forwardBackward'),
		customForwardBackward: operation('rl.customForwardBackward'),
		getCustomForwardBackwardOperation: operation(
			'rl.getCustomForwardBackwardOperation',
		),
		optimStep: operation('rl.optimStep'),
		weightsSync: operation('rl.weightsSync'),
		sample: operation('rl.sample'),
		createInferenceCheckpoint: operation('rl.createInferenceCheckpoint'),
		getInferenceCheckpointOperation: operation(
			'rl.getInferenceCheckpointOperation',
		),
		createTrainingCheckpoint: operation('rl.createTrainingCheckpoint'),
		getTrainingCheckpointOperation: operation(
			'rl.getTrainingCheckpointOperation',
		),
		downloadCheckpoint: operation('rl.downloadCheckpoint'),
	},
	account: { getIdentity: operation('account.getIdentity') },
	organizations: {
		listEndpoints: operation('organizations.listEndpoints'),
		listModels: operation('organizations.listModels'),
		getModel: operation('organizations.getModel'),
	},
	deployments: {
		listVolumes: operation('deployments.listVolumes'),
		createVolume: operation('deployments.createVolume'),
		deleteVolume: operation('deployments.deleteVolume'),
		getVolume: operation('deployments.getVolume'),
		updateVolume: operation('deployments.updateVolume'),
		list: operation('deployments.list'),
		create: operation('deployments.create'),
		delete: operation('deployments.delete'),
		get: operation('deployments.get'),
		update: operation('deployments.update'),
		listRevisions: operation('deployments.listRevisions'),
		getRevision: operation('deployments.getRevision'),
		rollback: operation('deployments.rollback'),
		getDownloadUrl: operation('deployments.getDownloadUrl'),
		listLogs: operation('deployments.listLogs'),
	},
	audio: {
		synthesizeSpeech: operation('audio.synthesizeSpeech'),
		transcribe: operation('audio.transcribe'),
		translate: operation('audio.translate'),
	},
	billing: { getUsage: operation('billing.getUsage') },
	org: { getBillingUsage: operation('org.getBillingUsage') },
};
