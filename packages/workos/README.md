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
| `agents.blueprints.tokens.create` | `workos.api.agents.blueprints.tokens.create` | `write` | Mint an agent token (POST /agents/blueprints/{agent_blueprint_id}/tokens). |
| `agents.blueprints.tokens.validate` | `workos.api.agents.blueprints.tokens.validate` | `write` | Validate an agent token. |
| `agents.blueprints.update` | `workos.api.agents.blueprints.update` | `write` | Update an agent blueprint. |
| `agents.claims.attempts.update` | `workos.api.agents.claims.attempts.update` | `write` | Link a claim attempt to an external user. |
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
| `apiKeys.expire.create` | `workos.api.apiKeys.expire.create` | `destructive` | Expire an API key (POST /api_keys/{id}/expire). |
| `apiKeys.validations.create` | `workos.api.apiKeys.validations.create` | `read` | Validate API key (POST /api_keys/validations). |
| `auditLogs.actions.list` | `workos.api.auditLogs.actions.list` | `read` | List Actions (GET /audit_logs/actions). |
| `auditLogs.actions.schemas.create` | `workos.api.auditLogs.actions.schemas.create` | `write` | Create Schema (POST /audit_logs/actions/{actionName}/schemas). |
| `auditLogs.actions.schemas.list` | `workos.api.auditLogs.actions.schemas.list` | `read` | List Schemas (GET /audit_logs/actions/{actionName}/schemas). |
| `auditLogs.events.create` | `workos.api.auditLogs.events.create` | `write` | Create Event (POST /audit_logs/events). |
| `auditLogs.exports.create` | `workos.api.auditLogs.exports.create` | `write` | Create Export (POST /audit_logs/exports). |
| `auditLogs.exports.get` | `workos.api.auditLogs.exports.get` | `read` | Get Export (GET /audit_logs/exports/{auditLogExportId}). |
| `auth.challenges.verify` | `workos.api.auth.challenges.verify` | `write` | Verify Challenge (POST /auth/challenges/{id}/verify). |
| `auth.factors.challenge.create` | `workos.api.auth.factors.challenge.create` | `write` | Challenge Factor (POST /auth/factors/{id}/challenge). |
| `auth.factors.delete` | `workos.api.auth.factors.delete` | `destructive` | Delete Factor (DELETE /auth/factors/{id}). |
| `auth.factors.enroll.create` | `workos.api.auth.factors.enroll.create` | `write` | Enroll Factor (POST /auth/factors/enroll). |
| `auth.factors.get` | `workos.api.auth.factors.get` | `read` | Get Factor (GET /auth/factors/{id}). |
| `authenticate.create` | `workos.api.authenticate.create` | `write` | Authenticate (POST /user_management/authenticate). |
| `authkit.oauth2.complete.create` | `workos.api.authkit.oauth2.complete.create` | `write` | Complete external authentication. |
| `authkitOauthResources.create` | `workos.api.authkitOauthResources.create` | `write` | Create an MCP resource indicator. |
| `authkitOauthResources.delete` | `workos.api.authkitOauthResources.delete` | `destructive` | Delete an MCP resource indicator. |
| `authkitOauthResources.list` | `workos.api.authkitOauthResources.list` | `read` | List MCP resource indicators. |
| `authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment` | `workos.api.authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignment` | `destructive` | Remove a group role assignment. |
| `authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments` | `workos.api.authorization.groups.roleAssignments.authorizationGroupRoleAssignmentsControllerRemoveGroupRoleAssignments` | `destructive` | Remove group role assignments by criteria. |
| `authorization.groups.roleAssignments.create` | `workos.api.authorization.groups.roleAssignments.create` | `write` | Assign a role to a group. |
| `authorization.groups.roleAssignments.get` | `workos.api.authorization.groups.roleAssignments.get` | `read` | Get a group role assignment. |
| `authorization.groups.roleAssignments.list` | `workos.api.authorization.groups.roleAssignments.list` | `read` | List role assignments for a group. |
| `authorization.groups.roleAssignments.replace` | `workos.api.authorization.groups.roleAssignments.replace` | `write` | Replace all role assignments for a group. |
| `authorization.groups.roleAssignments.update` | `workos.api.authorization.groups.roleAssignments.update` | `write` | Update role assignments for a group. |
| `authorization.organizationMemberships.check.create` | `workos.api.authorization.organizationMemberships.check.create` | `read` | Check authorization (POST /authorization/organization_memberships/{organization_membership_id}/check). |
| `authorization.organizationMemberships.resources.list` | `workos.api.authorization.organizationMemberships.resources.list` | `read` | List resources for organization membership. |
| `authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions` | `workos.api.authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissions` | `read` | List effective permissions for an organization membership on a resource. |
| `authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId` | `workos.api.authorization.organizationMemberships.resources.permissions.authorizationControllerListEffectivePermissionsByExternalId` | `read` | List effective permissions for an organization membership on a resource by external ID. |
| `authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria` | `workos.api.authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleByCriteria` | `destructive` | Remove a role assignment. |
| `authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById` | `workos.api.authorization.organizationMemberships.roleAssignments.authorizationRoleAssignmentsControllerRemoveRoleById` | `destructive` | Remove a role assignment by ID. |
| `authorization.organizationMemberships.roleAssignments.create` | `workos.api.authorization.organizationMemberships.roleAssignments.create` | `write` | Assign a role (POST /authorization/organization_memberships/{organization_membership_id}/role_assignments). |
| `authorization.organizationMemberships.roleAssignments.list` | `workos.api.authorization.organizationMemberships.roleAssignments.list` | `read` | List role assignments. |
| `authorization.organizationMemberships.roleAssignments.update` | `workos.api.authorization.organizationMemberships.roleAssignments.update` | `write` | Update role assignments for an organization membership. |
| `authorization.organizations.resources.delete` | `workos.api.authorization.organizations.resources.delete` | `destructive` | Delete an authorization resource by external ID. |
| `authorization.organizations.resources.get` | `workos.api.authorization.organizations.resources.get` | `read` | Get a resource by external ID. |
| `authorization.organizations.resources.organizationMemberships.list` | `workos.api.authorization.organizations.resources.organizationMemberships.list` | `read` | List memberships for a resource by external ID. |
| `authorization.organizations.resources.roleAssignments.list` | `workos.api.authorization.organizations.resources.roleAssignments.list` | `read` | List role assignments for a resource by external ID. |
| `authorization.organizations.resources.update` | `workos.api.authorization.organizations.resources.update` | `write` | Update a resource by external ID. |
| `authorization.organizations.roles.create` | `workos.api.authorization.organizations.roles.create` | `write` | Create a custom role. |
| `authorization.organizations.roles.delete` | `workos.api.authorization.organizations.roles.delete` | `destructive` | Delete a custom role. |
| `authorization.organizations.roles.get` | `workos.api.authorization.organizations.roles.get` | `read` | Get a custom role (GET /authorization/organizations/{organizationId}/roles/{slug}). |
| `authorization.organizations.roles.list` | `workos.api.authorization.organizations.roles.list` | `read` | List custom roles (GET /authorization/organizations/{organizationId}/roles). |
| `authorization.organizations.roles.permissions.create` | `workos.api.authorization.organizations.roles.permissions.create` | `write` | Add a permission to a custom role. |
| `authorization.organizations.roles.permissions.delete` | `workos.api.authorization.organizations.roles.permissions.delete` | `destructive` | Remove a permission from a custom role. |
| `authorization.organizations.roles.permissions.replace` | `workos.api.authorization.organizations.roles.permissions.replace` | `write` | Set permissions for a custom role. |
| `authorization.organizations.roles.update` | `workos.api.authorization.organizations.roles.update` | `write` | Update a custom role. |
| `authorization.permissions.create` | `workos.api.authorization.permissions.create` | `write` | Create a permission (POST /authorization/permissions). |
| `authorization.permissions.delete` | `workos.api.authorization.permissions.delete` | `destructive` | Delete a permission (DELETE /authorization/permissions/{slug}). |
| `authorization.permissions.get` | `workos.api.authorization.permissions.get` | `read` | Get a permission (GET /authorization/permissions/{slug}). |
| `authorization.permissions.list` | `workos.api.authorization.permissions.list` | `read` | List permissions (GET /authorization/permissions). |
| `authorization.permissions.update` | `workos.api.authorization.permissions.update` | `write` | Update a permission (PATCH /authorization/permissions/{slug}). |
| `authorization.resources.create` | `workos.api.authorization.resources.create` | `write` | Create an authorization resource. |
| `authorization.resources.delete` | `workos.api.authorization.resources.delete` | `destructive` | Delete an authorization resource. |
| `authorization.resources.get` | `workos.api.authorization.resources.get` | `read` | Get a resource (GET /authorization/resources/{resource_id}). |
| `authorization.resources.list` | `workos.api.authorization.resources.list` | `read` | List resources (GET /authorization/resources). |
| `authorization.resources.organizationMemberships.list` | `workos.api.authorization.resources.organizationMemberships.list` | `read` | List organization memberships for resource. |
| `authorization.resources.roleAssignments.list` | `workos.api.authorization.resources.roleAssignments.list` | `read` | List role assignments for a resource. |
| `authorization.resources.update` | `workos.api.authorization.resources.update` | `write` | Update a resource (PATCH /authorization/resources/{resource_id}). |
| `authorization.roles.create` | `workos.api.authorization.roles.create` | `write` | Create an environment role. |
| `authorization.roles.get` | `workos.api.authorization.roles.get` | `read` | Get an environment role. |
| `authorization.roles.list` | `workos.api.authorization.roles.list` | `read` | List environment roles. |
| `authorization.roles.permissions.create` | `workos.api.authorization.roles.permissions.create` | `write` | Add a permission to an environment role. |
| `authorization.roles.permissions.replace` | `workos.api.authorization.roles.permissions.replace` | `write` | Set permissions for an environment role. |
| `authorization.roles.update` | `workos.api.authorization.roles.update` | `write` | Update an environment role. |
| `client.token.create` | `workos.api.client.token.create` | `write` | Generate a Widgets API token. |
| `connect.applications.clientSecrets.create` | `workos.api.connect.applications.clientSecrets.create` | `write` | Create a new client secret for a Connect Application. |
| `connect.applications.clientSecrets.list` | `workos.api.connect.applications.clientSecrets.list` | `read` | List Client Secrets for a Connect Application. |
| `connect.applications.create` | `workos.api.connect.applications.create` | `write` | Create a Connect Application. |
| `connect.applications.delete` | `workos.api.connect.applications.delete` | `destructive` | Delete a Connect Application. |
| `connect.applications.get` | `workos.api.connect.applications.get` | `read` | Get a Connect Application. |
| `connect.applications.list` | `workos.api.connect.applications.list` | `read` | List Connect Applications. |
| `connect.applications.replace` | `workos.api.connect.applications.replace` | `write` | Update a Connect Application. |
| `connect.clientSecrets.delete` | `workos.api.connect.clientSecrets.delete` | `destructive` | Delete a Client Secret. |
| `connections.create` | `workos.api.connections.create` | `write` | Create a Connection (POST /connections). |
| `connections.delete` | `workos.api.connections.delete` | `destructive` | Delete a Connection (DELETE /connections/{id}). |
| `connections.get` | `workos.api.connections.get` | `read` | Get a Connection (GET /connections/{id}). |
| `connections.list` | `workos.api.connections.list` | `read` | List Connections (GET /connections). |
| `connections.samlIdpSigningCerts.create` | `workos.api.connections.samlIdpSigningCerts.create` | `write` | Create an IdP signing certificate. |
| `connections.samlIdpSigningCerts.delete` | `workos.api.connections.samlIdpSigningCerts.delete` | `destructive` | Delete an IdP signing certificate. |
| `connections.samlIdpSigningCerts.list` | `workos.api.connections.samlIdpSigningCerts.list` | `read` | List IdP signing certificates. |
| `connections.samlSpEncryptionCerts.create` | `workos.api.connections.samlSpEncryptionCerts.create` | `write` | Create an SP encryption certificate. |
| `connections.samlSpEncryptionCerts.delete` | `workos.api.connections.samlSpEncryptionCerts.delete` | `destructive` | Delete an SP encryption certificate. |
| `connections.samlSpEncryptionCerts.list` | `workos.api.connections.samlSpEncryptionCerts.list` | `read` | List SP encryption certificates. |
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
| `dataIntegrations.token.create` | `workos.api.dataIntegrations.token.create` | `write` | Get an access token for a connected account. |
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
| `featureFlags.disable.replace` | `workos.api.featureFlags.disable.replace` | `write` | Disable a feature flag. |
| `featureFlags.enable.replace` | `workos.api.featureFlags.enable.replace` | `write` | Enable a feature flag. |
| `featureFlags.get` | `workos.api.featureFlags.get` | `read` | Get a feature flag (GET /feature-flags/{slug}). |
| `featureFlags.list` | `workos.api.featureFlags.list` | `read` | List feature flags (GET /feature-flags). |
| `featureFlags.targets.create` | `workos.api.featureFlags.targets.create` | `write` | Add a feature flag target. |
| `featureFlags.targets.delete` | `workos.api.featureFlags.targets.delete` | `destructive` | Remove a feature flag target. |
| `invitations.accept.create` | `workos.api.invitations.accept.create` | `write` | Accept an invitation. |
| `invitations.byToken.get` | `workos.api.invitations.byToken.get` | `read` | Find an invitation by token. |
| `invitations.create` | `workos.api.invitations.create` | `destructive` | Send an invitation (POST /user_management/invitations). |
| `invitations.get` | `workos.api.invitations.get` | `read` | Get an invitation (GET /user_management/invitations/{id}). |
| `invitations.list` | `workos.api.invitations.list` | `read` | List invitations (GET /user_management/invitations). |
| `invitations.resend.create` | `workos.api.invitations.resend.create` | `destructive` | Resend an invitation. |
| `invitations.revoke` | `workos.api.invitations.revoke` | `destructive` | Revoke an invitation. |
| `jwtTemplate.list` | `workos.api.jwtTemplate.list` | `read` | Get JWT template (GET /user_management/jwt_template). |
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
| `organizationMemberships.deactivate.replace` | `workos.api.organizationMemberships.deactivate.replace` | `write` | Deactivate an organization membership. |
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
| `organizations.connectedAccounts.create` | `workos.api.organizations.connectedAccounts.create` | `destructive` | Import an organization connected account. |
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
| `organizations.groups.organizationMemberships.create` | `workos.api.organizations.groups.organizationMemberships.create` | `write` | Add a member to a Group. |
| `organizations.groups.organizationMemberships.delete` | `workos.api.organizations.groups.organizationMemberships.delete` | `destructive` | Remove a member from a Group. |
| `organizations.groups.organizationMemberships.list` | `workos.api.organizations.groups.organizationMemberships.list` | `read` | List Group members (GET /organizations/{organizationId}/groups/{groupId}/organization-memberships). |
| `organizations.groups.organizationMemberships.update` | `workos.api.organizations.groups.organizationMemberships.update` | `write` | Update Group members. |
| `organizations.groups.update` | `workos.api.organizations.groups.update` | `write` | Update a group (PATCH /organizations/{organizationId}/groups/{groupId}). |
| `organizations.issuerTrusts.create` | `workos.api.organizations.issuerTrusts.create` | `write` | Create an issuer trust. |
| `organizations.issuerTrusts.delete` | `workos.api.organizations.issuerTrusts.delete` | `destructive` | Delete an issuer trust. |
| `organizations.issuerTrusts.get` | `workos.api.organizations.issuerTrusts.get` | `read` | Get an issuer trust (GET /organizations/{organization_id}/issuer_trusts/{id}). |
| `organizations.issuerTrusts.list` | `workos.api.organizations.issuerTrusts.list` | `read` | List issuer trusts (GET /organizations/{organization_id}/issuer_trusts). |
| `organizations.issuerTrusts.update` | `workos.api.organizations.issuerTrusts.update` | `write` | Update an issuer trust. |
| `organizations.itContacts.create` | `workos.api.organizations.itContacts.create` | `write` | Create an IT contact. |
| `organizations.itContacts.delete` | `workos.api.organizations.itContacts.delete` | `destructive` | Delete an IT contact. |
| `organizations.itContacts.invite.create` | `workos.api.organizations.itContacts.invite.create` | `destructive` | Invite an IT contact. |
| `organizations.itContacts.list` | `workos.api.organizations.itContacts.list` | `read` | List IT contacts (GET /organizations/{organization_id}/it_contacts). |
| `organizations.itContacts.revoke` | `workos.api.organizations.itContacts.revoke` | `destructive` | Revoke an IT contact's invitation. |
| `organizations.list` | `workos.api.organizations.list` | `read` | List Organizations (GET /organizations). |
| `organizations.replace` | `workos.api.organizations.replace` | `write` | Update an Organization. |
| `passwordReset.confirm.create` | `workos.api.passwordReset.confirm.create` | `destructive` | Reset the password (POST /user_management/password_reset/confirm). |
| `passwordReset.create` | `workos.api.passwordReset.create` | `destructive` | Create a password reset token. |
| `passwordReset.get` | `workos.api.passwordReset.get` | `read` | Get a password reset token. |
| `platform.teams.create` | `workos.api.platform.teams.create` | `write` | Create a team (POST /platform/teams). |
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
| `radarChallenges.create` | `workos.api.radarChallenges.create` | `destructive` | Send a Radar SMS challenge. |
| `radarChallenges.get` | `workos.api.radarChallenges.get` | `read` | Get Radar Challenge details. |
| `redirectUris.create` | `workos.api.redirectUris.create` | `write` | Create a redirect URI. |
| `redirectUris.delete` | `workos.api.redirectUris.delete` | `destructive` | Delete a redirect URI. |
| `redirectUris.get` | `workos.api.redirectUris.get` | `read` | Get a redirect URI (GET /user_management/redirect_uris/{id}). |
| `redirectUris.list` | `workos.api.redirectUris.list` | `read` | List redirect URIs (GET /user_management/redirect_uris). |
| `redirectUris.update` | `workos.api.redirectUris.update` | `write` | Update a redirect URI. |
| `sessions.revoke` | `workos.api.sessions.revoke` | `destructive` | Revoke Session (POST /user_management/sessions/revoke). |
| `sso.logout.authorize.create` | `workos.api.sso.logout.authorize.create` | `write` | Logout Authorize (POST /sso/logout/authorize). |
| `users.apiKeys.create` | `workos.api.users.apiKeys.create` | `write` | Create an API key for a user. |
| `users.apiKeys.list` | `workos.api.users.apiKeys.list` | `read` | List API keys for a user. |
| `users.authFactors.create` | `workos.api.users.authFactors.create` | `write` | Enroll an authentication factor. |
| `users.authFactors.list` | `workos.api.users.authFactors.list` | `read` | List authentication factors. |
| `users.authorizedApplications.delete` | `workos.api.users.authorizedApplications.delete` | `destructive` | Delete an authorized application. |
| `users.authorizedApplications.list` | `workos.api.users.authorizedApplications.list` | `read` | List authorized applications. |
| `users.connectedAccounts.create` | `workos.api.users.connectedAccounts.create` | `destructive` | Import a connected account. |
| `users.connectedAccounts.delete` | `workos.api.users.connectedAccounts.delete` | `destructive` | Delete a connected account. |
| `users.connectedAccounts.get` | `workos.api.users.connectedAccounts.get` | `read` | Get a connected account. |
| `users.connectedAccounts.replace` | `workos.api.users.connectedAccounts.replace` | `write` | Update a connected account. |
| `users.create` | `workos.api.users.create` | `write` | Create a user (POST /user_management/users). |
| `users.dataProviders.list` | `workos.api.users.dataProviders.list` | `read` | List providers for a user. |
| `users.delete` | `workos.api.users.delete` | `destructive` | Delete a user (DELETE /user_management/users/{id}). |
| `users.emailChange.confirm.create` | `workos.api.users.emailChange.confirm.create` | `write` | Confirm email change. |
| `users.emailChange.send` | `workos.api.users.emailChange.send` | `destructive` | Send email change code. |
| `users.emailVerification.confirm.create` | `workos.api.users.emailVerification.confirm.create` | `write` | Verify email (POST /user_management/users/{id}/email_verification/confirm). |
| `users.emailVerification.send` | `workos.api.users.emailVerification.send` | `destructive` | Send verification email. |
| `users.externalId.get` | `workos.api.users.externalId.get` | `read` | Get a user by external ID. |
| `users.featureFlags.list` | `workos.api.users.featureFlags.list` | `read` | List enabled feature flags for a user. |
| `users.get` | `workos.api.users.get` | `read` | Get a user (GET /user_management/users/{id}). |
| `users.identities.userlandUserIdentitiesControllerGet` | `workos.api.users.identities.userlandUserIdentitiesControllerGet` | `read` | Get user identities (GET /user_management/users/{id}/identities). |
| `users.identities.userlandUserIdentitiesControllerGetByIdentity` | `workos.api.users.identities.userlandUserIdentitiesControllerGetByIdentity` | `read` | Get a user by identity. |
| `users.list` | `workos.api.users.list` | `read` | List users (GET /user_management/users). |
| `users.sessions.list` | `workos.api.users.sessions.list` | `read` | List sessions (GET /user_management/users/{id}/sessions). |
| `users.update` | `workos.api.users.update` | `write` | Update a user (PUT /user_management/users/{id}). |
| `vault.v1.keys.dataKey.create` | `workos.api.vault.v1.keys.dataKey.create` | `write` | Create a data key (POST /vault/v1/keys/data-key). |
| `vault.v1.keys.decrypt.create` | `workos.api.vault.v1.keys.decrypt.create` | `read` | Decrypt a data key (POST /vault/v1/keys/decrypt). |
| `vault.v1.keys.delete` | `workos.api.vault.v1.keys.delete` | `destructive` | Delete a key (DELETE /vault/v1/keys/{id}). |
| `vault.v1.keys.get` | `workos.api.vault.v1.keys.get` | `read` | Get a key (GET /vault/v1/keys/{id}). |
| `vault.v1.keys.list` | `workos.api.vault.v1.keys.list` | `read` | List keys (GET /vault/v1/keys). |
| `vault.v1.keys.metadata.replace` | `workos.api.vault.v1.keys.metadata.replace` | `read` | Get keys by context (PUT /vault/v1/keys/metadata). |
| `vault.v1.keys.rekey.create` | `workos.api.vault.v1.keys.rekey.create` | `destructive` | Re-encrypt a data key. |
| `vault.v1.keys.replace` | `workos.api.vault.v1.keys.replace` | `destructive` | Update a key's rotation period. |
| `vault.v1.kv.create` | `workos.api.vault.v1.kv.create` | `write` | Create an object (POST /vault/v1/kv). |
| `vault.v1.kv.delete` | `workos.api.vault.v1.kv.delete` | `destructive` | Delete an object (DELETE /vault/v1/kv/{id}). |
| `vault.v1.kv.get` | `workos.api.vault.v1.kv.get` | `read` | Read an object by ID. |
| `vault.v1.kv.list` | `workos.api.vault.v1.kv.list` | `read` | List objects (GET /vault/v1/kv). |
| `vault.v1.kv.metadata.get` | `workos.api.vault.v1.kv.metadata.get` | `read` | Describe an object (GET /vault/v1/kv/{id}/metadata). |
| `vault.v1.kv.name.get` | `workos.api.vault.v1.kv.name.get` | `read` | Read an object by name. |
| `vault.v1.kv.replace` | `workos.api.vault.v1.kv.replace` | `write` | Update an object (PUT /vault/v1/kv/{id}). |
| `vault.v1.kv.versions.list` | `workos.api.vault.v1.kv.versions.list` | `read` | List object versions. |
| `waitlistEntries.approve.create` | `workos.api.waitlistEntries.approve.create` | `destructive` | Approve a waitlist entry. |
| `waitlistEntries.delete` | `workos.api.waitlistEntries.delete` | `destructive` | Delete a waitlist entry. |
| `waitlistEntries.deny.create` | `workos.api.waitlistEntries.deny.create` | `write` | Deny a waitlist entry. |
| `waitlists.entries.create` | `workos.api.waitlists.entries.create` | `destructive` | Create a waitlist entry. |
| `waitlists.entries.list` | `workos.api.waitlists.entries.list` | `read` | List waitlist entries. |
| `waitlists.get` | `workos.api.waitlists.get` | `read` | Get a waitlist (GET /user_management/waitlists/{id}). |
| `waitlists.list` | `workos.api.waitlists.list` | `read` | List waitlists (GET /user_management/waitlists). |
| `webhookEndpoints.create` | `workos.api.webhookEndpoints.create` | `write` | Create a Webhook Endpoint. |
| `webhookEndpoints.delete` | `workos.api.webhookEndpoints.delete` | `destructive` | Delete a Webhook Endpoint. |
| `webhookEndpoints.get` | `workos.api.webhookEndpoints.get` | `read` | Get a Webhook Endpoint. |
| `webhookEndpoints.list` | `workos.api.webhookEndpoints.list` | `read` | List Webhook Endpoints. |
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
