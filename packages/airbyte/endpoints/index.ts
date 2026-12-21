import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AirbyteContext } from '../index';
import { routes } from './routes';
import {
	airbyteEndpointInputSchemas as inputs,
	airbyteEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AirbyteContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Airbyte ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Airbyte ' +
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
	workspaces: {
		listWorkspaces: operation('workspaces.listWorkspaces'),
		getWorkspace: operation('workspaces.getWorkspace'),
		listDeclarativeSourceDefinitions: operation(
			'workspaces.listDeclarativeSourceDefinitions',
		),
		createDeclarativeSourceDefinition: operation(
			'workspaces.createDeclarativeSourceDefinition',
		),
		getDeclarativeSourceDefinition: operation(
			'workspaces.getDeclarativeSourceDefinition',
		),
		updateDeclarativeSourceDefinition: operation(
			'workspaces.updateDeclarativeSourceDefinition',
		),
		deleteDeclarativeSourceDefinition: operation(
			'workspaces.deleteDeclarativeSourceDefinition',
		),
		listSourceDefinitions: operation('workspaces.listSourceDefinitions'),
		createSourceDefinition: operation('workspaces.createSourceDefinition'),
		getSourceDefinition: operation('workspaces.getSourceDefinition'),
		updateSourceDefinition: operation('workspaces.updateSourceDefinition'),
		deleteSourceDefinition: operation('workspaces.deleteSourceDefinition'),
		listDestinationDefinitions: operation(
			'workspaces.listDestinationDefinitions',
		),
		createDestinationDefinition: operation(
			'workspaces.createDestinationDefinition',
		),
		getDestinationDefinition: operation('workspaces.getDestinationDefinition'),
		updateDestinationDefinition: operation(
			'workspaces.updateDestinationDefinition',
		),
		deleteDestinationDefinition: operation(
			'workspaces.deleteDestinationDefinition',
		),
		createWorkspace: operation('workspaces.createWorkspace'),
		updateWorkspace: operation('workspaces.updateWorkspace'),
		deleteWorkspace: operation('workspaces.deleteWorkspace'),
		createOrUpdateWorkspaceOAuthCredentials: operation(
			'workspaces.createOrUpdateWorkspaceOAuthCredentials',
		),
		deleteWorkspaceOAuthCredentials: operation(
			'workspaces.deleteWorkspaceOAuthCredentials',
		),
	},
	jobs: {
		listJobs: operation('jobs.listJobs'),
		getJob: operation('jobs.getJob'),
		create: operation('jobs.create'),
		cancel: operation('jobs.cancel'),
	},
	regions: {
		listRegions: operation('regions.listRegions'),
		getRegion: operation('regions.getRegion'),
		createRegion: operation('regions.createRegion'),
		updateRegion: operation('regions.updateRegion'),
		deleteRegion: operation('regions.deleteRegion'),
	},
	dataplanes: {
		listDataplanes: operation('dataplanes.listDataplanes'),
		getDataplane: operation('dataplanes.getDataplane'),
		updateDataplane: operation('dataplanes.updateDataplane'),
		deleteDataplane: operation('dataplanes.deleteDataplane'),
	},
	connectorDefinitions: {
		listConnectorDefinitions: operation(
			'connectorDefinitions.listConnectorDefinitions',
		),
	},
	sources: {
		listSources: operation('sources.listSources'),
		getSource: operation('sources.getSource'),
		createSource: operation('sources.createSource'),
		patchSource: operation('sources.patchSource'),
		putSource: operation('sources.putSource'),
		deleteSource: operation('sources.deleteSource'),
	},
	destinations: {
		listDestinations: operation('destinations.listDestinations'),
		getDestination: operation('destinations.getDestination'),
		createDestination: operation('destinations.createDestination'),
		deleteDestination: operation('destinations.deleteDestination'),
		patchDestination: operation('destinations.patchDestination'),
		putDestination: operation('destinations.putDestination'),
	},
	connections: {
		listConnections: operation('connections.listConnections'),
		getConnection: operation('connections.getConnection'),
		createConnection: operation('connections.createConnection'),
		patchConnection: operation('connections.patchConnection'),
		deleteConnection: operation('connections.deleteConnection'),
	},
	permissions: {
		getPermission: operation('permissions.getPermission'),
		listPermissions: operation('permissions.listPermissions'),
		updatePermission: operation('permissions.updatePermission'),
		deletePermission: operation('permissions.deletePermission'),
		createPermission: operation('permissions.createPermission'),
	},
	organizations: {
		listOrganizationsForUser: operation(
			'organizations.listOrganizationsForUser',
		),
		createOrUpdateOrganizationOAuthCredentials: operation(
			'organizations.createOrUpdateOrganizationOAuthCredentials',
		),
		deleteOrganizationOAuthCredentials: operation(
			'organizations.deleteOrganizationOAuthCredentials',
		),
	},
	users: {
		listUsersWithinAnOrganization: operation(
			'users.listUsersWithinAnOrganization',
		),
	},
	groups: {
		listGroups: operation('groups.listGroups'),
		getGroup: operation('groups.getGroup'),
		listGroupMembers: operation('groups.listGroupMembers'),
		listGroupPermissions: operation('groups.listGroupPermissions'),
		createGroup: operation('groups.createGroup'),
		updateGroup: operation('groups.updateGroup'),
		deleteGroup: operation('groups.deleteGroup'),
		addGroupMember: operation('groups.addGroupMember'),
		removeGroupMember: operation('groups.removeGroupMember'),
		createGroupPermission: operation('groups.createGroupPermission'),
		deleteGroupPermission: operation('groups.deleteGroupPermission'),
	},
	tags: {
		listTags: operation('tags.listTags'),
		getTag: operation('tags.getTag'),
		createTag: operation('tags.createTag'),
		deleteTag: operation('tags.deleteTag'),
		updateTag: operation('tags.updateTag'),
	},
	streams: { getStreamProperties: operation('streams.getStreamProperties') },
	embedded: {
		listEmbeddedOrganizationsByUser: operation(
			'embedded.listEmbeddedOrganizationsByUser',
		),
	},
};
