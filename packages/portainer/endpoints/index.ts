import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PortainerContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	portainerEndpointInputSchemas as inputs,
	portainerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: unknown) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PortainerContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Portainer ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Portainer ${id} answered in a shape this operation does not know, at ${place}.`
					: `Portainer accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	customTemplates: {
		list: operation('customTemplates.list'),
		get: operation('customTemplates.get'),
		update: operation('customTemplates.update'),
		delete: operation('customTemplates.delete'),
		getFile: operation('customTemplates.getFile'),
		create: operation('customTemplates.create'),
	},
	containers: {
		recreate: operation('containers.recreate'),
		list: operation('containers.list'),
		get: operation('containers.get'),
		getLogs: operation('containers.getLogs'),
		getUsage: operation('containers.getUsage'),
		create: operation('containers.create'),
		start: operation('containers.start'),
		stop: operation('containers.stop'),
		restart: operation('containers.restart'),
		kill: operation('containers.kill'),
		pause: operation('containers.pause'),
		unpause: operation('containers.unpause'),
		rename: operation('containers.rename'),
		setLimits: operation('containers.setLimits'),
		runCommand: operation('containers.runCommand'),
		delete: operation('containers.delete'),
		deleteStopped: operation('containers.deleteStopped'),
	},
	docker: {
		getSummary: operation('docker.getSummary'),
		getInfo: operation('docker.getInfo'),
		listEvents: operation('docker.listEvents'),
	},
	images: {
		list: operation('images.list'),
		pull: operation('images.pull'),
		delete: operation('images.delete'),
		deleteUnused: operation('images.deleteUnused'),
	},
	environmentGroups: {
		list: operation('environmentGroups.list'),
		create: operation('environmentGroups.create'),
		update: operation('environmentGroups.update'),
		delete: operation('environmentGroups.delete'),
		addEnvironment: operation('environmentGroups.addEnvironment'),
		removeEnvironment: operation('environmentGroups.removeEnvironment'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		update: operation('environments.update'),
		setAccess: operation('environments.setAccess'),
		delete: operation('environments.delete'),
		refresh: operation('environments.refresh'),
		getSummary: operation('environments.getSummary'),
	},
	services: {
		redeploy: operation('services.redeploy'),
		list: operation('services.list'),
		get: operation('services.get'),
		delete: operation('services.delete'),
		getLogs: operation('services.getLogs'),
		scale: operation('services.scale'),
		listTasks: operation('services.listTasks'),
		listNodes: operation('services.listNodes'),
	},
	helm: {
		listReleases: operation('helm.listReleases'),
		install: operation('helm.install'),
		getRelease: operation('helm.getRelease'),
		uninstall: operation('helm.uninstall'),
		listRevisions: operation('helm.listRevisions'),
		rollback: operation('helm.rollback'),
		searchCharts: operation('helm.searchCharts'),
	},
	gitSources: { list: operation('gitSources.list') },
	kubernetes: {
		listApplications: operation('kubernetes.listApplications'),
		listConfigMaps: operation('kubernetes.listConfigMaps'),
		listCronJobs: operation('kubernetes.listCronJobs'),
		deleteCronJobs: operation('kubernetes.deleteCronJobs'),
		getSummary: operation('kubernetes.getSummary'),
		listIngresses: operation('kubernetes.listIngresses'),
		deleteIngresses: operation('kubernetes.deleteIngresses'),
		listJobs: operation('kubernetes.listJobs'),
		deleteJobs: operation('kubernetes.deleteJobs'),
		getNodeUsage: operation('kubernetes.getNodeUsage'),
		listNamespaces: operation('kubernetes.listNamespaces'),
		createNamespace: operation('kubernetes.createNamespace'),
		deleteNamespaces: operation('kubernetes.deleteNamespaces'),
		listDeployments: operation('kubernetes.listDeployments'),
		deleteDeployment: operation('kubernetes.deleteDeployment'),
		rollbackDeployment: operation('kubernetes.rollbackDeployment'),
		scaleDeployment: operation('kubernetes.scaleDeployment'),
		listEvents: operation('kubernetes.listEvents'),
		listPods: operation('kubernetes.listPods'),
		deletePod: operation('kubernetes.deletePod'),
		getPodLogs: operation('kubernetes.getPodLogs'),
		listNodes: operation('kubernetes.listNodes'),
		listVolumeClaims: operation('kubernetes.listVolumeClaims'),
		deleteVolumeClaims: operation('kubernetes.deleteVolumeClaims'),
		listSecrets: operation('kubernetes.listSecrets'),
		listServices: operation('kubernetes.listServices'),
		deleteServices: operation('kubernetes.deleteServices'),
		getVersion: operation('kubernetes.getVersion'),
	},
	registries: {
		list: operation('registries.list'),
		create: operation('registries.create'),
		update: operation('registries.update'),
		delete: operation('registries.delete'),
	},
	accessControls: {
		create: operation('accessControls.create'),
		update: operation('accessControls.update'),
		delete: operation('accessControls.delete'),
	},
	stacks: {
		list: operation('stacks.list'),
		get: operation('stacks.get'),
		update: operation('stacks.update'),
		delete: operation('stacks.delete'),
		getFile: operation('stacks.getFile'),
		redeployFromGit: operation('stacks.redeployFromGit'),
		start: operation('stacks.start'),
		stop: operation('stacks.stop'),
		createOnKubernetes: operation('stacks.createOnKubernetes'),
		createFromGit: operation('stacks.createFromGit'),
		create: operation('stacks.create'),
		createOnSwarm: operation('stacks.createOnSwarm'),
	},
	server: { getStatus: operation('server.getStatus') },
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		delete: operation('tags.delete'),
	},
	teams: {
		addMember: operation('teams.addMember'),
		removeMember: operation('teams.removeMember'),
		list: operation('teams.list'),
		create: operation('teams.create'),
		rename: operation('teams.rename'),
		delete: operation('teams.delete'),
		listMembers: operation('teams.listMembers'),
	},
	appTemplates: { list: operation('appTemplates.list') },
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		setRole: operation('users.setRole'),
		delete: operation('users.delete'),
		listAccess: operation('users.listAccess'),
		getMe: operation('users.getMe'),
	},
	volumes: {
		list: operation('volumes.list'),
		create: operation('volumes.create'),
		delete: operation('volumes.delete'),
		deleteUnused: operation('volumes.deleteUnused'),
	},
	networks: {
		list: operation('networks.list'),
		get: operation('networks.get'),
		delete: operation('networks.delete'),
		create: operation('networks.create'),
		connect: operation('networks.connect'),
		disconnect: operation('networks.disconnect'),
		deleteUnused: operation('networks.deleteUnused'),
	},
};
