# @corsair-dev/sumologic

Manage Sumo Logic monitors, dashboards, content, scheduled views, roles, users and log searches with access keys or OAuth.

Install with `pnpm add corsair @corsair-dev/sumologic zod`.

In Preferences, My Access Keys, create an access ID and key. Enter your deployment code or paste your Sumo Logic service URL. For OAuth, register an authorization code client for the same deployment.

```ts
import { createCorsair } from 'corsair/core';
import { sumologic } from '@corsair-dev/sumologic';

const app = createCorsair({
  plugins: [sumologic({
    key: process.env.SUMOLOGIC_API_KEY,
    accessId: process.env.SUMOLOGIC_ACCESS_ID,
    region: process.env.SUMOLOGIC_REGION,
  })],
});
const result = await app.sumologic.api.account.status({});
```

The account status check reads your plan. Select the scopes you want to grant when registering the client. Use the token from a list response as the next page token. The plugin never follows next-page URLs. For OAuth, set the region option when constructing the plugin. It defaults to US1 for OAuth.

[API reference](https://help.sumologic.com/docs/api/about-apis/getting-started/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.status` | read | Read the account plan and status. |
| `apps.listApps` | read | List available apps. |
| `apps.getApp` | read | Get an app by UUID. |
| `apps.getAsyncInstallStatus` | read | App install job status. |
| `apps.getAsyncInstallAppStatus` | read | App install job status. |
| `apps.getAsyncUninstallAppStatus` | read | App uninstall job status. |
| `apps.getAsyncUpgradeAppStatus` | read | App upgrade job status. |
| `apps.listAppsV2` | read | List apps. |
| `apps.getAppDetails` | read | Get details of an app version. |
| `apps.getAppNotificationSubscriptionStatus` | read | Get subscription status for the user. |
| `scheduledViews.listScheduledViews` | read | Get a list of scheduled views. |
| `scheduledViews.getScheduledView` | read | Get a scheduled view. |
| `scheduledViews.getScheduledViewsQuota` | read | Provides information about scheduled views quota. |
| `lookupTables.lookupTableById` | read | Get a lookup table. |
| `lookupTables.requestJobStatus` | read | Get the status of an async job. |
| `partitions.listPartitions` | read | Get a list of partitions. |
| `partitions.getPartition` | read | Get a partition. |
| `partitions.getPartitionsQuota` | read | Provides information about partitions quota. |
| `logsDataForwarding.getRulesAndBuckets` | read | Get all S3 data forwarding rules. |
| `logsDataForwarding.getDataForwardingRule` | read | Get an S3 data forwarding rule by its index. |
| `logSearches.listLogSearches` | read | List all saved log searches. |
| `logSearches.getLogSearch` | read | Get the saved log search. |
| `extractionRules.listExtractionRules` | read | Get a list of field extraction rules. |
| `extractionRules.getExtractionRule` | read | Get a field extraction rule. |
| `dynamicParsingRules.listDynamicParsingRules` | read | Get a list of dynamic parsing rules. |
| `dynamicParsingRules.getDynamicParsingRule` | read | Get a dynamic parsing rule. |
| `fields.listCustomFields` | read | Get a list of all custom fields. |
| `fields.getCustomField` | read | Get a custom field. |
| `fields.listDroppedFields` | read | Get a list of dropped fields. |
| `fields.listBuiltInFields` | read | Get a list of built-in fields. |
| `fields.getBuiltInField` | read | Get a built-in field. |
| `fields.getFieldQuota` | read | Get capacity information. |
| `ingestBudgets.listIngestBudgetsV2` | read | Get a list of ingest budgets. |
| `ingestBudgets.getIngestBudgetV2` | read | Get an ingest budget. |
| `users.listUsers` | read | Get a list of users. |
| `users.getUser` | read | Get a user. |
| `roles.listRoles` | read | Get a list of roles. |
| `roles.getRole` | read | Get a role. |
| `roles.listRolesV2` | read | Get a list of roles. |
| `roles.getRoleV2` | read | Get a role. |
| `account.getAccountOwner` | read | Get the owner of an account. |
| `account.getSubdomain` | read | Get the configured subdomain. |
| `account.getStatusForReport` | read | Get report generation status. |
| `account.getUsageForecast` | read | Get usage forecast with respect to last number of days specified. |
| `account.getGranularUsageConfig` | read | Get GUV attribution configuration. |
| `policies.getShareDashboardsOutsideOrganizationPolicy` | read | Get Share Dashboards Outside Organization policy. |
| `policies.getDataAccessLevelPolicy` | read | Get Data Access Level policy. |
| `policies.getUserConcurrentSessionsLimitPolicy` | read | Get User Concurrent Sessions Limit policy. |
| `policies.getMaxUserSessionTimeoutPolicy` | read | Get Max User Session Timeout policy. |
| `policies.getDataDeletionPolicy` | read | Get Data Deletion policy. |
| `policies.getTimestampFormatPolicy` | read | Get Alert Timestamp Format policy. |
| `policies.getOAuthCimdPolicy` | read | Get OAuth policy for Client ID Metadata Documents (CIMD) authentication. |
| `healthEvents.listAllHealthEvents` | read | Get a list of health events. |
| `archive.listArchiveJobsCountPerSource` | read | List ingestion jobs for all Archive Sources. |
| `dashboards.listDashboards` | read | List all dashboards. |
| `dashboards.getDashboard` | read | Get a dashboard. |
| `dashboards.getAsyncReportGenerationStatus` | read | Get report generation job status. |
| `dashboards.getDashboardMigrationStatus` | read | Get dashboard migration status. |
| `dashboards.getDashboardMigrationResult` | read | Get dashboard migration result. |
| `dashboards.listReportSchedules` | read | List all dashboard report schedules. |
| `dashboards.getReportSchedule` | read | Get dashboard report schedule. |
| `monitors.getMonitorUsageInfo` | read | Usage info of monitors. |
| `monitors.getMonitorPlaybooks` | read | List all playbooks. |
| `monitors.getPlaybooksDetails` | read | Get playbook details. |
| `slos.getSloUsageInfo` | read | Usage info of SLOs. |
| `tracing.getTraceQueryStatus` | read | Get a trace search query status. |
| `tracing.getTraceQueryResult` | read | Get results of a trace search query. |
| `tracing.getMetrics` | read | Get trace search query metrics. |
| `tracing.getTraceQueryFieldValues` | read | Get trace search query filter field values. |
| `tracing.getTrace` | read | Get trace details. |
| `tracing.traceExists` | read | Check if the trace exists. |
| `tracing.getSpans` | read | Get a list of trace spans. |
| `tracing.getTraceLightEvents` | read | Get a list of events (without their attributes) per span for a trace. |
| `tracing.getCriticalPath` | read | Get a critical path of a trace. |
| `tracing.getCriticalPathServiceBreakdown` | read | Get a critical path service breakdown of a trace. |
| `tracing.getSpan` | read | Get span details. |
| `tracing.getSpanBillingInfo` | read | Get span billing details. |
| `tracing.getSpanQueryStatus` | read | Get a span analytics query status. |
| `tracing.getSpanQueryResult` | read | Get results of a span analytics query. |
| `tracing.getSpanQueryFacets` | read | Get a list of facets of a span analytics query. |
| `tracing.getSpanQueryAggregates` | read | Get span analytics query aggregated results. |
| `tracing.getSpanQueryFieldValues` | read | Get span analytics query filter field values. |
| `tracing.getServiceMap` | read | Get a service map. |
| `threatIntel.datastoreGet` | read | Get threat intel indicators DB information. |
| `otCollectors.getOTCollector` | read | Get OT Collector by ID. |
| `otCollectors.getOTCollectorsCount` | read | Get a count of OT Collectors. |
| `otCollectors.getOTCollectorsByNames` | read | Get OT Collectors by name. |
| `monitors.getMonitorsLibraryRoot` | read | Get the root monitors folder. |
| `monitors.monitorsGetByPath` | read | Read a monitor or folder by its path. |
| `monitors.monitorsSearch` | read | Search for a monitor or folder. |
| `monitors.monitorsReadById` | read | Get a monitor or folder. |
| `monitors.getMonitorsFullPath` | read | Get the path of a monitor or folder. |
| `monitors.monitorsReadPermissionsById` | read | List explicit permissions on monitor or folder. |
| `monitors.monitorsReadPermissionSummariesByIdGroupBySubjects` | read | List permission summaries for a monitor or folder. |
| `slos.getSlosLibraryRoot` | read | Get the root slos folder. |
| `slos.slosGetByPath` | read | Read a slo or folder by its path. |
| `slos.slosSearch` | read | Search for a slo or folder. |
| `slos.slosReadById` | read | Get a slo or folder. |
| `slos.getSlosFullPath` | read | Get the path of a slo or folder. |
| `apps.installApp` | destructive | Install an app by UUID. |
| `apps.asyncInstallApp` | destructive | Start app install job. |
| `apps.asyncUninstallApp` | destructive | Start app uninstall job. |
| `apps.asyncUpgradeApp` | destructive | Start app upgrade job. |
| `apps.subscribeToAppNotification` | destructive | Subscribe to an app upgrade notification. |
| `apps.unsubscribeFromAppNotification` | destructive | Unsubscribe from an app upgrade notification. |
| `connections.listConnections` | read | Get a list of connections. |
| `connections.createConnection` | destructive | Create a new connection. |
| `connections.getIncidentTemplates` | destructive | Get incident templates for CloudSOAR connections. |
| `connections.getConnection` | read | Get a connection. |
| `connections.updateConnection` | destructive | Update a connection. |
| `connections.deleteConnection` | destructive | Delete a connection. |
| `scheduledViews.createScheduledView` | destructive | Create a new scheduled view. |
| `scheduledViews.updateScheduledView` | destructive | Update a scheduled view. |
| `scheduledViews.pauseScheduledView` | destructive | Pause a scheduled view. |
| `scheduledViews.startScheduledView` | destructive | Start a scheduled view. |
| `lookupTables.createTable` | destructive | Create a lookup table. |
| `lookupTables.updateTable` | destructive | Edit a lookup table. |
| `lookupTables.deleteTable` | destructive | Delete a lookup table. |
| `lookupTables.truncateTable` | destructive | Empty a lookup table. |
| `lookupTables.updateTableRow` | destructive | Insert or Update a lookup table row. |
| `lookupTables.deleteTableRow` | destructive | Delete a lookup table row. |
| `partitions.createPartition` | destructive | Create a new partition. |
| `partitions.updatePartition` | destructive | Update a partition. |
| `partitions.decommissionPartition` | destructive | Decommission a partition. |
| `partitions.cancelRetentionUpdate` | destructive | Cancel a retention update for a partition. |
| `logSearches.createLogSearch` | destructive | Save a log search. |
| `logSearches.updateLogSearch` | destructive | Update the saved log Search. |
| `logSearches.deleteLogSearch` | destructive | Delete the saved log search. |
| `fields.createField` | destructive | Create a new field. |
| `fields.deleteField` | destructive | Delete a custom field. |
| `fields.enableField` | destructive | Enable custom field with a specified identifier. |
| `ingestBudgets.createIngestBudgetV2` | destructive | Create a new ingest budget. |
| `ingestBudgets.updateIngestBudgetV2` | destructive | Update an ingest budget. |
| `ingestBudgets.deleteIngestBudgetV2` | destructive | Delete an ingest budget. |
| `ingestBudgets.resetUsageV2` | destructive | Reset usage. |
| `users.createUser` | destructive | Create a new user. |
| `users.updateUser` | destructive | Update a user. |
| `users.deleteUser` | destructive | Delete a user. |
| `users.requestChangeEmail` | destructive | Change email address. |
| `users.unlockUser` | destructive | Unlock a user. |
| `users.resendWelcomeEmail` | destructive | Resend verification email. |
| `roles.createRole` | destructive | Create a new role. |
| `roles.updateRole` | destructive | Update a role. |
| `roles.deleteRole` | destructive | Delete a role. |
| `roles.assignRoleToUser` | destructive | Assign a role to a user. |
| `roles.removeRoleFromUser` | destructive | Remove role from a user. |
| `roles.createRoleV2` | destructive | Create a new role. |
| `roles.updateRoleV2` | destructive | Update a role. |
| `roles.deleteRoleV2` | destructive | Delete a role. |
| `roles.assignRoleToUserV2` | destructive | Assign a role to a user. |
| `roles.removeRoleFromUserV2` | destructive | Remove role from a user. |
| `content.createFolder` | write | Create a new folder. |
| `content.getFolder` | read | Get a folder. |
| `content.updateFolder` | write | Update a folder. |
| `content.getPersonalFolder` | read | Get personal folder. |
| `content.getGlobalFolderAsync` | read | Schedule Global View job. |
| `content.getGlobalFolderAsyncStatus` | read | Get Global View job status. |
| `content.getGlobalFolderAsyncResult` | read | Get Global View job result. |
| `content.getAdminRecommendedFolderAsync` | read | Schedule Admin Recommended folder job. |
| `content.getAdminRecommendedFolderAsyncStatus` | read | Get Admin Recommended folder job status. |
| `content.getAdminRecommendedFolderAsyncResult` | read | Get Admin Recommended folder job result. |
| `content.getInstalledAppsFolderAsync` | read | Schedule Installed Apps folder job. |
| `content.getInstalledAppsFolderAsyncStatus` | read | Get Installed Apps folder job status. |
| `content.getInstalledAppsFolderAsyncResult` | read | Get Installed Apps folder job result. |
| `content.getContentPermissions` | read | Get permissions of a content item. |
| `content.addContentPermissions` | destructive | Add permissions to a content item. |
| `content.removeContentPermissions` | destructive | Remove permissions from a content item. |
| `content.getItemByPath` | read | Get content item by path. |
| `content.getPathById` | read | Get path of an item. |
| `content.beginAsyncExport` | destructive | Start a content export job. |
| `content.getAsyncExportStatus` | read | Content export job status. |
| `content.getAsyncExportResult` | read | Content export job result. |
| `content.beginAsyncImport` | destructive | Start a content import job. |
| `content.getAsyncImportStatus` | read | Content import job status. |
| `content.getAsyncImportResult` | read | Content import job result. |
| `content.beginAsyncDelete` | destructive | Start a content deletion job. |
| `content.getAsyncDeleteStatus` | read | Content deletion job status. |
| `content.beginAsyncCopy` | destructive | Start a content copy job. |
| `content.asyncCopyStatus` | read | Content copy job status. |
| `content.moveItem` | destructive | Move an item. |
| `account.updateSubdomain` | destructive | Update account subdomain. |
| `account.createSubdomain` | destructive | Create account subdomain. |
| `account.deleteSubdomain` | destructive | Delete the configured subdomain. |
| `account.recoverSubdomains` | destructive | Recover subdomains for a user. |
| `account.exportUsageReport` | destructive | Export credits usage details as CSV. |
| `account.updateGranularUsageConfig` | destructive | Update GUV attribution configuration. |
| `account.provisionGranularUsageDashboard` | destructive | Provision or re-provision the GUV dashboard. |
| `metricsSearches.createMetricsSearch` | destructive | Save a metrics search. |
| `metricsSearches.getMetricsSearch` | read | Get a metrics search. |
| `metricsSearches.updateMetricsSearch` | destructive | Updates a metrics search. |
| `metricsSearches.deleteMetricsSearch` | destructive | Deletes a metrics search. |
| `policies.getAuditPolicy` | read | Get Audit policy. |
| `policies.setAuditPolicy` | destructive | Set Audit policy. |
| `policies.getSearchAuditPolicy` | read | Get Search Audit policy. |
| `policies.setSearchAuditPolicy` | destructive | Set Search Audit policy. |
| `policies.setShareDashboardsOutsideOrganizationPolicy` | destructive | Set Share Dashboards Outside Organization policy. |
| `policies.setDataAccessLevelPolicy` | destructive | Set Data Access Level policy. |
| `policies.setUserConcurrentSessionsLimitPolicy` | destructive | Set User Concurrent Sessions Limit policy. |
| `policies.setMaxUserSessionTimeoutPolicy` | destructive | Set Max User Session Timeout policy. |
| `policies.setDataDeletionPolicy` | destructive | Set Data Deletion policy. |
| `policies.setTimestampFormatPolicy` | destructive | Set Alert Timestamp Format policy. |
| `healthEvents.listAllHealthEventsForResources` | destructive | Health events for specific resources. |
| `logSearches.getLogSearchEstimatedUsage` | destructive | Gets estimated usage details. |
| `logSearches.getLogSearchEstimatedUsageByTier` | destructive | Gets Tier Wise estimated usage details. |
| `logSearches.getLogSearchEstimatedUsageByMeteringType` | destructive | Gets estimated usage details per metering type. |
| `logSearches.logSearchesEstimatedUsageByView` | destructive | Gets estimated usage details per view. |
| `dashboards.createDashboard` | destructive | Create a new dashboard. |
| `dashboards.updateDashboard` | destructive | Update a dashboard. |
| `dashboards.deleteDashboard` | destructive | Delete a dashboard. |
| `dashboards.generateDashboardReport` | destructive | Start a report job. |
| `dashboards.getAsyncReportGenerationResult` | read | Get report generation job result. |
| `dashboards.migrateReportToDashboard` | destructive | Migrate Legacy Dashboards to Dashboards(New). |
| `dashboards.previewMigrateReportToDashboard` | destructive | Preview of Migrating Legacy Dashboards to Dashboards(New). |
| `dashboards.createScheduleReport` | destructive | Schedule dashboard report. |
| `dashboards.updateReportSchedule` | destructive | Update dashboard report schedule. |
| `dashboards.deleteReportSchedule` | destructive | Delete dashboard report schedule. |
| `metricsSearches.listMetricsSearches` | read | List all metrics search pages. |
| `metricsSearches.createMetricsSearches` | destructive | Create a new metrics search page. |
| `metricsSearches.getMetricsSearches` | read | Get a metrics search page. |
| `metricsSearches.updateMetricsSearches` | destructive | Update a metrics search page. |
| `metricsSearches.deleteMetricsSearches` | destructive | Delete a metrics search page. |
| `slos.sli` | read | Bulk fetch SLI values, error budget remaining and SLI computation status for the current compliance period. |
| `parsers.parsersSearch` | read | Search for folders or parsers. |
| `metricsQueries.runMetricsQueries` | destructive | Run metrics queries. |
| `tracing.createTraceQuery` | destructive | Run a trace search query asynchronously. |
| `tracing.cancelTraceQuery` | destructive | Cancel a trace search query. |
| `tracing.getTraceQueryFields` | read | Get filter fields for trace search queries. |
| `tracing.createSpanQuery` | destructive | Run a span analytics query asynchronously. |
| `tracing.cancelSpanQuery` | destructive | Cancel a span analytics query. |
| `tracing.pauseSpanQuery` | destructive | Pause a span analytics query. |
| `tracing.resumeSpanQuery` | destructive | Resume a span analytics query. |
| `tracing.getSpanQueryFields` | read | Get filter fields for span analytics queries. |
| `pipelines.listDataPipelineMetrics` | read | Get volume metrics for all data pipelines. |
| `multiAccountManagement.getContentSyncJobDetails` | read | Get Content Sync Job Id. |
| `multiAccountManagement.contentSync` | destructive | Sync Content and Configuration across Organization. |
| `multiAccountManagement.contentSyncStatus` | read | Get Status of Content Sync Job. |
| `multiAccountManagement.contentSyncRetry` | destructive | Retry Content Sync Job by ID. |
| `multiAccountManagement.contentSyncCancel` | destructive | Cancel Content Sync Job by ID. |
| `multiAccountManagement.contentSyncResult` | read | Get Result of Content Sync Job by ID. |
| `multiAccountManagement.contentSyncJobInfo` | read | Get Information of Content Sync Job by ID. |
| `search.createSearchJob` | destructive | Create a search job. |
| `search.getSearchJobSchemaFields` | destructive | Get the schema fields of a search query. |
| `search.getSearchJobStatus` | read | Get a search job's status. |
| `search.deleteSearchJob` | destructive | Delete a search job. |
| `search.putSearchJobInBackground` | destructive | Put a search job in the background. |
| `search.renameSearchJob` | destructive | Rename a search job. |
| `search.getSearchJobPaginatedMessages` | read | Get paginated messages from an offset. |
| `search.getSearchJobPaginatedRecords` | read | Get aggregated records. |
| `monitors.monitorsReadByIds` | read | Bulk read a monitor or folder. |
| `monitors.monitorsCreate` | destructive | Monitors create for monitors. |
| `monitors.monitorsDeleteByIds` | destructive | Monitors delete by ids for monitors. |
| `monitors.monitorsUpdateById` | destructive | Monitors update by id for monitors. |
| `monitors.monitorsDeleteById` | destructive | Monitors delete by id for monitors. |
| `monitors.monitorsMove` | destructive | Move a monitor or folder. |
| `monitors.monitorsCopy` | destructive | Copy a monitor or folder. |
| `monitors.monitorsExportItem` | read | Export a monitor or folder. |
| `monitors.monitorsImportItem` | destructive | Import a monitor or folder. |
| `monitors.monitorsSetPermissions` | destructive | Monitors set permissions for monitors. |
| `monitors.monitorsRevokePermissions` | destructive | Monitors revoke permissions for monitors. |
| `slos.slosReadByIds` | read | Bulk read a slo or folder. |
| `slos.slosCreate` | destructive | Slos create for slos. |
| `slos.slosDeleteByIds` | destructive | Slos delete by ids for slos. |
| `slos.slosUpdateById` | destructive | Slos update by id for slos. |
| `slos.slosDeleteById` | destructive | Slos delete by id for slos. |
| `slos.slosMove` | destructive | Move a slo or folder. |
| `slos.slosCopy` | destructive | Copy a slo or folder. |
| `slos.slosExportItem` | read | Export a slo or folder. |
| `slos.slosImportItem` | destructive | Import a slo or folder. |
| `mutingSchedules.mutingSchedulesSearch` | read | Search for a mutingschedule or folder. |
| `logsDataForwarding.getDataForwardingBuckets` | read | Get Amazon S3 data forwarding destinations. |
| `logsDataForwarding.createDataForwardingBucket` | destructive | Create an S3 data forwarding destination. |
| `logsDataForwarding.getDataForwardingDestination` | read | Get an S3 data forwarding destination. |
| `logsDataForwarding.updateDataForwardingBucket` | destructive | Update an S3 data forwarding destination. |
| `logsDataForwarding.deleteDataForwardingBucket` | destructive | Delete an S3 data forwarding destination. |
| `logsDataForwarding.createDataForwardingRule` | destructive | Create an S3 data forwarding rule. |
| `logsDataForwarding.updateDataForwardingRule` | destructive | Update an S3 data forwarding rule by its index. |
| `logsDataForwarding.deleteDataForwardingRule` | destructive | Delete an S3 data forwarding rule by its index. |
| `dataDeletionRules.listDeletionRules` | read | Get a list of Data Deletion Rules. |
| `dataDeletionRules.createDataDeletionRule` | destructive | Create a new Data Deletion Rule. |
| `dataDeletionRules.getDataDeletionRule` | read | Get Data Deletion Rule information for the given Id. |
| `dataDeletionRules.cancelDataDeletionRule` | destructive | Cancel the data Deletion Rule with the given Id. |
| `dataDeletionRules.deleteDataDeletionRule` | destructive | Delete the data Deletion Rule with the given Id. |
| `dataMaskingRules.listDataMaskingRules` | read | Get a list of data masking rules. |
| `dataMaskingRules.createDataMaskingRule` | destructive | Create a new data masking rule. |
| `dataMaskingRules.getDataMaskingRule` | read | Get a data masking rule. |
| `dataMaskingRules.updateDataMaskingRule` | destructive | Update a data masking rule. |
| `dataMaskingRules.deleteDataMaskingRule` | destructive | Delete a data masking rule. |
| `dataMaskingRules.evaluateDataMaskingPattern` | destructive | Evaluate data masking pattern for data masking rules. |
| `extractionRules.createExtractionRule` | destructive | Create a new field extraction rule. |
| `extractionRules.updateExtractionRule` | destructive | Update a field extraction rule. |
| `extractionRules.deleteExtractionRule` | destructive | Delete a field extraction rule. |
| `dynamicParsingRules.createDynamicParsingRule` | destructive | Create a new dynamic parsing rule. |
| `dynamicParsingRules.updateDynamicParsingRule` | destructive | Update a dynamic parsing rule. |
| `dynamicParsingRules.deleteDynamicParsingRule` | destructive | Delete a dynamic parsing rule. |
| `transformationRules.getTransformationRules` | read | Get a list of transformation rules. |
| `transformationRules.createRule` | destructive | Create a new transformation rule. |
| `transformationRules.getTransformationRule` | read | Get a transformation rule. |
| `transformationRules.updateTransformationRule` | destructive | Update a transformation rule. |
| `transformationRules.deleteRule` | destructive | Delete a transformation rule. |
| `plan.getPendingUpdateRequest` | read | Get the pending plan update request, if any. |
| `plan.deletePendingUpdateRequest` | destructive | Delete the pending plan update request, if any. |
| `organizations.getChildUsages` | destructive | Get usages for child orgs. |
| `serviceAllowlist.listAllowlistedCidrs` | read | List all allowlisted CIDRs/IP addresses. |
| `serviceAllowlist.addAllowlistedCidrs` | destructive | Allowlist CIDRs/IP addresses. |
| `serviceAllowlist.deleteAllowlistedCidrs` | destructive | Remove allowlisted CIDRs/IP addresses. |
| `serviceAllowlist.enableAllowlisting` | destructive | Enable service allowlisting. |
| `serviceAllowlist.getAllowlistingStatus` | read | Get the allowlisting status. |
| `archive.listArchiveJobsBySourceId` | read | Get ingestion jobs for an Archive Source. |
| `archive.createArchiveJob` | destructive | Create an ingestion job. |
| `archive.deleteArchiveJob` | destructive | Delete an ingestion job. |
| `dataarchiving.getDataArchivingDestinations` | read | Get all data archiving destinations. |
| `dataarchiving.createDataArchivingDestination` | destructive | Create a data archiving destination. |
| `dataarchiving.getDataArchivingDestination` | read | Get a data archiving destination. |
| `dataarchiving.updateDataArchivingDestination` | destructive | Update a data archiving destination. |
| `dataarchiving.deleteDataArchivingDestination` | destructive | Delete a data archiving destination. |
| `parsers.getParsersLibraryRoot` | read | Get the root folder in the library. |
| `parsers.parsersReadByIds` | read | Bulk read folders and parsers. |
| `parsers.parsersCreate` | destructive | Parsers create for parsers. |
| `parsers.parsersDeleteByIds` | destructive | Parsers delete by ids for parsers. |
| `parsers.parsersReadById` | read | Parsers read by id for parsers. |
| `parsers.parsersUpdateById` | destructive | Parsers update by id for parsers. |
| `parsers.parsersDeleteById` | destructive | Parsers delete by id for parsers. |
| `parsers.getParsersFullPath` | read | Get full path of folder or parser. |
| `parsers.parsersLockById` | destructive | Lock a folder or a parser. |
| `parsers.parsersUnlockById` | destructive | Unlock a folder or a parser. |
| `parsers.parsersMove` | destructive | Move a folder or parser. |
| `parsers.parsersCopy` | destructive | Copy a folder or parser. |
| `parsers.parsersExportItem` | read | Export a folder or parser. |
| `parsers.parsersImportItem` | destructive | Import a folder or parser. |
| `parsers.parsersGetByPath` | read | Read a folder or parser by its path. |
| `system.systemParsersLockById` | destructive | Lock a folder or a parser. |
| `system.systemParsersUnlockById` | destructive | Unlock a folder or a parser. |
| `serviceAccounts.listServiceAccounts` | read | Get a list of service accounts. |
| `serviceAccounts.createServiceAccount` | destructive | Create a new service account. |
| `serviceAccounts.getServiceAccount` | read | Get a service account. |
| `serviceAccounts.updateServiceAccount` | destructive | Update a service account. |
| `serviceAccounts.deleteServiceAccount` | destructive | Delete a service account. |
| `scim.listSCIMUsers` | read | List SCIM Users. |
| `scim.createSCIMUser` | destructive | Create SCIM User. |
| `scim.getSCIMUserById` | read | Get a SCIM User. |
| `scim.updateSCIMUser` | destructive | Update SCIM User. |
| `scim.deleteSCIMUserById` | destructive | Delete SCIM User. |
| `scim.patchSCIMUser` | destructive | Update SCIM User Attributes. |
| `threatIntel.removeDatastore` | destructive | Remove the threat intel indicators DB. |
| `threatIntel.uploadNormalizedIndicators` | destructive | Uploads indicators in a Sumo normalized format. |
| `threatIntel.uploadStixIndicators` | destructive | Uploads indicators in a STIX 2.x json format. |
| `threatIntel.removeIndicators` | destructive | Removes indicators by their IDS. |
| `threatIntel.dataSourcePropertiesUpdate` | destructive | Updates source properties. |
| `threatIndicators.listIndicators` | read | List and search indicators. |
| `threatIndicators.bulkDeleteIndicators` | destructive | Delete up to 100 indicators in one call. |
| `threatIndicators.getIndicatorTypes` | read | Get distinct threat indicator types. |
| `threatIndicators.getIndicatorById` | read | Get a single indicator by id. |
| `threatIndicators.updateIndicator` | destructive | Override confidence and/or expiration (TTL). |
| `threatIndicators.deleteIndicator` | destructive | Delete a single indicator. |
| `otCollectors.getPaginatedOTCollectors` | destructive | Get paginated list of OT Collectors. |
| `otCollectors.deleteOTCollector` | destructive | Delete an OT Collector. |
| `otCollectors.deleteOfflineOTCollectors` | destructive | Delete all Offline OT Collectors. |
| `sourceTemplates.getSourceTemplatesV2` | read | List all source templates. |
| `sourceTemplates.createSourceTemplateV2` | destructive | Create source template. |
| `sourceTemplates.getSourceTemplateV2` | read | Get a source template by Id. |
| `sourceTemplates.updateSourceTemplateV2` | destructive | Update source template. |
| `sourceTemplates.deleteSourceTemplateV2` | destructive | Delete a source template. |
| `sourceTemplates.updateSourceTemplateStatusV2` | destructive | Update status of source template. |
| `sourceTemplates.upgradeSourceTemplateV2` | destructive | Upgrade source template. |
| `sourceTemplates.getLinkedSourceTemplatesImpact` | destructive | Preview source template linking changes. |
| `sourceTemplate.getLinkedSourceTemplatesUpdate` | destructive | Get linked source templates update based on the ot-collector tags user is wants to update. |
| `schemaIdentitiesGrouped.getSchemaIdentitiesGrouped` | read | Get schema base identities grouped by type and sorted by version. |
| `eventExtractionRules.getEventExtractionRules` | read | Get all event extraction rules. |
| `eventExtractionRules.createEventExtractionRule` | destructive | Create event extraction rule. |
| `eventExtractionRules.getEventExtractionRulesQuota` | read | Get event extraction rules quota. |
| `eventExtractionRules.getEventExtractionRule` | read | Get an event extraction rule. |
| `eventExtractionRules.updateEventExtractionRule` | destructive | Update an event extraction rule. |
| `eventExtractionRules.deleteEventExtractionRule` | destructive | Delete an event extraction rule. |
| `budgets.getBudgets` | read | Get budgets. |
| `budgets.createBudget` | destructive | Creates a budget definition. |
| `budgets.getBudget` | read | Get budget. |
| `budgets.updateBudget` | destructive | Update budget. |
| `budgets.deleteBudget` | destructive | Delete budget. |
| `budgets.getBudgetUsages` | read | Get budget usages. |
| `budgets.getBudgetUsage` | read | Get budget usage. |
| `pipelines.listDataPipelines` | read | Get a list of all data pipelines. |
| `pipelines.createDataPipeline` | destructive | Create a new data pipeline. |
| `pipelines.validateDataPipeline` | destructive | Validate pipeline metadata, processing group nodes, or router nodes. |
| `pipelines.getDataPipeline` | read | Get a data pipeline by ID. |
| `pipelines.updateDataPipeline` | destructive | Update a data pipeline. |
| `pipelines.deleteDataPipeline` | destructive | Delete a data pipeline. |
| `pipelines.reorderDataPipelines` | destructive | Reorder data pipelines. |
| `pipelines.enableDataPipeline` | destructive | Enable a data pipeline. |
| `pipelines.publishDataPipeline` | destructive | Publish a draft pipeline. |
| `pipelines.discardDraftPipeline` | destructive | Discard the draft version of a pipeline. |
| `pipelines.updatePipelineMetadata` | destructive | Update pipeline metadata. |
| `pipelines.sampleTestDataPipeline` | destructive | Test a data pipeline against sample data. |
| `macros.listMacros` | read | List all macros. |
| `macros.createMacro` | destructive | Create a new macro. |
| `macros.getMacro` | read | Get a macro. |
| `macros.editMacro` | destructive | Edit a macro. |
| `macros.deleteMacro` | destructive | Delete a macro. |
| `featureSettings.listFeatureSettings` | read | Get a list of opt-in/out features. |
| `featureSettings.updateFeatureSettings` | destructive | Update one or more feature settings. |
| `mutingSchedules.mutingSchedulesReadByIds` | read | Bulk read a mutingschedule or folder. |
| `mutingSchedules.mutingSchedulesCreate` | destructive | Muting schedules create for muting schedules. |
| `mutingSchedules.mutingSchedulesDeleteByIds` | destructive | Muting schedules delete by ids for muting schedules. |
| `mutingSchedules.getMutingSchedulesLibraryRoot` | read | Get the root mutingSchedules folder. |
| `mutingSchedules.mutingSchedulesReadById` | read | Get a mutingschedule or folder. |
| `mutingSchedules.mutingSchedulesUpdateById` | destructive | Muting schedules update by id for muting schedules. |
