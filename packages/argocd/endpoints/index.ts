import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ArgoCDContext } from '../index';
import { routes } from './routes';
import {
	argocdEndpointInputSchemas as inputs,
	argocdEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ArgoCDContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid ArgoCD ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty ArgoCD ' +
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
	session: { current: operation('session.current') },
	applications: {
		list: operation('applications.list'),
		get: operation('applications.get'),
		events: operation('applications.events'),
		resources: operation('applications.resources'),
		sync: operation('applications.sync'),
		rollback: operation('applications.rollback'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		events: operation('projects.events'),
	},
	applicationSets: {
		list: operation('applicationSets.list'),
		get: operation('applicationSets.get'),
		events: operation('applicationSets.events'),
		resources: operation('applicationSets.resources'),
	},
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
		canI: operation('accounts.canI'),
	},
	clusters: { list: operation('clusters.list') },
};
