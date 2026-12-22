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
| `apps.get` | read | Get an app by UUID. |
| `apps.getAsyncInstallAppStatus` | read | App install job status. |
| `apps.getAsyncUninstallAppStatus` | read | App uninstall job status. |
| `apps.getAsyncUpgradeAppStatus` | read | App upgrade job status. |
| `apps.list` | read | List apps. |
| `apps.getDetails` | read | Get details of an app version. |
| `apps.getNotificationSubscriptionStatus` | read | Get subscription status for the user. |
| `scheduledViews.list` | read | Get a list of scheduled views. |
| `scheduledViews.get` | read | Get a scheduled view. |
| `scheduledViews.getQuota` | read | Provides information about scheduled views quota. |
| `lookupTables.lookupTable` | read | Get a lookup table. |
| `lookupTables.requestJobStatus` | read | Get the status of an async job. |
| `partitions.list` | read | Get a list of partitions. |
| `partitions.get` | read | Get a partition. |
| `partitions.getQuota` | read | Provides information about partitions quota. |
| `logsDataForwarding.getRulesAndBuckets` | read | Get all S3 data forwarding rules. |
| `logsDataForwarding.getDataForwardingRule` | read | Get an S3 data forwarding rule by its index. |
| `logSearches.list` | read | List all saved log searches. |
| `logSearches.getLogSearch` | read | Get the saved log search. |
| `extractionRules.list` | read | Get a list of field extraction rules. |
| `extractionRules.get` | read | Get a field extraction rule. |
| `dynamicParsingRules.list` | read | Get a list of dynamic parsing rules. |
| `dynamicParsingRules.get` | read | Get a dynamic parsing rule. |
| `fields.listCustomFields` | read | Get a list of all custom fields. |
| `fields.getCustomField` | read | Get a custom field. |
| `fields.listDroppedFields` | read | Get a list of dropped fields. |
| `fields.listBuiltInFields` | read | Get a list of built-in fields. |
| `fields.getBuiltInField` | read | Get a built-in field. |
| `fields.getQuota` | read | Get capacity information. |
| `ingestBudgets.list` | read | Get a list of ingest budgets. |
| `ingestBudgets.get` | read | Get an ingest budget. |
| `users.list` | read | Get a list of users. |
| `users.get` | read | Get a user. |
| `roles.list` | read | Get a list of roles. |
| `roles.get` | read | Get a role. |
| `account.getOwner` | read | Get the owner of an account. |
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
| `archive.listJobsCountPerSource` | read | List ingestion jobs for all Archive Sources. |
| `dashboards.list` | read | List all dashboards. |
| `dashboards.get` | read | Get a dashboard. |
| `dashboards.getAsyncReportGenerationStatus` | read | Get report generation job status. |
| `dashboards.getMigrationStatus` | read | Get dashboard migration status. |
| `dashboards.getMigrationResult` | read | Get dashboard migration result. |
| `dashboards.listReportSchedules` | read | List all dashboard report schedules. |
| `dashboards.getReportSchedule` | read | Get dashboard report schedule. |
| `monitors.getUsageInfo` | read | Usage info of monitors. |
| `monitors.getPlaybooks` | read | List all playbooks. |
| `monitors.getPlaybooksDetails` | read | Get playbook details. |
| `slos.getUsageInfo` | read | Usage info of SLOs. |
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
| `otCollectors.getOtCollector` | read | Get OT Collector by ID. |
| `otCollectors.getOtCollectorsCount` | read | Get a count of OT Collectors. |
| `otCollectors.getOtCollectorsByNames` | read | Get OT Collectors by name. |
| `monitors.getLibraryRoot` | read | Get the root monitors folder. |
| `monitors.getByPath` | read | Read a monitor or folder by its path. |
| `monitors.search` | read | Search for a monitor or folder. |
| `monitors.read` | read | Get a monitor or folder. |
| `monitors.getFullPath` | read | Get the path of a monitor or folder. |
| `monitors.readPermissions` | read | List explicit permissions on monitor or folder. |
| `monitors.readPermissionSummariesBySubject` | read | List permission summaries for a monitor or folder. |
| `slos.getLibraryRoot` | read | Get the root slos folder. |
| `slos.getByPath` | read | Read a slo or folder by its path. |
| `slos.search` | read | Search for a slo or folder. |
| `slos.read` | read | Get a slo or folder. |
| `slos.getFullPath` | read | Get the path of a slo or folder. |
| `apps.asyncInstallApp` | destructive | Start app install job. |
| `apps.asyncUninstallApp` | destructive | Start app uninstall job. |
| `apps.asyncUpgradeApp` | destructive | Start app upgrade job. |
| `apps.subscribeToAppNotification` | destructive | Subscribe to an app upgrade notification. |
| `apps.unsubscribeFromAppNotification` | destructive | Unsubscribe from an app upgrade notification. |
| `connections.list` | read | Get a list of connections. |
| `connections.create` | destructive | Create a new connection. |
| `connections.getIncidentTemplates` | read | Get incident templates for CloudSOAR connections. |
| `connections.get` | read | Get a connection. |
| `connections.update` | destructive | Update a connection. |
| `connections.delete` | destructive | Delete a connection. |
| `scheduledViews.create` | destructive | Create a new scheduled view. |
| `scheduledViews.update` | destructive | Update a scheduled view. |
| `scheduledViews.pauseScheduledView` | destructive | Pause a scheduled view. |
| `scheduledViews.start` | destructive | Start a scheduled view. |
| `lookupTables.createTable` | write | Create a lookup table. |
| `lookupTables.updateTable` | write | Edit a lookup table. |
| `lookupTables.deleteTable` | destructive | Delete a lookup table. |
| `lookupTables.truncateTable` | destructive | Empty a lookup table. |
| `lookupTables.updateTableRow` | write | Insert or Update a lookup table row. |
| `lookupTables.deleteTableRow` | destructive | Delete a lookup table row. |
| `partitions.create` | destructive | Create a new partition. |
| `partitions.update` | destructive | Update a partition. |
| `partitions.decommissionPartition` | destructive | Decommission a partition. |
| `partitions.cancelRetentionUpdate` | destructive | Cancel a retention update for a partition. |
| `logSearches.createLogSearch` | write | Save a log search. |
| `logSearches.updateLogSearch` | write | Update the saved log Search. |
| `logSearches.deleteLogSearch` | destructive | Delete the saved log search. |
| `fields.create` | write | Create a new field. |
| `fields.delete` | destructive | Delete a custom field. |
| `fields.enable` | destructive | Enable custom field with a specified identifier. |
| `ingestBudgets.create` | destructive | Create a new ingest budget. |
| `ingestBudgets.update` | destructive | Update an ingest budget. |
| `ingestBudgets.delete` | destructive | Delete an ingest budget. |
| `ingestBudgets.resetUsage` | destructive | Reset usage. |
| `users.create` | destructive | Create a new user. |
| `users.update` | destructive | Update a user. |
| `users.delete` | destructive | Delete a user. |
| `users.requestChangeEmail` | destructive | Change email address. |
| `users.unlockUser` | destructive | Unlock a user. |
| `users.resendWelcomeEmail` | destructive | Resend verification email. |
| `roles.create` | destructive | Create a new role. |
| `roles.update` | destructive | Update a role. |
| `roles.delete` | destructive | Delete a role. |
| `roles.assignToUser` | destructive | Assign a role to a user. |
| `roles.removeFromUser` | destructive | Remove role from a user. |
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
| `content.getPermissions` | read | Get permissions of a content item. |
| `content.addPermissions` | destructive | Add permissions to a content item. |
| `content.removePermissions` | destructive | Remove permissions from a content item. |
| `content.getItemByPath` | read | Get content item by path. |
| `content.getPath` | read | Get path of an item. |
| `content.beginAsyncExport` | destructive | Start a content export job. |
| `content.getAsyncExportStatus` | read | Content export job status. |
| `content.getAsyncExportResult` | read | Content export job result. |
| `content.beginAsyncImport` | destructive | Start a content import job. |
| `content.getAsyncImportStatus` | read | Content import job status. |
| `content.getAsyncImportResult` | read | Content import job result. |
| `content.beginAsyncDelete` | destructive | Start a content deletion job. |
| `content.getAsyncDeleteStatus` | read | Content deletion job status. |
| `content.beginAsyncCopy` | write | Start a content copy job. |
| `content.asyncCopyStatus` | read | Content copy job status. |
| `content.moveItem` | write | Move an item. |
| `account.updateSubdomain` | destructive | Update account subdomain. |
| `account.createSubdomain` | destructive | Create account subdomain. |
| `account.deleteSubdomain` | destructive | Delete the configured subdomain. |
| `account.recoverSubdomains` | destructive | Recover subdomains for a user. |
| `account.exportUsageReport` | destructive | Export credits usage details as CSV. |
| `account.updateGranularUsageConfig` | destructive | Update GUV attribution configuration. |
| `account.provisionGranularUsageDashboard` | destructive | Provision or re-provision the GUV dashboard. |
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
| `healthEvents.listAllHealthEventsForResources` | read | Health events for specific resources. |
| `logSearches.getLogSearchEstimatedUsage` | read | Gets estimated usage details. |
| `logSearches.getLogSearchEstimatedUsageByTier` | read | Gets Tier Wise estimated usage details. |
| `logSearches.getLogSearchEstimatedUsageByMeteringType` | read | Gets estimated usage details per metering type. |
| `logSearches.estimatedUsageByView` | read | Gets estimated usage details per view. |
| `dashboards.create` | write | Create a new dashboard. |
| `dashboards.update` | write | Update a dashboard. |
| `dashboards.delete` | destructive | Delete a dashboard. |
| `dashboards.generateDashboardReport` | destructive | Start a report job. |
| `dashboards.getAsyncReportGenerationResult` | read | Get report generation job result. |
| `dashboards.migrateReport` | write | Migrate Legacy Dashboards to Dashboards(New). |
| `dashboards.previewMigrateReport` | read | Preview of Migrating Legacy Dashboards to Dashboards(New). |
| `dashboards.createScheduleReport` | destructive | Schedule dashboard report. |
| `dashboards.updateReportSchedule` | destructive | Update dashboard report schedule. |
| `dashboards.deleteReportSchedule` | destructive | Delete dashboard report schedule. |
| `metricsSearches.list` | read | List all metrics search pages. |
| `metricsSearches.create` | write | Create a new metrics search page. |
| `metricsSearches.get` | read | Get a metrics search page. |
| `metricsSearches.update` | write | Update a metrics search page. |
| `metricsSearches.delete` | destructive | Delete a metrics search page. |
| `slos.sli` | read | Bulk fetch SLI values, error budget remaining and SLI computation status for the current compliance period. |
| `parsers.search` | read | Search for folders or parsers. |
| `metricsQueries.runMetricsQueries` | read | Run metrics queries. |
| `tracing.createTraceQuery` | read | Run a trace search query asynchronously. |
| `tracing.cancelTraceQuery` | destructive | Cancel a trace search query. |
| `tracing.getTraceQueryFields` | read | Get filter fields for trace search queries. |
| `tracing.createSpanQuery` | read | Run a span analytics query asynchronously. |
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
| `search.createJob` | read | Create a search job. |
| `search.getJobSchemaFields` | read | Get the schema fields of a search query. |
| `search.getJobStatus` | read | Get a search job's status. |
| `search.deleteJob` | destructive | Delete a search job. |
| `search.putJobInBackground` | destructive | Put a search job in the background. |
| `search.renameJob` | write | Rename a search job. |
| `search.getJobPaginatedMessages` | read | Get paginated messages from an offset. |
| `search.getJobPaginatedRecords` | read | Get aggregated records. |
| `monitors.readByIds` | read | Bulk read a monitor or folder. |
| `monitors.create` | destructive | Monitors create for monitors. |
| `monitors.deleteByIds` | destructive | Monitors delete by ids for monitors. |
| `monitors.update` | destructive | Monitors update by id for monitors. |
| `monitors.delete` | destructive | Monitors delete by id for monitors. |
| `monitors.move` | write | Move a monitor or folder. |
| `monitors.copy` | write | Copy a monitor or folder. |
| `monitors.exportItem` | read | Export a monitor or folder. |
| `monitors.importItem` | destructive | Import a monitor or folder. |
| `monitors.setPermissions` | destructive | Monitors set permissions for monitors. |
| `monitors.revokePermissions` | destructive | Monitors revoke permissions for monitors. |
| `slos.readByIds` | read | Bulk read a slo or folder. |
| `slos.create` | destructive | Slos create for slos. |
| `slos.deleteByIds` | destructive | Slos delete by ids for slos. |
| `slos.update` | destructive | Slos update by id for slos. |
| `slos.delete` | destructive | Slos delete by id for slos. |
| `slos.move` | write | Move a slo or folder. |
| `slos.copy` | write | Copy a slo or folder. |
| `slos.exportItem` | read | Export a slo or folder. |
| `slos.importItem` | destructive | Import a slo or folder. |
| `mutingSchedules.search` | read | Search for a mutingschedule or folder. |
| `logsDataForwarding.getDataForwardingBuckets` | read | Get Amazon S3 data forwarding destinations. |
| `logsDataForwarding.createDataForwardingBucket` | destructive | Create an S3 data forwarding destination. |
| `logsDataForwarding.getDataForwardingDestination` | read | Get an S3 data forwarding destination. |
| `logsDataForwarding.updateDataForwardingBucket` | destructive | Update an S3 data forwarding destination. |
| `logsDataForwarding.deleteDataForwardingBucket` | destructive | Delete an S3 data forwarding destination. |
| `logsDataForwarding.createDataForwardingRule` | destructive | Create an S3 data forwarding rule. |
| `logsDataForwarding.updateDataForwardingRule` | destructive | Update an S3 data forwarding rule by its index. |
| `logsDataForwarding.deleteDataForwardingRule` | destructive | Delete an S3 data forwarding rule by its index. |
| `dataDeletionRules.listDeletionRules` | read | Get a list of Data Deletion Rules. |
| `dataDeletionRules.create` | destructive | Create a new Data Deletion Rule. |
| `dataDeletionRules.get` | read | Get Data Deletion Rule information for the given Id. |
| `dataDeletionRules.cancel` | destructive | Cancel the data Deletion Rule with the given Id. |
| `dataDeletionRules.delete` | destructive | Delete the data Deletion Rule with the given Id. |
| `dataMaskingRules.list` | read | Get a list of data masking rules. |
| `dataMaskingRules.create` | destructive | Create a new data masking rule. |
| `dataMaskingRules.get` | read | Get a data masking rule. |
| `dataMaskingRules.update` | destructive | Update a data masking rule. |
| `dataMaskingRules.delete` | destructive | Delete a data masking rule. |
| `dataMaskingRules.evaluateDataMaskingPattern` | read | Evaluate data masking pattern for data masking rules. |
| `extractionRules.create` | write | Create a new field extraction rule. |
| `extractionRules.update` | destructive | Update a field extraction rule. |
| `extractionRules.delete` | destructive | Delete a field extraction rule. |
| `dynamicParsingRules.create` | destructive | Create a new dynamic parsing rule. |
| `dynamicParsingRules.update` | destructive | Update a dynamic parsing rule. |
| `dynamicParsingRules.delete` | destructive | Delete a dynamic parsing rule. |
| `transformationRules.get` | read | Get a list of transformation rules. |
| `transformationRules.createRule` | destructive | Create a new transformation rule. |
| `transformationRules.getById` | read | Get a transformation rule. |
| `transformationRules.update` | destructive | Update a transformation rule. |
| `transformationRules.deleteRule` | destructive | Delete a transformation rule. |
| `plan.getPendingUpdateRequest` | read | Get the pending plan update request, if any. |
| `plan.deletePendingUpdateRequest` | destructive | Delete the pending plan update request, if any. |
| `organizations.getChildUsages` | read | Get usages for child orgs. |
| `serviceAllowlist.listAllowlistedCidrs` | read | List all allowlisted CIDRs/IP addresses. |
| `serviceAllowlist.addAllowlistedCidrs` | destructive | Allowlist CIDRs/IP addresses. |
| `serviceAllowlist.deleteAllowlistedCidrs` | destructive | Remove allowlisted CIDRs/IP addresses. |
| `serviceAllowlist.enableAllowlisting` | destructive | Enable service allowlisting. |
| `serviceAllowlist.getAllowlistingStatus` | read | Get the allowlisting status. |
| `archive.listJobsBySourceId` | read | Get ingestion jobs for an Archive Source. |
| `archive.createJob` | destructive | Create an ingestion job. |
| `archive.deleteJob` | destructive | Delete an ingestion job. |
| `dataarchiving.getDataArchivingDestinations` | read | Get all data archiving destinations. |
| `dataarchiving.createDataArchivingDestination` | destructive | Create a data archiving destination. |
| `dataarchiving.getDataArchivingDestination` | read | Get a data archiving destination. |
| `dataarchiving.updateDataArchivingDestination` | destructive | Update a data archiving destination. |
| `dataarchiving.deleteDataArchivingDestination` | destructive | Delete a data archiving destination. |
| `parsers.getLibraryRoot` | read | Get the root folder in the library. |
| `parsers.readByIds` | read | Bulk read folders and parsers. |
| `parsers.create` | destructive | Parsers create for parsers. |
| `parsers.deleteByIds` | destructive | Parsers delete by ids for parsers. |
| `parsers.read` | read | Parsers read by id for parsers. |
| `parsers.update` | destructive | Parsers update by id for parsers. |
| `parsers.delete` | destructive | Parsers delete by id for parsers. |
| `parsers.getFullPath` | read | Get full path of folder or parser. |
| `parsers.lock` | write | Lock a folder or a parser. |
| `parsers.unlock` | write | Unlock a folder or a parser. |
| `parsers.move` | write | Move a folder or parser. |
| `parsers.copy` | write | Copy a folder or parser. |
| `parsers.exportItem` | read | Export a folder or parser. |
| `parsers.importItem` | destructive | Import a folder or parser. |
| `parsers.getByPath` | read | Read a folder or parser by its path. |
| `system.parsersLock` | write | Lock a folder or a parser. |
| `system.parsersUnlock` | write | Unlock a folder or a parser. |
| `serviceAccounts.list` | read | Get a list of service accounts. |
| `serviceAccounts.create` | destructive | Create a new service account. |
| `serviceAccounts.get` | read | Get a service account. |
| `serviceAccounts.update` | destructive | Update a service account. |
| `serviceAccounts.delete` | destructive | Delete a service account. |
| `scim.listScimUsers` | read | List SCIM Users. |
| `scim.createScimUser` | destructive | Create SCIM User. |
| `scim.getScimUser` | read | Get a SCIM User. |
| `scim.deleteScimUser` | destructive | Delete SCIM User. |
| `scim.patchScimUser` | destructive | Update SCIM User Attributes. |
| `threatIntel.removeDatastore` | destructive | Remove the threat intel indicators DB. |
| `threatIntel.uploadNormalizedIndicators` | write | Uploads indicators in a Sumo normalized format. |
| `threatIntel.uploadStixIndicators` | write | Uploads indicators in a STIX 2.x json format. |
| `threatIntel.removeIndicators` | destructive | Removes indicators by their IDS. |
| `threatIntel.dataSourcePropertiesUpdate` | destructive | Updates source properties. |
| `threatIndicators.listIndicators` | read | List and search indicators. |
| `threatIndicators.bulkDeleteIndicators` | destructive | Delete up to 100 indicators in one call. |
| `threatIndicators.getIndicatorTypes` | read | Get distinct threat indicator types. |
| `threatIndicators.getIndicator` | read | Get a single indicator by id. |
| `threatIndicators.updateIndicator` | write | Override confidence and/or expiration (TTL). |
| `threatIndicators.deleteIndicator` | destructive | Delete a single indicator. |
| `otCollectors.getPaginatedOtCollectors` | read | Get paginated list of OT Collectors. |
| `otCollectors.deleteOtCollector` | destructive | Delete an OT Collector. |
| `otCollectors.deleteOfflineOtCollectors` | destructive | Delete all Offline OT Collectors. |
| `sourceTemplates.get` | read | List all source templates. |
| `sourceTemplates.create` | write | Create source template. |
| `sourceTemplates.getById` | read | Get a source template by Id. |
| `sourceTemplates.update` | destructive | Update source template. |
| `sourceTemplates.delete` | destructive | Delete a source template. |
| `sourceTemplates.updateStatus` | destructive | Update status of source template. |
| `sourceTemplates.upgradeSourceTemplate` | destructive | Upgrade source template. |
| `sourceTemplates.getLinkedSourceTemplatesImpact` | read | Preview source template linking changes. |
| `sourceTemplate.getLinkedSourceTemplatesUpdate` | read | Get linked source templates update based on the ot-collector tags user is wants to update. |
| `schemaIdentitiesGrouped.get` | read | Get schema base identities grouped by type and sorted by version. |
| `eventExtractionRules.get` | read | Get all event extraction rules. |
| `eventExtractionRules.create` | destructive | Create event extraction rule. |
| `eventExtractionRules.getQuota` | read | Get event extraction rules quota. |
| `eventExtractionRules.getById` | read | Get an event extraction rule. |
| `eventExtractionRules.update` | destructive | Update an event extraction rule. |
| `eventExtractionRules.delete` | destructive | Delete an event extraction rule. |
| `budgets.get` | read | Get budgets. |
| `budgets.create` | write | Creates a budget definition. |
| `budgets.getByBudgetId` | read | Get budget. |
| `budgets.update` | write | Update budget. |
| `budgets.delete` | destructive | Delete budget. |
| `budgets.getUsages` | read | Get budget usages. |
| `budgets.getUsage` | read | Get budget usage. |
| `pipelines.listDataPipelines` | read | Get a list of all data pipelines. |
| `pipelines.createDataPipeline` | write | Create a new data pipeline. |
| `pipelines.validateDataPipeline` | read | Validate pipeline metadata, processing group nodes, or router nodes. |
| `pipelines.getDataPipeline` | read | Get a data pipeline by ID. |
| `pipelines.updateDataPipeline` | destructive | Update a data pipeline. |
| `pipelines.deleteDataPipeline` | destructive | Delete a data pipeline. |
| `pipelines.reorderDataPipelines` | destructive | Reorder data pipelines. |
| `pipelines.enableDataPipeline` | destructive | Enable a data pipeline. |
| `pipelines.publishDataPipeline` | destructive | Publish a draft pipeline. |
| `pipelines.discardDraftPipeline` | destructive | Discard the draft version of a pipeline. |
| `pipelines.updateMetadata` | write | Update pipeline metadata. |
| `pipelines.sampleTestDataPipeline` | read | Test a data pipeline against sample data. |
| `macros.list` | read | List all macros. |
| `macros.create` | write | Create a new macro. |
| `macros.get` | read | Get a macro. |
| `macros.editMacro` | write | Edit a macro. |
| `macros.delete` | destructive | Delete a macro. |
| `featureSettings.list` | read | Get a list of opt-in/out features. |
| `featureSettings.update` | destructive | Update one or more feature settings. |
| `mutingSchedules.readByIds` | read | Bulk read a mutingschedule or folder. |
| `mutingSchedules.create` | write | Muting schedules create for muting schedules. |
| `mutingSchedules.deleteByIds` | destructive | Muting schedules delete by ids for muting schedules. |
| `mutingSchedules.getLibraryRoot` | read | Get the root mutingSchedules folder. |
| `mutingSchedules.read` | read | Get a mutingschedule or folder. |
| `mutingSchedules.update` | write | Muting schedules update by id for muting schedules. |
