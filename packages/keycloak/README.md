# @corsair-dev/keycloak

Inspect realms, users, clients, groups and role assignments with a Keycloak service account. End a user session or sign a user out.

Install with `pnpm add corsair @corsair-dev/keycloak zod`.

Use Keycloak 26.4 or later. Create a confidential client with service accounts enabled. Assign the minimum realm-management roles needed for each read. Enter the server URL, authentication realm, client ID and client secret.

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
| `clients.listAvailableClientScopes` | read | Get summaries of client scopes that can be assigned to this client. |
| `clients.listDefaultClientScopes` | read | Get default client scopes, including their names, IDs, descriptions, and parameterized scope flags. |
| `clients.listEvaluateScopesGenerateExampleSamlResponse` | read | Create JSON with an example SAML response as payload. |
| `clients.listEvaluateScopesScopeMappingsGranted` | read | Get effective scope mapping of all roles of particular role container, which this client is defacto allowed to have in the accessToken issued for him. |
| `clients.listEvaluateScopesScopeMappingsNotGranted` | read | Get roles, which this client doesn't have scope for and can't have them in the accessToken issued for him. |
| `clients.listOptionalClientScopes` | read | Get optional client scopes, including their names, IDs, descriptions, and parameterized scope flags. |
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
