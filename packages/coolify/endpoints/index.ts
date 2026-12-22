import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CoolifyContext } from '../index';
import { routes } from './routes';
import {
	coolifyEndpointInputSchemas as inputs,
	coolifyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only visit callback fields on the operations that own them. Other URLs are customer content.
function callbackAddress(data: unknown, path: string, writing = false): void {
	if (Array.isArray(data)) {
		for (const item of data) callbackAddress(item, path, writing);
		return;
	}
	if (!data || typeof data !== 'object') return;
	const [key, ...rest] = path.split('.');
	if (!key || !Object.hasOwn(data, key)) return;
	// Only string leaves at the configured path are callback URLs.
	const field: unknown = Reflect.get(data, key);
	if (rest.length) {
		callbackAddress(field, rest.join('.'), writing);
		return;
	}
	if (typeof field !== 'string') return;
	const match = /^(https?:\/\/[^:/@?#]*:)([^/@?#]+)(@.*)$/i.exec(field);
	if (!match) return;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(match[2]!))
			throw new Error('Enter the real callback password in ' + key);
		return;
	}
	Reflect.set(data, key, match[1] + '***' + match[3]);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CoolifyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Coolify ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		if (id.startsWith('applications.') || id.startsWith('services.'))
			for (const path of ['body.webhook_url'])
				callbackAddress(input.data, path, true);
		// The transport enumerates the validated fields of different operation inputs.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		if (id.startsWith('applications.') || id.startsWith('services.'))
			for (const path of ['webhook_url']) callbackAddress(raw, path);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Coolify ' +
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
	applications: {
		deleteStorageBackupSchedule: operation(
			'applications.deleteStorageBackupSchedule',
		),
		removeTag: operation('applications.removeTag'),
		deleteEnv: operation('applications.deleteEnv'),
		updateEnvBulk: operation('applications.updateEnvBulk'),
		updateEnv: operation('applications.updateEnv'),
		createEnv: operation('applications.createEnv'),
		listEnv: operation('applications.listEnv'),
		listPreviews: operation('applications.listPreviews'),
		createPreview: operation('applications.createPreview'),
		getPreview: operation('applications.getPreview'),
		deletePreview: operation('applications.deletePreview'),
		list: operation('applications.list'),
		createPublic: operation('applications.createPublic'),
		createFromGitHub: operation('applications.createFromGitHub'),
		createFromGitea: operation('applications.createFromGitea'),
		createWithDeployKey: operation('applications.createWithDeployKey'),
		createFromDockerfile: operation('applications.createFromDockerfile'),
		createFromDockerImage: operation('applications.createFromDockerImage'),
		get: operation('applications.get'),
		delete: operation('applications.delete'),
		update: operation('applications.update'),
		getLogs: operation('applications.getLogs'),
		getPreviewLogs: operation('applications.getPreviewLogs'),
		start: operation('applications.start'),
		stop: operation('applications.stop'),
		restart: operation('applications.restart'),
		move: operation('applications.move'),
		listStorage: operation('applications.listStorage'),
		createStorage: operation('applications.createStorage'),
		updateStorage: operation('applications.updateStorage'),
		deleteStorage: operation('applications.deleteStorage'),
		listTags: operation('applications.listTags'),
		addTag: operation('applications.addTag'),
		clone: operation('applications.clone'),
		listRollbackImages: operation('applications.listRollbackImages'),
		rollBack: operation('applications.rollBack'),
		getDns: operation('applications.getDns'),
		createDnsRecord: operation('applications.createDnsRecord'),
		replaceDnsRecord: operation('applications.replaceDnsRecord'),
		releaseDnsRecord: operation('applications.releaseDnsRecord'),
		listScheduledTasks: operation('applications.listScheduledTasks'),
		createScheduledTask: operation('applications.createScheduledTask'),
		deleteScheduledTask: operation('applications.deleteScheduledTask'),
		updateScheduledTask: operation('applications.updateScheduledTask'),
		listTaskExecutions: operation('applications.listTaskExecutions'),
		setBackupSchedule: operation('applications.setBackupSchedule'),
		listStorageBackups: operation('applications.listStorageBackups'),
		runStorageBackup: operation('applications.runStorageBackup'),
		listVulnerabilities: operation('applications.listVulnerabilities'),
	},
	databases: {
		updateBackupSchedule: operation('databases.updateBackupSchedule'),
		update: operation('databases.update'),
		createClickHouse: operation('databases.createClickHouse'),
		createSQLite: operation('databases.createSQLite'),
		createDragonfly: operation('databases.createDragonfly'),
		createRedis: operation('databases.createRedis'),
		createMongoDB: operation('databases.createMongoDB'),
		createKeyDB: operation('databases.createKeyDB'),
		createMariaDB: operation('databases.createMariaDB'),
		createMySQL: operation('databases.createMySQL'),
		createPostgreSQL: operation('databases.createPostgreSQL'),
		deleteStorageBackupSchedule: operation(
			'databases.deleteStorageBackupSchedule',
		),
		removeTag: operation('databases.removeTag'),
		deleteEnv: operation('databases.deleteEnv'),
		updateEnvBulk: operation('databases.updateEnvBulk'),
		updateEnv: operation('databases.updateEnv'),
		createEnv: operation('databases.createEnv'),
		listEnv: operation('databases.listEnv'),
		list: operation('databases.list'),
		listBackups: operation('databases.listBackups'),
		scheduleBackup: operation('databases.scheduleBackup'),
		get: operation('databases.get'),
		delete: operation('databases.delete'),
		deleteBackupSchedule: operation('databases.deleteBackupSchedule'),
		getLogs: operation('databases.getLogs'),
		deleteBackupExecution: operation('databases.deleteBackupExecution'),
		listBackupExecutions: operation('databases.listBackupExecutions'),
		move: operation('databases.move'),
		start: operation('databases.start'),
		stop: operation('databases.stop'),
		restart: operation('databases.restart'),
		listStorage: operation('databases.listStorage'),
		createStorage: operation('databases.createStorage'),
		updateStorage: operation('databases.updateStorage'),
		deleteStorage: operation('databases.deleteStorage'),
		listTags: operation('databases.listTags'),
		addTag: operation('databases.addTag'),
		setBackupSchedule: operation('databases.setBackupSchedule'),
		listStorageBackups: operation('databases.listStorageBackups'),
		runStorageBackup: operation('databases.runStorageBackup'),
		listVulnerabilities: operation('databases.listVulnerabilities'),
	},
	deployments: {
		list: operation('deployments.list'),
		get: operation('deployments.get'),
		cancel: operation('deployments.cancel'),
		trigger: operation('deployments.trigger'),
		listByApp: operation('deployments.listByApp'),
	},
	destinations: {
		list: operation('destinations.list'),
		get: operation('destinations.get'),
		delete: operation('destinations.delete'),
		update: operation('destinations.update'),
	},
	servers: {
		listDestinations: operation('servers.listDestinations'),
		createDestination: operation('servers.createDestination'),
		createHetzner: operation('servers.createHetzner'),
		getDockerCleanup: operation('servers.getDockerCleanup'),
		updateDockerCleanup: operation('servers.updateDockerCleanup'),
		runDockerCleanup: operation('servers.runDockerCleanup'),
		listCleanupExecutions: operation('servers.listCleanupExecutions'),
		getProxy: operation('servers.getProxy'),
		updateProxy: operation('servers.updateProxy'),
		restartProxy: operation('servers.restartProxy'),
		getSentinel: operation('servers.getSentinel'),
		list: operation('servers.list'),
		create: operation('servers.create'),
		get: operation('servers.get'),
		delete: operation('servers.delete'),
		update: operation('servers.update'),
		listResources: operation('servers.listResources'),
		listDomains: operation('servers.listDomains'),
		validateOrInstall: operation('servers.validateOrInstall'),
		resetHostKey: operation('servers.resetHostKey'),
	},
	dns: { listZones: operation('dns.listZones') },
	services: {
		deleteStorageBackupSchedule: operation(
			'services.deleteStorageBackupSchedule',
		),
		removeTag: operation('services.removeTag'),
		deleteEnv: operation('services.deleteEnv'),
		updateEnvBulk: operation('services.updateEnvBulk'),
		updateEnv: operation('services.updateEnv'),
		createEnv: operation('services.createEnv'),
		listEnv: operation('services.listEnv'),
		getDns: operation('services.getDns'),
		createDnsRecord: operation('services.createDnsRecord'),
		replaceDnsRecord: operation('services.replaceDnsRecord'),
		releaseDnsRecord: operation('services.releaseDnsRecord'),
		listScheduledTasks: operation('services.listScheduledTasks'),
		createScheduledTask: operation('services.createScheduledTask'),
		deleteScheduledTask: operation('services.deleteScheduledTask'),
		updateScheduledTask: operation('services.updateScheduledTask'),
		listTaskExecutions: operation('services.listTaskExecutions'),
		listApps: operation('services.listApps'),
		getApp: operation('services.getApp'),
		updateApp: operation('services.updateApp'),
		getAppLogs: operation('services.getAppLogs'),
		startApp: operation('services.startApp'),
		restartApp: operation('services.restartApp'),
		stopApp: operation('services.stopApp'),
		listDatabases: operation('services.listDatabases'),
		getDatabase: operation('services.getDatabase'),
		updateDatabase: operation('services.updateDatabase'),
		getDatabaseLogs: operation('services.getDatabaseLogs'),
		startDatabase: operation('services.startDatabase'),
		restartDatabase: operation('services.restartDatabase'),
		stopDatabase: operation('services.stopDatabase'),
		list: operation('services.list'),
		create: operation('services.create'),
		get: operation('services.get'),
		delete: operation('services.delete'),
		update: operation('services.update'),
		getLogs: operation('services.getLogs'),
		move: operation('services.move'),
		start: operation('services.start'),
		stop: operation('services.stop'),
		restart: operation('services.restart'),
		listStorage: operation('services.listStorage'),
		createStorage: operation('services.createStorage'),
		updateStorage: operation('services.updateStorage'),
		deleteStorage: operation('services.deleteStorage'),
		listTags: operation('services.listTags'),
		addTag: operation('services.addTag'),
		setBackupSchedule: operation('services.setBackupSchedule'),
		listStorageBackups: operation('services.listStorageBackups'),
		runStorageBackup: operation('services.runStorageBackup'),
		listVulnerabilities: operation('services.listVulnerabilities'),
	},
	hetzner: {
		listLocations: operation('hetzner.listLocations'),
		listServerTypes: operation('hetzner.listServerTypes'),
		listImages: operation('hetzner.listImages'),
		listSshKeys: operation('hetzner.listSshKeys'),
		listFirewalls: operation('hetzner.listFirewalls'),
		listNetworks: operation('hetzner.listNetworks'),
	},
	api: { disable: operation('api.disable') },
	mcp: { enable: operation('mcp.enable'), disable: operation('mcp.disable') },
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		delete: operation('projects.delete'),
		update: operation('projects.update'),
		getEnvironment: operation('projects.getEnvironment'),
		listEnvironments: operation('projects.listEnvironments'),
		createEnvironment: operation('projects.createEnvironment'),
		deleteEnvironment: operation('projects.deleteEnvironment'),
		updateEnvironment: operation('projects.updateEnvironment'),
	},
	resources: {
		list: operation('resources.list'),
		getSecretSource: operation('resources.getSecretSource'),
		listSecretKeys: operation('resources.listSecretKeys'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		delete: operation('tags.delete'),
		update: operation('tags.update'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		listMembers: operation('teams.listMembers'),
		getCurrent: operation('teams.getCurrent'),
		updateCurrent: operation('teams.updateCurrent'),
		listCurrentMembers: operation('teams.listCurrentMembers'),
	},
	vulnerabilities: { list: operation('vulnerabilities.list') },
	security: {
		listKeys: operation('security.listKeys'),
	},
	sources: {
		listGiteaApps: operation('sources.listGiteaApps'),
		listGitHubApps: operation('sources.listGitHubApps'),
	},
	cloudTokens: {
		list: operation('cloudTokens.list'),
	},
};
