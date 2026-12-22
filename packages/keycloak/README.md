# @corsair-dev/keycloak

Manage Keycloak realms, clients, roles, groups, organizations, users and sessions with a service account.

Install with `pnpm add corsair @corsair-dev/keycloak zod`.

Use Keycloak 26.8.3 or later. Create a confidential client with service accounts enabled. Assign the minimum realm-management roles needed for each read. Enter the server URL, authentication realm, client ID and client secret. Hub can connect to other servers and realms with client credentials only. Interactive login uses the server and realm set by the plugin owner.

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

Use HTTPS or loopback HTTP. The authentication realm controls the token issuer. The realm in an operation selects the resource. Pass the realm name and the internal client or user ID where the route calls for it. Use first and max on paginated lists. Logout operations require manage-users and terminate active access.  File inputs accept public URLs or base64 content with an optional filename up to 256 MiB. The JSON response limit is 32 MiB. For interactive sign-in use authType oauth_2 with the baseUrl and realm options for the registered confidential client. Enable Standard Flow and PKCE S256. Register the redirect URI and grant the signed-in user the required realm-management roles. Use one plugin configuration per issuer. See [client registration](https://www.keycloak.org/securing-apps/client-registration).

[API reference](https://www.keycloak.org/docs-api/latest/rest-api/index.html)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `realms.list` | read | Get accessible realms Returns a list of accessible realms. |
| `realms.get` | read | Get the top-level representation of the realm It will not include nested information like User and Client representations. |
| `authentication.listFlows` | read | List authentication flows. |
| `authentication.listFlowsExecutions` | read | Get authentication executions for a flow. |
| `authentication.getFlows` | read | Get authentication flow for id. |
| `clientScopes.list` | read | Get client scopes belonging to the realm Returns a list of client scopes belonging to the realm. |
| `clientScopes.get` | read | Get representation of the client scope. |
| `clientScopes.getScopeMappingsClients` | read | Get the roles associated with a client's scope Returns roles for the client. |
| `clientScopes.listScopeMappingsClientsAvailable` | read | The available client-level roles Returns the roles for the client that can be associated with the client's scope. |
| `clientScopes.listScopeMappingsClientsComposite` | read | Get effective client roles Returns the roles for the client that are associated with the client's scope. |
| `clientScopes.listScopeMappingsRealm` | read | Get realm-level roles associated with the client's scope. |
| `clientScopes.listScopeMappingsRealmAvailable` | read | Get realm-level roles that are available to attach to this client's scope. |
| `clientScopes.listScopeMappingsRealmComposite` | read | The method is really to show a comprehensive total view of realm-level roles associated with the client. |
| `clients.list` | read | If a client can’t be retrieved from the storage due to a problem with the underlying storage, it is silently removed from the returned list. |
| `clients.get` | read | Get representation of the client. |
| `clients.listAvailableClientScopes` | read | Get summaries of client scopes that can be assigned to this client. |
| `clients.listDefaultClientScopes` | read |Read the client scope representation. |
| `clients.listEvaluateScopesGenerateExampleSamlResponse` | read | Create JSON with an example SAML response as payload. |
| `clients.listEvaluateScopesScopeMappingsGranted` | read | This contains scope mappings, which this client has directly, as well as scope mappings, which are granted to all client scopes, which are linked with this client. |
| `clients.listEvaluateScopesScopeMappingsNotGranted` | read | Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him. |
| `clients.listOptionalClientScopes` | read |Read the client scope representation. |
| `clients.listRoles` | read | Get all roles for the realm or client. |
| `clients.getRoles` | read | Get a role by name. |
| `clients.listRolesComposites` | read | Get composites of the role. |
| `clients.getRolesCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `clients.listRolesCompositesRealm` | read | Get realm-level roles of the role's composite. |
| `clients.listRolesGroups` | read | List groups that have the specified role name. |
| `clients.listRolesUsers` | read | List users that have the specified role name. |
| `clients.getScopeMappingsClients` | read | Get the roles associated with a client's scope Returns roles for the client. |
| `clients.listScopeMappingsClientsAvailable` | read | The available client-level roles Returns the roles for the client that can be associated with the client's scope. |
| `clients.listScopeMappingsClientsComposite` | read | Get effective client roles Returns the roles for the client that are associated with the client's scope. |
| `clients.listScopeMappingsRealm` | read | Get realm-level roles associated with the client's scope. |
| `clients.listScopeMappingsRealmAvailable` | read | Get realm-level roles that are available to attach to this client's scope. |
| `clients.listScopeMappingsRealmComposite` | read | The method is really to show a comprehensive total view of realm-level roles associated with the client. |
| `clients.listServiceAccountUser` | read | Get a user dedicated to the service account. |
| `clients.listTestNodesAvailable` | read | Test if registered cluster nodes are available Tests availability by sending 'ping' request to all cluster nodes. |
| `clients.listUserSessions` | read | Get user sessions for client. |
| `defaultGroups.list` | read | Get group hierarchy. |
| `groups.list` | read | Get group hierarchy. |
| `groups.get` | read | Get. |
| `groups.listChildren` | read | Return a paginated list of subgroups that have a parent group corresponding to the group on the URL. |
| `groups.listMembers` | read | List users, filtered according to query parameters. |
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
| `organizations.listGroups` | read | Returns organization groups. |
| `organizations.getGroupByPath` | read | Returns the organization group with the specified path. |
| `organizations.getGroups` | read | Get organization group representation. |
| `organizations.listGroupsChildren` | read | List subgroups that belong to this organization group. |
| `organizations.listGroupsMembers` | read | Returns a paginated list of organization members that belong to this group. |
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
| `organizations.getMembers` | read | Searches for auser with the given id. |
| `organizations.listMembersGroups` | read | List the groups an organization member belongs to. |
| `roles.list` | read | Get all roles for the realm or client. |
| `rolesById.get` | read | Get a specific role's representation. |
| `rolesById.listComposites` | read | Get role's children Returns a set of role's children provided the role is a composite. |
| `rolesById.getCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `rolesById.listCompositesRealm` | read | Get realm-level roles that are in the role's composite. |
| `roles.get` | read | Get a role by name. |
| `roles.listComposites` | read | Get composites of the role. |
| `roles.getCompositesClients` | read | Get client-level roles for the client that are in the role's composite. |
| `roles.listCompositesRealm` | read | Get realm-level roles of the role's composite. |
| `roles.listGroups` | read | List groups that have the specified role name. |
| `roles.listUsers` | read | List users that have the specified role name. |
| `users.list` | read | List users. |
| `users.listCount` | read | It can be called in three different ways. |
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
| `users.logout` | destructive | Remove all user sessions associated with the user Also send notification to all clients that have an admin URL to invalidate the sessions for the particular user. |
| `sessions.remove` | destructive | Any client that has an admin url will also be told to invalidate this particular session. |
| `realms.create` | destructive | Import a realm and its access configuration from a JSON representation. |
| `realms.update` | destructive | This will only update top-level attributes of the realm. |
| `realms.remove` | destructive | Delete the realm. |
| `adminEvents.list` | read | Get admin events Returns all admin events, or filters events based on URL query parameters listed here. |
| `adminEvents.remove` | destructive | Delete all admin events. |
| `attackDetection.clearAllFailures` | destructive | Clear any user login failures for all users This can release temporary disabled users. |
| `attackDetection.getFailures` | read | Get status of a username in brute force detection. |
| `attackDetection.clearFailures` | destructive | Clear any user login failures for the user This can release temporary disabled user. |
| `authentication.listAuthenticatorProviders` | read | List authenticator providers. |
| `authentication.listClientAuthenticatorProviders` | read | List client authenticator providers. |
| `authentication.getConfigDescription` | read | Get authenticator provider's configuration description. |
| `authentication.getConfig` | read | Get authenticator configuration. |
| `authentication.updateConfig` | destructive | Update authenticator configuration. |
| `authentication.removeConfig` | destructive | Delete authenticator configuration. |
| `authentication.createExecutions` | destructive | Add new authentication execution. |
| `authentication.getExecutions` | read | Get Single Execution. |
| `authentication.removeExecutions` | destructive | Delete execution. |
| `authentication.createExecutionsConfig` | destructive | Update execution with new configuration. |
| `authentication.createExecutionsLowerPriority` | destructive | Lower execution's priority. |
| `authentication.createExecutionsRaisePriority` | destructive | Raise execution's priority. |
| `authentication.createFlows` | write | Create a new authentication flow. |
| `authentication.createFlowsCopy` | write | Copy existing authentication flow under a new name The new name is given as 'newName' attribute of the passed JSON object. |
| `authentication.updateFlowsExecutions` | destructive | Update authentication executions of a Flow. |
| `authentication.createFlowsExecutionsExecution` | destructive | Add new authentication execution to a flow. |
| `authentication.createFlowsExecutionsFlow` | destructive | Add new flow with new execution to existing flow. |
| `authentication.updateFlows` | destructive | Update an authentication flow. |
| `authentication.removeFlows` | destructive | Delete an authentication flow. |
| `authentication.listFormActionProviders` | read | List form action providers. |
| `authentication.listFormProviders` | read | List form providers. |
| `authentication.getPerClientConfigDescription` | read | Get configuration descriptions for all clients. |
| `authentication.createRegisterRequiredAction` | destructive | Register a new required actions. |
| `authentication.listRequiredActions` | read | List required actions. |
| `authentication.getRequiredActions` | read | Get required action for alias. |
| `authentication.updateRequiredActions` | destructive | Update required action. |
| `authentication.removeRequiredActions` | destructive | Delete required action. |
| `authentication.getRequiredActionsConfig` | read | Get RequiredAction configuration. |
| `authentication.updateRequiredActionsConfig` | destructive | Update RequiredAction configuration. |
| `authentication.removeRequiredActionsConfig` | destructive | Delete RequiredAction configuration. |
| `authentication.getRequiredActionsConfigDescription` | read | Get RequiredAction provider configuration description. |
| `authentication.createRequiredActionsLowerPriority` | destructive | Lower required action's priority. |
| `authentication.createRequiredActionsRaisePriority` | destructive | Raise required action's priority. |
| `authentication.listUnregisteredRequiredActions` | read | List unregistered required actions. |
| `clients.convertDescription` | read | Base path for importing clients under this realm. |
| `clientPolicies.getPolicies` | read | Get client policies policies. |
| `clientPolicies.updatePolicies` | destructive | Update client policies policies. |
| `clientPolicies.getProfiles` | read | Get client policies profiles. |
| `clientPolicies.updateProfiles` | destructive | Update client policies profiles. |
| `clientRegistrationPolicy.listProviders` | read | Base path for retrieve providers with the configProperties properly filled. |
| `clientScopes.create` | destructive | Create a new client scope Client Scope’s name must be unique!. |
| `clientScopes.update` | destructive | Update the client scope. |
| `clientScopes.remove` | destructive | Delete the client scope. |
| `clientScopes.createProtocolMappersAddModels` | destructive | Create multiple mappers. |
| `clientScopes.listProtocolMappersModels` | read | Get mappers. |
| `clientScopes.createProtocolMappersModels` | destructive | Create a mapper. |
| `clientScopes.getProtocolMappersModels` | read | Get mapper by id. |
| `clientScopes.updateProtocolMappersModels` | destructive | Update the mapper. |
| `clientScopes.removeProtocolMappersModels` | destructive | Delete the mapper. |
| `clientScopes.getProtocolMappersProtocol` | read | Get mappers by name for a specific protocol. |
| `clientScopes.createScopeMappingsClients` | destructive | Add client-level roles to the client's scope. |
| `clientScopes.removeScopeMappingsClients` | destructive | Remove client-level roles from the client's scope. |
| `clientScopes.createScopeMappingsRealm` | destructive | Add a set of realm-level roles to the client's scope. |
| `clientScopes.removeScopeMappingsRealm` | destructive | Remove a set of realm-level roles from the client's scope. |
| `clientSessionStats.list` | read | The key is the client id, the value is the number of sessions that currently are active with that client. |
| `clientTypes.get` | read | This endpoint returns a list of both global and realm level client types and the attributes they set. |
| `clientTypes.update` | destructive | This endpoint allows you to update a realm level client type. |
| `clients.create` | destructive | Create a new client Client’s client_id must be unique!. |
| `clients.update` | destructive | Replace client settings. Reads omit client.secret.rotated and private.key attributes. Preserve those settings separately when replacing attributes. |
| `clients.remove` | destructive | Delete the client. |
| `clients.updateDefaultClientScopes` | destructive | Update clients default client scopes. |
| `clients.removeDefaultClientScopes` | destructive | Remove clients default client scopes. |
| `clients.getEvaluateScopesGenerateExampleUserinfo` | read | Create JSON with payload of example user info. |
| `clients.listEvaluateScopesProtocolMappers` | read | This means protocol mappers assigned to this client directly and protocol mappers assigned to all client scopes of this client. |
| `clients.getManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `clients.updateManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `clients.createNodes` | destructive | Register a cluster node with the client Manually register cluster node to this client - usually it’s not needed to call this directly as adapter should handle by sending registration request to Keycloak. |
| `clients.removeNodes` | destructive | Unregister a cluster node from the client. |
| `clients.getOfflineSessionCount` | read | Get clients offline session count for clients. |
| `clients.getOfflineSessions` | read | Get offline sessions for client. |
| `clients.updateOptionalClientScopes` | destructive | Update clients optional client scopes. |
| `clients.removeOptionalClientScopes` | destructive | Remove clients optional client scopes. |
| `clients.createProtocolMappersAddModels` | destructive | Create multiple mappers. |
| `clients.listProtocolMappersModels` | read | Get mappers. |
| `clients.createProtocolMappersModels` | destructive | Create a mapper. |
| `clients.getProtocolMappersModels` | read | Get mapper by id. |
| `clients.updateProtocolMappersModels` | destructive | Update the mapper. |
| `clients.removeProtocolMappersModels` | destructive | Delete the mapper. |
| `clients.getProtocolMappersProtocol` | read | Get mappers by name for a specific protocol. |
| `clients.createPushRevocation` | destructive | Push the client's revocation policy to its admin URL If the client has an admin URL, push revocation policy to it. |
| `clients.createRoles` | write | Create a new role for the realm or client. |
| `clients.updateRoles` | destructive | Update a role by name. |
| `clients.removeRoles` | destructive | Delete a role by name. |
| `clients.createRolesComposites` | destructive | Add a composite to the role. |
| `clients.removeRolesComposites` | destructive | Remove roles from the role's composite. |
| `clients.getRolesManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `clients.updateRolesManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `clients.createScopeMappingsClients` | destructive | Add client-level roles to the client's scope. |
| `clients.removeScopeMappingsClients` | destructive | Remove client-level roles from the client's scope. |
| `clients.createScopeMappingsRealm` | destructive | Add a set of realm-level roles to the client's scope. |
| `clients.removeScopeMappingsRealm` | destructive | Remove a set of realm-level roles from the client's scope. |
| `clients.getSessionCount` | read | Get clients session count for clients. |
| `components.list` | read | Get components. |
| `components.create` | destructive | Create components. |
| `components.get` | read | Get components. |
| `components.update` | destructive | Update components. |
| `components.remove` | destructive | Remove components. |
| `components.getSubComponentTypes` | read | List of subcomponent types that are available to configure for a particular parent component. |
| `credentialRegistrators.list` | read | Get credential registrators. |
| `defaultDefaultClientScopes.list` | read | Get realm default client scopes. |
| `defaultDefaultClientScopes.update` | destructive | Update default default client scopes. |
| `defaultDefaultClientScopes.remove` | destructive | Remove default default client scopes. |
| `defaultGroups.update` | destructive | Update default groups. |
| `defaultGroups.remove` | destructive | Remove default groups. |
| `defaultOptionalClientScopes.list` | read | Get realm optional client scopes. |
| `defaultOptionalClientScopes.update` | destructive | Update default optional client scopes. |
| `defaultOptionalClientScopes.remove` | destructive | Remove default optional client scopes. |
| `events.list` | read | Get events Returns all events, or filters them based on URL query parameters listed here. |
| `events.remove` | destructive | Delete all events. |
| `events.getConfig` | read | Get the events provider configuration Returns JSON object with events provider configuration. |
| `events.updateConfig` | destructive | Update the events provider Change the events provider and/or its configuration. |
| `groupByPath.get` | read | Get group by path. |
| `groups.create` | write | This will update the group and set the parent if it exists. |
| `groups.getCount` | read | Returns the groups counts. |
| `groups.update` | destructive | Update group, ignores subgroups. |
| `groups.remove` | destructive | Remove groups. |
| `groups.createChildren` | write | This will just set the parent if it exists. |
| `groups.getManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `groups.updateManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `groups.createRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `groups.removeRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `groups.createRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `groups.removeRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `identityProviders.listInstances` | read | List identity providers. |
| `identityProviders.createInstances` | destructive | Create a new identity provider. |
| `identityProviders.getInstances` | read | Get the identity provider. |
| `identityProviders.updateInstances` | destructive | Update the identity provider. |
| `identityProviders.removeInstances` | destructive | Delete the identity provider. |
| `identityProviders.getInstancesExport` | read | Export public broker configuration for identity provider. |
| `identityProviders.getInstancesManagementPermissions` | read | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `identityProviders.updateInstancesManagementPermissions` | destructive | Return object stating whether client Authorization permissions have been initialized or not and a reference. |
| `identityProviders.getInstancesMapperTypes` | read | Get mapper types for identity provider. |
| `identityProviders.listInstancesMappers` | read | Get mappers for identity provider. |
| `identityProviders.createInstancesMappers` | destructive | Add a mapper to identity provider. |
| `identityProviders.getInstancesMappers` | read | Get mapper by id for the identity provider. |
| `identityProviders.updateInstancesMappers` | destructive | Update a mapper for the identity provider. |
| `identityProviders.removeInstancesMappers` | destructive | Delete a mapper for the identity provider. |
| `identityProviders.getInstancesReloadKeys` | read | Reaload keys for the identity provider if the provider supports it, "true" is returned if reload was performed, "false" if not. |
| `identityProviders.getProviders` | read | Get the identity provider factory for that provider id. |
| `identityProviders.createUploadCertificate` | destructive | Uploads a certificate, prepares the jwks or public key associated, and returns the certificate representation. |
| `localization.listLocales` | read | Get localization. |
| `localization.getLocale` | read | Get localization. |
| `localization.create` | write | Import localization from uploaded JSON file. |
| `localization.deleteLocale` | destructive | Remove localization. |
| `localization.getTranslation` | read | Get localization. |
| `localization.update` | write | Update localization. |
| `localization.deleteTranslation` | destructive | Remove localization. |
| `sessions.logoutAll` | destructive | Any client that has an admin url will also be told to invalidate any sessions they have. |
| `organizations.create` | destructive | Creates a new organization. |
| `organizations.update` | destructive | Updates the organization. |
| `organizations.remove` | destructive | Deletes the organization. |
| `organizations.createGroups` | write | Creates a new top-level group in the organization. |
| `organizations.updateGroups` | destructive | Updates the organization group's name, description, and attributes. |
| `organizations.removeGroups` | destructive | Deletes the organization group and all its subgroups. |
| `organizations.createGroupsChildren` | destructive | Creates a new subgroup under this organization group. |
| `organizations.updateGroupsMembers` | destructive | Adds an organization member to this group. |
| `organizations.removeGroupsMembers` | destructive | Removes a user from this organization group. |
| `organizations.createGroupsRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `organizations.removeGroupsRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `organizations.createGroupsRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `organizations.removeGroupsRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `organizations.listIdentityProviders` | read | Returns all identity providers associated with the organization. |
| `organizations.createIdentityProviders` | destructive | Adds, or associates, an existing identity provider with the organization. |
| `organizations.getIdentityProviders` | read | Searches for an identity provider with the given alias. |
| `organizations.updateIdentityProviders` | destructive | Updates the autoMembership and membershipType settings for the link between the organization and the identity provider with the given alias. |
| `organizations.removeIdentityProviders` | destructive | Breaks the association between the identity provider and the organization. |
| `organizations.getIdentityProvidersGroups` | read | Returns organization groups that can be used in identity provider mappers. |
| `organizations.removeInvitations` | destructive | Delete an invitation. |
| `organizations.createInvitationsResend` | destructive | Resend an invitation. |
| `organizations.createMembers` | destructive | Adds, or associates, an existing user with the organization. |
| `organizations.createMembersInviteExistingUser` | destructive | The client_id query parameter is optional. |
| `organizations.createMembersInviteUser` | destructive | If the user with the given e-mail address exists, it sends an invitation link, otherwise it sends a registration link. |
| `organizations.removeMembers` | destructive | Breaks the association between the user and organization. |
| `organizations.updateMembersMembershipType` | destructive | Updates the membership type of the member with the specified id. |
| `organizations.getMembersOrganizations` | read | Returns the organizations associated with the user that has the specified id. |
| `partialImport.create` | destructive | Partial import from a JSON file to an existing realm. |
| `pushRevocation.create` | destructive | Push the realm's revocation policy to any client that has an admin url associated with it. |
| `roles.create` | write | Create a new role for the realm or client. |
| `rolesById.updateRoles` | destructive | Update the role. |
| `rolesById.removeRoles` | destructive | Delete the role. |
| `rolesById.createComposites` | destructive | Make the role a composite role by associating some child roles. |
| `rolesById.removeComposites` | destructive | Remove a set of roles from the role's composite. |
| `rolesById.getManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `rolesById.updateManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `roles.update` | destructive | Update a role by name. |
| `roles.remove` | destructive | Delete a role by name. |
| `roles.createComposites` | destructive | Add a composite to the role. |
| `roles.removeComposites` | destructive | Remove roles from the role's composite. |
| `roles.getManagementPermissions` | read | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `roles.updateManagementPermissions` | destructive | Return object stating whether role Authorization permissions have been initialized or not and a reference. |
| `users.create` | destructive | Create a new user Username must be unique. |
| `usersManagementPermissions.get` | read | Get users management permissions. |
| `usersManagementPermissions.update` | destructive | Update users management permissions. |
| `users.getProfile` | read | Get the configuration for the user profile. |
| `users.updateProfile` | destructive | Set the configuration for the user profile. |
| `users.getProfileMetadata` | read | Get the UserProfileMetadata from the configuration. |
| `users.update` | destructive | Update the user. |
| `users.remove` | destructive | Delete the user. |
| `users.getConfiguredUserStorageCredentialTypes` | read | Returned values can contain for example "password", "otp" etc. |
| `users.getConsents` | read | Get consents granted by the user. |
| `users.removeConsents` | destructive | Revoke consent and offline tokens for particular client from user. |
| `users.updateDisableCredentialTypes` | destructive | Disable all credentials for a user of a specific type. |
| `users.updateExecuteActionsEmail` | destructive | An email contains a link the user can click to perform a set of required actions. |
| `users.getFederatedIdentity` | read | Get social logins associated with the user. |
| `users.getFederatedIdentityLinks` | read | Returns the identity providers the user is currently linked to, or the enabled identity providers available for the user to link to, avoiding the need to separately fetch and cross-reference the full list of identity providers in the realm. |
| `users.createFederatedIdentity` | destructive | Add a social login provider to the user. |
| `users.removeFederatedIdentity` | destructive | Remove a social login provider from user. |
| `users.getGroupsCount` | read | Get users groups count. |
| `users.updateGroups` | destructive | Update users groups. |
| `users.removeGroups` | destructive | Remove users groups. |
| `users.getOfflineSessions` | read | Get offline sessions associated with the user and client. |
| `users.createRoleMappingsClients` | destructive | Add client-level roles to the user or group role mapping. |
| `users.removeRoleMappingsClients` | destructive | Delete client-level roles from user or group role mapping. |
| `users.createRoleMappingsRealm` | destructive | Add realm-level role mappings to the user. |
| `users.removeRoleMappingsRealm` | destructive | Delete realm-level role mappings. |
| `users.updateSendVerifyEmail` | destructive | The redirectUri, clientId and lifespan parameters are optional. |
| `users.getUnmanagedAttributes` | read | Get users unmanaged attributes. |
| `workflows.list` | read | List workflows filtered by name and paginated using first and max parameters. |
| `workflows.create` | destructive | Create a new workflow from the provided representation. |
| `workflows.migrate` | destructive | Migrate scheduled resources from one step to another step in the same or in a different workflow. |
| `workflows.getScheduled` | read | Return workflows that have scheduled steps for the given resource identifier. |
| `workflows.get` | read | Get the workflow representation. |
| `workflows.update` | destructive | Update the workflow configuration. |
| `workflows.remove` | destructive | Delete the workflow and its configuration. |
| `workflows.createActivate` | destructive | Activate the workflow for the given resource type and identifier. |
| `workflows.createDeactivate` | destructive | Deactivate the workflow for the given resource type and identifier. |
| `clients.getAuthzResourceServer` | read | Get clients authz resource server. |
| `clients.updateAuthzResourceServer` | destructive | Update clients authz resource server. |
| `clients.createAuthzResourceServerImport` | destructive | Create clients authz resource server import. |
| `clients.getAuthzResourceServerPermission` | read | Get clients authz resource server permission. |
| `clients.createAuthzResourceServerPermission` | destructive | Create clients authz resource server permission. |
| `clients.createAuthzResourceServerPermissionEvaluate` | read | Create clients authz resource server permission evaluate. |
| `clients.listAuthzResourceServerPermissionProviders` | read | Get clients authz resource server permission providers. |
| `clients.getAuthzResourceServerPermissionSearch` | read | Get clients authz resource server permission search. |
| `clients.getAuthzResourceServerPolicy` | read | Get clients authz resource server policy. |
| `clients.createAuthzResourceServerPolicy` | destructive | Create clients authz resource server policy. |
| `clients.createAuthzResourceServerPolicyEvaluate` | read | Create clients authz resource server policy evaluate. |
| `clients.listAuthzResourceServerPolicyProviders` | read | Get clients authz resource server policy providers. |
| `clients.getAuthzResourceServerPolicySearch` | read | Get clients authz resource server policy search. |
| `clients.listAuthzResourceServerResource` | read | Get clients authz resource server resource. |
| `clients.createAuthzResourceServerResource` | destructive | Create clients authz resource server resource. |
| `clients.getAuthzResourceServerResourceSearch` | read | Get clients authz resource server resource search. |
| `clients.getAuthzResourceServerResource` | read | Get clients authz resource server resource. |
| `clients.updateAuthzResourceServerResource` | destructive | Update clients authz resource server resource. |
| `clients.removeAuthzResourceServerResource` | destructive | Remove clients authz resource server resource. |
| `clients.getAuthzResourceServerResourceAttributes` | read | Get clients authz resource server resource attributes. |
| `clients.getAuthzResourceServerResourcePermissions` | read | Get clients authz resource server resource permissions. |
| `clients.listAuthzResourceServerResourceScopes` | read | Get clients authz resource server resource scopes. |
| `clients.listAuthzResourceServerScope` | read | Get clients authz resource server scope. |
| `clients.createAuthzResourceServerScope` | destructive | Create clients authz resource server scope. |
| `clients.getAuthzResourceServerScopeSearch` | read | Get clients authz resource server scope search. |
| `clients.getAuthzResourceServerScope` | read | Get clients authz resource server scope. |
| `clients.updateAuthzResourceServerScope` | destructive | Update clients authz resource server scope. |
| `clients.removeAuthzResourceServerScope` | destructive | Remove clients authz resource server scope. |
| `clients.getAuthzResourceServerScopePermissions` | read | Get clients authz resource server scope permissions. |
| `clients.listAuthzResourceServerScopeResources` | read | Get clients authz resource server scope resources. |
| `clients.getAuthzResourceServerSettings` | read | Get clients authz resource server settings. |
| `users.resetPassword` | destructive | Set a password for this user. Set temporary to require a change at the next login. |
| `users.deleteCredential` | destructive | Delete a user credential by its credential ID. This can remove a sign-in method. |
