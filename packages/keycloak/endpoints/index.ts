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
	realms: {
		list: operation('realms.list'),
		get: operation('realms.get'),
		create: operation('realms.create'),
		update: operation('realms.update'),
		remove: operation('realms.remove'),
	},
	authentication: {
		listFlows: operation('authentication.listFlows'),
		listFlowsExecutions: operation('authentication.listFlowsExecutions'),
		getFlows: operation('authentication.getFlows'),
		getAuthenticationAuthenticatorProviders: operation(
			'authentication.getAuthenticationAuthenticatorProviders',
		),
		getAuthenticationClientAuthenticatorProviders: operation(
			'authentication.getAuthenticationClientAuthenticatorProviders',
		),
		getAuthenticationConfigDescription: operation(
			'authentication.getAuthenticationConfigDescription',
		),
		getAuthenticationConfig: operation(
			'authentication.getAuthenticationConfig',
		),
		updateAuthenticationConfig: operation(
			'authentication.updateAuthenticationConfig',
		),
		removeAuthenticationConfig: operation(
			'authentication.removeAuthenticationConfig',
		),
		createAuthenticationExecutions: operation(
			'authentication.createAuthenticationExecutions',
		),
		getAuthenticationExecutions: operation(
			'authentication.getAuthenticationExecutions',
		),
		removeAuthenticationExecutions: operation(
			'authentication.removeAuthenticationExecutions',
		),
		createAuthenticationExecutionsConfig: operation(
			'authentication.createAuthenticationExecutionsConfig',
		),
		createAuthenticationExecutionsLowerPriority: operation(
			'authentication.createAuthenticationExecutionsLowerPriority',
		),
		createAuthenticationExecutionsRaisePriority: operation(
			'authentication.createAuthenticationExecutionsRaisePriority',
		),
		createAuthenticationFlows: operation(
			'authentication.createAuthenticationFlows',
		),
		createAuthenticationFlowsCopy: operation(
			'authentication.createAuthenticationFlowsCopy',
		),
		updateAuthenticationFlowsExecutions: operation(
			'authentication.updateAuthenticationFlowsExecutions',
		),
		createAuthenticationFlowsExecutionsExecution: operation(
			'authentication.createAuthenticationFlowsExecutionsExecution',
		),
		createAuthenticationFlowsExecutionsFlow: operation(
			'authentication.createAuthenticationFlowsExecutionsFlow',
		),
		updateAuthenticationFlows: operation(
			'authentication.updateAuthenticationFlows',
		),
		removeAuthenticationFlows: operation(
			'authentication.removeAuthenticationFlows',
		),
		getAuthenticationFormActionProviders: operation(
			'authentication.getAuthenticationFormActionProviders',
		),
		getAuthenticationFormProviders: operation(
			'authentication.getAuthenticationFormProviders',
		),
		getAuthenticationPerClientConfigDescription: operation(
			'authentication.getAuthenticationPerClientConfigDescription',
		),
		createAuthenticationRegisterRequiredAction: operation(
			'authentication.createAuthenticationRegisterRequiredAction',
		),
		getAuthenticationRequiredActions: operation(
			'authentication.getAuthenticationRequiredActions',
		),
		getAuthenticationRequiredActions2: operation(
			'authentication.getAuthenticationRequiredActions2',
		),
		updateAuthenticationRequiredActions: operation(
			'authentication.updateAuthenticationRequiredActions',
		),
		removeAuthenticationRequiredActions: operation(
			'authentication.removeAuthenticationRequiredActions',
		),
		getAuthenticationRequiredActionsConfig: operation(
			'authentication.getAuthenticationRequiredActionsConfig',
		),
		updateAuthenticationRequiredActionsConfig: operation(
			'authentication.updateAuthenticationRequiredActionsConfig',
		),
		removeAuthenticationRequiredActionsConfig: operation(
			'authentication.removeAuthenticationRequiredActionsConfig',
		),
		getAuthenticationRequiredActionsConfigDescription: operation(
			'authentication.getAuthenticationRequiredActionsConfigDescription',
		),
		createAuthenticationRequiredActionsLowerPriority: operation(
			'authentication.createAuthenticationRequiredActionsLowerPriority',
		),
		createAuthenticationRequiredActionsRaisePriority: operation(
			'authentication.createAuthenticationRequiredActionsRaisePriority',
		),
		getAuthenticationUnregisteredRequiredActions: operation(
			'authentication.getAuthenticationUnregisteredRequiredActions',
		),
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
		createClientScopes: operation('clientScopes.createClientScopes'),
		updateClientScopes: operation('clientScopes.updateClientScopes'),
		removeClientScopes: operation('clientScopes.removeClientScopes'),
		createClientScopesProtocolMappersAddModels: operation(
			'clientScopes.createClientScopesProtocolMappersAddModels',
		),
		getClientScopesProtocolMappersModels: operation(
			'clientScopes.getClientScopesProtocolMappersModels',
		),
		createClientScopesProtocolMappersModels: operation(
			'clientScopes.createClientScopesProtocolMappersModels',
		),
		getClientScopesProtocolMappersModels2: operation(
			'clientScopes.getClientScopesProtocolMappersModels2',
		),
		updateClientScopesProtocolMappersModels: operation(
			'clientScopes.updateClientScopesProtocolMappersModels',
		),
		removeClientScopesProtocolMappersModels: operation(
			'clientScopes.removeClientScopesProtocolMappersModels',
		),
		getClientScopesProtocolMappersProtocol: operation(
			'clientScopes.getClientScopesProtocolMappersProtocol',
		),
		createClientScopesScopeMappingsClients: operation(
			'clientScopes.createClientScopesScopeMappingsClients',
		),
		removeClientScopesScopeMappingsClients: operation(
			'clientScopes.removeClientScopesScopeMappingsClients',
		),
		createClientScopesScopeMappingsRealm: operation(
			'clientScopes.createClientScopesScopeMappingsRealm',
		),
		removeClientScopesScopeMappingsRealm: operation(
			'clientScopes.removeClientScopesScopeMappingsRealm',
		),
	},
	clients: {
		list: operation('clients.list'),
		get: operation('clients.get'),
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
		createClients: operation('clients.createClients'),
		updateClients: operation('clients.updateClients'),
		removeClients: operation('clients.removeClients'),
		updateClientsDefaultClientScopes: operation(
			'clients.updateClientsDefaultClientScopes',
		),
		removeClientsDefaultClientScopes: operation(
			'clients.removeClientsDefaultClientScopes',
		),
		getClientsEvaluateScopesGenerateExampleUserinfo: operation(
			'clients.getClientsEvaluateScopesGenerateExampleUserinfo',
		),
		getClientsEvaluateScopesProtocolMappers: operation(
			'clients.getClientsEvaluateScopesProtocolMappers',
		),
		getClientsManagementPermissions: operation(
			'clients.getClientsManagementPermissions',
		),
		updateClientsManagementPermissions: operation(
			'clients.updateClientsManagementPermissions',
		),
		createClientsNodes: operation('clients.createClientsNodes'),
		removeClientsNodes: operation('clients.removeClientsNodes'),
		getClientsOfflineSessionCount: operation(
			'clients.getClientsOfflineSessionCount',
		),
		getClientsOfflineSessions: operation('clients.getClientsOfflineSessions'),
		updateClientsOptionalClientScopes: operation(
			'clients.updateClientsOptionalClientScopes',
		),
		removeClientsOptionalClientScopes: operation(
			'clients.removeClientsOptionalClientScopes',
		),
		createClientsProtocolMappersAddModels: operation(
			'clients.createClientsProtocolMappersAddModels',
		),
		getClientsProtocolMappersModels: operation(
			'clients.getClientsProtocolMappersModels',
		),
		createClientsProtocolMappersModels: operation(
			'clients.createClientsProtocolMappersModels',
		),
		getClientsProtocolMappersModels2: operation(
			'clients.getClientsProtocolMappersModels2',
		),
		updateClientsProtocolMappersModels: operation(
			'clients.updateClientsProtocolMappersModels',
		),
		removeClientsProtocolMappersModels: operation(
			'clients.removeClientsProtocolMappersModels',
		),
		getClientsProtocolMappersProtocol: operation(
			'clients.getClientsProtocolMappersProtocol',
		),
		createClientsPushRevocation: operation(
			'clients.createClientsPushRevocation',
		),
		createClientsRoles: operation('clients.createClientsRoles'),
		updateClientsRoles: operation('clients.updateClientsRoles'),
		removeClientsRoles: operation('clients.removeClientsRoles'),
		createClientsRolesComposites: operation(
			'clients.createClientsRolesComposites',
		),
		removeClientsRolesComposites: operation(
			'clients.removeClientsRolesComposites',
		),
		getClientsRolesManagementPermissions: operation(
			'clients.getClientsRolesManagementPermissions',
		),
		updateClientsRolesManagementPermissions: operation(
			'clients.updateClientsRolesManagementPermissions',
		),
		createClientsScopeMappingsClients: operation(
			'clients.createClientsScopeMappingsClients',
		),
		removeClientsScopeMappingsClients: operation(
			'clients.removeClientsScopeMappingsClients',
		),
		createClientsScopeMappingsRealm: operation(
			'clients.createClientsScopeMappingsRealm',
		),
		removeClientsScopeMappingsRealm: operation(
			'clients.removeClientsScopeMappingsRealm',
		),
		getClientsSessionCount: operation('clients.getClientsSessionCount'),
		getClientsAuthzResourceServer: operation(
			'clients.getClientsAuthzResourceServer',
		),
		updateClientsAuthzResourceServer: operation(
			'clients.updateClientsAuthzResourceServer',
		),
		createClientsAuthzResourceServerImport: operation(
			'clients.createClientsAuthzResourceServerImport',
		),
		getClientsAuthzResourceServerPermission: operation(
			'clients.getClientsAuthzResourceServerPermission',
		),
		createClientsAuthzResourceServerPermission: operation(
			'clients.createClientsAuthzResourceServerPermission',
		),
		createClientsAuthzResourceServerPermissionEvaluate: operation(
			'clients.createClientsAuthzResourceServerPermissionEvaluate',
		),
		getClientsAuthzResourceServerPermissionProviders: operation(
			'clients.getClientsAuthzResourceServerPermissionProviders',
		),
		getClientsAuthzResourceServerPermissionSearch: operation(
			'clients.getClientsAuthzResourceServerPermissionSearch',
		),
		getClientsAuthzResourceServerPolicy: operation(
			'clients.getClientsAuthzResourceServerPolicy',
		),
		createClientsAuthzResourceServerPolicy: operation(
			'clients.createClientsAuthzResourceServerPolicy',
		),
		createClientsAuthzResourceServerPolicyEvaluate: operation(
			'clients.createClientsAuthzResourceServerPolicyEvaluate',
		),
		getClientsAuthzResourceServerPolicyProviders: operation(
			'clients.getClientsAuthzResourceServerPolicyProviders',
		),
		getClientsAuthzResourceServerPolicySearch: operation(
			'clients.getClientsAuthzResourceServerPolicySearch',
		),
		getClientsAuthzResourceServerResource: operation(
			'clients.getClientsAuthzResourceServerResource',
		),
		createClientsAuthzResourceServerResource: operation(
			'clients.createClientsAuthzResourceServerResource',
		),
		getClientsAuthzResourceServerResourceSearch: operation(
			'clients.getClientsAuthzResourceServerResourceSearch',
		),
		getClientsAuthzResourceServerResource2: operation(
			'clients.getClientsAuthzResourceServerResource2',
		),
		updateClientsAuthzResourceServerResource: operation(
			'clients.updateClientsAuthzResourceServerResource',
		),
		removeClientsAuthzResourceServerResource: operation(
			'clients.removeClientsAuthzResourceServerResource',
		),
		getClientsAuthzResourceServerResourceAttributes: operation(
			'clients.getClientsAuthzResourceServerResourceAttributes',
		),
		getClientsAuthzResourceServerResourcePermissions: operation(
			'clients.getClientsAuthzResourceServerResourcePermissions',
		),
		getClientsAuthzResourceServerResourceScopes: operation(
			'clients.getClientsAuthzResourceServerResourceScopes',
		),
		getClientsAuthzResourceServerScope: operation(
			'clients.getClientsAuthzResourceServerScope',
		),
		createClientsAuthzResourceServerScope: operation(
			'clients.createClientsAuthzResourceServerScope',
		),
		getClientsAuthzResourceServerScopeSearch: operation(
			'clients.getClientsAuthzResourceServerScopeSearch',
		),
		getClientsAuthzResourceServerScope2: operation(
			'clients.getClientsAuthzResourceServerScope2',
		),
		updateClientsAuthzResourceServerScope: operation(
			'clients.updateClientsAuthzResourceServerScope',
		),
		removeClientsAuthzResourceServerScope: operation(
			'clients.removeClientsAuthzResourceServerScope',
		),
		getClientsAuthzResourceServerScopePermissions: operation(
			'clients.getClientsAuthzResourceServerScopePermissions',
		),
		getClientsAuthzResourceServerScopeResources: operation(
			'clients.getClientsAuthzResourceServerScopeResources',
		),
		getClientsAuthzResourceServerSettings: operation(
			'clients.getClientsAuthzResourceServerSettings',
		),
	},
	defaultGroups: {
		list: operation('defaultGroups.list'),
		updateDefaultGroups: operation('defaultGroups.updateDefaultGroups'),
		removeDefaultGroups: operation('defaultGroups.removeDefaultGroups'),
	},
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
		createGroups: operation('groups.createGroups'),
		getGroupsCount: operation('groups.getGroupsCount'),
		updateGroups: operation('groups.updateGroups'),
		removeGroups: operation('groups.removeGroups'),
		createGroupsChildren: operation('groups.createGroupsChildren'),
		getGroupsManagementPermissions: operation(
			'groups.getGroupsManagementPermissions',
		),
		updateGroupsManagementPermissions: operation(
			'groups.updateGroupsManagementPermissions',
		),
		createGroupsRoleMappingsClients: operation(
			'groups.createGroupsRoleMappingsClients',
		),
		removeGroupsRoleMappingsClients: operation(
			'groups.removeGroupsRoleMappingsClients',
		),
		createGroupsRoleMappingsRealm: operation(
			'groups.createGroupsRoleMappingsRealm',
		),
		removeGroupsRoleMappingsRealm: operation(
			'groups.removeGroupsRoleMappingsRealm',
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
		createOrganizations: operation('organizations.createOrganizations'),
		updateOrganizations: operation('organizations.updateOrganizations'),
		removeOrganizations: operation('organizations.removeOrganizations'),
		createOrganizationsGroups: operation(
			'organizations.createOrganizationsGroups',
		),
		updateOrganizationsGroups: operation(
			'organizations.updateOrganizationsGroups',
		),
		removeOrganizationsGroups: operation(
			'organizations.removeOrganizationsGroups',
		),
		createOrganizationsGroupsChildren: operation(
			'organizations.createOrganizationsGroupsChildren',
		),
		updateOrganizationsGroupsMembers: operation(
			'organizations.updateOrganizationsGroupsMembers',
		),
		removeOrganizationsGroupsMembers: operation(
			'organizations.removeOrganizationsGroupsMembers',
		),
		createOrganizationsGroupsRoleMappingsClients: operation(
			'organizations.createOrganizationsGroupsRoleMappingsClients',
		),
		removeOrganizationsGroupsRoleMappingsClients: operation(
			'organizations.removeOrganizationsGroupsRoleMappingsClients',
		),
		createOrganizationsGroupsRoleMappingsRealm: operation(
			'organizations.createOrganizationsGroupsRoleMappingsRealm',
		),
		removeOrganizationsGroupsRoleMappingsRealm: operation(
			'organizations.removeOrganizationsGroupsRoleMappingsRealm',
		),
		getOrganizationsIdentityProviders: operation(
			'organizations.getOrganizationsIdentityProviders',
		),
		createOrganizationsIdentityProviders: operation(
			'organizations.createOrganizationsIdentityProviders',
		),
		getOrganizationsIdentityProviders2: operation(
			'organizations.getOrganizationsIdentityProviders2',
		),
		updateOrganizationsIdentityProviders: operation(
			'organizations.updateOrganizationsIdentityProviders',
		),
		removeOrganizationsIdentityProviders: operation(
			'organizations.removeOrganizationsIdentityProviders',
		),
		getOrganizationsIdentityProvidersGroups: operation(
			'organizations.getOrganizationsIdentityProvidersGroups',
		),
		removeOrganizationsInvitations: operation(
			'organizations.removeOrganizationsInvitations',
		),
		createOrganizationsInvitationsResend: operation(
			'organizations.createOrganizationsInvitationsResend',
		),
		createOrganizationsMembers: operation(
			'organizations.createOrganizationsMembers',
		),
		createOrganizationsMembersInviteExistingUser: operation(
			'organizations.createOrganizationsMembersInviteExistingUser',
		),
		createOrganizationsMembersInviteUser: operation(
			'organizations.createOrganizationsMembersInviteUser',
		),
		removeOrganizationsMembers: operation(
			'organizations.removeOrganizationsMembers',
		),
		updateOrganizationsMembersMembershipType: operation(
			'organizations.updateOrganizationsMembersMembershipType',
		),
		getOrganizationsMembersOrganizations: operation(
			'organizations.getOrganizationsMembersOrganizations',
		),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		listComposites: operation('roles.listComposites'),
		getCompositesClients: operation('roles.getCompositesClients'),
		listCompositesRealm: operation('roles.listCompositesRealm'),
		listGroups: operation('roles.listGroups'),
		listUsers: operation('roles.listUsers'),
		createRoles: operation('roles.createRoles'),
		updateRoles: operation('roles.updateRoles'),
		removeRoles: operation('roles.removeRoles'),
		createRolesComposites: operation('roles.createRolesComposites'),
		removeRolesComposites: operation('roles.removeRolesComposites'),
		getRolesManagementPermissions: operation(
			'roles.getRolesManagementPermissions',
		),
		updateRolesManagementPermissions: operation(
			'roles.updateRolesManagementPermissions',
		),
	},
	rolesById: {
		get: operation('rolesById.get'),
		listComposites: operation('rolesById.listComposites'),
		getCompositesClients: operation('rolesById.getCompositesClients'),
		listCompositesRealm: operation('rolesById.listCompositesRealm'),
		updateRolesById: operation('rolesById.updateRolesById'),
		removeRolesById: operation('rolesById.removeRolesById'),
		createRolesByIdComposites: operation('rolesById.createRolesByIdComposites'),
		removeRolesByIdComposites: operation('rolesById.removeRolesByIdComposites'),
		getRolesByIdManagementPermissions: operation(
			'rolesById.getRolesByIdManagementPermissions',
		),
		updateRolesByIdManagementPermissions: operation(
			'rolesById.updateRolesByIdManagementPermissions',
		),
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
		createUsers: operation('users.createUsers'),
		getUsersProfile: operation('users.getUsersProfile'),
		updateUsersProfile: operation('users.updateUsersProfile'),
		getUsersProfileMetadata: operation('users.getUsersProfileMetadata'),
		updateUsers: operation('users.updateUsers'),
		removeUsers: operation('users.removeUsers'),
		getUsersConfiguredUserStorageCredentialTypes: operation(
			'users.getUsersConfiguredUserStorageCredentialTypes',
		),
		getUsersConsents: operation('users.getUsersConsents'),
		removeUsersConsents: operation('users.removeUsersConsents'),
		updateUsersDisableCredentialTypes: operation(
			'users.updateUsersDisableCredentialTypes',
		),
		updateUsersExecuteActionsEmail: operation(
			'users.updateUsersExecuteActionsEmail',
		),
		getUsersFederatedIdentity: operation('users.getUsersFederatedIdentity'),
		createUsersFederatedIdentity: operation(
			'users.createUsersFederatedIdentity',
		),
		removeUsersFederatedIdentity: operation(
			'users.removeUsersFederatedIdentity',
		),
		getUsersGroupsCount: operation('users.getUsersGroupsCount'),
		updateUsersGroups: operation('users.updateUsersGroups'),
		removeUsersGroups: operation('users.removeUsersGroups'),
		getUsersOfflineSessions: operation('users.getUsersOfflineSessions'),
		createUsersRoleMappingsClients: operation(
			'users.createUsersRoleMappingsClients',
		),
		removeUsersRoleMappingsClients: operation(
			'users.removeUsersRoleMappingsClients',
		),
		createUsersRoleMappingsRealm: operation(
			'users.createUsersRoleMappingsRealm',
		),
		removeUsersRoleMappingsRealm: operation(
			'users.removeUsersRoleMappingsRealm',
		),
		updateUsersSendVerifyEmail: operation('users.updateUsersSendVerifyEmail'),
		getUsersUnmanagedAttributes: operation('users.getUsersUnmanagedAttributes'),
	},
	sessions: { remove: operation('sessions.remove') },
	adminEvents: {
		getAdminEvents: operation('adminEvents.getAdminEvents'),
		removeAdminEvents: operation('adminEvents.removeAdminEvents'),
	},
	attackDetection: {
		removeAttackDetectionBruteForceUsers: operation(
			'attackDetection.removeAttackDetectionBruteForceUsers',
		),
		getAttackDetectionBruteForceUsers: operation(
			'attackDetection.getAttackDetectionBruteForceUsers',
		),
		removeAttackDetectionBruteForceUsers2: operation(
			'attackDetection.removeAttackDetectionBruteForceUsers2',
		),
	},
	clientDescriptionConverter: {
		createClientDescriptionConverter: operation(
			'clientDescriptionConverter.createClientDescriptionConverter',
		),
	},
	clientPolicies: {
		getClientPoliciesPolicies: operation(
			'clientPolicies.getClientPoliciesPolicies',
		),
		updateClientPoliciesPolicies: operation(
			'clientPolicies.updateClientPoliciesPolicies',
		),
		getClientPoliciesProfiles: operation(
			'clientPolicies.getClientPoliciesProfiles',
		),
		updateClientPoliciesProfiles: operation(
			'clientPolicies.updateClientPoliciesProfiles',
		),
	},
	clientRegistrationPolicy: {
		getClientRegistrationPolicyProviders: operation(
			'clientRegistrationPolicy.getClientRegistrationPolicyProviders',
		),
	},
	clientSessionStats: {
		getClientSessionStats: operation(
			'clientSessionStats.getClientSessionStats',
		),
	},
	clientTypes: {
		getClientTypes: operation('clientTypes.getClientTypes'),
		updateClientTypes: operation('clientTypes.updateClientTypes'),
	},
	components: {
		getComponents: operation('components.getComponents'),
		createComponents: operation('components.createComponents'),
		getComponents2: operation('components.getComponents2'),
		updateComponents: operation('components.updateComponents'),
		removeComponents: operation('components.removeComponents'),
		getComponentsSubComponentTypes: operation(
			'components.getComponentsSubComponentTypes',
		),
	},
	credentialRegistrators: {
		getCredentialRegistrators: operation(
			'credentialRegistrators.getCredentialRegistrators',
		),
	},
	defaultDefaultClientScopes: {
		getDefaultDefaultClientScopes: operation(
			'defaultDefaultClientScopes.getDefaultDefaultClientScopes',
		),
		updateDefaultDefaultClientScopes: operation(
			'defaultDefaultClientScopes.updateDefaultDefaultClientScopes',
		),
		removeDefaultDefaultClientScopes: operation(
			'defaultDefaultClientScopes.removeDefaultDefaultClientScopes',
		),
	},
	defaultOptionalClientScopes: {
		getDefaultOptionalClientScopes: operation(
			'defaultOptionalClientScopes.getDefaultOptionalClientScopes',
		),
		updateDefaultOptionalClientScopes: operation(
			'defaultOptionalClientScopes.updateDefaultOptionalClientScopes',
		),
		removeDefaultOptionalClientScopes: operation(
			'defaultOptionalClientScopes.removeDefaultOptionalClientScopes',
		),
	},
	events: {
		getEvents: operation('events.getEvents'),
		removeEvents: operation('events.removeEvents'),
		getEventsConfig: operation('events.getEventsConfig'),
		updateEventsConfig: operation('events.updateEventsConfig'),
	},
	groupByPath: { getGroupByPath: operation('groupByPath.getGroupByPath') },
	identityProvider: {
		getIdentityProviderInstances: operation(
			'identityProvider.getIdentityProviderInstances',
		),
		createIdentityProviderInstances: operation(
			'identityProvider.createIdentityProviderInstances',
		),
		getIdentityProviderInstances2: operation(
			'identityProvider.getIdentityProviderInstances2',
		),
		updateIdentityProviderInstances: operation(
			'identityProvider.updateIdentityProviderInstances',
		),
		removeIdentityProviderInstances: operation(
			'identityProvider.removeIdentityProviderInstances',
		),
		getIdentityProviderInstancesExport: operation(
			'identityProvider.getIdentityProviderInstancesExport',
		),
		getIdentityProviderInstancesManagementPermissions: operation(
			'identityProvider.getIdentityProviderInstancesManagementPermissions',
		),
		updateIdentityProviderInstancesManagementPermissions: operation(
			'identityProvider.updateIdentityProviderInstancesManagementPermissions',
		),
		getIdentityProviderInstancesMapperTypes: operation(
			'identityProvider.getIdentityProviderInstancesMapperTypes',
		),
		getIdentityProviderInstancesMappers: operation(
			'identityProvider.getIdentityProviderInstancesMappers',
		),
		createIdentityProviderInstancesMappers: operation(
			'identityProvider.createIdentityProviderInstancesMappers',
		),
		getIdentityProviderInstancesMappers2: operation(
			'identityProvider.getIdentityProviderInstancesMappers2',
		),
		updateIdentityProviderInstancesMappers: operation(
			'identityProvider.updateIdentityProviderInstancesMappers',
		),
		removeIdentityProviderInstancesMappers: operation(
			'identityProvider.removeIdentityProviderInstancesMappers',
		),
		getIdentityProviderInstancesReloadKeys: operation(
			'identityProvider.getIdentityProviderInstancesReloadKeys',
		),
		getIdentityProviderProviders: operation(
			'identityProvider.getIdentityProviderProviders',
		),
		createIdentityProviderUploadCertificate: operation(
			'identityProvider.createIdentityProviderUploadCertificate',
		),
	},
	localization: {
		getLocalization: operation('localization.getLocalization'),
		getLocalization2: operation('localization.getLocalization2'),
		createLocalization: operation('localization.createLocalization'),
		removeLocalization: operation('localization.removeLocalization'),
		getLocalization3: operation('localization.getLocalization3'),
		updateLocalization: operation('localization.updateLocalization'),
		removeLocalization2: operation('localization.removeLocalization2'),
	},
	logoutAll: { createLogoutAll: operation('logoutAll.createLogoutAll') },
	partialImport: {
		createPartialImport: operation('partialImport.createPartialImport'),
	},
	pushRevocation: {
		createPushRevocation: operation('pushRevocation.createPushRevocation'),
	},
	usersManagementPermissions: {
		getUsersManagementPermissions: operation(
			'usersManagementPermissions.getUsersManagementPermissions',
		),
		updateUsersManagementPermissions: operation(
			'usersManagementPermissions.updateUsersManagementPermissions',
		),
	},
	workflows: {
		getWorkflows: operation('workflows.getWorkflows'),
		createWorkflows: operation('workflows.createWorkflows'),
		createWorkflowsMigrate: operation('workflows.createWorkflowsMigrate'),
		getWorkflowsScheduled: operation('workflows.getWorkflowsScheduled'),
		getWorkflows2: operation('workflows.getWorkflows2'),
		updateWorkflows: operation('workflows.updateWorkflows'),
		removeWorkflows: operation('workflows.removeWorkflows'),
		createWorkflowsActivate: operation('workflows.createWorkflowsActivate'),
		createWorkflowsDeactivate: operation('workflows.createWorkflowsDeactivate'),
	},
};
