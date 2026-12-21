import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HeliconeContext } from '../index';
import { routes } from './routes';
import {
	heliconeEndpointInputSchemas as inputs,
	heliconeEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HeliconeContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Helicone ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Helicone ' +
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
	requests: {
		count: operation('requests.count'),
		feedback: operation('requests.feedback'),
		setProperty: operation('requests.setProperty'),
		score: operation('requests.score'),
	},
	users: {
		overview: operation('users.overview'),
		metrics: operation('users.metrics'),
	},
	sessions: {
		count: operation('sessions.count'),
		names: operation('sessions.names'),
		metrics: operation('sessions.metrics'),
	},
	metrics: {
		totalRequests: operation('metrics.totalRequests'),
		totalCost: operation('metrics.totalCost'),
		averageLatency: operation('metrics.averageLatency'),
		averageTimeToFirstToken: operation('metrics.averageTimeToFirstToken'),
		averageTokensPerRequest: operation('metrics.averageTokensPerRequest'),
		totalThreats: operation('metrics.totalThreats'),
		activeUsers: operation('metrics.activeUsers'),
		requestOverTime: operation('metrics.requestOverTime'),
		costOverTime: operation('metrics.costOverTime'),
		tokensOverTime: operation('metrics.tokensOverTime'),
		latencyOverTime: operation('metrics.latencyOverTime'),
		timeToFirstToken: operation('metrics.timeToFirstToken'),
		usersOverTime: operation('metrics.usersOverTime'),
		threatsOverTime: operation('metrics.threatsOverTime'),
		errorOverTime: operation('metrics.errorOverTime'),
		requestStatusOverTime: operation('metrics.requestStatusOverTime'),
		requestCount: operation('metrics.requestCount'),
		models: operation('metrics.models'),
		country: operation('metrics.country'),
		quantiles: operation('metrics.quantiles'),
	},
};
