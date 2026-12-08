# @corsair-dev/planetscale

Manage PlanetScale organizations, databases, branches, backups, deploy requests and webhooks through the PlanetScale API.

## Install

```bash
pnpm add @corsair-dev/planetscale
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `anomalies.get` | `planetscale.api.anomalies.get` | `read` | Retrieve a branch anomaly. |
| `anomalies.list` | `planetscale.api.anomalies.list` | `read` | List branch anomalies. |
| `authAttemptExports.create` | `planetscale.api.authAttemptExports.create` | `write` | Create an auth attempt export. |
| `authAttemptExports.downloadAuthAttemptExport` | `planetscale.api.authAttemptExports.downloadAuthAttemptExport` | `read` | Download an auth attempt export. |
| `authAttemptExports.get` | `planetscale.api.authAttemptExports.get` | `read` | Get an auth attempt export status. |
| `backupPolicies.create` | `planetscale.api.backupPolicies.create` | `destructive` | Create a backup policy. |
| `backupPolicies.delete` | `planetscale.api.backupPolicies.delete` | `destructive` | Delete a backup policy. |
| `backupPolicies.get` | `planetscale.api.backupPolicies.get` | `read` | Get a backup policy (GET /organizations/{organization}/databases/{database}/backup-policies/{id}). |
| `backupPolicies.list` | `planetscale.api.backupPolicies.list` | `read` | List backup policies. |
| `backupPolicies.update` | `planetscale.api.backupPolicies.update` | `destructive` | Update a backup policy. |
| `backups.create` | `planetscale.api.backups.create` | `destructive` | Create a backup (POST /organizations/{organization}/databases/{database}/branches/{branch}/backups). |
| `backups.delete` | `planetscale.api.backups.delete` | `destructive` | Delete a backup (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}). |
| `backups.get` | `planetscale.api.backups.get` | `read` | Get a backup (GET /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}). |
| `backups.list` | `planetscale.api.backups.list` | `read` | List backups (GET /organizations/{organization}/databases/{database}/branches/{branch}/backups). |
| `backups.update` | `planetscale.api.backups.update` | `destructive` | Update a backup (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}). |
| `billingPaymentMethod.delete` | `planetscale.api.billingPaymentMethod.delete` | `destructive` | Delete the current billing payment method. |
| `billingPaymentMethod.get` | `planetscale.api.billingPaymentMethod.get` | `read` | Get the current billing payment method. |
| `billingPaymentMethodSetup.get` | `planetscale.api.billingPaymentMethodSetup.get` | `read` | Get a billing payment method setup. |
| `billingPaymentMethodSetup.update` | `planetscale.api.billingPaymentMethodSetup.update` | `destructive` | Create a billing payment method setup. |
| `bouncerResizes.update` | `planetscale.api.bouncerResizes.update` | `destructive` | Upsert a bouncer resize request. |
| `bouncerRestarts.create` | `planetscale.api.bouncerRestarts.create` | `destructive` | Restart a bouncer (POST /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}/restarts). |
| `bouncerRestarts.get` | `planetscale.api.bouncerRestarts.get` | `read` | Get a bouncer restart. |
| `bouncerRestarts.list` | `planetscale.api.bouncerRestarts.list` | `read` | List bouncer restarts. |
| `bouncers.create` | `planetscale.api.bouncers.create` | `write` | Create a bouncer (POST /organizations/{organization}/databases/{database}/branches/{branch}/bouncers). |
| `bouncers.delete` | `planetscale.api.bouncers.delete` | `destructive` | Delete a bouncer (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}). |
| `bouncers.get` | `planetscale.api.bouncers.get` | `read` | Get a bouncer (GET /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}). |
| `bouncers.list` | `planetscale.api.bouncers.list` | `read` | List bouncers (GET /organizations/{organization}/databases/{database}/branches/{branch}/bouncers). |
| `branchBouncerResizes.list` | `planetscale.api.branchBouncerResizes.list` | `read` | Get bouncer resize requests. |
| `branchChanges.cancelBranchChangeRequest` | `planetscale.api.branchChanges.cancelBranchChangeRequest` | `destructive` | Cancel a change request. |
| `branchChanges.get` | `planetscale.api.branchChanges.get` | `read` | Get a branch change request. |
| `branchChanges.list` | `planetscale.api.branchChanges.list` | `read` | Get branch change requests. |
| `branchChanges.update` | `planetscale.api.branchChanges.update` | `write` | Upsert a change request for cluster size, replicas, storage, or parameters. |
| `branchConfigChanges.cancelBranchConfigChangeRequest` | `planetscale.api.branchConfigChanges.cancelBranchConfigChangeRequest` | `destructive` | Cancel a draft or pending branch config change request. |
| `branchConfigChanges.create` | `planetscale.api.branchConfigChanges.create` | `write` | Create a branch config change request. |
| `branchConfigChanges.get` | `planetscale.api.branchConfigChanges.get` | `read` | Get a branch config change request. |
| `branchConfigChanges.list` | `planetscale.api.branchConfigChanges.list` | `read` | List branch config change requests. |
| `branchConfigChanges.submitBranchConfigChangeRequests` | `planetscale.api.branchConfigChanges.submitBranchConfigChangeRequests` | `destructive` | Submit draft config change requests. |
| `branches.create` | `planetscale.api.branches.create` | `destructive` | Create a branch (POST /organizations/{organization}/databases/{database}/branches). |
| `branches.delete` | `planetscale.api.branches.delete` | `destructive` | Delete a branch (DELETE /organizations/{organization}/databases/{database}/branches/{branch}). |
| `branches.demoteBranch` | `planetscale.api.branches.demoteBranch` | `write` | Demote a branch (POST /organizations/{organization}/databases/{database}/branches/{branch}/demote). |
| `branches.disableSafeMigrations` | `planetscale.api.branches.disableSafeMigrations` | `destructive` | Disable safe migrations for a branch. |
| `branches.enableSafeMigrations` | `planetscale.api.branches.enableSafeMigrations` | `destructive` | Enable safe migrations for a branch. |
| `branches.getBranch` | `planetscale.api.branches.getBranch` | `read` | Get a branch (GET /organizations/{organization}/databases/{database}/branches/{branch}). |
| `branches.getBranchSchema` | `planetscale.api.branches.getBranchSchema` | `read` | Get a branch schema (GET /organizations/{organization}/databases/{database}/branches/{branch}/schema). |
| `branches.lintBranchSchema` | `planetscale.api.branches.lintBranchSchema` | `read` | Lint a branch schema. |
| `branches.list` | `planetscale.api.branches.list` | `read` | List branches (GET /organizations/{organization}/databases/{database}/branches). |
| `branches.promoteBranch` | `planetscale.api.branches.promoteBranch` | `destructive` | Promote a branch (POST /organizations/{organization}/databases/{database}/branches/{branch}/promote). |
| `branches.updateBranch` | `planetscale.api.branches.updateBranch` | `write` | Update a branch (PATCH /organizations/{organization}/databases/{database}/branches/{branch}). |
| `branches.updateBranchClusterConfig` | `planetscale.api.branches.updateBranchClusterConfig` | `destructive` | Change a branch cluster configuration. |
| `branches.updateSafeMigrations` | `planetscale.api.branches.updateSafeMigrations` | `destructive` | Update safe migrations for a branch. |
| `branchLogSignatures.create` | `planetscale.api.branchLogSignatures.create` | `write` | Create a log signature. |
| `branchMaintenances.runBranchMaintenance` | `planetscale.api.branchMaintenances.runBranchMaintenance` | `write` | Run maintenance for a Postgres branch. |
| `branchPostgresVersions.list` | `planetscale.api.branchPostgresVersions.list` | `read` | List available Postgres versions for a branch. |
| `branchResizes.get` | `planetscale.api.branchResizes.get` | `read` | Get a branch resize request. |
| `branchResizes.list` | `planetscale.api.branchResizes.list` | `read` | Get branch resize requests. |
| `branchResizes.update` | `planetscale.api.branchResizes.update` | `destructive` | Upsert a resize request. |
| `branchVitessParameters.list` | `planetscale.api.branchVitessParameters.list` | `read` | List Vitess parameters. |
| `changeRequests.cancelChangeRequest` | `planetscale.api.changeRequests.cancelChangeRequest` | `destructive` | Cancel a change request for a branch. |
| `changeRequests.get` | `planetscale.api.changeRequests.get` | `read` | Get a change request for a branch. |
| `changeRequests.list` | `planetscale.api.changeRequests.list` | `read` | List change requests for a branch. |
| `clusterExtensions.list` | `planetscale.api.clusterExtensions.list` | `read` | List cluster extensions. |
| `clusterParameters.list` | `planetscale.api.clusterParameters.list` | `read` | List cluster parameters. |
| `databasePostgresIpRestrictions.create` | `planetscale.api.databasePostgresIpRestrictions.create` | `write` | Create an IP restriction entry. |
| `databasePostgresIpRestrictions.delete` | `planetscale.api.databasePostgresIpRestrictions.delete` | `destructive` | Delete an IP restriction entry. |
| `databasePostgresIpRestrictions.get` | `planetscale.api.databasePostgresIpRestrictions.get` | `read` | Get an IP restriction entry. |
| `databasePostgresIpRestrictions.list` | `planetscale.api.databasePostgresIpRestrictions.list` | `read` | List IP restriction entries. |
| `databasePostgresIpRestrictions.update` | `planetscale.api.databasePostgresIpRestrictions.update` | `write` | Update an IP restriction entry. |
| `databases.create` | `planetscale.api.databases.create` | `destructive` | Create a database (POST /organizations/{organization}/databases). |
| `databases.delete` | `planetscale.api.databases.delete` | `destructive` | Delete a database (DELETE /organizations/{organization}/databases/{database}). |
| `databases.get` | `planetscale.api.databases.get` | `read` | Get a database (GET /organizations/{organization}/databases/{database}). |
| `databases.getDatabaseThrottler` | `planetscale.api.databases.getDatabaseThrottler` | `read` | Get database throttler configurations. |
| `databases.list` | `planetscale.api.databases.list` | `read` | List databases (GET /organizations/{organization}/databases). |
| `databases.listDatabaseRegions` | `planetscale.api.databases.listDatabaseRegions` | `read` | List database regions. |
| `databases.listReadOnlyRegions` | `planetscale.api.databases.listReadOnlyRegions` | `read` | List read-only regions. |
| `databases.updateDatabaseSettings` | `planetscale.api.databases.updateDatabaseSettings` | `write` | Update database settings. |
| `databases.updateDatabaseThrottler` | `planetscale.api.databases.updateDatabaseThrottler` | `write` | Update database throttler configurations. |
| `databaseSleeps.sleepDatabase` | `planetscale.api.databaseSleeps.sleepDatabase` | `write` | Sleep a database (POST /organizations/{organization}/databases/{database}/sleep). |
| `databaseSleeps.wakeDatabase` | `planetscale.api.databaseSleeps.wakeDatabase` | `write` | Wake a database (POST /organizations/{organization}/databases/{database}/wake). |
| `dataTopology.get` | `planetscale.api.dataTopology.get` | `read` | Get the data topology for a Neki branch. |
| `dataTopology.update` | `planetscale.api.dataTopology.update` | `write` | Set the data topology for a Neki branch. |
| `dedicatedReadReplicas.create` | `planetscale.api.dedicatedReadReplicas.create` | `destructive` | Create a dedicated read replica. |
| `dedicatedReadReplicas.delete` | `planetscale.api.dedicatedReadReplicas.delete` | `destructive` | Delete a dedicated read replica. |
| `dedicatedReadReplicas.detachDedicatedReadReplica` | `planetscale.api.dedicatedReadReplicas.detachDedicatedReadReplica` | `destructive` | Detach a dedicated read replica. |
| `dedicatedReadReplicas.get` | `planetscale.api.dedicatedReadReplicas.get` | `read` | Get a dedicated read replica. |
| `dedicatedReadReplicas.list` | `planetscale.api.dedicatedReadReplicas.list` | `read` | List dedicated read replicas. |
| `dedicatedReadReplicas.update` | `planetscale.api.dedicatedReadReplicas.update` | `destructive` | Update a dedicated read replica. |
| `deployRequests.cancelDeployRequest` | `planetscale.api.deployRequests.cancelDeployRequest` | `destructive` | Cancel a queued deploy request. |
| `deployRequests.checkDeployRequestStorage` | `planetscale.api.deployRequests.checkDeployRequestStorage` | `read` | Check deploy request storage. |
| `deployRequests.closeDeployRequest` | `planetscale.api.deployRequests.closeDeployRequest` | `destructive` | Close a deploy request. |
| `deployRequests.completeErroredDeploy` | `planetscale.api.deployRequests.completeErroredDeploy` | `destructive` | Complete an errored deploy. |
| `deployRequests.completeGatedDeployRequest` | `planetscale.api.deployRequests.completeGatedDeployRequest` | `destructive` | Complete a gated deploy request. |
| `deployRequests.completeRevert` | `planetscale.api.deployRequests.completeRevert` | `destructive` | Complete a revert (POST /organizations/{organization}/databases/{database}/deploy-requests/{number}/revert). |
| `deployRequests.create` | `planetscale.api.deployRequests.create` | `destructive` | Create a deploy request. |
| `deployRequests.forceCutoverDeployRequest` | `planetscale.api.deployRequests.forceCutoverDeployRequest` | `destructive` | Enable force cutover for a deploy request. |
| `deployRequests.getDeployment` | `planetscale.api.deployRequests.getDeployment` | `read` | Get a deployment (GET /organizations/{organization}/databases/{database}/deploy-requests/{number}/deployment). |
| `deployRequests.getDeployQueue` | `planetscale.api.deployRequests.getDeployQueue` | `read` | Get the deploy queue. |
| `deployRequests.getDeployRequest` | `planetscale.api.deployRequests.getDeployRequest` | `read` | Get a deploy request. |
| `deployRequests.getDeployRequestThrottler` | `planetscale.api.deployRequests.getDeployRequestThrottler` | `read` | Get deploy request throttler configurations. |
| `deployRequests.listDeployOperations` | `planetscale.api.deployRequests.listDeployOperations` | `read` | List deploy operations. |
| `deployRequests.listDeployRequestReviews` | `planetscale.api.deployRequests.listDeployRequestReviews` | `read` | List deploy request reviews. |
| `deployRequests.listDeployRequests` | `planetscale.api.deployRequests.listDeployRequests` | `read` | List deploy requests. |
| `deployRequests.queueDeployRequest` | `planetscale.api.deployRequests.queueDeployRequest` | `destructive` | Queue a deploy request. |
| `deployRequests.reviewDeployRequest` | `planetscale.api.deployRequests.reviewDeployRequest` | `destructive` | Review a deploy request. |
| `deployRequests.skipRevertPeriod` | `planetscale.api.deployRequests.skipRevertPeriod` | `destructive` | Skip revert period (POST /organizations/{organization}/databases/{database}/deploy-requests/{number}/skip-revert). |
| `deployRequests.updateAggressiveCutover` | `planetscale.api.deployRequests.updateAggressiveCutover` | `destructive` | Update aggressive cutover for a deploy request. |
| `deployRequests.updateAutoApply` | `planetscale.api.deployRequests.updateAutoApply` | `destructive` | Update auto-apply for deploy request. |
| `deployRequests.updateAutoDeleteBranch` | `planetscale.api.deployRequests.updateAutoDeleteBranch` | `destructive` | Update auto-delete branch for deploy request. |
| `deployRequests.updateDeployRequestThrottler` | `planetscale.api.deployRequests.updateDeployRequestThrottler` | `destructive` | Update deploy request throttler configurations. |
| `insightsAgentRunFeedback.get` | `planetscale.api.insightsAgentRunFeedback.get` | `read` | Get your Insights Agent run feedback. |
| `insightsAgentRunFeedback.update` | `planetscale.api.insightsAgentRunFeedback.update` | `write` | Rate an Insights Agent run. |
| `insightsAgentRuns.cancelInsightsAgentRun` | `planetscale.api.insightsAgentRuns.cancelInsightsAgentRun` | `write` | Cancel an Insights Agent run. |
| `insightsAgentRuns.create` | `planetscale.api.insightsAgentRuns.create` | `write` | Create an Insights Agent run. |
| `insightsAgentRuns.get` | `planetscale.api.insightsAgentRuns.get` | `read` | Get an Insights Agent run. |
| `insightsAgentRuns.list` | `planetscale.api.insightsAgentRuns.list` | `read` | List Insights Agent runs. |
| `insightsAgentSchedules.list` | `planetscale.api.insightsAgentSchedules.list` | `read` | List Insights Agent schedules. |
| `insightsAgentSchedules.update` | `planetscale.api.insightsAgentSchedules.update` | `write` | Update an Insights Agent schedule. |
| `invitations.cancelOrganizationInvitation` | `planetscale.api.invitations.cancelOrganizationInvitation` | `destructive` | Cancel an invitation. |
| `invitations.create` | `planetscale.api.invitations.create` | `destructive` | Send an invitation (POST /organizations/{organization}/invitations). |
| `invitations.list` | `planetscale.api.invitations.list` | `read` | List pending invitations. |
| `invoices.getInvoice` | `planetscale.api.invoices.getInvoice` | `read` | Get an invoice (GET /organizations/{organization}/invoices/{id}). |
| `invoices.getInvoiceLineItems` | `planetscale.api.invoices.getInvoiceLineItems` | `read` | Get invoice line items. |
| `invoices.list` | `planetscale.api.invoices.list` | `read` | Get invoices (GET /organizations/{organization}/invoices). |
| `keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest` | `planetscale.api.keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest` | `destructive` | Cancel a draft or pending keyspace config change request. |
| `keyspaceConfigChanges.create` | `planetscale.api.keyspaceConfigChanges.create` | `write` | Create a keyspace config change request. |
| `keyspaceConfigChanges.get` | `planetscale.api.keyspaceConfigChanges.get` | `read` | Get a keyspace config change request. |
| `keyspaceConfigChanges.list` | `planetscale.api.keyspaceConfigChanges.list` | `read` | List keyspace config change requests. |
| `keyspaceResizes.cancelKeyspaceResizeRequest` | `planetscale.api.keyspaceResizes.cancelKeyspaceResizeRequest` | `destructive` | Cancel a resize request. |
| `keyspaceResizes.get` | `planetscale.api.keyspaceResizes.get` | `read` | Get a keyspace resize request. |
| `keyspaceResizes.list` | `planetscale.api.keyspaceResizes.list` | `read` | Get keyspace resize requests. |
| `keyspaceResizes.update` | `planetscale.api.keyspaceResizes.update` | `destructive` | Upsert a resize request. |
| `keyspaces.create` | `planetscale.api.keyspaces.create` | `write` | Create a keyspace (POST /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces). |
| `keyspaces.delete` | `planetscale.api.keyspaces.delete` | `destructive` | Delete a keyspace (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces/{keyspace}). |
| `keyspaces.getKeyspace` | `planetscale.api.keyspaces.getKeyspace` | `read` | Get a keyspace (GET /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces/{keyspace}). |
| `keyspaces.getKeyspaceRolloutStatus` | `planetscale.api.keyspaces.getKeyspaceRolloutStatus` | `read` | Get keyspace rollout status. |
| `keyspaces.list` | `planetscale.api.keyspaces.list` | `read` | Get keyspaces (GET /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces). |
| `keyspaces.update` | `planetscale.api.keyspaces.update` | `write` | Configure keyspace settings. |
| `keyspaceVSchemas.get` | `planetscale.api.keyspaceVSchemas.get` | `read` | Get the VSchema for the keyspace. |
| `keyspaceVSchemas.update` | `planetscale.api.keyspaceVSchemas.update` | `write` | Update the VSchema for the keyspace. |
| `maintenanceEvents.get` | `planetscale.api.maintenanceEvents.get` | `read` | Get a maintenance event. |
| `maintenanceEvents.list` | `planetscale.api.maintenanceEvents.list` | `read` | List maintenance events. |
| `maintenanceEvents.rescheduleMaintenanceEvent` | `planetscale.api.maintenanceEvents.rescheduleMaintenanceEvent` | `write` | Reschedule a maintenance event. |
| `maintenanceSchedules.getBranchMaintenanceWindow` | `planetscale.api.maintenanceSchedules.getBranchMaintenanceWindow` | `read` | Get a branch's maintenance window. |
| `maintenanceSchedules.getMaintenanceSchedule` | `planetscale.api.maintenanceSchedules.getMaintenanceSchedule` | `read` | Get a maintenance schedule. |
| `maintenanceSchedules.list` | `planetscale.api.maintenanceSchedules.list` | `read` | List maintenance schedules. |
| `maintenanceSchedules.updateBranchMaintenanceWindow` | `planetscale.api.maintenanceSchedules.updateBranchMaintenanceWindow` | `write` | Update a branch's maintenance window. |
| `maintenanceSchedules.updateMaintenanceSchedule` | `planetscale.api.maintenanceSchedules.updateMaintenanceSchedule` | `write` | Update a maintenance schedule. |
| `maintenanceWindows.list` | `planetscale.api.maintenanceWindows.list` | `read` | List maintenance windows. |
| `members.get` | `planetscale.api.members.get` | `read` | Get an organization member. |
| `members.list` | `planetscale.api.members.list` | `read` | List organization members. |
| `members.removeOrganizationMember` | `planetscale.api.members.removeOrganizationMember` | `destructive` | Remove a member from an organization. |
| `members.update` | `planetscale.api.members.update` | `destructive` | Update organization member role. |
| `metrics.getBranchKeyspaceTableMetrics` | `planetscale.api.metrics.getBranchKeyspaceTableMetrics` | `read` | Get table storage metrics by keyspace. |
| `metrics.getBranchMetrics` | `planetscale.api.metrics.getBranchMetrics` | `read` | Get time-series metrics. |
| `metrics.getBranchQueryMetrics` | `planetscale.api.metrics.getBranchQueryMetrics` | `read` | Get time-series metrics for SQL queries. |
| `metrics.getBranchTableMetrics` | `planetscale.api.metrics.getBranchTableMetrics` | `read` | Get table storage metrics. |
| `metrics.getBranchTagMetrics` | `planetscale.api.metrics.getBranchTagMetrics` | `read` | Get time-series metrics grouped by query tags. |
| `metrics.getInstantBranchMetrics` | `planetscale.api.metrics.getInstantBranchMetrics` | `read` | Get current metric values. |
| `metrics.getInstantTabletMetrics` | `planetscale.api.metrics.getInstantTabletMetrics` | `read` | Get current tablet metrics. |
| `metrics.getTabletMetrics` | `planetscale.api.metrics.getTabletMetrics` | `read` | Get time-series tablet metrics. |
| `moveTables.cancelMoveTablesWorkflow` | `planetscale.api.moveTables.cancelMoveTablesWorkflow` | `write` | Cancel a MoveTables workflow. |
| `moveTables.completeMoveTablesWorkflow` | `planetscale.api.moveTables.completeMoveTablesWorkflow` | `write` | Complete a MoveTables workflow. |
| `moveTables.create` | `planetscale.api.moveTables.create` | `write` | Create a MoveTables workflow. |
| `moveTables.getMoveTablesWorkflow` | `planetscale.api.moveTables.getMoveTablesWorkflow` | `read` | Show MoveTables workflow details. |
| `moveTables.getMoveTablesWorkflowStatus` | `planetscale.api.moveTables.getMoveTablesWorkflowStatus` | `read` | Show MoveTables workflow status. |
| `moveTables.list` | `planetscale.api.moveTables.list` | `read` | List MoveTables workflows. |
| `moveTables.reverseTrafficMoveTablesWorkflow` | `planetscale.api.moveTables.reverseTrafficMoveTablesWorkflow` | `write` | Reverse traffic back to the source keyspace. |
| `moveTables.startListMoveTablesWorkflows` | `planetscale.api.moveTables.startListMoveTablesWorkflows` | `write` | Start listing MoveTables workflows. |
| `moveTables.startMoveTablesWorkflow` | `planetscale.api.moveTables.startMoveTablesWorkflow` | `write` | Start a MoveTables workflow. |
| `moveTables.stopMoveTablesWorkflow` | `planetscale.api.moveTables.stopMoveTablesWorkflow` | `write` | Stop a MoveTables workflow. |
| `moveTables.switchTrafficMoveTablesWorkflow` | `planetscale.api.moveTables.switchTrafficMoveTablesWorkflow` | `write` | Switch traffic to the target keyspace. |
| `nekiAdminChangeRequests.cancelAdminChangeRequest` | `planetscale.api.nekiAdminChangeRequests.cancelAdminChangeRequest` | `destructive` | Cancel a change request for a Neki admin. |
| `nekiAdminChangeRequests.get` | `planetscale.api.nekiAdminChangeRequests.get` | `read` | Get a change request for a Neki admin. |
| `nekiAdminChangeRequests.list` | `planetscale.api.nekiAdminChangeRequests.list` | `read` | List change requests for a Neki admin. |
| `nekiAdminParameters.list` | `planetscale.api.nekiAdminParameters.list` | `read` | List parameters for a Neki admin. |
| `nekiAdmins.get` | `planetscale.api.nekiAdmins.get` | `read` | Get the admin for a Neki branch. |
| `nekiAdmins.list` | `planetscale.api.nekiAdmins.list` | `read` | List admin size SKUs for a Neki branch. |
| `nekiAdmins.update` | `planetscale.api.nekiAdmins.update` | `write` | Update the admin for a Neki branch. |
| `nekiDefaultShardConfigurationProfiles.get` | `planetscale.api.nekiDefaultShardConfigurationProfiles.get` | `read` | Get the default configuration profile for a Neki branch. |
| `nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile` | `planetscale.api.nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile` | `destructive` | Set the default configuration profile for a Neki branch. |
| `nekiRouterChangeRequests.cancelRouterChangeRequest` | `planetscale.api.nekiRouterChangeRequests.cancelRouterChangeRequest` | `destructive` | Cancel a change request for a Neki router. |
| `nekiRouterChangeRequests.get` | `planetscale.api.nekiRouterChangeRequests.get` | `read` | Get a change request for a Neki router. |
| `nekiRouterChangeRequests.list` | `planetscale.api.nekiRouterChangeRequests.list` | `read` | List change requests for a Neki router. |
| `nekiRouterParameters.list` | `planetscale.api.nekiRouterParameters.list` | `read` | List parameters for a Neki router. |
| `nekiRouters.create` | `planetscale.api.nekiRouters.create` | `destructive` | Create a router for a Neki branch. |
| `nekiRouters.delete` | `planetscale.api.nekiRouters.delete` | `destructive` | Delete a router from a Neki branch. |
| `nekiRouters.get` | `planetscale.api.nekiRouters.get` | `read` | Get a router for a Neki branch. |
| `nekiRouters.listRouters` | `planetscale.api.nekiRouters.listRouters` | `read` | List routers for a Neki branch. |
| `nekiRouters.listRouterSizeSkus` | `planetscale.api.nekiRouters.listRouterSizeSkus` | `read` | List router size SKUs for a Neki branch. |
| `nekiRouters.update` | `planetscale.api.nekiRouters.update` | `destructive` | Update a router for a Neki branch. |
| `nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest` | `planetscale.api.nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest` | `destructive` | Cancel a change request for a Neki configuration profile. |
| `nekiShardConfigurationProfileChangeRequests.get` | `planetscale.api.nekiShardConfigurationProfileChangeRequests.get` | `read` | Get a change request for a Neki configuration profile. |
| `nekiShardConfigurationProfileChangeRequests.list` | `planetscale.api.nekiShardConfigurationProfileChangeRequests.list` | `read` | List change requests for a Neki configuration profile. |
| `nekiShardConfigurationProfileExtensions.list` | `planetscale.api.nekiShardConfigurationProfileExtensions.list` | `read` | List extensions for a Neki configuration profile. |
| `nekiShardConfigurationProfileParameters.list` | `planetscale.api.nekiShardConfigurationProfileParameters.list` | `read` | List parameters for a Neki configuration profile. |
| `nekiShardConfigurationProfiles.create` | `planetscale.api.nekiShardConfigurationProfiles.create` | `destructive` | Create a configuration profile for a Neki branch. |
| `nekiShardConfigurationProfiles.delete` | `planetscale.api.nekiShardConfigurationProfiles.delete` | `destructive` | Delete a configuration profile for a Neki branch. |
| `nekiShardConfigurationProfiles.duplicateShardConfigurationProfile` | `planetscale.api.nekiShardConfigurationProfiles.duplicateShardConfigurationProfile` | `destructive` | Duplicate a configuration profile for a Neki branch. |
| `nekiShardConfigurationProfiles.get` | `planetscale.api.nekiShardConfigurationProfiles.get` | `read` | Get a configuration profile for a Neki branch. |
| `nekiShardConfigurationProfiles.list` | `planetscale.api.nekiShardConfigurationProfiles.list` | `read` | List configuration profiles for a Neki branch. |
| `nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance` | `planetscale.api.nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance` | `destructive` | Run maintenance for a Neki configuration profile. |
| `nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance` | `planetscale.api.nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance` | `destructive` | Run maintenance for selected Neki configuration profiles. |
| `nekiShardConfigurationProfiles.update` | `planetscale.api.nekiShardConfigurationProfiles.update` | `destructive` | Update a configuration profile for a Neki branch. |
| `nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards` | `planetscale.api.nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards` | `destructive` | Assign shards to a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards` | `planetscale.api.nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards` | `destructive` | Add shards to a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.create` | `planetscale.api.nekiShardConfigurationProfileShards.create` | `destructive` | Add a shard to a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard` | `planetscale.api.nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard` | `destructive` | Remove a shard from a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards` | `planetscale.api.nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards` | `destructive` | Remove shards from a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.get` | `planetscale.api.nekiShardConfigurationProfileShards.get` | `read` | Get a shard in a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.list` | `planetscale.api.nekiShardConfigurationProfileShards.list` | `read` | List shards for a Neki configuration profile. |
| `nekiShardConfigurationProfileShards.update` | `planetscale.api.nekiShardConfigurationProfileShards.update` | `destructive` | Update a shard in a Neki configuration profile. |
| `nekiShards.create` | `planetscale.api.nekiShards.create` | `destructive` | Add shards to a Neki branch. |
| `nekiShards.delete` | `planetscale.api.nekiShards.delete` | `destructive` | Remove a shard from a Neki branch. |
| `nekiShards.get` | `planetscale.api.nekiShards.get` | `read` | Get a shard for a Neki branch. |
| `nekiShards.list` | `planetscale.api.nekiShards.list` | `read` | List shards for a Neki branch. |
| `nekiShards.update` | `planetscale.api.nekiShards.update` | `destructive` | Update a shard for a Neki branch. |
| `oAuthApplications.delete` | `planetscale.api.oAuthApplications.delete` | `destructive` | Delete an OAuth token. |
| `oAuthApplications.getOauthApplication` | `planetscale.api.oAuthApplications.getOauthApplication` | `read` | Get an OAuth application. |
| `oAuthApplications.getOauthToken` | `planetscale.api.oAuthApplications.getOauthToken` | `read` | Get an OAuth token (GET /organizations/{organization}/oauth-applications/{application_id}/tokens/{token_id}). |
| `oAuthApplications.list` | `planetscale.api.oAuthApplications.list` | `read` | List OAuth applications. |
| `oAuthTokens.create` | `planetscale.api.oAuthTokens.create` | `destructive` | Create or renew an OAuth token. |
| `organizationCustomRoles.create` | `planetscale.api.organizationCustomRoles.create` | `write` | Create a custom organization role. |
| `organizationCustomRoles.delete` | `planetscale.api.organizationCustomRoles.delete` | `destructive` | Delete a custom organization role. |
| `organizationCustomRoles.list` | `planetscale.api.organizationCustomRoles.list` | `read` | List custom organization roles. |
| `organizationCustomRoles.update` | `planetscale.api.organizationCustomRoles.update` | `write` | Update a custom organization role. |
| `organizationPostgresVersions.list` | `planetscale.api.organizationPostgresVersions.list` | `read` | List available Postgres versions for an organization. |
| `organizations.get` | `planetscale.api.organizations.get` | `read` | Get an organization (GET /organizations/{organization}). |
| `organizations.list` | `planetscale.api.organizations.list` | `read` | List organizations (GET /organizations). |
| `organizations.listAuditLogs` | `planetscale.api.organizations.listAuditLogs` | `read` | List audit logs (GET /organizations/{organization}/audit-log). |
| `organizations.listClusterSizeSkus` | `planetscale.api.organizations.listClusterSizeSkus` | `read` | List available cluster sizes. |
| `organizations.listRegionsForOrganization` | `planetscale.api.organizations.listRegionsForOrganization` | `read` | List regions for an organization. |
| `organizationSso.configureOrganizationSso` | `planetscale.api.organizationSso.configureOrganizationSso` | `write` | Open the SSO configuration portal. |
| `organizationSso.disableOrganizationSso` | `planetscale.api.organizationSso.disableOrganizationSso` | `destructive` | Disable organization SSO. |
| `organizationSso.disableOrganizationSsoDirectory` | `planetscale.api.organizationSso.disableOrganizationSsoDirectory` | `destructive` | Disable directory sync. |
| `organizationSso.enableOrganizationSso` | `planetscale.api.organizationSso.enableOrganizationSso` | `write` | Enable organization SSO. |
| `organizationSso.enableOrganizationSsoDirectory` | `planetscale.api.organizationSso.enableOrganizationSsoDirectory` | `write` | Open the directory sync portal. |
| `organizationSso.get` | `planetscale.api.organizationSso.get` | `read` | Get organization SSO status. |
| `organizationSsoDomains.create` | `planetscale.api.organizationSsoDomains.create` | `write` | Start SSO domain verification. |
| `organizationSsoDomains.delete` | `planetscale.api.organizationSsoDomains.delete` | `destructive` | Delete an SSO domain. |
| `organizationSsoDomains.get` | `planetscale.api.organizationSsoDomains.get` | `read` | Get an SSO domain (GET /organizations/{organization}/sso/domains/{id}). |
| `organizationSsoDomains.list` | `planetscale.api.organizationSsoDomains.list` | `read` | List organization SSO domains. |
| `passwords.create` | `planetscale.api.passwords.create` | `destructive` | Create a password (POST /organizations/{organization}/databases/{database}/branches/{branch}/passwords). |
| `passwords.delete` | `planetscale.api.passwords.delete` | `destructive` | Delete a password (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}). |
| `passwords.get` | `planetscale.api.passwords.get` | `read` | Get a password (GET /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}). |
| `passwords.list` | `planetscale.api.passwords.list` | `read` | List passwords (GET /organizations/{organization}/databases/{database}/branches/{branch}/passwords). |
| `passwords.renewPassword` | `planetscale.api.passwords.renewPassword` | `destructive` | Renew a password (POST /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}/renew). |
| `passwords.update` | `planetscale.api.passwords.update` | `destructive` | Update a password (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}). |
| `postgresVersions.list` | `planetscale.api.postgresVersions.list` | `read` | List available Postgres versions. |
| `queryInsights.getBranchQuery` | `planetscale.api.queryInsights.getBranchQuery` | `read` | Retrieve a branch query. |
| `queryInsights.getQueryStatistics` | `planetscale.api.queryInsights.getQueryStatistics` | `read` | Retrieve query statistics. |
| `queryInsights.getQuerySummary` | `planetscale.api.queryInsights.getQuerySummary` | `read` | Retrieve a summary of query statistics. |
| `queryInsights.list` | `planetscale.api.queryInsights.list` | `read` | List branch queries (GET /organizations/{organization}/databases/{database}/branches/{branch}/insights). |
| `queryInsightsErrors.get` | `planetscale.api.queryInsightsErrors.get` | `read` | List queries for an error fingerprint. |
| `queryInsightsErrors.list` | `planetscale.api.queryInsightsErrors.list` | `read` | List branch query errors. |
| `queryInsightsReports.create` | `planetscale.api.queryInsightsReports.create` | `write` | Create a new query patterns report. |
| `queryInsightsReports.delete` | `planetscale.api.queryInsightsReports.delete` | `destructive` | Delete a query patterns report. |
| `queryInsightsReports.getQueryPatternsReport` | `planetscale.api.queryInsightsReports.getQueryPatternsReport` | `read` | Download a finished query patterns report. |
| `queryInsightsReports.getQueryPatternsReportStatus` | `planetscale.api.queryInsightsReports.getQueryPatternsReportStatus` | `read` | Show the status of a query patterns report. |
| `queryInsightsReports.list` | `planetscale.api.queryInsightsReports.list` | `read` | List generated query patterns reports. |
| `queryInsightsTags.get` | `planetscale.api.queryInsightsTags.get` | `read` | Retrieve a query tag. |
| `queryInsightsTags.listBranchQueryTags` | `planetscale.api.queryInsightsTags.listBranchQueryTags` | `read` | List query tags (GET /organizations/{organization}/databases/{database}/branches/{branch}/insights/tags). |
| `queryInsightsTags.listBranchQueryTagSummaries` | `planetscale.api.queryInsightsTags.listBranchQueryTagSummaries` | `read` | List query statistics grouped by tag. |
| `queryInsightsTrafficBudgets.list` | `planetscale.api.queryInsightsTrafficBudgets.list` | `read` | List traffic budgets affecting a query fingerprint. |
| `readOnlyReplicaChanges.list` | `planetscale.api.readOnlyReplicaChanges.list` | `read` | Get dedicated read replica change requests. |
| `regions.list` | `planetscale.api.regions.list` | `read` | List public regions (GET /regions). |
| `roles.create` | `planetscale.api.roles.create` | `write` | Create role credentials. |
| `roles.delete` | `planetscale.api.roles.delete` | `destructive` | Delete role credentials. |
| `roles.getDefaultRole` | `planetscale.api.roles.getDefaultRole` | `read` | Get the default postgres role. |
| `roles.getRole` | `planetscale.api.roles.getRole` | `read` | Get a role (GET /organizations/{organization}/databases/{database}/branches/{branch}/roles/{id}). |
| `roles.list` | `planetscale.api.roles.list` | `read` | List roles (GET /organizations/{organization}/databases/{database}/branches/{branch}/roles). |
| `roles.reassignRoleObjects` | `planetscale.api.roles.reassignRoleObjects` | `write` | Reassign objects owned by one role to another role. |
| `roles.renewRole` | `planetscale.api.roles.renewRole` | `write` | Renew role expiration. |
| `roles.resetDefaultRole` | `planetscale.api.roles.resetDefaultRole` | `destructive` | Reset default credentials. |
| `roles.resetRole` | `planetscale.api.roles.resetRole` | `destructive` | Reset a role's password. |
| `roles.update` | `planetscale.api.roles.update` | `write` | Update role name (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/roles/{id}). |
| `schemaRecommendations.dismissSchemaRecommendation` | `planetscale.api.schemaRecommendations.dismissSchemaRecommendation` | `write` | Dismiss a schema recommendation. |
| `schemaRecommendations.get` | `planetscale.api.schemaRecommendations.get` | `read` | Get a schema recommendation. |
| `schemaRecommendations.list` | `planetscale.api.schemaRecommendations.list` | `read` | List schema recommendations. |
| `serviceTokens.create` | `planetscale.api.serviceTokens.create` | `destructive` | Create a service token. |
| `serviceTokens.delete` | `planetscale.api.serviceTokens.delete` | `destructive` | Delete a service token. |
| `serviceTokens.duplicateServiceToken` | `planetscale.api.serviceTokens.duplicateServiceToken` | `destructive` | Duplicate a service token. |
| `serviceTokens.get` | `planetscale.api.serviceTokens.get` | `read` | Get a service token (GET /organizations/{organization}/service-tokens/{id}). |
| `serviceTokens.list` | `planetscale.api.serviceTokens.list` | `read` | List service tokens (GET /organizations/{organization}/service-tokens). |
| `serviceTokens.update` | `planetscale.api.serviceTokens.update` | `destructive` | Update a service token. |
| `switchovers.create` | `planetscale.api.switchovers.create` | `destructive` | Create a switchover (POST /organizations/{organization}/databases/{database}/branches/{branch}/switchovers). |
| `switchovers.get` | `planetscale.api.switchovers.get` | `read` | Get a switchover (GET /organizations/{organization}/databases/{database}/branches/{branch}/switchovers/{id}). |
| `switchovers.list` | `planetscale.api.switchovers.list` | `read` | List switchovers (GET /organizations/{organization}/databases/{database}/branches/{branch}/switchovers). |
| `teamMembers.addOrganizationTeamMember` | `planetscale.api.teamMembers.addOrganizationTeamMember` | `write` | Add a member to a team. |
| `teamMembers.get` | `planetscale.api.teamMembers.get` | `read` | Get a team member (GET /organizations/{organization}/teams/{team}/members/{id}). |
| `teamMembers.list` | `planetscale.api.teamMembers.list` | `read` | List team members (GET /organizations/{organization}/teams/{team}/members). |
| `teamMembers.removeOrganizationTeamMember` | `planetscale.api.teamMembers.removeOrganizationTeamMember` | `destructive` | Remove a member from a team. |
| `teams.create` | `planetscale.api.teams.create` | `write` | Create an organization team. |
| `teams.delete` | `planetscale.api.teams.delete` | `destructive` | Delete an organization team. |
| `teams.get` | `planetscale.api.teams.get` | `read` | Get an organization team. |
| `teams.list` | `planetscale.api.teams.list` | `read` | List teams in an organization. |
| `teams.update` | `planetscale.api.teams.update` | `write` | Update an organization team. |
| `trafficBudgets.create` | `planetscale.api.trafficBudgets.create` | `destructive` | Create a traffic budget. |
| `trafficBudgets.delete` | `planetscale.api.trafficBudgets.delete` | `destructive` | Delete a traffic budget. |
| `trafficBudgets.get` | `planetscale.api.trafficBudgets.get` | `read` | Get a traffic budget. |
| `trafficBudgets.list` | `planetscale.api.trafficBudgets.list` | `read` | List traffic budgets. |
| `trafficBudgets.update` | `planetscale.api.trafficBudgets.update` | `destructive` | Update a traffic budget. |
| `trafficRules.create` | `planetscale.api.trafficRules.create` | `write` | Create a traffic rule. |
| `trafficRules.delete` | `planetscale.api.trafficRules.delete` | `destructive` | Delete a traffic rule. |
| `users.get` | `planetscale.api.users.get` | `read` | Get current user (GET /user). |
| `vtctldOperations.get` | `planetscale.api.vtctldOperations.get` | `read` | Get a vtctld operation. |
| `webhooks.create` | `planetscale.api.webhooks.create` | `write` | Create a webhook (POST /organizations/{organization}/databases/{database}/webhooks). |
| `webhooks.delete` | `planetscale.api.webhooks.delete` | `destructive` | Delete a webhook (DELETE /organizations/{organization}/databases/{database}/webhooks/{id}). |
| `webhooks.get` | `planetscale.api.webhooks.get` | `read` | Get a webhook (GET /organizations/{organization}/databases/{database}/webhooks/{id}). |
| `webhooks.list` | `planetscale.api.webhooks.list` | `read` | List webhooks (GET /organizations/{organization}/databases/{database}/webhooks). |
| `webhooks.testWebhook` | `planetscale.api.webhooks.testWebhook` | `destructive` | Test a webhook (POST /organizations/{organization}/databases/{database}/webhooks/{id}/test). |
| `webhooks.update` | `planetscale.api.webhooks.update` | `write` | Update a webhook (PATCH /organizations/{organization}/databases/{database}/webhooks/{id}). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 27 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/planetscale

## License

Apache-2.0
