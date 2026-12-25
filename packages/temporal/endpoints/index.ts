import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TemporalContext } from '../index';
import { routes } from './routes';
import {
	temporalEndpointInputSchemas as inputs,
	temporalEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'cloudGroup',
	'metadata',
	'namespaceAccesses',
	'onDemand',
	'projectAccesses',
	'searchAttributes',
	'tags',
	'tagsToUpsert',
	'unrestricted',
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
): CorsairEndpoint<TemporalContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Temporal ' +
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
					? 'Invalid or empty Temporal ' + id + ' response.'
					: 'Temporal accepted ' +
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
		getIdentity: operation('account.getIdentity'),
		get: operation('account.get'),
		update: operation('account.update'),
		listAuditLogs: operation('account.listAuditLogs'),
	},
	auditSinks: {
		list: operation('auditSinks.list'),
		get: operation('auditSinks.get'),
		create: operation('auditSinks.create'),
		update: operation('auditSinks.update'),
		remove: operation('auditSinks.remove'),
		validate: operation('auditSinks.validate'),
	},
	namespaces: {
		list: operation('namespaces.list'),
		get: operation('namespaces.get'),
		create: operation('namespaces.create'),
		update: operation('namespaces.update'),
		remove: operation('namespaces.remove'),
		getCapacity: operation('namespaces.getCapacity'),
		updateTags: operation('namespaces.updateTags'),
		renameSearchAttribute: operation('namespaces.renameSearchAttribute'),
		addRegion: operation('namespaces.addRegion'),
		removeRegion: operation('namespaces.removeRegion'),
		failover: operation('namespaces.failover'),
		move: operation('namespaces.move'),
		listUsers: operation('namespaces.listUsers'),
		listServiceAccounts: operation('namespaces.listServiceAccounts'),
		listGroups: operation('namespaces.listGroups'),
		setUserAccess: operation('namespaces.setUserAccess'),
		setServiceAccountAccess: operation('namespaces.setServiceAccountAccess'),
		setGroupAccess: operation('namespaces.setGroupAccess'),
	},
	rateLimits: {
		list: operation('rateLimits.list'),
		get: operation('rateLimits.get'),
		create: operation('rateLimits.create'),
		update: operation('rateLimits.update'),
		remove: operation('rateLimits.remove'),
	},
	exportSinks: {
		list: operation('exportSinks.list'),
		get: operation('exportSinks.get'),
		create: operation('exportSinks.create'),
		update: operation('exportSinks.update'),
		remove: operation('exportSinks.remove'),
		validate: operation('exportSinks.validate'),
	},
	connectivityRules: {
		list: operation('connectivityRules.list'),
		get: operation('connectivityRules.get'),
		create: operation('connectivityRules.create'),
		remove: operation('connectivityRules.remove'),
	},
	nexusEndpoints: {
		list: operation('nexusEndpoints.list'),
		get: operation('nexusEndpoints.get'),
		create: operation('nexusEndpoints.create'),
		update: operation('nexusEndpoints.update'),
		remove: operation('nexusEndpoints.remove'),
		move: operation('nexusEndpoints.move'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		remove: operation('users.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		listMembers: operation('groups.listMembers'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		addMember: operation('groups.addMember'),
		removeMember: operation('groups.removeMember'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		get: operation('serviceAccounts.get'),
		create: operation('serviceAccounts.create'),
		update: operation('serviceAccounts.update'),
		remove: operation('serviceAccounts.remove'),
	},
	apiKeys: {
		list: operation('apiKeys.list'),
		get: operation('apiKeys.get'),
		create: operation('apiKeys.create'),
		update: operation('apiKeys.update'),
		remove: operation('apiKeys.remove'),
	},
	customRoles: {
		list: operation('customRoles.list'),
		get: operation('customRoles.get'),
		create: operation('customRoles.create'),
		update: operation('customRoles.update'),
		remove: operation('customRoles.remove'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		remove: operation('projects.remove'),
		listUsers: operation('projects.listUsers'),
		listServiceAccountAccess: operation('projects.listServiceAccountAccess'),
		listServiceAccounts: operation('projects.listServiceAccounts'),
		listGroups: operation('projects.listGroups'),
		setUserAccess: operation('projects.setUserAccess'),
		setServiceAccountAccess: operation('projects.setServiceAccountAccess'),
		setGroupAccess: operation('projects.setGroupAccess'),
	},
	regions: { list: operation('regions.list'), get: operation('regions.get') },
	operations: { get: operation('operations.get') },
	billingReports: {
		create: operation('billingReports.create'),
		get: operation('billingReports.get'),
	},
};
