import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CaptivateContext } from '../index';
import { routes } from './routes';
import {
	captivateEndpointInputSchemas as inputs,
	captivateEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CaptivateContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Captivate ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Captivate ' + id + ' response.'
					: 'Captivate accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	users: { me: operation('users.me') },
	shows: {
		list: operation('shows.list'),
		listManaged: operation('shows.listManaged'),
		get: operation('shows.get'),
		getFeedUrl: operation('shows.getFeedUrl'),
		update: operation('shows.update'),
		setArtwork: operation('shows.setArtwork'),
	},
	episodes: {
		list: operation('episodes.list'),
		listScheduled: operation('episodes.listScheduled'),
		get: operation('episodes.get'),
		saveDraft: operation('episodes.saveDraft'),
		publish: operation('episodes.publish'),
		schedule: operation('episodes.schedule'),
		update: operation('episodes.update'),
	},
	media: {
		get: operation('media.get'),
		list: operation('media.list'),
		search: operation('media.search'),
		upload: operation('media.upload'),
	},
	analytics: {
		getOverview: operation('analytics.getOverview'),
		getEpisodeOverview: operation('analytics.getEpisodeOverview'),
		getAverage: operation('analytics.getAverage'),
		getTotal: operation('analytics.getTotal'),
		getEpisodeTotal: operation('analytics.getEpisodeTotal'),
		getMonthly: operation('analytics.getMonthly'),
		getEpisodeMonthly: operation('analytics.getEpisodeMonthly'),
		getRange: operation('analytics.getRange'),
		getEpisodeRange: operation('analytics.getEpisodeRange'),
		compareEpisodes: operation('analytics.compareEpisodes'),
		getWebPlayer: operation('analytics.getWebPlayer'),
	},
};
