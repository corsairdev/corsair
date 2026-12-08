// Generated with endpoints/operation-types.ts from PlanetScale's OpenAPI spec:
// one entry per operation in planetscale-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { planetscaleSchemaEntry } from './openapi-schema';
import { createPlanetScaleOperation as op } from './operations';

export const planetscaleEndpointsNested = {
	anomalies: {
		get: op('anomalies.get'),
		list: op('anomalies.list'),
	},
	authAttemptExports: {
		create: op('authAttemptExports.create'),
		downloadAuthAttemptExport: op(
			'authAttemptExports.downloadAuthAttemptExport',
		),
		get: op('authAttemptExports.get'),
	},
	backupPolicies: {
		create: op('backupPolicies.create'),
		delete: op('backupPolicies.delete'),
		get: op('backupPolicies.get'),
		list: op('backupPolicies.list'),
		update: op('backupPolicies.update'),
	},
	backups: {
		create: op('backups.create'),
		delete: op('backups.delete'),
		get: op('backups.get'),
		list: op('backups.list'),
		update: op('backups.update'),
	},
	billingPaymentMethod: {
		delete: op('billingPaymentMethod.delete'),
		get: op('billingPaymentMethod.get'),
	},
	billingPaymentMethodSetup: {
		get: op('billingPaymentMethodSetup.get'),
		update: op('billingPaymentMethodSetup.update'),
	},
	bouncerResizes: {
		update: op('bouncerResizes.update'),
	},
	bouncerRestarts: {
		create: op('bouncerRestarts.create'),
		get: op('bouncerRestarts.get'),
		list: op('bouncerRestarts.list'),
	},
	bouncers: {
		create: op('bouncers.create'),
		delete: op('bouncers.delete'),
		get: op('bouncers.get'),
		list: op('bouncers.list'),
	},
	branchBouncerResizes: {
		list: op('branchBouncerResizes.list'),
	},
	branchChanges: {
		cancelBranchChangeRequest: op('branchChanges.cancelBranchChangeRequest'),
		get: op('branchChanges.get'),
		list: op('branchChanges.list'),
		update: op('branchChanges.update'),
	},
	branchConfigChanges: {
		cancelBranchConfigChangeRequest: op(
			'branchConfigChanges.cancelBranchConfigChangeRequest',
		),
		create: op('branchConfigChanges.create'),
		get: op('branchConfigChanges.get'),
		list: op('branchConfigChanges.list'),
		submitBranchConfigChangeRequests: op(
			'branchConfigChanges.submitBranchConfigChangeRequests',
		),
	},
	branchLogSignatures: {
		create: op('branchLogSignatures.create'),
	},
	branchMaintenances: {
		runBranchMaintenance: op('branchMaintenances.runBranchMaintenance'),
	},
	branchPostgresVersions: {
		list: op('branchPostgresVersions.list'),
	},
	branchResizes: {
		get: op('branchResizes.get'),
		list: op('branchResizes.list'),
		update: op('branchResizes.update'),
	},
	branchVitessParameters: {
		list: op('branchVitessParameters.list'),
	},
	branches: {
		create: op('branches.create'),
		delete: op('branches.delete'),
		demoteBranch: op('branches.demoteBranch'),
		disableSafeMigrations: op('branches.disableSafeMigrations'),
		enableSafeMigrations: op('branches.enableSafeMigrations'),
		getBranch: op('branches.getBranch'),
		getBranchSchema: op('branches.getBranchSchema'),
		lintBranchSchema: op('branches.lintBranchSchema'),
		list: op('branches.list'),
		promoteBranch: op('branches.promoteBranch'),
		updateBranch: op('branches.updateBranch'),
		updateBranchClusterConfig: op('branches.updateBranchClusterConfig'),
		updateSafeMigrations: op('branches.updateSafeMigrations'),
	},
	changeRequests: {
		cancelChangeRequest: op('changeRequests.cancelChangeRequest'),
		get: op('changeRequests.get'),
		list: op('changeRequests.list'),
	},
	clusterExtensions: {
		list: op('clusterExtensions.list'),
	},
	clusterParameters: {
		list: op('clusterParameters.list'),
	},
	dataTopology: {
		get: op('dataTopology.get'),
		update: op('dataTopology.update'),
	},
	databasePostgresIpRestrictions: {
		create: op('databasePostgresIpRestrictions.create'),
		delete: op('databasePostgresIpRestrictions.delete'),
		get: op('databasePostgresIpRestrictions.get'),
		list: op('databasePostgresIpRestrictions.list'),
		update: op('databasePostgresIpRestrictions.update'),
	},
	databaseSleeps: {
		sleepDatabase: op('databaseSleeps.sleepDatabase'),
		wakeDatabase: op('databaseSleeps.wakeDatabase'),
	},
	databases: {
		create: op('databases.create'),
		delete: op('databases.delete'),
		get: op('databases.get'),
		getDatabaseThrottler: op('databases.getDatabaseThrottler'),
		list: op('databases.list'),
		listDatabaseRegions: op('databases.listDatabaseRegions'),
		listReadOnlyRegions: op('databases.listReadOnlyRegions'),
		updateDatabaseSettings: op('databases.updateDatabaseSettings'),
		updateDatabaseThrottler: op('databases.updateDatabaseThrottler'),
	},
	dedicatedReadReplicas: {
		create: op('dedicatedReadReplicas.create'),
		delete: op('dedicatedReadReplicas.delete'),
		detachDedicatedReadReplica: op(
			'dedicatedReadReplicas.detachDedicatedReadReplica',
		),
		get: op('dedicatedReadReplicas.get'),
		list: op('dedicatedReadReplicas.list'),
		update: op('dedicatedReadReplicas.update'),
	},
	deployRequests: {
		cancelDeployRequest: op('deployRequests.cancelDeployRequest'),
		checkDeployRequestStorage: op('deployRequests.checkDeployRequestStorage'),
		closeDeployRequest: op('deployRequests.closeDeployRequest'),
		completeErroredDeploy: op('deployRequests.completeErroredDeploy'),
		completeGatedDeployRequest: op('deployRequests.completeGatedDeployRequest'),
		completeRevert: op('deployRequests.completeRevert'),
		create: op('deployRequests.create'),
		forceCutoverDeployRequest: op('deployRequests.forceCutoverDeployRequest'),
		getDeployQueue: op('deployRequests.getDeployQueue'),
		getDeployRequest: op('deployRequests.getDeployRequest'),
		getDeployRequestThrottler: op('deployRequests.getDeployRequestThrottler'),
		getDeployment: op('deployRequests.getDeployment'),
		listDeployOperations: op('deployRequests.listDeployOperations'),
		listDeployRequestReviews: op('deployRequests.listDeployRequestReviews'),
		listDeployRequests: op('deployRequests.listDeployRequests'),
		queueDeployRequest: op('deployRequests.queueDeployRequest'),
		reviewDeployRequest: op('deployRequests.reviewDeployRequest'),
		skipRevertPeriod: op('deployRequests.skipRevertPeriod'),
		updateAggressiveCutover: op('deployRequests.updateAggressiveCutover'),
		updateAutoApply: op('deployRequests.updateAutoApply'),
		updateAutoDeleteBranch: op('deployRequests.updateAutoDeleteBranch'),
		updateDeployRequestThrottler: op(
			'deployRequests.updateDeployRequestThrottler',
		),
	},
	insightsAgentRunFeedback: {
		get: op('insightsAgentRunFeedback.get'),
		update: op('insightsAgentRunFeedback.update'),
	},
	insightsAgentRuns: {
		cancelInsightsAgentRun: op('insightsAgentRuns.cancelInsightsAgentRun'),
		create: op('insightsAgentRuns.create'),
		get: op('insightsAgentRuns.get'),
		list: op('insightsAgentRuns.list'),
	},
	insightsAgentSchedules: {
		list: op('insightsAgentSchedules.list'),
		update: op('insightsAgentSchedules.update'),
	},
	invitations: {
		cancelOrganizationInvitation: op(
			'invitations.cancelOrganizationInvitation',
		),
		create: op('invitations.create'),
		list: op('invitations.list'),
	},
	invoices: {
		getInvoice: op('invoices.getInvoice'),
		getInvoiceLineItems: op('invoices.getInvoiceLineItems'),
		list: op('invoices.list'),
	},
	keyspaceConfigChanges: {
		cancelKeyspaceConfigChangeRequest: op(
			'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest',
		),
		create: op('keyspaceConfigChanges.create'),
		get: op('keyspaceConfigChanges.get'),
		list: op('keyspaceConfigChanges.list'),
	},
	keyspaceResizes: {
		cancelKeyspaceResizeRequest: op(
			'keyspaceResizes.cancelKeyspaceResizeRequest',
		),
		get: op('keyspaceResizes.get'),
		list: op('keyspaceResizes.list'),
		update: op('keyspaceResizes.update'),
	},
	keyspaceVSchemas: {
		get: op('keyspaceVSchemas.get'),
		update: op('keyspaceVSchemas.update'),
	},
	keyspaces: {
		create: op('keyspaces.create'),
		delete: op('keyspaces.delete'),
		getKeyspace: op('keyspaces.getKeyspace'),
		getKeyspaceRolloutStatus: op('keyspaces.getKeyspaceRolloutStatus'),
		list: op('keyspaces.list'),
		update: op('keyspaces.update'),
	},
	maintenanceEvents: {
		get: op('maintenanceEvents.get'),
		list: op('maintenanceEvents.list'),
		rescheduleMaintenanceEvent: op(
			'maintenanceEvents.rescheduleMaintenanceEvent',
		),
	},
	maintenanceSchedules: {
		getBranchMaintenanceWindow: op(
			'maintenanceSchedules.getBranchMaintenanceWindow',
		),
		getMaintenanceSchedule: op('maintenanceSchedules.getMaintenanceSchedule'),
		list: op('maintenanceSchedules.list'),
		updateBranchMaintenanceWindow: op(
			'maintenanceSchedules.updateBranchMaintenanceWindow',
		),
		updateMaintenanceSchedule: op(
			'maintenanceSchedules.updateMaintenanceSchedule',
		),
	},
	maintenanceWindows: {
		list: op('maintenanceWindows.list'),
	},
	members: {
		get: op('members.get'),
		list: op('members.list'),
		removeOrganizationMember: op('members.removeOrganizationMember'),
		update: op('members.update'),
	},
	metrics: {
		getBranchKeyspaceTableMetrics: op('metrics.getBranchKeyspaceTableMetrics'),
		getBranchMetrics: op('metrics.getBranchMetrics'),
		getBranchQueryMetrics: op('metrics.getBranchQueryMetrics'),
		getBranchTableMetrics: op('metrics.getBranchTableMetrics'),
		getBranchTagMetrics: op('metrics.getBranchTagMetrics'),
		getInstantBranchMetrics: op('metrics.getInstantBranchMetrics'),
		getInstantTabletMetrics: op('metrics.getInstantTabletMetrics'),
		getTabletMetrics: op('metrics.getTabletMetrics'),
	},
	moveTables: {
		cancelMoveTablesWorkflow: op('moveTables.cancelMoveTablesWorkflow'),
		completeMoveTablesWorkflow: op('moveTables.completeMoveTablesWorkflow'),
		create: op('moveTables.create'),
		getMoveTablesWorkflow: op('moveTables.getMoveTablesWorkflow'),
		getMoveTablesWorkflowStatus: op('moveTables.getMoveTablesWorkflowStatus'),
		list: op('moveTables.list'),
		reverseTrafficMoveTablesWorkflow: op(
			'moveTables.reverseTrafficMoveTablesWorkflow',
		),
		startListMoveTablesWorkflows: op('moveTables.startListMoveTablesWorkflows'),
		startMoveTablesWorkflow: op('moveTables.startMoveTablesWorkflow'),
		stopMoveTablesWorkflow: op('moveTables.stopMoveTablesWorkflow'),
		switchTrafficMoveTablesWorkflow: op(
			'moveTables.switchTrafficMoveTablesWorkflow',
		),
	},
	nekiAdminChangeRequests: {
		cancelAdminChangeRequest: op(
			'nekiAdminChangeRequests.cancelAdminChangeRequest',
		),
		get: op('nekiAdminChangeRequests.get'),
		list: op('nekiAdminChangeRequests.list'),
	},
	nekiAdminParameters: {
		list: op('nekiAdminParameters.list'),
	},
	nekiAdmins: {
		get: op('nekiAdmins.get'),
		list: op('nekiAdmins.list'),
		update: op('nekiAdmins.update'),
	},
	nekiDefaultShardConfigurationProfiles: {
		get: op('nekiDefaultShardConfigurationProfiles.get'),
		setDefaultShardConfigurationProfile: op(
			'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile',
		),
	},
	nekiRouterChangeRequests: {
		cancelRouterChangeRequest: op(
			'nekiRouterChangeRequests.cancelRouterChangeRequest',
		),
		get: op('nekiRouterChangeRequests.get'),
		list: op('nekiRouterChangeRequests.list'),
	},
	nekiRouterParameters: {
		list: op('nekiRouterParameters.list'),
	},
	nekiRouters: {
		create: op('nekiRouters.create'),
		delete: op('nekiRouters.delete'),
		get: op('nekiRouters.get'),
		listRouterSizeSkus: op('nekiRouters.listRouterSizeSkus'),
		listRouters: op('nekiRouters.listRouters'),
		update: op('nekiRouters.update'),
	},
	nekiShardConfigurationProfileChangeRequests: {
		cancelShardConfigurationProfileChangeRequest: op(
			'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest',
		),
		get: op('nekiShardConfigurationProfileChangeRequests.get'),
		list: op('nekiShardConfigurationProfileChangeRequests.list'),
	},
	nekiShardConfigurationProfileExtensions: {
		list: op('nekiShardConfigurationProfileExtensions.list'),
	},
	nekiShardConfigurationProfileParameters: {
		list: op('nekiShardConfigurationProfileParameters.list'),
	},
	nekiShardConfigurationProfileShards: {
		assignShardConfigurationProfileShards: op(
			'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards',
		),
		bulkCreateShardConfigurationProfileShards: op(
			'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards',
		),
		create: op('nekiShardConfigurationProfileShards.create'),
		deleteShardConfigurationProfileShard: op(
			'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard',
		),
		deleteShardConfigurationProfileShards: op(
			'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards',
		),
		get: op('nekiShardConfigurationProfileShards.get'),
		list: op('nekiShardConfigurationProfileShards.list'),
		update: op('nekiShardConfigurationProfileShards.update'),
	},
	nekiShardConfigurationProfiles: {
		create: op('nekiShardConfigurationProfiles.create'),
		delete: op('nekiShardConfigurationProfiles.delete'),
		duplicateShardConfigurationProfile: op(
			'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile',
		),
		get: op('nekiShardConfigurationProfiles.get'),
		list: op('nekiShardConfigurationProfiles.list'),
		runShardConfigurationProfileMaintenance: op(
			'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance',
		),
		runShardConfigurationProfilesMaintenance: op(
			'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance',
		),
		update: op('nekiShardConfigurationProfiles.update'),
	},
	nekiShards: {
		create: op('nekiShards.create'),
		delete: op('nekiShards.delete'),
		get: op('nekiShards.get'),
		list: op('nekiShards.list'),
		update: op('nekiShards.update'),
	},
	oAuthApplications: {
		delete: op('oAuthApplications.delete'),
		getOauthApplication: op('oAuthApplications.getOauthApplication'),
		getOauthToken: op('oAuthApplications.getOauthToken'),
		list: op('oAuthApplications.list'),
	},
	oAuthTokens: {
		create: op('oAuthTokens.create'),
	},
	organizationCustomRoles: {
		create: op('organizationCustomRoles.create'),
		delete: op('organizationCustomRoles.delete'),
		list: op('organizationCustomRoles.list'),
		update: op('organizationCustomRoles.update'),
	},
	organizationPostgresVersions: {
		list: op('organizationPostgresVersions.list'),
	},
	organizationSso: {
		configureOrganizationSso: op('organizationSso.configureOrganizationSso'),
		disableOrganizationSso: op('organizationSso.disableOrganizationSso'),
		disableOrganizationSsoDirectory: op(
			'organizationSso.disableOrganizationSsoDirectory',
		),
		enableOrganizationSso: op('organizationSso.enableOrganizationSso'),
		enableOrganizationSsoDirectory: op(
			'organizationSso.enableOrganizationSsoDirectory',
		),
		get: op('organizationSso.get'),
	},
	organizationSsoDomains: {
		create: op('organizationSsoDomains.create'),
		delete: op('organizationSsoDomains.delete'),
		get: op('organizationSsoDomains.get'),
		list: op('organizationSsoDomains.list'),
	},
	organizations: {
		get: op('organizations.get'),
		list: op('organizations.list'),
		listAuditLogs: op('organizations.listAuditLogs'),
		listClusterSizeSkus: op('organizations.listClusterSizeSkus'),
		listRegionsForOrganization: op('organizations.listRegionsForOrganization'),
	},
	passwords: {
		create: op('passwords.create'),
		delete: op('passwords.delete'),
		get: op('passwords.get'),
		list: op('passwords.list'),
		renewPassword: op('passwords.renewPassword'),
		update: op('passwords.update'),
	},
	postgresVersions: {
		list: op('postgresVersions.list'),
	},
	queryInsights: {
		getBranchQuery: op('queryInsights.getBranchQuery'),
		getQueryStatistics: op('queryInsights.getQueryStatistics'),
		getQuerySummary: op('queryInsights.getQuerySummary'),
		list: op('queryInsights.list'),
	},
	queryInsightsErrors: {
		get: op('queryInsightsErrors.get'),
		list: op('queryInsightsErrors.list'),
	},
	queryInsightsReports: {
		create: op('queryInsightsReports.create'),
		delete: op('queryInsightsReports.delete'),
		getQueryPatternsReport: op('queryInsightsReports.getQueryPatternsReport'),
		getQueryPatternsReportStatus: op(
			'queryInsightsReports.getQueryPatternsReportStatus',
		),
		list: op('queryInsightsReports.list'),
	},
	queryInsightsTags: {
		get: op('queryInsightsTags.get'),
		listBranchQueryTagSummaries: op(
			'queryInsightsTags.listBranchQueryTagSummaries',
		),
		listBranchQueryTags: op('queryInsightsTags.listBranchQueryTags'),
	},
	queryInsightsTrafficBudgets: {
		list: op('queryInsightsTrafficBudgets.list'),
	},
	readOnlyReplicaChanges: {
		list: op('readOnlyReplicaChanges.list'),
	},
	regions: {
		list: op('regions.list'),
	},
	roles: {
		create: op('roles.create'),
		delete: op('roles.delete'),
		getDefaultRole: op('roles.getDefaultRole'),
		getRole: op('roles.getRole'),
		list: op('roles.list'),
		reassignRoleObjects: op('roles.reassignRoleObjects'),
		renewRole: op('roles.renewRole'),
		resetDefaultRole: op('roles.resetDefaultRole'),
		resetRole: op('roles.resetRole'),
		update: op('roles.update'),
	},
	schemaRecommendations: {
		dismissSchemaRecommendation: op(
			'schemaRecommendations.dismissSchemaRecommendation',
		),
		get: op('schemaRecommendations.get'),
		list: op('schemaRecommendations.list'),
	},
	serviceTokens: {
		create: op('serviceTokens.create'),
		delete: op('serviceTokens.delete'),
		duplicateServiceToken: op('serviceTokens.duplicateServiceToken'),
		get: op('serviceTokens.get'),
		list: op('serviceTokens.list'),
		update: op('serviceTokens.update'),
	},
	switchovers: {
		create: op('switchovers.create'),
		get: op('switchovers.get'),
		list: op('switchovers.list'),
	},
	teamMembers: {
		addOrganizationTeamMember: op('teamMembers.addOrganizationTeamMember'),
		get: op('teamMembers.get'),
		list: op('teamMembers.list'),
		removeOrganizationTeamMember: op(
			'teamMembers.removeOrganizationTeamMember',
		),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	trafficBudgets: {
		create: op('trafficBudgets.create'),
		delete: op('trafficBudgets.delete'),
		get: op('trafficBudgets.get'),
		list: op('trafficBudgets.list'),
		update: op('trafficBudgets.update'),
	},
	trafficRules: {
		create: op('trafficRules.create'),
		delete: op('trafficRules.delete'),
	},
	users: {
		get: op('users.get'),
	},
	vtctldOperations: {
		get: op('vtctldOperations.get'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		testWebhook: op('webhooks.testWebhook'),
		update: op('webhooks.update'),
	},
} as const;

export const planetscaleEndpointSchemas = {
	'anomalies.get': planetscaleSchemaEntry('anomalies.get'),
	'anomalies.list': planetscaleSchemaEntry('anomalies.list'),
	'authAttemptExports.create': planetscaleSchemaEntry(
		'authAttemptExports.create',
	),
	'authAttemptExports.downloadAuthAttemptExport': planetscaleSchemaEntry(
		'authAttemptExports.downloadAuthAttemptExport',
	),
	'authAttemptExports.get': planetscaleSchemaEntry('authAttemptExports.get'),
	'backupPolicies.create': planetscaleSchemaEntry('backupPolicies.create'),
	'backupPolicies.delete': planetscaleSchemaEntry('backupPolicies.delete'),
	'backupPolicies.get': planetscaleSchemaEntry('backupPolicies.get'),
	'backupPolicies.list': planetscaleSchemaEntry('backupPolicies.list'),
	'backupPolicies.update': planetscaleSchemaEntry('backupPolicies.update'),
	'backups.create': planetscaleSchemaEntry('backups.create'),
	'backups.delete': planetscaleSchemaEntry('backups.delete'),
	'backups.get': planetscaleSchemaEntry('backups.get'),
	'backups.list': planetscaleSchemaEntry('backups.list'),
	'backups.update': planetscaleSchemaEntry('backups.update'),
	'billingPaymentMethod.delete': planetscaleSchemaEntry(
		'billingPaymentMethod.delete',
	),
	'billingPaymentMethod.get': planetscaleSchemaEntry(
		'billingPaymentMethod.get',
	),
	'billingPaymentMethodSetup.get': planetscaleSchemaEntry(
		'billingPaymentMethodSetup.get',
	),
	'billingPaymentMethodSetup.update': planetscaleSchemaEntry(
		'billingPaymentMethodSetup.update',
	),
	'bouncerResizes.update': planetscaleSchemaEntry('bouncerResizes.update'),
	'bouncerRestarts.create': planetscaleSchemaEntry('bouncerRestarts.create'),
	'bouncerRestarts.get': planetscaleSchemaEntry('bouncerRestarts.get'),
	'bouncerRestarts.list': planetscaleSchemaEntry('bouncerRestarts.list'),
	'bouncers.create': planetscaleSchemaEntry('bouncers.create'),
	'bouncers.delete': planetscaleSchemaEntry('bouncers.delete'),
	'bouncers.get': planetscaleSchemaEntry('bouncers.get'),
	'bouncers.list': planetscaleSchemaEntry('bouncers.list'),
	'branchBouncerResizes.list': planetscaleSchemaEntry(
		'branchBouncerResizes.list',
	),
	'branchChanges.cancelBranchChangeRequest': planetscaleSchemaEntry(
		'branchChanges.cancelBranchChangeRequest',
	),
	'branchChanges.get': planetscaleSchemaEntry('branchChanges.get'),
	'branchChanges.list': planetscaleSchemaEntry('branchChanges.list'),
	'branchChanges.update': planetscaleSchemaEntry('branchChanges.update'),
	'branchConfigChanges.cancelBranchConfigChangeRequest': planetscaleSchemaEntry(
		'branchConfigChanges.cancelBranchConfigChangeRequest',
	),
	'branchConfigChanges.create': planetscaleSchemaEntry(
		'branchConfigChanges.create',
	),
	'branchConfigChanges.get': planetscaleSchemaEntry('branchConfigChanges.get'),
	'branchConfigChanges.list': planetscaleSchemaEntry(
		'branchConfigChanges.list',
	),
	'branchConfigChanges.submitBranchConfigChangeRequests':
		planetscaleSchemaEntry(
			'branchConfigChanges.submitBranchConfigChangeRequests',
		),
	'branchLogSignatures.create': planetscaleSchemaEntry(
		'branchLogSignatures.create',
	),
	'branchMaintenances.runBranchMaintenance': planetscaleSchemaEntry(
		'branchMaintenances.runBranchMaintenance',
	),
	'branchPostgresVersions.list': planetscaleSchemaEntry(
		'branchPostgresVersions.list',
	),
	'branchResizes.get': planetscaleSchemaEntry('branchResizes.get'),
	'branchResizes.list': planetscaleSchemaEntry('branchResizes.list'),
	'branchResizes.update': planetscaleSchemaEntry('branchResizes.update'),
	'branchVitessParameters.list': planetscaleSchemaEntry(
		'branchVitessParameters.list',
	),
	'branches.create': planetscaleSchemaEntry('branches.create'),
	'branches.delete': planetscaleSchemaEntry('branches.delete'),
	'branches.demoteBranch': planetscaleSchemaEntry('branches.demoteBranch'),
	'branches.disableSafeMigrations': planetscaleSchemaEntry(
		'branches.disableSafeMigrations',
	),
	'branches.enableSafeMigrations': planetscaleSchemaEntry(
		'branches.enableSafeMigrations',
	),
	'branches.getBranch': planetscaleSchemaEntry('branches.getBranch'),
	'branches.getBranchSchema': planetscaleSchemaEntry(
		'branches.getBranchSchema',
	),
	'branches.lintBranchSchema': planetscaleSchemaEntry(
		'branches.lintBranchSchema',
	),
	'branches.list': planetscaleSchemaEntry('branches.list'),
	'branches.promoteBranch': planetscaleSchemaEntry('branches.promoteBranch'),
	'branches.updateBranch': planetscaleSchemaEntry('branches.updateBranch'),
	'branches.updateBranchClusterConfig': planetscaleSchemaEntry(
		'branches.updateBranchClusterConfig',
	),
	'branches.updateSafeMigrations': planetscaleSchemaEntry(
		'branches.updateSafeMigrations',
	),
	'changeRequests.cancelChangeRequest': planetscaleSchemaEntry(
		'changeRequests.cancelChangeRequest',
	),
	'changeRequests.get': planetscaleSchemaEntry('changeRequests.get'),
	'changeRequests.list': planetscaleSchemaEntry('changeRequests.list'),
	'clusterExtensions.list': planetscaleSchemaEntry('clusterExtensions.list'),
	'clusterParameters.list': planetscaleSchemaEntry('clusterParameters.list'),
	'dataTopology.get': planetscaleSchemaEntry('dataTopology.get'),
	'dataTopology.update': planetscaleSchemaEntry('dataTopology.update'),
	'databasePostgresIpRestrictions.create': planetscaleSchemaEntry(
		'databasePostgresIpRestrictions.create',
	),
	'databasePostgresIpRestrictions.delete': planetscaleSchemaEntry(
		'databasePostgresIpRestrictions.delete',
	),
	'databasePostgresIpRestrictions.get': planetscaleSchemaEntry(
		'databasePostgresIpRestrictions.get',
	),
	'databasePostgresIpRestrictions.list': planetscaleSchemaEntry(
		'databasePostgresIpRestrictions.list',
	),
	'databasePostgresIpRestrictions.update': planetscaleSchemaEntry(
		'databasePostgresIpRestrictions.update',
	),
	'databaseSleeps.sleepDatabase': planetscaleSchemaEntry(
		'databaseSleeps.sleepDatabase',
	),
	'databaseSleeps.wakeDatabase': planetscaleSchemaEntry(
		'databaseSleeps.wakeDatabase',
	),
	'databases.create': planetscaleSchemaEntry('databases.create'),
	'databases.delete': planetscaleSchemaEntry('databases.delete'),
	'databases.get': planetscaleSchemaEntry('databases.get'),
	'databases.getDatabaseThrottler': planetscaleSchemaEntry(
		'databases.getDatabaseThrottler',
	),
	'databases.list': planetscaleSchemaEntry('databases.list'),
	'databases.listDatabaseRegions': planetscaleSchemaEntry(
		'databases.listDatabaseRegions',
	),
	'databases.listReadOnlyRegions': planetscaleSchemaEntry(
		'databases.listReadOnlyRegions',
	),
	'databases.updateDatabaseSettings': planetscaleSchemaEntry(
		'databases.updateDatabaseSettings',
	),
	'databases.updateDatabaseThrottler': planetscaleSchemaEntry(
		'databases.updateDatabaseThrottler',
	),
	'dedicatedReadReplicas.create': planetscaleSchemaEntry(
		'dedicatedReadReplicas.create',
	),
	'dedicatedReadReplicas.delete': planetscaleSchemaEntry(
		'dedicatedReadReplicas.delete',
	),
	'dedicatedReadReplicas.detachDedicatedReadReplica': planetscaleSchemaEntry(
		'dedicatedReadReplicas.detachDedicatedReadReplica',
	),
	'dedicatedReadReplicas.get': planetscaleSchemaEntry(
		'dedicatedReadReplicas.get',
	),
	'dedicatedReadReplicas.list': planetscaleSchemaEntry(
		'dedicatedReadReplicas.list',
	),
	'dedicatedReadReplicas.update': planetscaleSchemaEntry(
		'dedicatedReadReplicas.update',
	),
	'deployRequests.cancelDeployRequest': planetscaleSchemaEntry(
		'deployRequests.cancelDeployRequest',
	),
	'deployRequests.checkDeployRequestStorage': planetscaleSchemaEntry(
		'deployRequests.checkDeployRequestStorage',
	),
	'deployRequests.closeDeployRequest': planetscaleSchemaEntry(
		'deployRequests.closeDeployRequest',
	),
	'deployRequests.completeErroredDeploy': planetscaleSchemaEntry(
		'deployRequests.completeErroredDeploy',
	),
	'deployRequests.completeGatedDeployRequest': planetscaleSchemaEntry(
		'deployRequests.completeGatedDeployRequest',
	),
	'deployRequests.completeRevert': planetscaleSchemaEntry(
		'deployRequests.completeRevert',
	),
	'deployRequests.create': planetscaleSchemaEntry('deployRequests.create'),
	'deployRequests.forceCutoverDeployRequest': planetscaleSchemaEntry(
		'deployRequests.forceCutoverDeployRequest',
	),
	'deployRequests.getDeployQueue': planetscaleSchemaEntry(
		'deployRequests.getDeployQueue',
	),
	'deployRequests.getDeployRequest': planetscaleSchemaEntry(
		'deployRequests.getDeployRequest',
	),
	'deployRequests.getDeployRequestThrottler': planetscaleSchemaEntry(
		'deployRequests.getDeployRequestThrottler',
	),
	'deployRequests.getDeployment': planetscaleSchemaEntry(
		'deployRequests.getDeployment',
	),
	'deployRequests.listDeployOperations': planetscaleSchemaEntry(
		'deployRequests.listDeployOperations',
	),
	'deployRequests.listDeployRequestReviews': planetscaleSchemaEntry(
		'deployRequests.listDeployRequestReviews',
	),
	'deployRequests.listDeployRequests': planetscaleSchemaEntry(
		'deployRequests.listDeployRequests',
	),
	'deployRequests.queueDeployRequest': planetscaleSchemaEntry(
		'deployRequests.queueDeployRequest',
	),
	'deployRequests.reviewDeployRequest': planetscaleSchemaEntry(
		'deployRequests.reviewDeployRequest',
	),
	'deployRequests.skipRevertPeriod': planetscaleSchemaEntry(
		'deployRequests.skipRevertPeriod',
	),
	'deployRequests.updateAggressiveCutover': planetscaleSchemaEntry(
		'deployRequests.updateAggressiveCutover',
	),
	'deployRequests.updateAutoApply': planetscaleSchemaEntry(
		'deployRequests.updateAutoApply',
	),
	'deployRequests.updateAutoDeleteBranch': planetscaleSchemaEntry(
		'deployRequests.updateAutoDeleteBranch',
	),
	'deployRequests.updateDeployRequestThrottler': planetscaleSchemaEntry(
		'deployRequests.updateDeployRequestThrottler',
	),
	'insightsAgentRunFeedback.get': planetscaleSchemaEntry(
		'insightsAgentRunFeedback.get',
	),
	'insightsAgentRunFeedback.update': planetscaleSchemaEntry(
		'insightsAgentRunFeedback.update',
	),
	'insightsAgentRuns.cancelInsightsAgentRun': planetscaleSchemaEntry(
		'insightsAgentRuns.cancelInsightsAgentRun',
	),
	'insightsAgentRuns.create': planetscaleSchemaEntry(
		'insightsAgentRuns.create',
	),
	'insightsAgentRuns.get': planetscaleSchemaEntry('insightsAgentRuns.get'),
	'insightsAgentRuns.list': planetscaleSchemaEntry('insightsAgentRuns.list'),
	'insightsAgentSchedules.list': planetscaleSchemaEntry(
		'insightsAgentSchedules.list',
	),
	'insightsAgentSchedules.update': planetscaleSchemaEntry(
		'insightsAgentSchedules.update',
	),
	'invitations.cancelOrganizationInvitation': planetscaleSchemaEntry(
		'invitations.cancelOrganizationInvitation',
	),
	'invitations.create': planetscaleSchemaEntry('invitations.create'),
	'invitations.list': planetscaleSchemaEntry('invitations.list'),
	'invoices.getInvoice': planetscaleSchemaEntry('invoices.getInvoice'),
	'invoices.getInvoiceLineItems': planetscaleSchemaEntry(
		'invoices.getInvoiceLineItems',
	),
	'invoices.list': planetscaleSchemaEntry('invoices.list'),
	'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest':
		planetscaleSchemaEntry(
			'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest',
		),
	'keyspaceConfigChanges.create': planetscaleSchemaEntry(
		'keyspaceConfigChanges.create',
	),
	'keyspaceConfigChanges.get': planetscaleSchemaEntry(
		'keyspaceConfigChanges.get',
	),
	'keyspaceConfigChanges.list': planetscaleSchemaEntry(
		'keyspaceConfigChanges.list',
	),
	'keyspaceResizes.cancelKeyspaceResizeRequest': planetscaleSchemaEntry(
		'keyspaceResizes.cancelKeyspaceResizeRequest',
	),
	'keyspaceResizes.get': planetscaleSchemaEntry('keyspaceResizes.get'),
	'keyspaceResizes.list': planetscaleSchemaEntry('keyspaceResizes.list'),
	'keyspaceResizes.update': planetscaleSchemaEntry('keyspaceResizes.update'),
	'keyspaceVSchemas.get': planetscaleSchemaEntry('keyspaceVSchemas.get'),
	'keyspaceVSchemas.update': planetscaleSchemaEntry('keyspaceVSchemas.update'),
	'keyspaces.create': planetscaleSchemaEntry('keyspaces.create'),
	'keyspaces.delete': planetscaleSchemaEntry('keyspaces.delete'),
	'keyspaces.getKeyspace': planetscaleSchemaEntry('keyspaces.getKeyspace'),
	'keyspaces.getKeyspaceRolloutStatus': planetscaleSchemaEntry(
		'keyspaces.getKeyspaceRolloutStatus',
	),
	'keyspaces.list': planetscaleSchemaEntry('keyspaces.list'),
	'keyspaces.update': planetscaleSchemaEntry('keyspaces.update'),
	'maintenanceEvents.get': planetscaleSchemaEntry('maintenanceEvents.get'),
	'maintenanceEvents.list': planetscaleSchemaEntry('maintenanceEvents.list'),
	'maintenanceEvents.rescheduleMaintenanceEvent': planetscaleSchemaEntry(
		'maintenanceEvents.rescheduleMaintenanceEvent',
	),
	'maintenanceSchedules.getBranchMaintenanceWindow': planetscaleSchemaEntry(
		'maintenanceSchedules.getBranchMaintenanceWindow',
	),
	'maintenanceSchedules.getMaintenanceSchedule': planetscaleSchemaEntry(
		'maintenanceSchedules.getMaintenanceSchedule',
	),
	'maintenanceSchedules.list': planetscaleSchemaEntry(
		'maintenanceSchedules.list',
	),
	'maintenanceSchedules.updateBranchMaintenanceWindow': planetscaleSchemaEntry(
		'maintenanceSchedules.updateBranchMaintenanceWindow',
	),
	'maintenanceSchedules.updateMaintenanceSchedule': planetscaleSchemaEntry(
		'maintenanceSchedules.updateMaintenanceSchedule',
	),
	'maintenanceWindows.list': planetscaleSchemaEntry('maintenanceWindows.list'),
	'members.get': planetscaleSchemaEntry('members.get'),
	'members.list': planetscaleSchemaEntry('members.list'),
	'members.removeOrganizationMember': planetscaleSchemaEntry(
		'members.removeOrganizationMember',
	),
	'members.update': planetscaleSchemaEntry('members.update'),
	'metrics.getBranchKeyspaceTableMetrics': planetscaleSchemaEntry(
		'metrics.getBranchKeyspaceTableMetrics',
	),
	'metrics.getBranchMetrics': planetscaleSchemaEntry(
		'metrics.getBranchMetrics',
	),
	'metrics.getBranchQueryMetrics': planetscaleSchemaEntry(
		'metrics.getBranchQueryMetrics',
	),
	'metrics.getBranchTableMetrics': planetscaleSchemaEntry(
		'metrics.getBranchTableMetrics',
	),
	'metrics.getBranchTagMetrics': planetscaleSchemaEntry(
		'metrics.getBranchTagMetrics',
	),
	'metrics.getInstantBranchMetrics': planetscaleSchemaEntry(
		'metrics.getInstantBranchMetrics',
	),
	'metrics.getInstantTabletMetrics': planetscaleSchemaEntry(
		'metrics.getInstantTabletMetrics',
	),
	'metrics.getTabletMetrics': planetscaleSchemaEntry(
		'metrics.getTabletMetrics',
	),
	'moveTables.cancelMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.cancelMoveTablesWorkflow',
	),
	'moveTables.completeMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.completeMoveTablesWorkflow',
	),
	'moveTables.create': planetscaleSchemaEntry('moveTables.create'),
	'moveTables.getMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.getMoveTablesWorkflow',
	),
	'moveTables.getMoveTablesWorkflowStatus': planetscaleSchemaEntry(
		'moveTables.getMoveTablesWorkflowStatus',
	),
	'moveTables.list': planetscaleSchemaEntry('moveTables.list'),
	'moveTables.reverseTrafficMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.reverseTrafficMoveTablesWorkflow',
	),
	'moveTables.startListMoveTablesWorkflows': planetscaleSchemaEntry(
		'moveTables.startListMoveTablesWorkflows',
	),
	'moveTables.startMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.startMoveTablesWorkflow',
	),
	'moveTables.stopMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.stopMoveTablesWorkflow',
	),
	'moveTables.switchTrafficMoveTablesWorkflow': planetscaleSchemaEntry(
		'moveTables.switchTrafficMoveTablesWorkflow',
	),
	'nekiAdminChangeRequests.cancelAdminChangeRequest': planetscaleSchemaEntry(
		'nekiAdminChangeRequests.cancelAdminChangeRequest',
	),
	'nekiAdminChangeRequests.get': planetscaleSchemaEntry(
		'nekiAdminChangeRequests.get',
	),
	'nekiAdminChangeRequests.list': planetscaleSchemaEntry(
		'nekiAdminChangeRequests.list',
	),
	'nekiAdminParameters.list': planetscaleSchemaEntry(
		'nekiAdminParameters.list',
	),
	'nekiAdmins.get': planetscaleSchemaEntry('nekiAdmins.get'),
	'nekiAdmins.list': planetscaleSchemaEntry('nekiAdmins.list'),
	'nekiAdmins.update': planetscaleSchemaEntry('nekiAdmins.update'),
	'nekiDefaultShardConfigurationProfiles.get': planetscaleSchemaEntry(
		'nekiDefaultShardConfigurationProfiles.get',
	),
	'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile':
		planetscaleSchemaEntry(
			'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile',
		),
	'nekiRouterChangeRequests.cancelRouterChangeRequest': planetscaleSchemaEntry(
		'nekiRouterChangeRequests.cancelRouterChangeRequest',
	),
	'nekiRouterChangeRequests.get': planetscaleSchemaEntry(
		'nekiRouterChangeRequests.get',
	),
	'nekiRouterChangeRequests.list': planetscaleSchemaEntry(
		'nekiRouterChangeRequests.list',
	),
	'nekiRouterParameters.list': planetscaleSchemaEntry(
		'nekiRouterParameters.list',
	),
	'nekiRouters.create': planetscaleSchemaEntry('nekiRouters.create'),
	'nekiRouters.delete': planetscaleSchemaEntry('nekiRouters.delete'),
	'nekiRouters.get': planetscaleSchemaEntry('nekiRouters.get'),
	'nekiRouters.listRouterSizeSkus': planetscaleSchemaEntry(
		'nekiRouters.listRouterSizeSkus',
	),
	'nekiRouters.listRouters': planetscaleSchemaEntry('nekiRouters.listRouters'),
	'nekiRouters.update': planetscaleSchemaEntry('nekiRouters.update'),
	'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest',
		),
	'nekiShardConfigurationProfileChangeRequests.get': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileChangeRequests.get',
	),
	'nekiShardConfigurationProfileChangeRequests.list': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileChangeRequests.list',
	),
	'nekiShardConfigurationProfileExtensions.list': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileExtensions.list',
	),
	'nekiShardConfigurationProfileParameters.list': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileParameters.list',
	),
	'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards',
		),
	'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards',
		),
	'nekiShardConfigurationProfileShards.create': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileShards.create',
	),
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard',
		),
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards',
		),
	'nekiShardConfigurationProfileShards.get': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileShards.get',
	),
	'nekiShardConfigurationProfileShards.list': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileShards.list',
	),
	'nekiShardConfigurationProfileShards.update': planetscaleSchemaEntry(
		'nekiShardConfigurationProfileShards.update',
	),
	'nekiShardConfigurationProfiles.create': planetscaleSchemaEntry(
		'nekiShardConfigurationProfiles.create',
	),
	'nekiShardConfigurationProfiles.delete': planetscaleSchemaEntry(
		'nekiShardConfigurationProfiles.delete',
	),
	'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile',
		),
	'nekiShardConfigurationProfiles.get': planetscaleSchemaEntry(
		'nekiShardConfigurationProfiles.get',
	),
	'nekiShardConfigurationProfiles.list': planetscaleSchemaEntry(
		'nekiShardConfigurationProfiles.list',
	),
	'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance',
		),
	'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance':
		planetscaleSchemaEntry(
			'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance',
		),
	'nekiShardConfigurationProfiles.update': planetscaleSchemaEntry(
		'nekiShardConfigurationProfiles.update',
	),
	'nekiShards.create': planetscaleSchemaEntry('nekiShards.create'),
	'nekiShards.delete': planetscaleSchemaEntry('nekiShards.delete'),
	'nekiShards.get': planetscaleSchemaEntry('nekiShards.get'),
	'nekiShards.list': planetscaleSchemaEntry('nekiShards.list'),
	'nekiShards.update': planetscaleSchemaEntry('nekiShards.update'),
	'oAuthApplications.delete': planetscaleSchemaEntry(
		'oAuthApplications.delete',
	),
	'oAuthApplications.getOauthApplication': planetscaleSchemaEntry(
		'oAuthApplications.getOauthApplication',
	),
	'oAuthApplications.getOauthToken': planetscaleSchemaEntry(
		'oAuthApplications.getOauthToken',
	),
	'oAuthApplications.list': planetscaleSchemaEntry('oAuthApplications.list'),
	'oAuthTokens.create': planetscaleSchemaEntry('oAuthTokens.create'),
	'organizationCustomRoles.create': planetscaleSchemaEntry(
		'organizationCustomRoles.create',
	),
	'organizationCustomRoles.delete': planetscaleSchemaEntry(
		'organizationCustomRoles.delete',
	),
	'organizationCustomRoles.list': planetscaleSchemaEntry(
		'organizationCustomRoles.list',
	),
	'organizationCustomRoles.update': planetscaleSchemaEntry(
		'organizationCustomRoles.update',
	),
	'organizationPostgresVersions.list': planetscaleSchemaEntry(
		'organizationPostgresVersions.list',
	),
	'organizationSso.configureOrganizationSso': planetscaleSchemaEntry(
		'organizationSso.configureOrganizationSso',
	),
	'organizationSso.disableOrganizationSso': planetscaleSchemaEntry(
		'organizationSso.disableOrganizationSso',
	),
	'organizationSso.disableOrganizationSsoDirectory': planetscaleSchemaEntry(
		'organizationSso.disableOrganizationSsoDirectory',
	),
	'organizationSso.enableOrganizationSso': planetscaleSchemaEntry(
		'organizationSso.enableOrganizationSso',
	),
	'organizationSso.enableOrganizationSsoDirectory': planetscaleSchemaEntry(
		'organizationSso.enableOrganizationSsoDirectory',
	),
	'organizationSso.get': planetscaleSchemaEntry('organizationSso.get'),
	'organizationSsoDomains.create': planetscaleSchemaEntry(
		'organizationSsoDomains.create',
	),
	'organizationSsoDomains.delete': planetscaleSchemaEntry(
		'organizationSsoDomains.delete',
	),
	'organizationSsoDomains.get': planetscaleSchemaEntry(
		'organizationSsoDomains.get',
	),
	'organizationSsoDomains.list': planetscaleSchemaEntry(
		'organizationSsoDomains.list',
	),
	'organizations.get': planetscaleSchemaEntry('organizations.get'),
	'organizations.list': planetscaleSchemaEntry('organizations.list'),
	'organizations.listAuditLogs': planetscaleSchemaEntry(
		'organizations.listAuditLogs',
	),
	'organizations.listClusterSizeSkus': planetscaleSchemaEntry(
		'organizations.listClusterSizeSkus',
	),
	'organizations.listRegionsForOrganization': planetscaleSchemaEntry(
		'organizations.listRegionsForOrganization',
	),
	'passwords.create': planetscaleSchemaEntry('passwords.create'),
	'passwords.delete': planetscaleSchemaEntry('passwords.delete'),
	'passwords.get': planetscaleSchemaEntry('passwords.get'),
	'passwords.list': planetscaleSchemaEntry('passwords.list'),
	'passwords.renewPassword': planetscaleSchemaEntry('passwords.renewPassword'),
	'passwords.update': planetscaleSchemaEntry('passwords.update'),
	'postgresVersions.list': planetscaleSchemaEntry('postgresVersions.list'),
	'queryInsights.getBranchQuery': planetscaleSchemaEntry(
		'queryInsights.getBranchQuery',
	),
	'queryInsights.getQueryStatistics': planetscaleSchemaEntry(
		'queryInsights.getQueryStatistics',
	),
	'queryInsights.getQuerySummary': planetscaleSchemaEntry(
		'queryInsights.getQuerySummary',
	),
	'queryInsights.list': planetscaleSchemaEntry('queryInsights.list'),
	'queryInsightsErrors.get': planetscaleSchemaEntry('queryInsightsErrors.get'),
	'queryInsightsErrors.list': planetscaleSchemaEntry(
		'queryInsightsErrors.list',
	),
	'queryInsightsReports.create': planetscaleSchemaEntry(
		'queryInsightsReports.create',
	),
	'queryInsightsReports.delete': planetscaleSchemaEntry(
		'queryInsightsReports.delete',
	),
	'queryInsightsReports.getQueryPatternsReport': planetscaleSchemaEntry(
		'queryInsightsReports.getQueryPatternsReport',
	),
	'queryInsightsReports.getQueryPatternsReportStatus': planetscaleSchemaEntry(
		'queryInsightsReports.getQueryPatternsReportStatus',
	),
	'queryInsightsReports.list': planetscaleSchemaEntry(
		'queryInsightsReports.list',
	),
	'queryInsightsTags.get': planetscaleSchemaEntry('queryInsightsTags.get'),
	'queryInsightsTags.listBranchQueryTagSummaries': planetscaleSchemaEntry(
		'queryInsightsTags.listBranchQueryTagSummaries',
	),
	'queryInsightsTags.listBranchQueryTags': planetscaleSchemaEntry(
		'queryInsightsTags.listBranchQueryTags',
	),
	'queryInsightsTrafficBudgets.list': planetscaleSchemaEntry(
		'queryInsightsTrafficBudgets.list',
	),
	'readOnlyReplicaChanges.list': planetscaleSchemaEntry(
		'readOnlyReplicaChanges.list',
	),
	'regions.list': planetscaleSchemaEntry('regions.list'),
	'roles.create': planetscaleSchemaEntry('roles.create'),
	'roles.delete': planetscaleSchemaEntry('roles.delete'),
	'roles.getDefaultRole': planetscaleSchemaEntry('roles.getDefaultRole'),
	'roles.getRole': planetscaleSchemaEntry('roles.getRole'),
	'roles.list': planetscaleSchemaEntry('roles.list'),
	'roles.reassignRoleObjects': planetscaleSchemaEntry(
		'roles.reassignRoleObjects',
	),
	'roles.renewRole': planetscaleSchemaEntry('roles.renewRole'),
	'roles.resetDefaultRole': planetscaleSchemaEntry('roles.resetDefaultRole'),
	'roles.resetRole': planetscaleSchemaEntry('roles.resetRole'),
	'roles.update': planetscaleSchemaEntry('roles.update'),
	'schemaRecommendations.dismissSchemaRecommendation': planetscaleSchemaEntry(
		'schemaRecommendations.dismissSchemaRecommendation',
	),
	'schemaRecommendations.get': planetscaleSchemaEntry(
		'schemaRecommendations.get',
	),
	'schemaRecommendations.list': planetscaleSchemaEntry(
		'schemaRecommendations.list',
	),
	'serviceTokens.create': planetscaleSchemaEntry('serviceTokens.create'),
	'serviceTokens.delete': planetscaleSchemaEntry('serviceTokens.delete'),
	'serviceTokens.duplicateServiceToken': planetscaleSchemaEntry(
		'serviceTokens.duplicateServiceToken',
	),
	'serviceTokens.get': planetscaleSchemaEntry('serviceTokens.get'),
	'serviceTokens.list': planetscaleSchemaEntry('serviceTokens.list'),
	'serviceTokens.update': planetscaleSchemaEntry('serviceTokens.update'),
	'switchovers.create': planetscaleSchemaEntry('switchovers.create'),
	'switchovers.get': planetscaleSchemaEntry('switchovers.get'),
	'switchovers.list': planetscaleSchemaEntry('switchovers.list'),
	'teamMembers.addOrganizationTeamMember': planetscaleSchemaEntry(
		'teamMembers.addOrganizationTeamMember',
	),
	'teamMembers.get': planetscaleSchemaEntry('teamMembers.get'),
	'teamMembers.list': planetscaleSchemaEntry('teamMembers.list'),
	'teamMembers.removeOrganizationTeamMember': planetscaleSchemaEntry(
		'teamMembers.removeOrganizationTeamMember',
	),
	'teams.create': planetscaleSchemaEntry('teams.create'),
	'teams.delete': planetscaleSchemaEntry('teams.delete'),
	'teams.get': planetscaleSchemaEntry('teams.get'),
	'teams.list': planetscaleSchemaEntry('teams.list'),
	'teams.update': planetscaleSchemaEntry('teams.update'),
	'trafficBudgets.create': planetscaleSchemaEntry('trafficBudgets.create'),
	'trafficBudgets.delete': planetscaleSchemaEntry('trafficBudgets.delete'),
	'trafficBudgets.get': planetscaleSchemaEntry('trafficBudgets.get'),
	'trafficBudgets.list': planetscaleSchemaEntry('trafficBudgets.list'),
	'trafficBudgets.update': planetscaleSchemaEntry('trafficBudgets.update'),
	'trafficRules.create': planetscaleSchemaEntry('trafficRules.create'),
	'trafficRules.delete': planetscaleSchemaEntry('trafficRules.delete'),
	'users.get': planetscaleSchemaEntry('users.get'),
	'vtctldOperations.get': planetscaleSchemaEntry('vtctldOperations.get'),
	'webhooks.create': planetscaleSchemaEntry('webhooks.create'),
	'webhooks.delete': planetscaleSchemaEntry('webhooks.delete'),
	'webhooks.get': planetscaleSchemaEntry('webhooks.get'),
	'webhooks.list': planetscaleSchemaEntry('webhooks.list'),
	'webhooks.testWebhook': planetscaleSchemaEntry('webhooks.testWebhook'),
	'webhooks.update': planetscaleSchemaEntry('webhooks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof planetscaleEndpointsNested>;

export const planetscaleEndpointMeta = {
	'anomalies.get': {
		riskLevel: 'read',
		description: 'Retrieve a branch anomaly.',
	},
	'anomalies.list': {
		riskLevel: 'read',
		description: 'List branch anomalies.',
	},
	'authAttemptExports.create': {
		riskLevel: 'write',
		description: 'Create an auth attempt export.',
	},
	'authAttemptExports.downloadAuthAttemptExport': {
		riskLevel: 'read',
		description: 'Download an auth attempt export.',
	},
	'authAttemptExports.get': {
		riskLevel: 'read',
		description: 'Get an auth attempt export status.',
	},
	'backupPolicies.create': {
		riskLevel: 'destructive',
		description: 'Create a backup policy.',
	},
	'backupPolicies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a backup policy.',
	},
	'backupPolicies.get': {
		riskLevel: 'read',
		description:
			'Get a backup policy (GET /organizations/{organization}/databases/{database}/backup-policies/{id}).',
	},
	'backupPolicies.list': {
		riskLevel: 'read',
		description: 'List backup policies.',
	},
	'backupPolicies.update': {
		riskLevel: 'destructive',
		description: 'Update a backup policy.',
	},
	'backups.create': {
		riskLevel: 'destructive',
		description:
			'Create a backup (POST /organizations/{organization}/databases/{database}/branches/{branch}/backups).',
	},
	'backups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a backup (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}).',
	},
	'backups.get': {
		riskLevel: 'read',
		description:
			'Get a backup (GET /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}).',
	},
	'backups.list': {
		riskLevel: 'read',
		description:
			'List backups (GET /organizations/{organization}/databases/{database}/branches/{branch}/backups).',
	},
	'backups.update': {
		riskLevel: 'destructive',
		description:
			'Update a backup (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/backups/{id}).',
	},
	'billingPaymentMethod.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the current billing payment method.',
	},
	'billingPaymentMethod.get': {
		riskLevel: 'read',
		description: 'Get the current billing payment method.',
	},
	'billingPaymentMethodSetup.get': {
		riskLevel: 'read',
		description: 'Get a billing payment method setup.',
	},
	'billingPaymentMethodSetup.update': {
		riskLevel: 'destructive',
		description: 'Create a billing payment method setup.',
	},
	'bouncerResizes.update': {
		riskLevel: 'destructive',
		description: 'Upsert a bouncer resize request.',
	},
	'bouncerRestarts.create': {
		riskLevel: 'destructive',
		description:
			'Restart a bouncer (POST /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}/restarts).',
	},
	'bouncerRestarts.get': {
		riskLevel: 'read',
		description: 'Get a bouncer restart.',
	},
	'bouncerRestarts.list': {
		riskLevel: 'read',
		description: 'List bouncer restarts.',
	},
	'bouncers.create': {
		riskLevel: 'write',
		description:
			'Create a bouncer (POST /organizations/{organization}/databases/{database}/branches/{branch}/bouncers).',
	},
	'bouncers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a bouncer (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}).',
	},
	'bouncers.get': {
		riskLevel: 'read',
		description:
			'Get a bouncer (GET /organizations/{organization}/databases/{database}/branches/{branch}/bouncers/{bouncer}).',
	},
	'bouncers.list': {
		riskLevel: 'read',
		description:
			'List bouncers (GET /organizations/{organization}/databases/{database}/branches/{branch}/bouncers).',
	},
	'branchBouncerResizes.list': {
		riskLevel: 'read',
		description: 'Get bouncer resize requests.',
	},
	'branchChanges.cancelBranchChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a change request.',
	},
	'branchChanges.get': {
		riskLevel: 'read',
		description: 'Get a branch change request.',
	},
	'branchChanges.list': {
		riskLevel: 'read',
		description: 'Get branch change requests.',
	},
	'branchChanges.update': {
		riskLevel: 'write',
		description:
			'Upsert a change request for cluster size, replicas, storage, or parameters.',
	},
	'branchConfigChanges.cancelBranchConfigChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a draft or pending branch config change request.',
	},
	'branchConfigChanges.create': {
		riskLevel: 'write',
		description: 'Create a branch config change request.',
	},
	'branchConfigChanges.get': {
		riskLevel: 'read',
		description: 'Get a branch config change request.',
	},
	'branchConfigChanges.list': {
		riskLevel: 'read',
		description: 'List branch config change requests.',
	},
	'branchConfigChanges.submitBranchConfigChangeRequests': {
		riskLevel: 'destructive',
		description: 'Submit draft config change requests.',
	},
	'branchLogSignatures.create': {
		riskLevel: 'write',
		description: 'Create a log signature.',
	},
	'branchMaintenances.runBranchMaintenance': {
		riskLevel: 'write',
		description: 'Run maintenance for a Postgres branch.',
	},
	'branchPostgresVersions.list': {
		riskLevel: 'read',
		description: 'List available Postgres versions for a branch.',
	},
	'branchResizes.get': {
		riskLevel: 'read',
		description: 'Get a branch resize request.',
	},
	'branchResizes.list': {
		riskLevel: 'read',
		description: 'Get branch resize requests.',
	},
	'branchResizes.update': {
		riskLevel: 'destructive',
		description: 'Upsert a resize request.',
	},
	'branchVitessParameters.list': {
		riskLevel: 'read',
		description: 'List Vitess parameters.',
	},
	'branches.create': {
		riskLevel: 'destructive',
		description:
			'Create a branch (POST /organizations/{organization}/databases/{database}/branches).',
	},
	'branches.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a branch (DELETE /organizations/{organization}/databases/{database}/branches/{branch}).',
	},
	'branches.demoteBranch': {
		riskLevel: 'write',
		description:
			'Demote a branch (POST /organizations/{organization}/databases/{database}/branches/{branch}/demote).',
	},
	'branches.disableSafeMigrations': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable safe migrations for a branch.',
	},
	'branches.enableSafeMigrations': {
		riskLevel: 'destructive',
		description: 'Enable safe migrations for a branch.',
	},
	'branches.getBranch': {
		riskLevel: 'read',
		description:
			'Get a branch (GET /organizations/{organization}/databases/{database}/branches/{branch}).',
	},
	'branches.getBranchSchema': {
		riskLevel: 'read',
		description:
			'Get a branch schema (GET /organizations/{organization}/databases/{database}/branches/{branch}/schema).',
	},
	'branches.lintBranchSchema': {
		riskLevel: 'read',
		description: 'Lint a branch schema.',
	},
	'branches.list': {
		riskLevel: 'read',
		description:
			'List branches (GET /organizations/{organization}/databases/{database}/branches).',
	},
	'branches.promoteBranch': {
		riskLevel: 'destructive',
		description:
			'Promote a branch (POST /organizations/{organization}/databases/{database}/branches/{branch}/promote).',
	},
	'branches.updateBranch': {
		riskLevel: 'write',
		description:
			'Update a branch (PATCH /organizations/{organization}/databases/{database}/branches/{branch}).',
	},
	'branches.updateBranchClusterConfig': {
		riskLevel: 'destructive',
		description: 'Change a branch cluster configuration.',
	},
	'branches.updateSafeMigrations': {
		riskLevel: 'destructive',
		description: 'Update safe migrations for a branch.',
	},
	'changeRequests.cancelChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a change request for a branch.',
	},
	'changeRequests.get': {
		riskLevel: 'read',
		description: 'Get a change request for a branch.',
	},
	'changeRequests.list': {
		riskLevel: 'read',
		description: 'List change requests for a branch.',
	},
	'clusterExtensions.list': {
		riskLevel: 'read',
		description: 'List cluster extensions.',
	},
	'clusterParameters.list': {
		riskLevel: 'read',
		description: 'List cluster parameters.',
	},
	'dataTopology.get': {
		riskLevel: 'read',
		description: 'Get the data topology for a Neki branch.',
	},
	'dataTopology.update': {
		riskLevel: 'write',
		description: 'Set the data topology for a Neki branch.',
	},
	'databasePostgresIpRestrictions.create': {
		riskLevel: 'write',
		description: 'Create an IP restriction entry.',
	},
	'databasePostgresIpRestrictions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an IP restriction entry.',
	},
	'databasePostgresIpRestrictions.get': {
		riskLevel: 'read',
		description: 'Get an IP restriction entry.',
	},
	'databasePostgresIpRestrictions.list': {
		riskLevel: 'read',
		description: 'List IP restriction entries.',
	},
	'databasePostgresIpRestrictions.update': {
		riskLevel: 'write',
		description: 'Update an IP restriction entry.',
	},
	'databaseSleeps.sleepDatabase': {
		riskLevel: 'write',
		description:
			'Sleep a database (POST /organizations/{organization}/databases/{database}/sleep).',
	},
	'databaseSleeps.wakeDatabase': {
		riskLevel: 'write',
		description:
			'Wake a database (POST /organizations/{organization}/databases/{database}/wake).',
	},
	'databases.create': {
		riskLevel: 'destructive',
		description:
			'Create a database (POST /organizations/{organization}/databases).',
	},
	'databases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a database (DELETE /organizations/{organization}/databases/{database}).',
	},
	'databases.get': {
		riskLevel: 'read',
		description:
			'Get a database (GET /organizations/{organization}/databases/{database}).',
	},
	'databases.getDatabaseThrottler': {
		riskLevel: 'read',
		description: 'Get database throttler configurations.',
	},
	'databases.list': {
		riskLevel: 'read',
		description:
			'List databases (GET /organizations/{organization}/databases).',
	},
	'databases.listDatabaseRegions': {
		riskLevel: 'read',
		description: 'List database regions.',
	},
	'databases.listReadOnlyRegions': {
		riskLevel: 'read',
		description: 'List read-only regions.',
	},
	'databases.updateDatabaseSettings': {
		riskLevel: 'write',
		description: 'Update database settings.',
	},
	'databases.updateDatabaseThrottler': {
		riskLevel: 'write',
		description: 'Update database throttler configurations.',
	},
	'dedicatedReadReplicas.create': {
		riskLevel: 'destructive',
		description: 'Create a dedicated read replica.',
	},
	'dedicatedReadReplicas.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a dedicated read replica.',
	},
	'dedicatedReadReplicas.detachDedicatedReadReplica': {
		riskLevel: 'destructive',
		description: 'Detach a dedicated read replica.',
	},
	'dedicatedReadReplicas.get': {
		riskLevel: 'read',
		description: 'Get a dedicated read replica.',
	},
	'dedicatedReadReplicas.list': {
		riskLevel: 'read',
		description: 'List dedicated read replicas.',
	},
	'dedicatedReadReplicas.update': {
		riskLevel: 'destructive',
		description: 'Update a dedicated read replica.',
	},
	'deployRequests.cancelDeployRequest': {
		riskLevel: 'destructive',
		description: 'Cancel a queued deploy request.',
	},
	'deployRequests.checkDeployRequestStorage': {
		riskLevel: 'read',
		description: 'Check deploy request storage.',
	},
	'deployRequests.closeDeployRequest': {
		riskLevel: 'destructive',
		description: 'Close a deploy request.',
	},
	'deployRequests.completeErroredDeploy': {
		riskLevel: 'destructive',
		description: 'Complete an errored deploy.',
	},
	'deployRequests.completeGatedDeployRequest': {
		riskLevel: 'destructive',
		description: 'Complete a gated deploy request.',
	},
	'deployRequests.completeRevert': {
		riskLevel: 'destructive',
		description:
			'Complete a revert (POST /organizations/{organization}/databases/{database}/deploy-requests/{number}/revert).',
	},
	'deployRequests.create': {
		riskLevel: 'destructive',
		description: 'Create a deploy request.',
	},
	'deployRequests.forceCutoverDeployRequest': {
		riskLevel: 'destructive',
		description: 'Enable force cutover for a deploy request.',
	},
	'deployRequests.getDeployQueue': {
		riskLevel: 'read',
		description: 'Get the deploy queue.',
	},
	'deployRequests.getDeployRequest': {
		riskLevel: 'read',
		description: 'Get a deploy request.',
	},
	'deployRequests.getDeployRequestThrottler': {
		riskLevel: 'read',
		description: 'Get deploy request throttler configurations.',
	},
	'deployRequests.getDeployment': {
		riskLevel: 'read',
		description:
			'Get a deployment (GET /organizations/{organization}/databases/{database}/deploy-requests/{number}/deployment).',
	},
	'deployRequests.listDeployOperations': {
		riskLevel: 'read',
		description: 'List deploy operations.',
	},
	'deployRequests.listDeployRequestReviews': {
		riskLevel: 'read',
		description: 'List deploy request reviews.',
	},
	'deployRequests.listDeployRequests': {
		riskLevel: 'read',
		description: 'List deploy requests.',
	},
	'deployRequests.queueDeployRequest': {
		riskLevel: 'destructive',
		description: 'Queue a deploy request.',
	},
	'deployRequests.reviewDeployRequest': {
		riskLevel: 'destructive',
		description: 'Review a deploy request.',
	},
	'deployRequests.skipRevertPeriod': {
		riskLevel: 'destructive',
		description:
			'Skip revert period (POST /organizations/{organization}/databases/{database}/deploy-requests/{number}/skip-revert).',
	},
	'deployRequests.updateAggressiveCutover': {
		riskLevel: 'destructive',
		description: 'Update aggressive cutover for a deploy request.',
	},
	'deployRequests.updateAutoApply': {
		riskLevel: 'destructive',
		description: 'Update auto-apply for deploy request.',
	},
	'deployRequests.updateAutoDeleteBranch': {
		riskLevel: 'destructive',
		description: 'Update auto-delete branch for deploy request.',
	},
	'deployRequests.updateDeployRequestThrottler': {
		riskLevel: 'destructive',
		description: 'Update deploy request throttler configurations.',
	},
	'insightsAgentRunFeedback.get': {
		riskLevel: 'read',
		description: 'Get your Insights Agent run feedback.',
	},
	'insightsAgentRunFeedback.update': {
		riskLevel: 'write',
		description: 'Rate an Insights Agent run.',
	},
	'insightsAgentRuns.cancelInsightsAgentRun': {
		riskLevel: 'write',
		description: 'Cancel an Insights Agent run.',
	},
	'insightsAgentRuns.create': {
		riskLevel: 'write',
		description: 'Create an Insights Agent run.',
	},
	'insightsAgentRuns.get': {
		riskLevel: 'read',
		description: 'Get an Insights Agent run.',
	},
	'insightsAgentRuns.list': {
		riskLevel: 'read',
		description: 'List Insights Agent runs.',
	},
	'insightsAgentSchedules.list': {
		riskLevel: 'read',
		description: 'List Insights Agent schedules.',
	},
	'insightsAgentSchedules.update': {
		riskLevel: 'write',
		description: 'Update an Insights Agent schedule.',
	},
	'invitations.cancelOrganizationInvitation': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel an invitation.',
	},
	'invitations.create': {
		riskLevel: 'destructive',
		description:
			'Send an invitation (POST /organizations/{organization}/invitations).',
	},
	'invitations.list': {
		riskLevel: 'read',
		description: 'List pending invitations.',
	},
	'invoices.getInvoice': {
		riskLevel: 'read',
		description:
			'Get an invoice (GET /organizations/{organization}/invoices/{id}).',
	},
	'invoices.getInvoiceLineItems': {
		riskLevel: 'read',
		description: 'Get invoice line items.',
	},
	'invoices.list': {
		riskLevel: 'read',
		description: 'Get invoices (GET /organizations/{organization}/invoices).',
	},
	'keyspaceConfigChanges.cancelKeyspaceConfigChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a draft or pending keyspace config change request.',
	},
	'keyspaceConfigChanges.create': {
		riskLevel: 'write',
		description: 'Create a keyspace config change request.',
	},
	'keyspaceConfigChanges.get': {
		riskLevel: 'read',
		description: 'Get a keyspace config change request.',
	},
	'keyspaceConfigChanges.list': {
		riskLevel: 'read',
		description: 'List keyspace config change requests.',
	},
	'keyspaceResizes.cancelKeyspaceResizeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a resize request.',
	},
	'keyspaceResizes.get': {
		riskLevel: 'read',
		description: 'Get a keyspace resize request.',
	},
	'keyspaceResizes.list': {
		riskLevel: 'read',
		description: 'Get keyspace resize requests.',
	},
	'keyspaceResizes.update': {
		riskLevel: 'destructive',
		description: 'Upsert a resize request.',
	},
	'keyspaceVSchemas.get': {
		riskLevel: 'read',
		description: 'Get the VSchema for the keyspace.',
	},
	'keyspaceVSchemas.update': {
		riskLevel: 'write',
		description: 'Update the VSchema for the keyspace.',
	},
	'keyspaces.create': {
		riskLevel: 'write',
		description:
			'Create a keyspace (POST /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces).',
	},
	'keyspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a keyspace (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces/{keyspace}).',
	},
	'keyspaces.getKeyspace': {
		riskLevel: 'read',
		description:
			'Get a keyspace (GET /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces/{keyspace}).',
	},
	'keyspaces.getKeyspaceRolloutStatus': {
		riskLevel: 'read',
		description: 'Get keyspace rollout status.',
	},
	'keyspaces.list': {
		riskLevel: 'read',
		description:
			'Get keyspaces (GET /organizations/{organization}/databases/{database}/branches/{branch}/keyspaces).',
	},
	'keyspaces.update': {
		riskLevel: 'write',
		description: 'Configure keyspace settings.',
	},
	'maintenanceEvents.get': {
		riskLevel: 'read',
		description: 'Get a maintenance event.',
	},
	'maintenanceEvents.list': {
		riskLevel: 'read',
		description: 'List maintenance events.',
	},
	'maintenanceEvents.rescheduleMaintenanceEvent': {
		riskLevel: 'write',
		description: 'Reschedule a maintenance event.',
	},
	'maintenanceSchedules.getBranchMaintenanceWindow': {
		riskLevel: 'read',
		description: "Get a branch's maintenance window.",
	},
	'maintenanceSchedules.getMaintenanceSchedule': {
		riskLevel: 'read',
		description: 'Get a maintenance schedule.',
	},
	'maintenanceSchedules.list': {
		riskLevel: 'read',
		description: 'List maintenance schedules.',
	},
	'maintenanceSchedules.updateBranchMaintenanceWindow': {
		riskLevel: 'write',
		description: "Update a branch's maintenance window.",
	},
	'maintenanceSchedules.updateMaintenanceSchedule': {
		riskLevel: 'write',
		description: 'Update a maintenance schedule.',
	},
	'maintenanceWindows.list': {
		riskLevel: 'read',
		description: 'List maintenance windows.',
	},
	'members.get': {
		riskLevel: 'read',
		description: 'Get an organization member.',
	},
	'members.list': {
		riskLevel: 'read',
		description: 'List organization members.',
	},
	'members.removeOrganizationMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a member from an organization.',
	},
	'members.update': {
		riskLevel: 'destructive',
		description: 'Update organization member role.',
	},
	'metrics.getBranchKeyspaceTableMetrics': {
		riskLevel: 'read',
		description: 'Get table storage metrics by keyspace.',
	},
	'metrics.getBranchMetrics': {
		riskLevel: 'read',
		description: 'Get time-series metrics.',
	},
	'metrics.getBranchQueryMetrics': {
		riskLevel: 'read',
		description: 'Get time-series metrics for SQL queries.',
	},
	'metrics.getBranchTableMetrics': {
		riskLevel: 'read',
		description: 'Get table storage metrics.',
	},
	'metrics.getBranchTagMetrics': {
		riskLevel: 'read',
		description: 'Get time-series metrics grouped by query tags.',
	},
	'metrics.getInstantBranchMetrics': {
		riskLevel: 'read',
		description: 'Get current metric values.',
	},
	'metrics.getInstantTabletMetrics': {
		riskLevel: 'read',
		description: 'Get current tablet metrics.',
	},
	'metrics.getTabletMetrics': {
		riskLevel: 'read',
		description: 'Get time-series tablet metrics.',
	},
	'moveTables.cancelMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Cancel a MoveTables workflow.',
	},
	'moveTables.completeMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Complete a MoveTables workflow.',
	},
	'moveTables.create': {
		riskLevel: 'write',
		description: 'Create a MoveTables workflow.',
	},
	'moveTables.getMoveTablesWorkflow': {
		riskLevel: 'read',
		description: 'Show MoveTables workflow details.',
	},
	'moveTables.getMoveTablesWorkflowStatus': {
		riskLevel: 'read',
		description: 'Show MoveTables workflow status.',
	},
	'moveTables.list': {
		riskLevel: 'read',
		description: 'List MoveTables workflows.',
	},
	'moveTables.reverseTrafficMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Reverse traffic back to the source keyspace.',
	},
	'moveTables.startListMoveTablesWorkflows': {
		riskLevel: 'write',
		description: 'Start listing MoveTables workflows.',
	},
	'moveTables.startMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Start a MoveTables workflow.',
	},
	'moveTables.stopMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Stop a MoveTables workflow.',
	},
	'moveTables.switchTrafficMoveTablesWorkflow': {
		riskLevel: 'write',
		description: 'Switch traffic to the target keyspace.',
	},
	'nekiAdminChangeRequests.cancelAdminChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a change request for a Neki admin.',
	},
	'nekiAdminChangeRequests.get': {
		riskLevel: 'read',
		description: 'Get a change request for a Neki admin.',
	},
	'nekiAdminChangeRequests.list': {
		riskLevel: 'read',
		description: 'List change requests for a Neki admin.',
	},
	'nekiAdminParameters.list': {
		riskLevel: 'read',
		description: 'List parameters for a Neki admin.',
	},
	'nekiAdmins.get': {
		riskLevel: 'read',
		description: 'Get the admin for a Neki branch.',
	},
	'nekiAdmins.list': {
		riskLevel: 'read',
		description: 'List admin size SKUs for a Neki branch.',
	},
	'nekiAdmins.update': {
		riskLevel: 'write',
		description: 'Update the admin for a Neki branch.',
	},
	'nekiDefaultShardConfigurationProfiles.get': {
		riskLevel: 'read',
		description: 'Get the default configuration profile for a Neki branch.',
	},
	'nekiDefaultShardConfigurationProfiles.setDefaultShardConfigurationProfile': {
		riskLevel: 'destructive',
		description: 'Set the default configuration profile for a Neki branch.',
	},
	'nekiRouterChangeRequests.cancelRouterChangeRequest': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a change request for a Neki router.',
	},
	'nekiRouterChangeRequests.get': {
		riskLevel: 'read',
		description: 'Get a change request for a Neki router.',
	},
	'nekiRouterChangeRequests.list': {
		riskLevel: 'read',
		description: 'List change requests for a Neki router.',
	},
	'nekiRouterParameters.list': {
		riskLevel: 'read',
		description: 'List parameters for a Neki router.',
	},
	'nekiRouters.create': {
		riskLevel: 'destructive',
		description: 'Create a router for a Neki branch.',
	},
	'nekiRouters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a router from a Neki branch.',
	},
	'nekiRouters.get': {
		riskLevel: 'read',
		description: 'Get a router for a Neki branch.',
	},
	'nekiRouters.listRouterSizeSkus': {
		riskLevel: 'read',
		description: 'List router size SKUs for a Neki branch.',
	},
	'nekiRouters.listRouters': {
		riskLevel: 'read',
		description: 'List routers for a Neki branch.',
	},
	'nekiRouters.update': {
		riskLevel: 'destructive',
		description: 'Update a router for a Neki branch.',
	},
	'nekiShardConfigurationProfileChangeRequests.cancelShardConfigurationProfileChangeRequest':
		{
			riskLevel: 'destructive',
			irreversible: true,
			description: 'Cancel a change request for a Neki configuration profile.',
		},
	'nekiShardConfigurationProfileChangeRequests.get': {
		riskLevel: 'read',
		description: 'Get a change request for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileChangeRequests.list': {
		riskLevel: 'read',
		description: 'List change requests for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileExtensions.list': {
		riskLevel: 'read',
		description: 'List extensions for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileParameters.list': {
		riskLevel: 'read',
		description: 'List parameters for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.assignShardConfigurationProfileShards': {
		riskLevel: 'destructive',
		description: 'Assign shards to a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.bulkCreateShardConfigurationProfileShards':
		{
			riskLevel: 'destructive',
			description: 'Add shards to a Neki configuration profile.',
		},
	'nekiShardConfigurationProfileShards.create': {
		riskLevel: 'destructive',
		description: 'Add a shard to a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShard': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a shard from a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.deleteShardConfigurationProfileShards': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove shards from a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.get': {
		riskLevel: 'read',
		description: 'Get a shard in a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.list': {
		riskLevel: 'read',
		description: 'List shards for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfileShards.update': {
		riskLevel: 'destructive',
		description: 'Update a shard in a Neki configuration profile.',
	},
	'nekiShardConfigurationProfiles.create': {
		riskLevel: 'destructive',
		description: 'Create a configuration profile for a Neki branch.',
	},
	'nekiShardConfigurationProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a configuration profile for a Neki branch.',
	},
	'nekiShardConfigurationProfiles.duplicateShardConfigurationProfile': {
		riskLevel: 'destructive',
		description: 'Duplicate a configuration profile for a Neki branch.',
	},
	'nekiShardConfigurationProfiles.get': {
		riskLevel: 'read',
		description: 'Get a configuration profile for a Neki branch.',
	},
	'nekiShardConfigurationProfiles.list': {
		riskLevel: 'read',
		description: 'List configuration profiles for a Neki branch.',
	},
	'nekiShardConfigurationProfiles.runShardConfigurationProfileMaintenance': {
		riskLevel: 'destructive',
		description: 'Run maintenance for a Neki configuration profile.',
	},
	'nekiShardConfigurationProfiles.runShardConfigurationProfilesMaintenance': {
		riskLevel: 'destructive',
		description: 'Run maintenance for selected Neki configuration profiles.',
	},
	'nekiShardConfigurationProfiles.update': {
		riskLevel: 'destructive',
		description: 'Update a configuration profile for a Neki branch.',
	},
	'nekiShards.create': {
		riskLevel: 'destructive',
		description: 'Add shards to a Neki branch.',
	},
	'nekiShards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a shard from a Neki branch.',
	},
	'nekiShards.get': {
		riskLevel: 'read',
		description: 'Get a shard for a Neki branch.',
	},
	'nekiShards.list': {
		riskLevel: 'read',
		description: 'List shards for a Neki branch.',
	},
	'nekiShards.update': {
		riskLevel: 'destructive',
		description: 'Update a shard for a Neki branch.',
	},
	'oAuthApplications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an OAuth token.',
	},
	'oAuthApplications.getOauthApplication': {
		riskLevel: 'read',
		description: 'Get an OAuth application.',
	},
	'oAuthApplications.getOauthToken': {
		riskLevel: 'read',
		description:
			'Get an OAuth token (GET /organizations/{organization}/oauth-applications/{application_id}/tokens/{token_id}).',
	},
	'oAuthApplications.list': {
		riskLevel: 'read',
		description: 'List OAuth applications.',
	},
	'oAuthTokens.create': {
		riskLevel: 'destructive',
		description: 'Create or renew an OAuth token.',
	},
	'organizationCustomRoles.create': {
		riskLevel: 'write',
		description: 'Create a custom organization role.',
	},
	'organizationCustomRoles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom organization role.',
	},
	'organizationCustomRoles.list': {
		riskLevel: 'read',
		description: 'List custom organization roles.',
	},
	'organizationCustomRoles.update': {
		riskLevel: 'write',
		description: 'Update a custom organization role.',
	},
	'organizationPostgresVersions.list': {
		riskLevel: 'read',
		description: 'List available Postgres versions for an organization.',
	},
	'organizationSso.configureOrganizationSso': {
		riskLevel: 'write',
		description: 'Open the SSO configuration portal.',
	},
	'organizationSso.disableOrganizationSso': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable organization SSO.',
	},
	'organizationSso.disableOrganizationSsoDirectory': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disable directory sync.',
	},
	'organizationSso.enableOrganizationSso': {
		riskLevel: 'write',
		description: 'Enable organization SSO.',
	},
	'organizationSso.enableOrganizationSsoDirectory': {
		riskLevel: 'write',
		description: 'Open the directory sync portal.',
	},
	'organizationSso.get': {
		riskLevel: 'read',
		description: 'Get organization SSO status.',
	},
	'organizationSsoDomains.create': {
		riskLevel: 'write',
		description: 'Start SSO domain verification.',
	},
	'organizationSsoDomains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SSO domain.',
	},
	'organizationSsoDomains.get': {
		riskLevel: 'read',
		description:
			'Get an SSO domain (GET /organizations/{organization}/sso/domains/{id}).',
	},
	'organizationSsoDomains.list': {
		riskLevel: 'read',
		description: 'List organization SSO domains.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get an organization (GET /organizations/{organization}).',
	},
	'organizations.list': {
		riskLevel: 'read',
		description: 'List organizations (GET /organizations).',
	},
	'organizations.listAuditLogs': {
		riskLevel: 'read',
		description:
			'List audit logs (GET /organizations/{organization}/audit-log).',
	},
	'organizations.listClusterSizeSkus': {
		riskLevel: 'read',
		description: 'List available cluster sizes.',
	},
	'organizations.listRegionsForOrganization': {
		riskLevel: 'read',
		description: 'List regions for an organization.',
	},
	'passwords.create': {
		riskLevel: 'destructive',
		description:
			'Create a password (POST /organizations/{organization}/databases/{database}/branches/{branch}/passwords).',
	},
	'passwords.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a password (DELETE /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}).',
	},
	'passwords.get': {
		riskLevel: 'read',
		description:
			'Get a password (GET /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}).',
	},
	'passwords.list': {
		riskLevel: 'read',
		description:
			'List passwords (GET /organizations/{organization}/databases/{database}/branches/{branch}/passwords).',
	},
	'passwords.renewPassword': {
		riskLevel: 'destructive',
		description:
			'Renew a password (POST /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}/renew).',
	},
	'passwords.update': {
		riskLevel: 'destructive',
		description:
			'Update a password (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/passwords/{id}).',
	},
	'postgresVersions.list': {
		riskLevel: 'read',
		description: 'List available Postgres versions.',
	},
	'queryInsights.getBranchQuery': {
		riskLevel: 'read',
		description: 'Retrieve a branch query.',
	},
	'queryInsights.getQueryStatistics': {
		riskLevel: 'read',
		description: 'Retrieve query statistics.',
	},
	'queryInsights.getQuerySummary': {
		riskLevel: 'read',
		description: 'Retrieve a summary of query statistics.',
	},
	'queryInsights.list': {
		riskLevel: 'read',
		description:
			'List branch queries (GET /organizations/{organization}/databases/{database}/branches/{branch}/insights).',
	},
	'queryInsightsErrors.get': {
		riskLevel: 'read',
		description: 'List queries for an error fingerprint.',
	},
	'queryInsightsErrors.list': {
		riskLevel: 'read',
		description: 'List branch query errors.',
	},
	'queryInsightsReports.create': {
		riskLevel: 'write',
		description: 'Create a new query patterns report.',
	},
	'queryInsightsReports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a query patterns report.',
	},
	'queryInsightsReports.getQueryPatternsReport': {
		riskLevel: 'read',
		description: 'Download a finished query patterns report.',
	},
	'queryInsightsReports.getQueryPatternsReportStatus': {
		riskLevel: 'read',
		description: 'Show the status of a query patterns report.',
	},
	'queryInsightsReports.list': {
		riskLevel: 'read',
		description: 'List generated query patterns reports.',
	},
	'queryInsightsTags.get': {
		riskLevel: 'read',
		description: 'Retrieve a query tag.',
	},
	'queryInsightsTags.listBranchQueryTagSummaries': {
		riskLevel: 'read',
		description: 'List query statistics grouped by tag.',
	},
	'queryInsightsTags.listBranchQueryTags': {
		riskLevel: 'read',
		description:
			'List query tags (GET /organizations/{organization}/databases/{database}/branches/{branch}/insights/tags).',
	},
	'queryInsightsTrafficBudgets.list': {
		riskLevel: 'read',
		description: 'List traffic budgets affecting a query fingerprint.',
	},
	'readOnlyReplicaChanges.list': {
		riskLevel: 'read',
		description: 'Get dedicated read replica change requests.',
	},
	'regions.list': {
		riskLevel: 'read',
		description: 'List public regions (GET /regions).',
	},
	'roles.create': {
		riskLevel: 'write',
		description: 'Create role credentials.',
	},
	'roles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete role credentials.',
	},
	'roles.getDefaultRole': {
		riskLevel: 'read',
		description: 'Get the default postgres role.',
	},
	'roles.getRole': {
		riskLevel: 'read',
		description:
			'Get a role (GET /organizations/{organization}/databases/{database}/branches/{branch}/roles/{id}).',
	},
	'roles.list': {
		riskLevel: 'read',
		description:
			'List roles (GET /organizations/{organization}/databases/{database}/branches/{branch}/roles).',
	},
	'roles.reassignRoleObjects': {
		riskLevel: 'write',
		description: 'Reassign objects owned by one role to another role.',
	},
	'roles.renewRole': {
		riskLevel: 'write',
		description: 'Renew role expiration.',
	},
	'roles.resetDefaultRole': {
		riskLevel: 'destructive',
		description: 'Reset default credentials.',
	},
	'roles.resetRole': {
		riskLevel: 'destructive',
		description: "Reset a role's password.",
	},
	'roles.update': {
		riskLevel: 'write',
		description:
			'Update role name (PATCH /organizations/{organization}/databases/{database}/branches/{branch}/roles/{id}).',
	},
	'schemaRecommendations.dismissSchemaRecommendation': {
		riskLevel: 'write',
		description: 'Dismiss a schema recommendation.',
	},
	'schemaRecommendations.get': {
		riskLevel: 'read',
		description: 'Get a schema recommendation.',
	},
	'schemaRecommendations.list': {
		riskLevel: 'read',
		description: 'List schema recommendations.',
	},
	'serviceTokens.create': {
		riskLevel: 'destructive',
		description: 'Create a service token.',
	},
	'serviceTokens.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a service token.',
	},
	'serviceTokens.duplicateServiceToken': {
		riskLevel: 'destructive',
		description: 'Duplicate a service token.',
	},
	'serviceTokens.get': {
		riskLevel: 'read',
		description:
			'Get a service token (GET /organizations/{organization}/service-tokens/{id}).',
	},
	'serviceTokens.list': {
		riskLevel: 'read',
		description:
			'List service tokens (GET /organizations/{organization}/service-tokens).',
	},
	'serviceTokens.update': {
		riskLevel: 'destructive',
		description: 'Update a service token.',
	},
	'switchovers.create': {
		riskLevel: 'destructive',
		description:
			'Create a switchover (POST /organizations/{organization}/databases/{database}/branches/{branch}/switchovers).',
	},
	'switchovers.get': {
		riskLevel: 'read',
		description:
			'Get a switchover (GET /organizations/{organization}/databases/{database}/branches/{branch}/switchovers/{id}).',
	},
	'switchovers.list': {
		riskLevel: 'read',
		description:
			'List switchovers (GET /organizations/{organization}/databases/{database}/branches/{branch}/switchovers).',
	},
	'teamMembers.addOrganizationTeamMember': {
		riskLevel: 'write',
		description: 'Add a member to a team.',
	},
	'teamMembers.get': {
		riskLevel: 'read',
		description:
			'Get a team member (GET /organizations/{organization}/teams/{team}/members/{id}).',
	},
	'teamMembers.list': {
		riskLevel: 'read',
		description:
			'List team members (GET /organizations/{organization}/teams/{team}/members).',
	},
	'teamMembers.removeOrganizationTeamMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a member from a team.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create an organization team.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an organization team.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get an organization team.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List teams in an organization.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update an organization team.',
	},
	'trafficBudgets.create': {
		riskLevel: 'destructive',
		description: 'Create a traffic budget.',
	},
	'trafficBudgets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a traffic budget.',
	},
	'trafficBudgets.get': {
		riskLevel: 'read',
		description: 'Get a traffic budget.',
	},
	'trafficBudgets.list': {
		riskLevel: 'read',
		description: 'List traffic budgets.',
	},
	'trafficBudgets.update': {
		riskLevel: 'destructive',
		description: 'Update a traffic budget.',
	},
	'trafficRules.create': {
		riskLevel: 'write',
		description: 'Create a traffic rule.',
	},
	'trafficRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a traffic rule.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get current user (GET /user).',
	},
	'vtctldOperations.get': {
		riskLevel: 'read',
		description: 'Get a vtctld operation.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description:
			'Create a webhook (POST /organizations/{organization}/databases/{database}/webhooks).',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a webhook (DELETE /organizations/{organization}/databases/{database}/webhooks/{id}).',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description:
			'Get a webhook (GET /organizations/{organization}/databases/{database}/webhooks/{id}).',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'List webhooks (GET /organizations/{organization}/databases/{database}/webhooks).',
	},
	'webhooks.testWebhook': {
		riskLevel: 'destructive',
		description:
			'Test a webhook (POST /organizations/{organization}/databases/{database}/webhooks/{id}/test).',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description:
			'Update a webhook (PATCH /organizations/{organization}/databases/{database}/webhooks/{id}).',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof planetscaleEndpointsNested
>;
