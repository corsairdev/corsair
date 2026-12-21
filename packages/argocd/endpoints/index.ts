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
		create: operation('applications.create'),
		getManifestsWithFiles: operation('applications.getManifestsWithFiles'),
		update: operation('applications.update'),
		delete: operation('applications.delete'),
		patch: operation('applications.patch'),
		listLinks: operation('applications.listLinks'),
		podLogs2: operation('applications.podLogs2'),
		getManifests: operation('applications.getManifests'),
		terminateOperation: operation('applications.terminateOperation'),
		podLogs: operation('applications.podLogs'),
		patchResource: operation('applications.patchResource'),
		deleteResource: operation('applications.deleteResource'),
		listResourceActions: operation('applications.listResourceActions'),
		runResourceAction: operation('applications.runResourceAction'),
		runResourceActionV2: operation('applications.runResourceActionV2'),
		listResourceLinks: operation('applications.listResourceLinks'),
		revisionChartDetails: operation('applications.revisionChartDetails'),
		revisionMetadata: operation('applications.revisionMetadata'),
		getOCIMetadata: operation('applications.getOCIMetadata'),
		updateSpec: operation('applications.updateSpec'),
		getApplicationSyncWindows: operation(
			'applications.getApplicationSyncWindows',
		),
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
	applicationsets: {
		create: operation('applicationsets.create'),
		generate: operation('applicationsets.generate'),
		delete: operation('applicationsets.delete'),
	},
	certificates: {
		listCertificates: operation('certificates.listCertificates'),
		createCertificate: operation('certificates.createCertificate'),
		deleteCertificate: operation('certificates.deleteCertificate'),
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
		listRepositories: operation('repositories.listRepositories'),
		createRepository: operation('repositories.createRepository'),
		updateRepository: operation('repositories.updateRepository'),
		get: operation('repositories.get'),
		deleteRepository: operation('repositories.deleteRepository'),
		listApps: operation('repositories.listApps'),
		getHelmCharts: operation('repositories.getHelmCharts'),
		listOCITags: operation('repositories.listOCITags'),
		listRefs: operation('repositories.listRefs'),
		getAppDetails: operation('repositories.getAppDetails'),
	},
	settings: {
		get: operation('settings.get'),
		getPlugins: operation('settings.getPlugins'),
	},
	writeRepositories: {
		listWriteRepositories: operation('writeRepositories.listWriteRepositories'),
		createWriteRepository: operation('writeRepositories.createWriteRepository'),
		updateWriteRepository: operation('writeRepositories.updateWriteRepository'),
		getWrite: operation('writeRepositories.getWrite'),
		deleteWriteRepository: operation('writeRepositories.deleteWriteRepository'),
	},
	server: { version: operation('server.version') },
};
