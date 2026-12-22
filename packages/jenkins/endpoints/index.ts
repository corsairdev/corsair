import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<JenkinsContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success && id === 'account.current')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		create: operation('jobs.create'),
		createInFolder: operation('jobs.createInFolder'),
		configure: operation('jobs.configure'),
		rename: operation('jobs.rename'),
		remove: operation('jobs.remove'),
		copy: operation('jobs.copy'),
		enable: operation('jobs.enable'),
		disable: operation('jobs.disable'),
	},
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		lastBuild: operation('builds.lastBuild'),
		lastSuccessfulBuild: operation('builds.lastSuccessfulBuild'),
		lastFailedBuild: operation('builds.lastFailedBuild'),
		lastCompletedBuild: operation('builds.lastCompletedBuild'),
		rebuild: operation('builds.rebuild'),
		stop: operation('builds.stop'),
		remove: operation('builds.remove'),
		artifacts: operation('builds.artifacts'),
		download: operation('builds.download'),
		console: operation('builds.console'),
	},
	queue: {
		list: operation('queue.list'),
		get: operation('queue.get'),
		cancel: operation('queue.cancel'),
	},
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		create: operation('agents.create'),
		toggleOffline: operation('agents.toggleOffline'),
		remove: operation('agents.remove'),
		launch: operation('agents.launch'),
		disconnect: operation('agents.disconnect'),
		configure: operation('agents.configure'),
	},
	views: {
		list: operation('views.list'),
		jobs: operation('views.jobs'),
		create: operation('views.create'),
		configure: operation('views.configure'),
		remove: operation('views.remove'),
		addJob: operation('views.addJob'),
		removeJob: operation('views.removeJob'),
		createFromXml: operation('views.createFromXml'),
	},
	folders: {
		create: operation('folders.create'),
		createInFolder: operation('folders.createInFolder'),
		configure: operation('folders.configure'),
		rename: operation('folders.rename'),
		remove: operation('folders.remove'),
		copy: operation('folders.copy'),
		createFromXml: operation('folders.createFromXml'),
		createInFolderFromXml: operation('folders.createInFolderFromXml'),
	},
	plugins: {
		list: operation('plugins.list'),
		install: operation('plugins.install'),
	},
	controller: {
		status: operation('controller.status'),
		quietDown: operation('controller.quietDown'),
		cancelQuietDown: operation('controller.cancelQuietDown'),
	},
	credentials: { list: operation('credentials.list') },
};
