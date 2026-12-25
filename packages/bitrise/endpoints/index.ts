import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BitriseContext } from '../index';
import { routes } from './routes';
import {
	bitriseEndpointInputSchemas as inputs,
	bitriseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BitriseContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bitrise ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// The validated input varies by route. The serializer enumerates its fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bitrise ' +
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
	apps: {
		list: operation('apps.list'),
		get: operation('apps.get'),
		delete: operation('apps.delete'),
		update: operation('apps.update'),
		listBranch: operation('apps.listBranch'),
		setChangeConnectionType: operation('apps.setChangeConnectionType'),
		removeRepositoryAuthorization: operation(
			'apps.removeRepositoryAuthorization',
		),
		queryRoles: operation('apps.queryRoles'),
		updateRoles: operation('apps.updateRoles'),
		removeServiceCredentialUser: operation('apps.removeServiceCredentialUser'),
		updateNotifications: operation('apps.updateNotifications'),
		listByOrganization: operation('apps.listByOrganization'),
		listByUser: operation('apps.listByUser'),
		editDetails: operation('apps.editDetails'),
		updateGitHubConnection: operation('apps.updateGitHubConnection'),
		updateLinkedRepositories: operation('apps.updateLinkedRepositories'),
	},
	setup: {
		create: operation('setup.create'),
		createConfig: operation('setup.createConfig'),
		getBitriseYmlConfig: operation('setup.getBitriseYmlConfig'),
		updateBitriseYmlConfig: operation('setup.updateBitriseYmlConfig'),
		finish: operation('setup.finish'),
		createSshKey: operation('setup.createSshKey'),
		createWebhook: operation('setup.createWebhook'),
	},
	addons: {
		listAddonByApp: operation('addons.listAddonByApp'),
		listAddonByOrganization: operation('addons.listAddonByOrganization'),
		listAddonByUser: operation('addons.listAddonByUser'),
	},
	keystores: {
		list: operation('keystores.list'),
		delete: operation('keystores.delete'),
	},
	builds: {
		listArchivedBuilds: operation('builds.listArchivedBuilds'),
		listWorkflows: operation('builds.listWorkflows'),
		list: operation('builds.list'),
		trigger: operation('builds.trigger'),
		get: operation('builds.get'),
		abort: operation('builds.abort'),
		getLog: operation('builds.getLog'),
		getLogSummary: operation('builds.getLogSummary'),
		rebuild: operation('builds.rebuild'),
		getTestCases: operation('builds.getTestCases'),
		getTestResults: operation('builds.getTestResults'),
		listAll: operation('builds.listAll'),
		getAiSummary: operation('builds.getAiSummary'),
		getConfig: operation('builds.getConfig'),
		downloadLog: operation('builds.downloadLog'),
	},
	certificates: {
		list: operation('certificates.list'),
		delete: operation('certificates.delete'),
		update: operation('certificates.update'),
	},
	buildRequests: {
		list: operation('buildRequests.list'),
		update: operation('buildRequests.update'),
	},
	artifacts: {
		list: operation('artifacts.list'),
		get: operation('artifacts.get'),
		delete: operation('artifacts.delete'),
		update: operation('artifacts.update'),
		download: operation('artifacts.download'),
	},
	cache: {
		list: operation('cache.list'),
		deleteItem: operation('cache.deleteItem'),
		clear: operation('cache.clear'),
	},
	files: {
		list: operation('files.list'),
		delete: operation('files.delete'),
		update: operation('files.update'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		redeliver: operation('webhooks.redeliver'),
		listDeliveries: operation('webhooks.listDeliveries'),
		getDelivery: operation('webhooks.getDelivery'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		get: operation('pipelines.get'),
		abort: operation('pipelines.abort'),
		rebuild: operation('pipelines.rebuild'),
		listAll: operation('pipelines.listAll'),
	},
	profiles: {
		list: operation('profiles.list'),
		delete: operation('profiles.delete'),
		update: operation('profiles.update'),
	},
	quarantine: {
		list: operation('quarantine.list'),
		create: operation('quarantine.create'),
		get: operation('quarantine.get'),
		delete: operation('quarantine.delete'),
		update: operation('quarantine.update'),
	},
	secrets: {
		list: operation('secrets.list'),
		create: operation('secrets.create'),
		get: operation('secrets.get'),
		delete: operation('secrets.delete'),
		update: operation('secrets.update'),
		listOrganizationSecrets: operation('secrets.listOrganizationSecrets'),
		createOrganizationSecret: operation('secrets.createOrganizationSecret'),
		deleteOrganizationSecret: operation('secrets.deleteOrganizationSecret'),
		updateOrganizationSecret: operation('secrets.updateOrganizationSecret'),
		getOrganizationSecret: operation('secrets.getOrganizationSecret'),
	},
	testDevices: { listTestDevice: operation('testDevices.listTestDevice') },
	configuration: {
		listAvailableStacks: operation('configuration.listAvailableStacks'),
		listOrganizationAvailableStacks: operation(
			'configuration.listOrganizationAvailableStacks',
		),
		searchSteps: operation('configuration.searchSteps'),
		getStepInputs: operation('configuration.getStepInputs'),
		validate: operation('configuration.validate'),
		get: operation('configuration.get'),
	},
	groups: { addGroupMember: operation('groups.addGroupMember') },
	users: {
		getProfile: operation('users.getProfile'),
		updateUserMachineType: operation('users.updateUserMachineType'),
		getUser: operation('users.getUser'),
	},
	activity: { listActivity: operation('activity.listActivity') },
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
		updateOrganizationMachineType: operation(
			'organizations.updateOrganizationMachineType',
		),
		listOrganizationGroup: operation('organizations.listOrganizationGroup'),
		addGroup: operation('organizations.addGroup'),
		listMember: operation('organizations.listMember'),
		addMember: operation('organizations.addMember'),
	},
	appleApiCredentials: {
		listAppleApiCredentials: operation(
			'appleApiCredentials.listAppleApiCredentials',
		),
		createAppleApiCredentials: operation(
			'appleApiCredentials.createAppleApiCredentials',
		),
		deleteAppleApiCredentials: operation(
			'appleApiCredentials.deleteAppleApiCredentials',
		),
		listMine: operation('appleApiCredentials.listMine'),
	},
	googleServiceCredentials: {
		listGoogleServiceCredentials: operation(
			'googleServiceCredentials.listGoogleServiceCredentials',
		),
		createGoogleServiceCredentials: operation(
			'googleServiceCredentials.createGoogleServiceCredentials',
		),
		deleteGoogleServiceCredentials: operation(
			'googleServiceCredentials.deleteGoogleServiceCredentials',
		),
	},
};
