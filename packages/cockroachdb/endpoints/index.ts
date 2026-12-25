import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CockroachDBContext } from '../index';
import { routes } from './routes';
import {
	cockroachdbEndpointInputSchemas as inputs,
	cockroachdbEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'labels',
	'otlp_headers',
	'region_machine_specs',
	'region_nodes',
]);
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
): CorsairEndpoint<CockroachDBContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid CockroachDB ' +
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
					? 'Invalid or empty CockroachDB ' + id + ' response.'
					: 'CockroachDB accepted ' +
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
	organization: {
		get: operation('organization.get'),
		listAuditLogs: operation('organization.listAuditLogs'),
	},
	clusters: {
		list: operation('clusters.list'),
		get: operation('clusters.get'),
		listNodes: operation('clusters.listNodes'),
		getConnectionString: operation('clusters.getConnectionString'),
		listRegions: operation('clusters.listRegions'),
		listVersions: operation('clusters.listVersions'),
		create: operation('clusters.create'),
		update: operation('clusters.update'),
		updateLabels: operation('clusters.updateLabels'),
		remove: operation('clusters.remove'),
		getVersionDeferral: operation('clusters.getVersionDeferral'),
		setVersionDeferral: operation('clusters.setVersionDeferral'),
		getSecuritySettings: operation('clusters.getSecuritySettings'),
		updateSecuritySettings: operation('clusters.updateSecuritySettings'),
	},
	databases: {
		list: operation('databases.list'),
		create: operation('databases.create'),
		rename: operation('databases.rename'),
		remove: operation('databases.remove'),
	},
	sqlUsers: {
		list: operation('sqlUsers.list'),
		create: operation('sqlUsers.create'),
		setPassword: operation('sqlUsers.setPassword'),
		remove: operation('sqlUsers.remove'),
	},
	backups: {
		list: operation('backups.list'),
		getConfig: operation('backups.getConfig'),
		updateConfig: operation('backups.updateConfig'),
	},
	restores: {
		list: operation('restores.list'),
		get: operation('restores.get'),
		create: operation('restores.create'),
	},
	maintenance: {
		getWindow: operation('maintenance.getWindow'),
		setWindow: operation('maintenance.setWindow'),
		removeWindow: operation('maintenance.removeWindow'),
		listBlackouts: operation('maintenance.listBlackouts'),
		getBlackout: operation('maintenance.getBlackout'),
		createBlackout: operation('maintenance.createBlackout'),
		updateBlackout: operation('maintenance.updateBlackout'),
		removeBlackout: operation('maintenance.removeBlackout'),
	},
	disruptions: {
		get: operation('disruptions.get'),
		set: operation('disruptions.set'),
	},
	allowlist: {
		list: operation('allowlist.list'),
		add: operation('allowlist.add'),
		update: operation('allowlist.update'),
		remove: operation('allowlist.remove'),
	},
	egressRules: {
		list: operation('egressRules.list'),
		get: operation('egressRules.get'),
		create: operation('egressRules.create'),
		update: operation('egressRules.update'),
		remove: operation('egressRules.remove'),
		setPolicy: operation('egressRules.setPolicy'),
	},
	privateEndpoints: {
		listServices: operation('privateEndpoints.listServices'),
		createServices: operation('privateEndpoints.createServices'),
		listConnections: operation('privateEndpoints.listConnections'),
		addConnection: operation('privateEndpoints.addConnection'),
		removeConnection: operation('privateEndpoints.removeConnection'),
		listAwsConnections: operation('privateEndpoints.listAwsConnections'),
		setAwsConnection: operation('privateEndpoints.setAwsConnection'),
		listTrustedOwners: operation('privateEndpoints.listTrustedOwners'),
		getTrustedOwner: operation('privateEndpoints.getTrustedOwner'),
		addTrustedOwner: operation('privateEndpoints.addTrustedOwner'),
		removeTrustedOwner: operation('privateEndpoints.removeTrustedOwner'),
	},
	egressEndpoints: {
		list: operation('egressEndpoints.list'),
		get: operation('egressEndpoints.get'),
		create: operation('egressEndpoints.create'),
		update: operation('egressEndpoints.update'),
		remove: operation('egressEndpoints.remove'),
	},
	encryption: {
		get: operation('encryption.get'),
		enable: operation('encryption.enable'),
		update: operation('encryption.update'),
		revoke: operation('encryption.revoke'),
	},
	clientCertificates: {
		get: operation('clientCertificates.get'),
		set: operation('clientCertificates.set'),
		update: operation('clientCertificates.update'),
		remove: operation('clientCertificates.remove'),
	},
	logExport: {
		get: operation('logExport.get'),
		enable: operation('logExport.enable'),
		disable: operation('logExport.disable'),
	},
	metricExport: {
		getCloudWatch: operation('metricExport.getCloudWatch'),
		enableCloudWatch: operation('metricExport.enableCloudWatch'),
		disableCloudWatch: operation('metricExport.disableCloudWatch'),
		getDatadog: operation('metricExport.getDatadog'),
		enableDatadog: operation('metricExport.enableDatadog'),
		disableDatadog: operation('metricExport.disableDatadog'),
		getOtlp: operation('metricExport.getOtlp'),
		enableOtlp: operation('metricExport.enableOtlp'),
		disableOtlp: operation('metricExport.disableOtlp'),
		getPrometheus: operation('metricExport.getPrometheus'),
		enablePrometheus: operation('metricExport.enablePrometheus'),
		disablePrometheus: operation('metricExport.disablePrometheus'),
	},
	runtimeScanning: {
		get: operation('runtimeScanning.get'),
		enable: operation('runtimeScanning.enable'),
		disable: operation('runtimeScanning.disable'),
	},
	migrationAssistant: {
		get: operation('migrationAssistant.get'),
		create: operation('migrationAssistant.create'),
		remove: operation('migrationAssistant.remove'),
		getSourceCertificate: operation('migrationAssistant.getSourceCertificate'),
		setSourceCertificate: operation('migrationAssistant.setSourceCertificate'),
		removeSourceCertificate: operation(
			'migrationAssistant.removeSourceCertificate',
		),
	},
	folders: {
		list: operation('folders.list'),
		get: operation('folders.get'),
		listContents: operation('folders.listContents'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		move: operation('folders.move'),
		remove: operation('folders.remove'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		listDailyUsage: operation('invoices.listDailyUsage'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		replace: operation('roles.replace'),
		add: operation('roles.add'),
		remove: operation('roles.remove'),
		findPerson: operation('roles.findPerson'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		get: operation('serviceAccounts.get'),
		create: operation('serviceAccounts.create'),
		update: operation('serviceAccounts.update'),
		remove: operation('serviceAccounts.remove'),
		listCredentials: operation('serviceAccounts.listCredentials'),
		createCredential: operation('serviceAccounts.createCredential'),
		removeCredential: operation('serviceAccounts.removeCredential'),
		listAllowlist: operation('serviceAccounts.listAllowlist'),
		addAllowlistEntry: operation('serviceAccounts.addAllowlistEntry'),
		updateAllowlistEntry: operation('serviceAccounts.updateAllowlistEntry'),
		removeAllowlistEntry: operation('serviceAccounts.removeAllowlistEntry'),
	},
	apiKeys: {
		list: operation('apiKeys.list'),
		get: operation('apiKeys.get'),
		create: operation('apiKeys.create'),
		rename: operation('apiKeys.rename'),
		remove: operation('apiKeys.remove'),
	},
	jwtIssuers: {
		list: operation('jwtIssuers.list'),
		get: operation('jwtIssuers.get'),
		create: operation('jwtIssuers.create'),
		update: operation('jwtIssuers.update'),
		remove: operation('jwtIssuers.remove'),
	},
	replication: {
		list: operation('replication.list'),
		get: operation('replication.get'),
		create: operation('replication.create'),
		update: operation('replication.update'),
	},
	workspaces: {
		list: operation('workspaces.list'),
		get: operation('workspaces.get'),
		update: operation('workspaces.update'),
		createCluster: operation('workspaces.createCluster'),
		updateCluster: operation('workspaces.updateCluster'),
	},
};
