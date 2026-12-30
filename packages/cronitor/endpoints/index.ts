import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CronitorContext } from '../index';
import { routes } from './routes';
import {
	cronitorEndpointInputSchemas as inputs,
	cronitorEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CronitorContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Cronitor ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Cronitor ' +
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
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		pause: operation('groups.pause'),
		pauseFor: operation('groups.pauseFor'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		create: operation('environments.create'),
		update: operation('environments.update'),
		remove: operation('environments.remove'),
	},
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		create: operation('notifications.create'),
		update: operation('notifications.update'),
		remove: operation('notifications.remove'),
	},
	metrics: {
		series: operation('metrics.series'),
		aggregates: operation('metrics.aggregates'),
	},
	integrations: {
		list: operation('integrations.list'),
		services: operation('integrations.services'),
	},
	errorApps: {
		list: operation('errorApps.list'),
		get: operation('errorApps.get'),
	},
	errors: {
		list: operation('errors.list'),
		get: operation('errors.get'),
		update: operation('errors.update'),
	},
	issues: {
		list: operation('issues.list'),
		create: operation('issues.create'),
		get: operation('issues.get'),
		replace: operation('issues.replace'),
		remove: operation('issues.remove'),
		bulk: operation('issues.bulk'),
	},
	maintenance: {
		list: operation('maintenance.list'),
		create: operation('maintenance.create'),
		get: operation('maintenance.get'),
		update: operation('maintenance.update'),
		remove: operation('maintenance.remove'),
	},
	monitors: {
		list: operation('monitors.list'),
		create: operation('monitors.create'),
		get: operation('monitors.get'),
		remove: operation('monitors.remove'),
		pause: operation('monitors.pause'),
		pauseFor: operation('monitors.pauseFor'),
	},
	reports: { list: operation('reports.list'), get: operation('reports.get') },
	siteErrors: {
		list: operation('siteErrors.list'),
		get: operation('siteErrors.get'),
	},
	sites: {
		list: operation('sites.list'),
		create: operation('sites.create'),
		get: operation('sites.get'),
		replace: operation('sites.replace'),
		remove: operation('sites.remove'),
	},
	components: {
		list: operation('components.list'),
		create: operation('components.create'),
		get: operation('components.get'),
		replace: operation('components.replace'),
		remove: operation('components.remove'),
	},
	statusPages: {
		list: operation('statusPages.list'),
		create: operation('statusPages.create'),
		get: operation('statusPages.get'),
		replace: operation('statusPages.replace'),
		remove: operation('statusPages.remove'),
	},
};
