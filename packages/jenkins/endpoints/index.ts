import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { JenkinsContext } from '../index';
import { routes } from './routes';
import {
	jenkinsEndpointInputSchemas as inputs,
	jenkinsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<JenkinsContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Jenkins ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Jenkins ' +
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
	account: { current: operation('account.current') },
	jobs: {
		list: operation('jobs.list'),
		get: operation('jobs.get'),
		children: operation('jobs.children'),
		build: operation('jobs.build'),
		buildWithParameters: operation('jobs.buildWithParameters'),
	},
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		lastBuild: operation('builds.lastBuild'),
		lastSuccessfulBuild: operation('builds.lastSuccessfulBuild'),
		lastFailedBuild: operation('builds.lastFailedBuild'),
		lastCompletedBuild: operation('builds.lastCompletedBuild'),
	},
	queue: { list: operation('queue.list'), get: operation('queue.get') },
	agents: { list: operation('agents.list'), get: operation('agents.get') },
	views: { list: operation('views.list'), jobs: operation('views.jobs') },
};
