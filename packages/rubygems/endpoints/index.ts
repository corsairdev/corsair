import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RubyGemsContext } from '../index';
import { routes } from './routes';
import {
	rubygemsEndpointInputSchemas as inputs,
	rubygemsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RubyGemsContext, Input<K>, Output<K>> {
	const { method } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid RubyGems ' + id + ' input');
		const raw = await send(ctx.key, id, input.data);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty RubyGems ' +
					id +
					' response.' +
					(method === 'GET' ? '' : ' Check the outcome before retrying.'),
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
	gems: {
		get: operation('gems.get'),
		search: operation('gems.search'),
		autocomplete: operation('gems.autocomplete'),
		reverseDependencies: operation('gems.reverseDependencies'),
		mine: operation('gems.mine'),
	},
	versions: {
		list: operation('versions.list'),
		latest: operation('versions.latest'),
		get: operation('versions.get'),
		contents: operation('versions.contents'),
		attestations: operation('versions.attestations'),
		reverseDependencies: operation('versions.reverseDependencies'),
		timeframe: operation('versions.timeframe'),
	},
	downloads: {
		total: operation('downloads.total'),
		version: operation('downloads.version'),
		top: operation('downloads.top'),
	},
	owners: { list: operation('owners.list'), gems: operation('owners.gems') },
	profiles: { get: operation('profiles.get') },
	activity: {
		latest: operation('activity.latest'),
		updated: operation('activity.updated'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		remove: operation('subscriptions.remove'),
		fire: operation('subscriptions.fire'),
	},
};
