import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DokployContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	dokployEndpointInputSchemas as inputs,
	dokployEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DokployContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Dokploy ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Dokploy ${id} answered in a shape this operation does not know, at ${place}.`
					: `Dokploy accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	applications: {
		create: operation('applications.create'),
		get: operation('applications.get'),
		reload: operation('applications.reload'),
		delete: operation('applications.delete'),
		stop: operation('applications.stop'),
		start: operation('applications.start'),
		redeploy: operation('applications.redeploy'),
		setVariables: operation('applications.setVariables'),
		setBuild: operation('applications.setBuild'),
		setGithubRepository: operation('applications.setGithubRepository'),
		setImage: operation('applications.setImage'),
		setGitRepository: operation('applications.setGitRepository'),
		update: operation('applications.update'),
		setRunOptions: operation('applications.setRunOptions'),
		deploy: operation('applications.deploy'),
		cancelQueued: operation('applications.cancelQueued'),
		cancelBuild: operation('applications.cancelBuild'),
		move: operation('applications.move'),
		search: operation('applications.search'),
		readLogs: operation('applications.readLogs'),
	},
	backups: {
		create: operation('backups.create'),
		get: operation('backups.get'),
		update: operation('backups.update'),
		delete: operation('backups.delete'),
		run: operation('backups.run'),
		listFiles: operation('backups.listFiles'),
	},
	compose: {
		create: operation('compose.create'),
		get: operation('compose.get'),
		readFile: operation('compose.readFile'),
		update: operation('compose.update'),
		setOptions: operation('compose.setOptions'),
		setFile: operation('compose.setFile'),
		setGitRepository: operation('compose.setGitRepository'),
		setGithubRepository: operation('compose.setGithubRepository'),
		setVariables: operation('compose.setVariables'),
		delete: operation('compose.delete'),
		cancelQueued: operation('compose.cancelQueued'),
		cancelBuild: operation('compose.cancelBuild'),
		listServices: operation('compose.listServices'),
		deploy: operation('compose.deploy'),
		redeploy: operation('compose.redeploy'),
		stop: operation('compose.stop'),
		start: operation('compose.start'),
		createFromTemplate: operation('compose.createFromTemplate'),
		listTemplates: operation('compose.listTemplates'),
		move: operation('compose.move'),
		search: operation('compose.search'),
		readLogs: operation('compose.readLogs'),
	},
	deployments: {
		listByApplication: operation('deployments.listByApplication'),
		listByCompose: operation('deployments.listByCompose'),
		listRecent: operation('deployments.listRecent'),
		listQueue: operation('deployments.listQueue'),
		listByType: operation('deployments.listByType'),
		readLogs: operation('deployments.readLogs'),
	},
	destinations: {
		create: operation('destinations.create'),
		list: operation('destinations.list'),
		delete: operation('destinations.delete'),
	},
	containers: {
		list: operation('containers.list'),
		restart: operation('containers.restart'),
		start: operation('containers.start'),
		stop: operation('containers.stop'),
		remove: operation('containers.remove'),
		get: operation('containers.get'),
		listByService: operation('containers.listByService'),
		getStats: operation('containers.getStats'),
	},
	domains: {
		create: operation('domains.create'),
		listByApplication: operation('domains.listByApplication'),
		listByCompose: operation('domains.listByCompose'),
		suggestHost: operation('domains.suggestHost'),
		update: operation('domains.update'),
		get: operation('domains.get'),
		delete: operation('domains.delete'),
		checkDns: operation('domains.checkDns'),
	},
	gitProviders: {
		list: operation('gitProviders.list'),
		listGithubRepositories: operation('gitProviders.listGithubRepositories'),
		listGithubBranches: operation('gitProviders.listGithubBranches'),
	},
	databases: {
		createMariadb: operation('databases.createMariadb'),
		createMongo: operation('databases.createMongo'),
		createMysql: operation('databases.createMysql'),
		createPostgres: operation('databases.createPostgres'),
		get: operation('databases.get'),
		start: operation('databases.start'),
		stop: operation('databases.stop'),
		setExternalPort: operation('databases.setExternalPort'),
		deploy: operation('databases.deploy'),
		delete: operation('databases.delete'),
		setVariables: operation('databases.setVariables'),
		restart: operation('databases.restart'),
		update: operation('databases.update'),
		setRunOptions: operation('databases.setRunOptions'),
		changePassword: operation('databases.changePassword'),
		move: operation('databases.move'),
		rebuild: operation('databases.rebuild'),
		search: operation('databases.search'),
		readLogs: operation('databases.readLogs'),
		createRedis: operation('databases.createRedis'),
	},
	mounts: {
		create: operation('mounts.create'),
		delete: operation('mounts.delete'),
		update: operation('mounts.update'),
		list: operation('mounts.list'),
	},
	notifications: {
		createSlack: operation('notifications.createSlack'),
		createDiscord: operation('notifications.createDiscord'),
		delete: operation('notifications.delete'),
		list: operation('notifications.list'),
		createCustom: operation('notifications.createCustom'),
	},
	ports: {
		create: operation('ports.create'),
		delete: operation('ports.delete'),
	},
	previews: {
		list: operation('previews.list'),
		delete: operation('previews.delete'),
		redeploy: operation('previews.redeploy'),
	},
	projects: {
		create: operation('projects.create'),
		get: operation('projects.get'),
		list: operation('projects.list'),
		delete: operation('projects.delete'),
		update: operation('projects.update'),
		setVariables: operation('projects.setVariables'),
		duplicate: operation('projects.duplicate'),
	},
	redirects: {
		create: operation('redirects.create'),
		delete: operation('redirects.delete'),
	},
	registries: {
		create: operation('registries.create'),
		delete: operation('registries.delete'),
		list: operation('registries.list'),
	},
	logins: {
		create: operation('logins.create'),
		delete: operation('logins.delete'),
	},
	servers: { get: operation('servers.get'), list: operation('servers.list') },
	maintenance: {
		cleanImages: operation('maintenance.cleanImages'),
		cleanVolumes: operation('maintenance.cleanVolumes'),
		cleanContainers: operation('maintenance.cleanContainers'),
		cleanBuildCache: operation('maintenance.cleanBuildCache'),
	},
	server: {
		getDiskUsage: operation('server.getDiskUsage'),
		getVersion: operation('server.getVersion'),
		getHealth: operation('server.getHealth'),
	},
	sshKeys: { list: operation('sshKeys.list') },
	nodes: { list: operation('nodes.list') },
	members: {
		list: operation('members.list'),
		remove: operation('members.remove'),
		invite: operation('members.invite'),
		listInvitations: operation('members.listInvitations'),
		revokeInvitation: operation('members.revokeInvitation'),
		setRole: operation('members.setRole'),
	},
	schedules: {
		create: operation('schedules.create'),
		update: operation('schedules.update'),
		delete: operation('schedules.delete'),
		list: operation('schedules.list'),
		get: operation('schedules.get'),
		run: operation('schedules.run'),
	},
	rollbacks: { run: operation('rollbacks.run') },
	volumeBackups: {
		list: operation('volumeBackups.list'),
		create: operation('volumeBackups.create'),
		get: operation('volumeBackups.get'),
		delete: operation('volumeBackups.delete'),
		update: operation('volumeBackups.update'),
		run: operation('volumeBackups.run'),
	},
	environments: {
		create: operation('environments.create'),
		get: operation('environments.get'),
		list: operation('environments.list'),
		delete: operation('environments.delete'),
		update: operation('environments.update'),
		setVariables: operation('environments.setVariables'),
	},
	tags: {
		create: operation('tags.create'),
		list: operation('tags.list'),
		delete: operation('tags.delete'),
		assign: operation('tags.assign'),
		unassign: operation('tags.unassign'),
	},
};
