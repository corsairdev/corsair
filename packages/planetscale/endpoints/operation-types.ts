// Generated from PlanetScale's OpenAPI spec (https://planetscale.com/docs/openapi.yaml,
// fetched 2026-12-08); planetscale-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type PlanetScaleJsonValue =
	| null
	| boolean
	| number
	| string
	| PlanetScaleJsonValue[]
	| { [key: string]: PlanetScaleJsonValue | undefined };

export const PLANETSCALE_OPERATION_IDS = [
	'anomalies.get',
	'anomalies.list',
	'authAttemptExports.create',
	'authAttemptExports.downloadAuthAttemptExport',
	'authAttemptExports.get',
	'backupPolicies.create',
	'backupPolicies.delete',
	'backupPolicies.get',
	'backupPolicies.list',
	'backupPolicies.update',
	'backups.create',
	'backups.delete',
	'backups.get',
	'backups.list',
	'backups.update',
	'billingPaymentMethod.delete',
	'billingPaymentMethod.get',
	'billingPaymentMethodSetup.get',
	'billingPaymentMethodSetup.update',
	'bouncerResizes.update',
	'bouncerRestarts.create',
	'bouncerRestarts.get',
	'bouncerRestarts.list',
	'bouncers.create',
	'bouncers.delete',
	'bouncers.get',
	'bouncers.list',
	'branchBouncerResizes.list',
	'branchChanges.cancelBranchChangeRequest',
	'branchChanges.get',
	'branchChanges.list',
	'branchChanges.update',
	'branchConfigChanges.cancel',
	'branchConfigChanges.create',
	'branchConfigChanges.get',
	'branchConfigChanges.list',
	'branchConfigChanges.submitBranchConfigChangeRequests',
	'branchLogSignatures.create',
	'branchMaintenances.runBranchMaintenance',
	'branchPostgresVersions.list',
	'branchResizes.get',
	'branchResizes.list',
	'branchResizes.update',
	'branchVitessParameters.list',
	'branches.create',
	'branches.delete',
	'branches.demoteBranch',
	'branches.disableSafeMigrations',
	'branches.enableSafeMigrations',
	'branches.getBranch',
	'branches.getBranchSchema',
	'branches.lintBranchSchema',
	'branches.list',
	'branches.promoteBranch',
	'branches.updateBranch',
	'branches.updateBranchClusterConfig',
	'branches.updateSafeMigrations',
	'changeRequests.cancelChangeRequest',
	'changeRequests.get',
	'changeRequests.list',
	'clusterExtensions.list',
	'clusterParameters.list',
	'dataTopology.get',
	'dataTopology.update',
	'databasePostgresIpRestrictions.create',
	'databasePostgresIpRestrictions.delete',
	'databasePostgresIpRestrictions.get',
	'databasePostgresIpRestrictions.list',
	'databasePostgresIpRestrictions.update',
	'databaseSleeps.sleepDatabase',
	'databaseSleeps.wakeDatabase',
	'databases.create',
	'databases.delete',
	'databases.get',
	'databases.getDatabaseThrottler',
	'databases.list',
	'databases.listDatabaseRegions',
	'databases.listReadOnlyRegions',
	'databases.updateDatabaseSettings',
	'databases.updateDatabaseThrottler',
	'dedicatedReadReplicas.create',
	'dedicatedReadReplicas.delete',
	'dedicatedReadReplicas.detachDedicatedReadReplica',
	'dedicatedReadReplicas.get',
	'dedicatedReadReplicas.list',
	'dedicatedReadReplicas.update',
	'deployRequests.cancelDeployRequest',
	'deployRequests.checkDeployRequestStorage',
	'deployRequests.closeDeployRequest',
	'deployRequests.completeErroredDeploy',
	'deployRequests.completeGatedDeployRequest',
	'deployRequests.completeRevert',
	'deployRequests.create',
	'deployRequests.forceCutoverDeployRequest',
	'deployRequests.getDeployQueue',
	'deployRequests.getDeployRequest',
	'deployRequests.getDeployRequestThrottler',
	'deployRequests.getDeployment',
	'deployRequests.listDeployOperations',
	'deployRequests.listDeployRequestReviews',
	'deployRequests.listDeployRequests',
	'deployRequests.queueDeployRequest',
	'deployRequests.reviewDeployRequest',
	'deployRequests.skipRevertPeriod',
	'deployRequests.updateAggressiveCutover',
	'deployRequests.updateAutoApply',
	'deployRequests.updateAutoDeleteBranch',
	'deployRequests.updateDeployRequestThrottler',
	'insightsAgentRunFeedback.get',
	'insightsAgentRunFeedback.update',
	'insightsAgentRuns.cancelInsightsAgentRun',
	'insightsAgentRuns.create',
	'insightsAgentRuns.get',
	'insightsAgentRuns.list',
	'insightsAgentSchedules.list',
	'insightsAgentSchedules.update',
	'invitations.cancel',
	'invitations.create',
	'invitations.list',
	'invoices.getInvoice',
	'invoices.getInvoiceLineItems',
	'invoices.list',
	'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest',
	'keyspaceConfigChanges.create',
	'keyspaceConfigChanges.get',
	'keyspaceConfigChanges.list',
	'keyspaceResizes.cancelKeyspaceResizeRequest',
	'keyspaceResizes.get',
	'keyspaceResizes.list',
	'keyspaceResizes.update',
	'keyspaceVSchemas.get',
	'keyspaceVSchemas.update',
	'keyspaces.create',
	'keyspaces.delete',
	'keyspaces.getKeyspace',
	'keyspaces.getKeyspaceRolloutStatus',
	'keyspaces.list',
	'keyspaces.update',
	'maintenanceEvents.get',
	'maintenanceEvents.list',
	'maintenanceEvents.rescheduleMaintenanceEvent',
	'maintenanceSchedules.getBranchMaintenanceWindow',
	'maintenanceSchedules.getMaintenanceSchedule',
	'maintenanceSchedules.list',
	'maintenanceSchedules.updateBranchMaintenanceWindow',
	'maintenanceSchedules.updateMaintenanceSchedule',
	'maintenanceWindows.list',
	'members.get',
	'members.list',
	'members.removeOrganizationMember',
	'members.update',
	'metrics.getBranchKeyspaceTableMetrics',
	'metrics.getBranchMetrics',
	'metrics.getBranchQueryMetrics',
	'metrics.getBranchTableMetrics',
	'metrics.getBranchTagMetrics',
	'metrics.getInstantBranchMetrics',
	'metrics.getInstantTabletMetrics',
	'metrics.getTabletMetrics',
	'moveTables.cancelMoveTablesWorkflow',
	'moveTables.completeMoveTablesWorkflow',
	'moveTables.create',
	'moveTables.getMoveTablesWorkflow',
	'moveTables.getMoveTablesWorkflowStatus',
	'moveTables.list',
	'moveTables.reverseTrafficMoveTablesWorkflow',
	'moveTables.startListMoveTablesWorkflows',
	'moveTables.startMoveTablesWorkflow',
	'moveTables.stopMoveTablesWorkflow',
	'moveTables.switchTrafficMoveTablesWorkflow',
	'nekiAdminChangeRequests.cancelAdminChangeRequest',
	'nekiAdminChangeRequests.get',
	'nekiAdminChangeRequests.list',
	'nekiAdminParameters.list',
	'nekiAdmins.get',
	'nekiAdmins.list',
	'nekiAdmins.update',
	'nekiDefaultShardConfigurationProfiles.get',
	'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile',
	'nekiRouterChangeRequests.cancelRouterChangeRequest',
	'nekiRouterChangeRequests.get',
	'nekiRouterChangeRequests.list',
	'nekiRouterParameters.list',
	'nekiRouters.create',
	'nekiRouters.delete',
	'nekiRouters.get',
	'nekiRouters.listRouterSizeSkus',
	'nekiRouters.listRouters',
	'nekiRouters.update',
	'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest',
	'nekiShardConfigurationProfileChangeRequests.get',
	'nekiShardConfigurationProfileChangeRequests.list',
	'nekiShardConfigurationProfileExtensions.list',
	'nekiShardConfigurationProfileParameters.list',
	'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards',
	'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards',
	'nekiShardConfigurationProfileShards.create',
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard',
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards',
	'nekiShardConfigurationProfileShards.get',
	'nekiShardConfigurationProfileShards.list',
	'nekiShardConfigurationProfileShards.update',
	'nekiShardConfigurationProfiles.create',
	'nekiShardConfigurationProfiles.delete',
	'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile',
	'nekiShardConfigurationProfiles.get',
	'nekiShardConfigurationProfiles.list',
	'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance',
	'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance',
	'nekiShardConfigurationProfiles.update',
	'nekiShards.create',
	'nekiShards.delete',
	'nekiShards.get',
	'nekiShards.list',
	'nekiShards.update',
	'oAuthApplications.delete',
	'oAuthApplications.getOauthApplication',
	'oAuthApplications.getOauthToken',
	'oAuthApplications.list',
	'oAuthTokens.create',
	'organizationCustomRoles.create',
	'organizationCustomRoles.delete',
	'organizationCustomRoles.list',
	'organizationCustomRoles.update',
	'organizationPostgresVersions.list',
	'organizationSso.configureOrganizationSso',
	'organizationSso.disableOrganizationSso',
	'organizationSso.disableOrganizationSsoDirectory',
	'organizationSso.enableOrganizationSso',
	'organizationSso.enableOrganizationSsoDirectory',
	'organizationSso.get',
	'organizationSsoDomains.create',
	'organizationSsoDomains.delete',
	'organizationSsoDomains.get',
	'organizationSsoDomains.list',
	'organizations.auditLogs.list',
	'organizations.clusterSizeSkus.list',
	'organizations.get',
	'organizations.list',
	'organizations.regions.list',
	'passwords.create',
	'passwords.delete',
	'passwords.get',
	'passwords.list',
	'passwords.renewPassword',
	'passwords.update',
	'postgresVersions.list',
	'queryInsights.getBranchQuery',
	'queryInsights.getQueryStatistics',
	'queryInsights.getQuerySummary',
	'queryInsights.list',
	'queryInsightsErrors.get',
	'queryInsightsErrors.list',
	'queryInsightsReports.create',
	'queryInsightsReports.delete',
	'queryInsightsReports.getQueryPatternsReport',
	'queryInsightsReports.getQueryPatternsReportStatus',
	'queryInsightsReports.list',
	'queryInsightsTags.get',
	'queryInsightsTags.listBranchQueryTagSummaries',
	'queryInsightsTags.listBranchQueryTags',
	'queryInsightsTrafficBudgets.list',
	'readOnlyReplicaChanges.list',
	'regions.list',
	'roles.create',
	'roles.delete',
	'roles.getDefaultRole',
	'roles.getRole',
	'roles.list',
	'roles.reassignRoleObjects',
	'roles.renewRole',
	'roles.resetDefaultRole',
	'roles.resetRole',
	'roles.update',
	'schemaRecommendations.dismissSchemaRecommendation',
	'schemaRecommendations.get',
	'schemaRecommendations.list',
	'serviceTokens.create',
	'serviceTokens.delete',
	'serviceTokens.duplicateServiceToken',
	'serviceTokens.get',
	'serviceTokens.list',
	'serviceTokens.update',
	'switchovers.create',
	'switchovers.get',
	'switchovers.list',
	'teamMembers.addOrganizationTeamMember',
	'teamMembers.get',
	'teamMembers.list',
	'teamMembers.removeOrganizationTeamMember',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.update',
	'trafficBudgets.create',
	'trafficBudgets.delete',
	'trafficBudgets.get',
	'trafficBudgets.list',
	'trafficBudgets.update',
	'trafficRules.create',
	'trafficRules.delete',
	'users.get',
	'vtctldOperations.get',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.testWebhook',
	'webhooks.update',
] as const;

export type PlanetScaleOperationId = (typeof PLANETSCALE_OPERATION_IDS)[number];

export type PlanetScaleOperationInputs = {
	'anomalies.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The anomaly ID */
		id: string;
	};
	'anomalies.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Start time for filtering anomalies (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering anomalies (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering anomalies */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'authAttemptExports.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The inclusive start of the export window as a timestamp */
		start_at: string;
		/** The exclusive end of the export window as a timestamp */
		end_at: string;
		/** The data format inside the ZIP archive */
		format?: string;
		filters?: {
			/** Source IP addresses or CIDR ranges */
			source_ips?: Array<string>;
			/** Branch public IDs or database/branch names */
			branches?: Array<string>;
			/** Authentication outcomes */
			outcomes?: Array<string>;
			/** Authentication usernames */
			usernames?: Array<string>;
			/** Startup database names */
			startup_databases?: Array<string>;
			/** Public authentication failure reasons */
			failure_reasons?: Array<string>;
			/** Authentication backend routes */
			backend_routes?: Array<string>;
		};
	};
	'authAttemptExports.downloadAuthAttemptExport': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The ID of the auth attempt export */
		id: string;
	};
	'authAttemptExports.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The ID of the auth attempt export */
		id: string;
	};
	'backupPolicies.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** The name of the backup policy */
		name?: string;
		/** Whether the policy is for production or development branches */
		target?: 'production' | 'development';
		/** A number value for the retention period of the backup policy */
		retention_value?: number;
		/** The unit for the retention period of the backup policy */
		retention_unit?: 'hour' | 'day' | 'week' | 'month' | 'year';
		/** A number value for the frequency of the backup policy */
		frequency_value?: number;
		/** The unit for the frequency of the backup policy */
		frequency_unit?: 'hour' | 'day' | 'week' | 'month';
		/** The time of day that the backup is scheduled, in HH:MM format */
		schedule_time?: string;
		/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
		schedule_day?: number;
		/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
		schedule_week?: number;
	};
	'backupPolicies.delete': {
		/** The ID of the backup policy */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'backupPolicies.get': {
		/** The ID of the backup policy */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'backupPolicies.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'backupPolicies.update': {
		/** The ID of the backup policy */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** The name of the backup policy */
		name?: string;
		/** Whether the policy is for production or development branches */
		target?: 'production' | 'development';
		/** A number value for the retention period of the backup policy */
		retention_value?: number;
		/** The unit for the retention period of the backup policy */
		retention_unit?: 'hour' | 'day' | 'week' | 'month' | 'year';
		/** A number value for the frequency of the backup policy */
		frequency_value?: number;
		/** The unit for the frequency of the backup policy */
		frequency_unit?: 'hour' | 'day' | 'week' | 'month';
		/** The time of day that the backup is scheduled, in HH:MM format */
		schedule_time?: string;
		/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
		schedule_day?: number;
		/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
		schedule_week?: number;
	};
	'backups.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Name for the backup */
		name?: string;
		/** Unit for the retention period of the backup */
		retention_unit?: 'hour' | 'day' | 'week' | 'month' | 'year';
		/** Value between `1` and `1000` for the retention period of the backup (i.e retention_value `6` and retention_unit `hour` means 6 hours) */
		retention_value?: number;
		/** Whether the backup is an immediate backup that may affect database performance. Emergency backups are only supported for PostgreSQL databases. */
		emergency?: boolean;
	};
	'backups.delete': {
		/** The ID of the backup */
		id: string;
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'backups.get': {
		/** The ID for the backup */
		id: string;
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'backups.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Whether to include all backups, including deleted ones */
		all?: boolean;
		/** Filter backups by state */
		state?:
			| 'pending'
			| 'running'
			| 'success'
			| 'failed'
			| 'canceled'
			| 'ignored';
		/** Filter backups by backup policy ID */
		policy?: string;
		/** Filter backups started after this date (e.g. 2023-01-01T00:00:00Z) */
		from?: string;
		/** Filter backups started before this date (e.g. 2023-01-31T23:59:59Z) */
		to?: string;
		/** Filter backups that are running during a specific time (e.g. 2023-01-01T00:00:00Z..2023-01-01T23:59:59Z) */
		running_at?: string;
		/** Filter backups by production branch */
		production?: boolean;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'backups.update': {
		/** The ID of the backup */
		id: string;
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Whether the backup is protected from deletion or not */
		protected?: boolean;
	};
	'billingPaymentMethod.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'billingPaymentMethod.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'billingPaymentMethodSetup.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Billing payment method setup ID from `update_payment_method`. Example: `pmsetup_1234`. */
		id: string;
	};
	'billingPaymentMethodSetup.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'bouncerResizes.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer */
		bouncer: string;
		/** The bouncer size SKU name (e.g., 'PGB_5', 'PGB_10', 'PGB_20', 'PGB_40', 'PGB_80', 'PGB_160'). Defaults to 'PGB_5'. */
		bouncer_size?: string;
		/** The number of PgBouncers per availability zone. Defaults to 1. */
		replicas_per_cell?: number;
		/** The type of server the bouncer targets. */
		target?: string;
		/** Bouncer configuration parameters nested by namespace (e.g., {"pgbouncer": {"default_pool_size": "100"}}). Use the 'List cluster parameters' endpoint to retrieve available parameters. Only parameters with namespace 'pgbouncer' can be updated. */
		parameters?: Record<string, PlanetScaleJsonValue>;
	};
	'bouncerRestarts.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer, or `primary` for the built-in PgBouncer of the primary instance */
		bouncer: string;
	};
	'bouncerRestarts.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer, or `primary` for the built-in PgBouncer of the primary instance */
		bouncer: string;
		/** The ID of the restart */
		id: string;
	};
	'bouncerRestarts.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer, or `primary` for the built-in PgBouncer of the primary instance */
		bouncer: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'bouncers.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The bouncer name */
		name?: string;
		/** The type of server the bouncer targets */
		target?: string;
		/** The size SKU for the bouncer */
		bouncer_size?: string;
		/** The number of replica servers per cell */
		replicas_per_cell?: number;
		/** The ID of the dedicated read replica where the bouncer should run */
		dedicated_read_replica_id?: string;
	};
	'bouncers.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer */
		bouncer: string;
	};
	'bouncers.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the bouncer */
		bouncer: string;
	};
	'bouncers.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branchBouncerResizes.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branchChanges.cancelBranchChangeRequest': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'branchChanges.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the change request */
		id: string;
	};
	'branchChanges.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branchChanges.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The size of the cluster. Available sizes can be found using the 'List cluster sizes' endpoint. Changing a production branch to a PS-DEV size demotes it and also requires `connect_production_branch` or `demote_branches` access, or the `demote_branches` OAuth scope. */
		cluster_size?: string;
		/** The total number of replicas */
		replicas?: number;
		/** Extensions to enable. This replaces the current set; omit it to leave them unchanged. */
		extensions?: Array<string>;
		/** Cluster configuration parameters nested by namespace (e.g., {"pgconf": {"max_connections": "200"}}). Use the 'List cluster parameters' endpoint to retrieve available parameters. Supported namespaces include 'patroni', 'pgconf', and 'pgbouncer'. */
		parameters?: Record<string, PlanetScaleJsonValue>;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** Whether storage autoscaling is enabled. */
			storage_autoscaling?: boolean;
			/** The storage IOPS. */
			storage_iops?: number;
			/** The storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
			/** Re-apply the current minimum disk size to shrink the provisioned disk. */
			confirm_shrink?: boolean;
		};
	};
	'branchConfigChanges.cancel': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the config change request */
		id: string;
	};
	'branchConfigChanges.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The component to configure. Always `vtgate`. */
		change_type: 'vtgate';
		/** Parameter names and the values to set them to. Set a value to `null` to reset the parameter to its default. */
		options: Record<string, PlanetScaleJsonValue>;
	};
	'branchConfigChanges.get': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the config change request */
		id: string;
	};
	'branchConfigChanges.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Only return config change requests of this type */
		change_type?: 'vtgate' | 'mysqld' | 'vttablet';
	};
	'branchConfigChanges.submitBranchConfigChangeRequests': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The IDs of the draft config change requests to submit */
		ids: Array<string>;
	};
	'branchLogSignatures.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'branchMaintenances.runBranchMaintenance': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Whether to upgrade the branch to the latest PostgreSQL minor version during maintenance. */
		update_postgres_minor_version?: boolean;
	};
	'branchPostgresVersions.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'branchResizes.get': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the branch resize request */
		resize: string;
	};
	'branchResizes.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branchResizes.update': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The size of the vtgate cluster: VTG_5, VTG_10,… */
		vtgate_size?: string;
		/** The number of vtgates in an availability zone */
		vtgate_count?: number;
		/** The maximum number of vtgates in an availability zone when autoscaling is enabled */
		vtgate_max_count?: number;
		/** If autoscaling is enabled for the vtgate cluster */
		vtgate_autoscaling?: boolean;
		/** The target CPU utilization for the vtgate cluster when autoscaling is enabled */
		vtgate_target_cpu_utilization?: number;
	};
	'branchVitessParameters.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'branches.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch to create */
		name: string;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean;
		/** The name of the parent branch. Defaults to the database's default branch if not provided. */
		parent_branch?: string;
		/** If provided, restores the backup's schema and data to the new branch. Must have `restore_production_branch_backup(s)` or `restore_backup(s)` access to do this. */
		backup_id?: string;
		/** The region to create the branch in. If not provided, the branch will be created in the default region for its database. */
		region?: string;
		/** Restore from a point-in-time recovery timestamp (e.g. 2023-01-01T00:00:00Z). Available only for PostgreSQL databases. */
		restore_point?: string;
		/** For PostgreSQL branch creation, backup restores, and point-in-time recovery, the number of additional replicas from 0 to 8, subject to the target cluster size. 0 creates a single-node branch. If omitted, the default for the target cluster size is used. */
		replicas?: number;
		/** If provided, restores the last successful backup's schema and data to the new branch. Must have `restore_production_branch_backup(s)` or `restore_backup(s)` access to do this, in addition to Data Branching™ being enabled for the branch. */
		seed_data?: 'last_successful_backup';
		/** The database cluster size. Required if a backup_id is provided (unless keyspace_cluster_sizes covers every keyspace), optional otherwise. Options: PS_10, PS_20, PS_40, ..., PS_2800 */
		cluster_size?: string;
		/** For MySQL backup restores, per-keyspace cluster sizes. Each entry is { "keyspace_name": "main", "cluster_size": "PS_40" }. When provided, each restored keyspace must have a size here or via cluster_size. */
		keyspace_cluster_sizes?: Array<string>;
		/** For Neki backup restores, per-configuration-profile cluster size and replica count. Each entry is { "name": "default", "cluster_size": "PS_40", "replicas": 2 }. Omitted profiles inherit the source size and replica count. */
		configuration_profile_sizes?: Array<string>;
		/** For Neki backup restores, per-router size and replica count. Each entry is { "name": "default", "router_size": "NKR_20", "replicas_per_cell": 1 }. Omitted routers inherit the source size and replica count. */
		router_sizes?: Array<string>;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** For PostgreSQL backup restores and point-in-time recovery, the storage IOPS. */
			storage_iops?: number;
			/** For PostgreSQL backup restores and point-in-time recovery, the storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
		};
		/** For PostgreSQL and Neki databases, the PostgreSQL major version to use for the branch. Defaults to the major version of the parent branch if it exists or the database's default branch major version. Ignored for branches restored from backups. */
		major_version?: string;
		/** Create a new database for the branch if the database does not exist. Defaults to false. */
		create_database_if_missing?: boolean;
		/** The kind of branch to create. Required when create_database_if_missing is set. */
		kind?: 'mysql' | 'postgresql' | 'neki';
		/** Beta: for PostgreSQL databases on AWS, the ARN of a multi-region KMS key in the AWS account the database runs in. Used when create_database_if_missing creates the database; for an existing database, it must match the database's key. */
		encryption_key_id?: string;
	};
	'branches.delete': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If true, recursively delete all descendant branches along with this branch */
		delete_descendants?: boolean;
	};
	'branches.demoteBranch': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Postgres cluster size to apply when demoting. PS-DEV is allowed. Changing the size requires write_database. */
		cluster_size?: string;
		/** Postgres replica count, not including the primary. 0 is a single node. 2 to 8 is high availability. Changing the replica count requires write_database. */
		replicas?: number;
	};
	'branches.disableSafeMigrations': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'branches.enableSafeMigrations': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'branches.getBranch': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'branches.getBranchSchema': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Return the schema for a single Vitess keyspace */
		keyspace?: string;
		/** Return the schema for a PostgreSQL catalog namespace in `<database>.<schema>` format (e.g. public.schema1) */
		namespace?: string;
	};
	'branches.lintBranchSchema': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branches.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Search branches by name */
		q?: string;
		/** Filter branches by production status */
		production?: boolean;
		/** Filter branches by safe migrations (DDL protection) */
		safe_migrations?: boolean;
		/** Order branches by created_at time */
		order?: 'asc' | 'desc';
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'branches.promoteBranch': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Postgres or Neki cluster size to apply when promoting. PS-DEV is not permitted. When omitted, the current size is kept. A PS-DEV Postgres branch moves to PS-5, and a PS-DEV Neki branch moves to PS-10. Changing the size requires write_database. */
		cluster_size?: string;
		/** Postgres or Neki replica count, not including the primary. 0 is a single node. 2 to 8 is high availability. When omitted, the current count is kept. Changing the replica count requires write_database. */
		replicas?: number;
	};
	'branches.updateBranch': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name to update the branch */
		new_name?: string;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean;
	};
	'branches.updateBranchClusterConfig': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch to configure */
		branch: string;
		/** The new size of the database cluster: PS_10, PS_20,… */
		cluster_size: string;
	};
	'branches.updateSafeMigrations': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** Whether safe migrations are enabled */
		safe_migrations: boolean;
	};
	'changeRequests.cancelChangeRequest': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the change request */
		id: string;
	};
	'changeRequests.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the change request */
		id: string;
	};
	'changeRequests.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter change requests by state */
		state?: Array<string>;
		/** Filter change requests by target type. Must contain one or more of: NekiAdmin, NekiCluster, NekiConfigurationProfile, NekiExternalShard, NekiRouter, or PostgresBouncer */
		target_types?: Array<string>;
		/** Filter change requests for one target. Requires exactly one target type */
		target_id?: string;
		/** Filter change requests by named period */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter change requests completed between two ISO 8601 timestamps */
		completed_at?: string;
	};
	'clusterExtensions.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'clusterParameters.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Set to true to return only internal parameters, which cannot be changed. Set to false to return only parameters you can change. Omit to return both. */
		internal?: boolean;
	};
	'dataTopology.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'dataTopology.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The data topology JSON to set for the branch */
		data_topology: Record<string, PlanetScaleJsonValue>;
	};
	'databasePostgresIpRestrictions.create': {
		/** The name of the organization the database belongs to */
		organization: string;
		/** The name of the database */
		database: string;
		/** The PostgreSQL schema to restrict access to. Leave empty or omit to allow access to all schemas. */
		schema?: string;
		/** The PostgreSQL role to restrict access to. Leave empty or omit to allow access for all roles. */
		role?: string;
		/** List of IPv4 CIDR ranges (e.g., ['192.168.1.0/24', '192.168.1.1/32']). Must contain between 1 and 1500 valid IPv4 addresses or ranges. */
		cidrs: Array<string>;
		/** An optional description for the IP restriction rule. */
		description?: string;
	};
	'databasePostgresIpRestrictions.delete': {
		/** The name of the organization the database belongs to */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the IP restriction entry */
		id: string;
	};
	'databasePostgresIpRestrictions.get': {
		/** The name of the organization the database belongs to */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the IP restriction entry */
		id: string;
	};
	'databasePostgresIpRestrictions.list': {
		/** The name of the organization the database belongs to */
		organization: string;
		/** The name of the database */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'databasePostgresIpRestrictions.update': {
		/** The name of the organization the database belongs to */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the IP restriction entry */
		id: string;
		/** The PostgreSQL schema to restrict access to. Leave empty to allow access to all schemas. */
		schema?: string;
		/** The PostgreSQL role to restrict access to. Leave empty to allow access for all roles. */
		role?: string;
		/** List of IPv4 CIDR ranges (e.g., ['192.168.1.0/24', '192.168.1.1/32']). Must contain between 1 and 1500 valid IPv4 addresses or ranges. Only provided fields will be updated. */
		cidrs?: Array<string>;
		/** An optional description for the IP restriction rule. Pass an empty string to clear. */
		description?: string;
	};
	'databaseSleeps.sleepDatabase': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Sleep without waiting for WAL to be archived; writes not yet archived may be lost on wake. */
		force?: boolean;
	};
	'databaseSleeps.wakeDatabase': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'databases.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Name of the database */
		name: string;
		/** The region the database will be deployed in. If left blank, defaults to the organization's default region. */
		region?: string;
		/** The database cluster size name (e.g., 'PS_10', 'PS_80'). Use the 'List available cluster sizes' endpoint to get available options for your organization. /v1/organizations/:organization/cluster-size-skus */
		cluster_size: string;
		/** The number of replicas for the database. 0 for non-HA, 2+ for HA. */
		replicas?: number;
		/** The kind of database to create. */
		kind?: 'mysql' | 'postgresql' | 'neki';
		/** For PostgreSQL and Neki databases, the PostgreSQL major version to use for the database. Defaults to the latest available major version. */
		major_version?: string;
		storage?: {
			/** The initial minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
		};
		/** Beta: for PostgreSQL databases on AWS, the ARN of a multi-region KMS key in the AWS account the database runs in. It encrypts backups and EBS volumes (on Metal, backups only) and can't be changed after creation. */
		encryption_key_id?: string;
	};
	'databases.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'databases.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'databases.getDatabaseThrottler': {
		/** The name of the organization that the throttled deploy requests belong to */
		organization: string;
		/** The name of the database that the throttled deploy requests belong to */
		database: string;
	};
	'databases.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Search term to filter databases by name */
		q?: string;
		/** Filter databases by kind */
		kind?: 'mysql' | 'postgresql' | 'neki';
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'databases.listDatabaseRegions': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'databases.listReadOnlyRegions': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'databases.updateDatabaseSettings': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** The name to update the database to */
		new_name?: string;
		/** Whether or not to copy migration data to new branches and in deploy requests. (Vitess only) */
		automatic_migrations?: boolean;
		/** A migration framework to use on the database. (Vitess only) */
		migration_framework?: string;
		/** Name of table to use as migration table for the database. (Vitess only) */
		migration_table_name?: string;
		/** Whether or not deploy requests must be approved by someone with permission to approve them, other than the request creator */
		require_approval_for_deploy?: boolean;
		/** Whether or not to limit branch creation to the same region as the one selected during database creation. */
		restrict_branch_region?: boolean;
		/** Whether or not data branching is allowed on the database. (Vitess only) */
		allow_data_branching?: boolean;
		/** Whether or not foreign key constraints are allowed on the database. (Vitess only) */
		allow_foreign_key_constraints?: boolean;
		/** Whether or not full queries should be collected from the database */
		insights_raw_queries?: boolean;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean;
		/** Whether or not the web console can be used on the production branch of the database */
		production_branch_web_console?: boolean;
		/** The default branch of the database */
		default_branch?: string;
		/** The number of development branches this database can have, up to 5000. */
		development_branches_limit?: number;
	};
	'databases.updateDatabaseThrottler': {
		/** The name of the organization that the throttled deploy requests belong to */
		organization: string;
		/** The name of the database that the throttled deploy requests belong to */
		database: string;
		/** A throttler ratio between 0 and 95 that will apply to all keyspaces in the database. 0 effectively disables throttler, while 95 drastically slows down deploy request migrations */
		ratio?: number;
		/** If specifying throttler ratios per keyspace, an array of { "keyspace_name": "mykeyspace", "ratio": 10 }, one for each eligible keyspace */
		configurations?: Array<string>;
	};
	'dedicatedReadReplicas.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The dedicated read replica name */
		name: string;
		/** The region slug for the dedicated read replica */
		region: string;
		/** The number of instances serving reads. Defaults to 1. */
		replicas?: number;
		/** The cluster size SKU name. Defaults to the primary cluster size. */
		cluster_size?: string;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** Whether storage autoscaling is enabled. */
			storage_autoscaling?: boolean;
			/** The storage IOPS. */
			storage_iops?: number;
			/** The storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
		};
	};
	'dedicatedReadReplicas.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the dedicated read replica */
		dedicated_read_replica: string;
	};
	'dedicatedReadReplicas.detachDedicatedReadReplica': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the dedicated read replica */
		dedicated_read_replica: string;
	};
	'dedicatedReadReplicas.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the dedicated read replica */
		dedicated_read_replica: string;
	};
	'dedicatedReadReplicas.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'dedicatedReadReplicas.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the dedicated read replica */
		dedicated_read_replica: string;
		/** The number of instances serving reads */
		replicas?: number;
		/** The cluster size SKU name */
		cluster_size?: string;
		/** Configuration parameters nested by namespace (e.g., {"pgconf": {"max_connections": "300"}}). Values must be greater than or equal to the primary's. */
		parameters?: Record<string, PlanetScaleJsonValue>;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** Whether storage autoscaling is enabled. */
			storage_autoscaling?: boolean;
			/** The storage IOPS. */
			storage_iops?: number;
			/** The storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
		};
	};
	'deployRequests.cancelDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.checkDeployRequestStorage': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.closeDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** The deploy request will be updated to this state */
		state?: 'closed';
	};
	'deployRequests.completeErroredDeploy': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.completeGatedDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.completeRevert': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.create': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The name of the branch the deploy request is created from */
		branch: string;
		/** The name of the branch the deploy request will be merged into */
		into_branch: string;
		/** Notes about the deploy request */
		notes?: string;
		/** Whether or not to enable auto_cutover for the deploy request. When enabled, will auto cutover to the new schema as soon as it is ready. */
		auto_cutover?: boolean;
		/** Whether or not to enable auto_delete_branch for the deploy request. When enabled, will delete the branch once the DR successfully completes. */
		auto_delete_branch?: boolean;
		/** Whether or not to enable aggressive cutover for this deploy request. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt instead of retrying for up to an hour. Does not change the database setting. */
		aggressive_cutover?: boolean;
	};
	'deployRequests.forceCutoverDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.getDeployQueue': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'deployRequests.getDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.getDeployRequestThrottler': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.getDeployment': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.listDeployOperations': {
		/** The number of the deploy request */
		number: number;
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'deployRequests.listDeployRequestReviews': {
		/** The name of the organization the deploy request belongs to */
		organization: string;
		/** The name of the database the deploy request belongs to */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'deployRequests.listDeployRequests': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** Filter by state of the deploy request (open, closed, deployed) */
		state?: string;
		/** Filter by the name of the branch the deploy request is created from */
		branch?: string;
		/** Filter by the name of the branch the deploy request will be merged into */
		into_branch?: string;
		/** Filter deploy requests by the date they were deployed. (e.g. 2023-01-01T00:00:00Z..2023-01-31T23:59:59Z) */
		deployed_at?: string;
		/** Filter deploy requests by the date they were running. (e.g. 2023-01-01T00:00:00Z..2023-01-31T23:59:59Z) */
		running_at?: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'deployRequests.queueDeployRequest': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** Whether or not to deploy the request with instant DDL. Defaults to false. */
		instant_ddl?: boolean;
	};
	'deployRequests.reviewDeployRequest': {
		/** The name of the organization the deploy request belongs to */
		organization: string;
		/** The name of the database the deploy request belongs to */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** Whether the review is a comment or approval. Service tokens must have corresponding access (either `approve_deploy_request` or `review_deploy_request`) */
		state?: 'commented' | 'approved';
		/** Deploy request review comments */
		body?: string;
	};
	'deployRequests.skipRevertPeriod': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
	};
	'deployRequests.updateAggressiveCutover': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** Whether or not to enable aggressive cutover for the deploy request */
		enable: boolean;
	};
	'deployRequests.updateAutoApply': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** Whether or not to enable auto-apply for the deploy request */
		enable?: boolean;
	};
	'deployRequests.updateAutoDeleteBranch': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** Whether or not to enable auto-delete branch for the deploy request */
		enable?: boolean;
	};
	'deployRequests.updateDeployRequestThrottler': {
		/** The name of the deploy request's organization */
		organization: string;
		/** The name of the deploy request's database */
		database: string;
		/** The number of the deploy request */
		number: number;
		/** A throttler ratio between 0 and 95 that will apply to all keyspaces affected by the deploy request. 0 effectively disables throttler, while 95 drastically slows down migrations in the deploy request */
		ratio?: number;
		/** If specifying throttler ratios per keyspace, an array of { "keyspace_name": "mykeyspace", "ratio": 10 }, one for each eligible keyspace */
		configurations?: Array<string>;
	};
	'insightsAgentRunFeedback.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The Insights Agent run number */
		number: number;
	};
	'insightsAgentRunFeedback.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The Insights Agent run number */
		number: number;
		/** Whether the run was useful */
		rating: 'useful' | 'not_useful';
		/** Why the run was not useful */
		reason?:
			| 'wrong_diagnosis'
			| 'fix_wont_work'
			| 'too_risky'
			| 'already_known'
			| 'doesnt_fit'
			| 'other';
		/** A note about the run */
		note?: string;
	};
	'insightsAgentRuns.cancelInsightsAgentRun': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The Insights Agent run number */
		number: number;
	};
	'insightsAgentRuns.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The slow query patterns to review, each identified by its fingerprint and keyspace */
		query_patterns?: Array<string>;
		/** The numbers of the schema recommendations to implement */
		schema_recommendations?: Array<string>;
		/** The work the run performs. Branch tuning runs take no targets. */
		run_type?: 'schema_recommendation' | 'slow_query' | 'branch_tuning';
	};
	'insightsAgentRuns.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The Insights Agent run number */
		number: number;
	};
	'insightsAgentRuns.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Only return runs for the slow query with this fingerprint */
		fingerprint?: string;
		/** Only return runs for the slow query in this keyspace. Requires :fingerprint to also be set */
		keyspace?: string;
		/** Only return runs for the schema recommendation with this number */
		schema_recommendation?: number;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'insightsAgentSchedules.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'insightsAgentSchedules.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The scheduled run type */
		run_type: 'schema_recommendation' | 'slow_query' | 'branch_tuning';
		/** Whether the schedule is enabled */
		enabled?: boolean;
		/** The cadence unit */
		frequency_unit?: 'day' | 'week' | 'month';
		/** The local time of day in HH:MM format */
		schedule_time?: string;
		/** The IANA time zone */
		time_zone?: string;
		/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
		day_of_week?: number;
		/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
		day_of_month?: number;
	};
	'invitations.cancel': {
		/** The name of the organization */
		organization: string;
		/** The ID of the invitation */
		id: string;
	};
	'invitations.create': {
		/** The name of the organization */
		organization: string;
		/** The email address to send the invitation to */
		email: string;
		/** The role granted when the invitation is accepted: a built-in name or a custom role slug. Defaults to member. Service tokens can only invite members; requesting another role returns 422. */
		role?: string;
	};
	'invitations.list': {
		/** The name of the organization */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'invoices.getInvoice': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Invoice public ID from `list_invoices`. Example: `aabb12123434`. */
		id: string;
	};
	'invoices.getInvoiceLineItems': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Invoice public ID from `list_invoices`. Example: `aabb12123434`. */
		id: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'invoices.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The ID of the config change request */
		id: string;
	};
	'keyspaceConfigChanges.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The component to configure: `vttablet` or `mysqld` */
		change_type: 'mysqld' | 'vttablet';
		/** Parameter names and the values to set them to. Set a value to `null` to reset the parameter to its default. */
		options: Record<string, PlanetScaleJsonValue>;
	};
	'keyspaceConfigChanges.get': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The ID of the config change request */
		id: string;
	};
	'keyspaceConfigChanges.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'keyspaceResizes.cancelKeyspaceResizeRequest': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
	};
	'keyspaceResizes.get': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The ID of the resize request */
		id: string;
	};
	'keyspaceResizes.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter resize requests completed between two dates (e.g. 2023-01-01T:00:00:00Z..2023-01-31T:23:59:59Z) */
		completed_at?: string;
	};
	'keyspaceResizes.update': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The size of the keyspace cluster: PS_10, PS_20,… */
		cluster_size?: string;
		/** The number of additional replicas beyond the included default */
		extra_replicas?: number;
		/** The percentage of the buffer pool allocated to vector indexes */
		vector_pool_allocation?: number;
	};
	'keyspaceVSchemas.get': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
	};
	'keyspaceVSchemas.update': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		/** The new VSchema for the keyspace */
		vschema: string;
	};
	'keyspaces.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		name: string;
		/** The database cluster size name (e.g., 'PS_10', 'PS_80'). Use the 'List available cluster sizes' endpoint to get available options for your organization. /v1/organizations/:organization/cluster-size-skus */
		cluster_size: string;
		/** The number of additional replicas beyond the included default */
		extra_replicas?: number;
		/** The number of shards. Default: 1 */
		shards?: number;
	};
	'keyspaces.delete': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
	};
	'keyspaces.getKeyspace': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
	};
	'keyspaces.getKeyspaceRolloutStatus': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
	};
	'keyspaces.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'keyspaces.update': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The name of the keyspace */
		keyspace: string;
		replication_durability_constraints?: {
			/** The replication durability strategy */
			strategy?: string;
		};
		vreplication_flags?: {
			/** Enable optimized inserts */
			optimize_inserts?: boolean;
			/** Allow no blob binlog row image */
			allow_no_blob_binlog_row_image?: boolean;
			/** Enable VPlayer batching */
			vplayer_batching?: boolean;
		};
		/** The maximum number of shards rolled out in parallel, from 1 to 32. Set to null to use the infrastructure default of 1. */
		max_rollout?: number | null;
		throttler?: {
			/** Whether the keyspace throttler is enabled */
			enabled?: boolean;
			/** Replication lag in seconds that trips the throttler. Must be >= 0 */
			threshold?: number;
		};
		storage?: {
			/** How disk size is managed. `grow` automatically increases disk size as needed, up to `max_storage_bytes`. `disable` turns off automatic disk growth. `shrink` resizes disks to `storage_bytes` and then turns off automatic disk growth. */
			disk_scaling_strategy?: 'grow' | 'disable' | 'shrink';
			/** The maximum size in bytes that disks can automatically grow to. Must be at least the size of the largest current disk and no more than the organization's storage limit (4 TB by default). */
			max_storage_bytes?: number;
			/** The disk size in bytes to shrink to. Only applies when `disk_scaling_strategy` is `shrink`. Must be a multiple of 1 GB and no more than the organization's storage limit (4 TB by default). Rejected if any disk is using more than 80% of the requested size. */
			storage_bytes?: number;
		};
	};
	'maintenanceEvents.get': {
		/** The ID of the maintenance event */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'maintenanceEvents.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter by branch name */
		branch?: string;
		/** Filter by maintenance event state */
		state?: 'scheduled' | 'in_progress' | 'completed' | 'canceled' | 'expired';
	};
	'maintenanceEvents.rescheduleMaintenanceEvent': {
		/** The ID of the maintenance event */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** When the maintenance should run, as one of the event's `available_times` */
		scheduled_at: string;
	};
	'maintenanceSchedules.getBranchMaintenanceWindow': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'maintenanceSchedules.getMaintenanceSchedule': {
		/** The ID of the maintenance schedule */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
	};
	'maintenanceSchedules.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'maintenanceSchedules.updateBranchMaintenanceWindow': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Day of the week in UTC (0 = Sunday, 6 = Saturday) */
		day?: number;
		/** Hour of the day in UTC (0-23) */
		hour?: number;
	};
	'maintenanceSchedules.updateMaintenanceSchedule': {
		/** The ID of the maintenance schedule */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Day of the week in UTC (0 = Sunday, 6 = Saturday) */
		day?: number;
		/** Hour of the day in UTC (0-23) */
		hour?: number;
	};
	'maintenanceWindows.list': {
		/** The ID of the maintenance schedule */
		id: string;
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'members.get': {
		/** The name of the organization */
		organization: string;
		/** The ID of the user */
		id: string;
	};
	'members.list': {
		/** The name of the organization */
		organization: string;
		/** Search term to filter members by name or email */
		q?: string;
		/** Filter members by whether they have configured multi-factor authentication */
		mfa_configured?: boolean;
		/** Filter members by built-in role names or custom role slugs */
		role?: Array<string>;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'members.removeOrganizationMember': {
		/** The name of the organization */
		organization: string;
		/** The ID of the user */
		id: string;
		/** Whether to delete all passwords associated with the member. Only available when removing other members (not yourself). */
		delete_passwords?: boolean;
		/** Whether to delete all service tokens associated with the member. Only available when removing other members (not yourself). */
		delete_service_tokens?: boolean;
	};
	'members.update': {
		/** The name of the organization */
		organization: string;
		/** The ID of the user */
		id: string;
		/** The role to assign: a built-in name (admin, member, analyst) or a custom role slug. Cannot update your own role. Roles managed by IdP cannot be updated via API. */
		role: string;
	};
	'metrics.getBranchKeyspaceTableMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'metrics.getBranchMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). Time range is `period` (for example `15m`) or ISO 8601 `from`/`to`. */
		metrics?: Array<
			| 'avg_parallel_workers'
			| 'avg_shard_queries'
			| 'block_cache_hit_ratio'
			| 'blocks_dirtied'
			| 'blocks_hit'
			| 'blocks_read'
			| 'blocks_written'
			| 'connections'
			| 'cpu_duration_millis'
			| 'egress_bytes'
			| 'egress_bytes_per_query'
			| 'ingress_bytes'
			| 'ingress_bytes_per_query'
			| 'io_duration_millis'
			| 'latency_max'
			| 'latency_p50'
			| 'latency_p95'
			| 'latency_p99'
			| 'latency_p999'
			| 'max_egress_bytes'
			| 'max_ingress_bytes'
			| 'max_shard_queries'
			| 'planetscale_dedicated_pgbouncer_cpu_usage'
			| 'planetscale_dedicated_pgbouncer_current_connections'
			| 'planetscale_dedicated_pgbouncer_memory_usage'
			| 'planetscale_edge_bytes_received'
			| 'planetscale_edge_bytes_received_rate'
			| 'planetscale_edge_bytes_sent'
			| 'planetscale_edge_bytes_sent_rate'
			| 'planetscale_neki_router_pods_container_ooms'
			| 'planetscale_neki_router_pods_container_restarts'
			| 'planetscale_neki_router_pods_container_waiting_reason'
			| 'planetscale_neki_router_pods_cpu_util_percentages'
			| 'planetscale_neki_router_pods_mem_util_percentages'
			| 'planetscale_neki_router_pods_status_phase'
			| 'planetscale_neki_router_queries'
			| 'planetscale_neki_router_query_errors'
			| 'planetscale_neki_router_query_latency_avg'
			| 'planetscale_neki_router_query_latency_avg_by_database'
			| 'planetscale_neki_router_query_latency_p50'
			| 'planetscale_neki_router_query_latency_p50_by_database'
			| 'planetscale_neki_router_query_latency_p95'
			| 'planetscale_neki_router_query_latency_p95_by_database'
			| 'planetscale_neki_router_query_latency_p99'
			| 'planetscale_neki_router_query_latency_p99_by_database'
			| 'planetscale_neki_sidecar_pool_capacity'
			| 'planetscale_neki_sidecar_pool_connections_active'
			| 'planetscale_neki_sidecar_pool_connections_available'
			| 'planetscale_neki_sidecar_pool_connections_in_use'
			| 'planetscale_neki_sidecar_pool_connections_waiting'
			| 'planetscale_neki_sidecar_pool_wait_time_avg'
			| 'planetscale_neki_sidecar_pool_waits_rate'
			| 'planetscale_pgbouncer_current_connections'
			| 'planetscale_pgbouncer_pools_client'
			| 'planetscale_pgbouncer_pools_server'
			| 'planetscale_pods_container_ooms'
			| 'planetscale_pods_container_restarts'
			| 'planetscale_pods_container_waiting_reason'
			| 'planetscale_pods_cpu_util_percentages'
			| 'planetscale_pods_iops_total'
			| 'planetscale_pods_mem_util_percentages'
			| 'planetscale_primary_memory_active_cache_bytes'
			| 'planetscale_primary_memory_inactive_cache_bytes'
			| 'planetscale_primary_memory_mmap_bytes'
			| 'planetscale_primary_memory_rss_bytes'
			| 'planetscale_primary_pgbouncer_cpu_util_percentages'
			| 'planetscale_primary_pgbouncer_mem_util_percentages'
			| 'planetscale_primary_pods_cpu_util_percentages'
			| 'planetscale_primary_pods_iops_total'
			| 'planetscale_primary_pods_mem_util_percentages'
			| 'planetscale_primary_pods_status_phase'
			| 'planetscale_primary_postgres_connection_state'
			| 'planetscale_primary_postgres_locks'
			| 'planetscale_primary_storage_usage'
			| 'planetscale_primary_storage_usage_bytes'
			| 'planetscale_primary_volume_usage_percentages'
			| 'planetscale_primary_xact_commit_rate'
			| 'planetscale_replica_lag_seconds'
			| 'planetscale_replica_memory_active_cache_bytes'
			| 'planetscale_replica_memory_inactive_cache_bytes'
			| 'planetscale_replica_memory_mmap_bytes'
			| 'planetscale_replica_memory_rss_bytes'
			| 'planetscale_replica_pgbouncer_cpu_util_percentages'
			| 'planetscale_replica_pgbouncer_current_connections'
			| 'planetscale_replica_pgbouncer_mem_util_percentages'
			| 'planetscale_replica_pods_cpu_util_percentages'
			| 'planetscale_replica_pods_iops_total'
			| 'planetscale_replica_pods_mem_util_percentages'
			| 'planetscale_replica_pods_status_phase'
			| 'planetscale_replica_postgres_connection_state'
			| 'planetscale_replica_postgres_locks'
			| 'planetscale_replica_storage_usage_bytes'
			| 'planetscale_replica_volume_usage_percentages'
			| 'planetscale_replication_slot_max_wal_retained_bytes'
			| 'planetscale_replication_slots_lost'
			| 'planetscale_settings_max_slot_wal_keep_size_bytes'
			| 'planetscale_storage_usage_bytes'
			| 'planetscale_volume_usage_percentages'
			| 'planetscale_wal_archiver_failed_rate'
			| 'planetscale_wal_archiver_lag_bytes'
			| 'planetscale_wal_archiver_last_age_succeeded'
			| 'planetscale_wal_archiver_succeeded_rate'
			| 'planetscale_wal_size_bytes'
			| 'queries'
			| 'query_errors'
			| 'rows_affected_per_query'
			| 'rows_read'
			| 'rows_read_per_query'
			| 'rows_read_per_returned'
			| 'rows_returned'
			| 'rows_returned_per_query'
			| 'rows_written'
			| 'storage_per_table'
			| 'total_duration_millis'
			| 'traffic_control_throttled'
			| 'traffic_control_warnings'
			| 'violations'
			| 'vtgate_cpu_avg_by_az'
			| 'vtgate_cpu_by_az'
			| 'vtgate_latency_p50'
			| 'vtgate_latency_p95'
			| 'vtgate_memory_avg_by_az'
			| 'vtgate_memory_by_az'
			| 'vtgate_requests'
		>;
		/** Named time period to retrieve. Defaults to 12h. */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Start of a custom time range as an ISO 8601 timestamp */
		from?: string;
		/** End of a custom time range as an ISO 8601 timestamp */
		to?: string;
		/** Number of data points to return */
		steps?: number;
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Filter by keyspace */
		keyspace?: string;
		/** Filter by shard */
		shard?: string;
		/** Filter by configuration profile name */
		shard_config_profile?: string;
		/** Filter by router */
		router?: string;
		/** Filter by Postgres role */
		role?: string;
		/** Filter by container */
		container?: string;
		/** Filter by pod */
		pod?: string;
		/** Filter by pods */
		pods?: Array<string>;
		/** Filter by query pattern IDs */
		query_ids?: Array<string>;
		/** Filter by query fingerprint */
		fingerprint?: string;
		/** Filter by traffic budget ID */
		budget_id?: string;
		/** Filter by traffic rule ID */
		rule_id?: string;
		/** Filter by search terms */
		q?: string;
	};
	'metrics.getBranchQueryMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). Time range is `period` (for example `15m`) or ISO 8601 `from`/`to`. */
		metrics?: Array<
			| 'avg_parallel_workers'
			| 'avg_shard_queries'
			| 'block_cache_hit_ratio'
			| 'blocks_dirtied'
			| 'blocks_hit'
			| 'blocks_read'
			| 'blocks_written'
			| 'cpu_duration_millis'
			| 'egress_bytes'
			| 'egress_bytes_per_query'
			| 'index_usage_percent'
			| 'ingress_bytes'
			| 'ingress_bytes_per_query'
			| 'io_duration_millis'
			| 'latency_max'
			| 'latency_min'
			| 'latency_p50'
			| 'latency_p95'
			| 'latency_p99'
			| 'latency_p999'
			| 'max_egress_bytes'
			| 'max_ingress_bytes'
			| 'max_shard_queries'
			| 'plan_change_score'
			| 'queries'
			| 'query_errors'
			| 'routing_index_usage_percent'
			| 'rows_affected_per_query'
			| 'rows_read'
			| 'rows_read_per_query'
			| 'rows_read_per_returned'
			| 'rows_returned'
			| 'rows_returned_per_query'
			| 'rows_written'
			| 'total_duration_millis'
			| 'traffic_control_throttled'
			| 'traffic_control_warnings'
		>;
		/** Query pattern IDs to retrieve metrics for */
		query_ids?: Array<string>;
		/** Filter by query fingerprint */
		fingerprint?: string;
		/** Keyspace for the query fingerprint */
		keyspace?: string;
		/** Named time period to retrieve. Defaults to 12h. */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Start of a custom time range as an ISO 8601 timestamp */
		from?: string;
		/** End of a custom time range as an ISO 8601 timestamp */
		to?: string;
		/** Number of data points to return */
		steps?: number;
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Filter by traffic budget ID */
		budget_id?: string;
		/** Filter by traffic rule ID */
		rule_id?: string;
		/** Filter by search terms */
		q?: string;
		/** Without `query_ids` or `fingerprint`, retrieve metrics for the top query patterns that the branch insights list returns for the same `per_page`, `sort`, `dir`, `type`, time range, and filters */
		per_page?: number;
		/** Field to rank query patterns by, with `per_page` */
		sort?:
			| 'keyspace'
			| 'query'
			| 'lastRun'
			| 'count'
			| 'errorCount'
			| 'rowsRead'
			| 'rowsAffected'
			| 'rowsReturned'
			| 'rowsReadPerReturned'
			| 'rowsReadPerQuery'
			| 'rowsReturnedPerQuery'
			| 'rowsAffectedPerQuery'
			| 'totalTime'
			| 'cpuTime'
			| 'ioTime'
			| 'sumShardQueries'
			| 'maxShardQueries'
			| 'avgShardQueries'
			| 'avgParallelWorkers'
			| 'table'
			| 'qualifiedTable'
			| 'tableKeyspace'
			| 'indexes'
			| 'routingIndexes'
			| 'p50Latency'
			| 'p99Latency'
			| 'maxLatency'
			| 'percentTime'
			| 'percentCpuTime'
			| 'percentIoTime'
			| 'egressBytes'
			| 'egressBytesPerQuery'
			| 'maxEgressBytes'
			| 'ingressBytes'
			| 'ingressBytesPerQuery'
			| 'maxIngressBytes'
			| 'blocksRead'
			| 'blocksHit'
			| 'blockCacheHitRatio'
			| 'blocksDirtied'
			| 'blocksWritten'
			| 'trafficControlWarnings'
			| 'trafficControlThrottled'
			| 'trafficControlChecked'
			| 'trafficControlBudgetsUsed';
		/** Direction to rank query patterns in, with `per_page` */
		dir?: 'asc' | 'desc';
		/** Filter ranked query patterns by statement type, with `per_page` */
		type?: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE';
	};
	'metrics.getBranchTableMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'metrics.getBranchTagMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). Time range is `period` (for example `15m`) or ISO 8601 `from`/`to`. */
		metrics?: Array<
			| 'avg_parallel_workers'
			| 'avg_shard_queries'
			| 'block_cache_hit_ratio'
			| 'blocks_dirtied'
			| 'blocks_hit'
			| 'blocks_read'
			| 'blocks_written'
			| 'cpu_duration_millis'
			| 'egress_bytes'
			| 'egress_bytes_per_query'
			| 'ingress_bytes'
			| 'ingress_bytes_per_query'
			| 'io_duration_millis'
			| 'latency_max'
			| 'latency_min'
			| 'latency_p50'
			| 'latency_p95'
			| 'latency_p99'
			| 'latency_p999'
			| 'max_egress_bytes'
			| 'max_ingress_bytes'
			| 'max_shard_queries'
			| 'queries'
			| 'query_errors'
			| 'rows_affected_per_query'
			| 'rows_read'
			| 'rows_read_per_query'
			| 'rows_read_per_returned'
			| 'rows_returned'
			| 'rows_returned_per_query'
			| 'rows_written'
			| 'total_duration_millis'
			| 'traffic_control_throttled'
			| 'traffic_control_warnings'
		>;
		/** Tag sets to retrieve metrics for */
		tag_sets?: Array<string>;
		/** Named time period to retrieve. Defaults to 12h. */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Start of a custom time range as an ISO 8601 timestamp */
		from?: string;
		/** End of a custom time range as an ISO 8601 timestamp */
		to?: string;
		/** Number of data points to return */
		steps?: number;
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Filter by traffic budget ID */
		budget_id?: string;
		/** Filter by traffic rule ID */
		rule_id?: string;
		/** Filter by search terms */
		q?: string;
	};
	'metrics.getInstantBranchMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). */
		metrics?: Array<
			| 'planetscale_backup_fetch_percent'
			| 'planetscale_backup_restore_active'
			| 'planetscale_dedicated_pgbouncer_cpu_usage'
			| 'planetscale_dedicated_pgbouncer_current_client_connections'
			| 'planetscale_dedicated_pgbouncer_current_connections'
			| 'planetscale_dedicated_pgbouncer_current_server_connections'
			| 'planetscale_dedicated_pgbouncer_max_connections'
			| 'planetscale_dedicated_pgbouncer_memory_usage'
			| 'planetscale_pgbouncer_current_client_connections'
			| 'planetscale_pgbouncer_current_server_connections'
			| 'planetscale_pgbouncer_settings_max_client_conn'
			| 'planetscale_postgres_connection_state'
			| 'planetscale_postgres_settings_max_connections'
			| 'planetscale_postgres_settings_max_wal_size_bytes'
			| 'planetscale_volume_capacity_bytes'
			| 'planetscale_volume_disk_usage_bytes'
			| 'planetscale_volume_usage_percentage'
		>;
		/** Filter by Postgres role */
		role?: string;
		/** Filter by shard */
		shard?: string;
		/** Filter by configuration profile name */
		shard_config_profile?: string;
		/** Filter by container */
		container?: string;
		/** Filter by pod */
		pod?: string;
	};
	'metrics.getInstantTabletMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). */
		metrics?: Array<
			| 'replication_lag'
			| 'primary_cpu_usage'
			| 'primary_memory_usage'
			| 'vtgate_cpu_usage'
			| 'vtgate_memory_usage'
		>;
		/** Filter by keyspace */
		keyspace?: string;
		/** Filter by shard */
		shard?: string;
	};
	'metrics.getTabletMetrics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Metric names to retrieve. Pass as `metrics[]=name` (repeat for multiple), `metrics=name`, or a comma-separated list (`metrics=name,other`). Time range is `period` (for example `15m`) or ISO 8601 `from`/`to`. */
		metrics?: Array<
			| 'replication_lag'
			| 'vreplication_lag'
			| 'pod_cpu_usage'
			| 'pod_memory_usage'
			| 'pod_queries'
			| 'pod_rows_read'
			| 'pod_iops'
			| 'pod_ooms'
			| 'primary_cpu_usage'
			| 'primary_memory_usage'
			| 'primary_iops'
			| 'primary_queries'
			| 'primary_rows_read'
			| 'primary_rows_written'
			| 'shard_storage_usage'
			| 'shard_storage_available'
		>;
		/** Named time period to retrieve. Defaults to 12h. */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Start of a custom time range as an ISO 8601 timestamp */
		from?: string;
		/** End of a custom time range as an ISO 8601 timestamp */
		to?: string;
		/** Number of data points to return */
		steps?: number;
		/** Filter by keyspace */
		keyspace?: string;
		/** Filter by shard */
		shard?: string;
		/** Filter by pod */
		pod?: string;
		/** Filter by workflow name */
		workflow?: string;
	};
	'moveTables.cancelMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'moveTables.completeMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'moveTables.create': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
	};
	'moveTables.getMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
		/** Target keyspace name */
		target_keyspace: string;
	};
	'moveTables.getMoveTablesWorkflowStatus': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
		/** Target keyspace name */
		target_keyspace: string;
	};
	'moveTables.list': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Filter by target keyspace (returns workflows from all kept keyspaces if omitted) */
		target_keyspace?: string;
	};
	'moveTables.reverseTrafficMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'moveTables.startListMoveTablesWorkflows': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
	};
	'moveTables.startMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'moveTables.stopMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'moveTables.switchTrafficMoveTablesWorkflow': {
		/** Organization name */
		organization: string;
		/** Database name */
		database: string;
		/** Branch name */
		branch: string;
		/** Workflow name */
		workflow: string;
	};
	'nekiAdminChangeRequests.cancelAdminChangeRequest': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiAdminChangeRequests.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiAdminChangeRequests.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter change requests by named period */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter change requests completed between two ISO 8601 timestamps */
		completed_at?: string;
	};
	'nekiAdminParameters.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Set to true to return only internal parameters, which cannot be changed. Set to false to return only parameters you can change. Omit to return both. */
		internal?: boolean;
	};
	'nekiAdmins.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiAdmins.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiAdmins.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The admin size SKU, e.g. `NKA_0`. */
		admin_size?: string;
		/** Admin parameters nested by namespace (e.g., {"admin": {"recovery-poll-interval": "10s"}}) */
		parameters?: Record<string, PlanetScaleJsonValue>;
	};
	'nekiDefaultShardConfigurationProfiles.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the configuration profile to make the default */
		configuration_profile: string;
	};
	'nekiRouterChangeRequests.cancelRouterChangeRequest': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiRouterChangeRequests.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiRouterChangeRequests.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter change requests by named period */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter change requests completed between two ISO 8601 timestamps */
		completed_at?: string;
	};
	'nekiRouterParameters.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
		/** Set to true to return only internal parameters, which cannot be changed. Set to false to return only parameters you can change. Omit to return both. */
		internal?: boolean;
	};
	'nekiRouters.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the router group. Lowercase letters, digits, and dashes (an RFC 1123 DNS label); 1-16 characters; cannot start or end with a dash. `new`, `primary`, and `replica` are reserved. Clients connect through the group by appending it to the username, e.g. `user|my-router`. */
		name: string;
		/** The router size SKU, e.g. `NKR_1`. Defaults to the service's default size. */
		router_size?: string;
		/** The number of router instances per availability zone. Defaults to the service's default count. */
		replicas_per_cell?: number;
	};
	'nekiRouters.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
	};
	'nekiRouters.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
	};
	'nekiRouters.listRouterSizeSkus': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiRouters.listRouters': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiRouters.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_routers`. */
		router: string;
		/** The new router size for the router */
		router_size?: string;
		/** The new number of replicas in each cell */
		replicas_per_cell?: number;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean;
		/** The maximum number of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number;
		/** The target average CPU utilization percentage when autoscaling */
		target_cpu_utilization?: number;
		/** Router parameters nested by namespace (e.g., {"router": {"replication-lag-tolerable-max": "15m"}}) */
		parameters?: Record<string, PlanetScaleJsonValue>;
	};
	'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiShardConfigurationProfileChangeRequests.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The ID of the change request */
		id: string;
	};
	'nekiShardConfigurationProfileChangeRequests.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter change requests by named period */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter change requests completed between two ISO 8601 timestamps */
		completed_at?: string;
	};
	'nekiShardConfigurationProfileExtensions.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
	};
	'nekiShardConfigurationProfileParameters.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** Set to true to return only internal parameters, which cannot be changed. Set to false to return only parameters you can change. Omit to return both. */
		internal?: boolean;
	};
	'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The IDs of the shards to assign */
		shard_ids: Array<string>;
	};
	'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The number of shards to add */
		count: number;
	};
	'nekiShardConfigurationProfileShards.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The display name of the shard */
		display_name?: string;
	};
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The ID of the shard */
		id: string;
	};
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The IDs of the shards to remove */
		shard_ids: Array<string>;
	};
	'nekiShardConfigurationProfileShards.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The ID of the shard */
		id: string;
	};
	'nekiShardConfigurationProfileShards.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Search shards by name or display name */
		q?: string;
	};
	'nekiShardConfigurationProfileShards.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The ID of the shard */
		id: string;
		/** The display name of the shard */
		display_name?: string;
	};
	'nekiShardConfigurationProfiles.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the configuration profile */
		name: string;
		/** The cluster size for the configuration profile */
		cluster_size?: string;
		/** The number of replicas for the configuration profile */
		replicas?: number;
		/** The number of read-only replicas for the configuration profile */
		read_only_replicas?: number;
		/** The PostgreSQL major version for the configuration profile */
		postgres_major_version?: string;
		/** The PostgreSQL minor version for the configuration profile. Requires postgres_major_version when specified. */
		postgres_minor_version?: string;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** Whether storage autoscaling is enabled. */
			storage_autoscaling?: boolean;
			/** The storage IOPS. */
			storage_iops?: number;
			/** The storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
		};
	};
	'nekiShardConfigurationProfiles.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
	};
	'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The name of the new configuration profile */
		name: string;
	};
	'nekiShardConfigurationProfiles.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
	};
	'nekiShardConfigurationProfiles.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
	};
	'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The names of the configuration profiles to maintain */
		configuration_profile_names: Array<string>;
	};
	'nekiShardConfigurationProfiles.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name from `list_shard_configuration_profiles`. */
		configuration_profile: string;
		/** The new name for the configuration profile */
		name?: string;
		/** The new cluster size for the configuration profile */
		cluster_size?: string;
		/** Extensions to enable. This replaces the current set; omit it to leave them unchanged. */
		extensions?: Array<string>;
		/** The new number of replicas for the configuration profile */
		replicas?: number;
		/** The new number of read-only replicas for the configuration profile */
		read_only_replicas?: number;
		/** Configuration profile parameters nested by namespace (e.g., {"pgconf": {"max_connections": "200"}}). */
		parameters?: Record<string, PlanetScaleJsonValue>;
		/** The PostgreSQL major version for the configuration profile */
		postgres_major_version?: string;
		/** The PostgreSQL minor version for the configuration profile. Requires postgres_major_version when specified. */
		postgres_minor_version?: string;
		storage?: {
			/** The minimum storage size in bytes. */
			minimum_storage_bytes?: number;
			/** The maximum storage size in bytes for autoscaling. */
			maximum_storage_bytes?: number;
			/** Whether storage autoscaling is enabled. */
			storage_autoscaling?: boolean;
			/** The storage IOPS. */
			storage_iops?: number;
			/** The storage throughput in MiB/s. */
			storage_throughput_mibs?: number;
		};
	};
	'nekiShards.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'nekiShards.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the shard */
		id: string;
	};
	'nekiShards.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the shard */
		id: string;
	};
	'nekiShards.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Exclude shards in this configuration profile */
		exclude_configuration_profile?: string;
		/** Search shards by name, display name, or configuration profile */
		q?: string;
	};
	'nekiShards.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the shard */
		id: string;
	};
	'oAuthApplications.delete': {
		/** The name of the organization the OAuth application belongs to */
		organization: string;
		/** The ID of the OAuth application */
		application_id: string;
		/** The ID of the OAuth application token */
		token_id: string;
	};
	'oAuthApplications.getOauthApplication': {
		/** The name of the organization the OAuth application belongs to */
		organization: string;
		/** The ID of the OAuth application */
		application_id: string;
	};
	'oAuthApplications.getOauthToken': {
		/** The name of the organization the OAuth application belongs to */
		organization: string;
		/** The ID of the OAuth application */
		application_id: string;
		/** The ID of the OAuth application token */
		token_id: string;
	};
	'oAuthApplications.list': {
		/** The name of the organization the OAuth applications belong to */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'oAuthTokens.create': {
		/** The name of the organization the OAuth application belongs to */
		organization: string;
		/** The ID of the OAuth application */
		id: string;
		/** The OAuth application's client ID */
		client_id: string;
		/** The OAuth application's client secret */
		client_secret: string;
		/** Whether an OAuth grant code or a refresh token is being exchanged for an OAuth token */
		grant_type: 'authorization_code' | 'refresh_token';
		/** The OAuth grant code provided to your OAuth application's redirect URI. Required when grant_type is authorization_code */
		code?: string;
		/** The OAuth application's redirect URI. Required when grant_type is authorization_code */
		redirect_uri?: string;
		/** The refresh token from the original OAuth token grant. Required when grant_type is refresh_token */
		refresh_token?: string;
	};
	'organizationCustomRoles.create': {
		/** The name of the organization */
		organization: string;
		/** The custom role name */
		name: string;
		/** An optional description of the custom role */
		description?: string;
		/** The actions granted by the custom role. Must include show_organization. Replaces the full set. */
		permissions: Array<
			| 'add_billing_source'
			| 'add_team_member'
			| 'approve_planetscale_admin_access_request'
			| 'cancel_organization_invite'
			| 'create_baa_request'
			| 'create_oauth_application'
			| 'create_production_service_token_grant'
			| 'create_team'
			| 'delete_databases'
			| 'delete_oauth_authorizations'
			| 'delete_oauth_tokens'
			| 'deny_planetscale_admin_access_request'
			| 'destroy_organization'
			| 'destroy_team'
			| 'download_organization_invoice'
			| 'export_auth_attempts'
			| 'invite_organization_member'
			| 'list_baa_requests'
			| 'list_billing_sources'
			| 'list_billing_summaries'
			| 'list_organization_audit_logs'
			| 'list_organization_invitations'
			| 'list_organization_invoices'
			| 'list_planetscale_admin_access_requests'
			| 'manage_all_service_tokens'
			| 'pay_organization_invoice'
			| 'read_oauth_authorizations'
			| 'read_oidc_trusts'
			| 'remove_organization_member'
			| 'remove_team_member'
			| 'revoke_planetscale_admin_access'
			| 'update_billing_plan'
			| 'update_bulk_database_accesses'
			| 'update_integration'
			| 'update_organization'
			| 'update_organization_beta_feature'
			| 'update_organization_member'
			| 'update_sso'
			| 'update_team'
			| 'write_oauth_tokens'
			| 'write_oauth_applications'
			| 'create_databases'
			| 'create_schema_recommendation_requests'
			| 'create_service_token'
			| 'create_service_token_grant'
			| 'destroy_service_token'
			| 'destroy_service_token_grant'
			| 'list_databases'
			| 'list_organization_members'
			| 'list_service_token_grants'
			| 'list_service_tokens'
			| 'list_team_members'
			| 'list_teams'
			| 'list_vercel_projects'
			| 'read_metrics_endpoints'
			| 'read_oauth_applications'
			| 'read_oauth_tokens'
			| 'read_schema_recommendations'
			| 'show_database'
			| 'show_organization'
			| 'show_organization_member'
			| 'show_service_token'
			| 'show_service_token_grant'
			| 'show_team'
			| 'show_team_member'
			| 'update_service_token_grant'
			| 'close_schema_recommendations'
			| 'connect_branch_console'
			| 'create_branch'
			| 'create_branch_keyspace'
			| 'create_branch_password'
			| 'delete_backups'
			| 'deploy_deploy_request'
			| 'destroy_branch'
			| 'destroy_branch_keyspace'
			| 'destroy_branch_password'
			| 'list_database_members'
			| 'list_live_connections'
			| 'list_query_stats'
			| 'list_workflows'
			| 'manage_branch_password_cidrs'
			| 'manage_live_connections'
			| 'read_backups'
			| 'read_backup_policies'
			| 'read_database_webhooks'
			| 'read_maintenance_schedules'
			| 'rename_branch'
			| 'request_deploy'
			| 'restore_backup'
			| 'review_deploy_request'
			| 'show_branch'
			| 'show_database_member'
			| 'update_branch_vschema'
			| 'write_backups'
			| 'connect_production_read_only_branch'
			| 'connect_production_read_only_branch_console'
			| 'create_production_read_only_branch_password'
			| 'destroy_production_read_only_branch_password'
			| 'add_database_member'
			| 'add_vercel_integration'
			| 'approve_deploy_request'
			| 'connect_production_branch'
			| 'connect_production_branch_console'
			| 'create_production_branch_keyspace'
			| 'create_production_branch_password'
			| 'create_read_only_region'
			| 'create_workflow'
			| 'delete_production_branch_backups'
			| 'destroy_database'
			| 'destroy_production_branch'
			| 'destroy_production_branch_keyspace'
			| 'destroy_production_branch_password'
			| 'destroy_workflow'
			| 'import_database'
			| 'manage_branch_topology'
			| 'manage_database_branches'
			| 'manage_database_throttler'
			| 'manage_database_webhooks'
			| 'manage_insights_agent'
			| 'manage_production_branch_password_cidrs'
			| 'manage_production_branch_topology'
			| 'manage_production_live_connections'
			| 'remove_database_member'
			| 'rename_production_branch'
			| 'restore_production_branch_backup'
			| 'update_database'
			| 'update_database_beta_feature'
			| 'update_database_billing'
			| 'update_database_member'
			| 'update_maintenance_schedule'
			| 'update_production_branch_vschema'
			| 'write_backup_policies'
			| 'list_production_live_connections'
		>;
	};
	'organizationCustomRoles.delete': {
		/** The name of the organization */
		organization: string;
		/** The slug of the custom role */
		id: string;
	};
	'organizationCustomRoles.list': {
		/** The name of the organization */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'organizationCustomRoles.update': {
		/** The name of the organization */
		organization: string;
		/** The slug of the custom role */
		id: string;
		/** The custom role name */
		name?: string;
		/** The description of the custom role */
		description?: string;
		/** The actions granted by the custom role. Must include show_organization. Replaces the full set when provided. */
		permissions?: Array<
			| 'add_billing_source'
			| 'add_team_member'
			| 'approve_planetscale_admin_access_request'
			| 'cancel_organization_invite'
			| 'create_baa_request'
			| 'create_oauth_application'
			| 'create_production_service_token_grant'
			| 'create_team'
			| 'delete_databases'
			| 'delete_oauth_authorizations'
			| 'delete_oauth_tokens'
			| 'deny_planetscale_admin_access_request'
			| 'destroy_organization'
			| 'destroy_team'
			| 'download_organization_invoice'
			| 'export_auth_attempts'
			| 'invite_organization_member'
			| 'list_baa_requests'
			| 'list_billing_sources'
			| 'list_billing_summaries'
			| 'list_organization_audit_logs'
			| 'list_organization_invitations'
			| 'list_organization_invoices'
			| 'list_planetscale_admin_access_requests'
			| 'manage_all_service_tokens'
			| 'pay_organization_invoice'
			| 'read_oauth_authorizations'
			| 'read_oidc_trusts'
			| 'remove_organization_member'
			| 'remove_team_member'
			| 'revoke_planetscale_admin_access'
			| 'update_billing_plan'
			| 'update_bulk_database_accesses'
			| 'update_integration'
			| 'update_organization'
			| 'update_organization_beta_feature'
			| 'update_organization_member'
			| 'update_sso'
			| 'update_team'
			| 'write_oauth_tokens'
			| 'write_oauth_applications'
			| 'create_databases'
			| 'create_schema_recommendation_requests'
			| 'create_service_token'
			| 'create_service_token_grant'
			| 'destroy_service_token'
			| 'destroy_service_token_grant'
			| 'list_databases'
			| 'list_organization_members'
			| 'list_service_token_grants'
			| 'list_service_tokens'
			| 'list_team_members'
			| 'list_teams'
			| 'list_vercel_projects'
			| 'read_metrics_endpoints'
			| 'read_oauth_applications'
			| 'read_oauth_tokens'
			| 'read_schema_recommendations'
			| 'show_database'
			| 'show_organization'
			| 'show_organization_member'
			| 'show_service_token'
			| 'show_service_token_grant'
			| 'show_team'
			| 'show_team_member'
			| 'update_service_token_grant'
			| 'close_schema_recommendations'
			| 'connect_branch_console'
			| 'create_branch'
			| 'create_branch_keyspace'
			| 'create_branch_password'
			| 'delete_backups'
			| 'deploy_deploy_request'
			| 'destroy_branch'
			| 'destroy_branch_keyspace'
			| 'destroy_branch_password'
			| 'list_database_members'
			| 'list_live_connections'
			| 'list_query_stats'
			| 'list_workflows'
			| 'manage_branch_password_cidrs'
			| 'manage_live_connections'
			| 'read_backups'
			| 'read_backup_policies'
			| 'read_database_webhooks'
			| 'read_maintenance_schedules'
			| 'rename_branch'
			| 'request_deploy'
			| 'restore_backup'
			| 'review_deploy_request'
			| 'show_branch'
			| 'show_database_member'
			| 'update_branch_vschema'
			| 'write_backups'
			| 'connect_production_read_only_branch'
			| 'connect_production_read_only_branch_console'
			| 'create_production_read_only_branch_password'
			| 'destroy_production_read_only_branch_password'
			| 'add_database_member'
			| 'add_vercel_integration'
			| 'approve_deploy_request'
			| 'connect_production_branch'
			| 'connect_production_branch_console'
			| 'create_production_branch_keyspace'
			| 'create_production_branch_password'
			| 'create_read_only_region'
			| 'create_workflow'
			| 'delete_production_branch_backups'
			| 'destroy_database'
			| 'destroy_production_branch'
			| 'destroy_production_branch_keyspace'
			| 'destroy_production_branch_password'
			| 'destroy_workflow'
			| 'import_database'
			| 'manage_branch_topology'
			| 'manage_database_branches'
			| 'manage_database_throttler'
			| 'manage_database_webhooks'
			| 'manage_insights_agent'
			| 'manage_production_branch_password_cidrs'
			| 'manage_production_branch_topology'
			| 'manage_production_live_connections'
			| 'remove_database_member'
			| 'rename_production_branch'
			| 'restore_production_branch_backup'
			| 'update_database'
			| 'update_database_beta_feature'
			| 'update_database_billing'
			| 'update_database_member'
			| 'update_maintenance_schedule'
			| 'update_production_branch_vschema'
			| 'write_backup_policies'
			| 'list_production_live_connections'
		>;
	};
	'organizationPostgresVersions.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The database engine to list Postgres versions for. */
		engine: 'neki';
	};
	'organizationSso.configureOrganizationSso': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSso.disableOrganizationSso': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSso.disableOrganizationSsoDirectory': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSso.enableOrganizationSso': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSso.enableOrganizationSsoDirectory': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSso.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSsoDomains.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizationSsoDomains.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The public ID of the organization domain */
		id: string;
	};
	'organizationSsoDomains.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The public ID of the organization domain */
		id: string;
	};
	'organizationSsoDomains.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizations.auditLogs.list': {
		/** The name of the organization */
		organization: string;
		/** If provided, returns results after the specified cursor */
		starting_after?: string;
		/** If provided, returns results before the specified cursor */
		ending_before?: string;
		/** If provided, specifies the number of returned results (max 100) */
		limit?: number;
	};
	'organizations.clusterSizeSkus.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** The database engine to filter by. Defaults to 'mysql'. */
		engine?: 'mysql' | 'postgresql' | 'neki';
		/** Filter by CPU architecture. */
		architecture?: 'aarch64' | 'x86_64';
		/** Whether to include pricing rates in the response. Defaults to false. */
		rates?: boolean;
		/** The region slug to get rates for. If not specified, uses the organization's default region. */
		region?: string;
		/** The database name to resolve rates for. When specified, database-level custom rates take precedence over organization rates. */
		database?: string;
		/** When true, list cluster sizes for external keyspaces. Defaults to false. */
		external?: boolean;
	};
	'organizations.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
	};
	'organizations.list': {
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'organizations.regions.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'passwords.create': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** Optional name of the password */
		name?: string;
		/** The database role of the password (i.e. admin) */
		role?: 'reader' | 'writer' | 'admin' | 'readwriter';
		/** Whether the password is for a read replica */
		replica?: boolean;
		/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
		ttl?: number;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string>;
		/** Whether the password connects directly to a VTGate */
		direct_vtgate?: boolean;
	};
	'passwords.delete': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** The ID of the password */
		id: string;
	};
	'passwords.get': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** The ID of the password */
		id: string;
	};
	'passwords.list': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** A read-only region of the database branch. If present, the password results will be filtered to only those in the region */
		read_only_region_id?: string;
		/** Filter passwords by status */
		status?: string;
		/** Search passwords by name */
		q?: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'passwords.renewPassword': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** The ID of the password */
		id: string;
	};
	'passwords.update': {
		/** The name of the organization the password belongs to */
		organization: string;
		/** The name of the database the password belongs to */
		database: string;
		/** The name of the branch the password belongs to */
		branch: string;
		/** The ID of the password */
		id: string;
		/** The name for the password */
		name?: string;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string>;
	};
	'postgresVersions.list': {
		/** The database engine to list Postgres versions for. */
		engine: 'neki';
	};
	'queryInsights.getBranchQuery': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The query ID */
		id: string;
	};
	'queryInsights.getQueryStatistics': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The query fingerprint */
		fingerprint: string;
		/** The keyspace to filter by, empty for queries that no keyspace served */
		keyspace: string;
		/** Start time for filtering query statistics (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering query statistics (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering query statistics */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Maximum number of results to return, from 1 to 100. Defaults to 100. This endpoint is not paginated. */
		per_page?: number;
	};
	'queryInsights.getQuerySummary': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The query fingerprint */
		fingerprint: string;
		/** The keyspace to filter by, empty for queries that no keyspace served */
		keyspace: string;
		/** Start time for filtering query statistics (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering query statistics (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering query statistics */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
	};
	'queryInsights.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Search query statistics by SQL pattern */
		q?: string;
		/** Start time for filtering query statistics (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering query statistics (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering query statistics */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Field to sort by */
		sort?:
			| 'keyspace'
			| 'query'
			| 'lastRun'
			| 'count'
			| 'errorCount'
			| 'rowsRead'
			| 'rowsAffected'
			| 'rowsReturned'
			| 'rowsReadPerReturned'
			| 'rowsReadPerQuery'
			| 'rowsReturnedPerQuery'
			| 'rowsAffectedPerQuery'
			| 'totalTime'
			| 'cpuTime'
			| 'ioTime'
			| 'sumShardQueries'
			| 'maxShardQueries'
			| 'avgShardQueries'
			| 'avgParallelWorkers'
			| 'table'
			| 'qualifiedTable'
			| 'tableKeyspace'
			| 'indexes'
			| 'routingIndexes'
			| 'p50Latency'
			| 'p99Latency'
			| 'maxLatency'
			| 'percentTime'
			| 'percentCpuTime'
			| 'percentIoTime'
			| 'egressBytes'
			| 'egressBytesPerQuery'
			| 'maxEgressBytes'
			| 'ingressBytes'
			| 'ingressBytesPerQuery'
			| 'maxIngressBytes'
			| 'blocksRead'
			| 'blocksHit'
			| 'blockCacheHitRatio'
			| 'blocksDirtied'
			| 'blocksWritten'
			| 'trafficControlWarnings'
			| 'trafficControlThrottled'
			| 'trafficControlChecked'
			| 'trafficControlBudgetsUsed';
		/** Sort direction */
		dir?: 'asc' | 'desc';
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Filter by statement type */
		type?: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE';
		/** Specific fields to include in the response */
		fields?: Array<string>;
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Maximum number of results to return, from 1 to 100. Defaults to 100. This endpoint is not paginated. */
		per_page?: number;
	};
	'queryInsightsErrors.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The error fingerprint */
		fingerprint: string;
		/** Start time for filtering queries (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering queries (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering queries */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Maximum number of results to return, from 1 to 100. Defaults to 100. This endpoint is not paginated. */
		per_page?: number;
	};
	'queryInsightsErrors.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Search query errors by error message */
		q?: string;
		/** Start time for filtering query errors (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering query errors (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering query errors */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Field to sort by */
		sort?: 'error' | 'lastRun' | 'count' | 'totalTime' | 'timePerQuery';
		/** Sort direction */
		dir?: 'asc' | 'desc';
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Maximum number of results to return, from 1 to 100. Defaults to 100. This endpoint is not paginated. */
		per_page?: number;
	};
	'queryInsightsReports.create': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
	};
	'queryInsightsReports.delete': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the query patterns report */
		id: string;
	};
	'queryInsightsReports.getQueryPatternsReport': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the query patterns report */
		id: string;
	};
	'queryInsightsReports.getQueryPatternsReportStatus': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** The ID of the query patterns report */
		id: string;
	};
	'queryInsightsReports.list': {
		/** The name of the organization the branch belongs to */
		organization: string;
		/** The name of the database the branch belongs to */
		database: string;
		/** The name of the branch */
		branch: string;
		/** If provided, returns results after the specified cursor */
		starting_after?: string;
		/** If provided, returns results before the specified cursor */
		ending_before?: string;
		/** If provided, specifies the number of returned results (max 100) */
		limit?: number;
	};
	'queryInsightsTags.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The tag name */
		tag: string;
		/** Start time for filtering tag values (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering tag values (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering tag values */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter to tag values on queries with this fingerprint */
		fingerprint?: string;
		/** Filter by keyspace */
		keyspace?: string;
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Maximum number of values returned (1-100) */
		values_limit?: number;
		/** Only return literal tag values, excluding overflow and collapsed values */
		literal_values_only?: boolean;
	};
	'queryInsightsTags.listBranchQueryTagSummaries': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Tag ids returned by the tags list endpoint */
		tags?: Array<string>;
		/** Search query statistics by SQL pattern */
		q?: string;
		/** Start time for filtering query statistics (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering query statistics (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering query statistics */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Field to sort by */
		sort?:
			| 'dimensions'
			| 'lastRun'
			| 'count'
			| 'errorCount'
			| 'rowsRead'
			| 'rowsAffected'
			| 'rowsReturned'
			| 'rowsReadPerReturned'
			| 'rowsReadPerQuery'
			| 'rowsReturnedPerQuery'
			| 'rowsAffectedPerQuery'
			| 'totalTime'
			| 'cpuTime'
			| 'ioTime'
			| 'sumShardQueries'
			| 'maxShardQueries'
			| 'avgShardQueries'
			| 'avgParallelWorkers'
			| 'table'
			| 'qualifiedTable'
			| 'tableKeyspace'
			| 'indexes'
			| 'routingIndexes'
			| 'p50Latency'
			| 'p99Latency'
			| 'maxLatency'
			| 'percentTime'
			| 'percentCpuTime'
			| 'percentIoTime'
			| 'egressBytes'
			| 'egressBytesPerQuery'
			| 'maxEgressBytes'
			| 'ingressBytes'
			| 'ingressBytesPerQuery'
			| 'maxIngressBytes'
			| 'blocksRead'
			| 'blocksHit'
			| 'blockCacheHitRatio'
			| 'blocksDirtied'
			| 'blocksWritten'
			| 'trafficControlWarnings'
			| 'trafficControlThrottled'
			| 'trafficControlChecked'
			| 'trafficControlBudgetsUsed';
		/** Sort direction */
		dir?: 'asc' | 'desc';
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Filter by statement type */
		type?: 'SELECT' | 'INSERT' | 'UPDATE' | 'DELETE';
		/** Specific fields to include in the response */
		fields?: Array<string>;
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Maximum number of results to return, from 1 to 100. Defaults to 100. This endpoint is not paginated. */
		per_page?: number;
	};
	'queryInsightsTags.listBranchQueryTags': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Search tags by name */
		q?: string;
		/** Start time for filtering tags (ISO 8601 timestamp) */
		from?: string;
		/** End time for filtering tags (ISO 8601 timestamp) */
		to?: string;
		/** Time period for filtering tags */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter to tags on queries with this fingerprint */
		fingerprint?: string;
		/** Filter by keyspace */
		keyspace?: string;
		/** Filter by tablet type */
		tablet_type?: 'primary' | 'replica' | 'rdonly';
		/** Maximum number of values returned per tag (1-100) */
		values_limit?: number;
		/** Only return literal tag values, excluding overflow and collapsed values */
		literal_values_only?: boolean;
		/** Ignored. This endpoint is not paginated and always returns the first page of results. */
		page?: number;
		/** Ignored. This endpoint returns up to 100 tags and is not paginated. */
		per_page?: number;
	};
	'queryInsightsTrafficBudgets.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The query fingerprint */
		fingerprint: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Optional keyspace filter */
		keyspace?: string;
	};
	'readOnlyReplicaChanges.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter change requests by named period */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter change requests completed between two ISO 8601 timestamps */
		completed_at?: string;
	};
	'regions.list': {
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'roles.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The name of the role */
		name?: string;
		/** Time to live in seconds */
		ttl?: number;
		/** Roles to inherit from */
		inherited_roles?: Array<
			| 'pg_checkpoint'
			| 'pg_create_subscription'
			| 'pg_maintain'
			| 'pg_monitor'
			| 'pg_read_all_data'
			| 'pg_read_all_settings'
			| 'pg_read_all_stats'
			| 'pg_signal_backend'
			| 'pg_stat_scan_tables'
			| 'pg_use_reserved_connections'
			| 'pg_write_all_data'
			| 'postgres'
			| 'neki_operator'
			| 'neki_viewer'
		>;
		/** Whether the role should have the REPLICATION attribute */
		with_replication?: boolean;
		/** Require WHERE clause on DELETE statements */
		require_where_on_delete?: string;
		/** Require WHERE clause on UPDATE statements */
		require_where_on_update?: string;
	};
	'roles.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
		/** The optional role to reassign ownership to before dropping. Accepts the role's ID, or its username with or without the branch ID suffix. */
		successor?: string;
	};
	'roles.getDefaultRole': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'roles.getRole': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
		/** Return connection details for a replica */
		replica?: boolean;
		/** Return connection details for this dedicated read replica */
		dedicated_read_replica?: string;
		/** Return connection details for this bouncer */
		bouncer?: string;
		/** Return connection details for this Neki router group */
		router?: string;
		/** Return libpq options that pin this Neki shard */
		shard?: string;
	};
	'roles.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Filter roles by status */
		status?: string;
		/** Search roles by name or username */
		q?: string;
	};
	'roles.reassignRoleObjects': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
		/** The role to reassign ownership to. Accepts the role's ID, or its username with or without the branch ID suffix. */
		successor: string;
	};
	'roles.renewRole': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
	};
	'roles.resetDefaultRole': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
	};
	'roles.resetRole': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
	};
	'roles.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the role */
		id: string;
		/** The new name of the role */
		name?: string;
		/** Require WHERE clause on DELETE statements */
		require_where_on_delete?: string;
		/** Require WHERE clause on UPDATE statements */
		require_where_on_update?: string;
	};
	'schemaRecommendations.dismissSchemaRecommendation': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Schema recommendation sequence number. Example: `42`. */
		number: number;
		/** The reason for dismissing the recommendation (max 500 characters) */
		reason?: string;
	};
	'schemaRecommendations.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Schema recommendation sequence number. Example: `42`. */
		number: number;
	};
	'schemaRecommendations.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Filter by recommendation state */
		state?: 'open' | 'closed';
		/** Filter by the name of the branch the recommendation is for */
		branch?: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'serviceTokens.create': {
		/** The name of the organization */
		organization: string;
		/** The name of the service token */
		name?: string;
		/** Time to live (in seconds) for the service token. The token will expire when the TTL has passed. */
		ttl: number;
		/** List of IP addresses or CIDR ranges that can use this service token. An empty list means unrestricted. */
		cidrs?: Array<string>;
	};
	'serviceTokens.delete': {
		/** The name of the organization */
		organization: string;
		/** The ID of the service token */
		id: string;
	};
	'serviceTokens.duplicateServiceToken': {
		/** The name of the organization */
		organization: string;
		/** The ID of the service token to duplicate */
		id: string;
		/** The name of the new service token */
		name?: string;
		/** Time to live (in seconds) for the service token. The token will expire when the TTL has passed. */
		ttl: number;
	};
	'serviceTokens.get': {
		/** The name of the organization */
		organization: string;
		/** The ID of the service token */
		id: string;
	};
	'serviceTokens.list': {
		/** The name of the organization */
		organization: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'serviceTokens.update': {
		/** The name of the organization */
		organization: string;
		/** The ID of the service token */
		id: string;
		/** The name of the service token. Omit to leave the name unchanged. */
		name?: string;
		/** Seconds from now until the service token expires. Omit to leave the expiration unchanged. Must be greater than 0. */
		ttl?: number;
		/** List of IP addresses or CIDR ranges that can use this service token. An empty list removes restrictions. Omit to leave restrictions unchanged. */
		cidrs?: Array<string>;
	};
	'switchovers.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The exact `name` of the replica returned by the branch's Postgres infrastructure endpoint to promote. Omit to let the operator select an eligible replica. Only applies to branches with replicas. */
		candidate?: string;
	};
	'switchovers.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the switchover */
		id: string;
	};
	'switchovers.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'teamMembers.addOrganizationTeamMember': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
		/** The ID of the organization member to add to the team */
		user_id: string;
	};
	'teamMembers.get': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
		/** The ID of the team membership or the ID of the member */
		id: string;
	};
	'teamMembers.list': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'teamMembers.removeOrganizationTeamMember': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
		/** The ID of the team membership or the ID of the member to remove */
		id: string;
		/** Whether to delete the member's passwords created through this team */
		delete_passwords?: boolean;
	};
	'teams.create': {
		/** The name of the organization */
		organization: string;
		/** The name of the team */
		name: string;
		/** A description of the team's purpose */
		description?: string;
	};
	'teams.delete': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
	};
	'teams.get': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
	};
	'teams.list': {
		/** The name of the organization */
		organization: string;
		/** Search term to filter teams by name */
		q?: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'teams.update': {
		/** The name of the organization */
		organization: string;
		/** The slug of the team */
		team: string;
		/** The new name for the team */
		name?: string;
		/** The new description for the team */
		description?: string;
	};
	'trafficBudgets.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** Name of the traffic budget */
		name?: string;
		/** The mode of the traffic budget */
		mode?: 'enforce' | 'warn' | 'off';
		/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		capacity?: number;
		/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
		rate?: number;
		/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		burst?: number;
		/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
		concurrency?: number;
		/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
		warning_threshold?: number;
		/** Array of traffic rules to apply to the budget */
		rules?: Array<string>;
	};
	'trafficBudgets.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the traffic budget */
		id: string;
	};
	'trafficBudgets.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the traffic budget */
		id: string;
	};
	'trafficBudgets.list': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
		/** Time period filter */
		period?: '15m' | '1h' | '3h' | '6h' | '12h' | '1d' | '2d' | '7d' | '8d';
		/** Filter by creation date range (format: 'start..end') */
		created_at?: string;
		/** Filter budgets by query fingerprint */
		fingerprint?: string;
	};
	'trafficBudgets.update': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the traffic budget */
		id: string;
		/** Name of the traffic budget */
		name?: string;
		/** The mode of the traffic budget */
		mode?: 'enforce' | 'warn' | 'off';
		/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		capacity?: number;
		/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
		rate?: number;
		/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		burst?: number;
		/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
		concurrency?: number;
		/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
		warning_threshold?: number;
		/** Array of traffic rules to apply to the budget */
		rules?: Array<string>;
	};
	'trafficRules.create': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the traffic budget */
		budget_id: string;
		/** Kind of rule */
		kind?: 'match' | 'each';
		/** The keyspace to apply a query pattern rule to */
		keyspace?: string;
		/** Query pattern fingerprint to apply rule to */
		fingerprint?: string;
		/** Optional array of tags for this rule. Rules with kind each take exactly one tag. */
		tags?: Array<string>;
	};
	'trafficRules.delete': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The ID of the traffic budget */
		budget_id: string;
		/** The ID of the traffic rule */
		id: string;
	};
	'users.get': Record<string, never>;
	'vtctldOperations.get': {
		/** Organization name slug from `list_organizations`. Example: `acme`. */
		organization: string;
		/** Database name slug from `list_databases`. Example: `app-db`. */
		database: string;
		/** Branch name from `list_branches`. Example: `main`. */
		branch: string;
		/** The vtctld operation UUID */
		id: string;
	};
	'webhooks.create': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** The URL the webhook will send events to */
		url: string;
		/** The value to send in the Authorization header */
		authorization_header?: string;
		/** Whether the webhook should be enabled */
		enabled?: boolean;
		/** The events this webhook should subscribe to */
		events?: Array<string>;
	};
	'webhooks.delete': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the webhook */
		id: string;
	};
	'webhooks.get': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the webhook */
		id: string;
	};
	'webhooks.list': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** If provided, specifies the page offset of returned results */
		page?: number;
		/** If provided, specifies the number of returned results */
		per_page?: number;
	};
	'webhooks.testWebhook': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the webhook */
		id: string;
	};
	'webhooks.update': {
		/** The name of the organization */
		organization: string;
		/** The name of the database */
		database: string;
		/** The ID of the webhook */
		id: string;
		/** The URL the webhook will send events to */
		url?: string;
		/** The value to send in the Authorization header */
		authorization_header?: string;
		/** Whether the webhook should be enabled */
		enabled?: boolean;
		/** The events this webhook should subscribe to */
		events?: Array<string>;
	};
};

export type PlanetScaleOperationOutputs = {
	'anomalies.get': {
		/** The ID of the anomaly */
		id?: string | null;
		/** When the anomaly started */
		period_start?: string | null;
		/** When the anomaly ended */
		period_end?: string | null;
		/** The number of minutes query latency was in violation of the expected baseline */
		minutes_in_violation?: number | null;
		/** Whether the anomaly is ongoing */
		active?: boolean | null;
		/** The duration of the anomaly in seconds */
		duration?: number | null;
		/** Start of the metrics window surrounding the anomaly */
		metrics_start?: string | null;
		/** End of the metrics window surrounding the anomaly */
		metrics_end?: string | null;
		correlations?: Array<{
			/** The ID of the correlation */
			id?: string | null;
			/** The correlation coefficient between the query and the anomaly */
			r?: number | null;
			/** The keyspace the query ran against */
			keyspace?: string | null;
			/** The query fingerprint */
			fingerprint?: string | null;
			/** The normalized SQL statement */
			normalized_sql?: string | null;
			/** Syntax highlighted SQL statement */
			syntax_highlighted_sql?: string | null;
			/** The tablet type the query ran against */
			tablet_type?: string | null;
		}> | null;
	};
	'anomalies.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the anomaly */
			id?: string | null;
			/** When the anomaly started */
			period_start?: string | null;
			/** When the anomaly ended */
			period_end?: string | null;
			/** The number of minutes query latency was in violation of the expected baseline */
			minutes_in_violation?: number | null;
			/** Whether the anomaly is ongoing */
			active?: boolean | null;
			/** The duration of the anomaly in seconds */
			duration?: number | null;
			/** Start of the metrics window surrounding the anomaly */
			metrics_start?: string | null;
			/** End of the metrics window surrounding the anomaly */
			metrics_end?: string | null;
			correlations?: Array<{
				/** The ID of the correlation */
				id?: string | null;
				/** The correlation coefficient between the query and the anomaly */
				r?: number | null;
				/** The keyspace the query ran against */
				keyspace?: string | null;
				/** The query fingerprint */
				fingerprint?: string | null;
				/** The normalized SQL statement */
				normalized_sql?: string | null;
				/** Syntax highlighted SQL statement */
				syntax_highlighted_sql?: string | null;
				/** The tablet type the query ran against */
				tablet_type?: string | null;
			}> | null;
		}> | null;
	};
	'authAttemptExports.create': {
		/** The resource type */
		type?: string | null;
		/** The ID of the auth attempt export */
		id?: string | null;
		/** The asynchronous export state */
		state?: string | null;
		/** The inclusive UTC start of the export window */
		start_at?: string | null;
		/** The exclusive UTC end of the export window */
		end_at?: string | null;
		filters?: {
			/** Source IP addresses or CIDR ranges */
			source_ips?: Array<string> | null;
			/** Branch public IDs or database/branch names */
			branches?: Array<string> | null;
			/** Authentication outcomes */
			outcomes?: Array<string> | null;
			/** Authentication usernames */
			usernames?: Array<string> | null;
			/** Startup database names */
			startup_databases?: Array<string> | null;
			/** Public authentication failure reasons */
			failure_reasons?: Array<string> | null;
			/** Authentication backend routes */
			backend_routes?: Array<string> | null;
		} | null;
		/** The data format inside the ZIP archive */
		format?: string | null;
		/** Resolved branch public IDs */
		resolved_branch_public_ids?: Array<string> | null;
		/** When the export was created */
		created_at?: string | null;
		/** When export execution first started */
		started_at?: string | null;
		/** When export generation started */
		generated_at?: string | null;
		/** When export generation finished */
		finished_at?: string | null;
		/** When the generated artifact expires */
		expires_at?: string | null;
		/** Whether access to the generated artifact has expired */
		expired?: boolean | null;
		/** The stable failure reason when failed */
		failure_reason?: string | null;
		/** A sanitized explanation of the failure when failed */
		failure_detail?: string | null;
		/** Actionable recovery guidance when failed or expired */
		recovery_hint?: string | null;
	};
	'authAttemptExports.downloadAuthAttemptExport': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'authAttemptExports.get': {
		/** The resource type */
		type?: string | null;
		/** The ID of the auth attempt export */
		id?: string | null;
		/** The asynchronous export state */
		state?: string | null;
		/** The inclusive UTC start of the export window */
		start_at?: string | null;
		/** The exclusive UTC end of the export window */
		end_at?: string | null;
		filters?: {
			/** Source IP addresses or CIDR ranges */
			source_ips?: Array<string> | null;
			/** Branch public IDs or database/branch names */
			branches?: Array<string> | null;
			/** Authentication outcomes */
			outcomes?: Array<string> | null;
			/** Authentication usernames */
			usernames?: Array<string> | null;
			/** Startup database names */
			startup_databases?: Array<string> | null;
			/** Public authentication failure reasons */
			failure_reasons?: Array<string> | null;
			/** Authentication backend routes */
			backend_routes?: Array<string> | null;
		} | null;
		/** The data format inside the ZIP archive */
		format?: string | null;
		/** Resolved branch public IDs */
		resolved_branch_public_ids?: Array<string> | null;
		/** When the export was created */
		created_at?: string | null;
		/** When export execution first started */
		started_at?: string | null;
		/** When export generation started */
		generated_at?: string | null;
		/** When export generation finished */
		finished_at?: string | null;
		/** When the generated artifact expires */
		expires_at?: string | null;
		/** Whether access to the generated artifact has expired */
		expired?: boolean | null;
		/** The stable failure reason when failed */
		failure_reason?: string | null;
		/** A sanitized explanation of the failure when failed */
		failure_detail?: string | null;
		/** Actionable recovery guidance when failed or expired */
		recovery_hint?: string | null;
	};
	'backupPolicies.create': {
		/** The ID of the backup policy */
		id?: string | null;
		/** The display name of the backup policy */
		display_name?: string | null;
		/** The name of the backup policy */
		name?: string | null;
		/** Whether the policy is for production or development branches */
		target?: string | null;
		/** A number value for the retention period of the backup policy */
		retention_value?: number | null;
		/** The unit for the retention period of the backup policy */
		retention_unit?: string | null;
		/** A number value for the frequency of the backup policy */
		frequency_value?: number | null;
		/** The unit for the frequency of the backup policy */
		frequency_unit?: string | null;
		/** The time of day that the backup is scheduled, in HH:MM format */
		schedule_time?: string | null;
		/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
		schedule_day?: number | null;
		/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
		schedule_week?: number | null;
		/** When the backup policy was created */
		created_at?: string | null;
		/** When the backup policy was last updated */
		updated_at?: string | null;
		/** When the backup was last run */
		last_ran_at?: string | null;
		/** When the backup will next run */
		next_run_at?: string | null;
		/** Whether the policy is a required system backup */
		required?: boolean | null;
	};
	'backupPolicies.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'backupPolicies.get': {
		/** The ID of the backup policy */
		id?: string | null;
		/** The display name of the backup policy */
		display_name?: string | null;
		/** The name of the backup policy */
		name?: string | null;
		/** Whether the policy is for production or development branches */
		target?: string | null;
		/** A number value for the retention period of the backup policy */
		retention_value?: number | null;
		/** The unit for the retention period of the backup policy */
		retention_unit?: string | null;
		/** A number value for the frequency of the backup policy */
		frequency_value?: number | null;
		/** The unit for the frequency of the backup policy */
		frequency_unit?: string | null;
		/** The time of day that the backup is scheduled, in HH:MM format */
		schedule_time?: string | null;
		/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
		schedule_day?: number | null;
		/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
		schedule_week?: number | null;
		/** When the backup policy was created */
		created_at?: string | null;
		/** When the backup policy was last updated */
		updated_at?: string | null;
		/** When the backup was last run */
		last_ran_at?: string | null;
		/** When the backup will next run */
		next_run_at?: string | null;
		/** Whether the policy is a required system backup */
		required?: boolean | null;
	};
	'backupPolicies.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the backup policy */
			id?: string | null;
			/** The display name of the backup policy */
			display_name?: string | null;
			/** The name of the backup policy */
			name?: string | null;
			/** Whether the policy is for production or development branches */
			target?: string | null;
			/** A number value for the retention period of the backup policy */
			retention_value?: number | null;
			/** The unit for the retention period of the backup policy */
			retention_unit?: string | null;
			/** A number value for the frequency of the backup policy */
			frequency_value?: number | null;
			/** The unit for the frequency of the backup policy */
			frequency_unit?: string | null;
			/** The time of day that the backup is scheduled, in HH:MM format */
			schedule_time?: string | null;
			/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
			schedule_day?: number | null;
			/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
			schedule_week?: number | null;
			/** When the backup policy was created */
			created_at?: string | null;
			/** When the backup policy was last updated */
			updated_at?: string | null;
			/** When the backup was last run */
			last_ran_at?: string | null;
			/** When the backup will next run */
			next_run_at?: string | null;
			/** Whether the policy is a required system backup */
			required?: boolean | null;
		}> | null;
	};
	'backupPolicies.update': {
		/** The ID of the backup policy */
		id?: string | null;
		/** The display name of the backup policy */
		display_name?: string | null;
		/** The name of the backup policy */
		name?: string | null;
		/** Whether the policy is for production or development branches */
		target?: string | null;
		/** A number value for the retention period of the backup policy */
		retention_value?: number | null;
		/** The unit for the retention period of the backup policy */
		retention_unit?: string | null;
		/** A number value for the frequency of the backup policy */
		frequency_value?: number | null;
		/** The unit for the frequency of the backup policy */
		frequency_unit?: string | null;
		/** The time of day that the backup is scheduled, in HH:MM format */
		schedule_time?: string | null;
		/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
		schedule_day?: number | null;
		/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
		schedule_week?: number | null;
		/** When the backup policy was created */
		created_at?: string | null;
		/** When the backup policy was last updated */
		updated_at?: string | null;
		/** When the backup was last run */
		last_ran_at?: string | null;
		/** When the backup will next run */
		next_run_at?: string | null;
		/** Whether the policy is a required system backup */
		required?: boolean | null;
	};
	'backups.create': {
		/** The ID of the backup */
		id?: string | null;
		/** The name of the backup */
		name?: string | null;
		/** The current state of the backup */
		state?: string | null;
		/** The size of the backup in bytes */
		size?: number | null;
		/** The estimated storage cost of the backup */
		estimated_storage_cost?: number | null;
		/** When the backup was created */
		created_at?: string | null;
		/** When the backup was last updated */
		updated_at?: string | null;
		/** When the backup started */
		started_at?: string | null;
		/** When the backup expires */
		expires_at?: string | null;
		/** When the backup completed */
		completed_at?: string | null;
		/** When the backup was deleted */
		deleted_at?: string | null;
		/** Size of the PVC used for the backup */
		pvc_size?: number | null;
		/** The uncompressed (logical) size of the backup in bytes */
		uncompressed_size?: number | null;
		/** Whether or not the backup is protected from deletion */
		protected?: boolean | null;
		/** Whether or not the backup policy is required */
		required?: boolean | null;
		/** Whether the backup is an immediate backup that may affect database performance */
		emergency?: boolean | null;
		/** The tablet type a MySQL clone backup was taken from */
		emergency_source?: string | null;
		restored_branches?: Array<{
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		}> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		backup_policy?: {
			/** The ID of the backup policy */
			id?: string | null;
			/** The display name of the backup policy */
			display_name?: string | null;
			/** The name of the backup policy */
			name?: string | null;
			/** Whether the policy is for production or development branches */
			target?: string | null;
			/** A number value for the retention period of the backup policy */
			retention_value?: number | null;
			/** The unit for the retention period of the backup policy */
			retention_unit?: string | null;
			/** A number value for the frequency of the backup policy */
			frequency_value?: number | null;
			/** The unit for the frequency of the backup policy */
			frequency_unit?: string | null;
			/** The time of day that the backup is scheduled, in HH:MM format */
			schedule_time?: string | null;
			/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
			schedule_day?: number | null;
			/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
			schedule_week?: number | null;
			/** When the backup policy was created */
			created_at?: string | null;
			/** When the backup policy was last updated */
			updated_at?: string | null;
			/** When the backup was last run */
			last_ran_at?: string | null;
			/** When the backup will next run */
			next_run_at?: string | null;
			/** Whether the policy is a required system backup */
			required?: boolean | null;
		} | null;
		schema_snapshot?: {
			/** The ID of the schema snapshot */
			id?: string | null;
			/** The name of the schema snapshot */
			name?: string | null;
			/** When the schema snapshot was created */
			created_at?: string | null;
			/** When the schema snapshot was last updated */
			updated_at?: string | null;
			/** When the schema snapshot was last linted */
			linted_at?: string | null;
			/** The URL to the schema snapshot in the PlanetScale app */
			url?: string | null;
		} | null;
		database_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
	};
	'backups.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'backups.get': {
		/** The ID of the backup */
		id?: string | null;
		/** The name of the backup */
		name?: string | null;
		/** The current state of the backup */
		state?: string | null;
		/** The size of the backup in bytes */
		size?: number | null;
		/** The estimated storage cost of the backup */
		estimated_storage_cost?: number | null;
		/** When the backup was created */
		created_at?: string | null;
		/** When the backup was last updated */
		updated_at?: string | null;
		/** When the backup started */
		started_at?: string | null;
		/** When the backup expires */
		expires_at?: string | null;
		/** When the backup completed */
		completed_at?: string | null;
		/** When the backup was deleted */
		deleted_at?: string | null;
		/** Size of the PVC used for the backup */
		pvc_size?: number | null;
		/** The uncompressed (logical) size of the backup in bytes */
		uncompressed_size?: number | null;
		/** Whether or not the backup is protected from deletion */
		protected?: boolean | null;
		/** Whether or not the backup policy is required */
		required?: boolean | null;
		/** Whether the backup is an immediate backup that may affect database performance */
		emergency?: boolean | null;
		/** The tablet type a MySQL clone backup was taken from */
		emergency_source?: string | null;
		restored_branches?: Array<{
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		}> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		backup_policy?: {
			/** The ID of the backup policy */
			id?: string | null;
			/** The display name of the backup policy */
			display_name?: string | null;
			/** The name of the backup policy */
			name?: string | null;
			/** Whether the policy is for production or development branches */
			target?: string | null;
			/** A number value for the retention period of the backup policy */
			retention_value?: number | null;
			/** The unit for the retention period of the backup policy */
			retention_unit?: string | null;
			/** A number value for the frequency of the backup policy */
			frequency_value?: number | null;
			/** The unit for the frequency of the backup policy */
			frequency_unit?: string | null;
			/** The time of day that the backup is scheduled, in HH:MM format */
			schedule_time?: string | null;
			/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
			schedule_day?: number | null;
			/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
			schedule_week?: number | null;
			/** When the backup policy was created */
			created_at?: string | null;
			/** When the backup policy was last updated */
			updated_at?: string | null;
			/** When the backup was last run */
			last_ran_at?: string | null;
			/** When the backup will next run */
			next_run_at?: string | null;
			/** Whether the policy is a required system backup */
			required?: boolean | null;
		} | null;
		schema_snapshot?: {
			/** The ID of the schema snapshot */
			id?: string | null;
			/** The name of the schema snapshot */
			name?: string | null;
			/** When the schema snapshot was created */
			created_at?: string | null;
			/** When the schema snapshot was last updated */
			updated_at?: string | null;
			/** When the schema snapshot was last linted */
			linted_at?: string | null;
			/** The URL to the schema snapshot in the PlanetScale app */
			url?: string | null;
		} | null;
		database_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
	};
	'backups.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the backup */
			id?: string | null;
			/** The name of the backup */
			name?: string | null;
			/** The current state of the backup */
			state?: string | null;
			/** The size of the backup in bytes */
			size?: number | null;
			/** The estimated storage cost of the backup */
			estimated_storage_cost?: number | null;
			/** When the backup was created */
			created_at?: string | null;
			/** When the backup was last updated */
			updated_at?: string | null;
			/** When the backup started */
			started_at?: string | null;
			/** When the backup expires */
			expires_at?: string | null;
			/** When the backup completed */
			completed_at?: string | null;
			/** When the backup was deleted */
			deleted_at?: string | null;
			/** Size of the PVC used for the backup */
			pvc_size?: number | null;
			/** The uncompressed (logical) size of the backup in bytes */
			uncompressed_size?: number | null;
			/** Whether or not the backup is protected from deletion */
			protected?: boolean | null;
			/** Whether or not the backup policy is required */
			required?: boolean | null;
			/** Whether the backup is an immediate backup that may affect database performance */
			emergency?: boolean | null;
			/** The tablet type a MySQL clone backup was taken from */
			emergency_source?: string | null;
			restored_branches?: Array<{
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			}> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			backup_policy?: {
				/** The ID of the backup policy */
				id?: string | null;
				/** The display name of the backup policy */
				display_name?: string | null;
				/** The name of the backup policy */
				name?: string | null;
				/** Whether the policy is for production or development branches */
				target?: string | null;
				/** A number value for the retention period of the backup policy */
				retention_value?: number | null;
				/** The unit for the retention period of the backup policy */
				retention_unit?: string | null;
				/** A number value for the frequency of the backup policy */
				frequency_value?: number | null;
				/** The unit for the frequency of the backup policy */
				frequency_unit?: string | null;
				/** The time of day that the backup is scheduled, in HH:MM format */
				schedule_time?: string | null;
				/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
				schedule_day?: number | null;
				/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
				schedule_week?: number | null;
				/** When the backup policy was created */
				created_at?: string | null;
				/** When the backup policy was last updated */
				updated_at?: string | null;
				/** When the backup was last run */
				last_ran_at?: string | null;
				/** When the backup will next run */
				next_run_at?: string | null;
				/** Whether the policy is a required system backup */
				required?: boolean | null;
			} | null;
			schema_snapshot?: {
				/** The ID of the schema snapshot */
				id?: string | null;
				/** The name of the schema snapshot */
				name?: string | null;
				/** When the schema snapshot was created */
				created_at?: string | null;
				/** When the schema snapshot was last updated */
				updated_at?: string | null;
				/** When the schema snapshot was last linted */
				linted_at?: string | null;
				/** The URL to the schema snapshot in the PlanetScale app */
				url?: string | null;
			} | null;
			database_branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
	};
	'backups.update': {
		/** The ID of the backup */
		id?: string | null;
		/** The name of the backup */
		name?: string | null;
		/** The current state of the backup */
		state?: string | null;
		/** The size of the backup in bytes */
		size?: number | null;
		/** The estimated storage cost of the backup */
		estimated_storage_cost?: number | null;
		/** When the backup was created */
		created_at?: string | null;
		/** When the backup was last updated */
		updated_at?: string | null;
		/** When the backup started */
		started_at?: string | null;
		/** When the backup expires */
		expires_at?: string | null;
		/** When the backup completed */
		completed_at?: string | null;
		/** When the backup was deleted */
		deleted_at?: string | null;
		/** Size of the PVC used for the backup */
		pvc_size?: number | null;
		/** The uncompressed (logical) size of the backup in bytes */
		uncompressed_size?: number | null;
		/** Whether or not the backup is protected from deletion */
		protected?: boolean | null;
		/** Whether or not the backup policy is required */
		required?: boolean | null;
		/** Whether the backup is an immediate backup that may affect database performance */
		emergency?: boolean | null;
		/** The tablet type a MySQL clone backup was taken from */
		emergency_source?: string | null;
		restored_branches?: Array<{
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		}> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		backup_policy?: {
			/** The ID of the backup policy */
			id?: string | null;
			/** The display name of the backup policy */
			display_name?: string | null;
			/** The name of the backup policy */
			name?: string | null;
			/** Whether the policy is for production or development branches */
			target?: string | null;
			/** A number value for the retention period of the backup policy */
			retention_value?: number | null;
			/** The unit for the retention period of the backup policy */
			retention_unit?: string | null;
			/** A number value for the frequency of the backup policy */
			frequency_value?: number | null;
			/** The unit for the frequency of the backup policy */
			frequency_unit?: string | null;
			/** The time of day that the backup is scheduled, in HH:MM format */
			schedule_time?: string | null;
			/** Day of the week that the backup is scheduled. 0 is Sunday, 6 is Saturday */
			schedule_day?: number | null;
			/** Week of the month that the backup is scheduled. 0 is the first week, 3 is the fourth week */
			schedule_week?: number | null;
			/** When the backup policy was created */
			created_at?: string | null;
			/** When the backup policy was last updated */
			updated_at?: string | null;
			/** When the backup was last run */
			last_ran_at?: string | null;
			/** When the backup will next run */
			next_run_at?: string | null;
			/** Whether the policy is a required system backup */
			required?: boolean | null;
		} | null;
		schema_snapshot?: {
			/** The ID of the schema snapshot */
			id?: string | null;
			/** The name of the schema snapshot */
			name?: string | null;
			/** When the schema snapshot was created */
			created_at?: string | null;
			/** When the schema snapshot was last updated */
			updated_at?: string | null;
			/** When the schema snapshot was last linted */
			linted_at?: string | null;
			/** The URL to the schema snapshot in the PlanetScale app */
			url?: string | null;
		} | null;
		database_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
	};
	'billingPaymentMethod.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'billingPaymentMethod.get': {
		/** The resource type */
		type?: string | null;
		/** The payment method ID */
		id?: string | null;
		/** The card brand, such as visa or mastercard */
		brand?: string | null;
		/** The final four digits of the card number */
		last4?: string | null;
		/** The card expiration month */
		exp_month?: number | null;
		/** The card expiration year */
		exp_year?: number | null;
		/** The cardholder name */
		name?: string | null;
	};
	'billingPaymentMethodSetup.get': {
		/** The resource type */
		type?: string | null;
		/** The billing payment method setup ID */
		id?: string | null;
		/** The setup state */
		state?: string | null;
		/** The hosted checkout URL while the setup is pending */
		checkout_url?: string | null;
		/** The failure message when the setup failed */
		error?: string | null;
		/** When the pending setup expires */
		expires_at?: string | null;
		/** When the setup completed */
		completed_at?: string | null;
		/** When the setup failed */
		failed_at?: string | null;
	};
	'billingPaymentMethodSetup.update': {
		/** The resource type */
		type?: string | null;
		/** The billing payment method setup ID */
		id?: string | null;
		/** The setup state */
		state?: string | null;
		/** The hosted checkout URL while the setup is pending */
		checkout_url?: string | null;
		/** The failure message when the setup failed */
		error?: string | null;
		/** When the pending setup expires */
		expires_at?: string | null;
		/** When the setup completed */
		completed_at?: string | null;
		/** When the setup failed */
		failed_at?: string | null;
	};
	'bouncerResizes.update': {
		/** The ID of the bouncer resize */
		id?: string | null;
		/** The state of the bouncer resize */
		state?: string | null;
		/** The number of replicas per cell for the bouncer after the resize */
		replicas_per_cell?: number | null;
		/** The backend target for the bouncer after the resize */
		target?: string | null;
		/** The bouncer parameters */
		parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The number of replicas per cell for the bouncer before the resize */
		previous_replicas_per_cell?: number | null;
		/** The backend target for the bouncer before the resize */
		previous_target?: string | null;
		/** The previous bouncer parameters */
		previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The time the bouncer resize started */
		started_at?: string | null;
		/** The time the bouncer resize completed */
		completed_at?: string | null;
		/** The time the bouncer resize was created */
		created_at?: string | null;
		/** The time the bouncer resize was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		bouncer?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		sku?: {
			/** The name of the Postgres bouncer SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Postgres bouncer SKU */
			sort_order?: number | null;
		} | null;
		previous_sku?: {
			/** The name of the Postgres bouncer SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Postgres bouncer SKU */
			sort_order?: number | null;
		} | null;
	};
	'bouncerRestarts.create': {
		/** The ID of the restart */
		id?: string | null;
		/** The state of the restart */
		state?: string | null;
		/** `dedicated` restarts a dedicated bouncer; `local` restarts the built-in PgBouncer of the primary instance. */
		target?: string | null;
		/** The name of the restarted bouncer, or `primary` for the built-in PgBouncer of the primary instance */
		bouncer?: string | null;
		/** Why the restart failed. A failed restart has an unconfirmed outcome: some instances may have restarted. */
		error?: string | null;
		/** When the restart was requested */
		started_at?: string | null;
		/** When the restart finished */
		completed_at?: string | null;
		/** When the restart was created */
		created_at?: string | null;
		/** When the restart was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'bouncerRestarts.get': {
		/** The ID of the restart */
		id?: string | null;
		/** The state of the restart */
		state?: string | null;
		/** `dedicated` restarts a dedicated bouncer; `local` restarts the built-in PgBouncer of the primary instance. */
		target?: string | null;
		/** The name of the restarted bouncer, or `primary` for the built-in PgBouncer of the primary instance */
		bouncer?: string | null;
		/** Why the restart failed. A failed restart has an unconfirmed outcome: some instances may have restarted. */
		error?: string | null;
		/** When the restart was requested */
		started_at?: string | null;
		/** When the restart finished */
		completed_at?: string | null;
		/** When the restart was created */
		created_at?: string | null;
		/** When the restart was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'bouncerRestarts.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the restart */
			id?: string | null;
			/** The state of the restart */
			state?: string | null;
			/** `dedicated` restarts a dedicated bouncer; `local` restarts the built-in PgBouncer of the primary instance. */
			target?: string | null;
			/** The name of the restarted bouncer, or `primary` for the built-in PgBouncer of the primary instance */
			bouncer?: string | null;
			/** Why the restart failed. A failed restart has an unconfirmed outcome: some instances may have restarted. */
			error?: string | null;
			/** When the restart was requested */
			started_at?: string | null;
			/** When the restart finished */
			completed_at?: string | null;
			/** When the restart was created */
			created_at?: string | null;
			/** When the restart was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'bouncers.create': {
		/** The ID of the bouncer */
		id?: string | null;
		/** The name of the bouncer */
		name?: string | null;
		sku?: {
			/** The name of the Postgres bouncer SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Postgres bouncer SKU */
			sort_order?: number | null;
		} | null;
		/** The instance type the bouncer targets */
		target?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** When the bouncer was created */
		created_at?: string | null;
		/** When the bouncer was updated */
		updated_at?: string | null;
		/** When the bouncer was deleted */
		deleted_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'bouncers.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'bouncers.get': {
		/** The ID of the bouncer */
		id?: string | null;
		/** The name of the bouncer */
		name?: string | null;
		sku?: {
			/** The name of the Postgres bouncer SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Postgres bouncer SKU */
			sort_order?: number | null;
		} | null;
		/** The instance type the bouncer targets */
		target?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** When the bouncer was created */
		created_at?: string | null;
		/** When the bouncer was updated */
		updated_at?: string | null;
		/** When the bouncer was deleted */
		deleted_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'bouncers.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the bouncer */
			id?: string | null;
			/** The name of the bouncer */
			name?: string | null;
			sku?: {
				/** The name of the Postgres bouncer SKU */
				name?: string | null;
				/** The display name */
				display_name?: string | null;
				/** The CPU allocation */
				cpu?: string | null;
				/** The amount of memory in bytes */
				ram?: number | null;
				/** The sort order of the Postgres bouncer SKU */
				sort_order?: number | null;
			} | null;
			/** The instance type the bouncer targets */
			target?: string | null;
			/** The count of replicas in each cell */
			replicas_per_cell?: number | null;
			/** When the bouncer was created */
			created_at?: string | null;
			/** When the bouncer was updated */
			updated_at?: string | null;
			/** When the bouncer was deleted */
			deleted_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			parameters?: Array<{
				/** The ID of the parameter */
				id?: string | null;
				/** The name of the parameter */
				name?: string | null;
				/** The display name of the parameter */
				display_name?: string | null;
				/** The namespace of the parameter */
				namespace?: string | null;
				/** Whether the parameter is advanced */
				advanced?: boolean | null;
				/** Whether the parameter is internal and cannot be changed */
				internal?: boolean | null;
				/** The category of the parameter */
				category?: string | null;
				/** The description of the parameter */
				description?: string | null;
				/** The type of the parameter */
				parameter_type?: string | null;
				/** The default value of the parameter */
				default_value?: string | null;
				/** Whether the parameter is disabled */
				disabled?: boolean | null;
				/** The update required before the parameter can be configured */
				requires_update?: string | null;
				/** The configured value of the parameter */
				value?: string | null;
				/** Whether the parameter is required */
				required?: boolean | null;
				/** When the parameter was created */
				created_at?: string | null;
				/** When the parameter was last updated */
				updated_at?: string | null;
				/** Whether processes require a server restart after the parameter changes */
				restart?: boolean | null;
				/** The maximum value of the parameter, e.g. `800` or `1h` */
				max?: string | null;
				/** The minimum value of the parameter, e.g. `0` or `1ms` */
				min?: string | null;
				/** Options, including disabled ones, for the parameter value. Null means unset */
				options?: Array<string> | null;
				/** The units of the parameter value */
				units?: Array<string> | null;
				/** The URL of the parameter */
				url?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
			}> | null;
		}> | null;
	};
	'branchBouncerResizes.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the bouncer resize */
			id?: string | null;
			/** The state of the bouncer resize */
			state?: string | null;
			/** The number of replicas per cell for the bouncer after the resize */
			replicas_per_cell?: number | null;
			/** The backend target for the bouncer after the resize */
			target?: string | null;
			/** The bouncer parameters */
			parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The number of replicas per cell for the bouncer before the resize */
			previous_replicas_per_cell?: number | null;
			/** The backend target for the bouncer before the resize */
			previous_target?: string | null;
			/** The previous bouncer parameters */
			previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The time the bouncer resize started */
			started_at?: string | null;
			/** The time the bouncer resize completed */
			completed_at?: string | null;
			/** The time the bouncer resize was created */
			created_at?: string | null;
			/** The time the bouncer resize was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			bouncer?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			sku?: {
				/** The name of the Postgres bouncer SKU */
				name?: string | null;
				/** The display name */
				display_name?: string | null;
				/** The CPU allocation */
				cpu?: string | null;
				/** The amount of memory in bytes */
				ram?: number | null;
				/** The sort order of the Postgres bouncer SKU */
				sort_order?: number | null;
			} | null;
			previous_sku?: {
				/** The name of the Postgres bouncer SKU */
				name?: string | null;
				/** The display name */
				display_name?: string | null;
				/** The CPU allocation */
				cpu?: string | null;
				/** The amount of memory in bytes */
				ram?: number | null;
				/** The sort order of the Postgres bouncer SKU */
				sort_order?: number | null;
			} | null;
		}> | null;
	};
	'branchChanges.cancelBranchChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'branchChanges.get': {
		/** The ID of the branch change request */
		id?: string | null;
		/** The state of the branch change request */
		state?: string | null;
		/** The time the branch change request started */
		started_at?: string | null;
		/** The time the branch change request completed */
		completed_at?: string | null;
		/** The time the branch change request was created */
		created_at?: string | null;
		/** The time the branch change request was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The SKU representing the branch cluster */
		cluster_name?: string | null;
		/** The SKU representing the branch cluster for display */
		cluster_display_name?: string | null;
		/** Whether or not this is a metal database */
		cluster_metal?: boolean | null;
		/** The total number of replicas */
		replicas?: number | null;
		/** The PostgreSQL version after the change */
		version?: string | null;
		/** The branch parameters */
		parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The previous SKU representing the branch cluster */
		previous_cluster_name?: string | null;
		/** The previous SKU representing the branch cluster for display */
		previous_cluster_display_name?: string | null;
		/** Whether or not the previous SKU was a metal database */
		previous_cluster_metal?: boolean | null;
		/** The previous total number of replicas */
		previous_replicas?: number | null;
		/** The PostgreSQL version before the change */
		previous_version?: string | null;
		/** The previous branch parameters */
		previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The minimum storage size in bytes */
		minimum_storage_bytes?: number | null;
		/** The maximum storage size in bytes */
		maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling is enabled */
		storage_autoscaling?: boolean | null;
		/** Deprecated, storage shrinking is part of storage autoscaling. */
		storage_shrinking?: boolean | null;
		/** The storage type (gp3 or io2) */
		storage_type?: string | null;
		/** The storage IOPS */
		storage_iops?: number | null;
		/** The storage throughput in MiB/s */
		storage_throughput_mibs?: number | null;
		/** The previous minimum storage size in bytes */
		previous_minimum_storage_bytes?: number | null;
		/** The previous maximum storage size in bytes */
		previous_maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling was previously enabled */
		previous_storage_autoscaling?: boolean | null;
		/** Deprecated, storage shrinking is part of storage autoscaling. */
		previous_storage_shrinking?: boolean | null;
		/** The previous storage type */
		previous_storage_type?: string | null;
		/** The previous storage IOPS */
		previous_storage_iops?: number | null;
		/** The previous storage throughput in MiB/s */
		previous_storage_throughput_mibs?: number | null;
		/** Whether the change re-applies the current minimum disk size to shrink the provisioned disk */
		confirm_shrink?: boolean | null;
	};
	'branchChanges.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the branch change request */
			id?: string | null;
			/** The state of the branch change request */
			state?: string | null;
			/** The time the branch change request started */
			started_at?: string | null;
			/** The time the branch change request completed */
			completed_at?: string | null;
			/** The time the branch change request was created */
			created_at?: string | null;
			/** The time the branch change request was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** The SKU representing the branch cluster */
			cluster_name?: string | null;
			/** The SKU representing the branch cluster for display */
			cluster_display_name?: string | null;
			/** Whether or not this is a metal database */
			cluster_metal?: boolean | null;
			/** The total number of replicas */
			replicas?: number | null;
			/** The PostgreSQL version after the change */
			version?: string | null;
			/** The branch parameters */
			parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The previous SKU representing the branch cluster */
			previous_cluster_name?: string | null;
			/** The previous SKU representing the branch cluster for display */
			previous_cluster_display_name?: string | null;
			/** Whether or not the previous SKU was a metal database */
			previous_cluster_metal?: boolean | null;
			/** The previous total number of replicas */
			previous_replicas?: number | null;
			/** The PostgreSQL version before the change */
			previous_version?: string | null;
			/** The previous branch parameters */
			previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** Deprecated, storage shrinking is part of storage autoscaling. */
			storage_shrinking?: boolean | null;
			/** The storage type (gp3 or io2) */
			storage_type?: string | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
			/** The previous minimum storage size in bytes */
			previous_minimum_storage_bytes?: number | null;
			/** The previous maximum storage size in bytes */
			previous_maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling was previously enabled */
			previous_storage_autoscaling?: boolean | null;
			/** Deprecated, storage shrinking is part of storage autoscaling. */
			previous_storage_shrinking?: boolean | null;
			/** The previous storage type */
			previous_storage_type?: string | null;
			/** The previous storage IOPS */
			previous_storage_iops?: number | null;
			/** The previous storage throughput in MiB/s */
			previous_storage_throughput_mibs?: number | null;
			/** Whether the change re-applies the current minimum disk size to shrink the provisioned disk */
			confirm_shrink?: boolean | null;
		}> | null;
	};
	'branchChanges.update':
		| {
				/** The ID of the branch change request */
				id?: string | null;
				/** The state of the branch change request */
				state?: string | null;
				/** The time the branch change request started */
				started_at?: string | null;
				/** The time the branch change request completed */
				completed_at?: string | null;
				/** The time the branch change request was created */
				created_at?: string | null;
				/** The time the branch change request was last updated */
				updated_at?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				/** The SKU representing the branch cluster */
				cluster_name?: string | null;
				/** The SKU representing the branch cluster for display */
				cluster_display_name?: string | null;
				/** Whether or not this is a metal database */
				cluster_metal?: boolean | null;
				/** The total number of replicas */
				replicas?: number | null;
				/** The PostgreSQL version after the change */
				version?: string | null;
				/** The branch parameters */
				parameters?: Record<string, PlanetScaleJsonValue> | null;
				/** The previous SKU representing the branch cluster */
				previous_cluster_name?: string | null;
				/** The previous SKU representing the branch cluster for display */
				previous_cluster_display_name?: string | null;
				/** Whether or not the previous SKU was a metal database */
				previous_cluster_metal?: boolean | null;
				/** The previous total number of replicas */
				previous_replicas?: number | null;
				/** The PostgreSQL version before the change */
				previous_version?: string | null;
				/** The previous branch parameters */
				previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
				/** The minimum storage size in bytes */
				minimum_storage_bytes?: number | null;
				/** The maximum storage size in bytes */
				maximum_storage_bytes?: number | null;
				/** Whether storage autoscaling is enabled */
				storage_autoscaling?: boolean | null;
				/** Deprecated, storage shrinking is part of storage autoscaling. */
				storage_shrinking?: boolean | null;
				/** The storage type (gp3 or io2) */
				storage_type?: string | null;
				/** The storage IOPS */
				storage_iops?: number | null;
				/** The storage throughput in MiB/s */
				storage_throughput_mibs?: number | null;
				/** The previous minimum storage size in bytes */
				previous_minimum_storage_bytes?: number | null;
				/** The previous maximum storage size in bytes */
				previous_maximum_storage_bytes?: number | null;
				/** Whether storage autoscaling was previously enabled */
				previous_storage_autoscaling?: boolean | null;
				/** Deprecated, storage shrinking is part of storage autoscaling. */
				previous_storage_shrinking?: boolean | null;
				/** The previous storage type */
				previous_storage_type?: string | null;
				/** The previous storage IOPS */
				previous_storage_iops?: number | null;
				/** The previous storage throughput in MiB/s */
				previous_storage_throughput_mibs?: number | null;
				/** Whether the change re-applies the current minimum disk size to shrink the provisioned disk */
				confirm_shrink?: boolean | null;
		  }
		| {
				/** PlanetScale accepted the call; it answered with no body. */ success: true;
		  };
	'branchConfigChanges.cancel': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'branchConfigChanges.create': {
		/** The ID of the config change request */
		id?: string | null;
		/** The state of the config change request */
		state?: string | null;
		/** The type of configuration being changed */
		change_type?: string | null;
		/** The previous option values */
		previous_options?: Record<string, PlanetScaleJsonValue> | null;
		/** The new option values */
		new_options?: Record<string, PlanetScaleJsonValue> | null;
		/** Error message if the change failed */
		error_message?: string | null;
		/** When the config change started applying */
		started_at?: string | null;
		/** When the config change completed */
		completed_at?: string | null;
		/** When the config change request was created */
		created_at?: string | null;
		/** When the config change request was last updated */
		updated_at?: string | null;
		/** The keyspace name for keyspace-level config changes */
		keyspace_name?: string | null;
		/** When the config change is expected to be applied (only set when queued) */
		queued_until?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'branchConfigChanges.get': {
		/** The ID of the config change request */
		id?: string | null;
		/** The state of the config change request */
		state?: string | null;
		/** The type of configuration being changed */
		change_type?: string | null;
		/** The previous option values */
		previous_options?: Record<string, PlanetScaleJsonValue> | null;
		/** The new option values */
		new_options?: Record<string, PlanetScaleJsonValue> | null;
		/** Error message if the change failed */
		error_message?: string | null;
		/** When the config change started applying */
		started_at?: string | null;
		/** When the config change completed */
		completed_at?: string | null;
		/** When the config change request was created */
		created_at?: string | null;
		/** When the config change request was last updated */
		updated_at?: string | null;
		/** The keyspace name for keyspace-level config changes */
		keyspace_name?: string | null;
		/** When the config change is expected to be applied (only set when queued) */
		queued_until?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'branchConfigChanges.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the config change request */
			id?: string | null;
			/** The state of the config change request */
			state?: string | null;
			/** The type of configuration being changed */
			change_type?: string | null;
			/** The previous option values */
			previous_options?: Record<string, PlanetScaleJsonValue> | null;
			/** The new option values */
			new_options?: Record<string, PlanetScaleJsonValue> | null;
			/** Error message if the change failed */
			error_message?: string | null;
			/** When the config change started applying */
			started_at?: string | null;
			/** When the config change completed */
			completed_at?: string | null;
			/** When the config change request was created */
			created_at?: string | null;
			/** When the config change request was last updated */
			updated_at?: string | null;
			/** The keyspace name for keyspace-level config changes */
			keyspace_name?: string | null;
			/** When the config change is expected to be applied (only set when queued) */
			queued_until?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'branchConfigChanges.submitBranchConfigChangeRequests': {
		/** The number of config change requests submitted */
		submitted?: number | null;
	};
	'branchLogSignatures.create': {
		/** The signature token */
		sig?: string | null;
		/** The expiration timestamp */
		exp?: string | null;
		/** The signed branch logs query URL */
		url?: string | null;
	};
	'branchMaintenances.runBranchMaintenance': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'branchPostgresVersions.list': Array<{
		/** The ID of the version */
		id?: string | null;
		/** The PostgreSQL major version */
		major_version?: string | null;
		/** The PostgreSQL minor version */
		minor_version?: string | null;
		/** The full PostgreSQL version */
		version?: string | null;
		/** Whether this is the default minor version for its PostgreSQL major version */
		default?: boolean | null;
		/** Whether this version is newer than the default PostgreSQL version */
		preview?: boolean | null;
	}>;
	'branchResizes.get': {
		/** The ID of the branch resize request */
		id?: string | null;
		/** The state of the branch resize request */
		state?: string | null;
		/** When the branch resize request started */
		started_at?: string | null;
		/** When the branch resize request completed */
		completed_at?: string | null;
		/** When the branch resize request was created */
		created_at?: string | null;
		/** When the branch resize request was last updated */
		updated_at?: string | null;
		/** The size of the vtgate cluster */
		vtgate_size?: string | null;
		/** The previous size of the vtgate cluster */
		previous_vtgate_size?: string | null;
		/** The number of vtgates in an availability zone */
		vtgate_count?: number | null;
		/** The previous number of vtgates in the availability zone */
		previous_vtgate_count?: number | null;
		/** The maximum number of vtgates in an availability zone when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The previous maximum number of vtgates in the availability zone when autoscaling is enabled */
		previous_vtgate_max_count?: number | null;
		/** If autoscaling is enabled for the vtgate cluster */
		vtgate_autoscaling?: boolean | null;
		/** The previous autoscaling setting for the vtgate cluster */
		previous_vtgate_autoscaling?: boolean | null;
		/** The target CPU utilization for the vtgate cluster */
		vtgate_target_cpu_utilization?: number | null;
		/** The previous target CPU utilization for the vtgate cluster */
		previous_vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the vtgate cluster size: VTG_5, VTG_10,… */
		vtgate_name?: string | null;
		/** The SKU representing the vtgate cluster size for display */
		vtgate_display_name?: string | null;
		/** The previous SKU representing the vtgate cluster size */
		previous_vtgate_name?: string | null;
		/** The previous SKU representing the vtgate cluster size for display */
		previous_vtgate_display_name?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'branchResizes.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the branch resize request */
			id?: string | null;
			/** The state of the branch resize request */
			state?: string | null;
			/** When the branch resize request started */
			started_at?: string | null;
			/** When the branch resize request completed */
			completed_at?: string | null;
			/** When the branch resize request was created */
			created_at?: string | null;
			/** When the branch resize request was last updated */
			updated_at?: string | null;
			/** The size of the vtgate cluster */
			vtgate_size?: string | null;
			/** The previous size of the vtgate cluster */
			previous_vtgate_size?: string | null;
			/** The number of vtgates in an availability zone */
			vtgate_count?: number | null;
			/** The previous number of vtgates in the availability zone */
			previous_vtgate_count?: number | null;
			/** The maximum number of vtgates in an availability zone when autoscaling is enabled */
			vtgate_max_count?: number | null;
			/** The previous maximum number of vtgates in the availability zone when autoscaling is enabled */
			previous_vtgate_max_count?: number | null;
			/** If autoscaling is enabled for the vtgate cluster */
			vtgate_autoscaling?: boolean | null;
			/** The previous autoscaling setting for the vtgate cluster */
			previous_vtgate_autoscaling?: boolean | null;
			/** The target CPU utilization for the vtgate cluster */
			vtgate_target_cpu_utilization?: number | null;
			/** The previous target CPU utilization for the vtgate cluster */
			previous_vtgate_target_cpu_utilization?: number | null;
			/** The SKU representing the vtgate cluster size: VTG_5, VTG_10,… */
			vtgate_name?: string | null;
			/** The SKU representing the vtgate cluster size for display */
			vtgate_display_name?: string | null;
			/** The previous SKU representing the vtgate cluster size */
			previous_vtgate_name?: string | null;
			/** The previous SKU representing the vtgate cluster size for display */
			previous_vtgate_display_name?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'branchResizes.update':
		| {
				/** The ID of the branch resize request */
				id?: string | null;
				/** The state of the branch resize request */
				state?: string | null;
				/** When the branch resize request started */
				started_at?: string | null;
				/** When the branch resize request completed */
				completed_at?: string | null;
				/** When the branch resize request was created */
				created_at?: string | null;
				/** When the branch resize request was last updated */
				updated_at?: string | null;
				/** The size of the vtgate cluster */
				vtgate_size?: string | null;
				/** The previous size of the vtgate cluster */
				previous_vtgate_size?: string | null;
				/** The number of vtgates in an availability zone */
				vtgate_count?: number | null;
				/** The previous number of vtgates in the availability zone */
				previous_vtgate_count?: number | null;
				/** The maximum number of vtgates in an availability zone when autoscaling is enabled */
				vtgate_max_count?: number | null;
				/** The previous maximum number of vtgates in the availability zone when autoscaling is enabled */
				previous_vtgate_max_count?: number | null;
				/** If autoscaling is enabled for the vtgate cluster */
				vtgate_autoscaling?: boolean | null;
				/** The previous autoscaling setting for the vtgate cluster */
				previous_vtgate_autoscaling?: boolean | null;
				/** The target CPU utilization for the vtgate cluster */
				vtgate_target_cpu_utilization?: number | null;
				/** The previous target CPU utilization for the vtgate cluster */
				previous_vtgate_target_cpu_utilization?: number | null;
				/** The SKU representing the vtgate cluster size: VTG_5, VTG_10,… */
				vtgate_name?: string | null;
				/** The SKU representing the vtgate cluster size for display */
				vtgate_display_name?: string | null;
				/** The previous SKU representing the vtgate cluster size */
				previous_vtgate_name?: string | null;
				/** The previous SKU representing the vtgate cluster size for display */
				previous_vtgate_display_name?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
		  }
		| {
				/** PlanetScale accepted the call; it answered with no body. */ success: true;
		  };
	'branchVitessParameters.list': {
		/** The response type. Always "VitessParameters". */
		type?: string | null;
		vtgate?: Array<{
			/** The object type. Always "VitessParameterDefinition". */
			type?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			title?: string | null;
			/** The component the parameter configures */
			component?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The category of the parameter */
			category?: string | null;
			/** The type of the parameter's value: `boolean`, `bytes`, `duration`, `float`, `integer`, `select`, or `string` */
			parameter_type?: string | null;
			/** The default value of the parameter, which can depend on the cluster size */
			default_value?: string | null;
			/** The current value of the parameter */
			value?: string | null;
			/** Whether the parameter has been set explicitly instead of using its default */
			override?: boolean | null;
			/** The allowed values for `select` parameters */
			options?: Array<string> | null;
		}> | null;
		/** The parameters for each keyspace, keyed by keyspace name. Each value has `vttablet` and `mysqld` arrays of parameters in the same format as `vtgate`. */
		keyspaces?: {
			[key: string]: {
				/** The VTTablet parameters for the keyspace */
				vttablet?: Array<Record<string, PlanetScaleJsonValue>> | null;
				/** The MySQL parameters for the keyspace */
				mysqld?: Array<Record<string, PlanetScaleJsonValue>> | null;
			};
		} | null;
	};
	'branches.create': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'branches.demoteBranch': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.disableSafeMigrations': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.enableSafeMigrations': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.getBranch': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.getBranchSchema': {
		data?: Array<{
			/** Name of the table */
			name?: string | null;
			/** Syntax highlighted HTML for the table's schema */
			html?: string | null;
			/** The table's schema */
			raw?: string | null;
		}> | null;
	};
	'branches.lintBranchSchema': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** Code representing the type of error */
			lint_error?: string | null;
			/** The subject for the errors */
			subject_type?: string | null;
			/** The keyspace of the schema with the error */
			keyspace_name?: string | null;
			/** The table with the error */
			table_name?: string | null;
			/** A description for the error that occurred */
			error_description?: string | null;
			/** A link to the documentation related to the error */
			docs_url?: string | null;
			/** The column in a table relevant to the error */
			column_name?: string | null;
			/** A list of invalid foreign key columns in a table */
			foreign_key_column_names?: Array<string> | null;
			/** A list of invalid auto-incremented columns */
			auto_increment_column_names?: Array<string> | null;
			/** The charset of the schema */
			charset_name?: string | null;
			/** The engine of the schema */
			engine_name?: string | null;
			/** The name of the vindex for the schema */
			vindex_name?: string | null;
			/** The path for an invalid JSON column */
			json_path?: string | null;
			/** The name of the invalid check constraint */
			check_constraint_name?: string | null;
			/** The name of the invalid enum value */
			enum_value?: string | null;
			/** The name of the invalid partitioning type */
			partitioning_type?: string | null;
			/** The name of the invalid partition in the schema */
			partition_name?: string | null;
		}> | null;
	};
	'branches.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the branch */
			id?: string | null;
			/** The name of the branch */
			name?: string | null;
			/** When the branch was created */
			created_at?: string | null;
			/** When the branch was last updated */
			updated_at?: string | null;
			/** When the branch was deleted */
			deleted_at?: string | null;
			/** When a user last marked a backup restore checklist as completed */
			restore_checklist_completed_at?: string | null;
			/** When the schema for the branch was last updated */
			schema_last_updated_at?: string | null;
			/** The kind of branch */
			kind?: string | null;
			/** The MySQL address for the branch */
			mysql_address?: string | null;
			/** The address of the MySQL provider for the branch */
			mysql_edge_address?: string | null;
			/** The current state of the branch */
			state?: string | null;
			/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
			direct_vtgate?: boolean | null;
			/** The size of the vtgate cluster for the branch */
			vtgate_size?: string | null;
			/** The public SKU representing the VTGate size */
			vtgate_name?: string | null;
			/** The number of vtgate instances in the branch */
			vtgate_count?: number | null;
			/** Whether VTGate autoscaling is enabled */
			vtgate_autoscaling?: boolean | null;
			/** The maximum number of VTGate instances when autoscaling is enabled */
			vtgate_max_count?: number | null;
			/** The target CPU utilization for VTGate autoscaling */
			vtgate_target_cpu_utilization?: number | null;
			/** The SKU representing the branch's cluster size */
			cluster_name?: string | null;
			/** IOPS for the cluster */
			cluster_iops?: number | null;
			/** Whether or not the branch is ready to serve queries */
			ready?: boolean | null;
			/** Whether or not the schema is ready for queries */
			schema_ready?: boolean | null;
			/** Whether or not this is a metal database */
			metal?: boolean | null;
			/** Whether or not the branch is a production branch */
			production?: boolean | null;
			/** Whether or not the branch has safe migrations enabled */
			safe_migrations?: boolean | null;
			/** Whether deletion protection is enabled for the branch */
			deletion_protected?: boolean | null;
			/** Whether or not the branch is sharded */
			sharded?: boolean | null;
			/** The number of shards in the branch */
			shard_count?: number | null;
			/** The number of keyspaces in the branch */
			keyspace_count?: number | null;
			/** Whether or not the branch has a stale schema */
			stale_schema?: boolean | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			restored_from_branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** True if private connections are enabled */
			private_edge_connectivity?: boolean | null;
			/** True if the branch has replica servers */
			has_replicas?: boolean | null;
			/** True if the branch has servers dedicated to read traffic */
			has_read_only_replicas?: boolean | null;
			/** Planetscale app URL for the branch */
			html_url?: string | null;
			/** Planetscale API URL for the branch */
			url?: string | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
			/** The name of the parent branch from which the branch was created */
			parent_branch?: string | null;
			/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
			encryption_key_id?: string | null;
			/** VTGate configuration options */
			vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
		}> | null;
	};
	'branches.promoteBranch': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.updateBranch': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'branches.updateBranchClusterConfig': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'branches.updateSafeMigrations': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'changeRequests.cancelChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'changeRequests.get': {
		/** The type of change request */
		type?: string | null;
		/** The ID of the change request */
		id?: string | null;
		/** The state of the change request */
		state?: string | null;
		/** Whether the change request can be deleted */
		can_delete?: boolean | null;
		/** The time the change request started */
		started_at?: string | null;
		/** The time the change request completed */
		completed_at?: string | null;
		/** The time the change request was created */
		created_at?: string | null;
		/** The time the change request was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The ID of the resource being changed */
		target_id?: string | null;
		/** The type of resource being changed */
		target_type?: string | null;
		/** The name of the resource being changed */
		target_name?: string | null;
		/** The name of the admin size SKU */
		admin_size?: string | null;
		/** The display name of the admin size SKU */
		admin_size_display_name?: string | null;
		/** The parameters requested for the target resource */
		parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The previous name of the admin size SKU */
		previous_admin_size?: string | null;
		/** The previous display name of the admin size SKU */
		previous_admin_size_display_name?: string | null;
		/** The target resource parameters before the change */
		previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
		/** The number of replicas */
		replicas?: number | null;
		/** The previous number of replicas */
		previous_replicas?: number | null;
		/** The SKU representing the external sidecar size */
		cluster_name?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** The SKU representing the previous external sidecar size */
		previous_cluster_name?: string | null;
		/** The previous display name of the cluster size SKU */
		previous_cluster_display_name?: string | null;
		/** The name of the router size SKU */
		router_size?: string | null;
		/** The display name of the router size SKU */
		router_size_display_name?: string | null;
		/** The number of replicas in each cell */
		replicas_per_cell?: number | null;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean | null;
		/** The maximum number of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number | null;
		/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
		target_cpu_utilization?: number | null;
		/** The previous name of the router size SKU */
		previous_router_size?: string | null;
		/** The previous display name of the router size SKU */
		previous_router_size_display_name?: string | null;
		/** The previous number of replicas in each cell */
		previous_replicas_per_cell?: number | null;
		/** The previous autoscaling state of the router */
		previous_autoscaling?: boolean | null;
		/** The previous maximum number of replicas in each cell */
		previous_max_replicas_per_cell?: number | null;
		/** The previous target average CPU utilization percentage */
		previous_target_cpu_utilization?: number | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The previous name of the configuration profile */
		previous_name?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** Whether the cluster size SKU uses metal instances */
		metal?: boolean | null;
		/** The display order of the cluster size SKU */
		cluster_rank?: number | null;
		/** The number of shards */
		shards?: number | null;
		/** The PostgreSQL image */
		postgres_image_version?: string | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The previous name of the cluster size SKU */
		previous_cluster_size?: string | null;
		/** Whether the previous cluster size SKU used metal instances */
		previous_metal?: boolean | null;
		/** The previous display order of the cluster size SKU */
		previous_cluster_rank?: number | null;
		/** The previous number of shards */
		previous_shards?: number | null;
		/** The previous PostgreSQL image */
		previous_postgres_image_version?: string | null;
		previous_storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The name of the bouncer size SKU */
		bouncer_size?: string | null;
		/** The display name of the bouncer size SKU */
		bouncer_size_display_name?: string | null;
		/** The display order of the bouncer size SKU */
		bouncer_rank?: number | null;
		/** The type of server the bouncer targets */
		target?: string | null;
		/** The previous name of the bouncer size SKU */
		previous_bouncer_size?: string | null;
		/** The previous display name of the bouncer size SKU */
		previous_bouncer_size_display_name?: string | null;
		/** The previous display order of the bouncer size SKU */
		previous_bouncer_rank?: number | null;
		/** The previous type of server the bouncer targets */
		previous_target?: string | null;
	};
	'changeRequests.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The type of change request */
			type?: string | null;
			/** The ID of the change request */
			id?: string | null;
			/** The state of the change request */
			state?: string | null;
			/** Whether the change request can be deleted */
			can_delete?: boolean | null;
			/** The time the change request started */
			started_at?: string | null;
			/** The time the change request completed */
			completed_at?: string | null;
			/** The time the change request was created */
			created_at?: string | null;
			/** The time the change request was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** The ID of the resource being changed */
			target_id?: string | null;
			/** The type of resource being changed */
			target_type?: string | null;
			/** The name of the resource being changed */
			target_name?: string | null;
			/** The name of the admin size SKU */
			admin_size?: string | null;
			/** The display name of the admin size SKU */
			admin_size_display_name?: string | null;
			/** The parameters requested for the target resource */
			parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The previous name of the admin size SKU */
			previous_admin_size?: string | null;
			/** The previous display name of the admin size SKU */
			previous_admin_size_display_name?: string | null;
			/** The target resource parameters before the change */
			previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The number of replicas */
			replicas?: number | null;
			/** The previous number of replicas */
			previous_replicas?: number | null;
			/** The SKU representing the external sidecar size */
			cluster_name?: string | null;
			/** The display name of the cluster size SKU */
			cluster_display_name?: string | null;
			/** The SKU representing the previous external sidecar size */
			previous_cluster_name?: string | null;
			/** The previous display name of the cluster size SKU */
			previous_cluster_display_name?: string | null;
			/** The name of the router size SKU */
			router_size?: string | null;
			/** The display name of the router size SKU */
			router_size_display_name?: string | null;
			/** The number of replicas in each cell */
			replicas_per_cell?: number | null;
			/** Whether the router scales horizontally within each cell */
			autoscaling?: boolean | null;
			/** The maximum number of replicas in each cell when autoscaling */
			max_replicas_per_cell?: number | null;
			/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
			target_cpu_utilization?: number | null;
			/** The previous name of the router size SKU */
			previous_router_size?: string | null;
			/** The previous display name of the router size SKU */
			previous_router_size_display_name?: string | null;
			/** The previous number of replicas in each cell */
			previous_replicas_per_cell?: number | null;
			/** The previous autoscaling state of the router */
			previous_autoscaling?: boolean | null;
			/** The previous maximum number of replicas in each cell */
			previous_max_replicas_per_cell?: number | null;
			/** The previous target average CPU utilization percentage */
			previous_target_cpu_utilization?: number | null;
			/** The name of the configuration profile */
			name?: string | null;
			/** The previous name of the configuration profile */
			previous_name?: string | null;
			/** The name of the cluster size SKU */
			cluster_size?: string | null;
			/** Whether the cluster size SKU uses metal instances */
			metal?: boolean | null;
			/** The display order of the cluster size SKU */
			cluster_rank?: number | null;
			/** The number of shards */
			shards?: number | null;
			/** The PostgreSQL image */
			postgres_image_version?: string | null;
			storage?: {
				/** The minimum storage size in bytes */
				minimum_storage_bytes?: number | null;
				/** The maximum storage size in bytes for autoscaling */
				maximum_storage_bytes?: number | null;
				/** Whether storage autoscaling is enabled */
				storage_autoscaling?: boolean | null;
				/** The storage IOPS */
				storage_iops?: number | null;
				/** The storage throughput in MiB/s */
				storage_throughput_mibs?: number | null;
			} | null;
			/** The previous name of the cluster size SKU */
			previous_cluster_size?: string | null;
			/** Whether the previous cluster size SKU used metal instances */
			previous_metal?: boolean | null;
			/** The previous display order of the cluster size SKU */
			previous_cluster_rank?: number | null;
			/** The previous number of shards */
			previous_shards?: number | null;
			/** The previous PostgreSQL image */
			previous_postgres_image_version?: string | null;
			previous_storage?: {
				/** The minimum storage size in bytes */
				minimum_storage_bytes?: number | null;
				/** The maximum storage size in bytes for autoscaling */
				maximum_storage_bytes?: number | null;
				/** Whether storage autoscaling is enabled */
				storage_autoscaling?: boolean | null;
				/** The storage IOPS */
				storage_iops?: number | null;
				/** The storage throughput in MiB/s */
				storage_throughput_mibs?: number | null;
			} | null;
			/** The name of the bouncer size SKU */
			bouncer_size?: string | null;
			/** The display name of the bouncer size SKU */
			bouncer_size_display_name?: string | null;
			/** The display order of the bouncer size SKU */
			bouncer_rank?: number | null;
			/** The type of server the bouncer targets */
			target?: string | null;
			/** The previous name of the bouncer size SKU */
			previous_bouncer_size?: string | null;
			/** The previous display name of the bouncer size SKU */
			previous_bouncer_size_display_name?: string | null;
			/** The previous display order of the bouncer size SKU */
			previous_bouncer_rank?: number | null;
			/** The previous type of server the bouncer targets */
			previous_target?: string | null;
		}> | null;
	};
	'clusterExtensions.list': Array<{
		/** The name of the extension */
		name?: string | null;
		/** Whether the extension can be enabled or disabled by the cluster */
		can_enable?: boolean | null;
		/** The description of the extension */
		description?: string | null;
		/** Whether the extension is enabled by the cluster */
		enabled?: boolean | null;
		/** The internal state of the extension */
		internal?: boolean | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
		/** The update required before the extension can be used */
		requires_update?: string | null;
		/** The URL of the extension */
		url?: string | null;
	}>;
	'clusterParameters.list': Array<{
		/** The ID of the parameter */
		id?: string | null;
		/** The name of the parameter */
		name?: string | null;
		/** The display name of the parameter */
		display_name?: string | null;
		/** The namespace of the parameter */
		namespace?: string | null;
		/** Whether the parameter is advanced */
		advanced?: boolean | null;
		/** Whether the parameter is internal and cannot be changed */
		internal?: boolean | null;
		/** The category of the parameter */
		category?: string | null;
		/** The description of the parameter */
		description?: string | null;
		/** The type of the parameter */
		parameter_type?: string | null;
		/** The default value of the parameter */
		default_value?: string | null;
		/** Whether the parameter is disabled */
		disabled?: boolean | null;
		/** The update required before the parameter can be configured */
		requires_update?: string | null;
		/** The configured value of the parameter */
		value?: string | null;
		/** Whether the parameter is required */
		required?: boolean | null;
		/** When the parameter was created */
		created_at?: string | null;
		/** When the parameter was last updated */
		updated_at?: string | null;
		/** Whether processes require a server restart after the parameter changes */
		restart?: boolean | null;
		/** The maximum value of the parameter, e.g. `800` or `1h` */
		max?: string | null;
		/** The minimum value of the parameter, e.g. `0` or `1ms` */
		min?: string | null;
		/** Options, including disabled ones, for the parameter value. Null means unset */
		options?: Array<string> | null;
		/** The units of the parameter value */
		units?: Array<string> | null;
		/** The URL of the parameter */
		url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	}>;
	'dataTopology.get': {
		/** The data topology for the branch */
		data_topology?: Record<string, PlanetScaleJsonValue> | null;
		/** When the data topology was last synced */
		synced_at?: string | null;
	};
	'dataTopology.update': {
		/** The data topology for the branch */
		data_topology?: Record<string, PlanetScaleJsonValue> | null;
		/** When the data topology was last synced */
		synced_at?: string | null;
	};
	'databasePostgresIpRestrictions.create': {
		/** The ID of the IP allowlist entry */
		id?: string | null;
		/** The schema name to restrict access to (optional) */
		schema?: string | null;
		/** The role to restrict access to (optional) */
		role?: string | null;
		/** List of IPv4 CIDR ranges (maximum 1500 entries) */
		cidrs?: Array<string> | null;
		/** An optional description for the IP restriction rule */
		description?: string | null;
		/** When the entry was created */
		created_at?: string | null;
		/** When the entry was updated */
		updated_at?: string | null;
		/** When the entry was deleted */
		deleted_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'databasePostgresIpRestrictions.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'databasePostgresIpRestrictions.get': {
		/** The ID of the IP allowlist entry */
		id?: string | null;
		/** The schema name to restrict access to (optional) */
		schema?: string | null;
		/** The role to restrict access to (optional) */
		role?: string | null;
		/** List of IPv4 CIDR ranges (maximum 1500 entries) */
		cidrs?: Array<string> | null;
		/** An optional description for the IP restriction rule */
		description?: string | null;
		/** When the entry was created */
		created_at?: string | null;
		/** When the entry was updated */
		updated_at?: string | null;
		/** When the entry was deleted */
		deleted_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'databasePostgresIpRestrictions.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the IP allowlist entry */
			id?: string | null;
			/** The schema name to restrict access to (optional) */
			schema?: string | null;
			/** The role to restrict access to (optional) */
			role?: string | null;
			/** List of IPv4 CIDR ranges (maximum 1500 entries) */
			cidrs?: Array<string> | null;
			/** An optional description for the IP restriction rule */
			description?: string | null;
			/** When the entry was created */
			created_at?: string | null;
			/** When the entry was updated */
			updated_at?: string | null;
			/** When the entry was deleted */
			deleted_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'databasePostgresIpRestrictions.update': {
		/** The ID of the IP allowlist entry */
		id?: string | null;
		/** The schema name to restrict access to (optional) */
		schema?: string | null;
		/** The role to restrict access to (optional) */
		role?: string | null;
		/** List of IPv4 CIDR ranges (maximum 1500 entries) */
		cidrs?: Array<string> | null;
		/** An optional description for the IP restriction rule */
		description?: string | null;
		/** When the entry was created */
		created_at?: string | null;
		/** When the entry was updated */
		updated_at?: string | null;
		/** When the entry was deleted */
		deleted_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'databaseSleeps.sleepDatabase': {
		/** The ID of the database */
		id?: string | null;
		/** The URL to the database API endpoint */
		url?: string | null;
		/** The URL to retrieve this database's branches via the API */
		branches_url?: string | null;
		/** The total number of database branches */
		branches_count?: number | null;
		/** The total number of schema recommendations */
		open_schema_recommendations_count?: number | null;
		/** The total number of database development branches */
		development_branches_count?: number | null;
		/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
		development_branches_limit?: number | null;
		/** The total number of database production branches */
		production_branches_count?: number | null;
		/** The total number of ongoing issues within a database */
		issues_count?: number | null;
		/** If the database requires multiple admins for deletion */
		multiple_admins_required_for_deletion?: boolean | null;
		/** If the database is ready to be used */
		ready?: boolean | null;
		/** If the database has reached its backup restored branch limit */
		at_backup_restore_branches_limit?: boolean | null;
		/** If the database has reached its development branch limit */
		at_development_branch_usage_limit?: boolean | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The URL to see this database's branches in the web UI */
		html_url?: string | null;
		/** Name of the database */
		name?: string | null;
		/** State of the database */
		state?: string | null;
		/** If the database is sharded */
		sharded?: boolean | null;
		/** Number of shards in the default branch */
		default_branch_shard_count?: number | null;
		/** Number of read only regions in the default branch */
		default_branch_read_only_regions_count?: number | null;
		/** Number of tables in the default branch schema */
		default_branch_table_count?: number | null;
		/** The default branch for the database */
		default_branch?: string | null;
		/** Whether an approval is required to deploy schema changes to this database */
		require_approval_for_deploy?: boolean | null;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean | null;
		/** True if a branch is currently resizing */
		resizing?: boolean | null;
		/** True if a branch has a queued resize request */
		resize_queued?: boolean | null;
		/** True if a config change is in progress */
		config_changing?: boolean | null;
		/** True if a config change is queued for maintenance window */
		config_change_queued?: boolean | null;
		/** Whether seeding branches with data is enabled for all branches */
		allow_data_branching?: boolean | null;
		/** Whether foreign key constraints are enabled */
		foreign_keys_enabled?: boolean | null;
		/** Whether to automatically manage Rails migrations during deploy requests. */
		automatic_migrations?: boolean | null;
		/** Whether to restrict branch creation to one region */
		restrict_branch_region?: boolean | null;
		/** Whether deploy requests default to instant deploy when it is available */
		prefer_instant?: boolean | null;
		/** Whether raw SQL queries are collected */
		insights_raw_queries?: boolean | null;
		/** The database plan */
		plan?: string | null;
		/** True if query insights is enabled for the database */
		insights_enabled?: boolean | null;
		/** Whether web console is enabled for production branches */
		production_branch_web_console?: boolean | null;
		/** Table name to use for copying schema migration data. */
		migration_table_name?: string | null;
		/** Framework used for applying migrations. */
		migration_framework?: string | null;
		/** When the database was created */
		created_at?: string | null;
		/** When the database was last updated */
		updated_at?: string | null;
		/** When the default branch schema was last changed. */
		schema_last_updated_at?: string | null;
		/** The kind of database */
		kind?: string | null;
		/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
	};
	'databaseSleeps.wakeDatabase': {
		/** The ID of the database */
		id?: string | null;
		/** The URL to the database API endpoint */
		url?: string | null;
		/** The URL to retrieve this database's branches via the API */
		branches_url?: string | null;
		/** The total number of database branches */
		branches_count?: number | null;
		/** The total number of schema recommendations */
		open_schema_recommendations_count?: number | null;
		/** The total number of database development branches */
		development_branches_count?: number | null;
		/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
		development_branches_limit?: number | null;
		/** The total number of database production branches */
		production_branches_count?: number | null;
		/** The total number of ongoing issues within a database */
		issues_count?: number | null;
		/** If the database requires multiple admins for deletion */
		multiple_admins_required_for_deletion?: boolean | null;
		/** If the database is ready to be used */
		ready?: boolean | null;
		/** If the database has reached its backup restored branch limit */
		at_backup_restore_branches_limit?: boolean | null;
		/** If the database has reached its development branch limit */
		at_development_branch_usage_limit?: boolean | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The URL to see this database's branches in the web UI */
		html_url?: string | null;
		/** Name of the database */
		name?: string | null;
		/** State of the database */
		state?: string | null;
		/** If the database is sharded */
		sharded?: boolean | null;
		/** Number of shards in the default branch */
		default_branch_shard_count?: number | null;
		/** Number of read only regions in the default branch */
		default_branch_read_only_regions_count?: number | null;
		/** Number of tables in the default branch schema */
		default_branch_table_count?: number | null;
		/** The default branch for the database */
		default_branch?: string | null;
		/** Whether an approval is required to deploy schema changes to this database */
		require_approval_for_deploy?: boolean | null;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean | null;
		/** True if a branch is currently resizing */
		resizing?: boolean | null;
		/** True if a branch has a queued resize request */
		resize_queued?: boolean | null;
		/** True if a config change is in progress */
		config_changing?: boolean | null;
		/** True if a config change is queued for maintenance window */
		config_change_queued?: boolean | null;
		/** Whether seeding branches with data is enabled for all branches */
		allow_data_branching?: boolean | null;
		/** Whether foreign key constraints are enabled */
		foreign_keys_enabled?: boolean | null;
		/** Whether to automatically manage Rails migrations during deploy requests. */
		automatic_migrations?: boolean | null;
		/** Whether to restrict branch creation to one region */
		restrict_branch_region?: boolean | null;
		/** Whether deploy requests default to instant deploy when it is available */
		prefer_instant?: boolean | null;
		/** Whether raw SQL queries are collected */
		insights_raw_queries?: boolean | null;
		/** The database plan */
		plan?: string | null;
		/** True if query insights is enabled for the database */
		insights_enabled?: boolean | null;
		/** Whether web console is enabled for production branches */
		production_branch_web_console?: boolean | null;
		/** Table name to use for copying schema migration data. */
		migration_table_name?: string | null;
		/** Framework used for applying migrations. */
		migration_framework?: string | null;
		/** When the database was created */
		created_at?: string | null;
		/** When the database was last updated */
		updated_at?: string | null;
		/** When the default branch schema was last changed. */
		schema_last_updated_at?: string | null;
		/** The kind of database */
		kind?: string | null;
		/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
	};
	'databases.create': {
		/** The ID of the database */
		id?: string | null;
		/** The URL to the database API endpoint */
		url?: string | null;
		/** The URL to retrieve this database's branches via the API */
		branches_url?: string | null;
		/** The total number of database branches */
		branches_count?: number | null;
		/** The total number of schema recommendations */
		open_schema_recommendations_count?: number | null;
		/** The total number of database development branches */
		development_branches_count?: number | null;
		/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
		development_branches_limit?: number | null;
		/** The total number of database production branches */
		production_branches_count?: number | null;
		/** The total number of ongoing issues within a database */
		issues_count?: number | null;
		/** If the database requires multiple admins for deletion */
		multiple_admins_required_for_deletion?: boolean | null;
		/** If the database is ready to be used */
		ready?: boolean | null;
		/** If the database has reached its backup restored branch limit */
		at_backup_restore_branches_limit?: boolean | null;
		/** If the database has reached its development branch limit */
		at_development_branch_usage_limit?: boolean | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The URL to see this database's branches in the web UI */
		html_url?: string | null;
		/** Name of the database */
		name?: string | null;
		/** State of the database */
		state?: string | null;
		/** If the database is sharded */
		sharded?: boolean | null;
		/** Number of shards in the default branch */
		default_branch_shard_count?: number | null;
		/** Number of read only regions in the default branch */
		default_branch_read_only_regions_count?: number | null;
		/** Number of tables in the default branch schema */
		default_branch_table_count?: number | null;
		/** The default branch for the database */
		default_branch?: string | null;
		/** Whether an approval is required to deploy schema changes to this database */
		require_approval_for_deploy?: boolean | null;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean | null;
		/** True if a branch is currently resizing */
		resizing?: boolean | null;
		/** True if a branch has a queued resize request */
		resize_queued?: boolean | null;
		/** True if a config change is in progress */
		config_changing?: boolean | null;
		/** True if a config change is queued for maintenance window */
		config_change_queued?: boolean | null;
		/** Whether seeding branches with data is enabled for all branches */
		allow_data_branching?: boolean | null;
		/** Whether foreign key constraints are enabled */
		foreign_keys_enabled?: boolean | null;
		/** Whether to automatically manage Rails migrations during deploy requests. */
		automatic_migrations?: boolean | null;
		/** Whether to restrict branch creation to one region */
		restrict_branch_region?: boolean | null;
		/** Whether deploy requests default to instant deploy when it is available */
		prefer_instant?: boolean | null;
		/** Whether raw SQL queries are collected */
		insights_raw_queries?: boolean | null;
		/** The database plan */
		plan?: string | null;
		/** True if query insights is enabled for the database */
		insights_enabled?: boolean | null;
		/** Whether web console is enabled for production branches */
		production_branch_web_console?: boolean | null;
		/** Table name to use for copying schema migration data. */
		migration_table_name?: string | null;
		/** Framework used for applying migrations. */
		migration_framework?: string | null;
		/** When the database was created */
		created_at?: string | null;
		/** When the database was last updated */
		updated_at?: string | null;
		/** When the default branch schema was last changed. */
		schema_last_updated_at?: string | null;
		/** The kind of database */
		kind?: string | null;
		/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
	};
	'databases.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'databases.get': {
		/** The ID of the database */
		id?: string | null;
		/** The URL to the database API endpoint */
		url?: string | null;
		/** The URL to retrieve this database's branches via the API */
		branches_url?: string | null;
		/** The total number of database branches */
		branches_count?: number | null;
		/** The total number of schema recommendations */
		open_schema_recommendations_count?: number | null;
		/** The total number of database development branches */
		development_branches_count?: number | null;
		/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
		development_branches_limit?: number | null;
		/** The total number of database production branches */
		production_branches_count?: number | null;
		/** The total number of ongoing issues within a database */
		issues_count?: number | null;
		/** If the database requires multiple admins for deletion */
		multiple_admins_required_for_deletion?: boolean | null;
		/** If the database is ready to be used */
		ready?: boolean | null;
		/** If the database has reached its backup restored branch limit */
		at_backup_restore_branches_limit?: boolean | null;
		/** If the database has reached its development branch limit */
		at_development_branch_usage_limit?: boolean | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The URL to see this database's branches in the web UI */
		html_url?: string | null;
		/** Name of the database */
		name?: string | null;
		/** State of the database */
		state?: string | null;
		/** If the database is sharded */
		sharded?: boolean | null;
		/** Number of shards in the default branch */
		default_branch_shard_count?: number | null;
		/** Number of read only regions in the default branch */
		default_branch_read_only_regions_count?: number | null;
		/** Number of tables in the default branch schema */
		default_branch_table_count?: number | null;
		/** The default branch for the database */
		default_branch?: string | null;
		/** Whether an approval is required to deploy schema changes to this database */
		require_approval_for_deploy?: boolean | null;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean | null;
		/** True if a branch is currently resizing */
		resizing?: boolean | null;
		/** True if a branch has a queued resize request */
		resize_queued?: boolean | null;
		/** True if a config change is in progress */
		config_changing?: boolean | null;
		/** True if a config change is queued for maintenance window */
		config_change_queued?: boolean | null;
		/** Whether seeding branches with data is enabled for all branches */
		allow_data_branching?: boolean | null;
		/** Whether foreign key constraints are enabled */
		foreign_keys_enabled?: boolean | null;
		/** Whether to automatically manage Rails migrations during deploy requests. */
		automatic_migrations?: boolean | null;
		/** Whether to restrict branch creation to one region */
		restrict_branch_region?: boolean | null;
		/** Whether deploy requests default to instant deploy when it is available */
		prefer_instant?: boolean | null;
		/** Whether raw SQL queries are collected */
		insights_raw_queries?: boolean | null;
		/** The database plan */
		plan?: string | null;
		/** True if query insights is enabled for the database */
		insights_enabled?: boolean | null;
		/** Whether web console is enabled for production branches */
		production_branch_web_console?: boolean | null;
		/** Table name to use for copying schema migration data. */
		migration_table_name?: string | null;
		/** Framework used for applying migrations. */
		migration_framework?: string | null;
		/** When the database was created */
		created_at?: string | null;
		/** When the database was last updated */
		updated_at?: string | null;
		/** When the default branch schema was last changed. */
		schema_last_updated_at?: string | null;
		/** The kind of database */
		kind?: string | null;
		/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
	};
	'databases.getDatabaseThrottler': {
		/** Keyspaces that are eligible for throttler configuration in the configurable resource (database or deploy request) */
		keyspaces?: Array<string> | null;
		configurable?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		configurations?: Array<{
			/** Name of keyspace this throttler ratio applies to */
			keyspace_name?: string | null;
			/** A throttler ratio between 0 and 95 that applies to migrations in this specific keyspace */
			ratio?: number | null;
		}> | null;
	};
	'databases.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
			/** The total number of database branches */
			branches_count?: number | null;
			/** The total number of schema recommendations */
			open_schema_recommendations_count?: number | null;
			/** The total number of database development branches */
			development_branches_count?: number | null;
			/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
			development_branches_limit?: number | null;
			/** The total number of database production branches */
			production_branches_count?: number | null;
			/** The total number of ongoing issues within a database */
			issues_count?: number | null;
			/** If the database requires multiple admins for deletion */
			multiple_admins_required_for_deletion?: boolean | null;
			/** If the database is ready to be used */
			ready?: boolean | null;
			/** If the database has reached its backup restored branch limit */
			at_backup_restore_branches_limit?: boolean | null;
			/** If the database has reached its development branch limit */
			at_development_branch_usage_limit?: boolean | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
			/** The URL to see this database's branches in the web UI */
			html_url?: string | null;
			/** Name of the database */
			name?: string | null;
			/** State of the database */
			state?: string | null;
			/** If the database is sharded */
			sharded?: boolean | null;
			/** Number of shards in the default branch */
			default_branch_shard_count?: number | null;
			/** Number of read only regions in the default branch */
			default_branch_read_only_regions_count?: number | null;
			/** Number of tables in the default branch schema */
			default_branch_table_count?: number | null;
			/** The default branch for the database */
			default_branch?: string | null;
			/** Whether an approval is required to deploy schema changes to this database */
			require_approval_for_deploy?: boolean | null;
			/** Whether deletion protection is enabled for the database */
			deletion_protected?: boolean | null;
			/** True if a branch is currently resizing */
			resizing?: boolean | null;
			/** True if a branch has a queued resize request */
			resize_queued?: boolean | null;
			/** True if a config change is in progress */
			config_changing?: boolean | null;
			/** True if a config change is queued for maintenance window */
			config_change_queued?: boolean | null;
			/** Whether seeding branches with data is enabled for all branches */
			allow_data_branching?: boolean | null;
			/** Whether foreign key constraints are enabled */
			foreign_keys_enabled?: boolean | null;
			/** Whether to automatically manage Rails migrations during deploy requests. */
			automatic_migrations?: boolean | null;
			/** Whether to restrict branch creation to one region */
			restrict_branch_region?: boolean | null;
			/** Whether deploy requests default to instant deploy when it is available */
			prefer_instant?: boolean | null;
			/** Whether raw SQL queries are collected */
			insights_raw_queries?: boolean | null;
			/** The database plan */
			plan?: string | null;
			/** True if query insights is enabled for the database */
			insights_enabled?: boolean | null;
			/** Whether web console is enabled for production branches */
			production_branch_web_console?: boolean | null;
			/** Table name to use for copying schema migration data. */
			migration_table_name?: string | null;
			/** Framework used for applying migrations. */
			migration_framework?: string | null;
			/** When the database was created */
			created_at?: string | null;
			/** When the database was last updated */
			updated_at?: string | null;
			/** When the default branch schema was last changed. */
			schema_last_updated_at?: string | null;
			/** The kind of database */
			kind?: string | null;
			/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
			encryption_key_id?: string | null;
		}> | null;
	};
	'databases.listDatabaseRegions': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		}> | null;
	};
	'databases.listReadOnlyRegions': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the read-only region */
			id?: string | null;
			/** The name of the read-only region */
			display_name?: string | null;
			/** When the read-only region was created */
			created_at?: string | null;
			/** When the read-only region was last updated */
			updated_at?: string | null;
			/** When the read-only region was ready to serve queries */
			ready_at?: string | null;
			/** Whether or not the read-only region is ready to serve queries */
			ready?: boolean | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
		}> | null;
	};
	'databases.updateDatabaseSettings': {
		/** The ID of the database */
		id?: string | null;
		/** The URL to the database API endpoint */
		url?: string | null;
		/** The URL to retrieve this database's branches via the API */
		branches_url?: string | null;
		/** The total number of database branches */
		branches_count?: number | null;
		/** The total number of schema recommendations */
		open_schema_recommendations_count?: number | null;
		/** The total number of database development branches */
		development_branches_count?: number | null;
		/** The current maximum number of development branches. Change it with development_branches_limit on the database PATCH endpoint, up to 5000. */
		development_branches_limit?: number | null;
		/** The total number of database production branches */
		production_branches_count?: number | null;
		/** The total number of ongoing issues within a database */
		issues_count?: number | null;
		/** If the database requires multiple admins for deletion */
		multiple_admins_required_for_deletion?: boolean | null;
		/** If the database is ready to be used */
		ready?: boolean | null;
		/** If the database has reached its backup restored branch limit */
		at_backup_restore_branches_limit?: boolean | null;
		/** If the database has reached its development branch limit */
		at_development_branch_usage_limit?: boolean | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The URL to see this database's branches in the web UI */
		html_url?: string | null;
		/** Name of the database */
		name?: string | null;
		/** State of the database */
		state?: string | null;
		/** If the database is sharded */
		sharded?: boolean | null;
		/** Number of shards in the default branch */
		default_branch_shard_count?: number | null;
		/** Number of read only regions in the default branch */
		default_branch_read_only_regions_count?: number | null;
		/** Number of tables in the default branch schema */
		default_branch_table_count?: number | null;
		/** The default branch for the database */
		default_branch?: string | null;
		/** Whether an approval is required to deploy schema changes to this database */
		require_approval_for_deploy?: boolean | null;
		/** Whether deletion protection is enabled for the database */
		deletion_protected?: boolean | null;
		/** True if a branch is currently resizing */
		resizing?: boolean | null;
		/** True if a branch has a queued resize request */
		resize_queued?: boolean | null;
		/** True if a config change is in progress */
		config_changing?: boolean | null;
		/** True if a config change is queued for maintenance window */
		config_change_queued?: boolean | null;
		/** Whether seeding branches with data is enabled for all branches */
		allow_data_branching?: boolean | null;
		/** Whether foreign key constraints are enabled */
		foreign_keys_enabled?: boolean | null;
		/** Whether to automatically manage Rails migrations during deploy requests. */
		automatic_migrations?: boolean | null;
		/** Whether to restrict branch creation to one region */
		restrict_branch_region?: boolean | null;
		/** Whether deploy requests default to instant deploy when it is available */
		prefer_instant?: boolean | null;
		/** Whether raw SQL queries are collected */
		insights_raw_queries?: boolean | null;
		/** The database plan */
		plan?: string | null;
		/** True if query insights is enabled for the database */
		insights_enabled?: boolean | null;
		/** Whether web console is enabled for production branches */
		production_branch_web_console?: boolean | null;
		/** Table name to use for copying schema migration data. */
		migration_table_name?: string | null;
		/** Framework used for applying migrations. */
		migration_framework?: string | null;
		/** When the database was created */
		created_at?: string | null;
		/** When the database was last updated */
		updated_at?: string | null;
		/** When the default branch schema was last changed. */
		schema_last_updated_at?: string | null;
		/** The kind of database */
		kind?: string | null;
		/** Beta: the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
	};
	'databases.updateDatabaseThrottler': {
		/** Keyspaces that are eligible for throttler configuration in the configurable resource (database or deploy request) */
		keyspaces?: Array<string> | null;
		configurable?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		configurations?: Array<{
			/** Name of keyspace this throttler ratio applies to */
			keyspace_name?: string | null;
			/** A throttler ratio between 0 and 95 that applies to migrations in this specific keyspace */
			ratio?: number | null;
		}> | null;
	};
	'dedicatedReadReplicas.create': {
		/** The ID of the dedicated read replica */
		id?: string | null;
		/** The name of the dedicated read replica */
		name?: string | null;
		/** The state of the dedicated read replica: pending, ready, or deleting */
		state?: string | null;
		/** The number of instances serving reads in this dedicated read replica */
		replicas?: number | null;
		/** The SKU representing the cluster size of the dedicated read replica */
		cluster_name?: string | null;
		/** The SKU representing the cluster size of the dedicated read replica, for display */
		cluster_display_name?: string | null;
		/** The database connection host for the dedicated read replica */
		access_host_url?: string | null;
		/** The private database connection host for the dedicated read replica */
		private_access_host_url?: string | null;
		/** The service name to set up private connectivity for the dedicated read replica */
		private_connection_service_name?: string | null;
		/** The minimum storage size in bytes */
		minimum_storage_bytes?: number | null;
		/** The maximum storage size in bytes */
		maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling is enabled */
		storage_autoscaling?: boolean | null;
		/** The storage type */
		storage_type?: string | null;
		/** The storage IOPS */
		storage_iops?: number | null;
		/** The storage throughput in MiB/s */
		storage_throughput_mibs?: number | null;
		/** When volume modifications will be allowed again */
		volume_modifications_blocked_until?: string | null;
		/** When the dedicated read replica was created */
		created_at?: string | null;
		/** When the dedicated read replica was last updated */
		updated_at?: string | null;
		/** When the dedicated read replica was ready to serve queries */
		ready_at?: string | null;
		/** Whether or not the dedicated read replica is ready to serve queries */
		ready?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'dedicatedReadReplicas.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'dedicatedReadReplicas.detachDedicatedReadReplica': {
		/** The ID of the branch */
		id?: string | null;
		/** The name of the branch */
		name?: string | null;
		/** When the branch was created */
		created_at?: string | null;
		/** When the branch was last updated */
		updated_at?: string | null;
		/** When the branch was deleted */
		deleted_at?: string | null;
		/** When a user last marked a backup restore checklist as completed */
		restore_checklist_completed_at?: string | null;
		/** When the schema for the branch was last updated */
		schema_last_updated_at?: string | null;
		/** The kind of branch */
		kind?: string | null;
		/** The MySQL address for the branch */
		mysql_address?: string | null;
		/** The address of the MySQL provider for the branch */
		mysql_edge_address?: string | null;
		/** The current state of the branch */
		state?: string | null;
		/** True if the branch allows passwords to connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The size of the vtgate cluster for the branch */
		vtgate_size?: string | null;
		/** The public SKU representing the VTGate size */
		vtgate_name?: string | null;
		/** The number of vtgate instances in the branch */
		vtgate_count?: number | null;
		/** Whether VTGate autoscaling is enabled */
		vtgate_autoscaling?: boolean | null;
		/** The maximum number of VTGate instances when autoscaling is enabled */
		vtgate_max_count?: number | null;
		/** The target CPU utilization for VTGate autoscaling */
		vtgate_target_cpu_utilization?: number | null;
		/** The SKU representing the branch's cluster size */
		cluster_name?: string | null;
		/** IOPS for the cluster */
		cluster_iops?: number | null;
		/** Whether or not the branch is ready to serve queries */
		ready?: boolean | null;
		/** Whether or not the schema is ready for queries */
		schema_ready?: boolean | null;
		/** Whether or not this is a metal database */
		metal?: boolean | null;
		/** Whether or not the branch is a production branch */
		production?: boolean | null;
		/** Whether or not the branch has safe migrations enabled */
		safe_migrations?: boolean | null;
		/** Whether deletion protection is enabled for the branch */
		deletion_protected?: boolean | null;
		/** Whether or not the branch is sharded */
		sharded?: boolean | null;
		/** The number of shards in the branch */
		shard_count?: number | null;
		/** The number of keyspaces in the branch */
		keyspace_count?: number | null;
		/** Whether or not the branch has a stale schema */
		stale_schema?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		restored_from_branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** True if private connections are enabled */
		private_edge_connectivity?: boolean | null;
		/** True if the branch has replica servers */
		has_replicas?: boolean | null;
		/** True if the branch has servers dedicated to read traffic */
		has_read_only_replicas?: boolean | null;
		/** Planetscale app URL for the branch */
		html_url?: string | null;
		/** Planetscale API URL for the branch */
		url?: string | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The name of the parent branch from which the branch was created */
		parent_branch?: string | null;
		/** Beta: for PostgreSQL branches, the ARN of the multi-region KMS key that encrypts the database's backups and EBS volumes (on Metal, backups only) */
		encryption_key_id?: string | null;
		/** VTGate configuration options */
		vtgate_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'dedicatedReadReplicas.get': {
		/** The ID of the dedicated read replica */
		id?: string | null;
		/** The name of the dedicated read replica */
		name?: string | null;
		/** The state of the dedicated read replica: pending, ready, or deleting */
		state?: string | null;
		/** The number of instances serving reads in this dedicated read replica */
		replicas?: number | null;
		/** The SKU representing the cluster size of the dedicated read replica */
		cluster_name?: string | null;
		/** The SKU representing the cluster size of the dedicated read replica, for display */
		cluster_display_name?: string | null;
		/** The database connection host for the dedicated read replica */
		access_host_url?: string | null;
		/** The private database connection host for the dedicated read replica */
		private_access_host_url?: string | null;
		/** The service name to set up private connectivity for the dedicated read replica */
		private_connection_service_name?: string | null;
		/** The minimum storage size in bytes */
		minimum_storage_bytes?: number | null;
		/** The maximum storage size in bytes */
		maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling is enabled */
		storage_autoscaling?: boolean | null;
		/** The storage type */
		storage_type?: string | null;
		/** The storage IOPS */
		storage_iops?: number | null;
		/** The storage throughput in MiB/s */
		storage_throughput_mibs?: number | null;
		/** When volume modifications will be allowed again */
		volume_modifications_blocked_until?: string | null;
		/** When the dedicated read replica was created */
		created_at?: string | null;
		/** When the dedicated read replica was last updated */
		updated_at?: string | null;
		/** When the dedicated read replica was ready to serve queries */
		ready_at?: string | null;
		/** Whether or not the dedicated read replica is ready to serve queries */
		ready?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'dedicatedReadReplicas.list': Array<{
		/** The ID of the dedicated read replica */
		id?: string | null;
		/** The name of the dedicated read replica */
		name?: string | null;
		/** The state of the dedicated read replica: pending, ready, or deleting */
		state?: string | null;
		/** The number of instances serving reads in this dedicated read replica */
		replicas?: number | null;
		/** The SKU representing the cluster size of the dedicated read replica */
		cluster_name?: string | null;
		/** The SKU representing the cluster size of the dedicated read replica, for display */
		cluster_display_name?: string | null;
		/** The database connection host for the dedicated read replica */
		access_host_url?: string | null;
		/** The private database connection host for the dedicated read replica */
		private_access_host_url?: string | null;
		/** The service name to set up private connectivity for the dedicated read replica */
		private_connection_service_name?: string | null;
		/** The minimum storage size in bytes */
		minimum_storage_bytes?: number | null;
		/** The maximum storage size in bytes */
		maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling is enabled */
		storage_autoscaling?: boolean | null;
		/** The storage type */
		storage_type?: string | null;
		/** The storage IOPS */
		storage_iops?: number | null;
		/** The storage throughput in MiB/s */
		storage_throughput_mibs?: number | null;
		/** When volume modifications will be allowed again */
		volume_modifications_blocked_until?: string | null;
		/** When the dedicated read replica was created */
		created_at?: string | null;
		/** When the dedicated read replica was last updated */
		updated_at?: string | null;
		/** When the dedicated read replica was ready to serve queries */
		ready_at?: string | null;
		/** Whether or not the dedicated read replica is ready to serve queries */
		ready?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	}>;
	'dedicatedReadReplicas.update': {
		/** The ID of the dedicated read replica */
		id?: string | null;
		/** The name of the dedicated read replica */
		name?: string | null;
		/** The state of the dedicated read replica: pending, ready, or deleting */
		state?: string | null;
		/** The number of instances serving reads in this dedicated read replica */
		replicas?: number | null;
		/** The SKU representing the cluster size of the dedicated read replica */
		cluster_name?: string | null;
		/** The SKU representing the cluster size of the dedicated read replica, for display */
		cluster_display_name?: string | null;
		/** The database connection host for the dedicated read replica */
		access_host_url?: string | null;
		/** The private database connection host for the dedicated read replica */
		private_access_host_url?: string | null;
		/** The service name to set up private connectivity for the dedicated read replica */
		private_connection_service_name?: string | null;
		/** The minimum storage size in bytes */
		minimum_storage_bytes?: number | null;
		/** The maximum storage size in bytes */
		maximum_storage_bytes?: number | null;
		/** Whether storage autoscaling is enabled */
		storage_autoscaling?: boolean | null;
		/** The storage type */
		storage_type?: string | null;
		/** The storage IOPS */
		storage_iops?: number | null;
		/** The storage throughput in MiB/s */
		storage_throughput_mibs?: number | null;
		/** When volume modifications will be allowed again */
		volume_modifications_blocked_until?: string | null;
		/** When the dedicated read replica was created */
		created_at?: string | null;
		/** When the dedicated read replica was last updated */
		updated_at?: string | null;
		/** When the dedicated read replica was ready to serve queries */
		ready_at?: string | null;
		/** Whether or not the dedicated read replica is ready to serve queries */
		ready?: boolean | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'deployRequests.cancelDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.checkDeployRequestStorage': {
		/** Whether the cluster has enough storage to safely deploy */
		enough_storage?: boolean | null;
		/** Whether the target branch cluster can be upgraded for more storage */
		upgradeable?: boolean | null;
		/** Total estimated bytes of additional storage needed for the deployment */
		storage_bytes_needed?: number | null;
		/** Per-keyspace and per-shard storage report. Keys are keyspace names. */
		storage_report?: {
			[key: string]: {
				[key: string]: {
					/** Current storage used in bytes */
					used?: number | null;
					/** Total storage capacity in bytes */
					capacity?: number | null;
					/** Remaining storage available in bytes */
					remaining?: number | null;
					/** Percentage of storage capacity currently used */
					percentage_used?: number | null;
					/** Estimated additional storage needed for this deployment in bytes */
					storage_needed?: number | null;
					/** Whether this shard has enough remaining storage for the deployment */
					has_enough?: boolean | null;
					/** Whether this shard lacks storage only because a competing in-flight deployment is still copying */
					blocked_by_in_flight?: boolean | null;
				};
			};
		} | null;
	};
	'deployRequests.closeDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.completeErroredDeploy': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.completeGatedDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.completeRevert': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.create': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.forceCutoverDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.getDeployQueue': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		}> | null;
	};
	'deployRequests.getDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.getDeployRequestThrottler': {
		/** Keyspaces that are eligible for throttler configuration in the configurable resource (database or deploy request) */
		keyspaces?: Array<string> | null;
		configurable?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		configurations?: Array<{
			/** Name of keyspace this throttler ratio applies to */
			keyspace_name?: string | null;
			/** A throttler ratio between 0 and 95 that applies to migrations in this specific keyspace */
			ratio?: number | null;
		}> | null;
	};
	'deployRequests.getDeployment': {
		/** The ID of the deployment */
		id?: string | null;
		/** Whether or not to automatically cutover once deployment is finished */
		auto_cutover?: boolean | null;
		/** Whether or not to automatically delete the head branch once deployment is finished */
		auto_delete_branch?: boolean | null;
		/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
		aggressive_cutover?: boolean | null;
		/** When the deployment was created */
		created_at?: string | null;
		/** When the cutover for the deployment was initiated */
		cutover_at?: string | null;
		/** Whether or not the deployment cutover will expire soon */
		cutover_expiring?: boolean | null;
		/** Deploy check errors for the deployment. */
		deploy_check_errors?: string | null;
		/** When the deployment was finished */
		finished_at?: string | null;
		/** When force cutover was triggered for the deployment */
		force_cutover_requested_at?: string | null;
		/** Whether a retry of failed operations was requested within the retry window */
		retry_requested?: boolean | null;
		/** When a retry of failed operations was last requested */
		retry_requested_at?: string | null;
		/** When the deployment was queued */
		queued_at?: string | null;
		/** When the deployment was ready for cutover */
		ready_to_cutover_at?: string | null;
		/** When the deployment was started */
		started_at?: string | null;
		/** The state the deployment is in */
		state?: string | null;
		/** When the deployment was submitted */
		submitted_at?: string | null;
		/** When the deployment was last updated */
		updated_at?: string | null;
		/** The name of the base branch the deployment will be merged into */
		into_branch?: string | null;
		/** The number of the deploy request associated with this deployment */
		deploy_request_number?: number | null;
		/** Whether the deployment is deployable */
		deployable?: boolean | null;
		/** The deployments ahead of this one in the queue */
		preceding_deployments?: Array<Record<string, PlanetScaleJsonValue>> | null;
		deploy_operations?: Array<{
			/** The ID for the deploy operation */
			id?: string | null;
			/** The state of the deploy operation */
			state?: string | null;
			/** The keyspace modified by the deploy operation */
			keyspace_name?: string | null;
			/** The name of the table modifed by the deploy operation */
			table_name?: string | null;
			/** The operation name of the deploy operation */
			operation_name?: string | null;
			/** The estimated seconds until completion for the deploy operation */
			eta_seconds?: number | null;
			/** The percent completion for the deploy operation */
			progress_percentage?: number | null;
			/** A link to documentation explaining the deploy error, if present */
			deploy_error_docs_url?: string | null;
			/** The DDL statement for the deploy operation */
			ddl_statement?: string | null;
			/** A syntax-highlighted DDL statement for the deploy operation */
			syntax_highlighted_ddl?: string | null;
			/** When the deploy operation was created */
			created_at?: string | null;
			/** When the deploy operation was last updated */
			updated_at?: string | null;
			/** When the deploy operation was last throttled */
			throttled_at?: string | null;
			/** Whether or not the deploy operation is capable of dropping data */
			can_drop_data?: boolean | null;
			/** Whether or not the table modified by the deploy operation is currently locked */
			table_locked?: boolean | null;
			/** Whether or not the table modified by the deploy operation was recently used */
			table_recently_used?: boolean | null;
			/** When the table modified by the deploy operation was last used */
			table_recently_used_at?: string | null;
			/** Names of foreign keys removed by this operation */
			removed_foreign_key_names?: Array<string> | null;
			/** Deploy errors for the deploy operation */
			deploy_errors?: string | null;
		}> | null;
		deploy_operation_summaries?: Array<{
			/** The ID for the deploy operation summary */
			id?: string | null;
			/** When the deploy operation summary was created */
			created_at?: string | null;
			deploy_errors?: Array<{
				/** The shard the deploy error occurred on */
				shard?: string | null;
				/** The deploy error message */
				message?: string | null;
				/** A link to documentation explaining the deploy error, if present */
				docs_url?: string | null;
			}> | null;
			/** The DDL statement for the deploy operation summary */
			ddl_statement?: string | null;
			/** The estimated seconds until completion for the deploy operation summary */
			eta_seconds?: number | null;
			/** The keyspace modified by the deploy operation summary */
			keyspace_name?: string | null;
			/** The operation name of the deploy operation summary */
			operation_name?: string | null;
			/** The percent completion for the deploy operation summary */
			progress_percentage?: number | null;
			/** The state of the deploy operation summary */
			state?: string | null;
			/** A syntax-highlighted DDL statement for the deploy operation summary */
			syntax_highlighted_ddl?: string | null;
			/** The name of the table modifed by the deploy operation summary */
			table_name?: string | null;
			/** When the table modified by the deploy operation summary was last used */
			table_recently_used_at?: string | null;
			/** When the deploy operation summary was last throttled */
			throttled_at?: string | null;
			/** Names of foreign keys removed by this operation summary */
			removed_foreign_key_names?: Array<string> | null;
			/** The number of shards in the keyspace modified by the deploy operation summary */
			shard_count?: number | null;
			/** Names of shards in the keyspace modified by the deploy operation summary */
			shard_names?: Array<string> | null;
			/** Whether or not the deploy operation summary is capable of dropping data */
			can_drop_data?: boolean | null;
			/** Whether or not the table modified by the deploy operation summary was recently used */
			table_recently_used?: boolean | null;
			/** Whether or not the keyspace modified by the deploy operation summary is sharded */
			sharded?: boolean | null;
			operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The shard the deploy operation is being performed on */
				shard?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
			}> | null;
		}> | null;
		/** Schema lint errors preventing the deployment from completing */
		lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
		/** The schema dependencies that must be satisfied */
		sequential_diff_dependencies?: Array<
			Record<string, PlanetScaleJsonValue>
		> | null;
		/** Lookup Vitess index operations */
		lookup_vindex_operations?: Array<
			Record<string, PlanetScaleJsonValue>
		> | null;
		/** Deployment throttling configurations. */
		throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
		/** The request to revert the schema operations in this deployment */
		deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		cutover_actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		cancelled_actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the schema was last updated for the deployment */
		schema_last_updated_at?: string | null;
		/** Whether or not the deployment has a table locked */
		table_locked?: boolean | null;
		/** The name of the table that is locked by the deployment. */
		locked_table_name?: string | null;
		/** Whether or not the deployment is an instant DDL deployment */
		instant_ddl?: boolean | null;
		/** Whether or not the deployment is eligible for instant DDL */
		instant_ddl_eligible?: boolean | null;
		/** Whether the deploy queue for the target branch is currently paused */
		queue_paused?: boolean | null;
		/** A human-readable reason the deploy queue is paused, if known */
		queue_pause_reason?: string | null;
	};
	'deployRequests.listDeployOperations': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID for the deploy operation */
			id?: string | null;
			/** The state of the deploy operation */
			state?: string | null;
			/** The keyspace modified by the deploy operation */
			keyspace_name?: string | null;
			/** The name of the table modifed by the deploy operation */
			table_name?: string | null;
			/** The operation name of the deploy operation */
			operation_name?: string | null;
			/** The estimated seconds until completion for the deploy operation */
			eta_seconds?: number | null;
			/** The percent completion for the deploy operation */
			progress_percentage?: number | null;
			/** A link to documentation explaining the deploy error, if present */
			deploy_error_docs_url?: string | null;
			/** The DDL statement for the deploy operation */
			ddl_statement?: string | null;
			/** A syntax-highlighted DDL statement for the deploy operation */
			syntax_highlighted_ddl?: string | null;
			/** When the deploy operation was created */
			created_at?: string | null;
			/** When the deploy operation was last updated */
			updated_at?: string | null;
			/** When the deploy operation was last throttled */
			throttled_at?: string | null;
			/** Whether or not the deploy operation is capable of dropping data */
			can_drop_data?: boolean | null;
			/** Whether or not the table modified by the deploy operation is currently locked */
			table_locked?: boolean | null;
			/** Whether or not the table modified by the deploy operation was recently used */
			table_recently_used?: boolean | null;
			/** When the table modified by the deploy operation was last used */
			table_recently_used_at?: string | null;
			/** Names of foreign keys removed by this operation */
			removed_foreign_key_names?: Array<string> | null;
			/** Deploy errors for the deploy operation */
			deploy_errors?: string | null;
		}> | null;
	};
	'deployRequests.listDeployRequestReviews': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the review */
			id?: string | null;
			/** The text body of the review */
			body?: string | null;
			/** The HTML body of the review */
			html_body?: string | null;
			/** Whether the review is a comment or approval */
			state?: string | null;
			/** When the review was created */
			created_at?: string | null;
			/** When the review was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'deployRequests.listDeployRequests': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the deploy request */
			id?: string | null;
			/** The number of the deploy request */
			number?: number | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			closed_by?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** The name of the branch the deploy request was created from */
			branch?: string | null;
			/** The ID of the branch the deploy request was created from */
			branch_id?: string | null;
			/** Whether or not the deploy request branch was deleted */
			branch_deleted?: boolean | null;
			branch_deleted_by?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the deploy request branch was deleted */
			branch_deleted_at?: string | null;
			/** The name of the branch the deploy request will be merged into */
			into_branch?: string | null;
			/** Whether or not the branch the deploy request will be merged into is sharded */
			into_branch_sharded?: boolean | null;
			/** The number of shards the branch the deploy request will be merged into has */
			into_branch_shard_count?: number | null;
			/** The number of keyspaces the branch the deploy request will be merged into has */
			into_branch_keyspace_count?: number | null;
			/** Whether or not the deploy request is approved */
			approved?: boolean | null;
			/** Whether the deploy request is open or closed */
			state?: string | null;
			/** The deployment state of the deploy request */
			deployment_state?: string | null;
			deployment?: {
				/** The ID of the deployment */
				id?: string | null;
				/** Whether or not to automatically cutover once deployment is finished */
				auto_cutover?: boolean | null;
				/** Whether or not to automatically delete the head branch once deployment is finished */
				auto_delete_branch?: boolean | null;
				/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
				aggressive_cutover?: boolean | null;
				/** When the deployment was created */
				created_at?: string | null;
				/** When the cutover for the deployment was initiated */
				cutover_at?: string | null;
				/** Whether or not the deployment cutover will expire soon */
				cutover_expiring?: boolean | null;
				/** Deploy check errors for the deployment. */
				deploy_check_errors?: string | null;
				/** When the deployment was finished */
				finished_at?: string | null;
				/** When force cutover was triggered for the deployment */
				force_cutover_requested_at?: string | null;
				/** Whether a retry of failed operations was requested within the retry window */
				retry_requested?: boolean | null;
				/** When a retry of failed operations was last requested */
				retry_requested_at?: string | null;
				/** When the deployment was queued */
				queued_at?: string | null;
				/** When the deployment was ready for cutover */
				ready_to_cutover_at?: string | null;
				/** When the deployment was started */
				started_at?: string | null;
				/** The state the deployment is in */
				state?: string | null;
				/** When the deployment was submitted */
				submitted_at?: string | null;
				/** When the deployment was last updated */
				updated_at?: string | null;
				/** The name of the base branch the deployment will be merged into */
				into_branch?: string | null;
				/** The number of the deploy request associated with this deployment */
				deploy_request_number?: number | null;
				/** Whether the deployment is deployable */
				deployable?: boolean | null;
				/** The deployments ahead of this one in the queue */
				preceding_deployments?: Array<
					Record<string, PlanetScaleJsonValue>
				> | null;
				deploy_operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The keyspace modified by the deploy operation */
					keyspace_name?: string | null;
					/** The name of the table modifed by the deploy operation */
					table_name?: string | null;
					/** The operation name of the deploy operation */
					operation_name?: string | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** A link to documentation explaining the deploy error, if present */
					deploy_error_docs_url?: string | null;
					/** The DDL statement for the deploy operation */
					ddl_statement?: string | null;
					/** A syntax-highlighted DDL statement for the deploy operation */
					syntax_highlighted_ddl?: string | null;
					/** When the deploy operation was created */
					created_at?: string | null;
					/** When the deploy operation was last updated */
					updated_at?: string | null;
					/** When the deploy operation was last throttled */
					throttled_at?: string | null;
					/** Whether or not the deploy operation is capable of dropping data */
					can_drop_data?: boolean | null;
					/** Whether or not the table modified by the deploy operation is currently locked */
					table_locked?: boolean | null;
					/** Whether or not the table modified by the deploy operation was recently used */
					table_recently_used?: boolean | null;
					/** When the table modified by the deploy operation was last used */
					table_recently_used_at?: string | null;
					/** Names of foreign keys removed by this operation */
					removed_foreign_key_names?: Array<string> | null;
					/** Deploy errors for the deploy operation */
					deploy_errors?: string | null;
				}> | null;
				deploy_operation_summaries?: Array<{
					/** The ID for the deploy operation summary */
					id?: string | null;
					/** When the deploy operation summary was created */
					created_at?: string | null;
					deploy_errors?: Array<{
						/** The shard the deploy error occurred on */
						shard?: string | null;
						/** The deploy error message */
						message?: string | null;
						/** A link to documentation explaining the deploy error, if present */
						docs_url?: string | null;
					}> | null;
					/** The DDL statement for the deploy operation summary */
					ddl_statement?: string | null;
					/** The estimated seconds until completion for the deploy operation summary */
					eta_seconds?: number | null;
					/** The keyspace modified by the deploy operation summary */
					keyspace_name?: string | null;
					/** The operation name of the deploy operation summary */
					operation_name?: string | null;
					/** The percent completion for the deploy operation summary */
					progress_percentage?: number | null;
					/** The state of the deploy operation summary */
					state?: string | null;
					/** A syntax-highlighted DDL statement for the deploy operation summary */
					syntax_highlighted_ddl?: string | null;
					/** The name of the table modifed by the deploy operation summary */
					table_name?: string | null;
					/** When the table modified by the deploy operation summary was last used */
					table_recently_used_at?: string | null;
					/** When the deploy operation summary was last throttled */
					throttled_at?: string | null;
					/** Names of foreign keys removed by this operation summary */
					removed_foreign_key_names?: Array<string> | null;
					/** The number of shards in the keyspace modified by the deploy operation summary */
					shard_count?: number | null;
					/** Names of shards in the keyspace modified by the deploy operation summary */
					shard_names?: Array<string> | null;
					/** Whether or not the deploy operation summary is capable of dropping data */
					can_drop_data?: boolean | null;
					/** Whether or not the table modified by the deploy operation summary was recently used */
					table_recently_used?: boolean | null;
					/** Whether or not the keyspace modified by the deploy operation summary is sharded */
					sharded?: boolean | null;
					operations?: Array<{
						/** The ID for the deploy operation */
						id?: string | null;
						/** The shard the deploy operation is being performed on */
						shard?: string | null;
						/** The state of the deploy operation */
						state?: string | null;
						/** The percent completion for the deploy operation */
						progress_percentage?: number | null;
						/** The estimated seconds until completion for the deploy operation */
						eta_seconds?: number | null;
					}> | null;
				}> | null;
				/** Schema lint errors preventing the deployment from completing */
				lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
				/** The schema dependencies that must be satisfied */
				sequential_diff_dependencies?: Array<
					Record<string, PlanetScaleJsonValue>
				> | null;
				/** Lookup Vitess index operations */
				lookup_vindex_operations?: Array<
					Record<string, PlanetScaleJsonValue>
				> | null;
				/** Deployment throttling configurations. */
				throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
				/** The request to revert the schema operations in this deployment */
				deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				cutover_actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				cancelled_actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				/** When the schema was last updated for the deployment */
				schema_last_updated_at?: string | null;
				/** Whether or not the deployment has a table locked */
				table_locked?: boolean | null;
				/** The name of the table that is locked by the deployment. */
				locked_table_name?: string | null;
				/** Whether or not the deployment is an instant DDL deployment */
				instant_ddl?: boolean | null;
				/** Whether or not the deployment is eligible for instant DDL */
				instant_ddl_eligible?: boolean | null;
				/** Whether the deploy queue for the target branch is currently paused */
				queue_paused?: boolean | null;
				/** A human-readable reason the deploy queue is paused, if known */
				queue_pause_reason?: string | null;
			} | null;
			/** The number of comments on the deploy request */
			num_comments?: number | null;
			/** The PlanetScale app address for the deploy request */
			html_url?: string | null;
			/** Notes on the deploy request */
			notes?: string | null;
			/** The HTML body of the deploy request */
			html_body?: string | null;
			/** When the deploy request was created */
			created_at?: string | null;
			/** When the deploy request was last updated */
			updated_at?: string | null;
			/** When the deploy request was closed */
			closed_at?: string | null;
			/** When the deploy request was deployed */
			deployed_at?: string | null;
		}> | null;
	};
	'deployRequests.queueDeployRequest': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.reviewDeployRequest': {
		/** The ID of the review */
		id?: string | null;
		/** The text body of the review */
		body?: string | null;
		/** The HTML body of the review */
		html_body?: string | null;
		/** Whether the review is a comment or approval */
		state?: string | null;
		/** When the review was created */
		created_at?: string | null;
		/** When the review was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'deployRequests.skipRevertPeriod': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.updateAggressiveCutover': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.updateAutoApply': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.updateAutoDeleteBranch': {
		/** The ID of the deploy request */
		id?: string | null;
		/** The number of the deploy request */
		number?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		closed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** The name of the branch the deploy request was created from */
		branch?: string | null;
		/** The ID of the branch the deploy request was created from */
		branch_id?: string | null;
		/** Whether or not the deploy request branch was deleted */
		branch_deleted?: boolean | null;
		branch_deleted_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the deploy request branch was deleted */
		branch_deleted_at?: string | null;
		/** The name of the branch the deploy request will be merged into */
		into_branch?: string | null;
		/** Whether or not the branch the deploy request will be merged into is sharded */
		into_branch_sharded?: boolean | null;
		/** The number of shards the branch the deploy request will be merged into has */
		into_branch_shard_count?: number | null;
		/** The number of keyspaces the branch the deploy request will be merged into has */
		into_branch_keyspace_count?: number | null;
		/** Whether or not the deploy request is approved */
		approved?: boolean | null;
		/** Whether the deploy request is open or closed */
		state?: string | null;
		/** The deployment state of the deploy request */
		deployment_state?: string | null;
		deployment?: {
			/** The ID of the deployment */
			id?: string | null;
			/** Whether or not to automatically cutover once deployment is finished */
			auto_cutover?: boolean | null;
			/** Whether or not to automatically delete the head branch once deployment is finished */
			auto_delete_branch?: boolean | null;
			/** Whether this deploy request opted in to aggressive cutover. When enabled, Vitess kills blocking queries and transactions on the first cutover attempt. A false value does not disable a database-wide aggressive cutover setting. */
			aggressive_cutover?: boolean | null;
			/** When the deployment was created */
			created_at?: string | null;
			/** When the cutover for the deployment was initiated */
			cutover_at?: string | null;
			/** Whether or not the deployment cutover will expire soon */
			cutover_expiring?: boolean | null;
			/** Deploy check errors for the deployment. */
			deploy_check_errors?: string | null;
			/** When the deployment was finished */
			finished_at?: string | null;
			/** When force cutover was triggered for the deployment */
			force_cutover_requested_at?: string | null;
			/** Whether a retry of failed operations was requested within the retry window */
			retry_requested?: boolean | null;
			/** When a retry of failed operations was last requested */
			retry_requested_at?: string | null;
			/** When the deployment was queued */
			queued_at?: string | null;
			/** When the deployment was ready for cutover */
			ready_to_cutover_at?: string | null;
			/** When the deployment was started */
			started_at?: string | null;
			/** The state the deployment is in */
			state?: string | null;
			/** When the deployment was submitted */
			submitted_at?: string | null;
			/** When the deployment was last updated */
			updated_at?: string | null;
			/** The name of the base branch the deployment will be merged into */
			into_branch?: string | null;
			/** The number of the deploy request associated with this deployment */
			deploy_request_number?: number | null;
			/** Whether the deployment is deployable */
			deployable?: boolean | null;
			/** The deployments ahead of this one in the queue */
			preceding_deployments?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			deploy_operations?: Array<{
				/** The ID for the deploy operation */
				id?: string | null;
				/** The state of the deploy operation */
				state?: string | null;
				/** The keyspace modified by the deploy operation */
				keyspace_name?: string | null;
				/** The name of the table modifed by the deploy operation */
				table_name?: string | null;
				/** The operation name of the deploy operation */
				operation_name?: string | null;
				/** The estimated seconds until completion for the deploy operation */
				eta_seconds?: number | null;
				/** The percent completion for the deploy operation */
				progress_percentage?: number | null;
				/** A link to documentation explaining the deploy error, if present */
				deploy_error_docs_url?: string | null;
				/** The DDL statement for the deploy operation */
				ddl_statement?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation */
				syntax_highlighted_ddl?: string | null;
				/** When the deploy operation was created */
				created_at?: string | null;
				/** When the deploy operation was last updated */
				updated_at?: string | null;
				/** When the deploy operation was last throttled */
				throttled_at?: string | null;
				/** Whether or not the deploy operation is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation is currently locked */
				table_locked?: boolean | null;
				/** Whether or not the table modified by the deploy operation was recently used */
				table_recently_used?: boolean | null;
				/** When the table modified by the deploy operation was last used */
				table_recently_used_at?: string | null;
				/** Names of foreign keys removed by this operation */
				removed_foreign_key_names?: Array<string> | null;
				/** Deploy errors for the deploy operation */
				deploy_errors?: string | null;
			}> | null;
			deploy_operation_summaries?: Array<{
				/** The ID for the deploy operation summary */
				id?: string | null;
				/** When the deploy operation summary was created */
				created_at?: string | null;
				deploy_errors?: Array<{
					/** The shard the deploy error occurred on */
					shard?: string | null;
					/** The deploy error message */
					message?: string | null;
					/** A link to documentation explaining the deploy error, if present */
					docs_url?: string | null;
				}> | null;
				/** The DDL statement for the deploy operation summary */
				ddl_statement?: string | null;
				/** The estimated seconds until completion for the deploy operation summary */
				eta_seconds?: number | null;
				/** The keyspace modified by the deploy operation summary */
				keyspace_name?: string | null;
				/** The operation name of the deploy operation summary */
				operation_name?: string | null;
				/** The percent completion for the deploy operation summary */
				progress_percentage?: number | null;
				/** The state of the deploy operation summary */
				state?: string | null;
				/** A syntax-highlighted DDL statement for the deploy operation summary */
				syntax_highlighted_ddl?: string | null;
				/** The name of the table modifed by the deploy operation summary */
				table_name?: string | null;
				/** When the table modified by the deploy operation summary was last used */
				table_recently_used_at?: string | null;
				/** When the deploy operation summary was last throttled */
				throttled_at?: string | null;
				/** Names of foreign keys removed by this operation summary */
				removed_foreign_key_names?: Array<string> | null;
				/** The number of shards in the keyspace modified by the deploy operation summary */
				shard_count?: number | null;
				/** Names of shards in the keyspace modified by the deploy operation summary */
				shard_names?: Array<string> | null;
				/** Whether or not the deploy operation summary is capable of dropping data */
				can_drop_data?: boolean | null;
				/** Whether or not the table modified by the deploy operation summary was recently used */
				table_recently_used?: boolean | null;
				/** Whether or not the keyspace modified by the deploy operation summary is sharded */
				sharded?: boolean | null;
				operations?: Array<{
					/** The ID for the deploy operation */
					id?: string | null;
					/** The shard the deploy operation is being performed on */
					shard?: string | null;
					/** The state of the deploy operation */
					state?: string | null;
					/** The percent completion for the deploy operation */
					progress_percentage?: number | null;
					/** The estimated seconds until completion for the deploy operation */
					eta_seconds?: number | null;
				}> | null;
			}> | null;
			/** Schema lint errors preventing the deployment from completing */
			lint_errors?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The schema dependencies that must be satisfied */
			sequential_diff_dependencies?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Lookup Vitess index operations */
			lookup_vindex_operations?: Array<
				Record<string, PlanetScaleJsonValue>
			> | null;
			/** Deployment throttling configurations. */
			throttler_configurations?: Record<string, PlanetScaleJsonValue> | null;
			/** The request to revert the schema operations in this deployment */
			deployment_revert_request?: Record<string, PlanetScaleJsonValue> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cutover_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			cancelled_actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the schema was last updated for the deployment */
			schema_last_updated_at?: string | null;
			/** Whether or not the deployment has a table locked */
			table_locked?: boolean | null;
			/** The name of the table that is locked by the deployment. */
			locked_table_name?: string | null;
			/** Whether or not the deployment is an instant DDL deployment */
			instant_ddl?: boolean | null;
			/** Whether or not the deployment is eligible for instant DDL */
			instant_ddl_eligible?: boolean | null;
			/** Whether the deploy queue for the target branch is currently paused */
			queue_paused?: boolean | null;
			/** A human-readable reason the deploy queue is paused, if known */
			queue_pause_reason?: string | null;
		} | null;
		/** The number of comments on the deploy request */
		num_comments?: number | null;
		/** The PlanetScale app address for the deploy request */
		html_url?: string | null;
		/** Notes on the deploy request */
		notes?: string | null;
		/** The HTML body of the deploy request */
		html_body?: string | null;
		/** When the deploy request was created */
		created_at?: string | null;
		/** When the deploy request was last updated */
		updated_at?: string | null;
		/** When the deploy request was closed */
		closed_at?: string | null;
		/** When the deploy request was deployed */
		deployed_at?: string | null;
	};
	'deployRequests.updateDeployRequestThrottler': {
		/** Keyspaces that are eligible for throttler configuration in the configurable resource (database or deploy request) */
		keyspaces?: Array<string> | null;
		configurable?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		configurations?: Array<{
			/** Name of keyspace this throttler ratio applies to */
			keyspace_name?: string | null;
			/** A throttler ratio between 0 and 95 that applies to migrations in this specific keyspace */
			ratio?: number | null;
		}> | null;
	};
	'insightsAgentRunFeedback.get': {
		/** Whether the run was useful */
		rating?: string | null;
		/** Why the run was not useful */
		reason?: string | null;
		/** The user's note about the run */
		note?: string | null;
		/** When the feedback was first given */
		created_at?: string | null;
		/** When the feedback was last changed */
		updated_at?: string | null;
	};
	'insightsAgentRunFeedback.update': {
		/** Whether the run was useful */
		rating?: string | null;
		/** Why the run was not useful */
		reason?: string | null;
		/** The user's note about the run */
		note?: string | null;
		/** When the feedback was first given */
		created_at?: string | null;
		/** When the feedback was last changed */
		updated_at?: string | null;
	};
	'insightsAgentRuns.cancelInsightsAgentRun': {
		/** The Insights agent run ID */
		id?: string | null;
		/** The number of the Insights agent run */
		number?: number | null;
		/** The work performed by the run */
		run_type?: string | null;
		/** The run state */
		state?: string | null;
		/** What a completed run produced: changed code, branch tuning suggestions, or no change */
		outcome?: string | null;
		/** The agent result title */
		title?: string | null;
		/** The summary of the run */
		summary?: string | null;
		/** The summary rendered as sanitized HTML */
		html_summary?: string | null;
		/** Why the run failed or was cancelled */
		failure_message?: string | null;
		/** The PlanetScale app URL for the run */
		html_url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		schedule?: {
			/** The schedule ID */
			id?: string | null;
			/** The scheduled run type */
			run_type?: string | null;
			/** Whether the schedule is enabled */
			enabled?: boolean | null;
			/** The cadence unit */
			frequency_unit?: string | null;
			/** The local time of day in HH:MM format */
			schedule_time?: string | null;
			/** The IANA time zone */
			time_zone?: string | null;
			/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
			day_of_week?: number | null;
			/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
			day_of_month?: number | null;
			/** When the schedule will run next */
			next_run_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		} | null;
		/** The repository snapshot and analyzed commit, null when the run has no repository */
		repository?: Record<string, PlanetScaleJsonValue> | null;
		query_patterns?: Array<{
			/** The fingerprint of the query pattern */
			fingerprint?: string | null;
			/** The keyspace the query pattern runs against */
			keyspace?: string | null;
			/** The query pattern's normalized SQL, once it has been read from Insights */
			normalized_sql?: string | null;
			/** The query pattern's normalized SQL rendered as syntax-highlighted HTML */
			normalized_sql_highlighted?: string | null;
			/** The PlanetScale app URL for the query pattern's insights */
			html_url?: string | null;
			/** The PlanetScale API URL for the query pattern's insights */
			url?: string | null;
		}> | null;
		schema_recommendations?: Array<{
			/** The ID of the schema recommendation */
			id?: string | null;
			/** The number of the schema recommendation */
			number?: number | null;
			/** The title of the schema recommendation */
			title?: string | null;
			/** The state of the schema recommendation */
			state?: string | null;
			/** The PlanetScale app URL for the schema recommendation */
			html_url?: string | null;
		}> | null;
		pull_request?: {
			/** The pull request number */
			number?: number | null;
			/** The pull request URL */
			url?: string | null;
			/** The pull request state */
			state?: string | null;
			/** When the pull request was merged */
			merged_at?: string | null;
			/** When the pull request was closed */
			closed_at?: string | null;
			deploy_request?: {
				/** The ID of the deploy request */
				id?: string | null;
				/** The number of the deploy request */
				number?: number | null;
				/** The PlanetScale app address for the deploy request */
				html_url?: string | null;
			} | null;
		} | null;
		suggestions?: Array<{
			/** The ID of the suggestion */
			id?: string | null;
			/** What the suggestion changes */
			kind?: string | null;
			/** The cluster, keyspace, or VTGates the suggestion changes. Keyspace targets include the keyspace name. */
			target?: Record<string, PlanetScaleJsonValue> | null;
			/** The parameter's namespace and name, for parameter suggestions */
			parameter?: Record<string, PlanetScaleJsonValue> | null;
			/** The value when the suggestion was last checked */
			current_value?: string | null;
			/** The suggested value. A cluster size name, a replica count, or a parameter value. */
			proposed_value?: string | null;
			/** Why the agent suggests the change */
			rationale?: string | null;
			/** The rationale rendered as sanitized HTML */
			html_rationale?: string | null;
			/** The measurements behind the suggestion, each with a metric, statistic, value, and unit */
			evidence?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The agent's estimate of the change's risk */
			risk?: string | null;
			/** Whether applying the suggestion restarts or replaces database instances */
			restart_required?: boolean | null;
			/** The estimated change in monthly cost, in cents */
			monthly_cost_delta_cents?: number | null;
			/** The suggestion state */
			state?: string | null;
			/** When the suggestion can no longer be accepted */
			expires_at?: string | null;
			/** Why the suggestion could not be applied */
			error?: string | null;
			/** When the suggestion was created */
			created_at?: string | null;
			/** When the suggestion was last updated */
			updated_at?: string | null;
		}> | null;
		/** The run cost */
		cost?: string | null;
		/** The model the agent used */
		agent_model?: string | null;
		/** The run's latest attempt, starting at 1, once it has reported a stage */
		attempt?: number | null;
		stages?: Array<{
			/** The stage of the run */
			name?: string | null;
			/** The stage status */
			status?: string | null;
			/** Why the stage ended the way it did, such as why a deploy request couldn't be opened */
			message?: string | null;
			/** When the stage started */
			started_at?: string | null;
			/** When the stage finished */
			finished_at?: string | null;
		}> | null;
		/** Whether the caller can rate the run */
		feedback_requested?: boolean | null;
		feedback?: {
			/** Whether the run was useful */
			rating?: string | null;
			/** Why the run was not useful */
			reason?: string | null;
			/** The user's note about the run */
			note?: string | null;
			/** When the feedback was first given */
			created_at?: string | null;
			/** When the feedback was last changed */
			updated_at?: string | null;
		} | null;
		/** When the run was sent to the agent */
		submitted_at?: string | null;
		/** When execution started */
		started_at?: string | null;
		/** When execution finished */
		finished_at?: string | null;
		/** When the run was created */
		created_at?: string | null;
		/** When the run was last updated */
		updated_at?: string | null;
	};
	'insightsAgentRuns.create': {
		/** The Insights agent run ID */
		id?: string | null;
		/** The number of the Insights agent run */
		number?: number | null;
		/** The work performed by the run */
		run_type?: string | null;
		/** The run state */
		state?: string | null;
		/** What a completed run produced: changed code, branch tuning suggestions, or no change */
		outcome?: string | null;
		/** The agent result title */
		title?: string | null;
		/** The summary of the run */
		summary?: string | null;
		/** The summary rendered as sanitized HTML */
		html_summary?: string | null;
		/** Why the run failed or was cancelled */
		failure_message?: string | null;
		/** The PlanetScale app URL for the run */
		html_url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		schedule?: {
			/** The schedule ID */
			id?: string | null;
			/** The scheduled run type */
			run_type?: string | null;
			/** Whether the schedule is enabled */
			enabled?: boolean | null;
			/** The cadence unit */
			frequency_unit?: string | null;
			/** The local time of day in HH:MM format */
			schedule_time?: string | null;
			/** The IANA time zone */
			time_zone?: string | null;
			/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
			day_of_week?: number | null;
			/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
			day_of_month?: number | null;
			/** When the schedule will run next */
			next_run_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		} | null;
		/** The repository snapshot and analyzed commit, null when the run has no repository */
		repository?: Record<string, PlanetScaleJsonValue> | null;
		query_patterns?: Array<{
			/** The fingerprint of the query pattern */
			fingerprint?: string | null;
			/** The keyspace the query pattern runs against */
			keyspace?: string | null;
			/** The query pattern's normalized SQL, once it has been read from Insights */
			normalized_sql?: string | null;
			/** The query pattern's normalized SQL rendered as syntax-highlighted HTML */
			normalized_sql_highlighted?: string | null;
			/** The PlanetScale app URL for the query pattern's insights */
			html_url?: string | null;
			/** The PlanetScale API URL for the query pattern's insights */
			url?: string | null;
		}> | null;
		schema_recommendations?: Array<{
			/** The ID of the schema recommendation */
			id?: string | null;
			/** The number of the schema recommendation */
			number?: number | null;
			/** The title of the schema recommendation */
			title?: string | null;
			/** The state of the schema recommendation */
			state?: string | null;
			/** The PlanetScale app URL for the schema recommendation */
			html_url?: string | null;
		}> | null;
		pull_request?: {
			/** The pull request number */
			number?: number | null;
			/** The pull request URL */
			url?: string | null;
			/** The pull request state */
			state?: string | null;
			/** When the pull request was merged */
			merged_at?: string | null;
			/** When the pull request was closed */
			closed_at?: string | null;
			deploy_request?: {
				/** The ID of the deploy request */
				id?: string | null;
				/** The number of the deploy request */
				number?: number | null;
				/** The PlanetScale app address for the deploy request */
				html_url?: string | null;
			} | null;
		} | null;
		suggestions?: Array<{
			/** The ID of the suggestion */
			id?: string | null;
			/** What the suggestion changes */
			kind?: string | null;
			/** The cluster, keyspace, or VTGates the suggestion changes. Keyspace targets include the keyspace name. */
			target?: Record<string, PlanetScaleJsonValue> | null;
			/** The parameter's namespace and name, for parameter suggestions */
			parameter?: Record<string, PlanetScaleJsonValue> | null;
			/** The value when the suggestion was last checked */
			current_value?: string | null;
			/** The suggested value. A cluster size name, a replica count, or a parameter value. */
			proposed_value?: string | null;
			/** Why the agent suggests the change */
			rationale?: string | null;
			/** The rationale rendered as sanitized HTML */
			html_rationale?: string | null;
			/** The measurements behind the suggestion, each with a metric, statistic, value, and unit */
			evidence?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The agent's estimate of the change's risk */
			risk?: string | null;
			/** Whether applying the suggestion restarts or replaces database instances */
			restart_required?: boolean | null;
			/** The estimated change in monthly cost, in cents */
			monthly_cost_delta_cents?: number | null;
			/** The suggestion state */
			state?: string | null;
			/** When the suggestion can no longer be accepted */
			expires_at?: string | null;
			/** Why the suggestion could not be applied */
			error?: string | null;
			/** When the suggestion was created */
			created_at?: string | null;
			/** When the suggestion was last updated */
			updated_at?: string | null;
		}> | null;
		/** The run cost */
		cost?: string | null;
		/** The model the agent used */
		agent_model?: string | null;
		/** The run's latest attempt, starting at 1, once it has reported a stage */
		attempt?: number | null;
		stages?: Array<{
			/** The stage of the run */
			name?: string | null;
			/** The stage status */
			status?: string | null;
			/** Why the stage ended the way it did, such as why a deploy request couldn't be opened */
			message?: string | null;
			/** When the stage started */
			started_at?: string | null;
			/** When the stage finished */
			finished_at?: string | null;
		}> | null;
		/** Whether the caller can rate the run */
		feedback_requested?: boolean | null;
		feedback?: {
			/** Whether the run was useful */
			rating?: string | null;
			/** Why the run was not useful */
			reason?: string | null;
			/** The user's note about the run */
			note?: string | null;
			/** When the feedback was first given */
			created_at?: string | null;
			/** When the feedback was last changed */
			updated_at?: string | null;
		} | null;
		/** When the run was sent to the agent */
		submitted_at?: string | null;
		/** When execution started */
		started_at?: string | null;
		/** When execution finished */
		finished_at?: string | null;
		/** When the run was created */
		created_at?: string | null;
		/** When the run was last updated */
		updated_at?: string | null;
	};
	'insightsAgentRuns.get': {
		/** The Insights agent run ID */
		id?: string | null;
		/** The number of the Insights agent run */
		number?: number | null;
		/** The work performed by the run */
		run_type?: string | null;
		/** The run state */
		state?: string | null;
		/** What a completed run produced: changed code, branch tuning suggestions, or no change */
		outcome?: string | null;
		/** The agent result title */
		title?: string | null;
		/** The summary of the run */
		summary?: string | null;
		/** The summary rendered as sanitized HTML */
		html_summary?: string | null;
		/** Why the run failed or was cancelled */
		failure_message?: string | null;
		/** The PlanetScale app URL for the run */
		html_url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		schedule?: {
			/** The schedule ID */
			id?: string | null;
			/** The scheduled run type */
			run_type?: string | null;
			/** Whether the schedule is enabled */
			enabled?: boolean | null;
			/** The cadence unit */
			frequency_unit?: string | null;
			/** The local time of day in HH:MM format */
			schedule_time?: string | null;
			/** The IANA time zone */
			time_zone?: string | null;
			/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
			day_of_week?: number | null;
			/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
			day_of_month?: number | null;
			/** When the schedule will run next */
			next_run_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		} | null;
		/** The repository snapshot and analyzed commit, null when the run has no repository */
		repository?: Record<string, PlanetScaleJsonValue> | null;
		query_patterns?: Array<{
			/** The fingerprint of the query pattern */
			fingerprint?: string | null;
			/** The keyspace the query pattern runs against */
			keyspace?: string | null;
			/** The query pattern's normalized SQL, once it has been read from Insights */
			normalized_sql?: string | null;
			/** The query pattern's normalized SQL rendered as syntax-highlighted HTML */
			normalized_sql_highlighted?: string | null;
			/** The PlanetScale app URL for the query pattern's insights */
			html_url?: string | null;
			/** The PlanetScale API URL for the query pattern's insights */
			url?: string | null;
		}> | null;
		schema_recommendations?: Array<{
			/** The ID of the schema recommendation */
			id?: string | null;
			/** The number of the schema recommendation */
			number?: number | null;
			/** The title of the schema recommendation */
			title?: string | null;
			/** The state of the schema recommendation */
			state?: string | null;
			/** The PlanetScale app URL for the schema recommendation */
			html_url?: string | null;
		}> | null;
		pull_request?: {
			/** The pull request number */
			number?: number | null;
			/** The pull request URL */
			url?: string | null;
			/** The pull request state */
			state?: string | null;
			/** When the pull request was merged */
			merged_at?: string | null;
			/** When the pull request was closed */
			closed_at?: string | null;
			deploy_request?: {
				/** The ID of the deploy request */
				id?: string | null;
				/** The number of the deploy request */
				number?: number | null;
				/** The PlanetScale app address for the deploy request */
				html_url?: string | null;
			} | null;
		} | null;
		suggestions?: Array<{
			/** The ID of the suggestion */
			id?: string | null;
			/** What the suggestion changes */
			kind?: string | null;
			/** The cluster, keyspace, or VTGates the suggestion changes. Keyspace targets include the keyspace name. */
			target?: Record<string, PlanetScaleJsonValue> | null;
			/** The parameter's namespace and name, for parameter suggestions */
			parameter?: Record<string, PlanetScaleJsonValue> | null;
			/** The value when the suggestion was last checked */
			current_value?: string | null;
			/** The suggested value. A cluster size name, a replica count, or a parameter value. */
			proposed_value?: string | null;
			/** Why the agent suggests the change */
			rationale?: string | null;
			/** The rationale rendered as sanitized HTML */
			html_rationale?: string | null;
			/** The measurements behind the suggestion, each with a metric, statistic, value, and unit */
			evidence?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The agent's estimate of the change's risk */
			risk?: string | null;
			/** Whether applying the suggestion restarts or replaces database instances */
			restart_required?: boolean | null;
			/** The estimated change in monthly cost, in cents */
			monthly_cost_delta_cents?: number | null;
			/** The suggestion state */
			state?: string | null;
			/** When the suggestion can no longer be accepted */
			expires_at?: string | null;
			/** Why the suggestion could not be applied */
			error?: string | null;
			/** When the suggestion was created */
			created_at?: string | null;
			/** When the suggestion was last updated */
			updated_at?: string | null;
		}> | null;
		/** The run cost */
		cost?: string | null;
		/** The model the agent used */
		agent_model?: string | null;
		/** The run's latest attempt, starting at 1, once it has reported a stage */
		attempt?: number | null;
		stages?: Array<{
			/** The stage of the run */
			name?: string | null;
			/** The stage status */
			status?: string | null;
			/** Why the stage ended the way it did, such as why a deploy request couldn't be opened */
			message?: string | null;
			/** When the stage started */
			started_at?: string | null;
			/** When the stage finished */
			finished_at?: string | null;
		}> | null;
		/** Whether the caller can rate the run */
		feedback_requested?: boolean | null;
		feedback?: {
			/** Whether the run was useful */
			rating?: string | null;
			/** Why the run was not useful */
			reason?: string | null;
			/** The user's note about the run */
			note?: string | null;
			/** When the feedback was first given */
			created_at?: string | null;
			/** When the feedback was last changed */
			updated_at?: string | null;
		} | null;
		/** When the run was sent to the agent */
		submitted_at?: string | null;
		/** When execution started */
		started_at?: string | null;
		/** When execution finished */
		finished_at?: string | null;
		/** When the run was created */
		created_at?: string | null;
		/** When the run was last updated */
		updated_at?: string | null;
	};
	'insightsAgentRuns.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The Insights agent run ID */
			id?: string | null;
			/** The number of the Insights agent run */
			number?: number | null;
			/** The work performed by the run */
			run_type?: string | null;
			/** The run state */
			state?: string | null;
			/** What a completed run produced: changed code, branch tuning suggestions, or no change */
			outcome?: string | null;
			/** The agent result title */
			title?: string | null;
			/** The summary of the run */
			summary?: string | null;
			/** The summary rendered as sanitized HTML */
			html_summary?: string | null;
			/** Why the run failed or was cancelled */
			failure_message?: string | null;
			/** The PlanetScale app URL for the run */
			html_url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			schedule?: {
				/** The schedule ID */
				id?: string | null;
				/** The scheduled run type */
				run_type?: string | null;
				/** Whether the schedule is enabled */
				enabled?: boolean | null;
				/** The cadence unit */
				frequency_unit?: string | null;
				/** The local time of day in HH:MM format */
				schedule_time?: string | null;
				/** The IANA time zone */
				time_zone?: string | null;
				/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
				day_of_week?: number | null;
				/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
				day_of_month?: number | null;
				/** When the schedule will run next */
				next_run_at?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
			} | null;
			/** The repository snapshot and analyzed commit, null when the run has no repository */
			repository?: Record<string, PlanetScaleJsonValue> | null;
			query_patterns?: Array<{
				/** The fingerprint of the query pattern */
				fingerprint?: string | null;
				/** The keyspace the query pattern runs against */
				keyspace?: string | null;
				/** The query pattern's normalized SQL, once it has been read from Insights */
				normalized_sql?: string | null;
				/** The query pattern's normalized SQL rendered as syntax-highlighted HTML */
				normalized_sql_highlighted?: string | null;
				/** The PlanetScale app URL for the query pattern's insights */
				html_url?: string | null;
				/** The PlanetScale API URL for the query pattern's insights */
				url?: string | null;
			}> | null;
			schema_recommendations?: Array<{
				/** The ID of the schema recommendation */
				id?: string | null;
				/** The number of the schema recommendation */
				number?: number | null;
				/** The title of the schema recommendation */
				title?: string | null;
				/** The state of the schema recommendation */
				state?: string | null;
				/** The PlanetScale app URL for the schema recommendation */
				html_url?: string | null;
			}> | null;
			pull_request?: {
				/** The pull request number */
				number?: number | null;
				/** The pull request URL */
				url?: string | null;
				/** The pull request state */
				state?: string | null;
				/** When the pull request was merged */
				merged_at?: string | null;
				/** When the pull request was closed */
				closed_at?: string | null;
				deploy_request?: {
					/** The ID of the deploy request */
					id?: string | null;
					/** The number of the deploy request */
					number?: number | null;
					/** The PlanetScale app address for the deploy request */
					html_url?: string | null;
				} | null;
			} | null;
			suggestions?: Array<{
				/** The ID of the suggestion */
				id?: string | null;
				/** What the suggestion changes */
				kind?: string | null;
				/** The cluster, keyspace, or VTGates the suggestion changes. Keyspace targets include the keyspace name. */
				target?: Record<string, PlanetScaleJsonValue> | null;
				/** The parameter's namespace and name, for parameter suggestions */
				parameter?: Record<string, PlanetScaleJsonValue> | null;
				/** The value when the suggestion was last checked */
				current_value?: string | null;
				/** The suggested value. A cluster size name, a replica count, or a parameter value. */
				proposed_value?: string | null;
				/** Why the agent suggests the change */
				rationale?: string | null;
				/** The rationale rendered as sanitized HTML */
				html_rationale?: string | null;
				/** The measurements behind the suggestion, each with a metric, statistic, value, and unit */
				evidence?: Array<Record<string, PlanetScaleJsonValue>> | null;
				/** The agent's estimate of the change's risk */
				risk?: string | null;
				/** Whether applying the suggestion restarts or replaces database instances */
				restart_required?: boolean | null;
				/** The estimated change in monthly cost, in cents */
				monthly_cost_delta_cents?: number | null;
				/** The suggestion state */
				state?: string | null;
				/** When the suggestion can no longer be accepted */
				expires_at?: string | null;
				/** Why the suggestion could not be applied */
				error?: string | null;
				/** When the suggestion was created */
				created_at?: string | null;
				/** When the suggestion was last updated */
				updated_at?: string | null;
			}> | null;
			/** The run cost */
			cost?: string | null;
			/** The model the agent used */
			agent_model?: string | null;
			/** The run's latest attempt, starting at 1, once it has reported a stage */
			attempt?: number | null;
			stages?: Array<{
				/** The stage of the run */
				name?: string | null;
				/** The stage status */
				status?: string | null;
				/** Why the stage ended the way it did, such as why a deploy request couldn't be opened */
				message?: string | null;
				/** When the stage started */
				started_at?: string | null;
				/** When the stage finished */
				finished_at?: string | null;
			}> | null;
			/** Whether the caller can rate the run */
			feedback_requested?: boolean | null;
			feedback?: {
				/** Whether the run was useful */
				rating?: string | null;
				/** Why the run was not useful */
				reason?: string | null;
				/** The user's note about the run */
				note?: string | null;
				/** When the feedback was first given */
				created_at?: string | null;
				/** When the feedback was last changed */
				updated_at?: string | null;
			} | null;
			/** When the run was sent to the agent */
			submitted_at?: string | null;
			/** When execution started */
			started_at?: string | null;
			/** When execution finished */
			finished_at?: string | null;
			/** When the run was created */
			created_at?: string | null;
			/** When the run was last updated */
			updated_at?: string | null;
		}> | null;
	};
	'insightsAgentSchedules.list': Array<{
		/** The schedule ID */
		id?: string | null;
		/** The scheduled run type */
		run_type?: string | null;
		/** Whether the schedule is enabled */
		enabled?: boolean | null;
		/** The cadence unit */
		frequency_unit?: string | null;
		/** The local time of day in HH:MM format */
		schedule_time?: string | null;
		/** The IANA time zone */
		time_zone?: string | null;
		/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
		day_of_week?: number | null;
		/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
		day_of_month?: number | null;
		/** When the schedule will run next */
		next_run_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	}>;
	'insightsAgentSchedules.update': {
		/** The schedule ID */
		id?: string | null;
		/** The scheduled run type */
		run_type?: string | null;
		/** Whether the schedule is enabled */
		enabled?: boolean | null;
		/** The cadence unit */
		frequency_unit?: string | null;
		/** The local time of day in HH:MM format */
		schedule_time?: string | null;
		/** The IANA time zone */
		time_zone?: string | null;
		/** The day of the week for weekly schedules, from 0 (Sunday) to 6 (Saturday) */
		day_of_week?: number | null;
		/** The day of the month for monthly schedules, from 1 to 31. Shorter months run on their last day. */
		day_of_month?: number | null;
		/** When the schedule will run next */
		next_run_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'invitations.cancel': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.create': {
		/** The ID of the invitation */
		id?: string | null;
		/** The email address the invitation was sent to */
		email?: string | null;
		/** The role granted when the invitation is accepted. A built-in name or a custom role slug. Invitations sent by service tokens are always member. */
		role?: string | null;
		sender?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		recipient?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		/** Whether the invitation has expired */
		expired?: boolean | null;
		/** When the invitation expires */
		expires_at?: string | null;
		/** When the invitation was created */
		created_at?: string | null;
		/** The URL of the avatar shown for the invitation */
		avatar_url?: string | null;
	};
	'invitations.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the invitation */
			id?: string | null;
			/** The email address the invitation was sent to */
			email?: string | null;
			/** The role granted when the invitation is accepted. A built-in name or a custom role slug. Invitations sent by service tokens are always member. */
			role?: string | null;
			sender?: {
				/** The ID of the user */
				id?: string | null;
				/** The display name of the user */
				display_name?: string | null;
				/** The name of the user */
				name?: string | null;
				/** The email of the user */
				email?: string | null;
				/** The URL source of the user's avatar */
				avatar_url?: string | null;
				/** When the user was created */
				created_at?: string | null;
				/** When the user was last updated */
				updated_at?: string | null;
				/** Whether or not the user has configured two factor authentication */
				two_factor_auth_configured?: boolean | null;
				default_organization?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
				/** Whether or not the user is managed by SSO. */
				sso?: boolean | null;
				/** Whether or not the user is managed by an authentication provider. */
				managed?: boolean | null;
				/** Whether or not the user is managed by a SSO directory. */
				directory_managed?: boolean | null;
				/** Whether or not the user is verified by email. */
				email_verified?: boolean | null;
			} | null;
			recipient?: {
				/** The ID of the user */
				id?: string | null;
				/** The display name of the user */
				display_name?: string | null;
				/** The name of the user */
				name?: string | null;
				/** The email of the user */
				email?: string | null;
				/** The URL source of the user's avatar */
				avatar_url?: string | null;
				/** When the user was created */
				created_at?: string | null;
				/** When the user was last updated */
				updated_at?: string | null;
				/** Whether or not the user has configured two factor authentication */
				two_factor_auth_configured?: boolean | null;
				default_organization?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
				/** Whether or not the user is managed by SSO. */
				sso?: boolean | null;
				/** Whether or not the user is managed by an authentication provider. */
				managed?: boolean | null;
				/** Whether or not the user is managed by a SSO directory. */
				directory_managed?: boolean | null;
				/** Whether or not the user is verified by email. */
				email_verified?: boolean | null;
			} | null;
			/** Whether the invitation has expired */
			expired?: boolean | null;
			/** When the invitation expires */
			expires_at?: string | null;
			/** When the invitation was created */
			created_at?: string | null;
			/** The URL of the avatar shown for the invitation */
			avatar_url?: string | null;
		}> | null;
	};
	'invoices.getInvoice': {
		/** The ID of the invoice */
		id?: string | null;
		/** The total amount of the invoice, as a stringified decimal to preserve precision */
		total?: string | null;
		/** Start of the billing period */
		billing_period_start?: string | null;
		/** End of the billing period */
		billing_period_end?: string | null;
		/** Whether the invoice has been paid */
		paid?: boolean | null;
		/** Whether the invoice is past due and unpaid */
		overdue?: boolean | null;
	};
	'invoices.getInvoiceLineItems': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID for the line item */
			id?: string | null;
			/** The total for the line item */
			subtotal?: string | null;
			/** The description for the line item */
			description?: string | null;
			/** The name of the billable item */
			metric_name?: string | null;
			/** Whether the line item is billed through Cloudflare */
			cloudflare_billed?: boolean | null;
			/** The ID for the billed database */
			database_id?: string | null;
			/** The name for the billed database */
			database_name?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
	};
	'invoices.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the invoice */
			id?: string | null;
			/** The total amount of the invoice, as a stringified decimal to preserve precision */
			total?: string | null;
			/** Start of the billing period */
			billing_period_start?: string | null;
			/** End of the billing period */
			billing_period_end?: string | null;
			/** Whether the invoice has been paid */
			paid?: boolean | null;
			/** Whether the invoice is past due and unpaid */
			overdue?: boolean | null;
		}> | null;
	};
	'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'keyspaceConfigChanges.create': {
		/** The ID of the config change request */
		id?: string | null;
		/** The state of the config change request */
		state?: string | null;
		/** The type of configuration being changed */
		change_type?: string | null;
		/** The previous option values */
		previous_options?: Record<string, PlanetScaleJsonValue> | null;
		/** The new option values */
		new_options?: Record<string, PlanetScaleJsonValue> | null;
		/** Error message if the change failed */
		error_message?: string | null;
		/** When the config change started applying */
		started_at?: string | null;
		/** When the config change completed */
		completed_at?: string | null;
		/** When the config change request was created */
		created_at?: string | null;
		/** When the config change request was last updated */
		updated_at?: string | null;
		/** The keyspace name for keyspace-level config changes */
		keyspace_name?: string | null;
		/** When the config change is expected to be applied (only set when queued) */
		queued_until?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'keyspaceConfigChanges.get': {
		/** The ID of the config change request */
		id?: string | null;
		/** The state of the config change request */
		state?: string | null;
		/** The type of configuration being changed */
		change_type?: string | null;
		/** The previous option values */
		previous_options?: Record<string, PlanetScaleJsonValue> | null;
		/** The new option values */
		new_options?: Record<string, PlanetScaleJsonValue> | null;
		/** Error message if the change failed */
		error_message?: string | null;
		/** When the config change started applying */
		started_at?: string | null;
		/** When the config change completed */
		completed_at?: string | null;
		/** When the config change request was created */
		created_at?: string | null;
		/** When the config change request was last updated */
		updated_at?: string | null;
		/** The keyspace name for keyspace-level config changes */
		keyspace_name?: string | null;
		/** When the config change is expected to be applied (only set when queued) */
		queued_until?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'keyspaceConfigChanges.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the config change request */
			id?: string | null;
			/** The state of the config change request */
			state?: string | null;
			/** The type of configuration being changed */
			change_type?: string | null;
			/** The previous option values */
			previous_options?: Record<string, PlanetScaleJsonValue> | null;
			/** The new option values */
			new_options?: Record<string, PlanetScaleJsonValue> | null;
			/** Error message if the change failed */
			error_message?: string | null;
			/** When the config change started applying */
			started_at?: string | null;
			/** When the config change completed */
			completed_at?: string | null;
			/** When the config change request was created */
			created_at?: string | null;
			/** When the config change request was last updated */
			updated_at?: string | null;
			/** The keyspace name for keyspace-level config changes */
			keyspace_name?: string | null;
			/** When the config change is expected to be applied (only set when queued) */
			queued_until?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'keyspaceResizes.cancelKeyspaceResizeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'keyspaceResizes.get': {
		/** The ID of the keyspace resize request */
		id?: string | null;
		/** The state of the resize request */
		state?: string | null;
		/** When the resize request started */
		started_at?: string | null;
		/** When the resize request completed */
		completed_at?: string | null;
		/** When the resize request was created */
		created_at?: string | null;
		/** When the resize request was last updated */
		updated_at?: string | null;
		/** The number of extra replicas requested for the keyspace */
		extra_replicas?: number | null;
		/** Percentage of buffer pool memory allocated to vector indexes */
		vector_pool_allocation?: number | null;
		/** Previous percentage of buffer pool memory allocated to vector indexes */
		previous_vector_pool_allocation?: number | null;
		/** The SKU representing the keyspace cluster size */
		cluster_name?: string | null;
		/** The SKU representing the keyspace cluster size for display */
		cluster_display_name?: string | null;
		/** Previous SKU representing the keyspace cluster size */
		previous_cluster_name?: string | null;
		/** Previous SKU representing the keyspace cluster size for display */
		previous_cluster_display_name?: string | null;
		/** Total number of replicas in the keyspace after resize */
		replicas?: number | null;
		/** Total number of replicas in the keyspace before resize */
		previous_replicas?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'keyspaceResizes.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the keyspace resize request */
			id?: string | null;
			/** The state of the resize request */
			state?: string | null;
			/** When the resize request started */
			started_at?: string | null;
			/** When the resize request completed */
			completed_at?: string | null;
			/** When the resize request was created */
			created_at?: string | null;
			/** When the resize request was last updated */
			updated_at?: string | null;
			/** The number of extra replicas requested for the keyspace */
			extra_replicas?: number | null;
			/** Percentage of buffer pool memory allocated to vector indexes */
			vector_pool_allocation?: number | null;
			/** Previous percentage of buffer pool memory allocated to vector indexes */
			previous_vector_pool_allocation?: number | null;
			/** The SKU representing the keyspace cluster size */
			cluster_name?: string | null;
			/** The SKU representing the keyspace cluster size for display */
			cluster_display_name?: string | null;
			/** Previous SKU representing the keyspace cluster size */
			previous_cluster_name?: string | null;
			/** Previous SKU representing the keyspace cluster size for display */
			previous_cluster_display_name?: string | null;
			/** Total number of replicas in the keyspace after resize */
			replicas?: number | null;
			/** Total number of replicas in the keyspace before resize */
			previous_replicas?: number | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'keyspaceResizes.update': {
		/** The ID of the keyspace resize request */
		id?: string | null;
		/** The state of the resize request */
		state?: string | null;
		/** When the resize request started */
		started_at?: string | null;
		/** When the resize request completed */
		completed_at?: string | null;
		/** When the resize request was created */
		created_at?: string | null;
		/** When the resize request was last updated */
		updated_at?: string | null;
		/** The number of extra replicas requested for the keyspace */
		extra_replicas?: number | null;
		/** Percentage of buffer pool memory allocated to vector indexes */
		vector_pool_allocation?: number | null;
		/** Previous percentage of buffer pool memory allocated to vector indexes */
		previous_vector_pool_allocation?: number | null;
		/** The SKU representing the keyspace cluster size */
		cluster_name?: string | null;
		/** The SKU representing the keyspace cluster size for display */
		cluster_display_name?: string | null;
		/** Previous SKU representing the keyspace cluster size */
		previous_cluster_name?: string | null;
		/** Previous SKU representing the keyspace cluster size for display */
		previous_cluster_display_name?: string | null;
		/** Total number of replicas in the keyspace after resize */
		replicas?: number | null;
		/** Total number of replicas in the keyspace before resize */
		previous_replicas?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'keyspaceVSchemas.get': {
		/** The keyspace's VSchema */
		raw?: string | null;
	};
	'keyspaceVSchemas.update': {
		/** The keyspace's VSchema */
		raw?: string | null;
	};
	'keyspaces.create': {
		/** The ID of the keyspace */
		id?: string | null;
		/** Name of the keyspace */
		name?: string | null;
		/** The number of keyspace shards */
		shards?: number | null;
		/** If the keyspace is sharded */
		sharded?: boolean | null;
		/** If the keyspace uses an external datasource */
		external?: boolean | null;
		/** Total number of replicas in the keyspace */
		replicas?: number | null;
		/** Number of extra replicas in the keyspace */
		extra_replicas?: number | null;
		/** When the keyspace was created */
		created_at?: string | null;
		/** When the keyspace was last updated */
		updated_at?: string | null;
		/** The SKU representing the keyspace cluster size */
		cluster_name?: string | null;
		/** The SKU representing the keyspace cluster size for display */
		cluster_display_name?: string | null;
		/** Is the keyspace currently resizing */
		resizing?: boolean | null;
		/** True if the keyspace has an unfinished resize request */
		resize_in_progress?: boolean | null;
		/** Is the keyspace awaiting a resize */
		resize_pending?: boolean | null;
		/** Is the keyspace undergoing a config change */
		config_change_in_progress?: boolean | null;
		/** Is the keyspace provisioned and serving traffic */
		ready?: boolean | null;
		/** Is the keyspace running on metal instances */
		metal?: boolean | null;
		/** Is this the default keyspace for the branch */
		default?: boolean | null;
		/** Is this keyspace used in an import */
		imported?: boolean | null;
		/** Percentage of buffer pool memory allocated to vector indexes */
		vector_pool_allocation?: number | null;
		/** Controls when node TTL drains are allowed */
		node_ttl_strategy?: string | null;
		storage?: {
			/** The current provisioned disk size in bytes. Disks grow from and shrink to this size. Custom shards may have staff-set overrides */
			storage_bytes?: number | null;
			/** The maximum size in bytes disks may autoscale to */
			max_storage_bytes?: number | null;
			/** True when PlanetScale staff raised the limit above the organization default. The limit is read-only while this is set */
			max_storage_bytes_managed_by_staff?: boolean | null;
			/** The disk scaling strategy */
			disk_scaling_strategy?: string | null;
		} | null;
		/** The maximum number of shards rolled out in parallel. Null uses the infrastructure default of 1. Effective concurrency is capped at 32. */
		max_rollout?: number | null;
		replication_durability_constraints?: {
			/** The replication durability strategy */
			strategy?: string | null;
		} | null;
		vreplication_flags?: {
			/** Enable optimized inserts */
			optimize_inserts?: boolean | null;
			/** Allow no blob binlog row image */
			allow_no_blob_binlog_row_image?: boolean | null;
			/** Enable VPlayer batching */
			vplayer_batching?: boolean | null;
		} | null;
		throttler?: {
			/** Whether the keyspace throttler is enabled */
			enabled?: boolean | null;
			/** Replication lag in seconds that trips the throttler */
			threshold?: number | null;
		} | null;
		/** MySQL daemon configuration options */
		mysqld_options?: Record<string, PlanetScaleJsonValue> | null;
		/** VTTablet configuration options */
		vttablet_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'keyspaces.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'keyspaces.getKeyspace': {
		/** The ID of the keyspace */
		id?: string | null;
		/** Name of the keyspace */
		name?: string | null;
		/** The number of keyspace shards */
		shards?: number | null;
		/** If the keyspace is sharded */
		sharded?: boolean | null;
		/** If the keyspace uses an external datasource */
		external?: boolean | null;
		/** Total number of replicas in the keyspace */
		replicas?: number | null;
		/** Number of extra replicas in the keyspace */
		extra_replicas?: number | null;
		/** When the keyspace was created */
		created_at?: string | null;
		/** When the keyspace was last updated */
		updated_at?: string | null;
		/** The SKU representing the keyspace cluster size */
		cluster_name?: string | null;
		/** The SKU representing the keyspace cluster size for display */
		cluster_display_name?: string | null;
		/** Is the keyspace currently resizing */
		resizing?: boolean | null;
		/** True if the keyspace has an unfinished resize request */
		resize_in_progress?: boolean | null;
		/** Is the keyspace awaiting a resize */
		resize_pending?: boolean | null;
		/** Is the keyspace undergoing a config change */
		config_change_in_progress?: boolean | null;
		/** Is the keyspace provisioned and serving traffic */
		ready?: boolean | null;
		/** Is the keyspace running on metal instances */
		metal?: boolean | null;
		/** Is this the default keyspace for the branch */
		default?: boolean | null;
		/** Is this keyspace used in an import */
		imported?: boolean | null;
		/** Percentage of buffer pool memory allocated to vector indexes */
		vector_pool_allocation?: number | null;
		/** Controls when node TTL drains are allowed */
		node_ttl_strategy?: string | null;
		storage?: {
			/** The current provisioned disk size in bytes. Disks grow from and shrink to this size. Custom shards may have staff-set overrides */
			storage_bytes?: number | null;
			/** The maximum size in bytes disks may autoscale to */
			max_storage_bytes?: number | null;
			/** True when PlanetScale staff raised the limit above the organization default. The limit is read-only while this is set */
			max_storage_bytes_managed_by_staff?: boolean | null;
			/** The disk scaling strategy */
			disk_scaling_strategy?: string | null;
		} | null;
		/** The maximum number of shards rolled out in parallel. Null uses the infrastructure default of 1. Effective concurrency is capped at 32. */
		max_rollout?: number | null;
		replication_durability_constraints?: {
			/** The replication durability strategy */
			strategy?: string | null;
		} | null;
		vreplication_flags?: {
			/** Enable optimized inserts */
			optimize_inserts?: boolean | null;
			/** Allow no blob binlog row image */
			allow_no_blob_binlog_row_image?: boolean | null;
			/** Enable VPlayer batching */
			vplayer_batching?: boolean | null;
		} | null;
		throttler?: {
			/** Whether the keyspace throttler is enabled */
			enabled?: boolean | null;
			/** Replication lag in seconds that trips the throttler */
			threshold?: number | null;
		} | null;
		/** MySQL daemon configuration options */
		mysqld_options?: Record<string, PlanetScaleJsonValue> | null;
		/** VTTablet configuration options */
		vttablet_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'keyspaces.getKeyspaceRolloutStatus': {
		/** The name of the keyspace */
		name?: string | null;
		/** The current state of the rollout at the keyspace level */
		state?: string | null;
		shards?: Array<{
			/** The name of the shard */
			name?: string | null;
			/** The time at which the rollout started */
			last_rollout_started_at?: string | null;
			/** The time at which the rollout completed */
			last_rollout_finished_at?: string | null;
			/** The current state of the rollout at the shard level */
			state?: string | null;
		}> | null;
	};
	'keyspaces.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the keyspace */
			id?: string | null;
			/** Name of the keyspace */
			name?: string | null;
			/** The number of keyspace shards */
			shards?: number | null;
			/** If the keyspace is sharded */
			sharded?: boolean | null;
			/** If the keyspace uses an external datasource */
			external?: boolean | null;
			/** Total number of replicas in the keyspace */
			replicas?: number | null;
			/** Number of extra replicas in the keyspace */
			extra_replicas?: number | null;
			/** When the keyspace was created */
			created_at?: string | null;
			/** When the keyspace was last updated */
			updated_at?: string | null;
			/** The SKU representing the keyspace cluster size */
			cluster_name?: string | null;
			/** The SKU representing the keyspace cluster size for display */
			cluster_display_name?: string | null;
			/** Is the keyspace currently resizing */
			resizing?: boolean | null;
			/** True if the keyspace has an unfinished resize request */
			resize_in_progress?: boolean | null;
			/** Is the keyspace awaiting a resize */
			resize_pending?: boolean | null;
			/** Is the keyspace undergoing a config change */
			config_change_in_progress?: boolean | null;
			/** Is the keyspace provisioned and serving traffic */
			ready?: boolean | null;
			/** Is the keyspace running on metal instances */
			metal?: boolean | null;
			/** Is this the default keyspace for the branch */
			default?: boolean | null;
			/** Is this keyspace used in an import */
			imported?: boolean | null;
			/** Percentage of buffer pool memory allocated to vector indexes */
			vector_pool_allocation?: number | null;
			/** Controls when node TTL drains are allowed */
			node_ttl_strategy?: string | null;
			storage?: {
				/** The current provisioned disk size in bytes. Disks grow from and shrink to this size. Custom shards may have staff-set overrides */
				storage_bytes?: number | null;
				/** The maximum size in bytes disks may autoscale to */
				max_storage_bytes?: number | null;
				/** True when PlanetScale staff raised the limit above the organization default. The limit is read-only while this is set */
				max_storage_bytes_managed_by_staff?: boolean | null;
				/** The disk scaling strategy */
				disk_scaling_strategy?: string | null;
			} | null;
			/** The maximum number of shards rolled out in parallel. Null uses the infrastructure default of 1. Effective concurrency is capped at 32. */
			max_rollout?: number | null;
			replication_durability_constraints?: {
				/** The replication durability strategy */
				strategy?: string | null;
			} | null;
			vreplication_flags?: {
				/** Enable optimized inserts */
				optimize_inserts?: boolean | null;
				/** Allow no blob binlog row image */
				allow_no_blob_binlog_row_image?: boolean | null;
				/** Enable VPlayer batching */
				vplayer_batching?: boolean | null;
			} | null;
			throttler?: {
				/** Whether the keyspace throttler is enabled */
				enabled?: boolean | null;
				/** Replication lag in seconds that trips the throttler */
				threshold?: number | null;
			} | null;
			/** MySQL daemon configuration options */
			mysqld_options?: Record<string, PlanetScaleJsonValue> | null;
			/** VTTablet configuration options */
			vttablet_options?: Record<string, PlanetScaleJsonValue> | null;
		}> | null;
	};
	'keyspaces.update': {
		/** The ID of the keyspace */
		id?: string | null;
		/** Name of the keyspace */
		name?: string | null;
		/** The number of keyspace shards */
		shards?: number | null;
		/** If the keyspace is sharded */
		sharded?: boolean | null;
		/** If the keyspace uses an external datasource */
		external?: boolean | null;
		/** Total number of replicas in the keyspace */
		replicas?: number | null;
		/** Number of extra replicas in the keyspace */
		extra_replicas?: number | null;
		/** When the keyspace was created */
		created_at?: string | null;
		/** When the keyspace was last updated */
		updated_at?: string | null;
		/** The SKU representing the keyspace cluster size */
		cluster_name?: string | null;
		/** The SKU representing the keyspace cluster size for display */
		cluster_display_name?: string | null;
		/** Is the keyspace currently resizing */
		resizing?: boolean | null;
		/** True if the keyspace has an unfinished resize request */
		resize_in_progress?: boolean | null;
		/** Is the keyspace awaiting a resize */
		resize_pending?: boolean | null;
		/** Is the keyspace undergoing a config change */
		config_change_in_progress?: boolean | null;
		/** Is the keyspace provisioned and serving traffic */
		ready?: boolean | null;
		/** Is the keyspace running on metal instances */
		metal?: boolean | null;
		/** Is this the default keyspace for the branch */
		default?: boolean | null;
		/** Is this keyspace used in an import */
		imported?: boolean | null;
		/** Percentage of buffer pool memory allocated to vector indexes */
		vector_pool_allocation?: number | null;
		/** Controls when node TTL drains are allowed */
		node_ttl_strategy?: string | null;
		storage?: {
			/** The current provisioned disk size in bytes. Disks grow from and shrink to this size. Custom shards may have staff-set overrides */
			storage_bytes?: number | null;
			/** The maximum size in bytes disks may autoscale to */
			max_storage_bytes?: number | null;
			/** True when PlanetScale staff raised the limit above the organization default. The limit is read-only while this is set */
			max_storage_bytes_managed_by_staff?: boolean | null;
			/** The disk scaling strategy */
			disk_scaling_strategy?: string | null;
		} | null;
		/** The maximum number of shards rolled out in parallel. Null uses the infrastructure default of 1. Effective concurrency is capped at 32. */
		max_rollout?: number | null;
		replication_durability_constraints?: {
			/** The replication durability strategy */
			strategy?: string | null;
		} | null;
		vreplication_flags?: {
			/** Enable optimized inserts */
			optimize_inserts?: boolean | null;
			/** Allow no blob binlog row image */
			allow_no_blob_binlog_row_image?: boolean | null;
			/** Enable VPlayer batching */
			vplayer_batching?: boolean | null;
		} | null;
		throttler?: {
			/** Whether the keyspace throttler is enabled */
			enabled?: boolean | null;
			/** Replication lag in seconds that trips the throttler */
			threshold?: number | null;
		} | null;
		/** MySQL daemon configuration options */
		mysqld_options?: Record<string, PlanetScaleJsonValue> | null;
		/** VTTablet configuration options */
		vttablet_options?: Record<string, PlanetScaleJsonValue> | null;
	};
	'maintenanceEvents.get': {
		/** The ID of the maintenance event */
		id?: string | null;
		/** The state of the maintenance event */
		state?: string | null;
		/** What the maintenance changes */
		what?: string | null;
		/** Why the maintenance is needed */
		why?: string | null;
		/** The impact to expect while the maintenance runs */
		expected_impact?: string | null;
		/** Whether the maintenance is urgent and runs without waiting for the maintenance window */
		urgent?: boolean | null;
		/** Why the maintenance is urgent */
		urgent_reason?: string | null;
		/** When the maintenance is scheduled to run */
		scheduled_at?: string | null;
		/** The deadline by which the maintenance must run */
		not_after?: string | null;
		/** When the maintenance completed */
		completed_at?: string | null;
		/** How many more times the maintenance can be rescheduled */
		reschedules_remaining?: number | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** The times the maintenance can be rescheduled to */
		available_times?: Array<string> | null;
	};
	'maintenanceEvents.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the maintenance event */
			id?: string | null;
			/** The state of the maintenance event */
			state?: string | null;
			/** What the maintenance changes */
			what?: string | null;
			/** Why the maintenance is needed */
			why?: string | null;
			/** The impact to expect while the maintenance runs */
			expected_impact?: string | null;
			/** Whether the maintenance is urgent and runs without waiting for the maintenance window */
			urgent?: boolean | null;
			/** Why the maintenance is urgent */
			urgent_reason?: string | null;
			/** When the maintenance is scheduled to run */
			scheduled_at?: string | null;
			/** The deadline by which the maintenance must run */
			not_after?: string | null;
			/** When the maintenance completed */
			completed_at?: string | null;
			/** How many more times the maintenance can be rescheduled */
			reschedules_remaining?: number | null;
			branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** The times the maintenance can be rescheduled to */
			available_times?: Array<string> | null;
		}> | null;
	};
	'maintenanceEvents.rescheduleMaintenanceEvent': {
		/** The ID of the maintenance event */
		id?: string | null;
		/** The state of the maintenance event */
		state?: string | null;
		/** What the maintenance changes */
		what?: string | null;
		/** Why the maintenance is needed */
		why?: string | null;
		/** The impact to expect while the maintenance runs */
		expected_impact?: string | null;
		/** Whether the maintenance is urgent and runs without waiting for the maintenance window */
		urgent?: boolean | null;
		/** Why the maintenance is urgent */
		urgent_reason?: string | null;
		/** When the maintenance is scheduled to run */
		scheduled_at?: string | null;
		/** The deadline by which the maintenance must run */
		not_after?: string | null;
		/** When the maintenance completed */
		completed_at?: string | null;
		/** How many more times the maintenance can be rescheduled */
		reschedules_remaining?: number | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** The times the maintenance can be rescheduled to */
		available_times?: Array<string> | null;
	};
	'maintenanceSchedules.getBranchMaintenanceWindow': {
		/** The ID of the maintenance schedule */
		id?: string | null;
		/** The display name of the maintenance schedule */
		name?: string | null;
		/** When the maintenance schedule was created */
		created_at?: string | null;
		/** When the maintenance schedule was last updated */
		updated_at?: string | null;
		/** When the last maintenance window started */
		last_window_datetime?: string | null;
		/** When the next maintenance window is scheduled */
		next_window_datetime?: string | null;
		/** The duration of the maintenance window in hours */
		duration?: number | null;
		/** Day of the week (0 = Sunday, 6 = Saturday, 7 = every day) */
		day?: number | null;
		/** Hour of the day in UTC (0-23) */
		hour?: number | null;
		/** Week of the month for monthly schedules (0-3) */
		week?: number | null;
		/** The frequency value of the maintenance schedule */
		frequency_value?: number | null;
		/** The frequency unit of the maintenance schedule */
		frequency_unit?: string | null;
		/** Whether the maintenance schedule is enabled */
		enabled?: boolean | null;
		/** When a one-time maintenance schedule expires */
		expires_at?: string | null;
		/** The deadline for a required maintenance schedule */
		deadline_at?: string | null;
		/** Whether the maintenance schedule is required */
		required?: boolean | null;
		/** Whether there is a pending Vitess version update */
		pending_vitess_version_update?: boolean | null;
		/** The pending Vitess version, if any */
		pending_vitess_version?: string | null;
		/** Whether there is a pending MySQL version update */
		pending_mysql_version_update?: boolean | null;
		/** The pending MySQL version, if any */
		pending_mysql_version?: string | null;
	};
	'maintenanceSchedules.getMaintenanceSchedule': {
		/** The ID of the maintenance schedule */
		id?: string | null;
		/** The display name of the maintenance schedule */
		name?: string | null;
		/** When the maintenance schedule was created */
		created_at?: string | null;
		/** When the maintenance schedule was last updated */
		updated_at?: string | null;
		/** When the last maintenance window started */
		last_window_datetime?: string | null;
		/** When the next maintenance window is scheduled */
		next_window_datetime?: string | null;
		/** The duration of the maintenance window in hours */
		duration?: number | null;
		/** Day of the week (0 = Sunday, 6 = Saturday, 7 = every day) */
		day?: number | null;
		/** Hour of the day in UTC (0-23) */
		hour?: number | null;
		/** Week of the month for monthly schedules (0-3) */
		week?: number | null;
		/** The frequency value of the maintenance schedule */
		frequency_value?: number | null;
		/** The frequency unit of the maintenance schedule */
		frequency_unit?: string | null;
		/** Whether the maintenance schedule is enabled */
		enabled?: boolean | null;
		/** When a one-time maintenance schedule expires */
		expires_at?: string | null;
		/** The deadline for a required maintenance schedule */
		deadline_at?: string | null;
		/** Whether the maintenance schedule is required */
		required?: boolean | null;
		/** Whether there is a pending Vitess version update */
		pending_vitess_version_update?: boolean | null;
		/** The pending Vitess version, if any */
		pending_vitess_version?: string | null;
		/** Whether there is a pending MySQL version update */
		pending_mysql_version_update?: boolean | null;
		/** The pending MySQL version, if any */
		pending_mysql_version?: string | null;
	};
	'maintenanceSchedules.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the maintenance schedule */
			id?: string | null;
			/** The display name of the maintenance schedule */
			name?: string | null;
			/** When the maintenance schedule was created */
			created_at?: string | null;
			/** When the maintenance schedule was last updated */
			updated_at?: string | null;
			/** When the last maintenance window started */
			last_window_datetime?: string | null;
			/** When the next maintenance window is scheduled */
			next_window_datetime?: string | null;
			/** The duration of the maintenance window in hours */
			duration?: number | null;
			/** Day of the week (0 = Sunday, 6 = Saturday, 7 = every day) */
			day?: number | null;
			/** Hour of the day in UTC (0-23) */
			hour?: number | null;
			/** Week of the month for monthly schedules (0-3) */
			week?: number | null;
			/** The frequency value of the maintenance schedule */
			frequency_value?: number | null;
			/** The frequency unit of the maintenance schedule */
			frequency_unit?: string | null;
			/** Whether the maintenance schedule is enabled */
			enabled?: boolean | null;
			/** When a one-time maintenance schedule expires */
			expires_at?: string | null;
			/** The deadline for a required maintenance schedule */
			deadline_at?: string | null;
			/** Whether the maintenance schedule is required */
			required?: boolean | null;
			/** Whether there is a pending Vitess version update */
			pending_vitess_version_update?: boolean | null;
			/** The pending Vitess version, if any */
			pending_vitess_version?: string | null;
			/** Whether there is a pending MySQL version update */
			pending_mysql_version_update?: boolean | null;
			/** The pending MySQL version, if any */
			pending_mysql_version?: string | null;
		}> | null;
	};
	'maintenanceSchedules.updateBranchMaintenanceWindow': {
		/** The ID of the maintenance schedule */
		id?: string | null;
		/** The display name of the maintenance schedule */
		name?: string | null;
		/** When the maintenance schedule was created */
		created_at?: string | null;
		/** When the maintenance schedule was last updated */
		updated_at?: string | null;
		/** When the last maintenance window started */
		last_window_datetime?: string | null;
		/** When the next maintenance window is scheduled */
		next_window_datetime?: string | null;
		/** The duration of the maintenance window in hours */
		duration?: number | null;
		/** Day of the week (0 = Sunday, 6 = Saturday, 7 = every day) */
		day?: number | null;
		/** Hour of the day in UTC (0-23) */
		hour?: number | null;
		/** Week of the month for monthly schedules (0-3) */
		week?: number | null;
		/** The frequency value of the maintenance schedule */
		frequency_value?: number | null;
		/** The frequency unit of the maintenance schedule */
		frequency_unit?: string | null;
		/** Whether the maintenance schedule is enabled */
		enabled?: boolean | null;
		/** When a one-time maintenance schedule expires */
		expires_at?: string | null;
		/** The deadline for a required maintenance schedule */
		deadline_at?: string | null;
		/** Whether the maintenance schedule is required */
		required?: boolean | null;
		/** Whether there is a pending Vitess version update */
		pending_vitess_version_update?: boolean | null;
		/** The pending Vitess version, if any */
		pending_vitess_version?: string | null;
		/** Whether there is a pending MySQL version update */
		pending_mysql_version_update?: boolean | null;
		/** The pending MySQL version, if any */
		pending_mysql_version?: string | null;
	};
	'maintenanceSchedules.updateMaintenanceSchedule': {
		/** The ID of the maintenance schedule */
		id?: string | null;
		/** The display name of the maintenance schedule */
		name?: string | null;
		/** When the maintenance schedule was created */
		created_at?: string | null;
		/** When the maintenance schedule was last updated */
		updated_at?: string | null;
		/** When the last maintenance window started */
		last_window_datetime?: string | null;
		/** When the next maintenance window is scheduled */
		next_window_datetime?: string | null;
		/** The duration of the maintenance window in hours */
		duration?: number | null;
		/** Day of the week (0 = Sunday, 6 = Saturday, 7 = every day) */
		day?: number | null;
		/** Hour of the day in UTC (0-23) */
		hour?: number | null;
		/** Week of the month for monthly schedules (0-3) */
		week?: number | null;
		/** The frequency value of the maintenance schedule */
		frequency_value?: number | null;
		/** The frequency unit of the maintenance schedule */
		frequency_unit?: string | null;
		/** Whether the maintenance schedule is enabled */
		enabled?: boolean | null;
		/** When a one-time maintenance schedule expires */
		expires_at?: string | null;
		/** The deadline for a required maintenance schedule */
		deadline_at?: string | null;
		/** Whether the maintenance schedule is required */
		required?: boolean | null;
		/** Whether there is a pending Vitess version update */
		pending_vitess_version_update?: boolean | null;
		/** The pending Vitess version, if any */
		pending_vitess_version?: string | null;
		/** Whether there is a pending MySQL version update */
		pending_mysql_version_update?: boolean | null;
		/** The pending MySQL version, if any */
		pending_mysql_version?: string | null;
	};
	'maintenanceWindows.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the maintenance window */
			id?: string | null;
			/** When the maintenance window was created */
			created_at?: string | null;
			/** When the maintenance window was last updated */
			updated_at?: string | null;
			/** When the maintenance window started */
			started_at?: string | null;
			/** When the maintenance window finished */
			finished_at?: string | null;
		}> | null;
	};
	'members.get': {
		/** The ID of the membership */
		id?: string | null;
		user?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		/** The role of the user in the organization. A built-in name (admin, member, analyst) or a custom role slug. */
		role?: string | null;
		/** When the membership was created */
		created_at?: string | null;
		/** When the membership was last updated */
		updated_at?: string | null;
	};
	'members.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the membership */
			id?: string | null;
			user?: {
				/** The ID of the user */
				id?: string | null;
				/** The display name of the user */
				display_name?: string | null;
				/** The name of the user */
				name?: string | null;
				/** The email of the user */
				email?: string | null;
				/** The URL source of the user's avatar */
				avatar_url?: string | null;
				/** When the user was created */
				created_at?: string | null;
				/** When the user was last updated */
				updated_at?: string | null;
				/** Whether or not the user has configured two factor authentication */
				two_factor_auth_configured?: boolean | null;
				default_organization?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
				/** Whether or not the user is managed by SSO. */
				sso?: boolean | null;
				/** Whether or not the user is managed by an authentication provider. */
				managed?: boolean | null;
				/** Whether or not the user is managed by a SSO directory. */
				directory_managed?: boolean | null;
				/** Whether or not the user is verified by email. */
				email_verified?: boolean | null;
			} | null;
			/** The role of the user in the organization. A built-in name (admin, member, analyst) or a custom role slug. */
			role?: string | null;
			/** When the membership was created */
			created_at?: string | null;
			/** When the membership was last updated */
			updated_at?: string | null;
		}> | null;
	};
	'members.removeOrganizationMember': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'members.update': {
		/** The ID of the membership */
		id?: string | null;
		user?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		/** The role of the user in the organization. A built-in name (admin, member, analyst) or a custom role slug. */
		role?: string | null;
		/** When the membership was created */
		created_at?: string | null;
		/** When the membership was last updated */
		updated_at?: string | null;
	};
	'metrics.getBranchKeyspaceTableMetrics': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.getBranchMetrics': {
		/** The metrics response type */
		type?: string | null;
		/** The start of the time range for the metric series */
		start_date?: string | null;
		/** The end of the time range for the metric series */
		end_date?: string | null;
		/** The step interval in seconds between data points */
		interval?: number | null;
		series?: Array<{
			/** The time-series response type */
			type?: string | null;
			/** The name of the metric */
			metric?: string | null;
			/** A human-readable label for the time series */
			label?: string | null;
			/** Key/value labels, also known as tags, identifying the time series */
			labels?: Record<string, PlanetScaleJsonValue> | null;
			/** Sampled data points as [Unix timestamp, value] pairs */
			points?: Array<Array<number>> | null;
		}> | null;
	};
	'metrics.getBranchQueryMetrics': {
		/** The metrics response type */
		type?: string | null;
		/** The start of the time range for the metric series */
		start_date?: string | null;
		/** The end of the time range for the metric series */
		end_date?: string | null;
		/** The step interval in seconds between data points */
		interval?: number | null;
		series?: Array<{
			/** The time-series response type */
			type?: string | null;
			/** The name of the metric */
			metric?: string | null;
			/** A human-readable label for the time series */
			label?: string | null;
			/** Key/value labels, also known as tags, identifying the time series */
			labels?: Record<string, PlanetScaleJsonValue> | null;
			/** Sampled data points as [Unix timestamp, value] pairs */
			points?: Array<Array<number>> | null;
		}> | null;
	};
	'metrics.getBranchTableMetrics': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'metrics.getBranchTagMetrics': {
		/** The metrics response type */
		type?: string | null;
		/** The start of the time range for the metric series */
		start_date?: string | null;
		/** The end of the time range for the metric series */
		end_date?: string | null;
		/** The step interval in seconds between data points */
		interval?: number | null;
		series?: Array<{
			/** The time-series response type */
			type?: string | null;
			/** The name of the metric */
			metric?: string | null;
			/** A human-readable label for the time series */
			label?: string | null;
			/** Key/value labels, also known as tags, identifying the time series */
			labels?: Record<string, PlanetScaleJsonValue> | null;
			/** Sampled data points as [Unix timestamp, value] pairs */
			points?: Array<Array<number>> | null;
		}> | null;
	};
	'metrics.getInstantBranchMetrics': {
		/** The metrics response type */
		type?: string | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		metrics?: Array<{
			/** The metric name */
			metric?: string | null;
			/** A human-readable metric label */
			label?: string | null;
			values?: Array<{
				/** Pod name */
				pod?: string | null;
				/** Postgres role (primary or replica) */
				role?: string | null;
				/** Current metric value */
				value?: number | null;
			}> | null;
		}> | null;
	};
	'metrics.getInstantTabletMetrics': {
		/** The metrics response type */
		type?: string | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		metrics?: Array<{
			/** The metric name */
			metric?: string | null;
			/** A human-readable metric label */
			label?: string | null;
			values?: Array<{
				/** Pod name */
				pod?: string | null;
				/** Postgres role (primary or replica) */
				role?: string | null;
				/** Current metric value */
				value?: number | null;
			}> | null;
		}> | null;
	};
	'metrics.getTabletMetrics': {
		/** The metrics response type */
		type?: string | null;
		/** The start of the time range for the metric series */
		start_date?: string | null;
		/** The end of the time range for the metric series */
		end_date?: string | null;
		/** The step interval in seconds between data points */
		interval?: number | null;
		series?: Array<{
			/** The time-series response type */
			type?: string | null;
			/** The name of the metric */
			metric?: string | null;
			/** A human-readable label for the time series */
			label?: string | null;
			/** Key/value labels, also known as tags, identifying the time series */
			labels?: Record<string, PlanetScaleJsonValue> | null;
			/** Sampled data points as [Unix timestamp, value] pairs */
			points?: Array<Array<number>> | null;
		}> | null;
	};
	'moveTables.cancelMoveTablesWorkflow': {
		/** The ID of the vtctld operation. Poll the vtctld operation endpoint for its result. */
		id?: string | null;
	};
	'moveTables.completeMoveTablesWorkflow': {
		/** The ID of the vtctld operation. Poll the vtctld operation endpoint for its result. */
		id?: string | null;
	};
	'moveTables.create': {
		/** The ID of the vtctld operation. Poll the vtctld operation endpoint for its result. */
		id?: string | null;
	};
	'moveTables.getMoveTablesWorkflow': {
		data?: {
			/** The workflows Vitess reports for the target keyspace */
			workflows?: Array<Record<string, PlanetScaleJsonValue>> | null;
		} | null;
	};
	'moveTables.getMoveTablesWorkflowStatus': {
		data?: {
			/** Human-readable summary of the workflow's current traffic state */
			traffic_state?: string | null;
			/** VReplication table copy progress, keyed by table name */
			table_copy_state?: {
				[key: string]: {
					rows_copied?: number | null;
					rows_total?: number | null;
					rows_percentage?: number | null;
					bytes_copied?: number | null;
					bytes_total?: number | null;
					bytes_percentage?: number | null;
				};
			} | null;
			/** VReplication stream status, keyed by Vitess keyspace/shard */
			shard_streams?: {
				[key: string]: Record<string, PlanetScaleJsonValue>;
			} | null;
		} | null;
	};
	'moveTables.list': {
		data?: {
			/** MoveTables workflows reported by Vitess */
			workflows?: Array<Record<string, PlanetScaleJsonValue>> | null;
		} | null;
	};
	'moveTables.reverseTrafficMoveTablesWorkflow': {
		/** The ID of the vtctld operation. Poll the vtctld operation endpoint for its result. */
		id?: string | null;
	};
	'moveTables.startListMoveTablesWorkflows': {
		/** One vtctld operation ID per keyspace. Poll the vtctld operation endpoint for each result. */
		ids?: Array<string> | null;
	};
	'moveTables.startMoveTablesWorkflow': {
		data?: {
			/** Human-readable summary of the start result */
			summary?: string | null;
		} | null;
	};
	'moveTables.stopMoveTablesWorkflow': {
		data?: {
			/** Human-readable summary of the stop result */
			summary?: string | null;
		} | null;
	};
	'moveTables.switchTrafficMoveTablesWorkflow': {
		/** The ID of the vtctld operation. Poll the vtctld operation endpoint for its result. */
		id?: string | null;
	};
	'nekiAdminChangeRequests.cancelAdminChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiAdminChangeRequests.get': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiAdminChangeRequests.list': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiAdminParameters.list': Array<{
		/** The ID of the parameter */
		id?: string | null;
		/** The name of the parameter */
		name?: string | null;
		/** The display name of the parameter */
		display_name?: string | null;
		/** The namespace of the parameter */
		namespace?: string | null;
		/** Whether the parameter is advanced */
		advanced?: boolean | null;
		/** Whether the parameter is internal and cannot be changed */
		internal?: boolean | null;
		/** The category of the parameter */
		category?: string | null;
		/** The description of the parameter */
		description?: string | null;
		/** The type of the parameter */
		parameter_type?: string | null;
		/** The default value of the parameter */
		default_value?: string | null;
		/** Whether the parameter is disabled */
		disabled?: boolean | null;
		/** The update required before the parameter can be configured */
		requires_update?: string | null;
		/** The configured value of the parameter */
		value?: string | null;
		/** Whether the parameter is required */
		required?: boolean | null;
		/** When the parameter was created */
		created_at?: string | null;
		/** When the parameter was last updated */
		updated_at?: string | null;
		/** Whether processes require a server restart after the parameter changes */
		restart?: boolean | null;
		/** The maximum value of the parameter, e.g. `800` or `1h` */
		max?: string | null;
		/** The minimum value of the parameter, e.g. `0` or `1ms` */
		min?: string | null;
		/** Options, including disabled ones, for the parameter value. Null means unset */
		options?: Array<string> | null;
		/** The units of the parameter value */
		units?: Array<string> | null;
		/** The URL of the parameter */
		url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	}>;
	'nekiAdmins.get': {
		/** The ID of the admin */
		id?: string | null;
		sku?: {
			/** The name of the Neki admin SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki admin SKU */
			sort_order?: number | null;
		} | null;
		/** The admin size SKU name */
		admin_size?: string | null;
		/** The current state of the admin */
		state?: string | null;
		/** When the admin was created */
		created_at?: string | null;
		/** When the admin was last updated */
		updated_at?: string | null;
	};
	'nekiAdmins.list': Array<{
		/** The name of the Neki admin SKU */
		name?: string | null;
		/** The display name */
		display_name?: string | null;
		/** The CPU allocation */
		cpu?: string | null;
		/** The amount of memory in bytes */
		ram?: number | null;
		/** The sort order of the Neki admin SKU */
		sort_order?: number | null;
	}>;
	'nekiAdmins.update': {
		/** The ID of the admin */
		id?: string | null;
		sku?: {
			/** The name of the Neki admin SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki admin SKU */
			sort_order?: number | null;
		} | null;
		/** The admin size SKU name */
		admin_size?: string | null;
		/** The current state of the admin */
		state?: string | null;
		/** When the admin was created */
		created_at?: string | null;
		/** When the admin was last updated */
		updated_at?: string | null;
	};
	'nekiDefaultShardConfigurationProfiles.get': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiRouterChangeRequests.cancelRouterChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiRouterChangeRequests.get': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiRouterChangeRequests.list': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiRouterParameters.list': Array<{
		/** The ID of the parameter */
		id?: string | null;
		/** The name of the parameter */
		name?: string | null;
		/** The display name of the parameter */
		display_name?: string | null;
		/** The namespace of the parameter */
		namespace?: string | null;
		/** Whether the parameter is advanced */
		advanced?: boolean | null;
		/** Whether the parameter is internal and cannot be changed */
		internal?: boolean | null;
		/** The category of the parameter */
		category?: string | null;
		/** The description of the parameter */
		description?: string | null;
		/** The type of the parameter */
		parameter_type?: string | null;
		/** The default value of the parameter */
		default_value?: string | null;
		/** Whether the parameter is disabled */
		disabled?: boolean | null;
		/** The update required before the parameter can be configured */
		requires_update?: string | null;
		/** The configured value of the parameter */
		value?: string | null;
		/** Whether the parameter is required */
		required?: boolean | null;
		/** When the parameter was created */
		created_at?: string | null;
		/** When the parameter was last updated */
		updated_at?: string | null;
		/** Whether processes require a server restart after the parameter changes */
		restart?: boolean | null;
		/** The maximum value of the parameter, e.g. `800` or `1h` */
		max?: string | null;
		/** The minimum value of the parameter, e.g. `0` or `1ms` */
		min?: string | null;
		/** Options, including disabled ones, for the parameter value. Null means unset */
		options?: Array<string> | null;
		/** The units of the parameter value */
		units?: Array<string> | null;
		/** The URL of the parameter */
		url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	}>;
	'nekiRouters.create': {
		/** The ID of the router */
		id?: string | null;
		/** The name of the router */
		name?: string | null;
		/** Whether this is the default router */
		default?: boolean | null;
		sku?: {
			/** The name of the Neki router SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki router SKU */
			sort_order?: number | null;
			/** The monthly rate for the SKU */
			rate?: number | null;
			/** Whether or not the router SKU is enabled for the organization */
			enabled?: boolean | null;
		} | null;
		/** The router size SKU name */
		router_size?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean | null;
		/** The maximum count of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number | null;
		/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
		target_cpu_utilization?: number | null;
		/** The current state of the router */
		state?: string | null;
		/** When the router was created */
		created_at?: string | null;
		/** When the router was last updated */
		updated_at?: string | null;
	};
	'nekiRouters.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiRouters.get': {
		/** The ID of the router */
		id?: string | null;
		/** The name of the router */
		name?: string | null;
		/** Whether this is the default router */
		default?: boolean | null;
		sku?: {
			/** The name of the Neki router SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki router SKU */
			sort_order?: number | null;
			/** The monthly rate for the SKU */
			rate?: number | null;
			/** Whether or not the router SKU is enabled for the organization */
			enabled?: boolean | null;
		} | null;
		/** The router size SKU name */
		router_size?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean | null;
		/** The maximum count of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number | null;
		/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
		target_cpu_utilization?: number | null;
		/** The current state of the router */
		state?: string | null;
		/** When the router was created */
		created_at?: string | null;
		/** When the router was last updated */
		updated_at?: string | null;
	};
	'nekiRouters.listRouterSizeSkus': Array<{
		/** The name of the Neki router SKU */
		name?: string | null;
		/** The display name */
		display_name?: string | null;
		/** The CPU allocation */
		cpu?: string | null;
		/** The amount of memory in bytes */
		ram?: number | null;
		/** The sort order of the Neki router SKU */
		sort_order?: number | null;
		/** The monthly rate for the SKU */
		rate?: number | null;
		/** Whether or not the router SKU is enabled for the organization */
		enabled?: boolean | null;
	}>;
	'nekiRouters.listRouters': Array<{
		/** The ID of the router */
		id?: string | null;
		/** The name of the router */
		name?: string | null;
		/** Whether this is the default router */
		default?: boolean | null;
		sku?: {
			/** The name of the Neki router SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki router SKU */
			sort_order?: number | null;
			/** The monthly rate for the SKU */
			rate?: number | null;
			/** Whether or not the router SKU is enabled for the organization */
			enabled?: boolean | null;
		} | null;
		/** The router size SKU name */
		router_size?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean | null;
		/** The maximum count of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number | null;
		/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
		target_cpu_utilization?: number | null;
		/** The current state of the router */
		state?: string | null;
		/** When the router was created */
		created_at?: string | null;
		/** When the router was last updated */
		updated_at?: string | null;
	}>;
	'nekiRouters.update': {
		/** The ID of the router */
		id?: string | null;
		/** The name of the router */
		name?: string | null;
		/** Whether this is the default router */
		default?: boolean | null;
		sku?: {
			/** The name of the Neki router SKU */
			name?: string | null;
			/** The display name */
			display_name?: string | null;
			/** The CPU allocation */
			cpu?: string | null;
			/** The amount of memory in bytes */
			ram?: number | null;
			/** The sort order of the Neki router SKU */
			sort_order?: number | null;
			/** The monthly rate for the SKU */
			rate?: number | null;
			/** Whether or not the router SKU is enabled for the organization */
			enabled?: boolean | null;
		} | null;
		/** The router size SKU name */
		router_size?: string | null;
		/** The count of replicas in each cell */
		replicas_per_cell?: number | null;
		/** Whether the router scales horizontally within each cell */
		autoscaling?: boolean | null;
		/** The maximum count of replicas in each cell when autoscaling */
		max_replicas_per_cell?: number | null;
		/** The target average CPU utilization percentage when autoscaling, one of 40, 50, 60 or 70 */
		target_cpu_utilization?: number | null;
		/** The current state of the router */
		state?: string | null;
		/** When the router was created */
		created_at?: string | null;
		/** When the router was last updated */
		updated_at?: string | null;
	};
	'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfileChangeRequests.get': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfileChangeRequests.list': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfileExtensions.list': Array<{
		/** The name of the extension */
		name?: string | null;
		/** Whether the extension can be enabled or disabled by the configuration profile */
		can_enable?: boolean | null;
		/** The description of the extension */
		description?: string | null;
		/** Whether the extension is enabled by the configuration profile */
		enabled?: boolean | null;
		/** The internal state of the extension */
		internal?: boolean | null;
		parameters?: Array<{
			/** The ID of the parameter */
			id?: string | null;
			/** The name of the parameter */
			name?: string | null;
			/** The display name of the parameter */
			display_name?: string | null;
			/** The namespace of the parameter */
			namespace?: string | null;
			/** Whether the parameter is advanced */
			advanced?: boolean | null;
			/** Whether the parameter is internal and cannot be changed */
			internal?: boolean | null;
			/** The category of the parameter */
			category?: string | null;
			/** The description of the parameter */
			description?: string | null;
			/** The type of the parameter */
			parameter_type?: string | null;
			/** The default value of the parameter */
			default_value?: string | null;
			/** Whether the parameter is disabled */
			disabled?: boolean | null;
			/** The update required before the parameter can be configured */
			requires_update?: string | null;
			/** The configured value of the parameter */
			value?: string | null;
			/** Whether the parameter is required */
			required?: boolean | null;
			/** When the parameter was created */
			created_at?: string | null;
			/** When the parameter was last updated */
			updated_at?: string | null;
			/** Whether processes require a server restart after the parameter changes */
			restart?: boolean | null;
			/** The maximum value of the parameter, e.g. `800` or `1h` */
			max?: string | null;
			/** The minimum value of the parameter, e.g. `0` or `1ms` */
			min?: string | null;
			/** Options, including disabled ones, for the parameter value. Null means unset */
			options?: Array<string> | null;
			/** The units of the parameter value */
			units?: Array<string> | null;
			/** The URL of the parameter */
			url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
		/** The update required before the extension can be used */
		requires_update?: string | null;
		/** The URL of the extension */
		url?: string | null;
	}>;
	'nekiShardConfigurationProfileParameters.list': Array<{
		/** The ID of the parameter */
		id?: string | null;
		/** The name of the parameter */
		name?: string | null;
		/** The display name of the parameter */
		display_name?: string | null;
		/** The namespace of the parameter */
		namespace?: string | null;
		/** Whether the parameter is advanced */
		advanced?: boolean | null;
		/** Whether the parameter is internal and cannot be changed */
		internal?: boolean | null;
		/** The category of the parameter */
		category?: string | null;
		/** The description of the parameter */
		description?: string | null;
		/** The type of the parameter */
		parameter_type?: string | null;
		/** The default value of the parameter */
		default_value?: string | null;
		/** Whether the parameter is disabled */
		disabled?: boolean | null;
		/** The update required before the parameter can be configured */
		requires_update?: string | null;
		/** The configured value of the parameter */
		value?: string | null;
		/** Whether the parameter is required */
		required?: boolean | null;
		/** When the parameter was created */
		created_at?: string | null;
		/** When the parameter was last updated */
		updated_at?: string | null;
		/** Whether processes require a server restart after the parameter changes */
		restart?: boolean | null;
		/** The maximum value of the parameter, e.g. `800` or `1h` */
		max?: string | null;
		/** The minimum value of the parameter, e.g. `0` or `1ms` */
		min?: string | null;
		/** Options, including disabled ones, for the parameter value. Null means unset */
		options?: Array<string> | null;
		/** The units of the parameter value */
		units?: Array<string> | null;
		/** The URL of the parameter */
		url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	}>;
	'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards': Array<{
		/** The public ID of the shard */
		id?: string | null;
		/** One of assigned, unchanged, or failed */
		status?: string | null;
		/** The assignment error */
		error?: Record<string, PlanetScaleJsonValue> | null;
	}>;
	'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards': {
		/** The number of shards created */
		created?: number | null;
		/** The public IDs of the created shards */
		shard_ids?: Array<string> | null;
	};
	'nekiShardConfigurationProfileShards.create': {
		/** The ID of the shard */
		id?: string | null;
		/** The name of the shard */
		name?: string | null;
		/** The display name of the shard */
		display_name?: string | null;
		/** The name of the configuration profile */
		configuration_profile?: string | null;
		/** When the shard was created */
		created_at?: string | null;
		/** Whether the shard has been created on the cluster */
		ready?: boolean | null;
		/** Whether the shard is the authoritative shard of the cluster */
		authoritative?: boolean | null;
	};
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfileShards.get': {
		/** The ID of the shard */
		id?: string | null;
		/** The name of the shard */
		name?: string | null;
		/** The display name of the shard */
		display_name?: string | null;
		/** The name of the configuration profile */
		configuration_profile?: string | null;
		/** When the shard was created */
		created_at?: string | null;
		/** Whether the shard has been created on the cluster */
		ready?: boolean | null;
		/** Whether the shard is the authoritative shard of the cluster */
		authoritative?: boolean | null;
	};
	'nekiShardConfigurationProfileShards.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the shard */
			id?: string | null;
			/** The name of the shard */
			name?: string | null;
			/** The display name of the shard */
			display_name?: string | null;
			/** The name of the configuration profile */
			configuration_profile?: string | null;
			/** When the shard was created */
			created_at?: string | null;
			/** Whether the shard has been created on the cluster */
			ready?: boolean | null;
			/** Whether the shard is the authoritative shard of the cluster */
			authoritative?: boolean | null;
		}> | null;
	};
	'nekiShardConfigurationProfileShards.update': {
		/** The ID of the shard */
		id?: string | null;
		/** The name of the shard */
		name?: string | null;
		/** The display name of the shard */
		display_name?: string | null;
		/** The name of the configuration profile */
		configuration_profile?: string | null;
		/** When the shard was created */
		created_at?: string | null;
		/** Whether the shard has been created on the cluster */
		ready?: boolean | null;
		/** Whether the shard is the authoritative shard of the cluster */
		authoritative?: boolean | null;
	};
	'nekiShardConfigurationProfiles.create': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiShardConfigurationProfiles.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiShardConfigurationProfiles.get': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiShardConfigurationProfiles.list': Array<{
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	}>;
	'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShardConfigurationProfiles.update': {
		/** The ID of the configuration profile */
		id?: string | null;
		/** The name of the configuration profile */
		name?: string | null;
		/** The architecture of the cluster size SKU */
		architecture?: string | null;
		/** The name of the cluster size SKU */
		cluster_size?: string | null;
		/** The display name of the cluster size SKU */
		cluster_display_name?: string | null;
		/** Whether this is the default configuration profile */
		default?: boolean | null;
		/** Whether shards using this configuration profile use metal instances */
		metal?: boolean | null;
		/** The number of replicas for shards using this configuration profile */
		replicas?: number | null;
		/** The number of read-only replicas for shards using this configuration profile */
		read_only_replicas?: number | null;
		/** The PostgreSQL image used by the configuration profile */
		postgres_image_version?: string | null;
		/** The latest PostgreSQL image available to the configuration profile */
		latest_postgres_image_version?: string | null;
		/** The PostgreSQL major version used by the configuration profile */
		postgres_major_version?: number | null;
		/** The PostgreSQL minor version used by the configuration profile */
		postgres_minor_version?: number | null;
		/** The latest PostgreSQL minor version available to the configuration profile */
		latest_postgres_minor_version?: number | null;
		/** The number of shards using this configuration profile */
		shards?: number | null;
		storage?: {
			/** The minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The maximum storage size in bytes for autoscaling */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The storage IOPS */
			storage_iops?: number | null;
			/** The storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
		} | null;
		/** The current state of the configuration profile */
		state?: string | null;
		/** When the configuration profile was created */
		created_at?: string | null;
		/** When the configuration profile was last updated */
		updated_at?: string | null;
	};
	'nekiShards.create': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShards.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'nekiShards.get': {
		/** The ID of the shard */
		id?: string | null;
		/** The name of the shard */
		name?: string | null;
		/** The display name of the shard */
		display_name?: string | null;
		/** The name of the configuration profile */
		configuration_profile?: string | null;
		/** When the shard was created */
		created_at?: string | null;
		/** Whether the shard has been created on the cluster */
		ready?: boolean | null;
		/** Whether the shard is the authoritative shard of the cluster */
		authoritative?: boolean | null;
	};
	'nekiShards.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the shard */
			id?: string | null;
			/** The name of the shard */
			name?: string | null;
			/** The display name of the shard */
			display_name?: string | null;
			/** The name of the configuration profile */
			configuration_profile?: string | null;
			/** When the shard was created */
			created_at?: string | null;
			/** Whether the shard has been created on the cluster */
			ready?: boolean | null;
			/** Whether the shard is the authoritative shard of the cluster */
			authoritative?: boolean | null;
		}> | null;
	};
	'nekiShards.update': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'oAuthApplications.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'oAuthApplications.getOauthApplication': {
		/** The ID of the app */
		id?: string | null;
		/** The name of the app */
		name?: string | null;
		/** The redirect URI of the OAuth application */
		redirect_uri?: string | null;
		/** The domain of the OAuth application. Used for verification of a valid redirect uri */
		domain?: string | null;
		/** When the OAuth application was created */
		created_at?: string | null;
		/** When the OAuth application was last updated */
		updated_at?: string | null;
		/** The scopes that the OAuth application requires on a user account, as a space-separated string */
		scopes?: string | null;
		/** The image source for the OAuth application's avatar */
		avatar?: string | null;
		/** The OAuth application's unique client id */
		client_id?: string | null;
		/** The number of tokens issued by the OAuth application */
		tokens?: number | null;
		/** Whether the OAuth application was created via Dynamic Client Registration */
		dcr?: boolean | null;
		/** Whether the OAuth application is limited to authorizing a single organization */
		single_org_authorization?: boolean | null;
		/** Whether the OAuth application requires at least one organization to be authorized */
		requires_org_scope?: boolean | null;
		/** Scopes grouped by resource type (database, organization, branch, user) with scope and description */
		scopes_by_resource?: Record<string, PlanetScaleJsonValue> | null;
		/** All available scopes grouped by resource type with scope, description, and selected */
		all_scopes_by_resource?: Record<string, PlanetScaleJsonValue> | null;
		/** MCP tool groups (id, label, section, tools, scopes, parent_id, default_enabled) selectable when authorizing a DCR app; only present for DCR apps. Database-section groups also carry org_scopes, the organization-tier scope names granting the group across all databases in an organization; it is… */
		mcp_tool_groups?: Array<Record<string, PlanetScaleJsonValue>> | null;
	};
	'oAuthApplications.getOauthToken': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'oAuthApplications.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the app */
			id?: string | null;
			/** The name of the app */
			name?: string | null;
			/** The redirect URI of the OAuth application */
			redirect_uri?: string | null;
			/** The domain of the OAuth application. Used for verification of a valid redirect uri */
			domain?: string | null;
			/** When the OAuth application was created */
			created_at?: string | null;
			/** When the OAuth application was last updated */
			updated_at?: string | null;
			/** The scopes that the OAuth application requires on a user account, as a space-separated string */
			scopes?: string | null;
			/** The image source for the OAuth application's avatar */
			avatar?: string | null;
			/** The OAuth application's unique client id */
			client_id?: string | null;
			/** The number of tokens issued by the OAuth application */
			tokens?: number | null;
			/** Whether the OAuth application was created via Dynamic Client Registration */
			dcr?: boolean | null;
			/** Whether the OAuth application is limited to authorizing a single organization */
			single_org_authorization?: boolean | null;
			/** Whether the OAuth application requires at least one organization to be authorized */
			requires_org_scope?: boolean | null;
			/** Scopes grouped by resource type (database, organization, branch, user) with scope and description */
			scopes_by_resource?: Record<string, PlanetScaleJsonValue> | null;
			/** All available scopes grouped by resource type with scope, description, and selected */
			all_scopes_by_resource?: Record<string, PlanetScaleJsonValue> | null;
			/** MCP tool groups (id, label, section, tools, scopes, parent_id, default_enabled) selectable when authorizing a DCR app; only present for DCR apps. Database-section groups also carry org_scopes, the organization-tier scope names granting the group across all databases in an organization; it is… */
			mcp_tool_groups?: Array<Record<string, PlanetScaleJsonValue>> | null;
		}> | null;
	};
	'oAuthTokens.create': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'organizationCustomRoles.create': {
		/** The ID of the custom role */
		id?: string | null;
		/** The name of the custom role */
		name?: string | null;
		/** The unique slug of the custom role in the organization */
		slug?: string | null;
		/** The description of the custom role */
		description?: string | null;
		permissions?: Array<{
			/** The action granted by the custom role */
			action?: string | null;
		}> | null;
		/** When the custom role was created */
		created_at?: string | null;
		/** When the custom role was last updated */
		updated_at?: string | null;
	};
	'organizationCustomRoles.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'organizationCustomRoles.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the custom role */
			id?: string | null;
			/** The name of the custom role */
			name?: string | null;
			/** The unique slug of the custom role in the organization */
			slug?: string | null;
			/** The description of the custom role */
			description?: string | null;
			permissions?: Array<{
				/** The action granted by the custom role */
				action?: string | null;
			}> | null;
			/** When the custom role was created */
			created_at?: string | null;
			/** When the custom role was last updated */
			updated_at?: string | null;
		}> | null;
	};
	'organizationCustomRoles.update': {
		/** The ID of the custom role */
		id?: string | null;
		/** The name of the custom role */
		name?: string | null;
		/** The unique slug of the custom role in the organization */
		slug?: string | null;
		/** The description of the custom role */
		description?: string | null;
		permissions?: Array<{
			/** The action granted by the custom role */
			action?: string | null;
		}> | null;
		/** When the custom role was created */
		created_at?: string | null;
		/** When the custom role was last updated */
		updated_at?: string | null;
	};
	'organizationPostgresVersions.list': Array<{
		/** The ID of the version */
		id?: string | null;
		/** The PostgreSQL major version */
		major_version?: string | null;
		/** The PostgreSQL minor version */
		minor_version?: string | null;
		/** The full PostgreSQL version */
		version?: string | null;
		/** Whether this is the default minor version for its PostgreSQL major version */
		default?: boolean | null;
		/** Whether this version is newer than the default PostgreSQL version */
		preview?: boolean | null;
	}>;
	'organizationSso.configureOrganizationSso': {
		/** URL to open for configuring the identity provider */
		portal_url?: string | null;
	};
	'organizationSso.disableOrganizationSso': {
		/** The resource type */
		type?: string | null;
		/** The organization ID */
		id?: string | null;
		/** Whether the SSO add-on is enabled for the organization */
		enabled?: boolean | null;
		/** Whether an identity provider connection is active */
		configured?: boolean | null;
		/** Whether directory sync is enabled */
		directory?: boolean | null;
		/** Whether the organization has at least one verified email domain */
		has_verified_domain?: boolean | null;
		domains?: Array<{
			/** The resource type */
			type?: string | null;
			/** The public ID of the organization domain */
			id?: string | null;
			/** The domain name */
			domain?: string | null;
			/** The verification state of the domain */
			state?: string | null;
			/** When the domain was verified */
			verified_at?: string | null;
			/** The reason domain verification failed */
			failure_reason?: string | null;
			/** When the domain was created */
			created_at?: string | null;
			/** When the domain was last updated */
			updated_at?: string | null;
		}> | null;
		/** URL to open for verifying an email domain, returned when SSO is enabled */
		domain_verification_url?: string | null;
	};
	'organizationSso.disableOrganizationSsoDirectory': {
		/** The resource type */
		type?: string | null;
		/** The organization ID */
		id?: string | null;
		/** Whether the SSO add-on is enabled for the organization */
		enabled?: boolean | null;
		/** Whether an identity provider connection is active */
		configured?: boolean | null;
		/** Whether directory sync is enabled */
		directory?: boolean | null;
		/** Whether the organization has at least one verified email domain */
		has_verified_domain?: boolean | null;
		domains?: Array<{
			/** The resource type */
			type?: string | null;
			/** The public ID of the organization domain */
			id?: string | null;
			/** The domain name */
			domain?: string | null;
			/** The verification state of the domain */
			state?: string | null;
			/** When the domain was verified */
			verified_at?: string | null;
			/** The reason domain verification failed */
			failure_reason?: string | null;
			/** When the domain was created */
			created_at?: string | null;
			/** When the domain was last updated */
			updated_at?: string | null;
		}> | null;
		/** URL to open for verifying an email domain, returned when SSO is enabled */
		domain_verification_url?: string | null;
	};
	'organizationSso.enableOrganizationSso': {
		/** The resource type */
		type?: string | null;
		/** The organization ID */
		id?: string | null;
		/** Whether the SSO add-on is enabled for the organization */
		enabled?: boolean | null;
		/** Whether an identity provider connection is active */
		configured?: boolean | null;
		/** Whether directory sync is enabled */
		directory?: boolean | null;
		/** Whether the organization has at least one verified email domain */
		has_verified_domain?: boolean | null;
		domains?: Array<{
			/** The resource type */
			type?: string | null;
			/** The public ID of the organization domain */
			id?: string | null;
			/** The domain name */
			domain?: string | null;
			/** The verification state of the domain */
			state?: string | null;
			/** When the domain was verified */
			verified_at?: string | null;
			/** The reason domain verification failed */
			failure_reason?: string | null;
			/** When the domain was created */
			created_at?: string | null;
			/** When the domain was last updated */
			updated_at?: string | null;
		}> | null;
		/** URL to open for verifying an email domain, returned when SSO is enabled */
		domain_verification_url?: string | null;
	};
	'organizationSso.enableOrganizationSsoDirectory': {
		/** URL to open for configuring directory sync */
		portal_url?: string | null;
	};
	'organizationSso.get': {
		/** The resource type */
		type?: string | null;
		/** The organization ID */
		id?: string | null;
		/** Whether the SSO add-on is enabled for the organization */
		enabled?: boolean | null;
		/** Whether an identity provider connection is active */
		configured?: boolean | null;
		/** Whether directory sync is enabled */
		directory?: boolean | null;
		/** Whether the organization has at least one verified email domain */
		has_verified_domain?: boolean | null;
		domains?: Array<{
			/** The resource type */
			type?: string | null;
			/** The public ID of the organization domain */
			id?: string | null;
			/** The domain name */
			domain?: string | null;
			/** The verification state of the domain */
			state?: string | null;
			/** When the domain was verified */
			verified_at?: string | null;
			/** The reason domain verification failed */
			failure_reason?: string | null;
			/** When the domain was created */
			created_at?: string | null;
			/** When the domain was last updated */
			updated_at?: string | null;
		}> | null;
		/** URL to open for verifying an email domain, returned when SSO is enabled */
		domain_verification_url?: string | null;
	};
	'organizationSsoDomains.create': {
		/** URL to open for verifying an email domain */
		portal_url?: string | null;
	};
	'organizationSsoDomains.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'organizationSsoDomains.get': {
		/** The resource type */
		type?: string | null;
		/** The public ID of the organization domain */
		id?: string | null;
		/** The domain name */
		domain?: string | null;
		/** The verification state of the domain */
		state?: string | null;
		/** When the domain was verified */
		verified_at?: string | null;
		/** The reason domain verification failed */
		failure_reason?: string | null;
		/** When the domain was created */
		created_at?: string | null;
		/** When the domain was last updated */
		updated_at?: string | null;
	};
	'organizationSsoDomains.list': Array<{
		/** The resource type */
		type?: string | null;
		/** The public ID of the organization domain */
		id?: string | null;
		/** The domain name */
		domain?: string | null;
		/** The verification state of the domain */
		state?: string | null;
		/** When the domain was verified */
		verified_at?: string | null;
		/** The reason domain verification failed */
		failure_reason?: string | null;
		/** When the domain was created */
		created_at?: string | null;
		/** When the domain was last updated */
		updated_at?: string | null;
	}>;
	'organizations.auditLogs.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** Whether there is a next page of results */
		has_next?: boolean | null;
		/** Whether there is a previous page of results */
		has_prev?: boolean | null;
		/** The ID of the first object in the current results, or null when there are no results */
		cursor_start?: string | null;
		/** The ID of the last object in the current results, or null when there are no results */
		cursor_end?: string | null;
		data?: Array<{
			/** The ID for the audit log */
			id?: string | null;
			/** The ID of the actor */
			actor_id?: string | null;
			/** The type of the actor. Such as 'User' or 'ServiceToken' */
			actor_type?: string | null;
			/** The ID of the auditable object */
			auditable_id?: string | null;
			/** The type of the auditable. Such as 'Organization' or 'Database' */
			auditable_type?: string | null;
			/** The ID of the target */
			target_id?: string | null;
			/** The type of the target. Such as 'DatabaseBranch' or 'DatabaseBranchPassword' */
			target_type?: string | null;
			/** The location of the actor based on their IP address */
			location?: string | null;
			/** The autonomous system number for the actor's IP address */
			asn?: number | null;
			/** The autonomous system organization for the actor's IP address */
			asn_organization?: string | null;
			/** The name of the target */
			target_display_name?: string | null;
			/** The action that was taken */
			audit_action?: string | null;
			/** The action that was taken */
			action?: string | null;
			/** The name of the actor */
			actor_display_name?: string | null;
			/** The name of the auditable object */
			auditable_display_name?: string | null;
			/** The IP address of the actor */
			remote_ip?: string | null;
			/** When the audit log was created */
			created_at?: string | null;
			/** When the audit log was last updated */
			updated_at?: string | null;
			/** Additional metadata containing details about the change */
			metadata?: Record<string, PlanetScaleJsonValue> | null;
		}> | null;
	};
	'organizations.clusterSizeSkus.list': Array<{
		/** The name of the cluster SKU */
		name?: string | null;
		/** The display name */
		display_name?: string | null;
		/** The number of CPUs */
		cpu?: string | null;
		/** The amount of storage in bytes */
		storage?: number | null;
		/** The amount of memory in bytes */
		ram?: number | null;
		/** Whether or not the cluster SKU is Metal */
		metal?: boolean | null;
		/** Whether or not the cluster SKU is for an external keyspace */
		external?: boolean | null;
		/** Whether or not the cluster SKU is enabled for the organization */
		enabled?: boolean | null;
		/** The provider of the cluster SKU (nil, AWS or GCP) */
		provider?: string | null;
		/** The default vtgate size for the cluster SKU */
		default_vtgate?: string | null;
		/** The default vtgate rate for the cluster SKU */
		default_vtgate_rate?: number | null;
		/** The recommended Neki router size for the cluster SKU */
		default_neki_router?: string | null;
		/** The default Neki router rate for the cluster SKU */
		default_neki_router_rate?: number | null;
		/** The replica rate for the cluster SKU */
		replica_rate?: number | null;
		/** The rate for the cluster SKU */
		rate?: number | null;
		/** The sort order of the cluster SKU */
		sort_order?: number | null;
		/** The architecture of the cluster SKU (null, x86_64 or arm64) */
		architecture?: string | null;
		/** Whether or not the cluster SKU is a development SKU */
		development?: boolean | null;
		/** Whether or not the cluster SKU is a production SKU */
		production?: boolean | null;
	}>;
	'organizations.get': {
		/** The ID for the organization */
		id?: string | null;
		/** The name of the organization */
		name?: string | null;
		/** The billing email of the organization */
		billing_email?: string | null;
		/** When the organization was created */
		created_at?: string | null;
		/** When the organization was last updated */
		updated_at?: string | null;
		/** The billing plan of the organization */
		plan?: string | null;
		/** Whether or not the organization's billing information is valid */
		valid_billing_info?: boolean | null;
		/** Whether or not SSO is enabled on the organization */
		sso?: boolean | null;
		/** Whether or not the organization uses an SSO directory */
		sso_directory?: boolean | null;
		/** Whether or not the organization has single tenancy enabled */
		single_tenancy?: boolean | null;
		/** Whether or not the organization has managed tenancy enabled */
		managed_tenancy?: boolean | null;
		/** Whether or not the organization has past due billing invoices. */
		has_past_due_invoices?: boolean | null;
		/** The number of databases in the organization */
		database_count?: number | null;
		/** The URL of the organization's SSO portal. */
		sso_portal_url?: string | null;
		/** Features that can be enabled on the organization */
		features?: Record<string, PlanetScaleJsonValue> | null;
		/** Whether or not the IdP provider is be responsible for managing roles in PlanetScale */
		idp_managed_roles?: boolean | null;
		/** The expected monthly budget for the organization */
		invoice_budget_amount?: string | null;
		/** The keyspace shard limit for the organization */
		keyspace_shard_limit?: number | null;
		/** The Neki router replica limit per cell for the organization */
		neki_router_replicas_per_cell_limit?: number | null;
		/** Whether or not the organization has a payment method on file */
		has_card?: boolean | null;
		/** Whether or not the organization requires payment information */
		payment_info_required?: boolean | null;
		/** Whether or not LLM-powered features are enabled for the organization */
		allow_llm_usage?: boolean | null;
		/** Whether or not LLM usage is blocked for the organization. When true, LLM-powered features are disabled and can't be enabled */
		llm_usage_blocked?: boolean | null;
		/** The query access level MCP clients can be granted for the organization (none, read_only, or read_write) */
		mcp_access_level?: string | null;
	};
	'organizations.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID for the organization */
			id?: string | null;
			/** The name of the organization */
			name?: string | null;
			/** The billing email of the organization */
			billing_email?: string | null;
			/** When the organization was created */
			created_at?: string | null;
			/** When the organization was last updated */
			updated_at?: string | null;
			/** The billing plan of the organization */
			plan?: string | null;
			/** Whether or not the organization's billing information is valid */
			valid_billing_info?: boolean | null;
			/** Whether or not SSO is enabled on the organization */
			sso?: boolean | null;
			/** Whether or not the organization uses an SSO directory */
			sso_directory?: boolean | null;
			/** Whether or not the organization has single tenancy enabled */
			single_tenancy?: boolean | null;
			/** Whether or not the organization has managed tenancy enabled */
			managed_tenancy?: boolean | null;
			/** Whether or not the organization has past due billing invoices. */
			has_past_due_invoices?: boolean | null;
			/** The number of databases in the organization */
			database_count?: number | null;
			/** The URL of the organization's SSO portal. */
			sso_portal_url?: string | null;
			/** Features that can be enabled on the organization */
			features?: Record<string, PlanetScaleJsonValue> | null;
			/** Whether or not the IdP provider is be responsible for managing roles in PlanetScale */
			idp_managed_roles?: boolean | null;
			/** The expected monthly budget for the organization */
			invoice_budget_amount?: string | null;
			/** The keyspace shard limit for the organization */
			keyspace_shard_limit?: number | null;
			/** The Neki router replica limit per cell for the organization */
			neki_router_replicas_per_cell_limit?: number | null;
			/** Whether or not the organization has a payment method on file */
			has_card?: boolean | null;
			/** Whether or not the organization requires payment information */
			payment_info_required?: boolean | null;
			/** Whether or not LLM-powered features are enabled for the organization */
			allow_llm_usage?: boolean | null;
			/** Whether or not LLM usage is blocked for the organization. When true, LLM-powered features are disabled and can't be enabled */
			llm_usage_blocked?: boolean | null;
			/** The query access level MCP clients can be granted for the organization (none, read_only, or read_write) */
			mcp_access_level?: string | null;
		}> | null;
	};
	'organizations.regions.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		}> | null;
	};
	'passwords.create': {
		/** The ID for the password */
		id?: string | null;
		/** The display name for the password */
		name?: string | null;
		/** The role for the password */
		role?: string | null;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string> | null;
		/** When the password was created */
		created_at?: string | null;
		/** When the password was deleted */
		deleted_at?: string | null;
		/** When the password will expire */
		expires_at?: string | null;
		/** When the password last connected */
		last_used_at?: string | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** True if the credentials connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The list of hosts in each availability zone providing direct access to a vtgate */
		direct_vtgate_addresses?: Array<string> | null;
		/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
		ttl_seconds?: number | null;
		/** The host URL for the password */
		access_host_url?: string | null;
		/** The regional host URL */
		access_host_regional_url?: string | null;
		/** The read-only replica host URLs */
		access_host_regional_urls?: Array<string> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The username for the password */
		username?: string | null;
		/** The plaintext password returned by create and renew */
		plain_text?: string | null;
		/** Whether or not the password is for a read replica */
		replica?: boolean | null;
		/** Whether or not the password is scoped to a read-only region */
		read_only_region?: boolean | null;
		/** Whether or not the password can be renewed */
		renewable?: boolean | null;
		database_branch?: {
			/** The name for the branch */
			name?: string | null;
			/** The ID for the branch */
			id?: string | null;
			/** Whether or not the branch is a production branch */
			production?: boolean | null;
			/** The address of the MySQL provider for the branch */
			mysql_edge_address?: string | null;
			/** True if private connectivity is enabled */
			private_edge_connectivity?: boolean | null;
		} | null;
	};
	'passwords.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'passwords.get': {
		/** The ID for the password */
		id?: string | null;
		/** The display name for the password */
		name?: string | null;
		/** The role for the password */
		role?: string | null;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string> | null;
		/** When the password was created */
		created_at?: string | null;
		/** When the password was deleted */
		deleted_at?: string | null;
		/** When the password will expire */
		expires_at?: string | null;
		/** When the password last connected */
		last_used_at?: string | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** True if the credentials connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The list of hosts in each availability zone providing direct access to a vtgate */
		direct_vtgate_addresses?: Array<string> | null;
		/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
		ttl_seconds?: number | null;
		/** The host URL for the password */
		access_host_url?: string | null;
		/** The regional host URL */
		access_host_regional_url?: string | null;
		/** The read-only replica host URLs */
		access_host_regional_urls?: Array<string> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The username for the password */
		username?: string | null;
		/** The plaintext password. Null except in the response from the create endpoint. */
		plain_text?: string | null;
		/** Whether or not the password is for a read replica */
		replica?: boolean | null;
		/** Whether or not the password is scoped to a read-only region */
		read_only_region?: boolean | null;
		/** Whether or not the password can be renewed */
		renewable?: boolean | null;
		database_branch?: {
			/** The name for the branch */
			name?: string | null;
			/** The ID for the branch */
			id?: string | null;
			/** Whether or not the branch is a production branch */
			production?: boolean | null;
			/** The address of the MySQL provider for the branch */
			mysql_edge_address?: string | null;
			/** True if private connectivity is enabled */
			private_edge_connectivity?: boolean | null;
		} | null;
	};
	'passwords.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID for the password */
			id?: string | null;
			/** The display name for the password */
			name?: string | null;
			/** The role for the password */
			role?: string | null;
			/** List of IP addresses or CIDR ranges that can use this password */
			cidrs?: Array<string> | null;
			/** When the password was created */
			created_at?: string | null;
			/** When the password was deleted */
			deleted_at?: string | null;
			/** When the password will expire */
			expires_at?: string | null;
			/** When the password last connected */
			last_used_at?: string | null;
			/** True if the credentials are expired */
			expired?: boolean | null;
			/** True if the credentials connect directly to a vtgate, bypassing load balancers */
			direct_vtgate?: boolean | null;
			/** The list of hosts in each availability zone providing direct access to a vtgate */
			direct_vtgate_addresses?: Array<string> | null;
			/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
			ttl_seconds?: number | null;
			/** The host URL for the password */
			access_host_url?: string | null;
			/** The regional host URL */
			access_host_regional_url?: string | null;
			/** The read-only replica host URLs */
			access_host_regional_urls?: Array<string> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
			/** The username for the password */
			username?: string | null;
			/** The plaintext password. Null except in the response from the create endpoint. */
			plain_text?: string | null;
			/** Whether or not the password is for a read replica */
			replica?: boolean | null;
			/** Whether or not the password is scoped to a read-only region */
			read_only_region?: boolean | null;
			/** Whether or not the password can be renewed */
			renewable?: boolean | null;
			database_branch?: {
				/** The name for the branch */
				name?: string | null;
				/** The ID for the branch */
				id?: string | null;
				/** Whether or not the branch is a production branch */
				production?: boolean | null;
				/** The address of the MySQL provider for the branch */
				mysql_edge_address?: string | null;
				/** True if private connectivity is enabled */
				private_edge_connectivity?: boolean | null;
			} | null;
		}> | null;
	};
	'passwords.renewPassword': {
		/** The ID for the password */
		id?: string | null;
		/** The display name for the password */
		name?: string | null;
		/** The role for the password */
		role?: string | null;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string> | null;
		/** When the password was created */
		created_at?: string | null;
		/** When the password was deleted */
		deleted_at?: string | null;
		/** When the password will expire */
		expires_at?: string | null;
		/** When the password last connected */
		last_used_at?: string | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** True if the credentials connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The list of hosts in each availability zone providing direct access to a vtgate */
		direct_vtgate_addresses?: Array<string> | null;
		/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
		ttl_seconds?: number | null;
		/** The host URL for the password */
		access_host_url?: string | null;
		/** The regional host URL */
		access_host_regional_url?: string | null;
		/** The read-only replica host URLs */
		access_host_regional_urls?: Array<string> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The username for the password */
		username?: string | null;
		/** The plaintext password returned by create and renew */
		plain_text?: string | null;
		/** Whether or not the password is for a read replica */
		replica?: boolean | null;
		/** Whether or not the password is scoped to a read-only region */
		read_only_region?: boolean | null;
		/** Whether or not the password can be renewed */
		renewable?: boolean | null;
		database_branch?: {
			/** The name for the branch */
			name?: string | null;
			/** The ID for the branch */
			id?: string | null;
			/** Whether or not the branch is a production branch */
			production?: boolean | null;
			/** The address of the MySQL provider for the branch */
			mysql_edge_address?: string | null;
			/** True if private connectivity is enabled */
			private_edge_connectivity?: boolean | null;
		} | null;
	};
	'passwords.update': {
		/** The ID for the password */
		id?: string | null;
		/** The display name for the password */
		name?: string | null;
		/** The role for the password */
		role?: string | null;
		/** List of IP addresses or CIDR ranges that can use this password */
		cidrs?: Array<string> | null;
		/** When the password was created */
		created_at?: string | null;
		/** When the password was deleted */
		deleted_at?: string | null;
		/** When the password will expire */
		expires_at?: string | null;
		/** When the password last connected */
		last_used_at?: string | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** True if the credentials connect directly to a vtgate, bypassing load balancers */
		direct_vtgate?: boolean | null;
		/** The list of hosts in each availability zone providing direct access to a vtgate */
		direct_vtgate_addresses?: Array<string> | null;
		/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
		ttl_seconds?: number | null;
		/** The host URL for the password */
		access_host_url?: string | null;
		/** The regional host URL */
		access_host_regional_url?: string | null;
		/** The read-only replica host URLs */
		access_host_regional_urls?: Array<string> | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		region?: {
			/** The ID of the region */
			id?: string | null;
			/** Provider for the region (ex. AWS) */
			provider?: string | null;
			/** Whether or not the region is currently active */
			enabled?: boolean | null;
			/** Public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** Name of the region */
			display_name?: string | null;
			/** Location of the region */
			location?: string | null;
			/** The slug of the region */
			slug?: string | null;
			/** True if the region is the default for new branch creation */
			current_default?: boolean | null;
			/** Whether the region supports MySQL/Vitess databases */
			mysql_supported?: boolean | null;
			/** Whether the region supports PostgreSQL databases */
			postgresql_supported?: boolean | null;
			/** Whether the region supports Neki databases */
			neki_supported?: boolean | null;
			/** Whether the region is shared, or private to the organization (single or managed) */
			tenancy?: string | null;
			/** Whether new databases can be created in the region */
			available?: boolean | null;
			availability_zones?: Array<{
				/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
				name?: string | null;
				/** Provider availability zone ID when available (e.g. AWS use1-az1). */
				id?: string | null;
				/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
				default?: boolean | null;
			}> | null;
		} | null;
		/** The username for the password */
		username?: string | null;
		/** The plaintext password. Null except in the response from the create endpoint. */
		plain_text?: string | null;
		/** Whether or not the password is for a read replica */
		replica?: boolean | null;
		/** Whether or not the password is scoped to a read-only region */
		read_only_region?: boolean | null;
		/** Whether or not the password can be renewed */
		renewable?: boolean | null;
		database_branch?: {
			/** The name for the branch */
			name?: string | null;
			/** The ID for the branch */
			id?: string | null;
			/** Whether or not the branch is a production branch */
			production?: boolean | null;
			/** The address of the MySQL provider for the branch */
			mysql_edge_address?: string | null;
			/** True if private connectivity is enabled */
			private_edge_connectivity?: boolean | null;
		} | null;
	};
	'postgresVersions.list': Array<{
		/** The ID of the version */
		id?: string | null;
		/** The PostgreSQL major version */
		major_version?: string | null;
		/** The PostgreSQL minor version */
		minor_version?: string | null;
		/** The full PostgreSQL version */
		version?: string | null;
		/** Whether this is the default minor version for its PostgreSQL major version */
		default?: boolean | null;
		/** Whether this version is newer than the default PostgreSQL version */
		preview?: boolean | null;
	}>;
	'queryInsights.getBranchQuery': {
		/** The ID of the query */
		id?: string | null;
		/** The database password used for the query */
		password?: Record<string, PlanetScaleJsonValue> | null;
		/** Tags associated with the query */
		tags?: Array<Record<string, PlanetScaleJsonValue>> | null;
		/** The query fingerprint */
		fingerprint?: string | null;
		/** When the query started */
		started_at?: string | null;
		/** The type of SQL statement */
		statement_type?: string | null;
		/** The keyspace the query ran against */
		keyspace?: string | null;
		/** Tables accessed by the query */
		tables?: Array<string> | null;
		/** The username that executed the query */
		username?: string | null;
		/** The remote IP address of the client */
		remote_address?: string | null;
		/** The number of shard queries executed */
		shard_queries?: number | null;
		/** The number of rows read */
		rows_read?: number | null;
		/** The number of rows affected */
		rows_affected?: number | null;
		/** The number of rows returned */
		rows_returned?: number | null;
		/** The number of bytes sent to the client */
		egress_bytes?: number | null;
		/** The number of bytes received from the client */
		ingress_bytes?: number | null;
		/** Total query duration in milliseconds */
		total_duration_millis?: number | null;
		/** Error message if the query failed */
		error_message?: string | null;
		/** The normalized SQL statement */
		normalized_sql?: string | null;
		/** Syntax highlighted SQL statement */
		syntax_highlighted_sql?: string | null;
		/** When the query record was created */
		created_at?: string | null;
		/** When the query record was last updated */
		updated_at?: string | null;
		/** Whether the query can be explained */
		explainable?: boolean | null;
		/** Whether the query was truncated */
		truncated?: boolean | null;
	};
	'queryInsights.getQueryStatistics': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the query */
			id?: string | null;
			/** The database password used for the query */
			password?: Record<string, PlanetScaleJsonValue> | null;
			/** Tags associated with the query */
			tags?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The query fingerprint */
			fingerprint?: string | null;
			/** When the query started */
			started_at?: string | null;
			/** The type of SQL statement */
			statement_type?: string | null;
			/** The keyspace the query ran against */
			keyspace?: string | null;
			/** Tables accessed by the query */
			tables?: Array<string> | null;
			/** The username that executed the query */
			username?: string | null;
			/** The remote IP address of the client */
			remote_address?: string | null;
			/** The number of shard queries executed */
			shard_queries?: number | null;
			/** The number of rows read */
			rows_read?: number | null;
			/** The number of rows affected */
			rows_affected?: number | null;
			/** The number of rows returned */
			rows_returned?: number | null;
			/** The number of bytes sent to the client */
			egress_bytes?: number | null;
			/** The number of bytes received from the client */
			ingress_bytes?: number | null;
			/** Total query duration in milliseconds */
			total_duration_millis?: number | null;
			/** Error message if the query failed */
			error_message?: string | null;
			/** The normalized SQL statement */
			normalized_sql?: string | null;
			/** Syntax highlighted SQL statement */
			syntax_highlighted_sql?: string | null;
			/** When the query record was created */
			created_at?: string | null;
			/** When the query record was last updated */
			updated_at?: string | null;
			/** Whether the query can be explained */
			explainable?: boolean | null;
			/** Whether the query was truncated */
			truncated?: boolean | null;
		}> | null;
	};
	'queryInsights.getQuerySummary': {
		/** The ID of the query summary */
		id?: string | null;
		/** The query fingerprint */
		fingerprint?: string | null;
		/** The type of SQL statement */
		statement_type?: string | null;
		/** The keyspace the query ran against */
		keyspace?: string | null;
		/** The normalized SQL statement */
		normalized_sql?: string | null;
		/** Syntax highlighted SQL statement */
		syntax_highlighted_sql?: string | null;
		/** Whether the query is a multishard query */
		multishard?: boolean | null;
		/** How many comments are on this query pattern */
		comment_count?: number | null;
		/** The number of times this query was executed */
		query_count?: number | null;
		/** The number of times this query resulted in an error */
		error_count?: number | null;
		/** Tables accessed by the query */
		tables?: Array<string> | null;
		/** Fully qualified tables accessed by the query */
		qualified_tables?: Array<string> | null;
		/** Keyspaces or schemas accessed by the query */
		table_keyspaces?: Array<string> | null;
		/** Index usage information */
		index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
		/** Routing index usage information */
		routing_index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
		/** The total number of shard queries */
		sum_shard_queries?: number | null;
		/** The maximum number of shard queries for a single execution */
		max_shard_queries?: number | null;
		/** The average number of shard queries */
		avg_shard_queries?: number | null;
		/** The average number of parallel workers */
		avg_parallel_workers?: number | null;
		/** The total number of rows read */
		sum_rows_read?: number | null;
		/** The total number of rows affected */
		sum_rows_affected?: number | null;
		/** The total number of rows returned */
		sum_rows_returned?: number | null;
		/** Average rows read per row returned */
		rows_read_per_returned?: number | null;
		/** Average rows read per query */
		rows_read_per_query?: number | null;
		/** Average rows returned per query */
		rows_returned_per_query?: number | null;
		/** Average rows affected per query */
		rows_affected_per_query?: number | null;
		/** Total duration in milliseconds across all executions */
		sum_total_duration_millis?: number | null;
		/** Percentage of total query time */
		sum_total_duration_percent?: number | null;
		/** Total CPU duration in milliseconds */
		sum_cpu_duration_millis?: number | null;
		/** Percentage of total CPU time */
		sum_cpu_duration_percent?: number | null;
		/** Total IO duration in milliseconds */
		sum_io_duration_millis?: number | null;
		/** Percentage of total IO time */
		sum_io_duration_percent?: number | null;
		/** When this query was last executed */
		last_run_at?: string | null;
		/** Average time per query execution */
		time_per_query?: number | null;
		/** 50th percentile latency */
		p50_latency?: number | null;
		/** 99th percentile latency */
		p99_latency?: number | null;
		/** Maximum latency observed */
		max_latency?: number | null;
		/** Total egress bytes */
		egress_bytes?: number | null;
		/** Average egress bytes per query */
		egress_bytes_per_query?: number | null;
		/** Maximum egress bytes for a single execution */
		max_egress_bytes?: number | null;
		/** Total ingress bytes */
		ingress_bytes?: number | null;
		/** Average ingress bytes per query */
		ingress_bytes_per_query?: number | null;
		/** Maximum ingress bytes for a single execution */
		max_ingress_bytes?: number | null;
		/** Total blocks read from disk */
		blocks_read?: number | null;
		/** Total blocks found in cache */
		blocks_hit?: number | null;
		/** Cache hit ratio for blocks */
		block_cache_hit_ratio?: number | null;
		/** Total blocks dirtied */
		blocks_dirtied?: number | null;
		/** Total blocks written */
		blocks_written?: number | null;
		/** The number of executions that triggered a traffic control warning */
		traffic_control_warnings?: number | null;
		/** The number of executions throttled by traffic control */
		traffic_control_throttled?: number | null;
		/** The number of executions checked by traffic control rules */
		traffic_control_checked?: number | null;
	};
	'queryInsights.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the query summary */
			id?: string | null;
			/** The query fingerprint */
			fingerprint?: string | null;
			/** The type of SQL statement */
			statement_type?: string | null;
			/** The keyspace the query ran against */
			keyspace?: string | null;
			/** The normalized SQL statement */
			normalized_sql?: string | null;
			/** Syntax highlighted SQL statement */
			syntax_highlighted_sql?: string | null;
			/** Whether the query is a multishard query */
			multishard?: boolean | null;
			/** How many comments are on this query pattern */
			comment_count?: number | null;
			/** The number of times this query was executed */
			query_count?: number | null;
			/** The number of times this query resulted in an error */
			error_count?: number | null;
			/** Tables accessed by the query */
			tables?: Array<string> | null;
			/** Fully qualified tables accessed by the query */
			qualified_tables?: Array<string> | null;
			/** Keyspaces or schemas accessed by the query */
			table_keyspaces?: Array<string> | null;
			/** Index usage information */
			index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** Routing index usage information */
			routing_index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The total number of shard queries */
			sum_shard_queries?: number | null;
			/** The maximum number of shard queries for a single execution */
			max_shard_queries?: number | null;
			/** The average number of shard queries */
			avg_shard_queries?: number | null;
			/** The average number of parallel workers */
			avg_parallel_workers?: number | null;
			/** The total number of rows read */
			sum_rows_read?: number | null;
			/** The total number of rows affected */
			sum_rows_affected?: number | null;
			/** The total number of rows returned */
			sum_rows_returned?: number | null;
			/** Average rows read per row returned */
			rows_read_per_returned?: number | null;
			/** Average rows read per query */
			rows_read_per_query?: number | null;
			/** Average rows returned per query */
			rows_returned_per_query?: number | null;
			/** Average rows affected per query */
			rows_affected_per_query?: number | null;
			/** Total duration in milliseconds across all executions */
			sum_total_duration_millis?: number | null;
			/** Percentage of total query time */
			sum_total_duration_percent?: number | null;
			/** Total CPU duration in milliseconds */
			sum_cpu_duration_millis?: number | null;
			/** Percentage of total CPU time */
			sum_cpu_duration_percent?: number | null;
			/** Total IO duration in milliseconds */
			sum_io_duration_millis?: number | null;
			/** Percentage of total IO time */
			sum_io_duration_percent?: number | null;
			/** When this query was last executed */
			last_run_at?: string | null;
			/** Average time per query execution */
			time_per_query?: number | null;
			/** 50th percentile latency */
			p50_latency?: number | null;
			/** 99th percentile latency */
			p99_latency?: number | null;
			/** Maximum latency observed */
			max_latency?: number | null;
			/** Total egress bytes */
			egress_bytes?: number | null;
			/** Average egress bytes per query */
			egress_bytes_per_query?: number | null;
			/** Maximum egress bytes for a single execution */
			max_egress_bytes?: number | null;
			/** Total ingress bytes */
			ingress_bytes?: number | null;
			/** Average ingress bytes per query */
			ingress_bytes_per_query?: number | null;
			/** Maximum ingress bytes for a single execution */
			max_ingress_bytes?: number | null;
			/** Total blocks read from disk */
			blocks_read?: number | null;
			/** Total blocks found in cache */
			blocks_hit?: number | null;
			/** Cache hit ratio for blocks */
			block_cache_hit_ratio?: number | null;
			/** Total blocks dirtied */
			blocks_dirtied?: number | null;
			/** Total blocks written */
			blocks_written?: number | null;
			/** The number of executions that triggered a traffic control warning */
			traffic_control_warnings?: number | null;
			/** The number of executions throttled by traffic control */
			traffic_control_throttled?: number | null;
			/** The number of executions checked by traffic control rules */
			traffic_control_checked?: number | null;
		}> | null;
	};
	'queryInsightsErrors.get': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the query */
			id?: string | null;
			/** The database password used for the query */
			password?: Record<string, PlanetScaleJsonValue> | null;
			/** Tags associated with the query */
			tags?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The query fingerprint */
			fingerprint?: string | null;
			/** When the query started */
			started_at?: string | null;
			/** The type of SQL statement */
			statement_type?: string | null;
			/** The keyspace the query ran against */
			keyspace?: string | null;
			/** Tables accessed by the query */
			tables?: Array<string> | null;
			/** The username that executed the query */
			username?: string | null;
			/** The remote IP address of the client */
			remote_address?: string | null;
			/** The number of shard queries executed */
			shard_queries?: number | null;
			/** The number of rows read */
			rows_read?: number | null;
			/** The number of rows affected */
			rows_affected?: number | null;
			/** The number of rows returned */
			rows_returned?: number | null;
			/** The number of bytes sent to the client */
			egress_bytes?: number | null;
			/** The number of bytes received from the client */
			ingress_bytes?: number | null;
			/** Total query duration in milliseconds */
			total_duration_millis?: number | null;
			/** Error message if the query failed */
			error_message?: string | null;
			/** The normalized SQL statement */
			normalized_sql?: string | null;
			/** Syntax highlighted SQL statement */
			syntax_highlighted_sql?: string | null;
			/** When the query record was created */
			created_at?: string | null;
			/** When the query record was last updated */
			updated_at?: string | null;
			/** Whether the query can be explained */
			explainable?: boolean | null;
			/** Whether the query was truncated */
			truncated?: boolean | null;
		}> | null;
	};
	'queryInsightsErrors.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the error summary */
			id?: string | null;
			/** The error fingerprint */
			error_fingerprint?: string | null;
			/** When the error last occurred */
			started_at?: string | null;
			/** Total duration in milliseconds across all failed executions */
			total_duration_millis?: number | null;
			/** Average duration per failed execution in milliseconds */
			time_per_query?: number | null;
			/** The number of times the error occurred */
			error_count?: number | null;
			/** The error message */
			error_message?: string | null;
		}> | null;
	};
	'queryInsightsReports.create': {
		/** The ID of the query patterns download */
		id?: string | null;
		/** The state of the download */
		state?: string | null;
		/** When the download was created */
		created_at?: string | null;
		/** When the download was finished */
		finished_at?: string | null;
		/** The URL to access the query patterns download */
		url?: string | null;
		/** The URL to download the query patterns file */
		download_url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'queryInsightsReports.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'queryInsightsReports.getQueryPatternsReport': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'queryInsightsReports.getQueryPatternsReportStatus': {
		/** The ID of the query patterns download */
		id?: string | null;
		/** The state of the download */
		state?: string | null;
		/** When the download was created */
		created_at?: string | null;
		/** When the download was finished */
		finished_at?: string | null;
		/** The URL to access the query patterns download */
		url?: string | null;
		/** The URL to download the query patterns file */
		download_url?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'queryInsightsReports.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** Whether there is a next page of results */
		has_next?: boolean | null;
		/** Whether there is a previous page of results */
		has_prev?: boolean | null;
		/** The ID of the first object in the current results, or null when there are no results */
		cursor_start?: string | null;
		/** The ID of the last object in the current results, or null when there are no results */
		cursor_end?: string | null;
		data?: Array<{
			/** The ID of the query patterns download */
			id?: string | null;
			/** The state of the download */
			state?: string | null;
			/** When the download was created */
			created_at?: string | null;
			/** When the download was finished */
			finished_at?: string | null;
			/** The URL to access the query patterns download */
			url?: string | null;
			/** The URL to download the query patterns file */
			download_url?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'queryInsightsTags.get': {
		/** The ID of the tag */
		id?: string | null;
		/** The name of the tag */
		name?: string | null;
		/** The source of the tag */
		source?: string | null;
		/** The number of queries that have this tag */
		query_count?: number | null;
		values?: Array<{
			/** The name of the tag value */
			name?: string | null;
			/** The number of queries that have this tag value */
			query_count?: number | null;
			/** The kind of tag value */
			kind?: string | null;
		}> | null;
	};
	'queryInsightsTags.listBranchQueryTagSummaries': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The tag names and values this summary is grouped by */
			dimensions?: Record<string, PlanetScaleJsonValue> | null;
			/** The number of times this query was executed */
			query_count?: number | null;
			/** The number of times this query resulted in an error */
			error_count?: number | null;
			/** Tables accessed by the query */
			tables?: Array<string> | null;
			/** Fully qualified tables accessed by the query */
			qualified_tables?: Array<string> | null;
			/** Keyspaces or schemas accessed by the query */
			table_keyspaces?: Array<string> | null;
			/** Index usage information */
			index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** Routing index usage information */
			routing_index_usages?: Array<Record<string, PlanetScaleJsonValue>> | null;
			/** The total number of shard queries */
			sum_shard_queries?: number | null;
			/** The maximum number of shard queries for a single execution */
			max_shard_queries?: number | null;
			/** The average number of shard queries */
			avg_shard_queries?: number | null;
			/** The average number of parallel workers */
			avg_parallel_workers?: number | null;
			/** The total number of rows read */
			sum_rows_read?: number | null;
			/** The total number of rows affected */
			sum_rows_affected?: number | null;
			/** The total number of rows returned */
			sum_rows_returned?: number | null;
			/** Average rows read per row returned */
			rows_read_per_returned?: number | null;
			/** Average rows read per query */
			rows_read_per_query?: number | null;
			/** Average rows returned per query */
			rows_returned_per_query?: number | null;
			/** Average rows affected per query */
			rows_affected_per_query?: number | null;
			/** Total duration in milliseconds across all executions */
			sum_total_duration_millis?: number | null;
			/** Percentage of total query time */
			sum_total_duration_percent?: number | null;
			/** Total CPU duration in milliseconds */
			sum_cpu_duration_millis?: number | null;
			/** Percentage of total CPU time */
			sum_cpu_duration_percent?: number | null;
			/** Total IO duration in milliseconds */
			sum_io_duration_millis?: number | null;
			/** Percentage of total IO time */
			sum_io_duration_percent?: number | null;
			/** When this query was last executed */
			last_run_at?: string | null;
			/** Average time per query execution */
			time_per_query?: number | null;
			/** 50th percentile latency */
			p50_latency?: number | null;
			/** 99th percentile latency */
			p99_latency?: number | null;
			/** Maximum latency observed */
			max_latency?: number | null;
			/** Total egress bytes */
			egress_bytes?: number | null;
			/** Average egress bytes per query */
			egress_bytes_per_query?: number | null;
			/** Maximum egress bytes for a single execution */
			max_egress_bytes?: number | null;
			/** Total ingress bytes */
			ingress_bytes?: number | null;
			/** Average ingress bytes per query */
			ingress_bytes_per_query?: number | null;
			/** Maximum ingress bytes for a single execution */
			max_ingress_bytes?: number | null;
			/** Total blocks read from disk */
			blocks_read?: number | null;
			/** Total blocks found in cache */
			blocks_hit?: number | null;
			/** Cache hit ratio for blocks */
			block_cache_hit_ratio?: number | null;
			/** Total blocks dirtied */
			blocks_dirtied?: number | null;
			/** Total blocks written */
			blocks_written?: number | null;
			/** The number of executions that triggered a traffic control warning */
			traffic_control_warnings?: number | null;
			/** The number of executions throttled by traffic control */
			traffic_control_throttled?: number | null;
			/** The number of executions checked by traffic control rules */
			traffic_control_checked?: number | null;
		}> | null;
	};
	'queryInsightsTags.listBranchQueryTags': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the tag */
			id?: string | null;
			/** The name of the tag */
			name?: string | null;
			/** The source of the tag */
			source?: string | null;
			/** The number of queries that have this tag */
			query_count?: number | null;
			values?: Array<{
				/** The name of the tag value */
				name?: string | null;
				/** The number of queries that have this tag value */
				query_count?: number | null;
				/** The kind of tag value */
				kind?: string | null;
			}> | null;
		}> | null;
	};
	'queryInsightsTrafficBudgets.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the traffic budget */
			id?: string | null;
			/** The name of the budget */
			name?: string | null;
			/** The mode of the budget */
			mode?: string | null;
			/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
			capacity?: number | null;
			/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
			rate?: number | null;
			/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
			burst?: number | null;
			/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
			concurrency?: number | null;
			/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
			warning_threshold?: number | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			rules?: Array<{
				/** The ID of the traffic rule */
				id?: string | null;
				/** The kind of rule */
				kind?: string | null;
				tags?: Array<{
					/** The ID of the key for this tag */
					key_id?: string | null;
					/** The key for this tag */
					key?: string | null;
					/** The value for this tag */
					value?: string | null;
					/** The source of this tag */
					source?: string | null;
				}> | null;
				/** The query fingerprint targeted by this rule */
				fingerprint?: string | null;
				/** The keyspace of the fingerprint */
				keyspace?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				/** Syntax highlighted SQL for rules with SQL keys */
				syntax_highlighted_sql?: string | null;
				/** When the rule was created */
				created_at?: string | null;
				/** When the rule was updated */
				updated_at?: string | null;
			}> | null;
			/** When the budget was created */
			created_at?: string | null;
			/** When the budget was updated */
			updated_at?: string | null;
		}> | null;
	};
	'readOnlyReplicaChanges.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the dedicated read replica change request */
			id?: string | null;
			/** The state of the change request */
			state?: string | null;
			/** The new cluster size SKU */
			cluster_name?: string | null;
			/** The new cluster size for display */
			cluster_display_name?: string | null;
			/** The new cluster size sort order */
			cluster_rank?: number | null;
			/** The new instance count */
			replicas?: number | null;
			/** The new parameters */
			parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The new minimum storage size in bytes */
			minimum_storage_bytes?: number | null;
			/** The new maximum storage size in bytes */
			maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling is enabled */
			storage_autoscaling?: boolean | null;
			/** The new storage type */
			storage_type?: string | null;
			/** The new storage IOPS */
			storage_iops?: number | null;
			/** The new storage throughput in MiB/s */
			storage_throughput_mibs?: number | null;
			/** The previous cluster size SKU */
			previous_cluster_name?: string | null;
			/** The previous cluster size for display */
			previous_cluster_display_name?: string | null;
			/** The previous cluster size sort order */
			previous_cluster_rank?: number | null;
			/** The previous instance count */
			previous_replicas?: number | null;
			/** The previous parameters */
			previous_parameters?: Record<string, PlanetScaleJsonValue> | null;
			/** The previous minimum storage size in bytes */
			previous_minimum_storage_bytes?: number | null;
			/** The previous maximum storage size in bytes */
			previous_maximum_storage_bytes?: number | null;
			/** Whether storage autoscaling was previously enabled */
			previous_storage_autoscaling?: boolean | null;
			/** The previous storage type */
			previous_storage_type?: string | null;
			/** The previous storage IOPS */
			previous_storage_iops?: number | null;
			/** The previous storage throughput in MiB/s */
			previous_storage_throughput_mibs?: number | null;
			/** When the change started */
			started_at?: string | null;
			/** When the change completed */
			completed_at?: string | null;
			/** When the change request was created */
			created_at?: string | null;
			/** When the change request was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			replica?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
	};
	'regions.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the region */
			id?: string | null;
			/** The cloud provider for the region */
			provider?: string | null;
			/** Whether new clusters can be created in this region */
			enabled?: boolean | null;
			/** List of public IP addresses for the region */
			public_ip_addresses?: Array<string> | null;
			/** The name of the region */
			display_name?: string | null;
			/** The location of the region */
			location?: string | null;
			/** The slug identifier for the region */
			slug?: string | null;
		}> | null;
	};
	'roles.create': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'roles.getDefaultRole': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.getRole': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the role */
			id?: string | null;
			/** The name of the role */
			name?: string | null;
			/** The database connection string */
			access_host_url?: string | null;
			/** The database connection string for private connections */
			private_access_host_url?: string | null;
			/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
			public_access_host_url?: string | null;
			/** The service name to set up private connectivity */
			private_connection_service_name?: string | null;
			/** The database user name */
			username?: string | null;
			/** The base username without branch routing suffix */
			base_username?: string | null;
			/** The plaintext password, available only after create */
			password?: string | null;
			/** The database name */
			database_name?: string | null;
			/** When the role was created */
			created_at?: string | null;
			/** When the role was updated */
			updated_at?: string | null;
			/** When the role was deleted */
			deleted_at?: string | null;
			/** When the role expires */
			expires_at?: string | null;
			/** When the role was dropped */
			dropped_at?: string | null;
			/** When the role was disabled */
			disabled_at?: string | null;
			/** Error message available when dropping the role fails */
			drop_failed?: string | null;
			/** Whether the role is ready to accept connections */
			ready?: boolean | null;
			/** True if the credentials are expired */
			expired?: boolean | null;
			/** Whether the role is the default postgres user */
			default?: boolean | null;
			/** Number of seconds before the credentials expire */
			ttl?: number | null;
			/** Database roles these credentials inherit */
			inherited_roles?: Array<string> | null;
			/** Whether the role has the REPLICATION attribute */
			with_replication?: boolean | null;
			branch?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			query_safety_settings?: {
				/** Require WHERE clause on DELETE statements */
				require_where_on_delete?: string | null;
				/** Require WHERE clause on UPDATE statements */
				require_where_on_update?: string | null;
			} | null;
		}> | null;
	};
	'roles.reassignRoleObjects': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'roles.renewRole': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.resetDefaultRole': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.resetRole': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'roles.update': {
		/** The ID of the role */
		id?: string | null;
		/** The name of the role */
		name?: string | null;
		/** The database connection string */
		access_host_url?: string | null;
		/** The database connection string for private connections */
		private_access_host_url?: string | null;
		/** The public database host. Not affected by private-only connection string settings. Null when the database only accepts private connections. */
		public_access_host_url?: string | null;
		/** The service name to set up private connectivity */
		private_connection_service_name?: string | null;
		/** The database user name */
		username?: string | null;
		/** The base username without branch routing suffix */
		base_username?: string | null;
		/** The plaintext password, available only after create */
		password?: string | null;
		/** The database name */
		database_name?: string | null;
		/** When the role was created */
		created_at?: string | null;
		/** When the role was updated */
		updated_at?: string | null;
		/** When the role was deleted */
		deleted_at?: string | null;
		/** When the role expires */
		expires_at?: string | null;
		/** When the role was dropped */
		dropped_at?: string | null;
		/** When the role was disabled */
		disabled_at?: string | null;
		/** Error message available when dropping the role fails */
		drop_failed?: string | null;
		/** Whether the role is ready to accept connections */
		ready?: boolean | null;
		/** True if the credentials are expired */
		expired?: boolean | null;
		/** Whether the role is the default postgres user */
		default?: boolean | null;
		/** Number of seconds before the credentials expire */
		ttl?: number | null;
		/** Database roles these credentials inherit */
		inherited_roles?: Array<string> | null;
		/** Whether the role has the REPLICATION attribute */
		with_replication?: boolean | null;
		branch?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		query_safety_settings?: {
			/** Require WHERE clause on DELETE statements */
			require_where_on_delete?: string | null;
			/** Require WHERE clause on UPDATE statements */
			require_where_on_update?: string | null;
		} | null;
	};
	'schemaRecommendations.dismissSchemaRecommendation': {
		/** The ID of the schema recommendation */
		id?: string | null;
		/** The URL to the schema recommendation in the app */
		html_url?: string | null;
		/** The title of the schema recommendation */
		title?: string | null;
		/** The name of the table the recommendation applies to */
		table_name?: string | null;
		/** The keyspace the recommendation applies to */
		keyspace?: string | null;
		/** The DDL statement to apply the recommendation */
		ddl_statement?: string | null;
		/** The number of the schema recommendation */
		number?: number | null;
		/** The state of the recommendation */
		state?: string | null;
		/** The type of recommendation */
		recommendation_type?: string | null;
		/** When the recommendation was created */
		created_at?: string | null;
		/** When the recommendation was last updated */
		updated_at?: string | null;
		/** When the recommendation was applied */
		applied_at?: string | null;
		/** When the recommendation was dismissed */
		dismissed_at?: string | null;
		closed_by_deploy_request?: {
			/** The ID of the deploy request */
			id?: string | null;
			/** The ID of the branch */
			branch_id?: string | null;
			/** The number of the deploy request */
			number?: number | null;
		} | null;
		dismissed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'schemaRecommendations.get': {
		/** The ID of the schema recommendation */
		id?: string | null;
		/** The URL to the schema recommendation in the app */
		html_url?: string | null;
		/** The title of the schema recommendation */
		title?: string | null;
		/** The name of the table the recommendation applies to */
		table_name?: string | null;
		/** The keyspace the recommendation applies to */
		keyspace?: string | null;
		/** The DDL statement to apply the recommendation */
		ddl_statement?: string | null;
		/** The number of the schema recommendation */
		number?: number | null;
		/** The state of the recommendation */
		state?: string | null;
		/** The type of recommendation */
		recommendation_type?: string | null;
		/** When the recommendation was created */
		created_at?: string | null;
		/** When the recommendation was last updated */
		updated_at?: string | null;
		/** When the recommendation was applied */
		applied_at?: string | null;
		/** When the recommendation was dismissed */
		dismissed_at?: string | null;
		closed_by_deploy_request?: {
			/** The ID of the deploy request */
			id?: string | null;
			/** The ID of the branch */
			branch_id?: string | null;
			/** The number of the deploy request */
			number?: number | null;
		} | null;
		dismissed_by?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'schemaRecommendations.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the schema recommendation */
			id?: string | null;
			/** The URL to the schema recommendation in the app */
			html_url?: string | null;
			/** The title of the schema recommendation */
			title?: string | null;
			/** The name of the table the recommendation applies to */
			table_name?: string | null;
			/** The keyspace the recommendation applies to */
			keyspace?: string | null;
			/** The DDL statement to apply the recommendation */
			ddl_statement?: string | null;
			/** The number of the schema recommendation */
			number?: number | null;
			/** The state of the recommendation */
			state?: string | null;
			/** The type of recommendation */
			recommendation_type?: string | null;
			/** When the recommendation was created */
			created_at?: string | null;
			/** When the recommendation was last updated */
			updated_at?: string | null;
			/** When the recommendation was applied */
			applied_at?: string | null;
			/** When the recommendation was dismissed */
			dismissed_at?: string | null;
			closed_by_deploy_request?: {
				/** The ID of the deploy request */
				id?: string | null;
				/** The ID of the branch */
				branch_id?: string | null;
				/** The number of the deploy request */
				number?: number | null;
			} | null;
			dismissed_by?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'serviceTokens.create': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'serviceTokens.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'serviceTokens.duplicateServiceToken': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'serviceTokens.get': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'serviceTokens.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the service token */
			id?: string | null;
			/** The name of the service token */
			name?: string | null;
			/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
			cidrs?: Array<string> | null;
			/** The display name of the service token */
			display_name?: string | null;
			/** The plaintext token. Available only after create. */
			token?: string | null;
			/** The plaintext refresh token. Available only after create. */
			plain_text_refresh_token?: string | null;
			/** The image source for the avatar of the service token */
			avatar_url?: string | null;
			/** When the service token was created */
			created_at?: string | null;
			/** When the service token was last updated */
			updated_at?: string | null;
			/** When the service token will expire */
			expires_at?: string | null;
			/** When the service token was last used */
			last_used_at?: string | null;
			/** The IP address from the service token's latest use */
			last_used_ip?: string | null;
			/** The location of the service token's latest use */
			last_used_location?: string | null;
			/** The autonomous system number for the service token's latest use */
			last_used_asn?: number | null;
			/** The autonomous system organization for the service token's latest use */
			last_used_asn_organization?: string | null;
			/** The ID of the actor on whose behalf the service token was created */
			actor_id?: string | null;
			/** The name of the actor on whose behalf the service token was created */
			actor_display_name?: string | null;
			/** The type of the actor on whose behalf the service token was created */
			actor_type?: string | null;
			service_token_accesses?: Array<{
				/** The ID of the service token access */
				id?: string | null;
				/** The name of the service token access */
				access?: string | null;
				/** The description of the service token access */
				description?: string | null;
				/** The name of the resource the service token access gives access to */
				resource_name?: string | null;
				/** The ID of the resource the service token access gives access to */
				resource_id?: string | null;
				/** The type of the resource the service token access gives access to */
				resource_type?: string | null;
				resource?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
			}> | null;
			oauth_accesses_by_resource?: {
				database?: {
					databases?: Array<{
						/** the name of the database the token has access to */
						name?: string | null;
						/** the id of the database the token has access to */
						id?: string | null;
						/** the name of the database's organization */
						organization?: string | null;
						/** the planetscale app url for the database */
						url?: string | null;
					}> | null;
					accesses?: Array<{
						/** The name of the access scope */
						name?: string | null;
						/** The scope description */
						description?: string | null;
					}> | null;
				} | null;
				organization?: {
					organizations?: Array<{
						/** the name of the organization */
						name?: string | null;
						/** the id of the organization */
						id?: string | null;
						/** the planetscale app url for the organization */
						url?: string | null;
					}> | null;
					accesses?: Array<{
						/** The name of the access scope */
						name?: string | null;
						/** The scope description */
						description?: string | null;
					}> | null;
				} | null;
				branch?: {
					branches?: Array<{
						/** the name of the branch */
						name?: string | null;
						/** the id of the branch */
						id?: string | null;
						/** the name of the database the branch belongs to */
						database?: string | null;
						/** the name of the organization the branch belongs to */
						organization?: string | null;
						/** the planetscale app url for the branch */
						url?: string | null;
					}> | null;
					accesses?: Array<{
						/** The name of the access scope */
						name?: string | null;
						/** The scope description */
						description?: string | null;
					}> | null;
				} | null;
				user?: {
					users?: Array<{
						/** the name of the user */
						name?: string | null;
						/** the id of the user */
						id?: string | null;
					}> | null;
					accesses?: Array<{
						/** The name of the access scope */
						name?: string | null;
						/** The scope description */
						description?: string | null;
					}> | null;
				} | null;
			} | null;
		}> | null;
	};
	'serviceTokens.update': {
		/** The ID of the service token */
		id?: string | null;
		/** The name of the service token */
		name?: string | null;
		/** List of IP addresses or CIDR ranges that can use this service token. Empty means unrestricted. */
		cidrs?: Array<string> | null;
		/** The display name of the service token */
		display_name?: string | null;
		/** The plaintext token. Available only after create. */
		token?: string | null;
		/** The plaintext refresh token. Available only after create. */
		plain_text_refresh_token?: string | null;
		/** The image source for the avatar of the service token */
		avatar_url?: string | null;
		/** When the service token was created */
		created_at?: string | null;
		/** When the service token was last updated */
		updated_at?: string | null;
		/** When the service token will expire */
		expires_at?: string | null;
		/** When the service token was last used */
		last_used_at?: string | null;
		/** The IP address from the service token's latest use */
		last_used_ip?: string | null;
		/** The location of the service token's latest use */
		last_used_location?: string | null;
		/** The autonomous system number for the service token's latest use */
		last_used_asn?: number | null;
		/** The autonomous system organization for the service token's latest use */
		last_used_asn_organization?: string | null;
		/** The ID of the actor on whose behalf the service token was created */
		actor_id?: string | null;
		/** The name of the actor on whose behalf the service token was created */
		actor_display_name?: string | null;
		/** The type of the actor on whose behalf the service token was created */
		actor_type?: string | null;
		service_token_accesses?: Array<{
			/** The ID of the service token access */
			id?: string | null;
			/** The name of the service token access */
			access?: string | null;
			/** The description of the service token access */
			description?: string | null;
			/** The name of the resource the service token access gives access to */
			resource_name?: string | null;
			/** The ID of the resource the service token access gives access to */
			resource_id?: string | null;
			/** The type of the resource the service token access gives access to */
			resource_type?: string | null;
			resource?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
		}> | null;
		oauth_accesses_by_resource?: {
			database?: {
				databases?: Array<{
					/** the name of the database the token has access to */
					name?: string | null;
					/** the id of the database the token has access to */
					id?: string | null;
					/** the name of the database's organization */
					organization?: string | null;
					/** the planetscale app url for the database */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			organization?: {
				organizations?: Array<{
					/** the name of the organization */
					name?: string | null;
					/** the id of the organization */
					id?: string | null;
					/** the planetscale app url for the organization */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			branch?: {
				branches?: Array<{
					/** the name of the branch */
					name?: string | null;
					/** the id of the branch */
					id?: string | null;
					/** the name of the database the branch belongs to */
					database?: string | null;
					/** the name of the organization the branch belongs to */
					organization?: string | null;
					/** the planetscale app url for the branch */
					url?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
			user?: {
				users?: Array<{
					/** the name of the user */
					name?: string | null;
					/** the id of the user */
					id?: string | null;
				}> | null;
				accesses?: Array<{
					/** The name of the access scope */
					name?: string | null;
					/** The scope description */
					description?: string | null;
				}> | null;
			} | null;
		} | null;
	};
	'switchovers.create': {
		/** The ID of the switchover */
		id?: string | null;
		/** The state of the switchover */
		state?: string | null;
		/** How the primary was moved. `switchover` promotes a replica on a highly available branch; `restart` restarts the single instance of a branch that has no replicas. Absent until the operator selects one. */
		method?: string | null;
		/** Why the switchover failed. A failed switchover has an unconfirmed outcome and does not imply the primary stayed put. */
		error?: string | null;
		/** When the switchover was requested */
		started_at?: string | null;
		/** When the switchover finished */
		completed_at?: string | null;
		/** When the switchover was created */
		created_at?: string | null;
		/** When the switchover was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'switchovers.get': {
		/** The ID of the switchover */
		id?: string | null;
		/** The state of the switchover */
		state?: string | null;
		/** How the primary was moved. `switchover` promotes a replica on a highly available branch; `restart` restarts the single instance of a branch that has no replicas. Absent until the operator selects one. */
		method?: string | null;
		/** Why the switchover failed. A failed switchover has an unconfirmed outcome and does not imply the primary stayed put. */
		error?: string | null;
		/** When the switchover was requested */
		started_at?: string | null;
		/** When the switchover finished */
		completed_at?: string | null;
		/** When the switchover was created */
		created_at?: string | null;
		/** When the switchover was last updated */
		updated_at?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
	};
	'switchovers.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the switchover */
			id?: string | null;
			/** The state of the switchover */
			state?: string | null;
			/** How the primary was moved. `switchover` promotes a replica on a highly available branch; `restart` restarts the single instance of a branch that has no replicas. Absent until the operator selects one. */
			method?: string | null;
			/** Why the switchover failed. A failed switchover has an unconfirmed outcome and does not imply the primary stayed put. */
			error?: string | null;
			/** When the switchover was requested */
			started_at?: string | null;
			/** When the switchover finished */
			completed_at?: string | null;
			/** When the switchover was created */
			created_at?: string | null;
			/** When the switchover was last updated */
			updated_at?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
		}> | null;
	};
	'teamMembers.addOrganizationTeamMember': {
		/** The ID of the team membership */
		id?: string | null;
		user?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the membership was created */
		created_at?: string | null;
		/** When the membership was last updated */
		updated_at?: string | null;
		passwords?: Array<{
			/** The ID for the password */
			id?: string | null;
			/** The display name for the password */
			name?: string | null;
			/** The role for the password */
			role?: string | null;
			/** List of IP addresses or CIDR ranges that can use this password */
			cidrs?: Array<string> | null;
			/** When the password was created */
			created_at?: string | null;
			/** When the password was deleted */
			deleted_at?: string | null;
			/** When the password will expire */
			expires_at?: string | null;
			/** When the password last connected */
			last_used_at?: string | null;
			/** True if the credentials are expired */
			expired?: boolean | null;
			/** True if the credentials connect directly to a vtgate, bypassing load balancers */
			direct_vtgate?: boolean | null;
			/** The list of hosts in each availability zone providing direct access to a vtgate */
			direct_vtgate_addresses?: Array<string> | null;
			/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
			ttl_seconds?: number | null;
			/** The host URL for the password */
			access_host_url?: string | null;
			/** The regional host URL */
			access_host_regional_url?: string | null;
			/** The read-only replica host URLs */
			access_host_regional_urls?: Array<string> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
			/** The username for the password */
			username?: string | null;
			/** The plaintext password. Null except in the response from the create endpoint. */
			plain_text?: string | null;
			/** Whether or not the password is for a read replica */
			replica?: boolean | null;
			/** Whether or not the password is scoped to a read-only region */
			read_only_region?: boolean | null;
			/** Whether or not the password can be renewed */
			renewable?: boolean | null;
			database_branch?: {
				/** The name for the branch */
				name?: string | null;
				/** The ID for the branch */
				id?: string | null;
				/** Whether or not the branch is a production branch */
				production?: boolean | null;
				/** The address of the MySQL provider for the branch */
				mysql_edge_address?: string | null;
				/** True if private connectivity is enabled */
				private_edge_connectivity?: boolean | null;
			} | null;
		}> | null;
	};
	'teamMembers.get': {
		/** The ID of the team membership */
		id?: string | null;
		user?: {
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		} | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** When the membership was created */
		created_at?: string | null;
		/** When the membership was last updated */
		updated_at?: string | null;
		passwords?: Array<{
			/** The ID for the password */
			id?: string | null;
			/** The display name for the password */
			name?: string | null;
			/** The role for the password */
			role?: string | null;
			/** List of IP addresses or CIDR ranges that can use this password */
			cidrs?: Array<string> | null;
			/** When the password was created */
			created_at?: string | null;
			/** When the password was deleted */
			deleted_at?: string | null;
			/** When the password will expire */
			expires_at?: string | null;
			/** When the password last connected */
			last_used_at?: string | null;
			/** True if the credentials are expired */
			expired?: boolean | null;
			/** True if the credentials connect directly to a vtgate, bypassing load balancers */
			direct_vtgate?: boolean | null;
			/** The list of hosts in each availability zone providing direct access to a vtgate */
			direct_vtgate_addresses?: Array<string> | null;
			/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
			ttl_seconds?: number | null;
			/** The host URL for the password */
			access_host_url?: string | null;
			/** The regional host URL */
			access_host_regional_url?: string | null;
			/** The read-only replica host URLs */
			access_host_regional_urls?: Array<string> | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			region?: {
				/** The ID of the region */
				id?: string | null;
				/** Provider for the region (ex. AWS) */
				provider?: string | null;
				/** Whether or not the region is currently active */
				enabled?: boolean | null;
				/** Public IP addresses for the region */
				public_ip_addresses?: Array<string> | null;
				/** Name of the region */
				display_name?: string | null;
				/** Location of the region */
				location?: string | null;
				/** The slug of the region */
				slug?: string | null;
				/** True if the region is the default for new branch creation */
				current_default?: boolean | null;
				/** Whether the region supports MySQL/Vitess databases */
				mysql_supported?: boolean | null;
				/** Whether the region supports PostgreSQL databases */
				postgresql_supported?: boolean | null;
				/** Whether the region supports Neki databases */
				neki_supported?: boolean | null;
				/** Whether the region is shared, or private to the organization (single or managed) */
				tenancy?: string | null;
				/** Whether new databases can be created in the region */
				available?: boolean | null;
				availability_zones?: Array<{
					/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
					name?: string | null;
					/** Provider availability zone ID when available (e.g. AWS use1-az1). */
					id?: string | null;
					/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
					default?: boolean | null;
				}> | null;
			} | null;
			/** The username for the password */
			username?: string | null;
			/** The plaintext password. Null except in the response from the create endpoint. */
			plain_text?: string | null;
			/** Whether or not the password is for a read replica */
			replica?: boolean | null;
			/** Whether or not the password is scoped to a read-only region */
			read_only_region?: boolean | null;
			/** Whether or not the password can be renewed */
			renewable?: boolean | null;
			database_branch?: {
				/** The name for the branch */
				name?: string | null;
				/** The ID for the branch */
				id?: string | null;
				/** Whether or not the branch is a production branch */
				production?: boolean | null;
				/** The address of the MySQL provider for the branch */
				mysql_edge_address?: string | null;
				/** True if private connectivity is enabled */
				private_edge_connectivity?: boolean | null;
			} | null;
		}> | null;
	};
	'teamMembers.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the team membership */
			id?: string | null;
			user?: {
				/** The ID of the user */
				id?: string | null;
				/** The display name of the user */
				display_name?: string | null;
				/** The name of the user */
				name?: string | null;
				/** The email of the user */
				email?: string | null;
				/** The URL source of the user's avatar */
				avatar_url?: string | null;
				/** When the user was created */
				created_at?: string | null;
				/** When the user was last updated */
				updated_at?: string | null;
				/** Whether or not the user has configured two factor authentication */
				two_factor_auth_configured?: boolean | null;
				default_organization?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
				/** Whether or not the user is managed by SSO. */
				sso?: boolean | null;
				/** Whether or not the user is managed by an authentication provider. */
				managed?: boolean | null;
				/** Whether or not the user is managed by a SSO directory. */
				directory_managed?: boolean | null;
				/** Whether or not the user is verified by email. */
				email_verified?: boolean | null;
			} | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** When the membership was created */
			created_at?: string | null;
			/** When the membership was last updated */
			updated_at?: string | null;
			passwords?: Array<{
				/** The ID for the password */
				id?: string | null;
				/** The display name for the password */
				name?: string | null;
				/** The role for the password */
				role?: string | null;
				/** List of IP addresses or CIDR ranges that can use this password */
				cidrs?: Array<string> | null;
				/** When the password was created */
				created_at?: string | null;
				/** When the password was deleted */
				deleted_at?: string | null;
				/** When the password will expire */
				expires_at?: string | null;
				/** When the password last connected */
				last_used_at?: string | null;
				/** True if the credentials are expired */
				expired?: boolean | null;
				/** True if the credentials connect directly to a vtgate, bypassing load balancers */
				direct_vtgate?: boolean | null;
				/** The list of hosts in each availability zone providing direct access to a vtgate */
				direct_vtgate_addresses?: Array<string> | null;
				/** Time to live (in seconds) for the password. The password will be invalid when TTL has passed */
				ttl_seconds?: number | null;
				/** The host URL for the password */
				access_host_url?: string | null;
				/** The regional host URL */
				access_host_regional_url?: string | null;
				/** The read-only replica host URLs */
				access_host_regional_urls?: Array<string> | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				region?: {
					/** The ID of the region */
					id?: string | null;
					/** Provider for the region (ex. AWS) */
					provider?: string | null;
					/** Whether or not the region is currently active */
					enabled?: boolean | null;
					/** Public IP addresses for the region */
					public_ip_addresses?: Array<string> | null;
					/** Name of the region */
					display_name?: string | null;
					/** Location of the region */
					location?: string | null;
					/** The slug of the region */
					slug?: string | null;
					/** True if the region is the default for new branch creation */
					current_default?: boolean | null;
					/** Whether the region supports MySQL/Vitess databases */
					mysql_supported?: boolean | null;
					/** Whether the region supports PostgreSQL databases */
					postgresql_supported?: boolean | null;
					/** Whether the region supports Neki databases */
					neki_supported?: boolean | null;
					/** Whether the region is shared, or private to the organization (single or managed) */
					tenancy?: string | null;
					/** Whether new databases can be created in the region */
					available?: boolean | null;
					availability_zones?: Array<{
						/** Provider availability zone name in the account where the database is deployed (e.g. us-east-1a) */
						name?: string | null;
						/** Provider availability zone ID when available (e.g. AWS use1-az1). */
						id?: string | null;
						/** Whether this zone is in the caller-stable default selection of three (seeded by the authenticated user or service token) */
						default?: boolean | null;
					}> | null;
				} | null;
				/** The username for the password */
				username?: string | null;
				/** The plaintext password. Null except in the response from the create endpoint. */
				plain_text?: string | null;
				/** Whether or not the password is for a read replica */
				replica?: boolean | null;
				/** Whether or not the password is scoped to a read-only region */
				read_only_region?: boolean | null;
				/** Whether or not the password can be renewed */
				renewable?: boolean | null;
				database_branch?: {
					/** The name for the branch */
					name?: string | null;
					/** The ID for the branch */
					id?: string | null;
					/** Whether or not the branch is a production branch */
					production?: boolean | null;
					/** The address of the MySQL provider for the branch */
					mysql_edge_address?: string | null;
					/** True if private connectivity is enabled */
					private_edge_connectivity?: boolean | null;
				} | null;
			}> | null;
		}> | null;
	};
	'teamMembers.removeOrganizationTeamMember': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'teams.create': {
		/** The ID of the team */
		id?: string | null;
		/** The display name of the team */
		display_name?: string | null;
		creator?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		members?: Array<{
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		}> | null;
		databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		analyst_databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		/** The name of the team */
		name?: string | null;
		/** The slug of the team */
		slug?: string | null;
		/** When the team was created */
		created_at?: string | null;
		/** When the team was last updated */
		updated_at?: string | null;
		/** The description of the team */
		description?: string | null;
		/** Whether the team is managed through SSO/directory services */
		managed?: boolean | null;
	};
	'teams.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': {
		/** The ID of the team */
		id?: string | null;
		/** The display name of the team */
		display_name?: string | null;
		creator?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		members?: Array<{
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		}> | null;
		databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		analyst_databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		/** The name of the team */
		name?: string | null;
		/** The slug of the team */
		slug?: string | null;
		/** When the team was created */
		created_at?: string | null;
		/** When the team was last updated */
		updated_at?: string | null;
		/** The description of the team */
		description?: string | null;
		/** Whether the team is managed through SSO/directory services */
		managed?: boolean | null;
	};
	'teams.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		/** The total number of matching results */
		total_count?: number | null;
		/** The total number of pages of matching results */
		total_pages?: number | null;
		data?: Array<{
			/** The ID of the team */
			id?: string | null;
			/** The display name of the team */
			display_name?: string | null;
			creator?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			members?: Array<{
				/** The ID of the user */
				id?: string | null;
				/** The display name of the user */
				display_name?: string | null;
				/** The name of the user */
				name?: string | null;
				/** The email of the user */
				email?: string | null;
				/** The URL source of the user's avatar */
				avatar_url?: string | null;
				/** When the user was created */
				created_at?: string | null;
				/** When the user was last updated */
				updated_at?: string | null;
				/** Whether or not the user has configured two factor authentication */
				two_factor_auth_configured?: boolean | null;
				default_organization?: {
					/** The ID for the resource */
					id?: string | null;
					/** The name for the resource */
					name?: string | null;
					/** When the resource was created */
					created_at?: string | null;
					/** When the resource was last updated */
					updated_at?: string | null;
					/** When the resource was deleted, if deleted */
					deleted_at?: string | null;
				} | null;
				/** Whether or not the user is managed by SSO. */
				sso?: boolean | null;
				/** Whether or not the user is managed by an authentication provider. */
				managed?: boolean | null;
				/** Whether or not the user is managed by a SSO directory. */
				directory_managed?: boolean | null;
				/** Whether or not the user is verified by email. */
				email_verified?: boolean | null;
			}> | null;
			databases?: Array<{
				/** The ID of the database */
				id?: string | null;
				/** The name of the database */
				name?: string | null;
				/** The URL to the database API endpoint */
				url?: string | null;
				/** The URL to retrieve this database's branches via the API */
				branches_url?: string | null;
			}> | null;
			analyst_databases?: Array<{
				/** The ID of the database */
				id?: string | null;
				/** The name of the database */
				name?: string | null;
				/** The URL to the database API endpoint */
				url?: string | null;
				/** The URL to retrieve this database's branches via the API */
				branches_url?: string | null;
			}> | null;
			/** The name of the team */
			name?: string | null;
			/** The slug of the team */
			slug?: string | null;
			/** When the team was created */
			created_at?: string | null;
			/** When the team was last updated */
			updated_at?: string | null;
			/** The description of the team */
			description?: string | null;
			/** Whether the team is managed through SSO/directory services */
			managed?: boolean | null;
		}> | null;
	};
	'teams.update': {
		/** The ID of the team */
		id?: string | null;
		/** The display name of the team */
		display_name?: string | null;
		creator?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		members?: Array<{
			/** The ID of the user */
			id?: string | null;
			/** The display name of the user */
			display_name?: string | null;
			/** The name of the user */
			name?: string | null;
			/** The email of the user */
			email?: string | null;
			/** The URL source of the user's avatar */
			avatar_url?: string | null;
			/** When the user was created */
			created_at?: string | null;
			/** When the user was last updated */
			updated_at?: string | null;
			/** Whether or not the user has configured two factor authentication */
			two_factor_auth_configured?: boolean | null;
			default_organization?: {
				/** The ID for the resource */
				id?: string | null;
				/** The name for the resource */
				name?: string | null;
				/** When the resource was created */
				created_at?: string | null;
				/** When the resource was last updated */
				updated_at?: string | null;
				/** When the resource was deleted, if deleted */
				deleted_at?: string | null;
			} | null;
			/** Whether or not the user is managed by SSO. */
			sso?: boolean | null;
			/** Whether or not the user is managed by an authentication provider. */
			managed?: boolean | null;
			/** Whether or not the user is managed by a SSO directory. */
			directory_managed?: boolean | null;
			/** Whether or not the user is verified by email. */
			email_verified?: boolean | null;
		}> | null;
		databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		analyst_databases?: Array<{
			/** The ID of the database */
			id?: string | null;
			/** The name of the database */
			name?: string | null;
			/** The URL to the database API endpoint */
			url?: string | null;
			/** The URL to retrieve this database's branches via the API */
			branches_url?: string | null;
		}> | null;
		/** The name of the team */
		name?: string | null;
		/** The slug of the team */
		slug?: string | null;
		/** When the team was created */
		created_at?: string | null;
		/** When the team was last updated */
		updated_at?: string | null;
		/** The description of the team */
		description?: string | null;
		/** Whether the team is managed through SSO/directory services */
		managed?: boolean | null;
	};
	'trafficBudgets.create': {
		/** The ID of the traffic budget */
		id?: string | null;
		/** The name of the budget */
		name?: string | null;
		/** The mode of the budget */
		mode?: string | null;
		/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		capacity?: number | null;
		/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
		rate?: number | null;
		/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		burst?: number | null;
		/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
		concurrency?: number | null;
		/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
		warning_threshold?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		rules?: Array<{
			/** The ID of the traffic rule */
			id?: string | null;
			/** The kind of rule */
			kind?: string | null;
			tags?: Array<{
				/** The ID of the key for this tag */
				key_id?: string | null;
				/** The key for this tag */
				key?: string | null;
				/** The value for this tag */
				value?: string | null;
				/** The source of this tag */
				source?: string | null;
			}> | null;
			/** The query fingerprint targeted by this rule */
			fingerprint?: string | null;
			/** The keyspace of the fingerprint */
			keyspace?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** Syntax highlighted SQL for rules with SQL keys */
			syntax_highlighted_sql?: string | null;
			/** When the rule was created */
			created_at?: string | null;
			/** When the rule was updated */
			updated_at?: string | null;
		}> | null;
		/** When the budget was created */
		created_at?: string | null;
		/** When the budget was updated */
		updated_at?: string | null;
	};
	'trafficBudgets.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'trafficBudgets.get': {
		/** The ID of the traffic budget */
		id?: string | null;
		/** The name of the budget */
		name?: string | null;
		/** The mode of the budget */
		mode?: string | null;
		/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		capacity?: number | null;
		/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
		rate?: number | null;
		/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		burst?: number | null;
		/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
		concurrency?: number | null;
		/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
		warning_threshold?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		rules?: Array<{
			/** The ID of the traffic rule */
			id?: string | null;
			/** The kind of rule */
			kind?: string | null;
			tags?: Array<{
				/** The ID of the key for this tag */
				key_id?: string | null;
				/** The key for this tag */
				key?: string | null;
				/** The value for this tag */
				value?: string | null;
				/** The source of this tag */
				source?: string | null;
			}> | null;
			/** The query fingerprint targeted by this rule */
			fingerprint?: string | null;
			/** The keyspace of the fingerprint */
			keyspace?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** Syntax highlighted SQL for rules with SQL keys */
			syntax_highlighted_sql?: string | null;
			/** When the rule was created */
			created_at?: string | null;
			/** When the rule was updated */
			updated_at?: string | null;
		}> | null;
		/** When the budget was created */
		created_at?: string | null;
		/** When the budget was updated */
		updated_at?: string | null;
	};
	'trafficBudgets.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the traffic budget */
			id?: string | null;
			/** The name of the budget */
			name?: string | null;
			/** The mode of the budget */
			mode?: string | null;
			/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
			capacity?: number | null;
			/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
			rate?: number | null;
			/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
			burst?: number | null;
			/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
			concurrency?: number | null;
			/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
			warning_threshold?: number | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			rules?: Array<{
				/** The ID of the traffic rule */
				id?: string | null;
				/** The kind of rule */
				kind?: string | null;
				tags?: Array<{
					/** The ID of the key for this tag */
					key_id?: string | null;
					/** The key for this tag */
					key?: string | null;
					/** The value for this tag */
					value?: string | null;
					/** The source of this tag */
					source?: string | null;
				}> | null;
				/** The query fingerprint targeted by this rule */
				fingerprint?: string | null;
				/** The keyspace of the fingerprint */
				keyspace?: string | null;
				actor?: {
					/** The ID of the actor */
					id?: string | null;
					/** The name of the actor */
					display_name?: string | null;
					/** The URL of the actor's avatar */
					avatar_url?: string | null;
				} | null;
				/** Syntax highlighted SQL for rules with SQL keys */
				syntax_highlighted_sql?: string | null;
				/** When the rule was created */
				created_at?: string | null;
				/** When the rule was updated */
				updated_at?: string | null;
			}> | null;
			/** When the budget was created */
			created_at?: string | null;
			/** When the budget was updated */
			updated_at?: string | null;
		}> | null;
	};
	'trafficBudgets.update': {
		/** The ID of the traffic budget */
		id?: string | null;
		/** The name of the budget */
		name?: string | null;
		/** The mode of the budget */
		mode?: string | null;
		/** The maximum capacity that can be banked, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		capacity?: number | null;
		/** The rate at which capacity refills, as a percentage of server resources (0-100). Unlimited when not set. */
		rate?: number | null;
		/** The maximum capacity a single query can consume, measured as a percentage of seconds of full server usage (0-6000). Unlimited when not set. */
		burst?: number | null;
		/** The percentage of available worker processes this policy can use (0-100). Unlimited when not set. */
		concurrency?: number | null;
		/** A percentage of capacity, burst, or concurrency thresholds to emit warnings for enforced budgets (0-100). */
		warning_threshold?: number | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		rules?: Array<{
			/** The ID of the traffic rule */
			id?: string | null;
			/** The kind of rule */
			kind?: string | null;
			tags?: Array<{
				/** The ID of the key for this tag */
				key_id?: string | null;
				/** The key for this tag */
				key?: string | null;
				/** The value for this tag */
				value?: string | null;
				/** The source of this tag */
				source?: string | null;
			}> | null;
			/** The query fingerprint targeted by this rule */
			fingerprint?: string | null;
			/** The keyspace of the fingerprint */
			keyspace?: string | null;
			actor?: {
				/** The ID of the actor */
				id?: string | null;
				/** The name of the actor */
				display_name?: string | null;
				/** The URL of the actor's avatar */
				avatar_url?: string | null;
			} | null;
			/** Syntax highlighted SQL for rules with SQL keys */
			syntax_highlighted_sql?: string | null;
			/** When the rule was created */
			created_at?: string | null;
			/** When the rule was updated */
			updated_at?: string | null;
		}> | null;
		/** When the budget was created */
		created_at?: string | null;
		/** When the budget was updated */
		updated_at?: string | null;
	};
	'trafficRules.create': {
		/** The ID of the traffic rule */
		id?: string | null;
		/** The kind of rule */
		kind?: string | null;
		tags?: Array<{
			/** The ID of the key for this tag */
			key_id?: string | null;
			/** The key for this tag */
			key?: string | null;
			/** The value for this tag */
			value?: string | null;
			/** The source of this tag */
			source?: string | null;
		}> | null;
		/** The query fingerprint targeted by this rule */
		fingerprint?: string | null;
		/** The keyspace of the fingerprint */
		keyspace?: string | null;
		actor?: {
			/** The ID of the actor */
			id?: string | null;
			/** The name of the actor */
			display_name?: string | null;
			/** The URL of the actor's avatar */
			avatar_url?: string | null;
		} | null;
		/** Syntax highlighted SQL for rules with SQL keys */
		syntax_highlighted_sql?: string | null;
		/** When the rule was created */
		created_at?: string | null;
		/** When the rule was updated */
		updated_at?: string | null;
	};
	'trafficRules.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': {
		/** The ID of the user */
		id?: string | null;
		/** The display name of the user */
		display_name?: string | null;
		/** The name of the user */
		name?: string | null;
		/** The email of the user */
		email?: string | null;
		/** The URL source of the user's avatar */
		avatar_url?: string | null;
		/** When the user was created */
		created_at?: string | null;
		/** When the user was last updated */
		updated_at?: string | null;
		/** Whether or not the user has configured two factor authentication */
		two_factor_auth_configured?: boolean | null;
		default_organization?: {
			/** The ID for the resource */
			id?: string | null;
			/** The name for the resource */
			name?: string | null;
			/** When the resource was created */
			created_at?: string | null;
			/** When the resource was last updated */
			updated_at?: string | null;
			/** When the resource was deleted, if deleted */
			deleted_at?: string | null;
		} | null;
		/** Whether or not the user is managed by SSO. */
		sso?: boolean | null;
		/** Whether or not the user is managed by an authentication provider. */
		managed?: boolean | null;
		/** Whether or not the user is managed by a SSO directory. */
		directory_managed?: boolean | null;
		/** Whether or not the user is verified by email. */
		email_verified?: boolean | null;
	};
	'vtctldOperations.get': {
		/** The object type, always VtctldOperation */
		type?: string | null;
		/** The UUID of the operation */
		id?: string | null;
		/** The vtctld action being executed, such as move_tables_create */
		action?: string | null;
		/** Timeout in seconds */
		timeout?: number | null;
		/** When the operation was created */
		created_at?: string | null;
		/** When the operation completed, or null while it is still running */
		completed_at?: string | null;
		/** The current state of the operation */
		state?: string | null;
		/** Whether the operation has reached a terminal state */
		completed?: boolean | null;
		/** Operation-specific metadata captured when the operation started */
		metadata?: Record<string, PlanetScaleJsonValue> | null;
		/** Operation-specific result payload, present once the operation succeeds */
		result?: Record<string, PlanetScaleJsonValue> | null;
		/** The error message, present when the operation fails or its status could not be checked */
		error?: string | null;
	};
	'webhooks.create': {
		/** The ID of the webhook */
		id?: string | null;
		/** The URL the webhook will send events to */
		url?: string | null;
		/** The secret used to sign the webhook payloads */
		secret?: string | null;
		/** Whether the webhook sends an Authorization header */
		authorization_header_configured?: boolean | null;
		/** Whether the webhook is enabled */
		enabled?: boolean | null;
		/** The last result sent by the webhook */
		last_sent_result?: string | null;
		/** Whether the last sent was successful */
		last_sent_success?: boolean | null;
		/** When the last event was sent */
		last_sent_at?: string | null;
		/** When the webhook was created */
		created_at?: string | null;
		/** When the webhook was updated */
		updated_at?: string | null;
		/** The events this webhook subscribes to */
		events?: Array<string> | null;
	};
	'webhooks.delete': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': {
		/** The ID of the webhook */
		id?: string | null;
		/** The URL the webhook will send events to */
		url?: string | null;
		/** The secret used to sign the webhook payloads */
		secret?: string | null;
		/** Whether the webhook sends an Authorization header */
		authorization_header_configured?: boolean | null;
		/** Whether the webhook is enabled */
		enabled?: boolean | null;
		/** The last result sent by the webhook */
		last_sent_result?: string | null;
		/** Whether the last sent was successful */
		last_sent_success?: boolean | null;
		/** When the last event was sent */
		last_sent_at?: string | null;
		/** When the webhook was created */
		created_at?: string | null;
		/** When the webhook was updated */
		updated_at?: string | null;
		/** The events this webhook subscribes to */
		events?: Array<string> | null;
	};
	'webhooks.list': {
		/** The response type. Always "list" for paginated responses. */
		type?: string | null;
		/** The current page number */
		current_page?: number | null;
		/** The maximum number of results per page */
		per_page?: number | null;
		/** The next page number, or null when this is the last page */
		next_page?: number | null;
		/** The next page of results, or null when this is the last page */
		next_page_url?: string | null;
		/** The previous page number, or null when this is the first page */
		prev_page?: number | null;
		/** The previous page of results, or null when this is the first page */
		prev_page_url?: string | null;
		data?: Array<{
			/** The ID of the webhook */
			id?: string | null;
			/** The URL the webhook will send events to */
			url?: string | null;
			/** The secret used to sign the webhook payloads */
			secret?: string | null;
			/** Whether the webhook sends an Authorization header */
			authorization_header_configured?: boolean | null;
			/** Whether the webhook is enabled */
			enabled?: boolean | null;
			/** The last result sent by the webhook */
			last_sent_result?: string | null;
			/** Whether the last sent was successful */
			last_sent_success?: boolean | null;
			/** When the last event was sent */
			last_sent_at?: string | null;
			/** When the webhook was created */
			created_at?: string | null;
			/** When the webhook was updated */
			updated_at?: string | null;
			/** The events this webhook subscribes to */
			events?: Array<string> | null;
		}> | null;
	};
	'webhooks.testWebhook': {
		/** PlanetScale accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.update': {
		/** The ID of the webhook */
		id?: string | null;
		/** The URL the webhook will send events to */
		url?: string | null;
		/** The secret used to sign the webhook payloads */
		secret?: string | null;
		/** Whether the webhook sends an Authorization header */
		authorization_header_configured?: boolean | null;
		/** Whether the webhook is enabled */
		enabled?: boolean | null;
		/** The last result sent by the webhook */
		last_sent_result?: string | null;
		/** Whether the last sent was successful */
		last_sent_success?: boolean | null;
		/** When the last event was sent */
		last_sent_at?: string | null;
		/** When the webhook was created */
		created_at?: string | null;
		/** When the webhook was updated */
		updated_at?: string | null;
		/** The events this webhook subscribes to */
		events?: Array<string> | null;
	};
};
