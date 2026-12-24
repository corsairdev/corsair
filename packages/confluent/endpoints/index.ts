import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ConfluentContext } from '../index';
import { routes } from './routes';
import {
	confluentEndpointInputSchemas as inputs,
	confluentEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ConfluentContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Confluent ' +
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
				'Invalid or empty Confluent ' +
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
	apiKeys: {
		list: operation('apiKeys.list'),
		get: operation('apiKeys.get'),
		update: operation('apiKeys.update'),
		delete: operation('apiKeys.delete'),
	},
	apiKeyOrgSettings: {
		get: operation('apiKeyOrgSettings.get'),
		update: operation('apiKeyOrgSettings.update'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		update: operation('environments.update'),
		delete: operation('environments.delete'),
		rename: operation('environments.rename'),
		createWithGovernance: operation('environments.createWithGovernance'),
		create: operation('environments.create'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
		update: operation('organizations.update'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		update: operation('users.update'),
		delete: operation('users.delete'),
	},
	iamUsers: { update: operation('iamUsers.update') },
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		create: operation('serviceAccounts.create'),
		get: operation('serviceAccounts.get'),
		update: operation('serviceAccounts.update'),
		delete: operation('serviceAccounts.delete'),
	},
	invitations: {
		list: operation('invitations.list'),
		create: operation('invitations.create'),
		get: operation('invitations.get'),
		delete: operation('invitations.delete'),
	},
	ipGroups: {
		list: operation('ipGroups.list'),
		create: operation('ipGroups.create'),
		get: operation('ipGroups.get'),
		update: operation('ipGroups.update'),
		delete: operation('ipGroups.delete'),
	},
	ipFilters: {
		list: operation('ipFilters.list'),
		create: operation('ipFilters.create'),
		get: operation('ipFilters.get'),
		update: operation('ipFilters.update'),
		delete: operation('ipFilters.delete'),
	},
	ipFilterSummaries: { get: operation('ipFilterSummaries.get') },
	roleBindings: {
		list: operation('roleBindings.list'),
		create: operation('roleBindings.create'),
		get: operation('roleBindings.get'),
		delete: operation('roleBindings.delete'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		get: operation('subscriptions.get'),
		update: operation('subscriptions.update'),
		delete: operation('subscriptions.delete'),
		setState: operation('subscriptions.setState'),
	},
	integrations: {
		delete: operation('integrations.delete'),
		list: operation('integrations.list'),
		get: operation('integrations.get'),
	},
	notificationTypes: {
		get: operation('notificationTypes.get'),
		list: operation('notificationTypes.list'),
	},
	resourcePreferences: {
		create: operation('resourcePreferences.create'),
		get: operation('resourcePreferences.get'),
		update: operation('resourcePreferences.update'),
		delete: operation('resourcePreferences.delete'),
		setState: operation('resourcePreferences.setState'),
	},
	notificationsResourcePreferences: {
		get: operation('notificationsResourcePreferences.get'),
	},
	resourceSubscriptions: {
		create: operation('resourceSubscriptions.create'),
		get: operation('resourceSubscriptions.get'),
		update: operation('resourceSubscriptions.update'),
		delete: operation('resourceSubscriptions.delete'),
		list: operation('resourceSubscriptions.list'),
		setState: operation('resourceSubscriptions.setState'),
	},
	clusters: {
		list: operation('clusters.list'),
		create: operation('clusters.create'),
		get: operation('clusters.get'),
		update: operation('clusters.update'),
		delete: operation('clusters.delete'),
	},
	ksqlClusters: {
		list: operation('ksqlClusters.list'),
		create: operation('ksqlClusters.create'),
		get: operation('ksqlClusters.get'),
		delete: operation('ksqlClusters.delete'),
	},
	connectArtifacts: {
		list: operation('connectArtifacts.list'),
		get: operation('connectArtifacts.get'),
		delete: operation('connectArtifacts.delete'),
	},
	appliedQuotas: {
		list: operation('appliedQuotas.list'),
		get: operation('appliedQuotas.get'),
	},
	scopes: { list: operation('scopes.list'), get: operation('scopes.get') },
	schemaRegistryClusters: {
		list: operation('schemaRegistryClusters.list'),
		get: operation('schemaRegistryClusters.get'),
	},
	optIns: { get: operation('optIns.get'), update: operation('optIns.update') },
	networks: {
		list: operation('networks.list'),
		create: operation('networks.create'),
		get: operation('networks.get'),
		update: operation('networks.update'),
		delete: operation('networks.delete'),
	},
	peerings: {
		list: operation('peerings.list'),
		create: operation('peerings.create'),
		get: operation('peerings.get'),
		update: operation('peerings.update'),
		delete: operation('peerings.delete'),
	},
	transitGatewayAttachments: {
		list: operation('transitGatewayAttachments.list'),
		create: operation('transitGatewayAttachments.create'),
		get: operation('transitGatewayAttachments.get'),
		update: operation('transitGatewayAttachments.update'),
		delete: operation('transitGatewayAttachments.delete'),
	},
	privateLinkAccesses: {
		list: operation('privateLinkAccesses.list'),
		create: operation('privateLinkAccesses.create'),
		get: operation('privateLinkAccesses.get'),
		update: operation('privateLinkAccesses.update'),
		delete: operation('privateLinkAccesses.delete'),
	},
	networkLinkServices: {
		list: operation('networkLinkServices.list'),
		create: operation('networkLinkServices.create'),
		get: operation('networkLinkServices.get'),
		update: operation('networkLinkServices.update'),
		delete: operation('networkLinkServices.delete'),
	},
	networkLinkEndpoints: {
		list: operation('networkLinkEndpoints.list'),
		create: operation('networkLinkEndpoints.create'),
		get: operation('networkLinkEndpoints.get'),
		update: operation('networkLinkEndpoints.update'),
		delete: operation('networkLinkEndpoints.delete'),
	},
	networkLinkServiceAssociations: {
		list: operation('networkLinkServiceAssociations.list'),
		get: operation('networkLinkServiceAssociations.get'),
	},
	ipAddresses: { list: operation('ipAddresses.list') },
	privateLinkAttachments: {
		list: operation('privateLinkAttachments.list'),
		create: operation('privateLinkAttachments.create'),
		get: operation('privateLinkAttachments.get'),
		update: operation('privateLinkAttachments.update'),
		delete: operation('privateLinkAttachments.delete'),
	},
	privateLinkAttachmentConnections: {
		list: operation('privateLinkAttachmentConnections.list'),
		create: operation('privateLinkAttachmentConnections.create'),
		get: operation('privateLinkAttachmentConnections.get'),
		update: operation('privateLinkAttachmentConnections.update'),
		delete: operation('privateLinkAttachmentConnections.delete'),
	},
	identityProviders: {
		list: operation('identityProviders.list'),
		create: operation('identityProviders.create'),
		get: operation('identityProviders.get'),
		update: operation('identityProviders.update'),
		delete: operation('identityProviders.delete'),
	},
	jwks: { refreshJsonWebKeySet: operation('jwks.refreshJsonWebKeySet') },
	identityPools: {
		list: operation('identityPools.list'),
		create: operation('identityPools.create'),
		get: operation('identityPools.get'),
		update: operation('identityPools.update'),
		delete: operation('identityPools.delete'),
	},
	clientQuotas: {
		list: operation('clientQuotas.list'),
		create: operation('clientQuotas.create'),
		get: operation('clientQuotas.get'),
		update: operation('clientQuotas.update'),
		delete: operation('clientQuotas.delete'),
	},
	keys: {
		list: operation('keys.list'),
		create: operation('keys.create'),
		get: operation('keys.get'),
		update: operation('keys.update'),
		delete: operation('keys.delete'),
	},
	costs: { list: operation('costs.list') },
	groupMappings: {
		list: operation('groupMappings.list'),
		create: operation('groupMappings.create'),
		get: operation('groupMappings.get'),
		update: operation('groupMappings.update'),
		delete: operation('groupMappings.delete'),
	},
	computePools: {
		list: operation('computePools.list'),
		create: operation('computePools.create'),
		get: operation('computePools.get'),
		update: operation('computePools.update'),
		delete: operation('computePools.delete'),
	},
	regions: { list: operation('regions.list') },
	orgComputePoolConfigs: {
		get: operation('orgComputePoolConfigs.get'),
		update: operation('orgComputePoolConfigs.update'),
	},
	dnsForwarders: {
		list: operation('dnsForwarders.list'),
		create: operation('dnsForwarders.create'),
		get: operation('dnsForwarders.get'),
		update: operation('dnsForwarders.update'),
		delete: operation('dnsForwarders.delete'),
	},
	accessPoints: {
		list: operation('accessPoints.list'),
		create: operation('accessPoints.create'),
		get: operation('accessPoints.get'),
		update: operation('accessPoints.update'),
		delete: operation('accessPoints.delete'),
	},
	dnsRecords: {
		list: operation('dnsRecords.list'),
		create: operation('dnsRecords.create'),
		get: operation('dnsRecords.get'),
		update: operation('dnsRecords.update'),
		delete: operation('dnsRecords.delete'),
	},
	certificateAuthorities: {
		list: operation('certificateAuthorities.list'),
		create: operation('certificateAuthorities.create'),
		get: operation('certificateAuthorities.get'),
		update: operation('certificateAuthorities.update'),
		delete: operation('certificateAuthorities.delete'),
	},
	certificateIdentityPools: {
		list: operation('certificateIdentityPools.list'),
		create: operation('certificateIdentityPools.create'),
		get: operation('certificateIdentityPools.get'),
		update: operation('certificateIdentityPools.update'),
		delete: operation('certificateIdentityPools.delete'),
	},
	flinkArtifacts: {
		list: operation('flinkArtifacts.list'),
		get: operation('flinkArtifacts.get'),
		update: operation('flinkArtifacts.update'),
		delete: operation('flinkArtifacts.delete'),
	},
	gateways: {
		list: operation('gateways.list'),
		create: operation('gateways.create'),
		get: operation('gateways.get'),
		update: operation('gateways.update'),
		delete: operation('gateways.delete'),
	},
	customConnectPlugins: {
		list: operation('customConnectPlugins.list'),
		create: operation('customConnectPlugins.create'),
		get: operation('customConnectPlugins.get'),
		update: operation('customConnectPlugins.update'),
		delete: operation('customConnectPlugins.delete'),
	},
	customConnectPluginVersions: {
		list: operation('customConnectPluginVersions.list'),
		get: operation('customConnectPluginVersions.get'),
		delete: operation('customConnectPluginVersions.delete'),
	},
	externalKafkaClusters: {
		list: operation('externalKafkaClusters.list'),
		create: operation('externalKafkaClusters.create'),
		get: operation('externalKafkaClusters.get'),
		delete: operation('externalKafkaClusters.delete'),
	},
	connectClusters: {
		list: operation('connectClusters.list'),
		create: operation('connectClusters.create'),
		get: operation('connectClusters.get'),
		delete: operation('connectClusters.delete'),
		readConnectClusterManagementMode: operation(
			'connectClusters.readConnectClusterManagementMode',
		),
		update: operation('connectClusters.update'),
	},
	endpoints: { list: operation('endpoints.list') },
	scimUsers: {
		delete: operation('scimUsers.delete'),
		find: operation('scimUsers.find'),
		get: operation('scimUsers.get'),
	},
	connectors: {
		list: operation('connectors.list'),
		create: operation('connectors.create'),
		listExpanded: operation('connectors.listExpanded'),
		getConfig: operation('connectors.getConfig'),
		replaceConfig: operation('connectors.replaceConfig'),
		get: operation('connectors.get'),
		delete: operation('connectors.delete'),
		pause: operation('connectors.pause'),
		resume: operation('connectors.resume'),
		restart: operation('connectors.restart'),
		status: operation('connectors.status'),
		tasks: operation('connectors.tasks'),
		plugins: operation('connectors.plugins'),
		validate: operation('connectors.validate'),
		translate: operation('connectors.translate'),
		offsets: operation('connectors.offsets'),
		changeOffsets: operation('connectors.changeOffsets'),
		offsetStatus: operation('connectors.offsetStatus'),
	},
};
