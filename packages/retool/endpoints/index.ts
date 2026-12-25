import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { RetoolContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	retoolEndpointInputSchemas as inputs,
	retoolEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RetoolContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Retool ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Retool ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Retool accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		setAccess: operation('users.setAccess'),
		disable: operation('users.disable'),
		resetTwoFactor: operation('users.resetTwoFactor'),
		logout: operation('users.logout'),
		setAttribute: operation('users.setAttribute'),
		deleteAttribute: operation('users.deleteAttribute'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		addMembers: operation('groups.addMembers'),
		removeMember: operation('groups.removeMember'),
		addInvites: operation('groups.addInvites'),
		removeInvite: operation('groups.removeInvite'),
	},
	folders: {
		list: operation('folders.list'),
		get: operation('folders.get'),
		create: operation('folders.create'),
		rename: operation('folders.rename'),
		move: operation('folders.move'),
		delete: operation('folders.delete'),
	},
	apps: {
		list: operation('apps.list'),
		get: operation('apps.get'),
		clone: operation('apps.clone'),
		trash: operation('apps.trash'),
		delete: operation('apps.delete'),
	},
	spaces: {
		list: operation('spaces.list'),
		get: operation('spaces.get'),
		create: operation('spaces.create'),
		update: operation('spaces.update'),
		delete: operation('spaces.delete'),
		copyElements: operation('spaces.copyElements'),
	},
	userAttributes: {
		list: operation('userAttributes.list'),
		create: operation('userAttributes.create'),
		delete: operation('userAttributes.delete'),
	},
	userInvites: {
		list: operation('userInvites.list'),
		get: operation('userInvites.get'),
		create: operation('userInvites.create'),
		delete: operation('userInvites.delete'),
		setAttribute: operation('userInvites.setAttribute'),
		deleteAttribute: operation('userInvites.deleteAttribute'),
	},
	accessRequests: {
		list: operation('accessRequests.list'),
		get: operation('accessRequests.get'),
		decide: operation('accessRequests.decide'),
	},
	accessTokens: {
		list: operation('accessTokens.list'),
		get: operation('accessTokens.get'),
	},
	permissions: {
		getAccessList: operation('permissions.getAccessList'),
		listObjects: operation('permissions.listObjects'),
		grant: operation('permissions.grant'),
		revoke: operation('permissions.revoke'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
		listGrants: operation('roles.listGrants'),
		grant: operation('roles.grant'),
		revokeGrant: operation('roles.revokeGrant'),
		revokeFromSubject: operation('roles.revokeFromSubject'),
	},
	resources: {
		list: operation('resources.list'),
		get: operation('resources.get'),
		create: operation('resources.create'),
		rename: operation('resources.rename'),
		delete: operation('resources.delete'),
	},
	resourceConfigurations: {
		list: operation('resourceConfigurations.list'),
		get: operation('resourceConfigurations.get'),
		create: operation('resourceConfigurations.create'),
		replaceOptions: operation('resourceConfigurations.replaceOptions'),
		delete: operation('resourceConfigurations.delete'),
		listImpactedUsers: operation('resourceConfigurations.listImpactedUsers'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		create: operation('environments.create'),
		update: operation('environments.update'),
		delete: operation('environments.delete'),
	},
	variables: {
		list: operation('variables.list'),
		get: operation('variables.get'),
		create: operation('variables.create'),
		replace: operation('variables.replace'),
		delete: operation('variables.delete'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		addTrigger: operation('workflows.addTrigger'),
		delete: operation('workflows.delete'),
		getRun: operation('workflows.getRun'),
	},
	userTasks: {
		list: operation('userTasks.list'),
		submit: operation('userTasks.submit'),
		cancel: operation('userTasks.cancel'),
		reassign: operation('userTasks.reassign'),
	},
	sourceControl: {
		testConnection: operation('sourceControl.testConnection'),
		getSettings: operation('sourceControl.getSettings'),
		replaceSettings: operation('sourceControl.replaceSettings'),
		testDeploy: operation('sourceControl.testDeploy'),
		deploy: operation('sourceControl.deploy'),
		listDeployments: operation('sourceControl.listDeployments'),
		getDeployment: operation('sourceControl.getDeployment'),
		createBranch: operation('sourceControl.createBranch'),
		resetBranch: operation('sourceControl.resetBranch'),
	},
	releases: {
		list: operation('releases.list'),
		create: operation('releases.create'),
	},
	manifests: {
		list: operation('manifests.list'),
		get: operation('manifests.get'),
		replace: operation('manifests.replace'),
		setRelease: operation('manifests.setRelease'),
		removeElement: operation('manifests.removeElement'),
		delete: operation('manifests.delete'),
	},
	themes: {
		list: operation('themes.list'),
		get: operation('themes.get'),
		delete: operation('themes.delete'),
	},
	usage: {
		listOrganizations: operation('usage.listOrganizations'),
		getSummary: operation('usage.getSummary'),
		listApps: operation('usage.listApps'),
		getApp: operation('usage.getApp'),
		listUsers: operation('usage.listUsers'),
		getUser: operation('usage.getUser'),
		listAiTokens: operation('usage.listAiTokens'),
		listAiCredits: operation('usage.listAiCredits'),
	},
	organization: {
		getSettings: operation('organization.getSettings'),
		updateSettings: operation('organization.updateSettings'),
		logoutEveryone: operation('organization.logoutEveryone'),
		getIpAllowlist: operation('organization.getIpAllowlist'),
	},
	dataSecurity: {
		listPolicies: operation('dataSecurity.listPolicies'),
		getPolicy: operation('dataSecurity.getPolicy'),
		listPolicyUsers: operation('dataSecurity.listPolicyUsers'),
	},
};
