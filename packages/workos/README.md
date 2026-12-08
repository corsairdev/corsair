# @corsair-dev/workos

Manage WorkOS users, organizations, directories, authorization resources, audit logs and webhook endpoints.

## Install

```bash
pnpm add @corsair-dev/workos
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `agents.blueprints.create` | `workos.api.agents.blueprints.create` | `write` | Create an agent blueprint. |
| `agents.blueprints.delete` | `workos.api.agents.blueprints.delete` | `destructive` | Delete an agent blueprint. |
| `agents.blueprints.get` | `workos.api.agents.blueprints.get` | `read` | Get an agent blueprint. |
| `agents.blueprints.list` | `workos.api.agents.blueprints.list` | `read` | List agent blueprints. |
| `agents.blueprints.update` | `workos.api.agents.blueprints.update` | `write` | Update an agent blueprint. |
| `agents.blueprintsTokens.create` | `workos.api.agents.blueprintsTokens.create` | `write` | Mint an agent token (POST /agents/blueprints/{agent_blueprint_id}/tokens). |
| `agents.blueprintsTokens.validate` | `workos.api.agents.blueprintsTokens.validate` | `write` | Validate an agent token. |
| `agents.claimsAttempts.update` | `workos.api.agents.claimsAttempts.update` | `write` | Link a claim attempt to an external user. |
| `agents.credentials.validate` | `workos.api.agents.credentials.validate` | `write` | Validate an agent credential. |
| `agents.instances.delete` | `workos.api.agents.instances.delete` | `destructive` | Delete an agent instance. |
| `agents.instances.get` | `workos.api.agents.instances.get` | `read` | Get an agent instance. |
| `agents.instances.list` | `workos.api.agents.instances.list` | `read` | List agent instances. |
| `agents.registrations.get` | `workos.api.agents.registrations.get` | `read` | Get an agent registration. |
| `agents.registrations.list` | `workos.api.agents.registrations.list` | `read` | List agent registrations. |
| `agents.registrations.revoke` | `workos.api.agents.registrations.revoke` | `destructive` | Revoke an agent registration. |
| `agents.sessions.get` | `workos.api.agents.sessions.get` | `read` | Get an agent instance session. |
| `agents.sessions.list` | `workos.api.agents.sessions.list` | `read` | List agent instance sessions. |
| `agents.sessions.revoke` | `workos.api.agents.sessions.revoke` | `destructive` | Revoke an agent instance session. |
| `apiKeys.delete` | `workos.api.apiKeys.delete` | `destructive` | Delete an API key (DELETE /api_keys/{id}). |
| `apiKeys.expire` | `workos.api.apiKeys.expire` | `destructive` | Expire an API key (POST /api_keys/{id}/expire). |
| `apiKeys.validations.create` | `workos.api.apiKeys.validations.create` | `read` | Validate API key (POST /api_keys/validations). |
| `auditLogs.actions.list` | `workos.api.auditLogs.actions.list` | `read` | List Actions (GET /audit_logs/actions). |
| `auditLogs.actionsSchemas.create` | `workos.api.auditLogs.actionsSchemas.create` | `write` | Create Schema (POST /audit_logs/actions/{actionName}/schemas). |
| `auditLogs.actionsSchemas.list` | `workos.api.auditLogs.actionsSchemas.list` | `read` | List Schemas (GET /audit_logs/actions/{actionName}/schemas). |
| `auditLogs.events.create` | `workos.api.auditLogs.events.create` | `write` | Create Event (POST /audit_logs/events). |
| `auditLogs.exports.create` | `workos.api.auditLogs.exports.create` | `destructive` | Create Export (POST /audit_logs/exports). |
| `auditLogs.exports.get` | `workos.api.auditLogs.exports.get` | `read` | Get Export (GET /audit_logs/exports/{auditLogExportId}). |
| `auth.challenges.verify` | `workos.api.auth.challenges.verify` | `write` | Verify Challenge (POST /auth/challenges/{id}/verify). |
| `auth.factors.delete` | `workos.api.auth.factors.delete` | `destructive` | Delete Factor (DELETE /auth/factors/{id}). |
| `auth.factors.get` | `workos.api.auth.factors.get` | `read` | Get Factor (GET /auth/factors/{id}). |
| `auth.factorsChallenge.create` | `workos.api.auth.factorsChallenge.create` | `write` | Challenge Factor (POST /auth/factors/{id}/challenge). |
| `auth.factorsEnroll.create` | `workos.api.auth.factorsEnroll.create` | `write` | Enroll Factor (POST /auth/factors/enroll). |
| `authenticate.create` | `workos.api.authenticate.create` | `destructive` | Authenticate (POST /user_management/authenticate). |
| `authkit.oauth2Complete.create` | `workos.api.authkit.oauth2Complete.create` | `write` | Complete external authentication. |
| `authkitOauthResources.create` | `workos.api.authkitOauthResources.create` | `write` | Create an MCP resource indicator. |
| `authkitOauthResources.delete` | `workos.api.authkitOauthResources.delete` | `destructive` | Delete an MCP resource indicator. |
| `authkitOauthResources.list` | `workos.api.authkitOauthResources.list` | `read` | List MCP resource indicators. |
| `authorization.groupsRoleAssignments.create` | `workos.api.authorization.groupsRoleAssignments.create` | `write` | Assign a role to a group. |
| `authorization.groupsRoleAssignments.delete` | `workos.api.authorization.groupsRoleAssignments.delete` | `destructive` | Remove a group role assignment. |
| `authorization.groupsRoleAssignments.deleteMany` | `workos.api.authorization.groupsRoleAssignments.deleteMany` | `destructive` | Remove group role assignments by criteria. |
| `authorization.groupsRoleAssignments.get` | `workos.api.authorization.groupsRoleAssignments.get` | `read` | Get a group role assignment. |
| `authorization.groupsRoleAssignments.list` | `workos.api.authorization.groupsRoleAssignments.list` | `read` | List role assignments for a group. |
| `authorization.groupsRoleAssignments.replace` | `workos.api.authorization.groupsRoleAssignments.replace` | `write` | Replace all role assignments for a group. |
| `authorization.groupsRoleAssignments.update` | `workos.api.authorization.groupsRoleAssignments.update` | `write` | Update role assignments for a group. |
| `authorization.membershipResourcePermissions.list` | `workos.api.authorization.membershipResourcePermissions.list` | `read` | List effective permissions for an organization membership on a resource. |
| `authorization.membershipResourcePermissions.listByExternalId` | `workos.api.authorization.membershipResourcePermissions.listByExternalId` | `read` | List effective permissions for an organization membership on a resource by external ID. |
| `authorization.organizationMembershipsCheck.create` | `workos.api.authorization.organizationMembershipsCheck.create` | `read` | Check authorization (POST /authorization/organization_memberships/{organization_membership_id}/check). |
| `authorization.organizationMembershipsResources.list` | `workos.api.authorization.organizationMembershipsResources.list` | `read` | List resources for organization membership. |
| `authorization.organizationMembershipsRoleAssignments.create` | `workos.api.authorization.organizationMembershipsRoleAssignments.create` | `write` | Assign a role (POST /authorization/organization_memberships/{organization_membership_id}/role_assignments). |
| `authorization.organizationMembershipsRoleAssignments.delete` | `workos.api.authorization.organizationMembershipsRoleAssignments.delete` | `destructive` | Remove a role assignment by ID. |
| `authorization.organizationMembershipsRoleAssignments.deleteMany` | `workos.api.authorization.organizationMembershipsRoleAssignments.deleteMany` | `destructive` | Remove a role assignment. |
| `authorization.organizationMembershipsRoleAssignments.list` | `workos.api.authorization.organizationMembershipsRoleAssignments.list` | `read` | List role assignments. |
| `authorization.organizationMembershipsRoleAssignments.update` | `workos.api.authorization.organizationMembershipsRoleAssignments.update` | `write` | Update role assignments for an organization membership. |
| `authorization.organizationsResources.delete` | `workos.api.authorization.organizationsResources.delete` | `destructive` | Delete an authorization resource by external ID. |
| `authorization.organizationsResources.get` | `workos.api.authorization.organizationsResources.get` | `read` | Get a resource by external ID. |
| `authorization.organizationsResources.update` | `workos.api.authorization.organizationsResources.update` | `write` | Update a resource by external ID. |
| `authorization.organizationsResourcesOrganizationMemberships.list` | `workos.api.authorization.organizationsResourcesOrganizationMemberships.list` | `read` | List memberships for a resource by external ID. |
| `authorization.organizationsResourcesRoleAssignments.list` | `workos.api.authorization.organizationsResourcesRoleAssignments.list` | `read` | List role assignments for a resource by external ID. |
| `authorization.organizationsRoles.create` | `workos.api.authorization.organizationsRoles.create` | `write` | Create a custom role. |
| `authorization.organizationsRoles.delete` | `workos.api.authorization.organizationsRoles.delete` | `destructive` | Delete a custom role. |
| `authorization.organizationsRoles.get` | `workos.api.authorization.organizationsRoles.get` | `read` | Get a custom role (GET /authorization/organizations/{organizationId}/roles/{slug}). |
| `authorization.organizationsRoles.list` | `workos.api.authorization.organizationsRoles.list` | `read` | List custom roles (GET /authorization/organizations/{organizationId}/roles). |
| `authorization.organizationsRoles.update` | `workos.api.authorization.organizationsRoles.update` | `write` | Update a custom role. |
| `authorization.organizationsRolesPermissions.create` | `workos.api.authorization.organizationsRolesPermissions.create` | `write` | Add a permission to a custom role. |
| `authorization.organizationsRolesPermissions.delete` | `workos.api.authorization.organizationsRolesPermissions.delete` | `destructive` | Remove a permission from a custom role. |
| `authorization.organizationsRolesPermissions.replace` | `workos.api.authorization.organizationsRolesPermissions.replace` | `write` | Set permissions for a custom role. |
| `authorization.permissions.create` | `workos.api.authorization.permissions.create` | `write` | Create a permission (POST /authorization/permissions). |
| `authorization.permissions.delete` | `workos.api.authorization.permissions.delete` | `destructive` | Delete a permission (DELETE /authorization/permissions/{slug}). |
| `authorization.permissions.get` | `workos.api.authorization.permissions.get` | `read` | Get a permission (GET /authorization/permissions/{slug}). |
| `authorization.permissions.list` | `workos.api.authorization.permissions.list` | `read` | List permissions (GET /authorization/permissions). |
| `authorization.permissions.update` | `workos.api.authorization.permissions.update` | `write` | Update a permission (PATCH /authorization/permissions/{slug}). |
| `authorization.resources.create` | `workos.api.authorization.resources.create` | `write` | Create an authorization resource. |
| `authorization.resources.delete` | `workos.api.authorization.resources.delete` | `destructive` | Delete an authorization resource. |
| `authorization.resources.get` | `workos.api.authorization.resources.get` | `read` | Get a resource (GET /authorization/resources/{resource_id}). |
| `authorization.resources.list` | `workos.api.authorization.resources.list` | `read` | List resources (GET /authorization/resources). |
| `authorization.resources.update` | `workos.api.authorization.resources.update` | `write` | Update a resource (PATCH /authorization/resources/{resource_id}). |
| `authorization.resourcesOrganizationMemberships.list` | `workos.api.authorization.resourcesOrganizationMemberships.list` | `read` | List organization memberships for resource. |
| `authorization.resourcesRoleAssignments.list` | `workos.api.authorization.resourcesRoleAssignments.list` | `read` | List role assignments for a resource. |
| `authorization.roles.create` | `workos.api.authorization.roles.create` | `write` | Create an environment role. |
| `authorization.roles.get` | `workos.api.authorization.roles.get` | `read` | Get an environment role. |
| `authorization.roles.list` | `workos.api.authorization.roles.list` | `read` | List environment roles. |
| `authorization.roles.update` | `workos.api.authorization.roles.update` | `write` | Update an environment role. |
| `authorization.rolesPermissions.create` | `workos.api.authorization.rolesPermissions.create` | `write` | Add a permission to an environment role. |
| `authorization.rolesPermissions.replace` | `workos.api.authorization.rolesPermissions.replace` | `write` | Set permissions for an environment role. |
| `client.token.create` | `workos.api.client.token.create` | `write` | Generate a Widgets API token. |
| `connect.applications.create` | `workos.api.connect.applications.create` | `write` | Create a Connect Application. |
| `connect.applications.delete` | `workos.api.connect.applications.delete` | `destructive` | Delete a Connect Application. |
| `connect.applications.get` | `workos.api.connect.applications.get` | `read` | Get a Connect Application. |
| `connect.applications.list` | `workos.api.connect.applications.list` | `read` | List Connect Applications. |
| `connect.applications.replace` | `workos.api.connect.applications.replace` | `write` | Update a Connect Application. |
| `connect.applicationsClientSecrets.create` | `workos.api.connect.applicationsClientSecrets.create` | `write` | Create a new client secret for a Connect Application. |
| `connect.applicationsClientSecrets.list` | `workos.api.connect.applicationsClientSecrets.list` | `read` | List Client Secrets for a Connect Application. |
| `connect.clientSecrets.delete` | `workos.api.connect.clientSecrets.delete` | `destructive` | Delete a Client Secret. |
| `connections.create` | `workos.api.connections.create` | `write` | Create a Connection (POST /connections). |
| `connections.delete` | `workos.api.connections.delete` | `destructive` | Delete a Connection (DELETE /connections/{id}). |
| `connections.get` | `workos.api.connections.get` | `read` | Get a Connection (GET /connections/{id}). |
| `connections.list` | `workos.api.connections.list` | `read` | List Connections (GET /connections). |
| `connections.samlIdpSigningCerts.create` | `workos.api.connections.samlIdpSigningCerts.create` | `write` | Create an IdP signing certificate. |
| `connections.samlSpEncryptionCerts.create` | `workos.api.connections.samlSpEncryptionCerts.create` | `write` | Create an SP encryption certificate. |
| `connections.samlSpSigningCert.create` | `workos.api.connections.samlSpSigningCert.create` | `write` | Create an SP signing certificate. |
| `connections.samlSpSigningCert.delete` | `workos.api.connections.samlSpSigningCert.delete` | `destructive` | Delete the SP signing certificate. |
| `connections.samlSpSigningCert.get` | `workos.api.connections.samlSpSigningCert.get` | `read` | Get the SP signing certificate. |
| `connections.update` | `workos.api.connections.update` | `write` | Update a Connection (PATCH /connections/{id}). |
| `corsOrigins.create` | `workos.api.corsOrigins.create` | `write` | Create a CORS origin. |
| `corsOrigins.delete` | `workos.api.corsOrigins.delete` | `destructive` | Delete a CORS origin. |
| `corsOrigins.list` | `workos.api.corsOrigins.list` | `read` | List CORS origins (GET /user_management/cors_origins). |
| `dataIntegrations.apiKey.create` | `workos.api.dataIntegrations.apiKey.create` | `write` | Create another API key connected account. |
| `dataIntegrations.apiKey.replace` | `workos.api.dataIntegrations.apiKey.replace` | `write` | Upsert an API key for a connected account. |
| `dataIntegrations.authorize.create` | `workos.api.dataIntegrations.authorize.create` | `write` | Get authorization URL. |
| `dataIntegrations.clientCredentials.create` | `workos.api.dataIntegrations.clientCredentials.create` | `write` | Create another client credentials connected account. |
| `dataIntegrations.clientCredentials.replace` | `workos.api.dataIntegrations.clientCredentials.replace` | `write` | Upsert client credentials for a connected account. |
| `dataIntegrations.create` | `workos.api.dataIntegrations.create` | `write` | Create a data integration. |
| `dataIntegrations.credentials.create` | `workos.api.dataIntegrations.credentials.create` | `write` | Vend credentials for a connected account. |
| `dataIntegrations.delete` | `workos.api.dataIntegrations.delete` | `destructive` | Delete a data integration. |
| `dataIntegrations.finish.create` | `workos.api.dataIntegrations.finish.create` | `write` | Finish connection (POST /data-integrations/finish). |
| `dataIntegrations.get` | `workos.api.dataIntegrations.get` | `read` | Get a data integration. |
| `dataIntegrations.list` | `workos.api.dataIntegrations.list` | `read` | List data integrations. |
| `dataIntegrations.organization.delete` | `workos.api.dataIntegrations.organization.delete` | `destructive` | Delete an organization-owned data integration. |
| `dataIntegrations.organization.get` | `workos.api.dataIntegrations.organization.get` | `read` | Get an organization-owned data integration. |
| `dataIntegrations.organization.replace` | `workos.api.dataIntegrations.organization.replace` | `write` | Update an organization-owned data integration. |
| `dataIntegrations.replace` | `workos.api.dataIntegrations.replace` | `write` | Update a data integration. |
| `dataIntegrations.token.create` | `workos.api.dataIntegrations.token.create` | `destructive` | Get an access token for a connected account. |
| `directories.delete` | `workos.api.directories.delete` | `destructive` | Delete a Directory (DELETE /directories/{id}). |
| `directories.get` | `workos.api.directories.get` | `read` | Get a Directory (GET /directories/{id}). |
| `directories.groups.get` | `workos.api.directories.groups.get` | `read` | Get a Group for a Directory. |
| `directories.groups.list` | `workos.api.directories.groups.list` | `read` | List Groups for a Directory. |
| `directories.list` | `workos.api.directories.list` | `read` | List Directories (GET /directories). |
| `directories.sync.create` | `workos.api.directories.sync.create` | `write` | Sync a Directory (POST /directories/{id}/sync). |
| `directories.users.get` | `workos.api.directories.users.get` | `read` | Get a User for a Directory. |
| `directories.users.list` | `workos.api.directories.users.list` | `read` | List Users for a Directory. |
| `emailVerification.get` | `workos.api.emailVerification.get` | `read` | Get an email verification code. |
| `events.list` | `workos.api.events.list` | `read` | List events (GET /events). |
| `featureFlags.disable` | `workos.api.featureFlags.disable` | `write` | Disable a feature flag. |
| `featureFlags.enable` | `workos.api.featureFlags.enable` | `write` | Enable a feature flag. |
| `featureFlags.get` | `workos.api.featureFlags.get` | `read` | Get a feature flag (GET /feature-flags/{slug}). |
| `featureFlags.list` | `workos.api.featureFlags.list` | `read` | List feature flags (GET /feature-flags). |
| `featureFlags.targets.create` | `workos.api.featureFlags.targets.create` | `write` | Add a feature flag target. |
| `featureFlags.targets.delete` | `workos.api.featureFlags.targets.delete` | `destructive` | Remove a feature flag target. |
| `invitations.accept.create` | `workos.api.invitations.accept.create` | `write` | Accept an invitation. |
| `invitations.byToken.get` | `workos.api.invitations.byToken.get` | `read` | Find an invitation by token. |
| `invitations.create` | `workos.api.invitations.create` | `destructive` | Send an invitation (POST /user_management/invitations). |
| `invitations.get` | `workos.api.invitations.get` | `read` | Get an invitation (GET /user_management/invitations/{id}). |
| `invitations.list` | `workos.api.invitations.list` | `read` | List invitations (GET /user_management/invitations). |
| `invitations.resend` | `workos.api.invitations.resend` | `destructive` | Resend an invitation. |
| `invitations.revoke` | `workos.api.invitations.revoke` | `destructive` | Revoke an invitation. |
| `jwtTemplate.get` | `workos.api.jwtTemplate.get` | `read` | Get JWT template (GET /user_management/jwt_template). |
| `jwtTemplate.replace` | `workos.api.jwtTemplate.replace` | `write` | Update JWT template (PUT /user_management/jwt_template). |
| `logoutUris.create` | `workos.api.logoutUris.create` | `write` | Create a logout URI (POST /user_management/logout_uris). |
| `logoutUris.delete` | `workos.api.logoutUris.delete` | `destructive` | Delete a logout URI (DELETE /user_management/logout_uris/{id}). |
| `logoutUris.list` | `workos.api.logoutUris.list` | `read` | List logout URIs (GET /user_management/logout_uris). |
| `magicAuth.create` | `workos.api.magicAuth.create` | `destructive` | Create a Magic Auth code. |
| `magicAuth.get` | `workos.api.magicAuth.get` | `read` | Get Magic Auth code details. |
| `organizationDomains.create` | `workos.api.organizationDomains.create` | `write` | Create an Organization Domain. |
| `organizationDomains.delete` | `workos.api.organizationDomains.delete` | `destructive` | Delete an Organization Domain. |
| `organizationDomains.get` | `workos.api.organizationDomains.get` | `read` | Get an Organization Domain. |
| `organizationDomains.verify` | `workos.api.organizationDomains.verify` | `write` | Verify an Organization Domain. |
| `organizationMemberships.create` | `workos.api.organizationMemberships.create` | `write` | Create an organization membership. |
| `organizationMemberships.deactivate` | `workos.api.organizationMemberships.deactivate` | `write` | Deactivate an organization membership. |
| `organizationMemberships.delete` | `workos.api.organizationMemberships.delete` | `destructive` | Delete an organization membership. |
| `organizationMemberships.get` | `workos.api.organizationMemberships.get` | `read` | Get an organization membership. |
| `organizationMemberships.groups.list` | `workos.api.organizationMemberships.groups.list` | `read` | List groups (GET /user_management/organization_memberships/{omId}/groups). |
| `organizationMemberships.list` | `workos.api.organizationMemberships.list` | `read` | List organization memberships. |
| `organizationMemberships.reactivate.replace` | `workos.api.organizationMemberships.reactivate.replace` | `write` | Reactivate an organization membership. |
| `organizationMemberships.replace` | `workos.api.organizationMemberships.replace` | `write` | Update an organization membership. |
| `organizations.apiKeys.create` | `workos.api.organizations.apiKeys.create` | `write` | Create an API key for an organization. |
| `organizations.apiKeys.list` | `workos.api.organizations.apiKeys.list` | `read` | List API keys for an organization. |
| `organizations.auditLogConfiguration.get` | `workos.api.organizations.auditLogConfiguration.get` | `read` | Get Audit Log Configuration. |
| `organizations.auditLogsRetention.get` | `workos.api.organizations.auditLogsRetention.get` | `read` | Get Retention (GET /organizations/{id}/audit_logs_retention). |
| `organizations.auditLogsRetention.replace` | `workos.api.organizations.auditLogsRetention.replace` | `write` | Set Retention (PUT /organizations/{id}/audit_logs_retention). |
| `organizations.authorizedApplications.list` | `workos.api.organizations.authorizedApplications.list` | `read` | List authorized applications. |
| `organizations.connectedAccounts.create` | `workos.api.organizations.connectedAccounts.create` | `write` | Import an organization connected account. |
| `organizations.connectedAccounts.delete` | `workos.api.organizations.connectedAccounts.delete` | `destructive` | Delete an organization connected account. |
| `organizations.connectedAccounts.get` | `workos.api.organizations.connectedAccounts.get` | `read` | Get an organization connected account. |
| `organizations.connectedAccounts.replace` | `workos.api.organizations.connectedAccounts.replace` | `write` | Update an organization connected account. |
| `organizations.create` | `workos.api.organizations.create` | `write` | Create an Organization. |
| `organizations.dataIntegrationConfigurations.list` | `workos.api.organizations.dataIntegrationConfigurations.list` | `read` | List providers for an organization. |
| `organizations.dataIntegrationConfigurations.replace` | `workos.api.organizations.dataIntegrationConfigurations.replace` | `write` | Configure a provider for an organization. |
| `organizations.dataProviders.list` | `workos.api.organizations.dataProviders.list` | `read` | List providers for an organization. |
| `organizations.delete` | `workos.api.organizations.delete` | `destructive` | Delete an Organization. |
| `organizations.externalId.get` | `workos.api.organizations.externalId.get` | `read` | Get an Organization by External ID. |
| `organizations.featureFlags.list` | `workos.api.organizations.featureFlags.list` | `read` | List enabled feature flags for an organization. |
| `organizations.get` | `workos.api.organizations.get` | `read` | Get an Organization (GET /organizations/{id}). |
| `organizations.groups.create` | `workos.api.organizations.groups.create` | `write` | Create a group (POST /organizations/{organizationId}/groups). |
| `organizations.groups.delete` | `workos.api.organizations.groups.delete` | `destructive` | Delete a group (DELETE /organizations/{organizationId}/groups/{groupId}). |
| `organizations.groups.get` | `workos.api.organizations.groups.get` | `read` | Get a group (GET /organizations/{organizationId}/groups/{groupId}). |
| `organizations.groups.list` | `workos.api.organizations.groups.list` | `read` | List groups (GET /organizations/{organizationId}/groups). |
| `organizations.groups.update` | `workos.api.organizations.groups.update` | `write` | Update a group (PATCH /organizations/{organizationId}/groups/{groupId}). |
| `organizations.groupsOrganizationMemberships.create` | `workos.api.organizations.groupsOrganizationMemberships.create` | `write` | Add a member to a Group. |
| `organizations.groupsOrganizationMemberships.delete` | `workos.api.organizations.groupsOrganizationMemberships.delete` | `destructive` | Remove a member from a Group. |
| `organizations.groupsOrganizationMemberships.list` | `workos.api.organizations.groupsOrganizationMemberships.list` | `read` | List Group members (GET /organizations/{organizationId}/groups/{groupId}/organization-memberships). |
| `organizations.groupsOrganizationMemberships.update` | `workos.api.organizations.groupsOrganizationMemberships.update` | `write` | Update Group members. |
| `organizations.issuerTrusts.create` | `workos.api.organizations.issuerTrusts.create` | `write` | Create an issuer trust. |
| `organizations.issuerTrusts.delete` | `workos.api.organizations.issuerTrusts.delete` | `destructive` | Delete an issuer trust. |
| `organizations.issuerTrusts.get` | `workos.api.organizations.issuerTrusts.get` | `read` | Get an issuer trust (GET /organizations/{organization_id}/issuer_trusts/{id}). |
| `organizations.issuerTrusts.list` | `workos.api.organizations.issuerTrusts.list` | `read` | List issuer trusts (GET /organizations/{organization_id}/issuer_trusts). |
| `organizations.issuerTrusts.update` | `workos.api.organizations.issuerTrusts.update` | `write` | Update an issuer trust. |
| `organizations.itContacts.create` | `workos.api.organizations.itContacts.create` | `destructive` | Create an IT contact. |
| `organizations.itContacts.delete` | `workos.api.organizations.itContacts.delete` | `destructive` | Delete an IT contact. |
| `organizations.itContacts.invite` | `workos.api.organizations.itContacts.invite` | `destructive` | Invite an IT contact. |
| `organizations.itContacts.list` | `workos.api.organizations.itContacts.list` | `read` | List IT contacts (GET /organizations/{organization_id}/it_contacts). |
| `organizations.itContacts.revoke` | `workos.api.organizations.itContacts.revoke` | `destructive` | Revoke an IT contact's invitation. |
| `organizations.list` | `workos.api.organizations.list` | `read` | List Organizations (GET /organizations). |
| `organizations.replace` | `workos.api.organizations.replace` | `write` | Update an Organization. |
| `passwordReset.confirm` | `workos.api.passwordReset.confirm` | `destructive` | Reset the password (POST /user_management/password_reset/confirm). |
| `passwordReset.create` | `workos.api.passwordReset.create` | `destructive` | Create a password reset token. |
| `passwordReset.get` | `workos.api.passwordReset.get` | `destructive` | Get a password reset token. |
| `platform.teams.create` | `workos.api.platform.teams.create` | `destructive` | Create a team (POST /platform/teams). |
| `platform.teams.get` | `workos.api.platform.teams.get` | `read` | Get a team (GET /platform/teams/{team_id}). |
| `portal.generateLink.create` | `workos.api.portal.generateLink.create` | `write` | Generate a Portal Link. |
| `portal.revokeLink.create` | `workos.api.portal.revokeLink.create` | `destructive` | Revoke a Portal Link. |
| `protectedResources.agentBlueprints.delete` | `workos.api.protectedResources.agentBlueprints.delete` | `destructive` | Unlink an Agent Blueprint from a Protected Resource. |
| `protectedResources.agentBlueprints.replace` | `workos.api.protectedResources.agentBlueprints.replace` | `write` | Link an Agent Blueprint to a Protected Resource. |
| `protectedResources.create` | `workos.api.protectedResources.create` | `write` | Create a Protected Resource. |
| `protectedResources.delete` | `workos.api.protectedResources.delete` | `destructive` | Delete a Protected Resource. |
| `protectedResources.get` | `workos.api.protectedResources.get` | `read` | Get a Protected Resource. |
| `protectedResources.indicators.delete` | `workos.api.protectedResources.indicators.delete` | `destructive` | Detach a resource indicator from a Protected Resource. |
| `protectedResources.indicators.list` | `workos.api.protectedResources.indicators.list` | `read` | List resource indicators of a Protected Resource. |
| `protectedResources.indicators.replace` | `workos.api.protectedResources.indicators.replace` | `write` | Attach a resource indicator to a Protected Resource. |
| `protectedResources.list` | `workos.api.protectedResources.list` | `read` | List Protected Resources. |
| `protectedResources.permissions.create` | `workos.api.protectedResources.permissions.create` | `write` | Link permissions to a Protected Resource. |
| `protectedResources.permissions.delete` | `workos.api.protectedResources.permissions.delete` | `destructive` | Unlink a permission from a Protected Resource. |
| `protectedResources.permissions.list` | `workos.api.protectedResources.permissions.list` | `read` | List permissions of a Protected Resource. |
| `protectedResources.permissions.replace` | `workos.api.protectedResources.permissions.replace` | `write` | Link a permission to a Protected Resource. |
| `protectedResources.update` | `workos.api.protectedResources.update` | `write` | Update a Protected Resource. |
| `radar.attempts.create` | `workos.api.radar.attempts.create` | `write` | Create an attempt (POST /radar/attempts). |
| `radar.attempts.replace` | `workos.api.radar.attempts.replace` | `write` | Update a Radar attempt. |
| `radar.detections.get` | `workos.api.radar.detections.get` | `read` | Get a Radar detection. |
| `radar.lists.create` | `workos.api.radar.lists.create` | `write` | Add an entry to a Radar list. |
| `radar.lists.delete` | `workos.api.radar.lists.delete` | `destructive` | Remove an entry from a Radar list. |
| `radarChallenges.get` | `workos.api.radarChallenges.get` | `read` | Get Radar Challenge details. |
| `radarChallenges.send` | `workos.api.radarChallenges.send` | `destructive` | Send a Radar SMS challenge. |
| `redirectUris.create` | `workos.api.redirectUris.create` | `write` | Create a redirect URI. |
| `redirectUris.delete` | `workos.api.redirectUris.delete` | `destructive` | Delete a redirect URI. |
| `redirectUris.get` | `workos.api.redirectUris.get` | `read` | Get a redirect URI (GET /user_management/redirect_uris/{id}). |
| `redirectUris.list` | `workos.api.redirectUris.list` | `read` | List redirect URIs (GET /user_management/redirect_uris). |
| `redirectUris.update` | `workos.api.redirectUris.update` | `write` | Update a redirect URI. |
| `sessions.revoke` | `workos.api.sessions.revoke` | `destructive` | Revoke Session (POST /user_management/sessions/revoke). |
| `sso.logoutAuthorize.create` | `workos.api.sso.logoutAuthorize.create` | `write` | Logout Authorize (POST /sso/logout/authorize). |
| `users.apiKeys.create` | `workos.api.users.apiKeys.create` | `write` | Create an API key for a user. |
| `users.apiKeys.list` | `workos.api.users.apiKeys.list` | `read` | List API keys for a user. |
| `users.authFactors.create` | `workos.api.users.authFactors.create` | `write` | Enroll an authentication factor. |
| `users.authFactors.list` | `workos.api.users.authFactors.list` | `read` | List authentication factors. |
| `users.authorizedApplications.delete` | `workos.api.users.authorizedApplications.delete` | `destructive` | Delete an authorized application. |
| `users.authorizedApplications.list` | `workos.api.users.authorizedApplications.list` | `read` | List authorized applications. |
| `users.connectedAccounts.create` | `workos.api.users.connectedAccounts.create` | `write` | Import a connected account. |
| `users.connectedAccounts.delete` | `workos.api.users.connectedAccounts.delete` | `destructive` | Delete a connected account. |
| `users.connectedAccounts.get` | `workos.api.users.connectedAccounts.get` | `read` | Get a connected account. |
| `users.connectedAccounts.replace` | `workos.api.users.connectedAccounts.replace` | `write` | Update a connected account. |
| `users.create` | `workos.api.users.create` | `destructive` | Create a user (POST /user_management/users). |
| `users.dataProviders.list` | `workos.api.users.dataProviders.list` | `read` | List providers for a user. |
| `users.delete` | `workos.api.users.delete` | `destructive` | Delete a user (DELETE /user_management/users/{id}). |
| `users.emailChange.send` | `workos.api.users.emailChange.send` | `destructive` | Send email change code. |
| `users.emailChangeConfirm.create` | `workos.api.users.emailChangeConfirm.create` | `destructive` | Confirm email change. |
| `users.emailVerification.send` | `workos.api.users.emailVerification.send` | `destructive` | Send verification email. |
| `users.emailVerificationConfirm.create` | `workos.api.users.emailVerificationConfirm.create` | `destructive` | Verify email (POST /user_management/users/{id}/email_verification/confirm). |
| `users.externalId.get` | `workos.api.users.externalId.get` | `read` | Get a user by external ID. |
| `users.featureFlags.list` | `workos.api.users.featureFlags.list` | `read` | List enabled feature flags for a user. |
| `users.get` | `workos.api.users.get` | `read` | Get a user (GET /user_management/users/{id}). |
| `users.identities.getByProvider` | `workos.api.users.identities.getByProvider` | `read` | Get a user by identity. |
| `users.identities.list` | `workos.api.users.identities.list` | `read` | Get user identities (GET /user_management/users/{id}/identities). |
| `users.list` | `workos.api.users.list` | `read` | List users (GET /user_management/users). |
| `users.sessions.list` | `workos.api.users.sessions.list` | `read` | List sessions (GET /user_management/users/{id}/sessions). |
| `users.update` | `workos.api.users.update` | `destructive` | Update a user (PUT /user_management/users/{id}). |
| `vault.keys.delete` | `workos.api.vault.keys.delete` | `destructive` | Delete a key (DELETE /vault/v1/keys/{id}). |
| `vault.keys.get` | `workos.api.vault.keys.get` | `read` | Get a key (GET /vault/v1/keys/{id}). |
| `vault.keys.list` | `workos.api.vault.keys.list` | `read` | List keys (GET /vault/v1/keys). |
| `vault.keys.rekey` | `workos.api.vault.keys.rekey` | `destructive` | Re-encrypt a data key. |
| `vault.keys.replace` | `workos.api.vault.keys.replace` | `destructive` | Update a key's rotation period. |
| `vault.keysDataKey.create` | `workos.api.vault.keysDataKey.create` | `write` | Create a data key (POST /vault/v1/keys/data-key). |
| `vault.keysDecrypt.create` | `workos.api.vault.keysDecrypt.create` | `read` | Decrypt a data key (POST /vault/v1/keys/decrypt). |
| `vault.keysMetadata.replace` | `workos.api.vault.keysMetadata.replace` | `read` | Get keys by context (PUT /vault/v1/keys/metadata). |
| `vault.kv.create` | `workos.api.vault.kv.create` | `write` | Create an object (POST /vault/v1/kv). |
| `vault.kv.delete` | `workos.api.vault.kv.delete` | `destructive` | Delete an object (DELETE /vault/v1/kv/{id}). |
| `vault.kv.get` | `workos.api.vault.kv.get` | `read` | Read an object by ID. |
| `vault.kv.list` | `workos.api.vault.kv.list` | `read` | List objects (GET /vault/v1/kv). |
| `vault.kv.replace` | `workos.api.vault.kv.replace` | `write` | Update an object (PUT /vault/v1/kv/{id}). |
| `vault.kvMetadata.get` | `workos.api.vault.kvMetadata.get` | `read` | Describe an object (GET /vault/v1/kv/{id}/metadata). |
| `vault.kvName.get` | `workos.api.vault.kvName.get` | `read` | Read an object by name. |
| `vault.kvVersions.list` | `workos.api.vault.kvVersions.list` | `read` | List object versions. |
| `waitlistEntries.approve` | `workos.api.waitlistEntries.approve` | `destructive` | Approve a waitlist entry. |
| `waitlistEntries.delete` | `workos.api.waitlistEntries.delete` | `destructive` | Delete a waitlist entry. |
| `waitlistEntries.deny.create` | `workos.api.waitlistEntries.deny.create` | `write` | Deny a waitlist entry. |
| `waitlists.entries.create` | `workos.api.waitlists.entries.create` | `destructive` | Create a waitlist entry. |
| `waitlists.entries.list` | `workos.api.waitlists.entries.list` | `read` | List waitlist entries. |
| `waitlists.get` | `workos.api.waitlists.get` | `read` | Get a waitlist (GET /user_management/waitlists/{id}). |
| `waitlists.list` | `workos.api.waitlists.list` | `read` | List waitlists (GET /user_management/waitlists). |
| `webhookEndpoints.create` | `workos.api.webhookEndpoints.create` | `write` | Create a Webhook Endpoint. |
| `webhookEndpoints.delete` | `workos.api.webhookEndpoints.delete` | `destructive` | Delete a Webhook Endpoint. |
| `webhookEndpoints.get` | `workos.api.webhookEndpoints.get` | `destructive` | Get a Webhook Endpoint. |
| `webhookEndpoints.list` | `workos.api.webhookEndpoints.list` | `destructive` | List Webhook Endpoints. |
| `webhookEndpoints.update` | `workos.api.webhookEndpoints.update` | `write` | Update a Webhook Endpoint. |
| `widgets.token.create` | `workos.api.widgets.token.create` | `write` | Generate a widget token. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 138 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/workos

## License

Apache-2.0
