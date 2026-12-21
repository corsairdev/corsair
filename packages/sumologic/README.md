# @corsair-dev/sumologic

Read Sumo Logic monitors, dashboards, partitions, roles and account usage with an access key or delegated OAuth.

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
