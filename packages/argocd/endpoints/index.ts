import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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
): CorsairEndpoint<ArgoCDContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (id === 'certificates.create' && Object.hasOwn(args, 'upsert'))
				throw new Error(
					'Use certificates.delete followed by certificates.create to replace an existing record. Omit upsert on create.',
				);
			if (id === 'repositories.create' && Object.hasOwn(args, 'upsert'))
				throw new Error(
					'Use repositories.update to replace an existing record. Omit upsert on create.',
				);
			if (id === 'projects.create' && Object.hasOwn(args, 'upsert'))
				throw new Error(
					'Use projects.update to replace an existing record. Omit upsert on create.',
				);
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success && id === 'session.current')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		create: operation('applications.create'),
		getManifestsWithFiles: operation('applications.getManifestsWithFiles'),
		update: operation('applications.update'),
		delete: operation('applications.delete'),
		patch: operation('applications.patch'),
		listLinks: operation('applications.listLinks'),
		getLogs: operation('applications.getLogs'),
		getManifests: operation('applications.getManifests'),
		terminateOperation: operation('applications.terminateOperation'),
		getPodLogs: operation('applications.getPodLogs'),
		patchResource: operation('applications.patchResource'),
		deleteResource: operation('applications.deleteResource'),
		listResourceActions: operation('applications.listResourceActions'),
		runResourceAction: operation('applications.runResourceAction'),
		listResourceLinks: operation('applications.listResourceLinks'),
		revisionChartDetails: operation('applications.revisionChartDetails'),
		revisionMetadata: operation('applications.revisionMetadata'),
		getOciMetadata: operation('applications.getOciMetadata'),
		updateSpec: operation('applications.updateSpec'),
		getSyncWindows: operation('applications.getSyncWindows'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		events: operation('projects.events'),
		create: operation('projects.create'),
		delete: operation('projects.delete'),
		getDetailedProject: operation('projects.getDetailedProject'),
		getGlobalProjects: operation('projects.getGlobalProjects'),
		listLinks: operation('projects.listLinks'),
		getSyncWindowsState: operation('projects.getSyncWindowsState'),
		update: operation('projects.update'),
	},
	applicationSets: {
		list: operation('applicationSets.list'),
		get: operation('applicationSets.get'),
		events: operation('applicationSets.events'),
		resources: operation('applicationSets.resources'),
		create: operation('applicationSets.create'),
		generate: operation('applicationSets.generate'),
		delete: operation('applicationSets.delete'),
	},
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
		canI: operation('accounts.canI'),
	},
	clusters: {
		list: operation('clusters.list'),
		create: operation('clusters.create'),
		get: operation('clusters.get'),
		update: operation('clusters.update'),
		delete: operation('clusters.delete'),
		invalidateCache: operation('clusters.invalidateCache'),
		rotateAuth: operation('clusters.rotateAuth'),
	},
	certificates: {
		list: operation('certificates.list'),
		create: operation('certificates.create'),
		delete: operation('certificates.delete'),
	},
	gpgkeys: {
		list: operation('gpgkeys.list'),
		create: operation('gpgkeys.create'),
		delete: operation('gpgkeys.delete'),
		get: operation('gpgkeys.get'),
	},
	notifications: {
		listServices: operation('notifications.listServices'),
		listTemplates: operation('notifications.listTemplates'),
		listTriggers: operation('notifications.listTriggers'),
	},
	repositories: {
		list: operation('repositories.list'),
		create: operation('repositories.create'),
		update: operation('repositories.update'),
		get: operation('repositories.get'),
		delete: operation('repositories.delete'),
		listApps: operation('repositories.listApps'),
		getHelmCharts: operation('repositories.getHelmCharts'),
		listOciTags: operation('repositories.listOciTags'),
		listRefs: operation('repositories.listRefs'),
		getAppDetails: operation('repositories.getAppDetails'),
	},
	settings: {
		get: operation('settings.get'),
		getPlugins: operation('settings.getPlugins'),
	},
	writeRepositories: {
		list: operation('writeRepositories.list'),
		create: operation('writeRepositories.create'),
		update: operation('writeRepositories.update'),
		getWrite: operation('writeRepositories.getWrite'),
		delete: operation('writeRepositories.delete'),
	},
	server: { version: operation('server.version') },
};
