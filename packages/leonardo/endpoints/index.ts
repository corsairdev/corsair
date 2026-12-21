import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LeonardoContext } from '../index';
import { routes } from './routes';
import {
	leonardoEndpointInputSchemas as inputs,
	leonardoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LeonardoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Leonardo ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Leonardo ' +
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
	models: {
		available: operation('models.available'),
		createModel: operation('models.createModel'),
		getModelById: operation('models.getModelById'),
		deleteModelById: operation('models.deleteModelById'),
		getCustomModelsByUserId: operation('models.getCustomModelsByUserId'),
		platform: operation('models.platform'),
	},
	generations: {
		submit: operation('generations.submit'),
		sync: operation('generations.sync'),
		create: operation('generations.create'),
		get: operation('generations.get'),
		deleteGenerationById: operation('generations.deleteGenerationById'),
		getGenerationsByUserId: operation('generations.getGenerationsByUserId'),
	},
	blueprints: {
		getBlueprintById: operation('blueprints.getBlueprintById'),
		getBlueprintVersionsByBlueprintId: operation(
			'blueprints.getBlueprintVersionsByBlueprintId',
		),
	},
	blueprintExecutions: {
		executeBlueprint: operation('blueprintExecutions.executeBlueprint'),
		getBlueprintExecution: operation(
			'blueprintExecutions.getBlueprintExecution',
		),
		getBlueprintExecutionGenerations: operation(
			'blueprintExecutions.getBlueprintExecutionGenerations',
		),
	},
	datasets: {
		createDataset: operation('datasets.createDataset'),
		getDatasetById: operation('datasets.getDatasetById'),
		deleteDatasetById: operation('datasets.deleteDatasetById'),
	},
	elements: {
		getElementById: operation('elements.getElementById'),
		deleteElementById: operation('elements.deleteElementById'),
		getCustomElementsByUserId: operation('elements.getCustomElementsByUserId'),
		createElement: operation('elements.createElement'),
		listElements: operation('elements.listElements'),
	},
	initImage: {
		getInitImageById: operation('initImage.getInitImageById'),
		deleteInitImageById: operation('initImage.deleteInitImageById'),
	},
	media: {
		getUploadedMediaById: operation('media.getUploadedMediaById'),
		deleteUploadedMediaById: operation('media.deleteUploadedMediaById'),
	},
	generationsImageToVideo: {
		createImageToVideoGeneration: operation(
			'generationsImageToVideo.createImageToVideoGeneration',
		),
	},
	generationsTextToVideo: {
		createTextToVideoGeneration: operation(
			'generationsTextToVideo.createTextToVideoGeneration',
		),
	},
	prompt: {
		promptRandom: operation('prompt.promptRandom'),
		promptImprove: operation('prompt.promptImprove'),
	},
	variations: {
		createVariationUpscale: operation('variations.createVariationUpscale'),
		createVariationNoBG: operation('variations.createVariationNoBG'),
		getVariationById: operation('variations.getVariationById'),
		performInstantRefine: operation('variations.performInstantRefine'),
		performAlchemyUpscaleLCM: operation('variations.performAlchemyUpscaleLCM'),
		createLCMGeneration: operation('variations.createLCMGeneration'),
		createVariationUnzoom: operation('variations.createVariationUnzoom'),
		createUniversalUpscalerJob: operation(
			'variations.createUniversalUpscalerJob',
		),
	},
	motionVariations: {
		getMotionVariationById: operation(
			'motionVariations.getMotionVariationById',
		),
	},
	uploads: {
		uploadDatasetImage: operation('uploads.uploadDatasetImage'),
		uploadDatasetImageFromGen: operation('uploads.uploadDatasetImageFromGen'),
		uploadInitImage: operation('uploads.uploadInitImage'),
		uploadCanvasInitImage: operation('uploads.uploadCanvasInitImage'),
		uploadMedia: operation('uploads.uploadMedia'),
	},
};
