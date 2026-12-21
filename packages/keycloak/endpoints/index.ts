import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { KeycloakContext } from '../index';
import { routes } from './routes';
import {
	keycloakEndpointInputSchemas as inputs,
	keycloakEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<KeycloakContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Keycloak ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Keycloak ' +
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
	realms: { list: operation('realms.list'), get: operation('realms.get') },
	authentication: {
		listFlows: operation('authentication.listFlows'),
		listFlowsExecutions: operation('authentication.listFlowsExecutions'),
		getFlows: operation('authentication.getFlows'),
	},
	clientScopes: {
		list: operation('clientScopes.list'),
		get: operation('clientScopes.get'),
		getScopeMappingsClients: operation('clientScopes.getScopeMappingsClients'),
		listScopeMappingsClientsAvailable: operation(
			'clientScopes.listScopeMappingsClientsAvailable',
		),
		listScopeMappingsClientsComposite: operation(
			'clientScopes.listScopeMappingsClientsComposite',
		),
		listScopeMappingsRealm: operation('clientScopes.listScopeMappingsRealm'),
		listScopeMappingsRealmAvailable: operation(
			'clientScopes.listScopeMappingsRealmAvailable',
		),
		listScopeMappingsRealmComposite: operation(
			'clientScopes.listScopeMappingsRealmComposite',
		),
	},
	clients: {
		list: operation('clients.list'),
		get: operation('clients.get'),
		listAvailableClientScopes: operation('clients.listAvailableClientScopes'),
		listDefaultClientScopes: operation('clients.listDefaultClientScopes'),
		listEvaluateScopesGenerateExampleSamlResponse: operation(
			'clients.listEvaluateScopesGenerateExampleSamlResponse',
		),
		listEvaluateScopesScopeMappingsGranted: operation(
			'clients.listEvaluateScopesScopeMappingsGranted',
		),
		listEvaluateScopesScopeMappingsNotGranted: operation(
			'clients.listEvaluateScopesScopeMappingsNotGranted',
		),
		listOptionalClientScopes: operation('clients.listOptionalClientScopes'),
		listRoles: operation('clients.listRoles'),
		getRoles: operation('clients.getRoles'),
		listRolesComposites: operation('clients.listRolesComposites'),
		getRolesCompositesClients: operation('clients.getRolesCompositesClients'),
		listRolesCompositesRealm: operation('clients.listRolesCompositesRealm'),
		listRolesGroups: operation('clients.listRolesGroups'),
		listRolesUsers: operation('clients.listRolesUsers'),
		getScopeMappingsClients: operation('clients.getScopeMappingsClients'),
		listScopeMappingsClientsAvailable: operation(
			'clients.listScopeMappingsClientsAvailable',
		),
		listScopeMappingsClientsComposite: operation(
			'clients.listScopeMappingsClientsComposite',
		),
		listScopeMappingsRealm: operation('clients.listScopeMappingsRealm'),
		listScopeMappingsRealmAvailable: operation(
			'clients.listScopeMappingsRealmAvailable',
		),
		listScopeMappingsRealmComposite: operation(
			'clients.listScopeMappingsRealmComposite',
		),
		listServiceAccountUser: operation('clients.listServiceAccountUser'),
		listTestNodesAvailable: operation('clients.listTestNodesAvailable'),
		listUserSessions: operation('clients.listUserSessions'),
	},
	defaultGroups: { list: operation('defaultGroups.list') },
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		listChildren: operation('groups.listChildren'),
		listMembers: operation('groups.listMembers'),
		listRoleMappings: operation('groups.listRoleMappings'),
		getRoleMappingsClients: operation('groups.getRoleMappingsClients'),
		listRoleMappingsClientsAvailable: operation(
			'groups.listRoleMappingsClientsAvailable',
		),
		listRoleMappingsClientsComposite: operation(
			'groups.listRoleMappingsClientsComposite',
		),
		listRoleMappingsRealm: operation('groups.listRoleMappingsRealm'),
		listRoleMappingsRealmAvailable: operation(
			'groups.listRoleMappingsRealmAvailable',
		),
		listRoleMappingsRealmComposite: operation(
			'groups.listRoleMappingsRealmComposite',
		),
	},
	organizations: {
		list: operation('organizations.list'),
		listCount: operation('organizations.listCount'),
		listMembersOrganizations: operation(
			'organizations.listMembersOrganizations',
		),
		get: operation('organizations.get'),
		listGroups: operation('organizations.listGroups'),
		getGroupsGroupByPath: operation('organizations.getGroupsGroupByPath'),
		getGroups: operation('organizations.getGroups'),
		listGroupsChildren: operation('organizations.listGroupsChildren'),
		listGroupsMembers: operation('organizations.listGroupsMembers'),
		listGroupsRoleMappings: operation('organizations.listGroupsRoleMappings'),
		getGroupsRoleMappingsClients: operation(
			'organizations.getGroupsRoleMappingsClients',
		),
		listGroupsRoleMappingsClientsAvailable: operation(
			'organizations.listGroupsRoleMappingsClientsAvailable',
		),
		listGroupsRoleMappingsClientsComposite: operation(
			'organizations.listGroupsRoleMappingsClientsComposite',
		),
		listGroupsRoleMappingsRealm: operation(
			'organizations.listGroupsRoleMappingsRealm',
		),
		listGroupsRoleMappingsRealmAvailable: operation(
			'organizations.listGroupsRoleMappingsRealmAvailable',
		),
		listGroupsRoleMappingsRealmComposite: operation(
			'organizations.listGroupsRoleMappingsRealmComposite',
		),
		listInvitations: operation('organizations.listInvitations'),
		getInvitations: operation('organizations.getInvitations'),
		listMembers: operation('organizations.listMembers'),
		listMembersCount: operation('organizations.listMembersCount'),
		getMembers: operation('organizations.getMembers'),
		listMembersGroups: operation('organizations.listMembersGroups'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		listComposites: operation('roles.listComposites'),
		getCompositesClients: operation('roles.getCompositesClients'),
		listCompositesRealm: operation('roles.listCompositesRealm'),
		listGroups: operation('roles.listGroups'),
		listUsers: operation('roles.listUsers'),
	},
	rolesById: {
		get: operation('rolesById.get'),
		listComposites: operation('rolesById.listComposites'),
		getCompositesClients: operation('rolesById.getCompositesClients'),
		listCompositesRealm: operation('rolesById.listCompositesRealm'),
	},
	users: {
		list: operation('users.list'),
		listCount: operation('users.listCount'),
		get: operation('users.get'),
		listGroups: operation('users.listGroups'),
		listRoleMappings: operation('users.listRoleMappings'),
		getRoleMappingsClients: operation('users.getRoleMappingsClients'),
		listRoleMappingsClientsAvailable: operation(
			'users.listRoleMappingsClientsAvailable',
		),
		listRoleMappingsClientsComposite: operation(
			'users.listRoleMappingsClientsComposite',
		),
		listRoleMappingsRealm: operation('users.listRoleMappingsRealm'),
		listRoleMappingsRealmAvailable: operation(
			'users.listRoleMappingsRealmAvailable',
		),
		listRoleMappingsRealmComposite: operation(
			'users.listRoleMappingsRealmComposite',
		),
		listSessions: operation('users.listSessions'),
		logout: operation('users.logout'),
	},
	sessions: { remove: operation('sessions.remove') },
};
