import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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
): CorsairEndpoint<KeycloakContext, Input<K>, Output<K>> {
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
		if (!output.success && id === 'realms.list')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		listAuthenticatorProviders: operation(
			'authentication.listAuthenticatorProviders',
		),
		listClientAuthenticatorProviders: operation(
			'authentication.listClientAuthenticatorProviders',
		),
		getConfigDescription: operation('authentication.getConfigDescription'),
		getConfig: operation('authentication.getConfig'),
		updateConfig: operation('authentication.updateConfig'),
		removeConfig: operation('authentication.removeConfig'),
		createExecutions: operation('authentication.createExecutions'),
		getExecutions: operation('authentication.getExecutions'),
		removeExecutions: operation('authentication.removeExecutions'),
		createExecutionsConfig: operation('authentication.createExecutionsConfig'),
		createExecutionsLowerPriority: operation(
			'authentication.createExecutionsLowerPriority',
		),
		createExecutionsRaisePriority: operation(
			'authentication.createExecutionsRaisePriority',
		),
		createFlows: operation('authentication.createFlows'),
		createFlowsCopy: operation('authentication.createFlowsCopy'),
		updateFlowsExecutions: operation('authentication.updateFlowsExecutions'),
		createFlowsExecutionsExecution: operation(
			'authentication.createFlowsExecutionsExecution',
		),
		createFlowsExecutionsFlow: operation(
			'authentication.createFlowsExecutionsFlow',
		),
		updateFlows: operation('authentication.updateFlows'),
		removeFlows: operation('authentication.removeFlows'),
		listFormActionProviders: operation(
			'authentication.listFormActionProviders',
		),
		listFormProviders: operation('authentication.listFormProviders'),
		getPerClientConfigDescription: operation(
			'authentication.getPerClientConfigDescription',
		),
		createRegisterRequiredAction: operation(
			'authentication.createRegisterRequiredAction',
		),
		listRequiredActions: operation('authentication.listRequiredActions'),
		getRequiredActions: operation('authentication.getRequiredActions'),
		updateRequiredActions: operation('authentication.updateRequiredActions'),
		removeRequiredActions: operation('authentication.removeRequiredActions'),
		getRequiredActionsConfig: operation(
			'authentication.getRequiredActionsConfig',
		),
		updateRequiredActionsConfig: operation(
			'authentication.updateRequiredActionsConfig',
		),
		removeRequiredActionsConfig: operation(
			'authentication.removeRequiredActionsConfig',
		),
		getRequiredActionsConfigDescription: operation(
			'authentication.getRequiredActionsConfigDescription',
		),
		createRequiredActionsLowerPriority: operation(
			'authentication.createRequiredActionsLowerPriority',
		),
		createRequiredActionsRaisePriority: operation(
			'authentication.createRequiredActionsRaisePriority',
		),
		listUnregisteredRequiredActions: operation(
			'authentication.listUnregisteredRequiredActions',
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
		create: operation('clientScopes.create'),
		update: operation('clientScopes.update'),
		remove: operation('clientScopes.remove'),
		createProtocolMappersAddModels: operation(
			'clientScopes.createProtocolMappersAddModels',
		),
		listProtocolMappersModels: operation(
			'clientScopes.listProtocolMappersModels',
		),
		createProtocolMappersModels: operation(
			'clientScopes.createProtocolMappersModels',
		),
		getProtocolMappersModels: operation(
			'clientScopes.getProtocolMappersModels',
		),
		updateProtocolMappersModels: operation(
			'clientScopes.updateProtocolMappersModels',
		),
		removeProtocolMappersModels: operation(
			'clientScopes.removeProtocolMappersModels',
		),
		getProtocolMappersProtocol: operation(
			'clientScopes.getProtocolMappersProtocol',
		),
		createScopeMappingsClients: operation(
			'clientScopes.createScopeMappingsClients',
		),
		removeScopeMappingsClients: operation(
			'clientScopes.removeScopeMappingsClients',
		),
		createScopeMappingsRealm: operation(
			'clientScopes.createScopeMappingsRealm',
		),
		removeScopeMappingsRealm: operation(
			'clientScopes.removeScopeMappingsRealm',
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
		convertDescription: operation('clients.convertDescription'),
		create: operation('clients.create'),
		update: operation('clients.update'),
		remove: operation('clients.remove'),
		updateDefaultClientScopes: operation('clients.updateDefaultClientScopes'),
		removeDefaultClientScopes: operation('clients.removeDefaultClientScopes'),
		getEvaluateScopesGenerateExampleUserinfo: operation(
			'clients.getEvaluateScopesGenerateExampleUserinfo',
		),
		listEvaluateScopesProtocolMappers: operation(
			'clients.listEvaluateScopesProtocolMappers',
		),
		getManagementPermissions: operation('clients.getManagementPermissions'),
		updateManagementPermissions: operation(
			'clients.updateManagementPermissions',
		),
		createNodes: operation('clients.createNodes'),
		removeNodes: operation('clients.removeNodes'),
		getOfflineSessionCount: operation('clients.getOfflineSessionCount'),
		getOfflineSessions: operation('clients.getOfflineSessions'),
		updateOptionalClientScopes: operation('clients.updateOptionalClientScopes'),
		removeOptionalClientScopes: operation('clients.removeOptionalClientScopes'),
		createProtocolMappersAddModels: operation(
			'clients.createProtocolMappersAddModels',
		),
		listProtocolMappersModels: operation('clients.listProtocolMappersModels'),
		createProtocolMappersModels: operation(
			'clients.createProtocolMappersModels',
		),
		getProtocolMappersModels: operation('clients.getProtocolMappersModels'),
		updateProtocolMappersModels: operation(
			'clients.updateProtocolMappersModels',
		),
		removeProtocolMappersModels: operation(
			'clients.removeProtocolMappersModels',
		),
		getProtocolMappersProtocol: operation('clients.getProtocolMappersProtocol'),
		createPushRevocation: operation('clients.createPushRevocation'),
		createRoles: operation('clients.createRoles'),
		updateRoles: operation('clients.updateRoles'),
		removeRoles: operation('clients.removeRoles'),
		createRolesComposites: operation('clients.createRolesComposites'),
		removeRolesComposites: operation('clients.removeRolesComposites'),
		getRolesManagementPermissions: operation(
			'clients.getRolesManagementPermissions',
		),
		updateRolesManagementPermissions: operation(
			'clients.updateRolesManagementPermissions',
		),
		createScopeMappingsClients: operation('clients.createScopeMappingsClients'),
		removeScopeMappingsClients: operation('clients.removeScopeMappingsClients'),
		createScopeMappingsRealm: operation('clients.createScopeMappingsRealm'),
		removeScopeMappingsRealm: operation('clients.removeScopeMappingsRealm'),
		getSessionCount: operation('clients.getSessionCount'),
		getAuthzResourceServer: operation('clients.getAuthzResourceServer'),
		updateAuthzResourceServer: operation('clients.updateAuthzResourceServer'),
		createAuthzResourceServerImport: operation(
			'clients.createAuthzResourceServerImport',
		),
		getAuthzResourceServerPermission: operation(
			'clients.getAuthzResourceServerPermission',
		),
		createAuthzResourceServerPermission: operation(
			'clients.createAuthzResourceServerPermission',
		),
		createAuthzResourceServerPermissionEvaluate: operation(
			'clients.createAuthzResourceServerPermissionEvaluate',
		),
		listAuthzResourceServerPermissionProviders: operation(
			'clients.listAuthzResourceServerPermissionProviders',
		),
		getAuthzResourceServerPermissionSearch: operation(
			'clients.getAuthzResourceServerPermissionSearch',
		),
		getAuthzResourceServerPolicy: operation(
			'clients.getAuthzResourceServerPolicy',
		),
		createAuthzResourceServerPolicy: operation(
			'clients.createAuthzResourceServerPolicy',
		),
		createAuthzResourceServerPolicyEvaluate: operation(
			'clients.createAuthzResourceServerPolicyEvaluate',
		),
		listAuthzResourceServerPolicyProviders: operation(
			'clients.listAuthzResourceServerPolicyProviders',
		),
		getAuthzResourceServerPolicySearch: operation(
			'clients.getAuthzResourceServerPolicySearch',
		),
		listAuthzResourceServerResource: operation(
			'clients.listAuthzResourceServerResource',
		),
		createAuthzResourceServerResource: operation(
			'clients.createAuthzResourceServerResource',
		),
		getAuthzResourceServerResourceSearch: operation(
			'clients.getAuthzResourceServerResourceSearch',
		),
		getAuthzResourceServerResource: operation(
			'clients.getAuthzResourceServerResource',
		),
		updateAuthzResourceServerResource: operation(
			'clients.updateAuthzResourceServerResource',
		),
		removeAuthzResourceServerResource: operation(
			'clients.removeAuthzResourceServerResource',
		),
		getAuthzResourceServerResourceAttributes: operation(
			'clients.getAuthzResourceServerResourceAttributes',
		),
		getAuthzResourceServerResourcePermissions: operation(
			'clients.getAuthzResourceServerResourcePermissions',
		),
		listAuthzResourceServerResourceScopes: operation(
			'clients.listAuthzResourceServerResourceScopes',
		),
		listAuthzResourceServerScope: operation(
			'clients.listAuthzResourceServerScope',
		),
		createAuthzResourceServerScope: operation(
			'clients.createAuthzResourceServerScope',
		),
		getAuthzResourceServerScopeSearch: operation(
			'clients.getAuthzResourceServerScopeSearch',
		),
		getAuthzResourceServerScope: operation(
			'clients.getAuthzResourceServerScope',
		),
		updateAuthzResourceServerScope: operation(
			'clients.updateAuthzResourceServerScope',
		),
		removeAuthzResourceServerScope: operation(
			'clients.removeAuthzResourceServerScope',
		),
		getAuthzResourceServerScopePermissions: operation(
			'clients.getAuthzResourceServerScopePermissions',
		),
		listAuthzResourceServerScopeResources: operation(
			'clients.listAuthzResourceServerScopeResources',
		),
		getAuthzResourceServerSettings: operation(
			'clients.getAuthzResourceServerSettings',
		),
	},
	defaultGroups: {
		list: operation('defaultGroups.list'),
		update: operation('defaultGroups.update'),
		remove: operation('defaultGroups.remove'),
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
		create: operation('groups.create'),
		getCount: operation('groups.getCount'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		createChildren: operation('groups.createChildren'),
		getManagementPermissions: operation('groups.getManagementPermissions'),
		updateManagementPermissions: operation(
			'groups.updateManagementPermissions',
		),
		createRoleMappingsClients: operation('groups.createRoleMappingsClients'),
		removeRoleMappingsClients: operation('groups.removeRoleMappingsClients'),
		createRoleMappingsRealm: operation('groups.createRoleMappingsRealm'),
		removeRoleMappingsRealm: operation('groups.removeRoleMappingsRealm'),
	},
	organizations: {
		list: operation('organizations.list'),
		listCount: operation('organizations.listCount'),
		listMembersOrganizations: operation(
			'organizations.listMembersOrganizations',
		),
		get: operation('organizations.get'),
		listGroups: operation('organizations.listGroups'),
		getGroupByPath: operation('organizations.getGroupByPath'),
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
		create: operation('organizations.create'),
		update: operation('organizations.update'),
		remove: operation('organizations.remove'),
		createGroups: operation('organizations.createGroups'),
		updateGroups: operation('organizations.updateGroups'),
		removeGroups: operation('organizations.removeGroups'),
		createGroupsChildren: operation('organizations.createGroupsChildren'),
		updateGroupsMembers: operation('organizations.updateGroupsMembers'),
		removeGroupsMembers: operation('organizations.removeGroupsMembers'),
		createGroupsRoleMappingsClients: operation(
			'organizations.createGroupsRoleMappingsClients',
		),
		removeGroupsRoleMappingsClients: operation(
			'organizations.removeGroupsRoleMappingsClients',
		),
		createGroupsRoleMappingsRealm: operation(
			'organizations.createGroupsRoleMappingsRealm',
		),
		removeGroupsRoleMappingsRealm: operation(
			'organizations.removeGroupsRoleMappingsRealm',
		),
		listIdentityProviders: operation('organizations.listIdentityProviders'),
		createIdentityProviders: operation('organizations.createIdentityProviders'),
		getIdentityProviders: operation('organizations.getIdentityProviders'),
		updateIdentityProviders: operation('organizations.updateIdentityProviders'),
		removeIdentityProviders: operation('organizations.removeIdentityProviders'),
		getIdentityProvidersGroups: operation(
			'organizations.getIdentityProvidersGroups',
		),
		removeInvitations: operation('organizations.removeInvitations'),
		createInvitationsResend: operation('organizations.createInvitationsResend'),
		createMembers: operation('organizations.createMembers'),
		createMembersInviteExistingUser: operation(
			'organizations.createMembersInviteExistingUser',
		),
		createMembersInviteUser: operation('organizations.createMembersInviteUser'),
		removeMembers: operation('organizations.removeMembers'),
		updateMembersMembershipType: operation(
			'organizations.updateMembersMembershipType',
		),
		getMembersOrganizations: operation('organizations.getMembersOrganizations'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		listComposites: operation('roles.listComposites'),
		getCompositesClients: operation('roles.getCompositesClients'),
		listCompositesRealm: operation('roles.listCompositesRealm'),
		listGroups: operation('roles.listGroups'),
		listUsers: operation('roles.listUsers'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		remove: operation('roles.remove'),
		createComposites: operation('roles.createComposites'),
		removeComposites: operation('roles.removeComposites'),
		getManagementPermissions: operation('roles.getManagementPermissions'),
		updateManagementPermissions: operation('roles.updateManagementPermissions'),
	},
	rolesById: {
		get: operation('rolesById.get'),
		listComposites: operation('rolesById.listComposites'),
		getCompositesClients: operation('rolesById.getCompositesClients'),
		listCompositesRealm: operation('rolesById.listCompositesRealm'),
		updateRoles: operation('rolesById.updateRoles'),
		removeRoles: operation('rolesById.removeRoles'),
		createComposites: operation('rolesById.createComposites'),
		removeComposites: operation('rolesById.removeComposites'),
		getManagementPermissions: operation('rolesById.getManagementPermissions'),
		updateManagementPermissions: operation(
			'rolesById.updateManagementPermissions',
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
		create: operation('users.create'),
		getProfile: operation('users.getProfile'),
		updateProfile: operation('users.updateProfile'),
		getProfileMetadata: operation('users.getProfileMetadata'),
		update: operation('users.update'),
		remove: operation('users.remove'),
		getConfiguredUserStorageCredentialTypes: operation(
			'users.getConfiguredUserStorageCredentialTypes',
		),
		getConsents: operation('users.getConsents'),
		removeConsents: operation('users.removeConsents'),
		updateDisableCredentialTypes: operation(
			'users.updateDisableCredentialTypes',
		),
		updateExecuteActionsEmail: operation('users.updateExecuteActionsEmail'),
		getFederatedIdentity: operation('users.getFederatedIdentity'),
		createFederatedIdentity: operation('users.createFederatedIdentity'),
		removeFederatedIdentity: operation('users.removeFederatedIdentity'),
		getGroupsCount: operation('users.getGroupsCount'),
		updateGroups: operation('users.updateGroups'),
		removeGroups: operation('users.removeGroups'),
		getOfflineSessions: operation('users.getOfflineSessions'),
		createRoleMappingsClients: operation('users.createRoleMappingsClients'),
		removeRoleMappingsClients: operation('users.removeRoleMappingsClients'),
		createRoleMappingsRealm: operation('users.createRoleMappingsRealm'),
		removeRoleMappingsRealm: operation('users.removeRoleMappingsRealm'),
		updateSendVerifyEmail: operation('users.updateSendVerifyEmail'),
		getUnmanagedAttributes: operation('users.getUnmanagedAttributes'),
		resetPassword: operation('users.resetPassword'),
		listCredentials: operation('users.listCredentials'),
		deleteCredential: operation('users.deleteCredential'),
	},
	sessions: {
		remove: operation('sessions.remove'),
		logoutAll: operation('sessions.logoutAll'),
	},
	adminEvents: {
		list: operation('adminEvents.list'),
		remove: operation('adminEvents.remove'),
	},
	attackDetection: {
		clearAllFailures: operation('attackDetection.clearAllFailures'),
		getFailures: operation('attackDetection.getFailures'),
		clearFailures: operation('attackDetection.clearFailures'),
	},
	clientPolicies: {
		getPolicies: operation('clientPolicies.getPolicies'),
		updatePolicies: operation('clientPolicies.updatePolicies'),
		getProfiles: operation('clientPolicies.getProfiles'),
		updateProfiles: operation('clientPolicies.updateProfiles'),
	},
	clientRegistrationPolicy: {
		listProviders: operation('clientRegistrationPolicy.listProviders'),
	},
	clientSessionStats: { list: operation('clientSessionStats.list') },
	clientTypes: {
		get: operation('clientTypes.get'),
		update: operation('clientTypes.update'),
	},
	components: {
		list: operation('components.list'),
		create: operation('components.create'),
		get: operation('components.get'),
		update: operation('components.update'),
		remove: operation('components.remove'),
		getSubComponentTypes: operation('components.getSubComponentTypes'),
	},
	credentialRegistrators: { list: operation('credentialRegistrators.list') },
	defaultDefaultClientScopes: {
		list: operation('defaultDefaultClientScopes.list'),
		update: operation('defaultDefaultClientScopes.update'),
		remove: operation('defaultDefaultClientScopes.remove'),
	},
	defaultOptionalClientScopes: {
		list: operation('defaultOptionalClientScopes.list'),
		update: operation('defaultOptionalClientScopes.update'),
		remove: operation('defaultOptionalClientScopes.remove'),
	},
	events: {
		list: operation('events.list'),
		remove: operation('events.remove'),
		getConfig: operation('events.getConfig'),
		updateConfig: operation('events.updateConfig'),
	},
	groupByPath: { get: operation('groupByPath.get') },
	identityProviders: {
		listInstances: operation('identityProviders.listInstances'),
		createInstances: operation('identityProviders.createInstances'),
		getInstances: operation('identityProviders.getInstances'),
		updateInstances: operation('identityProviders.updateInstances'),
		removeInstances: operation('identityProviders.removeInstances'),
		getInstancesExport: operation('identityProviders.getInstancesExport'),
		getInstancesManagementPermissions: operation(
			'identityProviders.getInstancesManagementPermissions',
		),
		updateInstancesManagementPermissions: operation(
			'identityProviders.updateInstancesManagementPermissions',
		),
		getInstancesMapperTypes: operation(
			'identityProviders.getInstancesMapperTypes',
		),
		listInstancesMappers: operation('identityProviders.listInstancesMappers'),
		createInstancesMappers: operation(
			'identityProviders.createInstancesMappers',
		),
		getInstancesMappers: operation('identityProviders.getInstancesMappers'),
		updateInstancesMappers: operation(
			'identityProviders.updateInstancesMappers',
		),
		removeInstancesMappers: operation(
			'identityProviders.removeInstancesMappers',
		),
		getInstancesReloadKeys: operation(
			'identityProviders.getInstancesReloadKeys',
		),
		getProviders: operation('identityProviders.getProviders'),
		createUploadCertificate: operation(
			'identityProviders.createUploadCertificate',
		),
	},
	localization: {
		listLocales: operation('localization.listLocales'),
		getLocale: operation('localization.getLocale'),
		create: operation('localization.create'),
		deleteLocale: operation('localization.deleteLocale'),
		getTranslation: operation('localization.getTranslation'),
		update: operation('localization.update'),
		deleteTranslation: operation('localization.deleteTranslation'),
	},
	partialImport: { create: operation('partialImport.create') },
	pushRevocation: { create: operation('pushRevocation.create') },
	usersManagementPermissions: {
		get: operation('usersManagementPermissions.get'),
		update: operation('usersManagementPermissions.update'),
	},
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		migrate: operation('workflows.migrate'),
		getScheduled: operation('workflows.getScheduled'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		remove: operation('workflows.remove'),
		createActivate: operation('workflows.createActivate'),
		createDeactivate: operation('workflows.createDeactivate'),
	},
};
