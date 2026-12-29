import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { DrupalContext } from '../index';
import { unpublish } from '../publication';
import { routes } from './routes';
import {
	drupalEndpointInputSchemas as inputs,
	drupalEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DrupalContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Drupal ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const request = () =>
			id === 'nodes.unpublish'
				? unpublish(ctx.key, inputs['nodes.unpublish'].parse(input.data))
				: send(ctx.key, id, input.data as Record<string, unknown>);
		// An endpoint-specific output schema validates the response after a possible retry.
		let raw: unknown;
		try {
			raw = await request();
		} catch (error) {
			// Core renews rejected reads. Only an explicit 401 permits replaying a change.
			const refresh = (
				ctx as DrupalContext & { _refreshAuth?: () => Promise<string> }
			)._refreshAuth;
			if (
				!(error instanceof ApiError) ||
				error.status !== 401 ||
				riskLevel === 'read' ||
				!refresh
			)
				throw error;
			ctx.key = await refresh();
			raw = await request();
		}
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Drupal ' +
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
	site: { discover: operation('site.discover') },
	resources: {
		list: operation('resources.list'),
		get: operation('resources.get'),
		create: operation('resources.create'),
		update: operation('resources.update'),
		delete: operation('resources.delete'),
	},
	nodes: {
		list: operation('nodes.list'),
		get: operation('nodes.get'),
		createDraft: operation('nodes.createDraft'),
		publish: operation('nodes.publish'),
		unpublish: operation('nodes.unpublish'),
	},
	terms: { list: operation('terms.list'), get: operation('terms.get') },
	media: { list: operation('media.list'), get: operation('media.get') },
	comments: {
		list: operation('comments.list'),
		get: operation('comments.get'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		upload: operation('files.upload'),
		uploadToEntity: operation('files.uploadToEntity'),
	},
	relationships: {
		get: operation('relationships.get'),
		related: operation('relationships.related'),
		add: operation('relationships.add'),
		replace: operation('relationships.replace'),
		remove: operation('relationships.remove'),
	},
};
