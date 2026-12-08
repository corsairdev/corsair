# @corsair-dev/auth0

Manage Auth0 users, applications, organizations, connections, roles and tenant settings with the Management API v2.

## Install

```bash
pnpm add @corsair-dev/auth0
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.create` | `auth0.api.actions.create` | `write` | Create an action (POST /actions/actions). |
| `actions.delete` | `auth0.api.actions.delete` | `destructive` | Delete an action (DELETE /actions/actions/{id}). |
| `actions.deploy` | `auth0.api.actions.deploy` | `destructive` | Deploy an action (POST /actions/actions/{id}/deploy). |
| `actions.executions.get` | `auth0.api.actions.executions.get` | `read` | Get an execution (GET /actions/executions/{id}). |
| `actions.get` | `auth0.api.actions.get` | `read` | Get an action (GET /actions/actions/{id}). |
| `actions.list` | `auth0.api.actions.list` | `read` | Get actions (GET /actions/actions). |
| `actions.moduleActions.list` | `auth0.api.actions.moduleActions.list` | `read` | List all actions using an Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.create` | `auth0.api.actions.modules.create` | `write` | Create a new Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.delete` | `auth0.api.actions.modules.delete` | `destructive` | Delete a specific Actions Module by ID. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.get` | `auth0.api.actions.modules.get` | `read` | Get a specific Actions Module by ID. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.list` | `auth0.api.actions.modules.list` | `read` | List Actions Modules. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.rollback` | `auth0.api.actions.modules.rollback` | `write` | Rollback an Actions Module to a previous version. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modules.update` | `auth0.api.actions.modules.update` | `write` | Update a specific Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modulesVersions.create` | `auth0.api.actions.modulesVersions.create` | `write` | Create a new version of an Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modulesVersions.get` | `auth0.api.actions.modulesVersions.get` | `read` | Get a specific version of an Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.modulesVersions.list` | `auth0.api.actions.modulesVersions.list` | `read` | List all versions of an Actions Module. Early access. Requires the feature to be enabled on the tenant. |
| `actions.test` | `auth0.api.actions.test` | `write` | Test an Action (POST /actions/actions/{id}/test). |
| `actions.triggers.get` | `auth0.api.actions.triggers.get` | `read` | Get triggers (GET /actions/triggers). |
| `actions.triggersBindings.list` | `auth0.api.actions.triggersBindings.list` | `read` | Get trigger bindings. |
| `actions.triggersBindings.update` | `auth0.api.actions.triggersBindings.update` | `write` | Update trigger bindings. |
| `actions.update` | `auth0.api.actions.update` | `write` | Update an action (PATCH /actions/actions/{id}). |
| `actions.versions.deploy` | `auth0.api.actions.versions.deploy` | `destructive` | Roll back to a previous action version. |
| `actions.versions.get` | `auth0.api.actions.versions.get` | `read` | Get a specific version of an action. |
| `actions.versions.list` | `auth0.api.actions.versions.list` | `read` | Get an action's versions. |
| `agents.create` | `auth0.api.agents.create` | `write` | Create an agent (POST /agents). Early access. Requires the feature to be enabled on the tenant. |
| `agents.delete` | `auth0.api.agents.delete` | `destructive` | Delete an agent (DELETE /agents/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `agents.get` | `auth0.api.agents.get` | `read` | Get an agent (GET /agents/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `agents.list` | `auth0.api.agents.list` | `read` | Get agents (GET /agents). Early access. Requires the feature to be enabled on the tenant. |
| `agents.update` | `auth0.api.agents.update` | `write` | Update an agent (PATCH /agents/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `anomaly.blocksIps.delete` | `auth0.api.anomaly.blocksIps.delete` | `destructive` | Remove the blocked IP address. |
| `anomaly.blocksIps.get` | `auth0.api.anomaly.blocksIps.get` | `read` | Check if an IP address is blocked. |
| `attackProtection.botDetection.get` | `auth0.api.attackProtection.botDetection.get` | `read` | Get Bot Detection settings. |
| `attackProtection.botDetection.update` | `auth0.api.attackProtection.botDetection.update` | `write` | Update Bot Detection settings. |
| `attackProtection.breachedPasswordDetection.get` | `auth0.api.attackProtection.breachedPasswordDetection.get` | `read` | Get Breached Password Detection settings. |
| `attackProtection.breachedPasswordDetection.update` | `auth0.api.attackProtection.breachedPasswordDetection.update` | `write` | Update Breached Password Detection settings. |
| `attackProtection.bruteForceProtection.get` | `auth0.api.attackProtection.bruteForceProtection.get` | `read` | Get Brute-force settings. |
| `attackProtection.bruteForceProtection.update` | `auth0.api.attackProtection.bruteForceProtection.update` | `write` | Update Brute-force settings. |
| `attackProtection.captcha.get` | `auth0.api.attackProtection.captcha.get` | `read` | Get the CAPTCHA configuration for a tenant. |
| `attackProtection.captcha.update` | `auth0.api.attackProtection.captcha.update` | `write` | Partial Update for CAPTCHA Configuration. |
| `attackProtection.phoneProviderProtection.get` | `auth0.api.attackProtection.phoneProviderProtection.get` | `read` | Get Phone Provider Protection settings. |
| `attackProtection.phoneProviderProtection.update` | `auth0.api.attackProtection.phoneProviderProtection.update` | `write` | Update Phone Provider Protection settings. |
| `attackProtection.suspiciousIpThrottling.get` | `auth0.api.attackProtection.suspiciousIpThrottling.get` | `read` | Get Suspicious IP Throttling settings. |
| `attackProtection.suspiciousIpThrottling.update` | `auth0.api.attackProtection.suspiciousIpThrottling.update` | `write` | Update Suspicious IP Throttling settings. |
| `branding.list` | `auth0.api.branding.list` | `read` | Get branding settings. |
| `branding.phoneProviders.create` | `auth0.api.branding.phoneProviders.create` | `write` | Configure the phone provider. |
| `branding.phoneProviders.delete` | `auth0.api.branding.phoneProviders.delete` | `destructive` | Deletes a Phone Provider. |
| `branding.phoneProviders.get` | `auth0.api.branding.phoneProviders.get` | `read` | Get a phone provider. |
| `branding.phoneProviders.list` | `auth0.api.branding.phoneProviders.list` | `read` | Get a list of phone providers. |
| `branding.phoneProviders.try` | `auth0.api.branding.phoneProviders.try` | `write` | Send a test phone notification for the configured provider. |
| `branding.phoneProviders.update` | `auth0.api.branding.phoneProviders.update` | `write` | Update the phone provider. |
| `branding.phoneTemplates.create` | `auth0.api.branding.phoneTemplates.create` | `write` | Create a phone notification template. |
| `branding.phoneTemplates.delete` | `auth0.api.branding.phoneTemplates.delete` | `destructive` | Delete a phone notification template. |
| `branding.phoneTemplates.get` | `auth0.api.branding.phoneTemplates.get` | `read` | Get a phone notification template. |
| `branding.phoneTemplates.list` | `auth0.api.branding.phoneTemplates.list` | `read` | Get a list of phone notification templates. |
| `branding.phoneTemplates.reset` | `auth0.api.branding.phoneTemplates.reset` | `destructive` | Resets a phone notification template values. |
| `branding.phoneTemplates.try` | `auth0.api.branding.phoneTemplates.try` | `write` | Send a test phone notification for the configured template. |
| `branding.phoneTemplates.update` | `auth0.api.branding.phoneTemplates.update` | `write` | Update a phone notification template. |
| `branding.templatesUniversalLogin.delete` | `auth0.api.branding.templatesUniversalLogin.delete` | `destructive` | Delete template for New Universal Login Experience. |
| `branding.templatesUniversalLogin.get` | `auth0.api.branding.templatesUniversalLogin.get` | `read` | Get template for New Universal Login Experience. |
| `branding.templatesUniversalLogin.replace` | `auth0.api.branding.templatesUniversalLogin.replace` | `write` | Set template for New Universal Login Experience. |
| `branding.themes.create` | `auth0.api.branding.themes.create` | `write` | Create branding theme. |
| `branding.themes.delete` | `auth0.api.branding.themes.delete` | `destructive` | Delete branding theme. |
| `branding.themes.get` | `auth0.api.branding.themes.get` | `read` | Get branding theme (GET /branding/themes/{themeId}). |
| `branding.themes.update` | `auth0.api.branding.themes.update` | `write` | Update branding theme. |
| `branding.themesDefault.get` | `auth0.api.branding.themesDefault.get` | `read` | Get default branding theme. |
| `branding.update` | `auth0.api.branding.update` | `write` | Update branding settings. |
| `clientGrants.create` | `auth0.api.clientGrants.create` | `write` | Create client grant (POST /client-grants). |
| `clientGrants.delete` | `auth0.api.clientGrants.delete` | `destructive` | Delete client grant (DELETE /client-grants/{id}). |
| `clientGrants.get` | `auth0.api.clientGrants.get` | `read` | Get client grant (GET /client-grants/{id}). |
| `clientGrants.list` | `auth0.api.clientGrants.list` | `read` | Get client grants (GET /client-grants). |
| `clientGrants.organizations.list` | `auth0.api.clientGrants.organizations.list` | `read` | Get the organizations associated to a client grant. |
| `clientGrants.search` | `auth0.api.clientGrants.search` | `read` | Search client grants. Early access. Requires the feature to be enabled on the tenant. |
| `clientGrants.update` | `auth0.api.clientGrants.update` | `write` | Update client grant (PATCH /client-grants/{id}). |
| `clientProfiles.create` | `auth0.api.clientProfiles.create` | `write` | Create a client profile. Early access. Requires the feature to be enabled on the tenant. |
| `clientProfiles.delete` | `auth0.api.clientProfiles.delete` | `destructive` | Delete a client profile. Early access. Requires the feature to be enabled on the tenant. |
| `clientProfiles.get` | `auth0.api.clientProfiles.get` | `read` | Get a client profile. Early access. Requires the feature to be enabled on the tenant. |
| `clientProfiles.list` | `auth0.api.clientProfiles.list` | `read` | List client profiles. Early access. Requires the feature to be enabled on the tenant. |
| `clientProfiles.update` | `auth0.api.clientProfiles.update` | `write` | Update a client profile. Early access. Requires the feature to be enabled on the tenant. |
| `clients.cimd.preview` | `auth0.api.clients.cimd.preview` | `read` | Preview and validate Client ID Metadata Document. |
| `clients.cimdRegister.create` | `auth0.api.clients.cimdRegister.create` | `write` | Register or update a CIMD client via metadata URI. |
| `clients.connections.list` | `auth0.api.clients.connections.list` | `read` | Get enabled connections for a client. |
| `clients.create` | `auth0.api.clients.create` | `write` | Create a client (POST /clients). |
| `clients.credentials.create` | `auth0.api.clients.credentials.create` | `write` | Create a client credential. |
| `clients.credentials.delete` | `auth0.api.clients.credentials.delete` | `destructive` | Delete a client credential. |
| `clients.credentials.get` | `auth0.api.clients.credentials.get` | `read` | Get client credential details. |
| `clients.credentials.list` | `auth0.api.clients.credentials.list` | `read` | Get client credentials. |
| `clients.credentials.update` | `auth0.api.clients.credentials.update` | `write` | Update a client credential. |
| `clients.delete` | `auth0.api.clients.delete` | `destructive` | Delete a client (DELETE /clients/{id}). |
| `clients.get` | `auth0.api.clients.get` | `destructive` | Get client by ID (GET /clients/{id}). |
| `clients.list` | `auth0.api.clients.list` | `destructive` | Get clients (GET /clients). |
| `clients.rotateSecret` | `auth0.api.clients.rotateSecret` | `destructive` | Rotate a client secret. |
| `clients.search` | `auth0.api.clients.search` | `read` | Search clients using SCIM or Lucene filter syntax. Early access. Requires the feature to be enabled on the tenant. |
| `clients.update` | `auth0.api.clients.update` | `write` | Update a client (PATCH /clients/{id}). |
| `connectionProfiles.create` | `auth0.api.connectionProfiles.create` | `write` | Create a connection profile. |
| `connectionProfiles.delete` | `auth0.api.connectionProfiles.delete` | `destructive` | Delete Connection Profile. |
| `connectionProfiles.get` | `auth0.api.connectionProfiles.get` | `read` | Get Connection Profile. |
| `connectionProfiles.list` | `auth0.api.connectionProfiles.list` | `read` | Get Connection Profiles. |
| `connectionProfiles.templates.get` | `auth0.api.connectionProfiles.templates.get` | `read` | Get Connection Profile Template. |
| `connectionProfiles.templates.list` | `auth0.api.connectionProfiles.templates.list` | `read` | Get Connection Profile Templates. |
| `connectionProfiles.update` | `auth0.api.connectionProfiles.update` | `write` | Modify a Connection Profile. |
| `connections.clients.list` | `auth0.api.connections.clients.list` | `read` | Get enabled clients for a connection. |
| `connections.clients.update` | `auth0.api.connections.clients.update` | `write` | Update enabled clients for a connection. |
| `connections.create` | `auth0.api.connections.create` | `destructive` | Create a connection (POST /connections). |
| `connections.delete` | `auth0.api.connections.delete` | `destructive` | Delete a connection (DELETE /connections/{id}). |
| `connections.directoryProvisioning.create` | `auth0.api.connections.directoryProvisioning.create` | `write` | Create a directory provisioning configuration. |
| `connections.directoryProvisioning.delete` | `auth0.api.connections.directoryProvisioning.delete` | `destructive` | Delete a directory provisioning configuration. |
| `connections.directoryProvisioning.get` | `auth0.api.connections.directoryProvisioning.get` | `read` | Get a directory provisioning configuration. |
| `connections.directoryProvisioning.update` | `auth0.api.connections.directoryProvisioning.update` | `write` | Patch a directory provisioning configuration. |
| `connections.directoryProvisioningDefaultMapping.get` | `auth0.api.connections.directoryProvisioningDefaultMapping.get` | `read` | Get a connection's default directory provisioning attribute mapping. |
| `connections.directoryProvisioningSynchronizations.create` | `auth0.api.connections.directoryProvisioningSynchronizations.create` | `write` | Request an on-demand synchronization of the directory. |
| `connections.directoryProvisioningSynchronizedGroups.create` | `auth0.api.connections.directoryProvisioningSynchronizedGroups.create` | `write` | Add synchronized group selections to a directory provisioning configuration. |
| `connections.directoryProvisioningSynchronizedGroups.deleteMany` | `auth0.api.connections.directoryProvisioningSynchronizedGroups.deleteMany` | `destructive` | Delete synchronized group selections for a directory provisioning configuration. |
| `connections.directoryProvisioningSynchronizedGroups.list` | `auth0.api.connections.directoryProvisioningSynchronizedGroups.list` | `read` | Get synchronized groups for a directory provisioning configuration. |
| `connections.directoryProvisioningSynchronizedGroups.replace` | `auth0.api.connections.directoryProvisioningSynchronizedGroups.replace` | `write` | Create or replace synchronized group selections for a directory provisioning configuration. |
| `connections.get` | `auth0.api.connections.get` | `read` | Get a connection (GET /connections/{id}). |
| `connections.getStatus` | `auth0.api.connections.getStatus` | `read` | Check connection status. |
| `connections.keys.create` | `auth0.api.connections.keys.create` | `write` | Create connection keys. |
| `connections.keys.get` | `auth0.api.connections.keys.get` | `read` | Get connection keys (GET /connections/{id}/keys). |
| `connections.keys.rotate` | `auth0.api.connections.keys.rotate` | `destructive` | Rotate connection keys. |
| `connections.list` | `auth0.api.connections.list` | `read` | Get all connections (GET /connections). |
| `connections.scimConfiguration.create` | `auth0.api.connections.scimConfiguration.create` | `write` | Create a SCIM configuration. |
| `connections.scimConfiguration.delete` | `auth0.api.connections.scimConfiguration.delete` | `destructive` | Delete a connection's SCIM configuration. |
| `connections.scimConfiguration.get` | `auth0.api.connections.scimConfiguration.get` | `read` | Get a connection's SCIM configuration. |
| `connections.scimConfiguration.update` | `auth0.api.connections.scimConfiguration.update` | `write` | Patch a connection's SCIM configuration. |
| `connections.scimConfigurationDefaultMapping.get` | `auth0.api.connections.scimConfigurationDefaultMapping.get` | `read` | Get a connection's default SCIM mapping. |
| `connections.scimConfigurationTokens.create` | `auth0.api.connections.scimConfigurationTokens.create` | `write` | Create a SCIM Token (POST /connections/{id}/scim-configuration/tokens). |
| `connections.scimConfigurationTokens.delete` | `auth0.api.connections.scimConfigurationTokens.delete` | `destructive` | Delete a connection's SCIM token. |
| `connections.scimConfigurationTokens.get` | `auth0.api.connections.scimConfigurationTokens.get` | `read` | Get a connection's SCIM tokens. |
| `connections.update` | `auth0.api.connections.update` | `destructive` | Update a connection (PATCH /connections/{id}). |
| `connections.users.delete` | `auth0.api.connections.users.delete` | `destructive` | Delete a connection user. |
| `connectionsDirectoryProvisionings.list` | `auth0.api.connectionsDirectoryProvisionings.list` | `read` | Get a list of directory provisioning configurations. |
| `connectionsScimConfigurations.list` | `auth0.api.connectionsScimConfigurations.list` | `read` | Get a list of SCIM configurations. |
| `customDomains.create` | `auth0.api.customDomains.create` | `write` | Configure a new custom domain. |
| `customDomains.default.get` | `auth0.api.customDomains.default.get` | `read` | Get the default domain. |
| `customDomains.default.update` | `auth0.api.customDomains.default.update` | `write` | Update the default custom domain for the tenant. |
| `customDomains.delete` | `auth0.api.customDomains.delete` | `destructive` | Delete custom domain configuration. |
| `customDomains.get` | `auth0.api.customDomains.get` | `read` | Get custom domain configuration. |
| `customDomains.list` | `auth0.api.customDomains.list` | `read` | Get custom domains configurations. |
| `customDomains.test` | `auth0.api.customDomains.test` | `write` | Test a custom domain. |
| `customDomains.update` | `auth0.api.customDomains.update` | `write` | Update custom domain configuration. |
| `customDomains.verify` | `auth0.api.customDomains.verify` | `write` | Verify a custom domain. |
| `deviceCredentials.create` | `auth0.api.deviceCredentials.create` | `write` | Create a device public key credential. |
| `deviceCredentials.delete` | `auth0.api.deviceCredentials.delete` | `destructive` | Delete a device credential. |
| `deviceCredentials.list` | `auth0.api.deviceCredentials.list` | `read` | Retrieve device credentials. |
| `emails.provider.create` | `auth0.api.emails.provider.create` | `write` | Configure email provider. |
| `emails.provider.delete` | `auth0.api.emails.provider.delete` | `destructive` | Delete email provider. |
| `emails.provider.get` | `auth0.api.emails.provider.get` | `read` | Get email provider (GET /emails/provider). |
| `emails.provider.update` | `auth0.api.emails.provider.update` | `write` | Update email provider. |
| `emailTemplates.create` | `auth0.api.emailTemplates.create` | `destructive` | Create an email template. |
| `emailTemplates.get` | `auth0.api.emailTemplates.get` | `read` | Get an email template. |
| `emailTemplates.replace` | `auth0.api.emailTemplates.replace` | `destructive` | Update an email template. |
| `emailTemplates.update` | `auth0.api.emailTemplates.update` | `destructive` | Patch an email template. |
| `eventStreams.create` | `auth0.api.eventStreams.create` | `write` | Create an event stream. |
| `eventStreams.delete` | `auth0.api.eventStreams.delete` | `destructive` | Delete an event stream. |
| `eventStreams.deliveries.get` | `auth0.api.eventStreams.deliveries.get` | `read` | Get a specific event's delivery history. |
| `eventStreams.deliveries.list` | `auth0.api.eventStreams.deliveries.list` | `read` | Get this event stream's delivery history. |
| `eventStreams.get` | `auth0.api.eventStreams.get` | `read` | Get an event stream by ID. |
| `eventStreams.list` | `auth0.api.eventStreams.list` | `read` | Get event streams (GET /event-streams). |
| `eventStreams.redeliver` | `auth0.api.eventStreams.redeliver` | `destructive` | Redeliver a single failed event by ID. |
| `eventStreams.redeliverFailed` | `auth0.api.eventStreams.redeliverFailed` | `destructive` | Redeliver failed events. |
| `eventStreams.test` | `auth0.api.eventStreams.test` | `destructive` | Send a test event to an event stream. |
| `eventStreams.update` | `auth0.api.eventStreams.update` | `write` | Update an event stream. |
| `experimentation.experiments.advanceRamp` | `auth0.api.experimentation.experiments.advanceRamp` | `write` | Advance the rollout level of a ramp experiment. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.create` | `auth0.api.experimentation.experiments.create` | `write` | Create an experiment for the Experiment Center. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.delete` | `auth0.api.experimentation.experiments.delete` | `destructive` | Delete an experiment. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.get` | `auth0.api.experimentation.experiments.get` | `read` | Get an experiment by ID. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.list` | `auth0.api.experimentation.experiments.list` | `read` | List experiments for the tenant. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.update` | `auth0.api.experimentation.experiments.update` | `write` | Update an experiment. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.experiments.validate` | `auth0.api.experimentation.experiments.validate` | `write` | Validate an experiment. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlags.create` | `auth0.api.experimentation.featureFlags.create` | `write` | Create a feature flag for the Experiment Center. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlags.delete` | `auth0.api.experimentation.featureFlags.delete` | `destructive` | Delete a feature flag. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlags.get` | `auth0.api.experimentation.featureFlags.get` | `read` | Get a feature flag by ID. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlags.list` | `auth0.api.experimentation.featureFlags.list` | `read` | List feature flags for the tenant. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlags.update` | `auth0.api.experimentation.featureFlags.update` | `write` | Update a feature flag. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlagsVariations.create` | `auth0.api.experimentation.featureFlagsVariations.create` | `write` | Create a variation for a feature flag. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlagsVariations.delete` | `auth0.api.experimentation.featureFlagsVariations.delete` | `destructive` | Delete a variation (DELETE /experimentation/feature-flags/{id}/variations/{vid}). Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlagsVariations.get` | `auth0.api.experimentation.featureFlagsVariations.get` | `read` | Get a variation by ID. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlagsVariations.list` | `auth0.api.experimentation.featureFlagsVariations.list` | `read` | List all variations for a feature flag. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.featureFlagsVariations.update` | `auth0.api.experimentation.featureFlagsVariations.update` | `write` | Update a variation (PATCH /experimentation/feature-flags/{id}/variations/{vid}). Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.segments.create` | `auth0.api.experimentation.segments.create` | `write` | Create a segment for the Experiment Center. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.segments.delete` | `auth0.api.experimentation.segments.delete` | `destructive` | Delete a segment (DELETE /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.segments.get` | `auth0.api.experimentation.segments.get` | `read` | Get a segment by ID (GET /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.segments.list` | `auth0.api.experimentation.segments.list` | `read` | List segments for the tenant. Early access. Requires the feature to be enabled on the tenant. |
| `experimentation.segments.update` | `auth0.api.experimentation.segments.update` | `write` | Update a segment (PATCH /experimentation/segments/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `flows.create` | `auth0.api.flows.create` | `destructive` | Create a flow (POST /flows). |
| `flows.delete` | `auth0.api.flows.delete` | `destructive` | Delete a flow (DELETE /flows/{id}). |
| `flows.executions.delete` | `auth0.api.flows.executions.delete` | `destructive` | Delete a flow execution. |
| `flows.executions.get` | `auth0.api.flows.executions.get` | `read` | Get a flow execution. |
| `flows.executions.list` | `auth0.api.flows.executions.list` | `read` | Get flow executions (GET /flows/{flow_id}/executions). |
| `flows.get` | `auth0.api.flows.get` | `read` | Get a flow (GET /flows/{id}). |
| `flows.list` | `auth0.api.flows.list` | `read` | Get flows (GET /flows). |
| `flows.update` | `auth0.api.flows.update` | `destructive` | Update a flow (PATCH /flows/{id}). |
| `flows.vaultConnections.create` | `auth0.api.flows.vaultConnections.create` | `write` | Create a Flows Vault connection. |
| `flows.vaultConnections.delete` | `auth0.api.flows.vaultConnections.delete` | `destructive` | Delete a Flows Vault connection. |
| `flows.vaultConnections.get` | `auth0.api.flows.vaultConnections.get` | `read` | Get a Flows Vault connection. |
| `flows.vaultConnections.list` | `auth0.api.flows.vaultConnections.list` | `read` | Get Flows Vault connection list. |
| `flows.vaultConnections.update` | `auth0.api.flows.vaultConnections.update` | `write` | Update a Flows Vault connection. |
| `forms.create` | `auth0.api.forms.create` | `write` | Create a form (POST /forms). |
| `forms.delete` | `auth0.api.forms.delete` | `destructive` | Delete a form (DELETE /forms/{id}). |
| `forms.get` | `auth0.api.forms.get` | `read` | Get a form (GET /forms/{id}). |
| `forms.list` | `auth0.api.forms.list` | `read` | Get forms (GET /forms). |
| `forms.update` | `auth0.api.forms.update` | `write` | Update a form (PATCH /forms/{id}). |
| `grants.delete` | `auth0.api.grants.delete` | `destructive` | Delete a grant by id. |
| `grants.deleteByUser` | `auth0.api.grants.deleteByUser` | `destructive` | Delete a grant by user_id. |
| `grants.list` | `auth0.api.grants.list` | `read` | Get grants (GET /grants). |
| `groups.delete` | `auth0.api.groups.delete` | `destructive` | Delete a Group (DELETE /groups/{id}). |
| `groups.get` | `auth0.api.groups.get` | `read` | Get a Group (GET /groups/{id}). |
| `groups.list` | `auth0.api.groups.list` | `read` | Get all Groups (GET /groups). |
| `groups.members.list` | `auth0.api.groups.members.list` | `read` | Get Group Members (GET /groups/{id}/members). |
| `groups.roles.create` | `auth0.api.groups.roles.create` | `write` | Assign roles to a group. |
| `groups.roles.deleteMany` | `auth0.api.groups.roles.deleteMany` | `destructive` | Remove roles from a group. |
| `groups.roles.list` | `auth0.api.groups.roles.list` | `read` | Get a group's roles (GET /groups/{id}/roles). |
| `guardian.enrollments.createTicket` | `auth0.api.guardian.enrollments.createTicket` | `destructive` | Create a multi-factor authentication enrollment ticket. |
| `guardian.enrollments.delete` | `auth0.api.guardian.enrollments.delete` | `destructive` | Delete a multi-factor authentication enrollment. |
| `guardian.enrollments.get` | `auth0.api.guardian.enrollments.get` | `read` | Get a multi-factor authentication enrollment. |
| `guardian.factors.get` | `auth0.api.guardian.factors.get` | `read` | Get Factors and multi-factor authentication details. |
| `guardian.factors.replace` | `auth0.api.guardian.factors.replace` | `write` | Update multi-factor authentication type. |
| `guardian.factorsDuoSettings.get` | `auth0.api.guardian.factorsDuoSettings.get` | `read` | Get DUO Configuration. |
| `guardian.factorsDuoSettings.replace` | `auth0.api.guardian.factorsDuoSettings.replace` | `write` | Set the DUO Configuration. |
| `guardian.factorsDuoSettings.update` | `auth0.api.guardian.factorsDuoSettings.update` | `write` | Update the DUO Configuration. |
| `guardian.factorsEmailSettings.get` | `auth0.api.guardian.factorsEmailSettings.get` | `read` | Get Email Factor Settings. |
| `guardian.factorsEmailSettings.replace` | `auth0.api.guardian.factorsEmailSettings.replace` | `destructive` | Set the Email Factor Settings. |
| `guardian.factorsPhoneMessageTypes.get` | `auth0.api.guardian.factorsPhoneMessageTypes.get` | `read` | Get Enabled Phone Factors. |
| `guardian.factorsPhoneMessageTypes.replace` | `auth0.api.guardian.factorsPhoneMessageTypes.replace` | `write` | Update the Enabled Phone Factors. |
| `guardian.factorsPhoneProvidersTwilio.get` | `auth0.api.guardian.factorsPhoneProvidersTwilio.get` | `read` | Get Twilio configuration. |
| `guardian.factorsPhoneProvidersTwilio.replace` | `auth0.api.guardian.factorsPhoneProvidersTwilio.replace` | `write` | Update Twilio configuration. |
| `guardian.factorsPhoneSelectedProvider.get` | `auth0.api.guardian.factorsPhoneSelectedProvider.get` | `read` | Get phone provider configuration. |
| `guardian.factorsPhoneSelectedProvider.replace` | `auth0.api.guardian.factorsPhoneSelectedProvider.replace` | `write` | Update phone provider configuration. |
| `guardian.factorsPhoneSettings.get` | `auth0.api.guardian.factorsPhoneSettings.get` | `read` | Get Phone Factor Settings. |
| `guardian.factorsPhoneSettings.replace` | `auth0.api.guardian.factorsPhoneSettings.replace` | `write` | Set the Phone Factor Settings. |
| `guardian.factorsPhoneTemplates.get` | `auth0.api.guardian.factorsPhoneTemplates.get` | `read` | Get Enrollment and Verification Phone Templates. |
| `guardian.factorsPhoneTemplates.replace` | `auth0.api.guardian.factorsPhoneTemplates.replace` | `write` | Update Enrollment and Verification Phone Templates. |
| `guardian.factorsPushNotificationProvidersApns.get` | `auth0.api.guardian.factorsPushNotificationProvidersApns.get` | `read` | Get APNS push notification configuration. |
| `guardian.factorsPushNotificationProvidersApns.replace` | `auth0.api.guardian.factorsPushNotificationProvidersApns.replace` | `write` | Update APNS configuration. |
| `guardian.factorsPushNotificationProvidersApns.update` | `auth0.api.guardian.factorsPushNotificationProvidersApns.update` | `write` | Update APNs provider configuration. |
| `guardian.factorsPushNotificationProvidersFcm.replace` | `auth0.api.guardian.factorsPushNotificationProvidersFcm.replace` | `write` | Overwrite FCM configuration. |
| `guardian.factorsPushNotificationProvidersFcm.update` | `auth0.api.guardian.factorsPushNotificationProvidersFcm.update` | `write` | Updates FCM configuration. |
| `guardian.factorsPushNotificationProvidersFcmv1.replace` | `auth0.api.guardian.factorsPushNotificationProvidersFcmv1.replace` | `write` | Overwrite FCMV1 configuration. |
| `guardian.factorsPushNotificationProvidersFcmv1.update` | `auth0.api.guardian.factorsPushNotificationProvidersFcmv1.update` | `write` | Updates FCMV1 configuration. |
| `guardian.factorsPushNotificationProvidersSns.get` | `auth0.api.guardian.factorsPushNotificationProvidersSns.get` | `read` | Get AWS SNS configuration. |
| `guardian.factorsPushNotificationProvidersSns.replace` | `auth0.api.guardian.factorsPushNotificationProvidersSns.replace` | `write` | Configure AWS SNS configuration. |
| `guardian.factorsPushNotificationProvidersSns.update` | `auth0.api.guardian.factorsPushNotificationProvidersSns.update` | `write` | Update AWS SNS configuration. |
| `guardian.factorsPushNotificationSelectedProvider.get` | `auth0.api.guardian.factorsPushNotificationSelectedProvider.get` | `read` | Get push notification provider. |
| `guardian.factorsPushNotificationSelectedProvider.replace` | `auth0.api.guardian.factorsPushNotificationSelectedProvider.replace` | `write` | Update Push Notification configuration. |
| `guardian.factorsSmsProvidersTwilio.get` | `auth0.api.guardian.factorsSmsProvidersTwilio.get` | `read` | Get Twilio SMS configuration. |
| `guardian.factorsSmsProvidersTwilio.replace` | `auth0.api.guardian.factorsSmsProvidersTwilio.replace` | `write` | Update Twilio SMS configuration. |
| `guardian.factorsSmsSelectedProvider.get` | `auth0.api.guardian.factorsSmsSelectedProvider.get` | `read` | Get SMS configuration. |
| `guardian.factorsSmsSelectedProvider.replace` | `auth0.api.guardian.factorsSmsSelectedProvider.replace` | `write` | Update SMS configuration. |
| `guardian.factorsSmsTemplates.get` | `auth0.api.guardian.factorsSmsTemplates.get` | `read` | Get SMS enrollment and verification templates. |
| `guardian.factorsSmsTemplates.replace` | `auth0.api.guardian.factorsSmsTemplates.replace` | `write` | Update SMS enrollment and verification templates. |
| `guardian.policies.get` | `auth0.api.guardian.policies.get` | `read` | Get multi-factor authentication policies. |
| `guardian.policies.replace` | `auth0.api.guardian.policies.replace` | `write` | Update multi-factor authentication policies. |
| `guardian.settings.get` | `auth0.api.guardian.settings.get` | `read` | Get Guardian Settings. |
| `guardian.settings.replace` | `auth0.api.guardian.settings.replace` | `write` | Set the Guardian Settings. |
| `jobs.errors.get` | `auth0.api.jobs.errors.get` | `read` | Get job error details. |
| `jobs.get` | `auth0.api.jobs.get` | `read` | Get a job (GET /jobs/{id}). |
| `jobs.usersExports.create` | `auth0.api.jobs.usersExports.create` | `write` | Create export users job. |
| `jobs.usersImports.create` | `auth0.api.jobs.usersImports.create` | `destructive` | Create import users job. |
| `jobs.verificationEmail.create` | `auth0.api.jobs.verificationEmail.create` | `destructive` | Send an email address verification email. |
| `keys.customSigning.delete` | `auth0.api.keys.customSigning.delete` | `destructive` | Delete custom signing keys. |
| `keys.customSigning.get` | `auth0.api.keys.customSigning.get` | `read` | Get custom signing keys. |
| `keys.customSigning.replace` | `auth0.api.keys.customSigning.replace` | `write` | Create or replace custom signing keys. |
| `keys.encryption.create` | `auth0.api.keys.encryption.create` | `write` | Create the new encryption key. |
| `keys.encryption.createWrappingKey` | `auth0.api.keys.encryption.createWrappingKey` | `write` | Create the public wrapping key. |
| `keys.encryption.delete` | `auth0.api.keys.encryption.delete` | `destructive` | Delete the encryption key by its key id. |
| `keys.encryption.get` | `auth0.api.keys.encryption.get` | `read` | Get the encryption key by its key id. |
| `keys.encryption.import` | `auth0.api.keys.encryption.import` | `destructive` | Import the encryption key. |
| `keys.encryption.list` | `auth0.api.keys.encryption.list` | `read` | Get all encryption keys. |
| `keys.encryption.rekey` | `auth0.api.keys.encryption.rekey` | `destructive` | Rekey the key hierarchy. |
| `keys.networkAcls.create` | `auth0.api.keys.networkAcls.create` | `write` | Create a Network ACL key. Early access. Requires the feature to be enabled on the tenant. |
| `keys.networkAcls.delete` | `auth0.api.keys.networkAcls.delete` | `destructive` | Delete a Network ACL key. Early access. Requires the feature to be enabled on the tenant. |
| `keys.networkAcls.get` | `auth0.api.keys.networkAcls.get` | `read` | Get a Network ACL Key. Early access. Requires the feature to be enabled on the tenant. |
| `keys.networkAcls.list` | `auth0.api.keys.networkAcls.list` | `read` | Get all Network ACL keys. Early access. Requires the feature to be enabled on the tenant. |
| `keys.signing.get` | `auth0.api.keys.signing.get` | `read` | Get an Application Signing Key by its key id. |
| `keys.signing.list` | `auth0.api.keys.signing.list` | `read` | Get all Application Signing Keys. |
| `keys.signing.revoke` | `auth0.api.keys.signing.revoke` | `destructive` | Revoke an Application Signing Key by its key id. |
| `keys.signing.rotate` | `auth0.api.keys.signing.rotate` | `destructive` | Rotate the Application Signing Key. |
| `logs.get` | `auth0.api.logs.get` | `read` | Get a log event by id. |
| `logs.list` | `auth0.api.logs.list` | `read` | Search log events (GET /logs). |
| `logStreams.create` | `auth0.api.logStreams.create` | `write` | Create a log stream (POST /log-streams). |
| `logStreams.delete` | `auth0.api.logStreams.delete` | `destructive` | Delete log stream (DELETE /log-streams/{id}). |
| `logStreams.get` | `auth0.api.logStreams.get` | `read` | Get log stream by ID. |
| `logStreams.list` | `auth0.api.logStreams.list` | `read` | Get log streams (GET /log-streams). |
| `logStreams.update` | `auth0.api.logStreams.update` | `write` | Update a log stream (PATCH /log-streams/{id}). |
| `networkAcls.create` | `auth0.api.networkAcls.create` | `write` | Create Access Control List. |
| `networkAcls.delete` | `auth0.api.networkAcls.delete` | `destructive` | Delete Access Control List. |
| `networkAcls.get` | `auth0.api.networkAcls.get` | `read` | Get a specific access control list entry for a tenant. |
| `networkAcls.list` | `auth0.api.networkAcls.list` | `read` | Get all access control list entries for a tenant. |
| `networkAcls.replace` | `auth0.api.networkAcls.replace` | `write` | Update Access Control List. |
| `networkAcls.update` | `auth0.api.networkAcls.update` | `write` | Partial Update for an Access Control List. |
| `organizations.clientGrants.create` | `auth0.api.organizations.clientGrants.create` | `write` | Associate a client grant with an organization. |
| `organizations.clientGrants.delete` | `auth0.api.organizations.clientGrants.delete` | `destructive` | Remove a client grant from an organization. |
| `organizations.clientGrants.list` | `auth0.api.organizations.clientGrants.list` | `read` | Get client grants associated to an organization. |
| `organizations.clients.create` | `auth0.api.organizations.clients.create` | `write` | Associate clients with an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.clients.deleteMany` | `auth0.api.organizations.clients.deleteMany` | `destructive` | Remove client associations from an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.clients.get` | `auth0.api.organizations.clients.get` | `read` | Get an organization client association. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.clients.list` | `auth0.api.organizations.clients.list` | `read` | List organization client associations. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.clients.update` | `auth0.api.organizations.clients.update` | `write` | Update an organization client association. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.connections.create` | `auth0.api.organizations.connections.create` | `write` | Add a connection to an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.connections.delete` | `auth0.api.organizations.connections.delete` | `destructive` | Delete a connection from an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.connections.get` | `auth0.api.organizations.connections.get` | `read` | Get a specific connection associated with an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.connections.list` | `auth0.api.organizations.connections.list` | `read` | Get connections associated with an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.connections.update` | `auth0.api.organizations.connections.update` | `write` | Update a connection for an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.create` | `auth0.api.organizations.create` | `write` | Create an Organization. |
| `organizations.delete` | `auth0.api.organizations.delete` | `destructive` | Delete organization (DELETE /organizations/{id}). |
| `organizations.discoveryDomains.create` | `auth0.api.organizations.discoveryDomains.create` | `write` | Create an organization discovery domain. |
| `organizations.discoveryDomains.delete` | `auth0.api.organizations.discoveryDomains.delete` | `destructive` | Delete an organization discovery domain. |
| `organizations.discoveryDomains.get` | `auth0.api.organizations.discoveryDomains.get` | `read` | Retrieve an organization discovery domain by ID. |
| `organizations.discoveryDomains.list` | `auth0.api.organizations.discoveryDomains.list` | `read` | Retrieve all organization discovery domains. |
| `organizations.discoveryDomains.update` | `auth0.api.organizations.discoveryDomains.update` | `write` | Update an organization discovery domain. |
| `organizations.discoveryDomainsName.get` | `auth0.api.organizations.discoveryDomainsName.get` | `read` | Retrieve an organization discovery domain by domain name. |
| `organizations.enabledConnections.create` | `auth0.api.organizations.enabledConnections.create` | `write` | Add connections to an organization. |
| `organizations.enabledConnections.delete` | `auth0.api.organizations.enabledConnections.delete` | `destructive` | Delete connections from an organization. |
| `organizations.enabledConnections.get` | `auth0.api.organizations.enabledConnections.get` | `read` | Get an enabled connection for an organization. |
| `organizations.enabledConnections.list` | `auth0.api.organizations.enabledConnections.list` | `read` | Get connections enabled for an organization. |
| `organizations.enabledConnections.update` | `auth0.api.organizations.enabledConnections.update` | `write` | Update the Connection of an Organization. |
| `organizations.get` | `auth0.api.organizations.get` | `read` | Get organization (GET /organizations/{id}). |
| `organizations.groups.list` | `auth0.api.organizations.groups.list` | `read` | List the groups that are assigned to the organization. |
| `organizations.groupsRoles.create` | `auth0.api.organizations.groupsRoles.create` | `write` | Assign roles to a group in an organization context. |
| `organizations.groupsRoles.deleteMany` | `auth0.api.organizations.groupsRoles.deleteMany` | `destructive` | Remove roles assigned to a group in an organization context. |
| `organizations.groupsRoles.list` | `auth0.api.organizations.groupsRoles.list` | `read` | List the roles assigned to a group in the context of an organization. |
| `organizations.invitations.create` | `auth0.api.organizations.invitations.create` | `destructive` | Create invitations to an organization. |
| `organizations.invitations.delete` | `auth0.api.organizations.invitations.delete` | `destructive` | Delete an invitation to an Organization. |
| `organizations.invitations.get` | `auth0.api.organizations.invitations.get` | `read` | Get a specific invitation to an Organization. |
| `organizations.invitations.list` | `auth0.api.organizations.invitations.list` | `read` | Get invitations to an organization. |
| `organizations.list` | `auth0.api.organizations.list` | `read` | Get organizations (GET /organizations). |
| `organizations.members.create` | `auth0.api.organizations.members.create` | `write` | Add members to an organization. |
| `organizations.members.deleteMany` | `auth0.api.organizations.members.deleteMany` | `destructive` | Delete members from an organization. |
| `organizations.members.list` | `auth0.api.organizations.members.list` | `read` | Get members who belong to an organization. |
| `organizations.membersEffectiveRoles.list` | `auth0.api.organizations.membersEffectiveRoles.list` | `read` | List organization member effective roles. |
| `organizations.membersEffectiveRolesSourcesGroups.list` | `auth0.api.organizations.membersEffectiveRolesSourcesGroups.list` | `read` | List organization member role group sources. |
| `organizations.membersRoles.create` | `auth0.api.organizations.membersRoles.create` | `write` | Assign user roles to an Organization member. |
| `organizations.membersRoles.deleteMany` | `auth0.api.organizations.membersRoles.deleteMany` | `destructive` | Delete user roles from an Organization member. |
| `organizations.membersRoles.list` | `auth0.api.organizations.membersRoles.list` | `read` | Get user roles assigned to an Organization member. |
| `organizations.name.get` | `auth0.api.organizations.name.get` | `read` | Get organization by name. |
| `organizations.rolesGroups.list` | `auth0.api.organizations.rolesGroups.list` | `read` | List the groups assigned to a role in the context of an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.rolesMembers.list` | `auth0.api.organizations.rolesMembers.list` | `read` | List the members assigned to a role in the context of an organization. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.search` | `auth0.api.organizations.search` | `read` | Search organizations. Early access. Requires the feature to be enabled on the tenant. |
| `organizations.update` | `auth0.api.organizations.update` | `write` | Modify an Organization. |
| `portals.create` | `auth0.api.portals.create` | `write` | Create a portal (POST /portals). Early access. Requires the feature to be enabled on the tenant. |
| `portals.delete` | `auth0.api.portals.delete` | `destructive` | Delete a portal (DELETE /portals/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `portals.get` | `auth0.api.portals.get` | `read` | Get a portal (GET /portals/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `portals.list` | `auth0.api.portals.list` | `read` | Retrieve all portals. Early access. Requires the feature to be enabled on the tenant. |
| `portals.update` | `auth0.api.portals.update` | `write` | Update a portal (PATCH /portals/{id}). Early access. Requires the feature to be enabled on the tenant. |
| `prompts.customText.get` | `auth0.api.prompts.customText.get` | `read` | Get custom text for a prompt. |
| `prompts.customText.replace` | `auth0.api.prompts.customText.replace` | `write` | Set custom text for a specific prompt. |
| `prompts.list` | `auth0.api.prompts.list` | `read` | Get prompt settings (GET /prompts). |
| `prompts.partials.get` | `auth0.api.prompts.partials.get` | `read` | Get partials for a prompt. |
| `prompts.partials.replace` | `auth0.api.prompts.partials.replace` | `write` | Set partials for a prompt. |
| `prompts.rendering.list` | `auth0.api.prompts.rendering.list` | `read` | Get render setting configurations for all screens. |
| `prompts.rendering.update` | `auth0.api.prompts.rendering.update` | `write` | Update render settings for multiple screens. |
| `prompts.screenRendering.get` | `auth0.api.prompts.screenRendering.get` | `read` | Get render settings for a screen. |
| `prompts.screenRendering.update` | `auth0.api.prompts.screenRendering.update` | `write` | Update render settings for a screen. |
| `prompts.update` | `auth0.api.prompts.update` | `write` | Update prompt settings. |
| `rateLimitPolicies.create` | `auth0.api.rateLimitPolicies.create` | `write` | Create a rate limit policy. Early access. Requires the feature to be enabled on the tenant. |
| `rateLimitPolicies.delete` | `auth0.api.rateLimitPolicies.delete` | `destructive` | Delete a rate limit policy. Early access. Requires the feature to be enabled on the tenant. |
| `rateLimitPolicies.get` | `auth0.api.rateLimitPolicies.get` | `read` | Get a rate limit policy. Early access. Requires the feature to be enabled on the tenant. |
| `rateLimitPolicies.list` | `auth0.api.rateLimitPolicies.list` | `read` | Get rate limit policies. Early access. Requires the feature to be enabled on the tenant. |
| `rateLimitPolicies.update` | `auth0.api.rateLimitPolicies.update` | `write` | Update a rate limit policy. Early access. Requires the feature to be enabled on the tenant. |
| `refreshTokens.delete` | `auth0.api.refreshTokens.delete` | `destructive` | Delete a refresh token. |
| `refreshTokens.get` | `auth0.api.refreshTokens.get` | `read` | Get a refresh token (GET /refresh-tokens/{id}). |
| `refreshTokens.list` | `auth0.api.refreshTokens.list` | `read` | Get refresh tokens (GET /refresh-tokens). Early access. Requires the feature to be enabled on the tenant. |
| `refreshTokens.revoke` | `auth0.api.refreshTokens.revoke` | `destructive` | Revoke refresh tokens. Early access. Requires the feature to be enabled on the tenant. |
| `refreshTokens.update` | `auth0.api.refreshTokens.update` | `write` | Update a refresh token. |
| `resourceServers.create` | `auth0.api.resourceServers.create` | `write` | Create a resource server. |
| `resourceServers.delete` | `auth0.api.resourceServers.delete` | `destructive` | Delete a resource server. |
| `resourceServers.get` | `auth0.api.resourceServers.get` | `read` | Get a resource server. |
| `resourceServers.list` | `auth0.api.resourceServers.list` | `read` | Get resource servers. |
| `resourceServers.search` | `auth0.api.resourceServers.search` | `read` | Search resource servers. Early access. Requires the feature to be enabled on the tenant. |
| `resourceServers.update` | `auth0.api.resourceServers.update` | `write` | Update a resource server. |
| `riskAssessments.settings.get` | `auth0.api.riskAssessments.settings.get` | `read` | Get risk assessment settings. |
| `riskAssessments.settings.update` | `auth0.api.riskAssessments.settings.update` | `write` | Update risk assessment settings. |
| `riskAssessments.settingsNewDevice.get` | `auth0.api.riskAssessments.settingsNewDevice.get` | `read` | Get new device assessor. |
| `riskAssessments.settingsNewDevice.update` | `auth0.api.riskAssessments.settingsNewDevice.update` | `write` | Update new device assessor. |
| `roles.create` | `auth0.api.roles.create` | `write` | Create a role (POST /roles). |
| `roles.delete` | `auth0.api.roles.delete` | `destructive` | Delete a role (DELETE /roles/{id}). |
| `roles.get` | `auth0.api.roles.get` | `read` | Get a role (GET /roles/{id}). |
| `roles.groups.create` | `auth0.api.roles.groups.create` | `write` | Assign groups to a role. |
| `roles.groups.deleteMany` | `auth0.api.roles.groups.deleteMany` | `destructive` | Remove groups from a role. |
| `roles.groups.list` | `auth0.api.roles.groups.list` | `read` | Get a role's groups (GET /roles/{id}/groups). |
| `roles.list` | `auth0.api.roles.list` | `read` | Get roles (GET /roles). |
| `roles.permissions.create` | `auth0.api.roles.permissions.create` | `write` | Associate permissions with a role. |
| `roles.permissions.deleteMany` | `auth0.api.roles.permissions.deleteMany` | `destructive` | Remove permissions from a role. |
| `roles.permissions.list` | `auth0.api.roles.permissions.list` | `read` | Get permissions granted by role. |
| `roles.update` | `auth0.api.roles.update` | `write` | Update a role (PATCH /roles/{id}). |
| `roles.users.create` | `auth0.api.roles.users.create` | `write` | Assign users to a role. |
| `roles.users.list` | `auth0.api.roles.users.list` | `read` | Get a role's users (GET /roles/{id}/users). |
| `selfServiceProfiles.create` | `auth0.api.selfServiceProfiles.create` | `write` | Create a self-service profile. |
| `selfServiceProfiles.customText.get` | `auth0.api.selfServiceProfiles.customText.get` | `read` | Get custom text for a self-service profile. |
| `selfServiceProfiles.customText.replace` | `auth0.api.selfServiceProfiles.customText.replace` | `write` | Set custom text for a self-service profile. |
| `selfServiceProfiles.delete` | `auth0.api.selfServiceProfiles.delete` | `destructive` | Delete a self-service profile by Id. |
| `selfServiceProfiles.get` | `auth0.api.selfServiceProfiles.get` | `read` | Get a self-service profile by Id. |
| `selfServiceProfiles.list` | `auth0.api.selfServiceProfiles.list` | `read` | Get self-service profiles. |
| `selfServiceProfiles.ssoTicket.create` | `auth0.api.selfServiceProfiles.ssoTicket.create` | `write` | Create an access ticket to initiate the Self-Service Enterprise Configuration flow. |
| `selfServiceProfiles.ssoTicket.revoke` | `auth0.api.selfServiceProfiles.ssoTicket.revoke` | `destructive` | Revoke a Self-Service Enterprise Configuration access ticket. |
| `selfServiceProfiles.update` | `auth0.api.selfServiceProfiles.update` | `write` | Update a self-service profile. |
| `sessions.delete` | `auth0.api.sessions.delete` | `destructive` | Delete session (DELETE /sessions/{id}). |
| `sessions.get` | `auth0.api.sessions.get` | `read` | Get session (GET /sessions/{id}). |
| `sessions.revoke` | `auth0.api.sessions.revoke` | `destructive` | Revokes a session (POST /sessions/{id}/revoke). |
| `sessions.update` | `auth0.api.sessions.update` | `write` | Update session (PATCH /sessions/{id}). |
| `stats.activeUsers.get` | `auth0.api.stats.activeUsers.get` | `read` | Get active users count. |
| `stats.daily.list` | `auth0.api.stats.daily.list` | `read` | Get daily stats (GET /stats/daily). |
| `supplementalSignals.list` | `auth0.api.supplementalSignals.list` | `read` | Get the supplemental signals configuration for a tenant. Early access. Requires the feature to be enabled on the tenant. |
| `supplementalSignals.update` | `auth0.api.supplementalSignals.update` | `write` | Update the supplemental signals configuration for a tenant. Early access. Requires the feature to be enabled on the tenant. |
| `tenants.getSettings` | `auth0.api.tenants.getSettings` | `read` | Get tenant settings (GET /tenants/settings). |
| `tenants.updateSettings` | `auth0.api.tenants.updateSettings` | `write` | Update tenant settings. |
| `tickets.emailVerification.create` | `auth0.api.tickets.emailVerification.create` | `destructive` | Create an email verification ticket. |
| `tickets.passwordChange.create` | `auth0.api.tickets.passwordChange.create` | `write` | Create a password change ticket. |
| `tokenExchangeProfiles.create` | `auth0.api.tokenExchangeProfiles.create` | `write` | Create a token exchange profile. |
| `tokenExchangeProfiles.delete` | `auth0.api.tokenExchangeProfiles.delete` | `destructive` | Delete a token exchange profile. |
| `tokenExchangeProfiles.get` | `auth0.api.tokenExchangeProfiles.get` | `read` | Get a token exchange profile. |
| `tokenExchangeProfiles.list` | `auth0.api.tokenExchangeProfiles.list` | `read` | Get token exchange profiles. |
| `tokenExchangeProfiles.update` | `auth0.api.tokenExchangeProfiles.update` | `write` | Update an existing token exchange profile. |
| `userAttributeProfiles.create` | `auth0.api.userAttributeProfiles.create` | `write` | Post User Attribute Profile. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.delete` | `auth0.api.userAttributeProfiles.delete` | `destructive` | Delete User Attribute Profile. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.get` | `auth0.api.userAttributeProfiles.get` | `read` | Get User Attribute Profile. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.list` | `auth0.api.userAttributeProfiles.list` | `read` | Get User Attribute Profiles. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.templates.get` | `auth0.api.userAttributeProfiles.templates.get` | `read` | Get User Attribute Profile Template. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.templates.list` | `auth0.api.userAttributeProfiles.templates.list` | `read` | Get User Attribute Profile Templates. Early access. Requires the feature to be enabled on the tenant. |
| `userAttributeProfiles.update` | `auth0.api.userAttributeProfiles.update` | `write` | Modify a user attribute profile. Early access. Requires the feature to be enabled on the tenant. |
| `userBlocks.delete` | `auth0.api.userBlocks.delete` | `destructive` | Unblock a user (DELETE /user-blocks/{id}). |
| `userBlocks.deleteByIdentifier` | `auth0.api.userBlocks.deleteByIdentifier` | `destructive` | Unblock by identifier. |
| `userBlocks.get` | `auth0.api.userBlocks.get` | `read` | Get a user's blocks (GET /user-blocks/{id}). |
| `userBlocks.list` | `auth0.api.userBlocks.list` | `read` | Get blocks by identifier. |
| `users.authenticationMethods.create` | `auth0.api.users.authenticationMethods.create` | `write` | Creates an authentication method for a given user. |
| `users.authenticationMethods.delete` | `auth0.api.users.authenticationMethods.delete` | `destructive` | Delete an authentication method by ID. |
| `users.authenticationMethods.deleteAll` | `auth0.api.users.authenticationMethods.deleteAll` | `destructive` | Delete all authentication methods for the given user. |
| `users.authenticationMethods.get` | `auth0.api.users.authenticationMethods.get` | `read` | Get an authentication method by ID. |
| `users.authenticationMethods.list` | `auth0.api.users.authenticationMethods.list` | `read` | Get a list of authentication methods. |
| `users.authenticationMethods.replace` | `auth0.api.users.authenticationMethods.replace` | `write` | Update all authentication methods by replacing them with the given ones. |
| `users.authenticationMethods.update` | `auth0.api.users.authenticationMethods.update` | `write` | Update an authentication method. |
| `users.authenticators.deleteAll` | `auth0.api.users.authenticators.deleteAll` | `destructive` | Delete All Authenticators. |
| `users.connectedAccounts.list` | `auth0.api.users.connectedAccounts.list` | `read` | Get a User's Connected Accounts. |
| `users.consentSigningKeys.delete` | `auth0.api.users.consentSigningKeys.delete` | `destructive` | Delete a consent signing key by key ID. Early access. Requires the feature to be enabled on the tenant. |
| `users.consentSigningKeys.get` | `auth0.api.users.consentSigningKeys.get` | `read` | Get a consent signing key by key ID. Early access. Requires the feature to be enabled on the tenant. |
| `users.consentSigningKeys.list` | `auth0.api.users.consentSigningKeys.list` | `read` | Get consent signing keys for a user. Early access. Requires the feature to be enabled on the tenant. |
| `users.create` | `auth0.api.users.create` | `destructive` | Create a User (POST /users). |
| `users.delete` | `auth0.api.users.delete` | `destructive` | Delete a User (DELETE /users/{id}). |
| `users.effectivePermissions.list` | `auth0.api.users.effectivePermissions.list` | `read` | List the permissions assigned to a user directly or through roles or groups. |
| `users.effectivePermissionsSourcesEffectiveRoles.list` | `auth0.api.users.effectivePermissionsSourcesEffectiveRoles.list` | `read` | List the roles which grant the user a given permission (whether directly or through groups). |
| `users.effectiveRoles.list` | `auth0.api.users.effectiveRoles.list` | `read` | List the roles for a user with sources: directly assigned or through group membership. |
| `users.effectiveRolesSourcesGroups.list` | `auth0.api.users.effectiveRolesSourcesGroups.list` | `read` | Get a user's role source groups. |
| `users.enrollments.get` | `auth0.api.users.enrollments.get` | `read` | Get the First Confirmed Multi-factor Authentication (MFA) Enrollment. |
| `users.findByEmail` | `auth0.api.users.findByEmail` | `destructive` | Search Users by Email. |
| `users.get` | `auth0.api.users.get` | `destructive` | Get a User (GET /users/{id}). |
| `users.groups.list` | `auth0.api.users.groups.list` | `read` | Get user's groups (GET /users/{id}/groups). |
| `users.identities.create` | `auth0.api.users.identities.create` | `write` | Link a User Account (POST /users/{id}/identities). |
| `users.identities.delete` | `auth0.api.users.identities.delete` | `destructive` | Unlink a User Identity. |
| `users.list` | `auth0.api.users.list` | `destructive` | List or Search Users. |
| `users.logs.list` | `auth0.api.users.logs.list` | `read` | Get user's log events. |
| `users.multifactor.delete` | `auth0.api.users.multifactor.delete` | `destructive` | Delete a User's Multi-factor Provider. |
| `users.multifactorActions.invalidateRememberBrowser` | `auth0.api.users.multifactorActions.invalidateRememberBrowser` | `destructive` | Invalidate All Remembered Browsers for Multi-factor Authentication (MFA). |
| `users.organizations.list` | `auth0.api.users.organizations.list` | `read` | List user's organizations. |
| `users.permissions.create` | `auth0.api.users.permissions.create` | `write` | Assign Permissions to a User. |
| `users.permissions.deleteMany` | `auth0.api.users.permissions.deleteMany` | `destructive` | Remove Permissions from a User. |
| `users.permissions.list` | `auth0.api.users.permissions.list` | `read` | Get a User's Permissions. |
| `users.recoveryCodeRegeneration.create` | `auth0.api.users.recoveryCodeRegeneration.create` | `destructive` | Generate New Multi-factor Authentication (MFA) Recovery Code. |
| `users.refreshTokens.delete` | `auth0.api.users.refreshTokens.delete` | `destructive` | Delete refresh tokens for a user. |
| `users.refreshTokens.list` | `auth0.api.users.refreshTokens.list` | `read` | Get refresh tokens for a user. |
| `users.revokeAccess` | `auth0.api.users.revokeAccess` | `destructive` | Revokes selected resources from a user. |
| `users.riskAssessments.clear` | `auth0.api.users.riskAssessments.clear` | `destructive` | Clear risk assessment assessors for a specific user. |
| `users.roles.create` | `auth0.api.users.roles.create` | `write` | Assign roles to a user. |
| `users.roles.deleteMany` | `auth0.api.users.roles.deleteMany` | `destructive` | Remove roles from a user. |
| `users.roles.list` | `auth0.api.users.roles.list` | `read` | Get a user's roles (GET /users/{id}/roles). |
| `users.sessions.delete` | `auth0.api.users.sessions.delete` | `destructive` | Delete sessions for user. |
| `users.sessions.list` | `auth0.api.users.sessions.list` | `read` | Get sessions for user. |
| `users.update` | `auth0.api.users.update` | `destructive` | Update a User (PATCH /users/{id}). |
| `verifiableCredentials.verificationTemplates.create` | `auth0.api.verifiableCredentials.verificationTemplates.create` | `write` | Create a verifiable credential template. |
| `verifiableCredentials.verificationTemplates.delete` | `auth0.api.verifiableCredentials.verificationTemplates.delete` | `destructive` | Delete a verifiable credential template by ID. |
| `verifiableCredentials.verificationTemplates.get` | `auth0.api.verifiableCredentials.verificationTemplates.get` | `read` | Get a verifiable credential template by ID. |
| `verifiableCredentials.verificationTemplates.list` | `auth0.api.verifiableCredentials.verificationTemplates.list` | `read` | List verifiable credential templates for a tenant. |
| `verifiableCredentials.verificationTemplates.update` | `auth0.api.verifiableCredentials.verificationTemplates.update` | `write` | Update a verifiable credential template by ID. |
| `workloadIdentityIssuers.create` | `auth0.api.workloadIdentityIssuers.create` | `write` | Create a workload identity issuer. Early access. Requires the feature to be enabled on the tenant. |
| `workloadIdentityIssuers.delete` | `auth0.api.workloadIdentityIssuers.delete` | `destructive` | Delete a workload identity issuer. Early access. Requires the feature to be enabled on the tenant. |
| `workloadIdentityIssuers.get` | `auth0.api.workloadIdentityIssuers.get` | `read` | Get a workload identity issuer. Early access. Requires the feature to be enabled on the tenant. |
| `workloadIdentityIssuers.list` | `auth0.api.workloadIdentityIssuers.list` | `read` | List workload identity issuers. Early access. Requires the feature to be enabled on the tenant. |
| `workloadIdentityIssuers.update` | `auth0.api.workloadIdentityIssuers.update` | `write` | Update a workload identity issuer. Early access. Requires the feature to be enabled on the tenant. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 31 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/auth0

## License

Apache-2.0
