import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RunwareContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	runwareEndpointInputSchemas as inputs,
	runwareEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RunwareContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Runware ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a blank answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && blank(raw))
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Runware ${id} answered in a shape this operation does not know, at ${place}.`
					: `Runware accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	images: {
		generate: operation('images.generate'),
		mask: operation('images.mask'),
		preprocess: operation('images.preprocess'),
		vectorize: operation('images.vectorize'),
	},
	videos: { generate: operation('videos.generate') },
	audio: { generate: operation('audio.generate') },
	text: { generate: operation('text.generate') },
	worlds: { generate: operation('worlds.generate') },
	models3d: { generate: operation('models3d.generate') },
	media: {
		upscale: operation('media.upscale'),
		removeBackground: operation('media.removeBackground'),
		caption: operation('media.caption'),
		process: operation('media.process'),
		upload: operation('media.upload'),
		delete: operation('media.delete'),
	},
	prompts: { enhance: operation('prompts.enhance') },
	models: {
		train: operation('models.train'),
		search: operation('models.search'),
		getSchema: operation('models.getSchema'),
		upload: operation('models.upload'),
	},
	tasks: {
		getResult: operation('tasks.getResult'),
		getDetails: operation('tasks.getDetails'),
	},
	account: {
		getDetails: operation('account.getDetails'),
		getUsage: operation('account.getUsage'),
		getPerformance: operation('account.getPerformance'),
		getErrors: operation('account.getErrors'),
	},
	apps: {
		list: operation('apps.list'),
		create: operation('apps.create'),
		get: operation('apps.get'),
		update: operation('apps.update'),
		delete: operation('apps.delete'),
		getSummary: operation('apps.getSummary'),
		deploy: operation('apps.deploy'),
		stop: operation('apps.stop'),
		resume: operation('apps.resume'),
		favorite: operation('apps.favorite'),
		unfavorite: operation('apps.unfavorite'),
		listEvents: operation('apps.listEvents'),
		listErrors: operation('apps.listErrors'),
	},
	endpoints: {
		list: operation('endpoints.list'),
		get: operation('endpoints.get'),
	},
	versions: {
		list: operation('versions.list'),
		get: operation('versions.get'),
		delete: operation('versions.delete'),
	},
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		delete: operation('builds.delete'),
	},
	workers: { list: operation('workers.list'), get: operation('workers.get') },
	appTasks: {
		start: operation('appTasks.start'),
		get: operation('appTasks.get'),
		list: operation('appTasks.list'),
		cancel: operation('appTasks.cancel'),
		cancelAll: operation('appTasks.cancelAll'),
	},
	environmentVariables: {
		list: operation('environmentVariables.list'),
		getValue: operation('environmentVariables.getValue'),
		set: operation('environmentVariables.set'),
		delete: operation('environmentVariables.delete'),
	},
	environments: {
		list: operation('environments.list'),
		create: operation('environments.create'),
		get: operation('environments.get'),
		update: operation('environments.update'),
		delete: operation('environments.delete'),
		setUnauthenticatedAccess: operation(
			'environments.setUnauthenticatedAccess',
		),
	},
	environmentDefaults: {
		get: operation('environmentDefaults.get'),
		update: operation('environmentDefaults.update'),
		setUnauthenticatedAccess: operation(
			'environmentDefaults.setUnauthenticatedAccess',
		),
	},
	gpuTypes: {
		list: operation('gpuTypes.list'),
		get: operation('gpuTypes.get'),
	},
	regions: { list: operation('regions.list') },
	metrics: {
		listQueries: operation('metrics.listQueries'),
		getSeries: operation('metrics.getSeries'),
	},
	logs: { listEntries: operation('logs.listEntries') },
	secrets: {
		list: operation('secrets.list'),
		listApps: operation('secrets.listApps'),
		listByApp: operation('secrets.listByApp'),
		attach: operation('secrets.attach'),
		detach: operation('secrets.detach'),
		copy: operation('secrets.copy'),
		delete: operation('secrets.delete'),
	},
	connectors: {
		list: operation('connectors.list'),
		create: operation('connectors.create'),
		get: operation('connectors.get'),
		update: operation('connectors.update'),
		delete: operation('connectors.delete'),
		listByApp: operation('connectors.listByApp'),
		attach: operation('connectors.attach'),
		detach: operation('connectors.detach'),
		test: operation('connectors.test'),
		getTest: operation('connectors.getTest'),
	},
	sources: { list: operation('sources.list'), get: operation('sources.get') },
	usage: {
		list: operation('usage.list'),
		getSummary: operation('usage.getSummary'),
		getCreditPool: operation('usage.getCreditPool'),
		listReservedCapacity: operation('usage.listReservedCapacity'),
	},
	auditLogs: { list: operation('auditLogs.list') },
	volumes: {
		getSettings: operation('volumes.getSettings'),
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		get: operation('volumes.get'),
		update: operation('volumes.update'),
		delete: operation('volumes.delete'),
		listReferences: operation('volumes.listReferences'),
		listFiles: operation('volumes.listFiles'),
		removeFiles: operation('volumes.removeFiles'),
	},
};
