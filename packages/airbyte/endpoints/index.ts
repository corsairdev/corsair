import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AirbyteContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success && id === 'workspaces.list')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		list: operation('workspaces.list'),
		get: operation('workspaces.get'),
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
		create: operation('workspaces.create'),
		update: operation('workspaces.update'),
		delete: operation('workspaces.delete'),
		createOrUpdateWorkspaceOAuthCredentials: operation(
			'workspaces.createOrUpdateWorkspaceOAuthCredentials',
		),
		deleteOAuthCredentials: operation('workspaces.deleteOAuthCredentials'),
		createWithNotifications: operation('workspaces.createWithNotifications'),
	},
	jobs: {
		list: operation('jobs.list'),
		get: operation('jobs.get'),
		create: operation('jobs.create'),
		cancel: operation('jobs.cancel'),
	},
	regions: {
		list: operation('regions.list'),
		get: operation('regions.get'),
		create: operation('regions.create'),
		update: operation('regions.update'),
		delete: operation('regions.delete'),
		changeAvailability: operation('regions.changeAvailability'),
	},
	dataplanes: {
		list: operation('dataplanes.list'),
		get: operation('dataplanes.get'),
		update: operation('dataplanes.update'),
		delete: operation('dataplanes.delete'),
	},
	connectorDefinitions: { list: operation('connectorDefinitions.list') },
	sources: {
		list: operation('sources.list'),
		get: operation('sources.get'),
		create: operation('sources.create'),
		update: operation('sources.update'),
		delete: operation('sources.delete'),
	},
	destinations: {
		list: operation('destinations.list'),
		get: operation('destinations.get'),
		create: operation('destinations.create'),
		delete: operation('destinations.delete'),
		update: operation('destinations.update'),
	},
	connections: {
		list: operation('connections.list'),
		get: operation('connections.get'),
		create: operation('connections.create'),
		update: operation('connections.update'),
		delete: operation('connections.delete'),
	},
	permissions: {
		get: operation('permissions.get'),
		list: operation('permissions.list'),
		update: operation('permissions.update'),
		delete: operation('permissions.delete'),
		create: operation('permissions.create'),
	},
	organizations: {
		listForUser: operation('organizations.listForUser'),
		createOrUpdateOrganizationOAuthCredentials: operation(
			'organizations.createOrUpdateOrganizationOAuthCredentials',
		),
		deleteOAuthCredentials: operation('organizations.deleteOAuthCredentials'),
	},
	users: {
		listWithinAnOrganization: operation('users.listWithinAnOrganization'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		listMembers: operation('groups.listMembers'),
		listPermissions: operation('groups.listPermissions'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
		addMember: operation('groups.addMember'),
		removeMember: operation('groups.removeMember'),
		createPermission: operation('groups.createPermission'),
		deletePermission: operation('groups.deletePermission'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		delete: operation('tags.delete'),
		update: operation('tags.update'),
	},
	streams: { getProperties: operation('streams.getProperties') },
	embedded: {
		listOrganizationsByUser: operation('embedded.listOrganizationsByUser'),
	},
};
