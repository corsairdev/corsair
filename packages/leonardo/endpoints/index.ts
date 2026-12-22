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
		if (!input.success)
			throw new Error(
				'Invalid Leonardo ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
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
		listAvailable: operation('models.listAvailable'),
		create: operation('models.create'),
		get: operation('models.get'),
		delete: operation('models.delete'),
		getCustomModelsByUserId: operation('models.getCustomModelsByUserId'),
		listPlatform: operation('models.listPlatform'),
	},
	generations: {
		submit: operation('generations.submit'),
		sync: operation('generations.sync'),
		create: operation('generations.create'),
		get: operation('generations.get'),
		delete: operation('generations.delete'),
		getByUserId: operation('generations.getByUserId'),
	},
	blueprints: {
		get: operation('blueprints.get'),
		listVersions: operation('blueprints.listVersions'),
		list: operation('blueprints.list'),
	},
	blueprintExecutions: {
		run: operation('blueprintExecutions.run'),
		get: operation('blueprintExecutions.get'),
		listGenerations: operation('blueprintExecutions.listGenerations'),
	},
	datasets: {
		create: operation('datasets.create'),
		get: operation('datasets.get'),
		delete: operation('datasets.delete'),
	},
	elements: {
		get: operation('elements.get'),
		delete: operation('elements.delete'),
		getCustomElementsByUserId: operation('elements.getCustomElementsByUserId'),
		create: operation('elements.create'),
		list: operation('elements.list'),
	},
	initImage: {
		get: operation('initImage.get'),
		delete: operation('initImage.delete'),
	},
	media: { get: operation('media.get'), delete: operation('media.delete') },
	generationsImageToVideo: {
		create: operation('generationsImageToVideo.create'),
	},
	generationsTextToVideo: {
		create: operation('generationsTextToVideo.create'),
	},
	prompt: {
		randomize: operation('prompt.randomize'),
		improve: operation('prompt.improve'),
	},
	variations: {
		upscale: operation('variations.upscale'),
		removeBackground: operation('variations.removeBackground'),
		get: operation('variations.get'),
		refine: operation('variations.refine'),
		upscaleAlchemy: operation('variations.upscaleAlchemy'),
		generateLcm: operation('variations.generateLcm'),
		unzoom: operation('variations.unzoom'),
		upscaleUniversal: operation('variations.upscaleUniversal'),
	},
	motionVariations: { get: operation('motionVariations.get') },
	uploads: {
		prepareDatasetImage: operation('uploads.prepareDatasetImage'),
		addGeneratedImageToDataset: operation('uploads.addGeneratedImageToDataset'),
		prepareInitImage: operation('uploads.prepareInitImage'),
		prepareCanvasInitImage: operation('uploads.prepareCanvasInitImage'),
		prepareMedia: operation('uploads.prepareMedia'),
	},
	account: { get: operation('account.get') },
	pricing: { calculate: operation('pricing.calculate') },
};
