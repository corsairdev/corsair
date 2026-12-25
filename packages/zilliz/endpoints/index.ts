import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ZillizContext } from '../index';
import { routes } from './routes';
import {
	zillizEndpointInputSchemas as inputs,
	zillizEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'args',
	'arrayElement',
	'column',
	'columnMapping',
	'config',
	'data',
	'dataType',
	'defaultValue',
	'description',
	'dim',
	'elementDataType',
	'elementNullable',
	'elementTypeParams',
	'exprParams',
	'externalField',
	'fieldName',
	'fields',
	'id',
	'ids',
	'inputs',
	'isClusteringKey',
	'isPartitionKey',
	'isPrimary',
	'jobParameters',
	'labels',
	'leafType',
	'literal',
	'max_capacity',
	'max_length',
	'metrics',
	'name',
	'nullable',
	'options',
	'outputs',
	'params',
	'properties',
	'schema',
	'scope',
	'sparkConf',
	'subAggregation',
	'typeParams',
	'typeSchema',
]);
// Here the whole body is the customer's.
const ownBodies = new Set<string>(['databases.list']);
function place(id: string, path: PropertyKey[] = []) {
	const end = path.findIndex((part, i) =>
		i === 0 && part === 'body' ? ownBodies.has(id) : ownKeys.has(part),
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
): CorsairEndpoint<ZillizContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Zilliz ' +
					id +
					' input at ' +
					(place(id, input.error.issues[0]?.path) || 'request') +
					reason(input.error.issues[0]),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Zilliz ' + id + ' response.'
					: 'Zilliz accepted ' +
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
	vectors: {
		search: operation('vectors.search'),
		hybridSearch: operation('vectors.hybridSearch'),
		query: operation('vectors.query'),
		get: operation('vectors.get'),
		insert: operation('vectors.insert'),
		upsert: operation('vectors.upsert'),
		remove: operation('vectors.remove'),
	},
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		exists: operation('collections.exists'),
		getStats: operation('collections.getStats'),
		getLoadState: operation('collections.getLoadState'),
		create: operation('collections.create'),
		rename: operation('collections.rename'),
		updateProperties: operation('collections.updateProperties'),
		removeProperties: operation('collections.removeProperties'),
		addField: operation('collections.addField'),
		addStructField: operation('collections.addStructField'),
		updateField: operation('collections.updateField'),
		removeField: operation('collections.removeField'),
		addFunction: operation('collections.addFunction'),
		addFunctionField: operation('collections.addFunctionField'),
		updateFunction: operation('collections.updateFunction'),
		removeFunction: operation('collections.removeFunction'),
		removeFunctionField: operation('collections.removeFunctionField'),
		load: operation('collections.load'),
		release: operation('collections.release'),
		refreshLoad: operation('collections.refreshLoad'),
		flush: operation('collections.flush'),
		compact: operation('collections.compact'),
		getCompactionState: operation('collections.getCompactionState'),
		truncate: operation('collections.truncate'),
		remove: operation('collections.remove'),
		analyzeText: operation('collections.analyzeText'),
	},
	partitions: {
		list: operation('partitions.list'),
		exists: operation('partitions.exists'),
		getStats: operation('partitions.getStats'),
		create: operation('partitions.create'),
		load: operation('partitions.load'),
		release: operation('partitions.release'),
		remove: operation('partitions.remove'),
	},
	indexes: {
		list: operation('indexes.list'),
		get: operation('indexes.get'),
		create: operation('indexes.create'),
		updateProperties: operation('indexes.updateProperties'),
		removeProperties: operation('indexes.removeProperties'),
		remove: operation('indexes.remove'),
	},
	aliases: {
		list: operation('aliases.list'),
		get: operation('aliases.get'),
		create: operation('aliases.create'),
		update: operation('aliases.update'),
		remove: operation('aliases.remove'),
	},
	databases: {
		list: operation('databases.list'),
		get: operation('databases.get'),
		create: operation('databases.create'),
		updateProperties: operation('databases.updateProperties'),
		removeProperties: operation('databases.removeProperties'),
		remove: operation('databases.remove'),
	},
	imports: {
		create: operation('imports.create'),
		get: operation('imports.get'),
		list: operation('imports.list'),
	},
	externalCollections: {
		refresh: operation('externalCollections.refresh'),
		getJob: operation('externalCollections.getJob'),
		listJobs: operation('externalCollections.listJobs'),
	},
	snapshots: {
		export: operation('snapshots.export'),
		restore: operation('snapshots.restore'),
		getJob: operation('snapshots.getJob'),
		listJobs: operation('snapshots.listJobs'),
	},
	databaseUsers: {
		list: operation('databaseUsers.list'),
		get: operation('databaseUsers.get'),
		create: operation('databaseUsers.create'),
		setPassword: operation('databaseUsers.setPassword'),
		grantRole: operation('databaseUsers.grantRole'),
		revokeRole: operation('databaseUsers.revokeRole'),
		remove: operation('databaseUsers.remove'),
	},
	databaseRoles: {
		list: operation('databaseRoles.list'),
		get: operation('databaseRoles.get'),
		create: operation('databaseRoles.create'),
		update: operation('databaseRoles.update'),
		grant: operation('databaseRoles.grant'),
		revoke: operation('databaseRoles.revoke'),
		remove: operation('databaseRoles.remove'),
	},
	privilegeGroups: {
		list: operation('privilegeGroups.list'),
		create: operation('privilegeGroups.create'),
		add: operation('privilegeGroups.add'),
		removePrivileges: operation('privilegeGroups.removePrivileges'),
		remove: operation('privilegeGroups.remove'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		upgradePlan: operation('projects.upgradePlan'),
		addRegions: operation('projects.addRegions'),
		removeRegion: operation('projects.removeRegion'),
		remove: operation('projects.remove'),
	},
	regions: {
		listClouds: operation('regions.listClouds'),
		list: operation('regions.list'),
	},
	clusters: {
		list: operation('clusters.list'),
		get: operation('clusters.get'),
		listVersions: operation('clusters.listVersions'),
		createFree: operation('clusters.createFree'),
		createServerless: operation('clusters.createServerless'),
		createDedicated: operation('clusters.createDedicated'),
		update: operation('clusters.update'),
		resize: operation('clusters.resize'),
		suspend: operation('clusters.suspend'),
		resume: operation('clusters.resume'),
		remove: operation('clusters.remove'),
		getLabels: operation('clusters.getLabels'),
		replaceLabels: operation('clusters.replaceLabels'),
	},
	metrics: {
		query: operation('metrics.query'),
		export: operation('metrics.export'),
	},
	backups: {
		list: operation('backups.list'),
		get: operation('backups.get'),
		create: operation('backups.create'),
		restoreCluster: operation('backups.restoreCluster'),
		restoreCollections: operation('backups.restoreCollections'),
		export: operation('backups.export'),
		remove: operation('backups.remove'),
		getPolicy: operation('backups.getPolicy'),
		setPolicy: operation('backups.setPolicy'),
	},
	jobs: { get: operation('jobs.get') },
	globalClusters: {
		list: operation('globalClusters.list'),
		get: operation('globalClusters.get'),
		listRegions: operation('globalClusters.listRegions'),
		getReplicationLag: operation('globalClusters.getReplicationLag'),
		create: operation('globalClusters.create'),
		convert: operation('globalClusters.convert'),
		addSecondaries: operation('globalClusters.addSecondaries'),
		resize: operation('globalClusters.resize'),
		switchover: operation('globalClusters.switchover'),
		failover: operation('globalClusters.failover'),
		removeEndpoint: operation('globalClusters.removeEndpoint'),
		removeMember: operation('globalClusters.removeMember'),
	},
	onDemand: {
		list: operation('onDemand.list'),
		get: operation('onDemand.get'),
		getStatus: operation('onDemand.getStatus'),
		enable: operation('onDemand.enable'),
		create: operation('onDemand.create'),
		update: operation('onDemand.update'),
		remove: operation('onDemand.remove'),
	},
	volumes: {
		list: operation('volumes.list'),
		get: operation('volumes.get'),
		listFiles: operation('volumes.listFiles'),
		getDownloadLink: operation('volumes.getDownloadLink'),
		create: operation('volumes.create'),
		update: operation('volumes.update'),
		removeFiles: operation('volumes.removeFiles'),
		remove: operation('volumes.remove'),
	},
	storageIntegrations: {
		list: operation('storageIntegrations.list'),
		get: operation('storageIntegrations.get'),
		create: operation('storageIntegrations.create'),
		validate: operation('storageIntegrations.validate'),
		remove: operation('storageIntegrations.remove'),
	},
	modelIntegrations: {
		list: operation('modelIntegrations.list'),
		get: operation('modelIntegrations.get'),
		create: operation('modelIntegrations.create'),
		update: operation('modelIntegrations.update'),
		validate: operation('modelIntegrations.validate'),
		remove: operation('modelIntegrations.remove'),
	},
	encryptionKeys: {
		list: operation('encryptionKeys.list'),
		get: operation('encryptionKeys.get'),
		create: operation('encryptionKeys.create'),
		validate: operation('encryptionKeys.validate'),
		remove: operation('encryptionKeys.remove'),
	},
	alertRules: {
		list: operation('alertRules.list'),
		create: operation('alertRules.create'),
		replace: operation('alertRules.replace'),
		remove: operation('alertRules.remove'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		download: operation('invoices.download'),
		queryUsage: operation('invoices.queryUsage'),
	},
	privateEndpoints: {
		listServices: operation('privateEndpoints.listServices'),
		list: operation('privateEndpoints.list'),
		create: operation('privateEndpoints.create'),
		allowAccount: operation('privateEndpoints.allowAccount'),
		remove: operation('privateEndpoints.remove'),
	},
	access: {
		getIdentity: operation('access.getIdentity'),
		findMember: operation('access.findMember'),
		listMemberRoles: operation('access.listMemberRoles'),
		grantMemberRole: operation('access.grantMemberRole'),
		revokeMemberRole: operation('access.revokeMemberRole'),
		listGroups: operation('access.listGroups'),
		listGroupMembers: operation('access.listGroupMembers'),
		listGroupRoles: operation('access.listGroupRoles'),
		grantGroupRole: operation('access.grantGroupRole'),
		revokeGroupRole: operation('access.revokeGroupRole'),
	},
	cloudRoles: {
		list: operation('cloudRoles.list'),
		get: operation('cloudRoles.get'),
		listPrincipals: operation('cloudRoles.listPrincipals'),
		create: operation('cloudRoles.create'),
		replace: operation('cloudRoles.replace'),
		remove: operation('cloudRoles.remove'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		get: operation('serviceAccounts.get'),
		create: operation('serviceAccounts.create'),
		createInProject: operation('serviceAccounts.createInProject'),
		update: operation('serviceAccounts.update'),
		replaceAccess: operation('serviceAccounts.replaceAccess'),
		assignProject: operation('serviceAccounts.assignProject'),
		updateProjectRoles: operation('serviceAccounts.updateProjectRoles'),
		unassignProject: operation('serviceAccounts.unassignProject'),
		remove: operation('serviceAccounts.remove'),
		listKeys: operation('serviceAccounts.listKeys'),
		getKey: operation('serviceAccounts.getKey'),
		createKey: operation('serviceAccounts.createKey'),
		updateKey: operation('serviceAccounts.updateKey'),
		removeKey: operation('serviceAccounts.removeKey'),
	},
	batchJobs: {
		list: operation('batchJobs.list'),
		get: operation('batchJobs.get'),
		listLogs: operation('batchJobs.listLogs'),
		cancel: operation('batchJobs.cancel'),
		dedupeByKey: operation('batchJobs.dedupeByKey'),
		dedupeByVector: operation('batchJobs.dedupeByVector'),
		cluster: operation('batchJobs.cluster'),
		exactSearch: operation('batchJobs.exactSearch'),
		findAnomalies: operation('batchJobs.findAnomalies'),
		precheckBackfill: operation('batchJobs.precheckBackfill'),
		backfill: operation('batchJobs.backfill'),
		runPyspark: operation('batchJobs.runPyspark'),
	},
};
