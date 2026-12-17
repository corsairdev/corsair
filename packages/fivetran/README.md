# @corsair-dev/fivetran

Manage Fivetran connections, destinations, schemas, transformations, teams and webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/fivetran
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getAccountInfo` | `fivetran.api.account.getAccountInfo` | `read` | Get Account Info from the API Key |
| `certificates.approveCertificate` | `fivetran.api.certificates.approveCertificate` | `destructive` | (Deprecated) Approve a Certificate |
| `connections.approveConnectionCertificate` | `fivetran.api.connections.approveConnectionCertificate` | `destructive` | Approve a Certificate for the Connection |
| `connections.connectCard` | `fivetran.api.connections.connectCard` | `write` | Create a Connect Card |
| `connections.connectionColumnConfig` | `fivetran.api.connections.connectionColumnConfig` | `read` | Retrieve Source Table Columns Config |
| `connections.connectionDetails` | `fivetran.api.connections.connectionDetails` | `read` | Retrieve Connection Details |
| `connections.connectionErrors` | `fivetran.api.connections.connectionErrors` | `read` | Retrieve Connection Errors |
| `connections.connectionMoved` | `fivetran.api.connections.connectionMoved` | `destructive` | Move a Connection |
| `connections.connectionMovedJobStatus` | `fivetran.api.connections.connectionMovedJobStatus` | `read` | Retrieve Move Connection Job Status |
| `connections.connectionSchemaConfig` | `fivetran.api.connections.connectionSchemaConfig` | `read` | Retrieve a Connection Schema Config |
| `connections.connectionState` | `fivetran.api.connections.connectionState` | `read` | Retrieve Connection State |
| `connections.connectionSyncHistory` | `fivetran.api.connections.connectionSyncHistory` | `read` | Retrieve Connection Sync History |
| `connections.connectionWarnings` | `fivetran.api.connections.connectionWarnings` | `read` | Retrieve Connection Warnings |
| `connections.createConnection` | `fivetran.api.connections.createConnection` | `destructive` | Create a Connection |
| `connections.deleteColumnConnectionConfig` | `fivetran.api.connections.deleteColumnConnectionConfig` | `destructive` | Drop a Blocked Column From the Destination |
| `connections.deleteConnection` | `fivetran.api.connections.deleteConnection` | `destructive` | Delete a Connection |
| `connections.deleteMultipleColumnsConnectionConfig` | `fivetran.api.connections.deleteMultipleColumnsConnectionConfig` | `destructive` | Drop Blocked Columns from the Destination. |
| `connections.dismissConnectionWarnings` | `fivetran.api.connections.dismissConnectionWarnings` | `destructive` | Dismiss Connection Warnings |
| `connections.getConnectionCertificateDetails` | `fivetran.api.connections.getConnectionCertificateDetails` | `read` | Retrieve Connection Certificate Details |
| `connections.getConnectionCertificatesList` | `fivetran.api.connections.getConnectionCertificatesList` | `read` | List Certificates Approved for the Connection |
| `connections.getConnectionFingerprintDetails` | `fivetran.api.connections.getConnectionFingerprintDetails` | `read` | Retrieve Connection Fingerprint Details |
| `connections.getConnectionFingerprintsList` | `fivetran.api.connections.getConnectionFingerprintsList` | `read` | List Fingerprints Approved for the Connection |
| `connections.listConnections` | `fivetran.api.connections.listConnections` | `read` | List All Connections |
| `connections.modifyConnection` | `fivetran.api.connections.modifyConnection` | `destructive` | Update a Connection |
| `connections.modifyConnectionColumnConfig` | `fivetran.api.connections.modifyConnectionColumnConfig` | `destructive` | Update a Connection Column Config |
| `connections.modifyConnectionDatabaseSchemaConfig` | `fivetran.api.connections.modifyConnectionDatabaseSchemaConfig` | `destructive` | Update a Connection Database Schema Config |
| `connections.modifyConnectionSchemaConfig` | `fivetran.api.connections.modifyConnectionSchemaConfig` | `destructive` | Update a Connection Schema Config |
| `connections.modifyConnectionState` | `fivetran.api.connections.modifyConnectionState` | `destructive` | Update a Connection State |
| `connections.modifyConnectionTableConfig` | `fivetran.api.connections.modifyConnectionTableConfig` | `destructive` | Update a Connection Table Config |
| `connections.preCreateConnectionSchemaConfig` | `fivetran.api.connections.preCreateConnectionSchemaConfig` | `destructive` | Set Up a New Connection Schema Config |
| `connections.reloadConnectionSchemaConfig` | `fivetran.api.connections.reloadConnectionSchemaConfig` | `destructive` | Reload a Connection Schema Config |
| `connections.resyncConnection` | `fivetran.api.connections.resyncConnection` | `destructive` | Re-sync Connection Data (Historical Sync) |
| `connections.resyncTables` | `fivetran.api.connections.resyncTables` | `destructive` | Re-sync Connection Table Data |
| `connections.revokeConnectionCertificate` | `fivetran.api.connections.revokeConnectionCertificate` | `destructive` | Revoke Connection Certificate |
| `connections.revokeConnectionFingerprint` | `fivetran.api.connections.revokeConnectionFingerprint` | `destructive` | Revoke Connection Fingerprint |
| `connections.runSetupTests` | `fivetran.api.connections.runSetupTests` | `destructive` | Run Connection Setup Tests |
| `connections.syncConnection` | `fivetran.api.connections.syncConnection` | `destructive` | Sync Connection Data |
| `connectorSdk.deleteConnectorSdkPackage` | `fivetran.api.connectorSdk.deleteConnectorSdkPackage` | `destructive` | Delete Connector SDK Package |
| `connectorSdk.getConnectorSdkPackage` | `fivetran.api.connectorSdk.getConnectorSdkPackage` | `read` | Retrieve Connector SDK Package Details |
| `connectorSdk.listConnectorSdkPackages` | `fivetran.api.connectorSdk.listConnectorSdkPackages` | `read` | List All Connector SDK Packages |
| `destinations.approveDestinationCertificate` | `fivetran.api.destinations.approveDestinationCertificate` | `destructive` | Approve a Certificate for the Destination |
| `destinations.createDestination` | `fivetran.api.destinations.createDestination` | `destructive` | Create a Destination |
| `destinations.deleteDestination` | `fivetran.api.destinations.deleteDestination` | `destructive` | Delete a Destination |
| `destinations.destinationDetails` | `fivetran.api.destinations.destinationDetails` | `read` | Retrieve Destination Details |
| `destinations.getDestinationCertificateDetails` | `fivetran.api.destinations.getDestinationCertificateDetails` | `read` | Retrieve Destination Certificate Details |
| `destinations.getDestinationCertificatesList` | `fivetran.api.destinations.getDestinationCertificatesList` | `read` | List Certificates Approved for the Destination |
| `destinations.getDestinationFingerprintDetails` | `fivetran.api.destinations.getDestinationFingerprintDetails` | `read` | Retrieve Destination Fingerprint Details |
| `destinations.getDestinationFingerprintsList` | `fivetran.api.destinations.getDestinationFingerprintsList` | `read` | List Fingerprints Approved for the Destination |
| `destinations.listDestinations` | `fivetran.api.destinations.listDestinations` | `read` | List All Destinations Within Account |
| `destinations.modifyDestination` | `fivetran.api.destinations.modifyDestination` | `destructive` | Update a Destination |
| `destinations.revokeDestinationCertificate` | `fivetran.api.destinations.revokeDestinationCertificate` | `destructive` | Revoke Destination Certificate |
| `destinations.revokeDestinationFingerprint` | `fivetran.api.destinations.revokeDestinationFingerprint` | `destructive` | Revoke Destination Fingerprint |
| `destinations.runDestinationSetupTests` | `fivetran.api.destinations.runDestinationSetupTests` | `destructive` | Run Destination Setup Tests |
| `externalLogging.addAccountLogService` | `fivetran.api.externalLogging.addAccountLogService` | `destructive` | Create Account Log Service |
| `externalLogging.addLogService` | `fivetran.api.externalLogging.addLogService` | `destructive` | Create a Group Log Service |
| `externalLogging.deleteAccountLogService` | `fivetran.api.externalLogging.deleteAccountLogService` | `destructive` | Delete Account Log Service |
| `externalLogging.deleteLogService` | `fivetran.api.externalLogging.deleteLogService` | `destructive` | Delete a Group Log Service |
| `externalLogging.getAccountLogServiceDetails` | `fivetran.api.externalLogging.getAccountLogServiceDetails` | `read` | Retrieve Account Log Service |
| `externalLogging.getLogServiceDetails` | `fivetran.api.externalLogging.getLogServiceDetails` | `read` | Retrieve Group Log Service Details |
| `externalLogging.listLogServices` | `fivetran.api.externalLogging.listLogServices` | `read` | List All Log Services within Account |
| `externalLogging.runSetupTestsAccountLogService` | `fivetran.api.externalLogging.runSetupTestsAccountLogService` | `destructive` | Run Account Log Service Setup Tests |
| `externalLogging.runSetupTestsLogService` | `fivetran.api.externalLogging.runSetupTestsLogService` | `destructive` | Run Group Log Service Setup Tests |
| `externalLogging.updateAccountLogService` | `fivetran.api.externalLogging.updateAccountLogService` | `destructive` | Update Account Log Service |
| `externalLogging.updateLogService` | `fivetran.api.externalLogging.updateLogService` | `destructive` | Update a Group Log Service |
| `externalSecretsManagers.createEsm` | `fivetran.api.externalSecretsManagers.createEsm` | `write` | Create an External Secrets Manager |
| `externalSecretsManagers.deleteEsm` | `fivetran.api.externalSecretsManagers.deleteEsm` | `destructive` | Delete an External Secrets Manager |
| `externalSecretsManagers.getEsmDetails` | `fivetran.api.externalSecretsManagers.getEsmDetails` | `read` | Retrieve External Secrets Manager Details |
| `externalSecretsManagers.getEsmEntities` | `fivetran.api.externalSecretsManagers.getEsmEntities` | `read` | List Entities Using an External Secrets Manager |
| `externalSecretsManagers.listEsms` | `fivetran.api.externalSecretsManagers.listEsms` | `read` | List all External Secrets Managers |
| `externalSecretsManagers.modifyEsm` | `fivetran.api.externalSecretsManagers.modifyEsm` | `write` | Update an External Secrets Manager |
| `externalSecretsManagersEntities.listEsmEntities` | `fivetran.api.externalSecretsManagersEntities.listEsmEntities` | `read` | List All Entities Using External Secrets Managers |
| `groups.addUserToGroup` | `fivetran.api.groups.addUserToGroup` | `destructive` | Add a User to a Group |
| `groups.createGroup` | `fivetran.api.groups.createGroup` | `write` | Create a Group |
| `groups.deleteGroup` | `fivetran.api.groups.deleteGroup` | `destructive` | Delete a Group |
| `groups.deleteUserFromGroup` | `fivetran.api.groups.deleteUserFromGroup` | `destructive` | Remove a User from a Group |
| `groups.groupDetails` | `fivetran.api.groups.groupDetails` | `read` | Retrieve Group Details |
| `groups.groupServiceAccount` | `fivetran.api.groups.groupServiceAccount` | `read` | Retrieve Group Service Account |
| `groups.groupSshPublicKey` | `fivetran.api.groups.groupSshPublicKey` | `read` | Retrieve Group Public SSH Key |
| `groups.listAllConnectionsInGroup` | `fivetran.api.groups.listAllConnectionsInGroup` | `read` | List All Connections within a Group |
| `groups.listAllGroups` | `fivetran.api.groups.listAllGroups` | `read` | List All Destinations within Account |
| `groups.listAllUsersInGroup` | `fivetran.api.groups.listAllUsersInGroup` | `read` | List All Users within a Group |
| `groups.modifyGroup` | `fivetran.api.groups.modifyGroup` | `write` | Update a Group |
| `hybridDeploymentAgents.deleteHybridDeploymentAgent` | `fivetran.api.hybridDeploymentAgents.deleteHybridDeploymentAgent` | `destructive` | Delete a Hybrid Deployment Agent |
| `hybridDeploymentAgents.getHybridDeploymentAgent` | `fivetran.api.hybridDeploymentAgents.getHybridDeploymentAgent` | `read` | Returns Hybrid Deployment Agent Details |
| `hybridDeploymentAgents.getHybridDeploymentAgentList` | `fivetran.api.hybridDeploymentAgents.getHybridDeploymentAgentList` | `read` | List Hybrid Deployment Agents |
| `metadata.metadataConnectorConfig` | `fivetran.api.metadata.metadataConnectorConfig` | `read` | Retrieve Connector Configuration Metadata |
| `metadata.metadataConnectors` | `fivetran.api.metadata.metadataConnectors` | `read` | Retrieve Source Metadata |
| `metadata.metadataLogServiceConfig` | `fivetran.api.metadata.metadataLogServiceConfig` | `read` | Retrieve Log Service Type Metadata |
| `metadata.metadataLogServices` | `fivetran.api.metadata.metadataLogServices` | `read` | Retrieve Log Service Types |
| `privateLinks.createPrivateLink` | `fivetran.api.privateLinks.createPrivateLink` | `write` | Create a Private Link |
| `privateLinks.deletePrivateLink` | `fivetran.api.privateLinks.deletePrivateLink` | `destructive` | Delete a Private Link |
| `privateLinks.getPrivateLinkDetails` | `fivetran.api.privateLinks.getPrivateLinkDetails` | `read` | Retrieve Private Link Details |
| `privateLinks.getPrivateLinks` | `fivetran.api.privateLinks.getPrivateLinks` | `read` | List All Private Links |
| `privateLinks.modifyPrivateLink` | `fivetran.api.privateLinks.modifyPrivateLink` | `write` | Update a Private Link |
| `proxy.deleteProxyAgent` | `fivetran.api.proxy.deleteProxyAgent` | `destructive` | Delete a Proxy Agent |
| `proxy.getProxyAgent` | `fivetran.api.proxy.getProxyAgent` | `read` | List all Proxy Agents |
| `proxy.getProxyAgentConnections` | `fivetran.api.proxy.getProxyAgentConnections` | `read` | List All Connections Attached to the Proxy Agent |
| `proxy.getProxyAgentDetails` | `fivetran.api.proxy.getProxyAgentDetails` | `read` | Retrieve Proxy Agent Details |
| `roles.listAllRoles` | `fivetran.api.roles.listAllRoles` | `read` | List all roles |
| `teams.addTeamMembershipInConnection` | `fivetran.api.teams.addTeamMembershipInConnection` | `destructive` | Add Connection Membership |
| `teams.addTeamMembershipInGroup` | `fivetran.api.teams.addTeamMembershipInGroup` | `destructive` | Add Group Membership |
| `teams.addUserToTeam` | `fivetran.api.teams.addUserToTeam` | `destructive` | Add a User to the Team |
| `teams.createTeam` | `fivetran.api.teams.createTeam` | `write` | Create a Team |
| `teams.deleteTeam` | `fivetran.api.teams.deleteTeam` | `destructive` | Delete a Team |
| `teams.deleteTeamMembershipInAccount` | `fivetran.api.teams.deleteTeamMembershipInAccount` | `destructive` | Delete Team from Account |
| `teams.deleteTeamMembershipInConnection` | `fivetran.api.teams.deleteTeamMembershipInConnection` | `destructive` | Delete Connection Membership |
| `teams.deleteTeamMembershipInGroup` | `fivetran.api.teams.deleteTeamMembershipInGroup` | `destructive` | Delete Group Membership |
| `teams.deleteUserFromTeam` | `fivetran.api.teams.deleteUserFromTeam` | `destructive` | Delete a User from a Team |
| `teams.getTeamMembershipInConnection` | `fivetran.api.teams.getTeamMembershipInConnection` | `read` | Retrieve Connection Membership |
| `teams.getTeamMembershipInGroup` | `fivetran.api.teams.getTeamMembershipInGroup` | `read` | Retrieve Group Membership Details |
| `teams.getTeamMembershipsInConnections` | `fivetran.api.teams.getTeamMembershipsInConnections` | `read` | List All Connection Memberships |
| `teams.getTeamMembershipsInGroups` | `fivetran.api.teams.getTeamMembershipsInGroups` | `read` | List All Group Memberships |
| `teams.getUserInTeam` | `fivetran.api.teams.getUserInTeam` | `read` | Retrieve User Membership in a Team |
| `teams.listAllTeams` | `fivetran.api.teams.listAllTeams` | `read` | List All Teams |
| `teams.listUsersInTeam` | `fivetran.api.teams.listUsersInTeam` | `read` | List All User Memberships |
| `teams.modifyTeam` | `fivetran.api.teams.modifyTeam` | `write` | Update a Team |
| `teams.teamDetails` | `fivetran.api.teams.teamDetails` | `read` | Retrieve Team Details |
| `teams.updateTeamMembershipInConnection` | `fivetran.api.teams.updateTeamMembershipInConnection` | `destructive` | Update Connection Membership |
| `teams.updateTeamMembershipInGroup` | `fivetran.api.teams.updateTeamMembershipInGroup` | `destructive` | Update Group Membership |
| `teams.updateUserMembership` | `fivetran.api.teams.updateUserMembership` | `destructive` | Update a User Membership |
| `transformationProjects.createTransformationProject` | `fivetran.api.transformationProjects.createTransformationProject` | `destructive` | Create Transformation Project |
| `transformationProjects.deleteTransformationProject` | `fivetran.api.transformationProjects.deleteTransformationProject` | `destructive` | Delete Transformation Project |
| `transformationProjects.listAllTransformationProjects` | `fivetran.api.transformationProjects.listAllTransformationProjects` | `read` | List all Transformation Projects |
| `transformationProjects.modifyTransformationProject` | `fivetran.api.transformationProjects.modifyTransformationProject` | `destructive` | Update Transformation Project |
| `transformationProjects.testTransformationProject` | `fivetran.api.transformationProjects.testTransformationProject` | `destructive` | Test Transformation Project |
| `transformationProjects.transformationProjectDetails` | `fivetran.api.transformationProjects.transformationProjectDetails` | `read` | Retrieve Transformation Project Details |
| `transformations.cancelTransformation` | `fivetran.api.transformations.cancelTransformation` | `destructive` | Cancel Running Transformation |
| `transformations.createTransformation` | `fivetran.api.transformations.createTransformation` | `destructive` | Create a Transformation |
| `transformations.deleteTransformation` | `fivetran.api.transformations.deleteTransformation` | `destructive` | Delete a Transformation |
| `transformations.runTransformation` | `fivetran.api.transformations.runTransformation` | `destructive` | Run Transformation |
| `transformations.transformationDetails` | `fivetran.api.transformations.transformationDetails` | `read` | Retrieve Transformation Details |
| `transformations.transformationPackageMetadataDetails` | `fivetran.api.transformations.transformationPackageMetadataDetails` | `read` | Retrieve a Quickstart Package Metadata Details |
| `transformations.transformationPackageMetadataList` | `fivetran.api.transformations.transformationPackageMetadataList` | `read` | List All Quickstart Package Metadata |
| `transformations.transformationsList` | `fivetran.api.transformations.transformationsList` | `read` | List all Transformations |
| `transformations.updateTransformation` | `fivetran.api.transformations.updateTransformation` | `destructive` | Update a Transformation |
| `transformations.upgradeTransformationPackage` | `fivetran.api.transformations.upgradeTransformationPackage` | `destructive` | Upgrade Transformation Package |
| `users.addUserMembershipInConnection` | `fivetran.api.users.addUserMembershipInConnection` | `destructive` | Add a Connection Membership |
| `users.addUserMembershipInGroup` | `fivetran.api.users.addUserMembershipInGroup` | `destructive` | Add Group Membership |
| `users.createUser` | `fivetran.api.users.createUser` | `destructive` | Invite a User |
| `users.deleteUser` | `fivetran.api.users.deleteUser` | `destructive` | Delete a User |
| `users.deleteUserMembershipInAccount` | `fivetran.api.users.deleteUserMembershipInAccount` | `destructive` | Delete Account Role |
| `users.deleteUserMembershipInConnection` | `fivetran.api.users.deleteUserMembershipInConnection` | `destructive` | Delete Connection Membership |
| `users.deleteUserMembershipInGroup` | `fivetran.api.users.deleteUserMembershipInGroup` | `destructive` | Delete Group Membership |
| `users.getUserMembershipInConnections` | `fivetran.api.users.getUserMembershipInConnections` | `read` | Retrieve Connection Membership |
| `users.getUserMembershipInGroup` | `fivetran.api.users.getUserMembershipInGroup` | `read` | Retrieve Group Membership Details |
| `users.getUserMembershipsInConnections` | `fivetran.api.users.getUserMembershipsInConnections` | `read` | List All Connection Memberships |
| `users.getUserMembershipsInGroups` | `fivetran.api.users.getUserMembershipsInGroups` | `read` | List All Group Memberships |
| `users.listAllUsers` | `fivetran.api.users.listAllUsers` | `read` | List All Users |
| `users.modifyUser` | `fivetran.api.users.modifyUser` | `destructive` | Update a User |
| `users.updateUserMembershipInConnection` | `fivetran.api.users.updateUserMembershipInConnection` | `destructive` | Update Connection Membership |
| `users.updateUserMembershipInGroup` | `fivetran.api.users.updateUserMembershipInGroup` | `destructive` | Update Group Membership |
| `users.userDetails` | `fivetran.api.users.userDetails` | `read` | Retrieve User Details |
| `webhooks.createAccountWebhook` | `fivetran.api.webhooks.createAccountWebhook` | `destructive` | Create an Account Webhook |
| `webhooks.createGroupWebhook` | `fivetran.api.webhooks.createGroupWebhook` | `destructive` | Create a Group Webhook |
| `webhooks.deleteWebhook` | `fivetran.api.webhooks.deleteWebhook` | `destructive` | Delete a Webhook |
| `webhooks.listAllWebhooks` | `fivetran.api.webhooks.listAllWebhooks` | `read` | List all Webhooks |
| `webhooks.modifyWebhook` | `fivetran.api.webhooks.modifyWebhook` | `destructive` | Update a Webhook |
| `webhooks.testWebhook` | `fivetran.api.webhooks.testWebhook` | `destructive` | Test a Webhook |
| `webhooks.webhookDetails` | `fivetran.api.webhooks.webhookDetails` | `read` | Retrieve Webhook Details |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fivetran

## License

Apache-2.0
