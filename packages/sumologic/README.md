# @corsair-dev/sumologic

Manage Sumo Logic monitors, dashboards, content, scheduled views, roles, users and log searches with access keys or OAuth.

Install with `pnpm add corsair @corsair-dev/sumologic zod`.

In Preferences, My Access Keys, create an access ID and key. Enter your deployment code or paste your Sumo Logic service URL. For OAuth, register an authorization code client for the same deployment. On Hub use an access ID and key for deployments outside the configured OAuth region. OAuth defaults to US1.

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

The account status check reads your plan. Select the scopes you want to grant when registering the client. For paginated collections such as scheduledViews.list, pass the response’s next string as token on the following request. The plugin never follows next-page URLs. For OAuth, set the region option when constructing the plugin. It defaults to US1 for OAuth.  Operations with a separate approval path reject the sensitive settings in the basic call. See each operation description for the matching action. The response limit is 256 MiB. File content is inline up to 680,000 bytes. Larger files use a file ID when the host provides storage, or contentOmitted otherwise. An update must supply actual connection headers. The read only shows their names.

[API reference](https://help.sumologic.com/docs/api/about-apis/getting-started/)

| Operation | Risk | Purpose |
| --- | --- | --- |
| `account.status` | read | Get information related to the account's plan, pricing model, expiration and payment status. |
| `apps.get` | read | Gets the app with the given universally unique identifier (UUID). |
| `apps.getAsyncInstallAppStatus` | read | Get the status of an asynchronous app install request for the given job identifier. |
| `apps.getAsyncUninstallAppStatus` | read | Get the status of an asynchronous app uninstall request for the given job identifier. |
| `apps.getAsyncUpgradeAppStatus` | read | Get the status of an asynchronous app upgrade request for the given job identifier. |
| `apps.list` | read | List all apps from the App Catalog. |
| `apps.getDetails` | read | Get details about an app with the given UUID and version. |
| `apps.getNotificationSubscriptionStatus` | read | Get Subscription status for the user for a specific app. |
| `scheduledViews.list` | read | Get a list of all scheduled views in the organization. |
| `scheduledViews.get` | read | Get a scheduled view with the given identifier. |
| `scheduledViews.getQuota` | read | Every customer can use a limited number of scheduled views. |
| `lookupTables.get` | read | Read a lookup table by ID. |
| `lookupTables.requestJobStatus` | read | Retrieve the status of a previously made request. |
| `partitions.list` | read | Get a list of all partitions in the organization. |
| `partitions.get` | read | Get a partition with the given identifier from the organization. |
| `partitions.getQuota` | read | Every customer can use a limited number of partitions. |
| `logsDataForwarding.getRulesAndBuckets` | read | Get a list of all S3 data forwarding rules. |
| `logsDataForwarding.getDataForwardingRule` | read | Get the details of an S3 data forwarding rule by its Partition or Scheduled View identifier. |
| `logSearches.list` | read | List all saved log searches viewable by the user. |
| `logSearches.getLogSearch` | read | Get a saved log search from the content library by identifier. |
| `extractionRules.list` | read | Get a list of all field extraction rules. |
| `extractionRules.get` | read | Get a field extraction rule with the given identifier. |
| `dynamicParsingRules.list` | read | Get a list of all dynamic parsing rules. |
| `dynamicParsingRules.get` | read | Get a dynamic parsing rule with the given identifier. |
| `fields.listCustomFields` | read | Request a list of all the custom fields configured in your account. |
| `fields.getCustomField` | read | Get the details of a custom field. |
| `fields.listDroppedFields` | read | Dropped fields are fields sent to Sumo Logic, but are ignored since they are not defined in your Fields schema. |
| `fields.listBuiltInFields` | read | Built-in fields are created automatically by Sumo Logic for standard configuration purposes. |
| `fields.getBuiltInField` | read | Get the details of a built-in field. |
| `fields.getQuota` | read | Every account has a limited number of fields available. |
| `ingestBudgets.list` | read | Get a list of all ingest budgets. |
| `ingestBudgets.get` | read | Get an ingest budget by the given identifier. |
| `users.list` | read | Get a list of all users in the organization. |
| `users.get` | read | Get a user with the given identifier from the organization. |
| `roles.list` | read | Get a list of all the roles in the organization. |
| `roles.get` | read | Get a role with the given identifier in the organization. |
| `account.getOwner` | read | Returns the user identifier of the account owner. |
| `account.getSubdomain` | read | Get the configured subdomain. |
| `account.getStatusForReport` | read | Get the report download URL and status using Job Id. |
| `account.getUsageForecast` | read | Get usage forecast with respect to last number of days specified. |
| `account.getGranularUsageConfig` | read | Returns the current GUV configuration for the customer including configured tags, dashboard ID, lookup mapping info, and breakdown options. |
| `policies.getShareDashboardsOutsideOrganizationPolicy` | read | Get the Share Dashboards Outside Organization policy. |
| `policies.getDataAccessLevelPolicy` | read | Get the Data Access Level policy. |
| `policies.getUserConcurrentSessionsLimitPolicy` | read | Get the User Concurrent Sessions Limit policy. |
| `policies.getMaxUserSessionTimeoutPolicy` | read | Get the Max User Session Timeout policy. |
| `policies.getDataDeletionPolicy` | read | Get the Data Deletion policy. |
| `policies.getTimestampFormatPolicy` | read | Get the Alert Timestamp Format policy. |
| `policies.getOAuthCimdPolicy` | read | If disabled then authentication with Client ID Metadata Documents (CIMD) is disabled and no new CIMD clients can be created. |
| `healthEvents.listAllHealthEvents` | read | Get a list of all the unresolved health events in your account. |
| `archive.listJobsCountPerSource` | read | Get a list of all Archive Sources with the count and status of ingestion jobs. |
| `dashboards.list` | read | List all dashboards under the Personal folder created by the user or under folders viewable by user. |
| `dashboards.get` | read | Get a dashboard by the given identifier. |
| `dashboards.getAsyncReportGenerationStatus` | read | Get the status of an asynchronous report generation request for the given job identifier. |
| `dashboards.getMigrationStatus` | read | Get the status of an asynchronous Dashboard Migration job for the given job identifier. |
| `dashboards.getMigrationResult` | read | Get the result of an asynchronous Dashboard Migration request for the given job identifier. |
| `dashboards.listReportSchedules` | read | List all dashboard report schedules created by the user. |
| `dashboards.getReportSchedule` | read | Get the schedule of a scheduled dashboard report by the given identifier. |
| `monitors.getUsageInfo` | read | Get the current number and the allowed number of log and metrics monitors. |
| `monitors.getPlaybooks` | read | List all playbooks available to run. |
| `monitors.getPlaybooksDetails` | read | Get the details of the playbooks with the specified identifiers. |
| `slos.getUsageInfo` | read | Get the current number and the allowed number of log and metrics SLOs. |
| `tracing.getTraceQueryStatus` | read | Get a status of a trace query with the given id. |
| `tracing.getTraceQueryResult` | read | Get a list of traces matching a query with the specified id. |
| `tracing.getMetrics` | read | Get a list of available trace metrics that can be used in trace search queries. |
| `tracing.getTraceQueryFieldValues` | read | Get a list of available values for the given trace search query filter field. |
| `tracing.getTrace` | read | Get details of a trace with the given identifier. |
| `tracing.traceExists` | read | Check if the trace with the given identifier exists. |
| `tracing.getSpans` | read | Get a list of spans for the given trace. |
| `tracing.getTraceLightEvents` | read | Gets a list of the events (without their attributes) attached to each span in a given trace. |
| `tracing.getCriticalPath` | read | Get a list of span segments composing the critical path of the trace. |
| `tracing.getCriticalPathServiceBreakdown` | read | Get a critical path breakdown by services of the spans contributing to the critical path of a trace with the given identifier. |
| `tracing.getSpan` | read | Get details of a span with the given identifier. |
| `tracing.getSpanBillingInfo` | read | Get the billing information of the span. |
| `tracing.getSpanQueryStatus` | read | Get a status of a span analytics query with the given id. |
| `tracing.getSpanQueryResult` | read | Get a list of spans matching a query with the specified id. |
| `tracing.getSpanQueryFacets` | read | Get a list of facets of a span analytics query with the specified id. |
| `tracing.getSpanQueryAggregates` | read | Get span aggregation results for an aggregated span analytics query with the specified id. |
| `tracing.getSpanQueryFieldValues` | read | Get a list of available values for the given span analytics query filter field. |
| `tracing.getServiceMap` | read | Run a search request to get a map of services and connections between them. |
| `threatIntel.datastoreGet` | read | Get threat intel indicators DB information, such as storage utilization and indicator counts. |
| `otCollectors.getOtCollector` | read | Get OT Collector by ID. |
| `otCollectors.getOtCollectorsCount` | read | Get total count of OT Collectors for a customer. |
| `otCollectors.getOtCollectorsByNames` | read | provided list of names, get all OT Collectors with metadata. |
| `monitors.getLibraryRoot` | read | Get the root folder in the monitors library. |
| `monitors.getByPath` | read | Read a monitor or folder by its path in the monitors library structure. |
| `monitors.search` | read | Search for a monitor or folder in the monitors library structure. |
| `monitors.read` | read | Get a monitor or folder from the monitors library. |
| `monitors.getFullPath` | read | Get the full path of the monitor or folder in the monitors library. |
| `monitors.readPermissions` | read | List explicit permissions on monitor or folder in the monitors library. |
| `monitors.readPermissionSummariesBySubject` | read | List permission summary meta(s) grouped by subjects on monitor or folder in the monitors library. |
| `slos.getLibraryRoot` | read | Get the root folder in the slos library. |
| `slos.getByPath` | read | Read a slo or folder by its path in the slos library structure. |
| `slos.search` | read | Search for a slo or folder in the slos library structure. |
| `slos.read` | read | Get a slo or folder from the slos library. |
| `slos.getFullPath` | read | Get the full path of the slo or folder in the slos library. |
| `apps.asyncInstallApp` | destructive | Schedule an asynchronous job to install the app with the given UUID and version from the App Catalog. |
| `apps.asyncUninstallApp` | destructive | Schedule an asynchronous job to uninstall app with the given UUID. |
| `apps.asyncUpgradeApp` | destructive | Schedule an asynchronous job to upgrade the app with the given UUID and version from the App Catalog. |
| `apps.subscribeToAppNotification` | write | Subscribe to an app upgrade notification. |
| `apps.unsubscribeFromAppNotification` | destructive | Unsubscribe from an app. |
| `connections.list` | read | Get a list of all connections in the organization. |
| `connections.create` | destructive | Create a new connection in the organization. |
| `connections.getIncidentTemplates` | read | Get incident templates for CloudSOAR connections. |
| `connections.get` | read | Get a connection with the given identifier. |
| `connections.update` | destructive | Replace a connection. Re-enter all header values, since reads mask them as ***. |
| `connections.delete` | destructive | Delete a connection with the given identifier. |
| `scheduledViews.create` | destructive | Creates a new scheduled view in the organization. |
| `scheduledViews.update` | destructive | Update an existing scheduled view. |
| `scheduledViews.pauseScheduledView` | destructive | Pause a scheduled view with the given identifier. |
| `scheduledViews.start` | destructive | Start a scheduled view with the given identifier. |
| `lookupTables.createTable` | write | Create a new lookup table by providing a schema and specifying its configuration. |
| `lookupTables.updateTable` | write | Update the lookup table description, time to live and size limit. Use the row operation to change data. |
| `lookupTables.deleteTable` | destructive | Delete a lookup table completely. |
| `lookupTables.truncateTable` | destructive | Delete all data from a lookup table. |
| `lookupTables.updateTableRow` | destructive | Insert or update a row of a lookup table with the given identifier. |
| `lookupTables.deleteTableRow` | destructive | Delete a row from lookup table by providing the row's primary keys' values. |
| `partitions.create` | destructive | Create a new partition. |
| `partitions.update` | destructive | Update an existing partition in the organization. |
| `partitions.decommissionPartition` | destructive | Decommission a partition with the given identifier from the organization. |
| `partitions.cancelRetentionUpdate` | destructive | Cancel a retention update for a partition. |
| `logSearches.createLogSearch` | write | Save the log search in the content library. Use logSearches.createScheduled for schedule. |
| `logSearches.updateLogSearch` | destructive | Replace the whole saved log search. Saving without its schedule removes the scheduled alert. |
| `logSearches.deleteLogSearch` | destructive | Delete the saved log search from the content library. |
| `fields.create` | write | Adding a field will define it in the Fields schema allowing it to be assigned as metadata to your logs. |
| `fields.delete` | destructive | Deleting a field does not delete historical data assigned with that field. |
| `fields.enable` | destructive | Fields have to be enabled to be assigned to your data. |
| `ingestBudgets.create` | destructive | Create a new ingest budget. |
| `ingestBudgets.update` | destructive | Update an existing ingest budget. |
| `ingestBudgets.delete` | destructive | Delete an ingest budget with the given identifier. |
| `ingestBudgets.resetUsage` | destructive | Reset ingest budget's current usage to 0 before the scheduled reset time. |
| `users.create` | destructive | Create a new user in the organization. |
| `users.update` | destructive | Update an existing user in the organization. |
| `users.delete` | destructive | Delete a user with the given identifier from the organization and transfer their content to the user with the identifier specified in "transferTo". |
| `users.requestChangeEmail` | destructive | An email with an activation link is sent to the user’s new email address. |
| `users.unlockUser` | destructive | Unlock another user's account. |
| `users.resendWelcomeEmail` | destructive | Resend the welcome email to a user. |
| `roles.create` | destructive | Create a new role in the organization. |
| `roles.update` | destructive | Update an existing role in the organization. |
| `roles.delete` | destructive | Delete a role with the given identifier from the organization. |
| `roles.assignToUser` | destructive | Assign a role to a user in the organization. |
| `roles.removeFromUser` | destructive | Remove a role from a user in the organization. |
| `content.createFolder` | write | Creates a new folder under the given parent folder. Set isAdminMode to use administrator access. |
| `content.getFolder` | read | Get a folder with the given identifier. Set isAdminMode to use administrator access. |
| `content.updateFolder` | write | Update an existing folder with the given identifier. Set isAdminMode to use administrator access. |
| `content.getPersonalFolder` | read | Get the personal folder of the current user. |
| `content.getGlobalFolderAsync` | read | Schedule an asynchronous job to get Global View. Set isAdminMode to use administrator access. |
| `content.getGlobalFolderAsyncStatus` | read | Get the status of an asynchronous Global View job for the given job identifier. |
| `content.getGlobalFolderAsyncResult` | read | Get result of a Global View job for the given job identifier. |
| `content.getAdminRecommendedFolderAsync` | read | Schedule an asynchronous job to get the top-level Admin Recommended content items. Set isAdminMode to use administrator access. |
| `content.getAdminRecommendedFolderAsyncStatus` | read | Get the status of an asynchronous Admin Recommended folder job for the given job identifier. |
| `content.getAdminRecommendedFolderAsyncResult` | read | Get result of an Admin Recommended job for the given job identifier. |
| `content.getInstalledAppsFolderAsync` | read | Schedule an asynchronous job to get the top-level Installed Apps content items. Set isAdminMode to use administrator access. |
| `content.getInstalledAppsFolderAsyncStatus` | read | Get the status of an asynchronous Installed Apps folder job for the given job identifier. |
| `content.getInstalledAppsFolderAsyncResult` | read | Get result of an Installed Apps job for the given job identifier. |
| `content.getPermissions` | read | Returns content permissions of a content item with the given identifier. Set isAdminMode to use administrator access. |
| `content.addPermissions` | destructive | Add permissions to a content item with the given identifier. Set isAdminMode to use administrator access. |
| `content.removePermissions` | destructive | Remove permissions from a content item with the given identifier. Set isAdminMode to use administrator access. |
| `content.getItemByPath` | read | Get a content item corresponding to the given path. |
| `content.getPath` | read | Get full path of a content item with the given identifier. |
| `content.beginAsyncExport` | read | Schedule an _asynchronous_ export of content with the given identifier. Set isAdminMode to use administrator access. |
| `content.getAsyncExportStatus` | read | Get the status of an asynchronous content export request for the given job identifier. Set isAdminMode to use administrator access. |
| `content.getAsyncExportResult` | read | Get results from content export job for the given job identifier. Set isAdminMode to use administrator access. |
| `content.beginAsyncImport` | destructive | Schedule an asynchronous import of content inside an existing folder with the given identifier. Set isAdminMode to use administrator access. |
| `content.getAsyncImportStatus` | read | Get the status of a content import job for the given job identifier. Set isAdminMode to use administrator access. |
| `content.getAsyncImportResult` | read | Get the complete summary of content import job for the given job identifier. Set isAdminMode to use administrator access. |
| `content.beginAsyncDelete` | destructive | Start an asynchronous content deletion job with the given identifier. Set isAdminMode to use administrator access. |
| `content.getAsyncDeleteStatus` | read | Get the status of an asynchronous content deletion job request for the given job identifier. Set isAdminMode to use administrator access. |
| `content.beginAsyncCopy` | destructive | Start an asynchronous content copy job with the given identifier to the destination folder. Set isAdminMode to use administrator access. |
| `content.asyncCopyStatus` | read | Get the status of the copy request with the given job identifier. Set isAdminMode to use administrator access. |
| `content.moveItem` | write | Moves an item from its current location to another folder. Set isAdminMode to use administrator access. |
| `account.updateSubdomain` | destructive | Update a subdomain. |
| `account.createSubdomain` | destructive | Create a subdomain. |
| `account.deleteSubdomain` | destructive | Delete the configured subdomain. |
| `account.recoverSubdomains` | destructive | Send an email with the subdomain information for a user with the given email address. |
| `account.exportUsageReport` | read | Export credits usage details as CSV. |
| `account.updateGranularUsageConfig` | destructive | Update the custom tags for GUV attribution. |
| `account.provisionGranularUsageDashboard` | destructive | Rebuilds the dashboard with the specified filter values baked into queries. |
| `policies.getAuditPolicy` | read | Get the Audit policy. |
| `policies.setAuditPolicy` | destructive | Set the Audit policy. |
| `policies.getSearchAuditPolicy` | read | Get the Search Audit policy. |
| `policies.setSearchAuditPolicy` | destructive | Set the Search Audit policy. |
| `policies.setShareDashboardsOutsideOrganizationPolicy` | destructive | Set the Share Dashboards Outside Organization policy. |
| `policies.setDataAccessLevelPolicy` | destructive | Set the Data Access Level policy. |
| `policies.setUserConcurrentSessionsLimitPolicy` | destructive | Set the User Concurrent Sessions Limit policy. |
| `policies.setMaxUserSessionTimeoutPolicy` | destructive | Set the Max User Session Timeout policy. |
| `policies.setDataDeletionPolicy` | destructive | Set the Data Deletion policy. |
| `policies.setTimestampFormatPolicy` | destructive | Set the Alert Timestamp Format policy. |
| `healthEvents.listAllHealthEventsForResources` | read | Health events for specific resources. |
| `logSearches.getLogSearchEstimatedUsage` | read | Gets the estimated volume of data that would be scanned for a given log search in the Infrequent data tier. |
| `logSearches.getLogSearchEstimatedUsageByTier` | read | Gets the estimated volume of data that would be scanned for a given log search per data tier. |
| `logSearches.getLogSearchEstimatedUsageByMeteringType` | read | Gets the estimated volume of data, per metering type, that would be scanned for running a given log search for a given timerange. |
| `logSearches.estimatedUsageByView` | read | Gets the estimated volume of data, per view, that would be scanned for running a given log search for a given timerange. |
| `dashboards.create` | write | Creates a new dashboard. Use dashboards.createWithRefresh for refreshInterval. |
| `dashboards.update` | destructive | Update a dashboard by the given identifier. Use dashboards.updateWithRefresh for refreshInterval. |
| `dashboards.delete` | destructive | Delete a dashboard by the given identifier. |
| `dashboards.generateDashboardReport` | read | Schedule an asynchronous job to generate a report from a template. |
| `dashboards.getAsyncReportGenerationResult` | read | Get the result of an asynchronous report generation request for the given job identifier. Returns a file. |
| `dashboards.migrateReport` | destructive | Schedule an asynchronous job to migrate a list of legacy Dashboards to Dashboard(New). |
| `dashboards.previewMigrateReport` | read | Preview of Migrating Legacy Dashboards to Dashboards(New). |
| `dashboards.createScheduleReport` | destructive | Schedule dashboard report to send at a specific date and time. |
| `dashboards.updateReportSchedule` | destructive | Update the schedule of a scheduled dashboard report by the given identifier. |
| `dashboards.deleteReportSchedule` | destructive | Delete the schedule of a scheduled dashboard report by the given identifier. |
| `metricsSearches.list` | read | List all metrics search pages under the Personal folder created by the user or under folders viewable by user. |
| `metricsSearches.create` | write | Creates a new metrics search page. |
| `metricsSearches.get` | read | Get a metrics search page by the given identifier. |
| `metricsSearches.update` | destructive | Replace the metrics search. Settings you omit, including the description and visual settings, may be lost. |
| `metricsSearches.delete` | destructive | Delete metrics search page by the given identifier. |
| `slos.sli` | read | Bulk fetch SLI values, error budget remaining and SLI computation status for the current compliance period. |
| `parsers.search` | read | Search for a folder or parser in the cloud SIEM parsers library structure. |
| `metricsQueries.runMetricsQueries` | read | Execute multiple metrics queries. |
| `tracing.createTraceQuery` | read | Execute a trace search query and get the id to fetch its status and results. |
| `tracing.cancelTraceQuery` | destructive | Cancel a currently processed trace search query with the given id. |
| `tracing.getTraceQueryFields` | read | Get a list of available fields which can be used in trace search queries. |
| `tracing.createSpanQuery` | read | Execute a span analytics query and get the id to fetch its status and results. |
| `tracing.cancelSpanQuery` | destructive | Cancel a currently processed span search query with the given id. |
| `tracing.pauseSpanQuery` | write | Pause a currently processed span search query with the given id. |
| `tracing.resumeSpanQuery` | write | Resume a previously paused span search query with the given id. |
| `tracing.getSpanQueryFields` | read | Get a list of available fields which can be used in span analytics queries. |
| `pipelines.listDataPipelineMetrics` | read | Returns summary and per-pipeline volume metrics for your organization, including disabled and unpublished pipelines, in execution order. |
| `multiAccountManagement.getContentSyncJobDetails` | read | Get Content Sync Job Id of last triggered job. |
| `multiAccountManagement.contentSync` | destructive | Sync Content and Configuration across Organization. |
| `multiAccountManagement.contentSyncStatus` | read | Get Status of Content Sync Job. |
| `multiAccountManagement.contentSyncRetry` | destructive | Retry Content Sync Job by ID to re-execute job. |
| `multiAccountManagement.contentSyncCancel` | destructive | Cancel In Progress Sync Job by ID. |
| `multiAccountManagement.contentSyncResult` | read | Get Result Of Content Sync Job by ID. |
| `multiAccountManagement.contentSyncJobInfo` | read | Information Of Content Sync Job by ID. |
| `search.createJob` | read | Create a new search job. |
| `search.getJobSchemaFields` | read | Parse a search query and return the fields it produces, without running the search. |
| `search.getJobStatus` | read | Use the search job identifier to obtain the current status of a search job. |
| `search.deleteJob` | destructive | Use the search job identifier to delete the search job. |
| `search.putJobInBackground` | write | Use the search job identifier to put the search job in the background (pin it), optionally naming it. |
| `search.renameJob` | write | Use the search job identifier to rename the search job. |
| `search.getJobPaginatedMessages` | read | Use the search job identifier to obtain the paginated messages from an offset. |
| `search.getJobPaginatedRecords` | read | Use the search job identifier to obtain the aggregated records from an offset. |
| `monitors.readByIds` | read | Bulk read a monitor or folder by the given identifiers from the monitors library. |
| `monitors.create` | destructive | Create a monitor or folder in the monitors library. |
| `monitors.deleteByIds` | destructive | Bulk delete a monitor or folder by the given identifiers in the monitors library. |
| `monitors.update` | destructive | Update a monitor or folder in the monitors library. |
| `monitors.delete` | destructive | Delete a monitor or folder from the monitors library. |
| `monitors.move` | write | Move a monitor or folder to a different location in the monitors library. |
| `monitors.copy` | destructive | Copy a monitor or folder in the monitors library. |
| `monitors.exportItem` | read | Export a monitor or folder. |
| `monitors.importItem` | destructive | Import a monitor or folder. |
| `monitors.setPermissions` | destructive | Set permissions on monitor or folder in the monitors library. |
| `monitors.revokePermissions` | destructive | Revoke all permissions on monitor or folder in the monitors library. |
| `slos.readByIds` | read | Bulk read a slo or folder by the given identifiers from the slos library. |
| `slos.create` | destructive | Create a slo or folder in the slos library. |
| `slos.deleteByIds` | destructive | Bulk delete a slo or folder by the given identifiers in the slos library. |
| `slos.update` | destructive | Update a slo or folder in the slos library. |
| `slos.delete` | destructive | Delete a slo or folder from the slos library. |
| `slos.move` | write | Move a slo or folder to a different location in the slos library. |
| `slos.copy` | destructive | Copy a slo or folder in the slos library. |
| `slos.exportItem` | read | Export a slo or folder. |
| `slos.importItem` | destructive | Import a slo or folder. |
| `mutingSchedules.search` | read | Search for a mutingschedule or folder in the mutingSchedules library structure. |
| `logsDataForwarding.getDataForwardingBuckets` | read | Get a list of all Amazon S3 data forwarding destinations. |
| `logsDataForwarding.createDataForwardingBucket` | destructive | Create a new Amazon S3 data forwarding destination. |
| `logsDataForwarding.getDataForwardingDestination` | read | Get an S3 data forwarding destination by the given identifier. |
| `logsDataForwarding.updateDataForwardingBucket` | destructive | Update an S3 data forwarding destination by the given identifier. |
| `logsDataForwarding.deleteDataForwardingBucket` | destructive | Delete an existing Amazon S3 data forwarding destination with the given identifier. |
| `logsDataForwarding.createDataForwardingRule` | destructive | Create a data forwarding rule to send data from a Partition or Scheduled View to an S3 bucket. |
| `logsDataForwarding.updateDataForwardingRule` | destructive | Update an S3 data forwarding rule by its Partition or Scheduled View identifier. |
| `logsDataForwarding.deleteDataForwardingRule` | destructive | Delete an S3 data forwarding rule by its Partition or Scheduled View identifier. |
| `dataDeletionRules.listDeletionRules` | read | Get a list of data deletion rules in the organization. |
| `dataDeletionRules.create` | destructive | Create a new data deletion rule to delete logs. |
| `dataDeletionRules.get` | read | Get Data Deletion Rule information for the given Id with updated fields. |
| `dataDeletionRules.cancel` | destructive | Cancel the data Deletion Rule with the given Id. |
| `dataDeletionRules.delete` | destructive | Delete the data Deletion Rule with the given Id. |
| `dataMaskingRules.list` | read | Get a list of all data masking rules for the current organization. |
| `dataMaskingRules.create` | destructive | Create a new data masking rule. |
| `dataMaskingRules.get` | read | Get a data masking rule with the given identifier. |
| `dataMaskingRules.update` | destructive | Update an existing data masking rule. |
| `dataMaskingRules.delete` | destructive | Delete a data masking rule with the given identifier. |
| `dataMaskingRules.evaluateDataMaskingPattern` | read | Evaluate a regex pattern against input text. |
| `extractionRules.create` | destructive | Create a new field extraction rule. |
| `extractionRules.update` | destructive | Update an existing field extraction rule. |
| `extractionRules.delete` | destructive | Delete a field extraction rule with the given identifier. |
| `dynamicParsingRules.create` | destructive | Create a new dynamic parsing rule. |
| `dynamicParsingRules.update` | destructive | Update an existing dynamic parsing rule. |
| `dynamicParsingRules.delete` | destructive | Delete a dynamic parsing rule with the given identifier. |
| `transformationRules.get` | read | Get a list of transformation rules in the organization. |
| `transformationRules.createRule` | destructive | Create a new transformation rule. |
| `transformationRules.getById` | read | Get a transformation rule with the given identifier. |
| `transformationRules.update` | destructive | Update an existing transformation rule. |
| `transformationRules.deleteRule` | destructive | Delete a transformation rule with the given identifier. |
| `plan.getPendingUpdateRequest` | read | Get the pending plan update request which will be applicable from next billing cycle. |
| `plan.deletePendingUpdateRequest` | destructive | Delete the pending plan update request which would be applicable from next billing cycle. |
| `organizations.getChildUsages` | read | Get usages for child orgs. |
| `serviceAllowlist.listAllowlistedCidrs` | read | Get a list of all allowlisted CIDR notations and/or IP addresses for the organization. |
| `serviceAllowlist.addAllowlistedCidrs` | destructive | Add CIDR notations and/or IP addresses to the allowlist of the organization if not already there. |
| `serviceAllowlist.deleteAllowlistedCidrs` | destructive | Remove allowlisted CIDR notations and/or IP addresses from the organization. |
| `serviceAllowlist.enableAllowlisting` | destructive | Enable service allowlisting functionality for the organization. |
| `serviceAllowlist.getAllowlistingStatus` | read | Get the status of the service allowlisting functionality for login/API authentication or content sharing for the organization. |
| `archive.listJobsBySourceId` | read | Get a list of all the ingestion jobs created on an Archive Source. |
| `archive.createJob` | destructive | Create an ingestion job to pull data from your S3 bucket. |
| `archive.deleteJob` | destructive | Delete an ingestion job with the given identifier from the organization. |
| `dataarchiving.getDataArchivingDestinations` | read | Get a list of all data archiving destinations configured for installed collectors. |
| `dataarchiving.createDataArchivingDestination` | destructive | Create a new data archiving destination. |
| `dataarchiving.getDataArchivingDestination` | read | Get a data archiving destination by the given identifier. |
| `dataarchiving.updateDataArchivingDestination` | destructive | Update a data archiving destination by the given identifier. |
| `dataarchiving.deleteDataArchivingDestination` | destructive | Delete an existing data archiving destination with the given identifier. |
| `parsers.getLibraryRoot` | read | Get the root folder in the library. |
| `parsers.readByIds` | read | Bulk read folders and parsers by the given identifiers from the library. |
| `parsers.create` | destructive | Create a folder or parser. |
| `parsers.deleteByIds` | destructive | Bulk delete folders and parsers by the given identifiers from the library. |
| `parsers.read` | read | Read a folder or parser. |
| `parsers.update` | destructive | Update a folder or parser. |
| `parsers.delete` | destructive | Delete a folder or parser. |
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
| `serviceAccounts.list` | read | Get a list of all service accounts in the organization. |
| `serviceAccounts.create` | destructive | Create a new service account in the organization. |
| `serviceAccounts.get` | read | Get a service account with the given identifier from the organization. |
| `serviceAccounts.update` | destructive | Update an existing service account in the organization. |
| `serviceAccounts.delete` | destructive | Delete a service account with the given identifier from the organization and transfer its content to a user or a service account with the identifier specified in "transferTo". |
| `scim.listScimUsers` | read | Retrieves a list of users in the SCIM system, with optional pagination. |
| `scim.createScimUser` | destructive | Creates a new user in the SCIM system. |
| `scim.getScimUser` | read | Fetches the details of a SCIM user by their unique identifier. |
| `scim.deleteScimUser` | destructive | Deletes a SCIM user by their unique identifier. |
| `scim.patchScimUser` | destructive | Updates specific attributes of an existing user in the SCIM system. |
| `threatIntel.removeDatastore` | destructive | Removes the entire database and all indicators associated with this tenant. |
| `threatIntel.uploadNormalizedIndicators` | destructive | Uploads a list indicators in a Sumo normalized format. |
| `threatIntel.uploadStixIndicators` | destructive | Uploads a list indicators in in a STIX 2.x json format. |
| `threatIntel.removeIndicators` | destructive | Removes indicators by specifying a list of indicator IDs. |
| `threatIntel.dataSourcePropertiesUpdate` | destructive | Updates source properties. |
| `threatIndicators.listIndicators` | read | Paginated listing of threat indicators (IOCs) ingested from custom, tenant-configured sources. |
| `threatIndicators.bulkDeleteIndicators` | destructive | Deletes the indicators with the provided IDs, up to a limit of 100 per call. |
| `threatIndicators.getIndicatorTypes` | read | Get the number of distinct indicator types and the distinct set of indicator types stored for the tenant. |
| `threatIndicators.getIndicator` | read | Returns the threat indicator with the given id. |
| `threatIndicators.updateIndicator` | destructive | Overrides the confidence and/or the expiration of the indicator with the provided id (Requires ManageThreatIntelDataStore otherwise 403). |
| `threatIndicators.deleteIndicator` | destructive | Deletes the indicator with provided ID. |
| `otCollectors.getPaginatedOtCollectors` | read | Given different filter, search and sort conditions, get list of otCollectors. |
| `otCollectors.deleteOtCollector` | destructive | Delete an OT Collector with the given identifier. |
| `otCollectors.deleteOfflineOtCollectors` | destructive | Delete all offline OT Collectors for a given customer. |
| `sourceTemplates.get` | read | Get a list of all source templates. |
| `sourceTemplates.create` | destructive | Create source template. |
| `sourceTemplates.getById` | read | Get a source template with the given identifier. |
| `sourceTemplates.update` | destructive | Update a source template with the given identifier. |
| `sourceTemplates.delete` | destructive | Delete a source template with the given identifier. |
| `sourceTemplates.updateStatus` | destructive | Update the status (enable or disable) of a source template. |
| `sourceTemplates.upgradeSourceTemplate` | destructive | Upgrade a source template with the given identifier. |
| `sourceTemplates.getLinkedSourceTemplatesImpact` | read | Given the set of tags user wants to update, display the list of source templates that will be linked/unlinked to the otCollector. |
| `sourceTemplate.getLinkedSourceTemplatesUpdate` | read | Given the set of tags user wants to update, display the list of source templates that will be linked/unlinked to the otCollector. |
| `schemaIdentitiesGrouped.get` | read | Get a summary of all available schema bases grouped by type and their versions sorted by latest. |
| `eventExtractionRules.get` | read | Get all event extraction rules. |
| `eventExtractionRules.create` | destructive | Create event extraction rule. |
| `eventExtractionRules.getQuota` | read | Every customer can use a limited number of Event Extraction Rules. |
| `eventExtractionRules.getById` | read | Get an event extraction rule. |
| `eventExtractionRules.update` | destructive | Update an event extraction rule. |
| `eventExtractionRules.delete` | destructive | Delete an event extraction rule. |
| `budgets.get` | read | Get budgets. |
| `budgets.create` | destructive | Create a budget definition. |
| `budgets.getByBudgetId` | read | Get budget. |
| `budgets.update` | destructive | Update budget. |
| `budgets.delete` | destructive | Delete budget. |
| `budgets.getUsages` | read | Get budget usages. |
| `budgets.getUsage` | read | Get budget usage. |
| `pipelines.listDataPipelines` | read | Returns all data pipelines for the customer, ordered by their execution order. |
| `pipelines.createDataPipeline` | write | Create a new data pipeline with the specified processor groups. |
| `pipelines.validateDataPipeline` | read | Validates pipeline metadata (name uniqueness, route expression), processing group nodes (filter expression, processors), and/or router nodes (route condition expressions, route structure) without persisting anything. |
| `pipelines.getDataPipeline` | read | Returns the full details of a data pipeline, including all processor groups and processors. |
| `pipelines.updateDataPipeline` | destructive | Updates an existing data pipeline. |
| `pipelines.deleteDataPipeline` | destructive | Deletes an existing data pipeline. |
| `pipelines.reorderDataPipelines` | destructive | Sets the execution order of all data pipelines by providing the complete final ordered list. |
| `pipelines.enableDataPipeline` | destructive | Enables an existing data pipeline so it actively processes log messages. |
| `pipelines.publishDataPipeline` | destructive | Promotes the current draft version of a pipeline to published status. |
| `pipelines.discardDraftPipeline` | destructive | If the pipeline has never been published (draft-only), the entire pipeline is deleted and remaining pipelines are reordered. |
| `pipelines.updateMetadata` | destructive | Updates the name and/or description of a pipeline regardless of its state (draft, published, or published_with_draft). |
| `pipelines.sampleTestDataPipeline` | read | Executes sample data through a pipeline configuration (draft or published) and returns per-processing-group and per-processor transformation results. |
| `macros.list` | read | List all viewable macros for the customer. |
| `macros.create` | write | Creates a new macro. |
| `macros.get` | read | Get a macro by the given identifier. |
| `macros.editMacro` | destructive | Replace the macro definition. Omitted settings, including arguments and their validation rules, may be lost. |
| `macros.delete` | destructive | Delete a macro by id. |
| `featureSettings.list` | read | Get a list of opt-in/out features for the organization. |
| `featureSettings.update` | destructive | Update feature settings for the organization. |
| `mutingSchedules.readByIds` | read | Bulk read a mutingschedule or folder by the given identifiers from the mutingSchedules library. |
| `mutingSchedules.create` | write | Create a mutingschedule or folder in the mutingSchedules library. |
| `mutingSchedules.deleteByIds` | destructive | Bulk delete a mutingschedule or folder by the given identifiers in the mutingSchedules library. |
| `mutingSchedules.getLibraryRoot` | read | Get the root folder in the mutingSchedules library. |
| `mutingSchedules.read` | read | Get a mutingschedule or folder from the mutingSchedules library. |
| `mutingSchedules.update` | destructive | Update a mutingschedule or folder in the mutingSchedules library. |
| `logSearches.createScheduled` | destructive | Save the log search in the content library. Can change schedule. |
| `logSearches.updateScheduled` | destructive | Update the saved log search with the specified identifier. Can change schedule. |
| `dashboards.createWithRefresh` | destructive | Creates a new dashboard. Can change refreshInterval. |
| `dashboards.updateWithRefresh` | destructive | Update a dashboard by the given identifier. Can change refreshInterval. |
| `scheduledViews.disableScheduledView` | destructive | Disable a scheduled view. |
| `fields.disableField` | destructive | Disable a custom field. |
| `users.disableMfa` | destructive | Disable MFA for user. |
| `saml.getIdentityProviders` | read | Get a list of SAML configurations. |
| `saml.createIdentityProvider` | destructive | Create a new SAML configuration. |
| `saml.updateIdentityProvider` | destructive | Update a SAML configuration. |
| `saml.deleteIdentityProvider` | destructive | Delete a SAML configuration. |
| `saml.getAllowlistedUsers` | read | Get list of allowlisted users. |
| `saml.createAllowlistedUser` | destructive | Allowlist a user. |
| `saml.deleteAllowlistedUser` | destructive | Remove an allowlisted user. |
| `saml.enableSamlLockdown` | destructive | Require SAML for sign-in. |
| `saml.disableSamlLockdown` | destructive | Disable SAML lockdown. |
| `saml.getSamlMetadata` | read | Get SAML configuration metadata XML. |
| `serviceAllowlist.disableAllowlisting` | destructive | Disable service allowlisting. |
| `policies.getAccessKeysLifetimePolicy` | read | Get access key lifetime policy. |
| `policies.setAccessKeysLifetimePolicy` | destructive | Set access keys lifetime policy. |
| `policies.setOAuthCimdPolicy` | destructive | Set OAuth policy for Client ID Metadata Documents (CIMD) authentication. |
| `monitors.disableMonitorByIds` | destructive | Disable monitors. |
| `passwordPolicy.getPasswordPolicy` | read | Get the current password policy. |
| `passwordPolicy.setPasswordPolicy` | destructive | Update password policy. |
| `oauth.listOAuthScopes` | read | Get all scopes. |
| `pipelines.disableDataPipeline` | destructive | Disable a data pipeline. |
| `mutingSchedules.delete` | destructive | Delete a mutingschedule or folder. |
| `mutingSchedules.getFullPath` | read | Get the path of a mutingschedule or folder. |
| `mutingSchedules.copy` | destructive | Copy a mutingschedule or folder. |
| `mutingSchedules.exportItem` | read | Export a mutingschedule or folder. |
| `mutingSchedules.importItem` | destructive | Import a mutingschedule or folder. |
