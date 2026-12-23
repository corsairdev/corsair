import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { StrapiContext } from '../index';
import { routes } from './routes';
import {
	strapiEndpointInputSchemas as inputs,
	strapiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<StrapiContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Strapi ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// The validated input varies by route. The serializer enumerates its fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Strapi ' +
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
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		delete: operation('collections.delete'),
		create: operation('collections.create'),
		update: operation('collections.update'),
		createDraft: operation('collections.createDraft'),
		saveDraft: operation('collections.saveDraft'),
	},
	singles: {
		get: operation('singles.get'),
		delete: operation('singles.delete'),
		upsert: operation('singles.upsert'),
	},
	media: {
		list: operation('media.list'),
		listPage: operation('media.listPage'),
		get: operation('media.get'),
		delete: operation('media.delete'),
		updateInfo: operation('media.updateInfo'),
		upload: operation('media.upload'),
		replace: operation('media.replace'),
	},
	folders: {
		listPage: operation('folders.listPage'),
		get: operation('folders.get'),
	},
	contentTypes: {
		list: operation('contentTypes.list'),
		get: operation('contentTypes.get'),
	},
	components: {
		list: operation('components.list'),
		get: operation('components.get'),
	},
};
