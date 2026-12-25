import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { InngestContext } from '../index';
import { routes } from './routes';
import {
	inngestEndpointInputSchemas as inputs,
	inngestEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['data', 'environment', 'input', 'value']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex(
		(part, i) => (i > 0 || part !== 'body') && ownKeys.has(part),
	);
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
// Only the plugin's own rules have a text of their own. It says what to give instead.
function reason(issue?: { code: string; message: string }) {
	return issue?.code === 'custom' && issue.message !== 'Invalid input'
		? '. ' + issue.message
		: '';
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<InngestContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Inngest ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request') +
					reason(input.error.issues[0]),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Inngest ' + id + ' response.'
					: 'Inngest accepted ' +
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
	account: {
		get: operation('account.get'),
		getUsage: operation('account.getUsage'),
	},
	apps: {
		list: operation('apps.list'),
		get: operation('apps.get'),
		remove: operation('apps.remove'),
		listSyncs: operation('apps.listSyncs'),
		getSync: operation('apps.getSync'),
		sync: operation('apps.sync'),
	},
	functions: {
		list: operation('functions.list'),
		listByApp: operation('functions.listByApp'),
		get: operation('functions.get'),
		invoke: operation('functions.invoke'),
		pause: operation('functions.pause'),
		resume: operation('functions.resume'),
		pauseMany: operation('functions.pauseMany'),
		resumeMany: operation('functions.resumeMany'),
		archive: operation('functions.archive'),
		unarchive: operation('functions.unarchive'),
		getObjectState: operation('functions.getObjectState'),
	},
	runs: {
		listInboxEvents: operation('runs.listInboxEvents'),
		list: operation('runs.list'),
		listByFunction: operation('runs.listByFunction'),
		get: operation('runs.get'),
		getTrace: operation('runs.getTrace'),
		cancel: operation('runs.cancel'),
		rerun: operation('runs.rerun'),
		addScores: operation('runs.addScores'),
		cancelMany: operation('runs.cancelMany'),
		replay: operation('runs.replay'),
	},
	events: {
		list: operation('events.list'),
		get: operation('events.get'),
		listRuns: operation('events.listRuns'),
		send: operation('events.send'),
	},
	insights: {
		listEventSchemas: operation('insights.listEventSchemas'),
		listTables: operation('insights.listTables'),
		query: operation('insights.query'),
	},
	experiments: {
		list: operation('experiments.list'),
		listByFunction: operation('experiments.listByFunction'),
		get: operation('experiments.get'),
	},
	sessions: {
		listKeys: operation('sessions.listKeys'),
		list: operation('sessions.list'),
		listRuns: operation('sessions.listRuns'),
	},
	envs: {
		list: operation('envs.list'),
		create: operation('envs.create'),
		setArchived: operation('envs.setArchived'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
	},
	keys: {
		listEventKeys: operation('keys.listEventKeys'),
		listSigningKeys: operation('keys.listSigningKeys'),
	},
	compute: { listLogs: operation('compute.listLogs') },
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		cancel: operation('builds.cancel'),
	},
	deploys: {
		list: operation('deploys.list'),
		get: operation('deploys.get'),
		cancel: operation('deploys.cancel'),
	},
	sandboxes: {
		list: operation('sandboxes.list'),
		get: operation('sandboxes.get'),
		create: operation('sandboxes.create'),
		remove: operation('sandboxes.remove'),
		pause: operation('sandboxes.pause'),
		resume: operation('sandboxes.resume'),
		exec: operation('sandboxes.exec'),
		readFile: operation('sandboxes.readFile'),
		writeFile: operation('sandboxes.writeFile'),
	},
	processes: {
		list: operation('processes.list'),
		get: operation('processes.get'),
		start: operation('processes.start'),
		getOutput: operation('processes.getOutput'),
		signal: operation('processes.signal'),
		wait: operation('processes.wait'),
	},
	snapshots: {
		list: operation('snapshots.list'),
		get: operation('snapshots.get'),
		create: operation('snapshots.create'),
		remove: operation('snapshots.remove'),
	},
};
