import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { StabilityAIContext } from '../index';
import { routes } from './routes';
import {
	stabilityEndpointInputSchemas as inputs,
	stabilityEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<StabilityAIContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid StabilityAI ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty StabilityAI ' +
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
	user: {
		getBalance: operation('user.getBalance'),
		getAccount: operation('user.getAccount'),
	},
	audio: {
		getResult: operation('audio.getResult'),
		transform: operation('audio.transform'),
		inpaint: operation('audio.inpaint'),
		generate: operation('audio.generate'),
	},
	models: {
		cancel: operation('models.cancel'),
		remove: operation('models.remove'),
		finalize: operation('models.finalize'),
		get: operation('models.get'),
		list: operation('models.list'),
		train: operation('models.train'),
		update: operation('models.update'),
		create: operation('models.create'),
		requestUploadUrls: operation('models.requestUploadUrls'),
		profile: operation('models.profile'),
	},
	audio2: {
		transform: operation('audio2.transform'),
		inpaint: operation('audio2.inpaint'),
		generate: operation('audio2.generate'),
	},
};
