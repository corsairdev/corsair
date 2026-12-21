# @corsair-dev/keycloak

Manage Keycloak realms, clients, roles, groups, organizations, users and sessions with a service account.

Install with `pnpm add corsair @corsair-dev/keycloak zod`.

Use Keycloak 26.8.3 or later. Create a confidential client with service accounts enabled. Assign the minimum realm-management roles needed for each read. Enter the server URL, authentication realm, client ID and client secret.

```ts
import { createCorsair } from 'corsair/core';
import { keycloak } from '@corsair-dev/keycloak';

const app = createCorsair({
  plugins: [keycloak({
    key: process.env.KEYCLOAK_API_KEY,
    clientId: process.env.KEYCLOAK_CLIENT_ID,
    realm: process.env.KEYCLOAK_REALM,
    baseUrl: process.env.KEYCLOAK_BASE_URL,
  })],
});
const result = await app.keycloak.api.realms.list({"briefRepresentation": true});
```

Use HTTPS or loopback HTTP. The authentication realm controls the token issuer. The realm in an operation selects the resource. Pass the realm name and the internal client or user ID where the route calls for it. Use first and max on paginated lists. Logout operations require manage-users and terminate active access.

[API reference](https://www.keycloak.org/docs-api/latest/rest-api/index.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `realms.list` | read | List accessible realms. |
| `realms.get` | read | Get the top-level representation of the realm It will not include nested information like User and Client representations. |
| `authentication.listFlows` | read | Get authentication flows Returns a stream of authentication flows. |
| `authentication.listFlowsExecutions` | read | Get authentication executions for a flow. |
| `authentication.getFlows` | read | Get authentication flow for id. |
| `clientScopes.list` | read | Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm. |
| `clientScopes.get` | read | Get representation of the client scope. |
| `clientScopes.getScopeMappingsClients` | read | Get the roles associated with a client's scope Returns roles for the client. |
| `clientScopes.listScopeMappingsClientsAvailable` | read | The available client-level roles Returns the roles for the client that can be associated with the client's scope. |
| `clientScopes.listScopeMappingsClientsComposite` | read | Get effective client roles Returns the roles for the client that are associated with the client's scope. |
| `clientScopes.listScopeMappingsRealm` | read | Get realm-level roles associated with the client's scope. |
| `clientScopes.listScopeMappingsRealmAvailable` | read | Get realm-level roles that are available to attach to this client's scope. |
| `clientScopes.listScopeMappingsRealmComposite` | read | List scope mappings realm composite in clientScopes. |
| `clients.list` | read | Get clients belonging to the realm. |
| `clients.get` | read | Get representation of the client. |
| `clients.listDefaultClientScopes` | read | Get default client scopes.  Only name and ids are returned. |
| `clients.listEvaluateScopesGenerateExampleSamlResponse` | read | Create JSON with an example SAML response as payload. |
| `clients.listEvaluateScopesScopeMappingsGranted` | read | Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him. |
| `clients.listEvaluateScopesScopeMappingsNotGranted` | read | Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him. |
| `clients.listOptionalClientScopes` | read | Get optional client scopes.  Only name and ids are returned. |
| `clients.listRoles` | read | Get all roles for the realm or client. |
| `clients.getRoles` | read | Get a role by name. |
| `clients.listRolesComposites` | read | Get composites of the role. |
| `clients.getRolesCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `clients.listRolesCompositesRealm` | read | Get realm-level roles of the role's composite. |
| `clients.listRolesGroups` | read | Returns a stream of groups that have the specified role name. |
| `clients.listRolesUsers` | read | Returns a stream of users that have the specified role name. |
| `clients.getScopeMappingsClients` | read | Get the roles associated with a client's scope Returns roles for the client. |
| `clients.listScopeMappingsClientsAvailable` | read | The available client-level roles Returns the roles for the client that can be associated with the client's scope. |
| `clients.listScopeMappingsClientsComposite` | read | Get effective client roles Returns the roles for the client that are associated with the client's scope. |
| `clients.listScopeMappingsRealm` | read | Get realm-level roles associated with the client's scope. |
| `clients.listScopeMappingsRealmAvailable` | read | Get realm-level roles that are available to attach to this client's scope. |
| `clients.listScopeMappingsRealmComposite` | read | List scope mappings realm composite in clients. |
| `clients.listServiceAccountUser` | read | Get a user dedicated to the service account. |
| `clients.listTestNodesAvailable` | read | Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes. |
| `clients.listUserSessions` | read | Get user sessions for client. Returns a list of user sessions associated with this client. |
| `defaultGroups.list` | read | Get group hierarchy.  Only name and ids are returned. |
| `groups.list` | read | List in groups. |
| `groups.get` | read | Get. |
| `groups.listChildren` | read | Return a paginated list of subgroups that have a parent group corresponding to the group on the URL. |
| `groups.listMembers` | read | Get users Returns a stream of users, filtered according to query parameters. |
| `groups.listRoleMappings` | read | Get role mappings. |
| `groups.getRoleMappingsClients` | read | Get client-level role mappings for the user or group, and the app. |
| `groups.listRoleMappingsClientsAvailable` | read | Get available client-level roles that can be mapped to the user or group. |
| `groups.listRoleMappingsClientsComposite` | read | Get effective client-level role mappings This recurses any composite roles. |
| `groups.listRoleMappingsRealm` | read | Get realm-level role mappings. |
| `groups.listRoleMappingsRealmAvailable` | read | Get realm-level roles that can be mapped. |
| `groups.listRoleMappingsRealmComposite` | read | Get effective realm-level role mappings This will recurse all composite roles to get the result. |
| `organizations.list` | read | Returns a paginated list of organizations filtered according to the specified parameters. |
| `organizations.listCount` | read | Returns the organizations counts. |
| `organizations.listMembersOrganizations` | read | Returns the organizations associated with the user that has the specified id. |
| `organizations.get` | read | Returns the organization representation. |
| `organizations.listGroups` | read | Get organization groups. |
| `organizations.getGroupsGroupByPath` | read | Get organization group by path. |
| `organizations.getGroups` | read | Get organization group representation. |
| `organizations.listGroupsChildren` | read | Get subgroups of this organization group. |
| `organizations.listGroupsMembers` | read | Get members of this organization group. |
| `organizations.listGroupsRoleMappings` | read | Get role mappings. |
| `organizations.getGroupsRoleMappingsClients` | read | Get client-level role mappings for the user or group, and the app. |
| `organizations.listGroupsRoleMappingsClientsAvailable` | read | Get available client-level roles that can be mapped to the user or group. |
| `organizations.listGroupsRoleMappingsClientsComposite` | read | Get effective client-level role mappings This recurses any composite roles. |
| `organizations.listGroupsRoleMappingsRealm` | read | Get realm-level role mappings. |
| `organizations.listGroupsRoleMappingsRealmAvailable` | read | Get realm-level roles that can be mapped. |
| `organizations.listGroupsRoleMappingsRealmComposite` | read | Get effective realm-level role mappings This will recurse all composite roles to get the result. |
| `organizations.listInvitations` | read | Get invitations for the organization. |
| `organizations.getInvitations` | read | Get invitation by ID. |
| `organizations.listMembers` | read | Returns a paginated list of organization members filtered according to the specified parameters. |
| `organizations.listMembersCount` | read | Returns number of members in the organization. |
| `organizations.getMembers` | read | Returns the member of the organization with the specified id. |
| `organizations.listMembersGroups` | read | Returns the organization group memberships for a member with the specified id. |
| `roles.list` | read | Get all roles for the realm or client. |
| `rolesById.get` | read | Get a specific role's representation. |
| `rolesById.listComposites` | read | Get role's children Returns a set of role's children provided the role is a composite. |
| `rolesById.getCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `rolesById.listCompositesRealm` | read | Get realm-level roles that are in the role's composite. |
| `roles.get` | read | Get a role by name. |
| `roles.listComposites` | read | Get composites of the role. |
| `roles.getCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `roles.listCompositesRealm` | read | Get realm-level roles of the role's composite. |
| `roles.listGroups` | read | Returns a stream of groups that have the specified role name. |
| `roles.listUsers` | read | Returns a stream of users that have the specified role name. |
| `users.list` | read | Get users Returns a stream of users, filtered according to query parameters. |
| `users.listCount` | read | Returns the number of users that match the given criteria. |
| `users.get` | read | Get representation of the user. |
| `users.listGroups` | read | List groups. |
| `users.listRoleMappings` | read | Get role mappings. |
| `users.getRoleMappingsClients` | read | Get client-level role mappings for the user or group, and the app. |
| `users.listRoleMappingsClientsAvailable` | read | Get available client-level roles that can be mapped to the user or group. |
| `users.listRoleMappingsClientsComposite` | read | Get effective client-level role mappings This recurses any composite roles. |
| `users.listRoleMappingsRealm` | read | Get realm-level role mappings. |
| `users.listRoleMappingsRealmAvailable` | read | Get realm-level roles that can be mapped. |
| `users.listRoleMappingsRealmComposite` | read | Get effective realm-level role mappings This will recurse all composite roles to get the result. |
| `users.listSessions` | read | Get sessions associated with the user. |
| `users.logout` | destructive | End all sessions for a user. |
| `sessions.remove` | destructive | Delete one session. |
| `realms.create` | destructive | Import a realm. Imports a realm from a full representation of that realm. |
| `realms.update` | destructive | Update the top-level information of the realm Any user, roles or client information in the representation will be ignored. |
| `realms.remove` | destructive | Delete the realm. |
| `adminEvents.getAdminEvents` | read | Get admin events Returns all admin events, or filters events based on URL query parameters listed here. |
| `adminEvents.removeAdminEvents` | destructive | Delete all admin events. |
| `attackDetection.removeAttackDetectionBruteForceUsers` | destructive | Clear any user login failures for all users This can release temporary disabled users. |
| `attackDetection.getAttackDetectionBruteForceUsers` | read | Get status of a username in brute force detection. |
| `attackDetection.removeAttackDetectionBruteForceUsers2` | destructive | Clear any user login failures for the user This can release temporary disabled user. |
| `authentication.getAuthenticationAuthenticatorProviders` | read | Get authenticator providers Returns a stream of authenticator providers. |
| `authentication.getAuthenticationClientAuthenticatorProviders` | read | Get client authenticator providers Returns a stream of client authenticator providers. |
| `authentication.getAuthenticationConfigDescription` | read | Get authenticator provider's configuration description. |
| `authentication.getAuthenticationConfig` | read | Get authenticator configuration. |
| `authentication.updateAuthenticationConfig` | destructive | Update authenticator configuration. |
| `authentication.removeAuthenticationConfig` | destructive | Delete authenticator configuration. |
| `authentication.createAuthenticationExecutions` | destructive | Add new authentication execution. |
| `authentication.getAuthenticationExecutions` | read | Get Single Execution. |
| `authentication.removeAuthenticationExecutions` | destructive | Delete execution. |
| `authentication.createAuthenticationExecutionsConfig` | destructive | Update execution with new configuration. |
| `authentication.createAuthenticationExecutionsLowerPriority` | destructive | Lower execution's priority. |
| `authentication.createAuthenticationExecutionsRaisePriority` | destructive | Raise execution's priority. |
| `authentication.createAuthenticationFlows` | destructive | Create a new authentication flow. |
| `authentication.createAuthenticationFlowsCopy` | destructive | Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object. |
| `authentication.updateAuthenticationFlowsExecutions` | destructive | Update authentication executions of a Flow. |
| `authentication.createAuthenticationFlowsExecutionsExecution` | destructive | Add new authentication execution to a flow. |
| `authentication.createAuthenticationFlowsExecutionsFlow` | destructive | Add new flow with new execution to existing flow. |
| `authentication.updateAuthenticationFlows` | destructive | Update an authentication flow. |
| `authentication.removeAuthenticationFlows` | destructive | Delete an authentication flow. |
| `authentication.getAuthenticationFormActionProviders` | read | Get form action providers Returns a stream of form action providers. |
| `authentication.getAuthenticationFormProviders` | read | Get form providers Returns a stream of form providers. |
| `authentication.getAuthenticationPerClientConfigDescription` | read | Get configuration descriptions for all clients. |
| `authentication.createAuthenticationRegisterRequiredAction` | destructive | Register a new required actions. |
| `authentication.getAuthenticationRequiredActions` | read | Get required actions Returns a stream of required actions. |
| `authentication.getAuthenticationRequiredActions2` | read | Get required action for alias. |
| `authentication.updateAuthenticationRequiredActions` | destructive | Update required action. |
| `authentication.removeAuthenticationRequiredActions` | destructive | Delete required action. |
| `authentication.getAuthenticationRequiredActionsConfig` | read | Get RequiredAction configuration. |
| `authentication.updateAuthenticationRequiredActionsConfig` | destructive | Update RequiredAction configuration. |
| `authentication.removeAuthenticationRequiredActionsConfig` | destructive | Delete RequiredAction configuration. |
| `authentication.getAuthenticationRequiredActionsConfigDescription` | read | Get RequiredAction provider configuration description. |
| `authentication.createAuthenticationRequiredActionsLowerPriority` | destructive | Lower required action's priority. |
| `authentication.createAuthenticationRequiredActionsRaisePriority` | destructive | Raise required action's priority. |
| `authentication.getAuthenticationUnregisteredRequiredActions` | read | Get unregistered required actions Returns a stream of unregistered required actions. |
| `clientDescriptionConverter.createClientDescriptionConverter` | destructive | Base path for importing clients under this realm. |
| `clientPolicies.getClientPoliciesPolicies` | read | Get client policies policies. |
| `clientPolicies.updateClientPoliciesPolicies` | destructive | Update client policies policies. |
| `clientPolicies.getClientPoliciesProfiles` | read | Get client policies profiles. |
| `clientPolicies.updateClientPoliciesProfiles` | destructive | Update client policies profiles. |
| `clientRegistrationPolicy.getClientRegistrationPolicyProviders` | read | Base path for retrieve providers with the configProperties properly filled. |
| `clientScopes.createClientScopes` | destructive | Create a new client scope Client Scope’s name must be unique!. |
| `clientScopes.updateClientScopes` | destructive | Update the client scope. |
| `clientScopes.removeClientScopes` | destructive | Delete the client scope. |
| `clientScopes.createClientScopesProtocolMappersAddModels` | destructive | Create multiple mappers. |
| `clientScopes.getClientScopesProtocolMappersModels` | read | Get mappers. |
| `clientScopes.createClientScopesProtocolMappersModels` | destructive | Create a mapper. |
| `clientScopes.getClientScopesProtocolMappersModels2` | read | Get mapper by id. |
| `clientScopes.updateClientScopesProtocolMappersModels` | destructive | Update the mapper. |
| `clientScopes.removeClientScopesProtocolMappersModels` | destructive | Delete the mapper. |
| `clientScopes.getClientScopesProtocolMappersProtocol` | read | Get mappers by name for a specific protocol. |
| `clientScopes.createClientScopesScopeMappingsClients` | destructive | Add client-level roles to the client's scope. |
| `clientScopes.removeClientScopesScopeMappingsClients` | destructive | Remove client-level roles from the client's scope. |
| `clientScopes.createClientScopesScopeMappingsRealm` | destructive | Add a set of realm-level roles to the client's scope. |
| `clientScopes.removeClientScopesScopeMappingsRealm` | destructive | Remove a set of realm-level roles from the client's scope. |
| `clientSessionStats.getClientSessionStats` | read | Get client session stats Returns a JSON map. |
| `clientTypes.getClientTypes` | read | List all client types available in the current realm. |
| `clientTypes.updateClientTypes` | destructive | Update a client type. |
| `clients.createClients` | destructive | Create a new client Client’s client_id must be unique!. |
| `clients.updateClients` | destructive | Update the client. |
| `clients.removeClients` | destructive | Delete the client. |
| `clients.updateClientsDefaultClientScopes` | destructive | Update clients default client scopes. |
| `clients.removeClientsDefaultClientScopes` | destructive | Remove clients default client scopes. |
| `clients.getClientsEvaluateScopesGenerateExampleUserinfo` | read | Create JSON with payload of example user info. |
| `clients.getClientsEvaluateScopesProtocolMappers` | read | Return list of all protocol mappers, which will be used when generating tokens issued for particular client. |
| `clients.getClientsManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `clients.updateClientsManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `clients.createClientsNodes` | destructive | Create clients nodes for clients. |
| `clients.removeClientsNodes` | destructive | Unregister a cluster node from the client. |
| `clients.getClientsOfflineSessionCount` | read | Get clients offline session count for clients. |
| `clients.getClientsOfflineSessions` | read | Get offline sessions for client. Returns a list of offline user sessions associated with this client. |
| `clients.updateClientsOptionalClientScopes` | destructive | Update clients optional client scopes. |
| `clients.removeClientsOptionalClientScopes` | destructive | Remove clients optional client scopes. |
| `clients.createClientsProtocolMappersAddModels` | destructive | Create multiple mappers. |
| `clients.getClientsProtocolMappersModels` | read | Get mappers. |
| `clients.createClientsProtocolMappersModels` | destructive | Create a mapper. |
| `clients.getClientsProtocolMappersModels2` | read | Get mapper by id. |
| `clients.updateClientsProtocolMappersModels` | destructive | Update the mapper. |
| `clients.removeClientsProtocolMappersModels` | destructive | Delete the mapper. |
| `clients.getClientsProtocolMappersProtocol` | read | Get mappers by name for a specific protocol. |
| `clients.createClientsPushRevocation` | destructive | Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it. |
| `clients.createClientsRoles` | destructive | Create a new role for the realm or client. |
| `clients.updateClientsRoles` | destructive | Update a role by name. |
| `clients.removeClientsRoles` | destructive | Delete a role by name. |
| `clients.createClientsRolesComposites` | destructive | Add a composite to the role. |
| `clients.removeClientsRolesComposites` | destructive | Remove roles from the role's composite. |
| `clients.getClientsRolesManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `clients.updateClientsRolesManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `clients.createClientsScopeMappingsClients` | destructive | Add client-level roles to the client's scope. |
| `clients.removeClientsScopeMappingsClients` | destructive | Remove client-level roles from the client's scope. |
| `clients.createClientsScopeMappingsRealm` | destructive | Add a set of realm-level roles to the client's scope. |
| `clients.removeClientsScopeMappingsRealm` | destructive | Remove a set of realm-level roles from the client's scope. |
| `clients.getClientsSessionCount` | read | Get clients session count for clients. |
| `components.getComponents` | read | Get components. |
| `components.createComponents` | destructive | Create components. |
| `components.getComponents2` | read | Get components. |
| `components.updateComponents` | destructive | Update components. |
| `components.removeComponents` | destructive | Remove components. |
| `components.getComponentsSubComponentTypes` | read | List of subcomponent types that are available to configure for a particular parent component. |
| `credentialRegistrators.getCredentialRegistrators` | read | Get credential registrators. |
| `defaultDefaultClientScopes.getDefaultDefaultClientScopes` | read | Get realm default client scopes. Only name and ids are returned. |
| `defaultDefaultClientScopes.updateDefaultDefaultClientScopes` | destructive | Update default default client scopes. |
| `defaultDefaultClientScopes.removeDefaultDefaultClientScopes` | destructive | Remove default default client scopes. |
| `defaultGroups.updateDefaultGroups` | destructive | Update default groups. |
| `defaultGroups.removeDefaultGroups` | destructive | Remove default groups. |
| `defaultOptionalClientScopes.getDefaultOptionalClientScopes` | read | Get realm optional client scopes. Only name and ids are returned. |
| `defaultOptionalClientScopes.updateDefaultOptionalClientScopes` | destructive | Update default optional client scopes. |
| `defaultOptionalClientScopes.removeDefaultOptionalClientScopes` | destructive | Remove default optional client scopes. |
| `events.getEvents` | read | Get events Returns all events, or filters them based on URL query parameters listed here. |
| `events.removeEvents` | destructive | Delete all events. |
| `events.getEventsConfig` | read | Get the events provider configuration Returns JSON object with events provider configuration. |
| `events.updateEventsConfig` | destructive | Update the events provider Change the events provider and/or its configuration. |
| `groupByPath.getGroupByPath` | read | Get group by path. |
| `groups.createGroups` | destructive | create or add a top level realm groupSet or create child. |
| `groups.getGroupsCount` | read | Returns the groups counts. |
| `groups.updateGroups` | destructive | Update group, ignores subgroups. |
| `groups.removeGroups` | destructive | Remove groups. |
| `groups.createGroupsChildren` | destructive | Set or create child. |
| `groups.getGroupsManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `groups.updateGroupsManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `groups.createGroupsRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `groups.removeGroupsRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `groups.createGroupsRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `groups.removeGroupsRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `identityProvider.getIdentityProviderInstances` | read | List identity providers. |
| `identityProvider.createIdentityProviderInstances` | destructive | Create a new identity provider. |
| `identityProvider.getIdentityProviderInstances2` | read | Get the identity provider. |
| `identityProvider.updateIdentityProviderInstances` | destructive | Update the identity provider. |
| `identityProvider.removeIdentityProviderInstances` | destructive | Delete the identity provider. |
| `identityProvider.getIdentityProviderInstancesExport` | read | Export public broker configuration for identity provider. |
| `identityProvider.getIdentityProviderInstancesManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `identityProvider.updateIdentityProviderInstancesManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `identityProvider.getIdentityProviderInstancesMapperTypes` | read | Get mapper types for identity provider. |
| `identityProvider.getIdentityProviderInstancesMappers` | read | Get mappers for identity provider. |
| `identityProvider.createIdentityProviderInstancesMappers` | destructive | Add a mapper to identity provider. |
| `identityProvider.getIdentityProviderInstancesMappers2` | read | Get mapper by id for the identity provider. |
| `identityProvider.updateIdentityProviderInstancesMappers` | destructive | Update a mapper for the identity provider. |
| `identityProvider.removeIdentityProviderInstancesMappers` | destructive | Delete a mapper for the identity provider. |
| `identityProvider.getIdentityProviderInstancesReloadKeys` | read | Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not. |
| `identityProvider.getIdentityProviderProviders` | read | Get the identity provider factory for that provider id. |
| `identityProvider.createIdentityProviderUploadCertificate` | destructive | Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation. |
| `localization.getLocalization` | read | Get localization. |
| `localization.getLocalization2` | read | Get localization. |
| `localization.createLocalization` | destructive | Import localization from uploaded JSON file. |
| `localization.removeLocalization` | destructive | Remove localization. |
| `localization.getLocalization3` | read | Get localization. |
| `localization.updateLocalization` | destructive | Update localization. |
| `localization.removeLocalization2` | destructive | Remove localization. |
| `logoutAll.createLogoutAll` | destructive | Removes all user sessions. |
| `organizations.createOrganizations` | destructive | Creates a new organization. |
| `organizations.updateOrganizations` | destructive | Updates the organization. |
| `organizations.removeOrganizations` | destructive | Deletes the organization. |
| `organizations.createOrganizationsGroups` | destructive | Creates a new top-level group or moves an existing group to top-level. |
| `organizations.updateOrganizationsGroups` | destructive | Update organization group. |
| `organizations.removeOrganizationsGroups` | destructive | Delete the organization group. |
| `organizations.createOrganizationsGroupsChildren` | destructive | Create or move a subgroup. |
| `organizations.updateOrganizationsGroupsMembers` | destructive | Add a user to this organization group. |
| `organizations.removeOrganizationsGroupsMembers` | destructive | Remove a user from this organization group. |
| `organizations.createOrganizationsGroupsRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `organizations.removeOrganizationsGroupsRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `organizations.createOrganizationsGroupsRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `organizations.removeOrganizationsGroupsRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `organizations.getOrganizationsIdentityProviders` | read | Returns all identity providers associated with the organization. |
| `organizations.createOrganizationsIdentityProviders` | destructive | Adds the identity provider with the specified id to the organization. |
| `organizations.getOrganizationsIdentityProviders2` | read | Returns the identity provider associated with the organization that has the specified alias. |
| `organizations.updateOrganizationsIdentityProviders` | destructive | Updates the per-association config for the identity provider linked to the organization. |
| `organizations.removeOrganizationsIdentityProviders` | destructive | Removes the identity provider with the specified alias from the organization. |
| `organizations.getOrganizationsIdentityProvidersGroups` | read | Returns organization groups for the identity provider. |
| `organizations.removeOrganizationsInvitations` | destructive | Delete an invitation. |
| `organizations.createOrganizationsInvitationsResend` | destructive | Resend an invitation. |
| `organizations.createOrganizationsMembers` | destructive | Adds the user with the specified id as a member of the organization. |
| `organizations.createOrganizationsMembersInviteExistingUser` | destructive | Invites an existing user to the organization, using the specified user id. |
| `organizations.createOrganizationsMembersInviteUser` | destructive | Invites an existing user or sends a registration link to a new user, based on the provided e-mail address. |
| `organizations.removeOrganizationsMembers` | destructive | Removes the user with the specified id from the organization. |
| `organizations.updateOrganizationsMembersMembershipType` | destructive | Updates the membership type of the member with the specified id. |
| `organizations.getOrganizationsMembersOrganizations` | read | Returns the organizations associated with the user that has the specified id. |
| `partialImport.createPartialImport` | destructive | Partial import from a JSON file to an existing realm. |
| `pushRevocation.createPushRevocation` | destructive | Push the realm's revocation policy to any client that has an admin url associated with it. |
| `roles.createRoles` | destructive | Create a new role for the realm or client. |
| `rolesById.updateRolesById` | destructive | Update the role. |
| `rolesById.removeRolesById` | destructive | Delete the role. |
| `rolesById.createRolesByIdComposites` | destructive | Make the role a composite role by associating some child roles. |
| `rolesById.removeRolesByIdComposites` | destructive | Remove a set of roles from the role's composite. |
| `rolesById.getRolesByIdManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `rolesById.updateRolesByIdManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `roles.updateRoles` | destructive | Update a role by name. |
| `roles.removeRoles` | destructive | Delete a role by name. |
| `roles.createRolesComposites` | destructive | Add a composite to the role. |
| `roles.removeRolesComposites` | destructive | Remove roles from the role's composite. |
| `roles.getRolesManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `roles.updateRolesManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `users.createUsers` | destructive | Create a new user Username must be unique. |
| `usersManagementPermissions.getUsersManagementPermissions` | read | Get users management permissions. |
| `usersManagementPermissions.updateUsersManagementPermissions` | destructive | Update users management permissions. |
| `users.getUsersProfile` | read | Get the configuration for the user profile. |
| `users.updateUsersProfile` | destructive | Set the configuration for the user profile. |
| `users.getUsersProfileMetadata` | read | Get the UserProfileMetadata from the configuration. |
| `users.updateUsers` | destructive | Update the user. |
| `users.removeUsers` | destructive | Delete the user. |
| `users.getUsersConfiguredUserStorageCredentialTypes` | read | Return credential types, which are provided by the user storage where user is stored. |
| `users.getUsersConsents` | read | Get consents granted by the user. |
| `users.removeUsersConsents` | destructive | Revoke consent and offline tokens for particular client from user. |
| `users.updateUsersDisableCredentialTypes` | destructive | Disable all credentials for a user of a specific type. |
| `users.updateUsersExecuteActionsEmail` | destructive | Send an email to the user with a link they can click to execute particular actions. |
| `users.getUsersFederatedIdentity` | read | Get social logins associated with the user. |
| `users.createUsersFederatedIdentity` | destructive | Add a social login provider to the user. |
| `users.removeUsersFederatedIdentity` | destructive | Remove a social login provider from user. |
| `users.getUsersGroupsCount` | read | Get users groups count. |
| `users.updateUsersGroups` | destructive | Update users groups. |
| `users.removeUsersGroups` | destructive | Remove users groups. |
| `users.getUsersOfflineSessions` | read | Get offline sessions associated with the user and client. |
| `users.createUsersRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `users.removeUsersRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `users.createUsersRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `users.removeUsersRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `users.updateUsersSendVerifyEmail` | destructive | Send an email-verification email to the user An email contains a link the user can click to verify their email address. |
| `users.getUsersUnmanagedAttributes` | read | Get users unmanaged attributes. |
| `workflows.getWorkflows` | read | List workflows. |
| `workflows.createWorkflows` | destructive | Create workflow. |
| `workflows.createWorkflowsMigrate` | destructive | Migrate scheduled resources from one step to another. |
| `workflows.getWorkflowsScheduled` | read | List scheduled workflows for resource. |
| `workflows.getWorkflows2` | read | Get workflow. |
| `workflows.updateWorkflows` | destructive | Update workflow. |
| `workflows.removeWorkflows` | destructive | Delete workflow. |
| `workflows.createWorkflowsActivate` | destructive | Activate workflow for resource. |
| `workflows.createWorkflowsDeactivate` | destructive | Deactivate workflow for resource. |
| `clients.getClientsAuthzResourceServer` | read | Get clients authz resource server. |
| `clients.updateClientsAuthzResourceServer` | destructive | Update clients authz resource server. |
| `clients.createClientsAuthzResourceServerImport` | destructive | Create clients authz resource server import. |
| `clients.getClientsAuthzResourceServerPermission` | read | Get clients authz resource server permission. |
| `clients.createClientsAuthzResourceServerPermission` | destructive | Create clients authz resource server permission. |
| `clients.createClientsAuthzResourceServerPermissionEvaluate` | destructive | Create clients authz resource server permission evaluate. |
| `clients.getClientsAuthzResourceServerPermissionProviders` | read | Get clients authz resource server permission providers. |
| `clients.getClientsAuthzResourceServerPermissionSearch` | read | Get clients authz resource server permission search. |
| `clients.getClientsAuthzResourceServerPolicy` | read | Get clients authz resource server policy. |
| `clients.createClientsAuthzResourceServerPolicy` | destructive | Create clients authz resource server policy. |
| `clients.createClientsAuthzResourceServerPolicyEvaluate` | destructive | Create clients authz resource server policy evaluate. |
| `clients.getClientsAuthzResourceServerPolicyProviders` | read | Get clients authz resource server policy providers. |
| `clients.getClientsAuthzResourceServerPolicySearch` | read | Get clients authz resource server policy search. |
| `clients.getClientsAuthzResourceServerResource` | read | Get clients authz resource server resource. |
| `clients.createClientsAuthzResourceServerResource` | destructive | Create clients authz resource server resource. |
| `clients.getClientsAuthzResourceServerResourceSearch` | read | Get clients authz resource server resource search. |
| `clients.getClientsAuthzResourceServerResource2` | read | Get clients authz resource server resource. |
| `clients.updateClientsAuthzResourceServerResource` | destructive | Update clients authz resource server resource. |
| `clients.removeClientsAuthzResourceServerResource` | destructive | Remove clients authz resource server resource. |
| `clients.getClientsAuthzResourceServerResourceAttributes` | read | Get clients authz resource server resource attributes. |
| `clients.getClientsAuthzResourceServerResourcePermissions` | read | Get clients authz resource server resource permissions. |
| `clients.getClientsAuthzResourceServerResourceScopes` | read | Get clients authz resource server resource scopes. |
| `clients.getClientsAuthzResourceServerScope` | read | Get clients authz resource server scope. |
| `clients.createClientsAuthzResourceServerScope` | destructive | Create clients authz resource server scope. |
| `clients.getClientsAuthzResourceServerScopeSearch` | read | Get clients authz resource server scope search. |
| `clients.getClientsAuthzResourceServerScope2` | read | Get clients authz resource server scope. |
| `clients.updateClientsAuthzResourceServerScope` | destructive | Update clients authz resource server scope. |
| `clients.removeClientsAuthzResourceServerScope` | destructive | Remove clients authz resource server scope. |
| `clients.getClientsAuthzResourceServerScopePermissions` | read | Get clients authz resource server scope permissions. |
| `clients.getClientsAuthzResourceServerScopeResources` | read | Get clients authz resource server scope resources. |
| `clients.getClientsAuthzResourceServerSettings` | read | Get clients authz resource server settings. |
