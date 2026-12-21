import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SumoLogicContext } from '../index';
import { routes } from './routes';
import {
	sumologicEndpointInputSchemas as inputs,
	sumologicEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SumoLogicContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid SumoLogic ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty SumoLogic ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	account: {
		status: operation('account.status'),
		getAccountOwner: operation('account.getAccountOwner'),
		getSubdomain: operation('account.getSubdomain'),
		getStatusForReport: operation('account.getStatusForReport'),
		getUsageForecast: operation('account.getUsageForecast'),
		getGranularUsageConfig: operation('account.getGranularUsageConfig'),
		updateSubdomain: operation('account.updateSubdomain'),
		createSubdomain: operation('account.createSubdomain'),
		deleteSubdomain: operation('account.deleteSubdomain'),
		recoverSubdomains: operation('account.recoverSubdomains'),
		exportUsageReport: operation('account.exportUsageReport'),
		updateGranularUsageConfig: operation('account.updateGranularUsageConfig'),
		provisionGranularUsageDashboard: operation(
			'account.provisionGranularUsageDashboard',
		),
	},
	apps: {
		listApps: operation('apps.listApps'),
		getApp: operation('apps.getApp'),
		getAsyncInstallStatus: operation('apps.getAsyncInstallStatus'),
		getAsyncInstallAppStatus: operation('apps.getAsyncInstallAppStatus'),
		getAsyncUninstallAppStatus: operation('apps.getAsyncUninstallAppStatus'),
		getAsyncUpgradeAppStatus: operation('apps.getAsyncUpgradeAppStatus'),
		listAppsV2: operation('apps.listAppsV2'),
		getAppDetails: operation('apps.getAppDetails'),
		getAppNotificationSubscriptionStatus: operation(
			'apps.getAppNotificationSubscriptionStatus',
		),
		installApp: operation('apps.installApp'),
		asyncInstallApp: operation('apps.asyncInstallApp'),
		asyncUninstallApp: operation('apps.asyncUninstallApp'),
		asyncUpgradeApp: operation('apps.asyncUpgradeApp'),
		subscribeToAppNotification: operation('apps.subscribeToAppNotification'),
		unsubscribeFromAppNotification: operation(
			'apps.unsubscribeFromAppNotification',
		),
	},
	scheduledViews: {
		listScheduledViews: operation('scheduledViews.listScheduledViews'),
		getScheduledView: operation('scheduledViews.getScheduledView'),
		getScheduledViewsQuota: operation('scheduledViews.getScheduledViewsQuota'),
		createScheduledView: operation('scheduledViews.createScheduledView'),
		updateScheduledView: operation('scheduledViews.updateScheduledView'),
		pauseScheduledView: operation('scheduledViews.pauseScheduledView'),
		startScheduledView: operation('scheduledViews.startScheduledView'),
	},
	lookupTables: {
		lookupTableById: operation('lookupTables.lookupTableById'),
		requestJobStatus: operation('lookupTables.requestJobStatus'),
		createTable: operation('lookupTables.createTable'),
		updateTable: operation('lookupTables.updateTable'),
		deleteTable: operation('lookupTables.deleteTable'),
		truncateTable: operation('lookupTables.truncateTable'),
		updateTableRow: operation('lookupTables.updateTableRow'),
		deleteTableRow: operation('lookupTables.deleteTableRow'),
	},
	partitions: {
		listPartitions: operation('partitions.listPartitions'),
		getPartition: operation('partitions.getPartition'),
		getPartitionsQuota: operation('partitions.getPartitionsQuota'),
		createPartition: operation('partitions.createPartition'),
		updatePartition: operation('partitions.updatePartition'),
		decommissionPartition: operation('partitions.decommissionPartition'),
		cancelRetentionUpdate: operation('partitions.cancelRetentionUpdate'),
	},
	logsDataForwarding: {
		getRulesAndBuckets: operation('logsDataForwarding.getRulesAndBuckets'),
		getDataForwardingRule: operation(
			'logsDataForwarding.getDataForwardingRule',
		),
		getDataForwardingBuckets: operation(
			'logsDataForwarding.getDataForwardingBuckets',
		),
		createDataForwardingBucket: operation(
			'logsDataForwarding.createDataForwardingBucket',
		),
		getDataForwardingDestination: operation(
			'logsDataForwarding.getDataForwardingDestination',
		),
		updateDataForwardingBucket: operation(
			'logsDataForwarding.updateDataForwardingBucket',
		),
		deleteDataForwardingBucket: operation(
			'logsDataForwarding.deleteDataForwardingBucket',
		),
		createDataForwardingRule: operation(
			'logsDataForwarding.createDataForwardingRule',
		),
		updateDataForwardingRule: operation(
			'logsDataForwarding.updateDataForwardingRule',
		),
		deleteDataForwardingRule: operation(
			'logsDataForwarding.deleteDataForwardingRule',
		),
	},
	logSearches: {
		listLogSearches: operation('logSearches.listLogSearches'),
		getLogSearch: operation('logSearches.getLogSearch'),
		createLogSearch: operation('logSearches.createLogSearch'),
		updateLogSearch: operation('logSearches.updateLogSearch'),
		deleteLogSearch: operation('logSearches.deleteLogSearch'),
		getLogSearchEstimatedUsage: operation(
			'logSearches.getLogSearchEstimatedUsage',
		),
		getLogSearchEstimatedUsageByTier: operation(
			'logSearches.getLogSearchEstimatedUsageByTier',
		),
		getLogSearchEstimatedUsageByMeteringType: operation(
			'logSearches.getLogSearchEstimatedUsageByMeteringType',
		),
		logSearchesEstimatedUsageByView: operation(
			'logSearches.logSearchesEstimatedUsageByView',
		),
	},
	extractionRules: {
		listExtractionRules: operation('extractionRules.listExtractionRules'),
		getExtractionRule: operation('extractionRules.getExtractionRule'),
		createExtractionRule: operation('extractionRules.createExtractionRule'),
		updateExtractionRule: operation('extractionRules.updateExtractionRule'),
		deleteExtractionRule: operation('extractionRules.deleteExtractionRule'),
	},
	dynamicParsingRules: {
		listDynamicParsingRules: operation(
			'dynamicParsingRules.listDynamicParsingRules',
		),
		getDynamicParsingRule: operation(
			'dynamicParsingRules.getDynamicParsingRule',
		),
		createDynamicParsingRule: operation(
			'dynamicParsingRules.createDynamicParsingRule',
		),
		updateDynamicParsingRule: operation(
			'dynamicParsingRules.updateDynamicParsingRule',
		),
		deleteDynamicParsingRule: operation(
			'dynamicParsingRules.deleteDynamicParsingRule',
		),
	},
	fields: {
		listCustomFields: operation('fields.listCustomFields'),
		getCustomField: operation('fields.getCustomField'),
		listDroppedFields: operation('fields.listDroppedFields'),
		listBuiltInFields: operation('fields.listBuiltInFields'),
		getBuiltInField: operation('fields.getBuiltInField'),
		getFieldQuota: operation('fields.getFieldQuota'),
		createField: operation('fields.createField'),
		deleteField: operation('fields.deleteField'),
		enableField: operation('fields.enableField'),
	},
	ingestBudgets: {
		listIngestBudgetsV2: operation('ingestBudgets.listIngestBudgetsV2'),
		getIngestBudgetV2: operation('ingestBudgets.getIngestBudgetV2'),
		createIngestBudgetV2: operation('ingestBudgets.createIngestBudgetV2'),
		updateIngestBudgetV2: operation('ingestBudgets.updateIngestBudgetV2'),
		deleteIngestBudgetV2: operation('ingestBudgets.deleteIngestBudgetV2'),
		resetUsageV2: operation('ingestBudgets.resetUsageV2'),
	},
	users: {
		listUsers: operation('users.listUsers'),
		getUser: operation('users.getUser'),
		createUser: operation('users.createUser'),
		updateUser: operation('users.updateUser'),
		deleteUser: operation('users.deleteUser'),
		requestChangeEmail: operation('users.requestChangeEmail'),
		unlockUser: operation('users.unlockUser'),
		resendWelcomeEmail: operation('users.resendWelcomeEmail'),
	},
	roles: {
		listRoles: operation('roles.listRoles'),
		getRole: operation('roles.getRole'),
		listRolesV2: operation('roles.listRolesV2'),
		getRoleV2: operation('roles.getRoleV2'),
		createRole: operation('roles.createRole'),
		updateRole: operation('roles.updateRole'),
		deleteRole: operation('roles.deleteRole'),
		assignRoleToUser: operation('roles.assignRoleToUser'),
		removeRoleFromUser: operation('roles.removeRoleFromUser'),
		createRoleV2: operation('roles.createRoleV2'),
		updateRoleV2: operation('roles.updateRoleV2'),
		deleteRoleV2: operation('roles.deleteRoleV2'),
		assignRoleToUserV2: operation('roles.assignRoleToUserV2'),
		removeRoleFromUserV2: operation('roles.removeRoleFromUserV2'),
	},
	policies: {
		getShareDashboardsOutsideOrganizationPolicy: operation(
			'policies.getShareDashboardsOutsideOrganizationPolicy',
		),
		getDataAccessLevelPolicy: operation('policies.getDataAccessLevelPolicy'),
		getUserConcurrentSessionsLimitPolicy: operation(
			'policies.getUserConcurrentSessionsLimitPolicy',
		),
		getMaxUserSessionTimeoutPolicy: operation(
			'policies.getMaxUserSessionTimeoutPolicy',
		),
		getDataDeletionPolicy: operation('policies.getDataDeletionPolicy'),
		getTimestampFormatPolicy: operation('policies.getTimestampFormatPolicy'),
		getOAuthCimdPolicy: operation('policies.getOAuthCimdPolicy'),
		getAuditPolicy: operation('policies.getAuditPolicy'),
		setAuditPolicy: operation('policies.setAuditPolicy'),
		getSearchAuditPolicy: operation('policies.getSearchAuditPolicy'),
		setSearchAuditPolicy: operation('policies.setSearchAuditPolicy'),
		setShareDashboardsOutsideOrganizationPolicy: operation(
			'policies.setShareDashboardsOutsideOrganizationPolicy',
		),
		setDataAccessLevelPolicy: operation('policies.setDataAccessLevelPolicy'),
		setUserConcurrentSessionsLimitPolicy: operation(
			'policies.setUserConcurrentSessionsLimitPolicy',
		),
		setMaxUserSessionTimeoutPolicy: operation(
			'policies.setMaxUserSessionTimeoutPolicy',
		),
		setDataDeletionPolicy: operation('policies.setDataDeletionPolicy'),
		setTimestampFormatPolicy: operation('policies.setTimestampFormatPolicy'),
	},
	healthEvents: {
		listAllHealthEvents: operation('healthEvents.listAllHealthEvents'),
		listAllHealthEventsForResources: operation(
			'healthEvents.listAllHealthEventsForResources',
		),
	},
	archive: {
		listArchiveJobsCountPerSource: operation(
			'archive.listArchiveJobsCountPerSource',
		),
		listArchiveJobsBySourceId: operation('archive.listArchiveJobsBySourceId'),
		createArchiveJob: operation('archive.createArchiveJob'),
		deleteArchiveJob: operation('archive.deleteArchiveJob'),
	},
	dashboards: {
		listDashboards: operation('dashboards.listDashboards'),
		getDashboard: operation('dashboards.getDashboard'),
		getAsyncReportGenerationStatus: operation(
			'dashboards.getAsyncReportGenerationStatus',
		),
		getDashboardMigrationStatus: operation(
			'dashboards.getDashboardMigrationStatus',
		),
		getDashboardMigrationResult: operation(
			'dashboards.getDashboardMigrationResult',
		),
		listReportSchedules: operation('dashboards.listReportSchedules'),
		getReportSchedule: operation('dashboards.getReportSchedule'),
		createDashboard: operation('dashboards.createDashboard'),
		updateDashboard: operation('dashboards.updateDashboard'),
		deleteDashboard: operation('dashboards.deleteDashboard'),
		generateDashboardReport: operation('dashboards.generateDashboardReport'),
		getAsyncReportGenerationResult: operation(
			'dashboards.getAsyncReportGenerationResult',
		),
		migrateReportToDashboard: operation('dashboards.migrateReportToDashboard'),
		previewMigrateReportToDashboard: operation(
			'dashboards.previewMigrateReportToDashboard',
		),
		createScheduleReport: operation('dashboards.createScheduleReport'),
		updateReportSchedule: operation('dashboards.updateReportSchedule'),
		deleteReportSchedule: operation('dashboards.deleteReportSchedule'),
	},
	monitors: {
		getMonitorUsageInfo: operation('monitors.getMonitorUsageInfo'),
		getMonitorPlaybooks: operation('monitors.getMonitorPlaybooks'),
		getPlaybooksDetails: operation('monitors.getPlaybooksDetails'),
		getMonitorsLibraryRoot: operation('monitors.getMonitorsLibraryRoot'),
		monitorsGetByPath: operation('monitors.monitorsGetByPath'),
		monitorsSearch: operation('monitors.monitorsSearch'),
		monitorsReadById: operation('monitors.monitorsReadById'),
		getMonitorsFullPath: operation('monitors.getMonitorsFullPath'),
		monitorsReadPermissionsById: operation(
			'monitors.monitorsReadPermissionsById',
		),
		monitorsReadPermissionSummariesByIdGroupBySubjects: operation(
			'monitors.monitorsReadPermissionSummariesByIdGroupBySubjects',
		),
		monitorsReadByIds: operation('monitors.monitorsReadByIds'),
		monitorsCreate: operation('monitors.monitorsCreate'),
		monitorsDeleteByIds: operation('monitors.monitorsDeleteByIds'),
		monitorsUpdateById: operation('monitors.monitorsUpdateById'),
		monitorsDeleteById: operation('monitors.monitorsDeleteById'),
		monitorsMove: operation('monitors.monitorsMove'),
		monitorsCopy: operation('monitors.monitorsCopy'),
		monitorsExportItem: operation('monitors.monitorsExportItem'),
		monitorsImportItem: operation('monitors.monitorsImportItem'),
		monitorsSetPermissions: operation('monitors.monitorsSetPermissions'),
		monitorsRevokePermissions: operation('monitors.monitorsRevokePermissions'),
	},
	slos: {
		getSloUsageInfo: operation('slos.getSloUsageInfo'),
		getSlosLibraryRoot: operation('slos.getSlosLibraryRoot'),
		slosGetByPath: operation('slos.slosGetByPath'),
		slosSearch: operation('slos.slosSearch'),
		slosReadById: operation('slos.slosReadById'),
		getSlosFullPath: operation('slos.getSlosFullPath'),
		sli: operation('slos.sli'),
		slosReadByIds: operation('slos.slosReadByIds'),
		slosCreate: operation('slos.slosCreate'),
		slosDeleteByIds: operation('slos.slosDeleteByIds'),
		slosUpdateById: operation('slos.slosUpdateById'),
		slosDeleteById: operation('slos.slosDeleteById'),
		slosMove: operation('slos.slosMove'),
		slosCopy: operation('slos.slosCopy'),
		slosExportItem: operation('slos.slosExportItem'),
		slosImportItem: operation('slos.slosImportItem'),
	},
	tracing: {
		getTraceQueryStatus: operation('tracing.getTraceQueryStatus'),
		getTraceQueryResult: operation('tracing.getTraceQueryResult'),
		getMetrics: operation('tracing.getMetrics'),
		getTraceQueryFieldValues: operation('tracing.getTraceQueryFieldValues'),
		getTrace: operation('tracing.getTrace'),
		traceExists: operation('tracing.traceExists'),
		getSpans: operation('tracing.getSpans'),
		getTraceLightEvents: operation('tracing.getTraceLightEvents'),
		getCriticalPath: operation('tracing.getCriticalPath'),
		getCriticalPathServiceBreakdown: operation(
			'tracing.getCriticalPathServiceBreakdown',
		),
		getSpan: operation('tracing.getSpan'),
		getSpanBillingInfo: operation('tracing.getSpanBillingInfo'),
		getSpanQueryStatus: operation('tracing.getSpanQueryStatus'),
		getSpanQueryResult: operation('tracing.getSpanQueryResult'),
		getSpanQueryFacets: operation('tracing.getSpanQueryFacets'),
		getSpanQueryAggregates: operation('tracing.getSpanQueryAggregates'),
		getSpanQueryFieldValues: operation('tracing.getSpanQueryFieldValues'),
		getServiceMap: operation('tracing.getServiceMap'),
		createTraceQuery: operation('tracing.createTraceQuery'),
		cancelTraceQuery: operation('tracing.cancelTraceQuery'),
		getTraceQueryFields: operation('tracing.getTraceQueryFields'),
		createSpanQuery: operation('tracing.createSpanQuery'),
		cancelSpanQuery: operation('tracing.cancelSpanQuery'),
		pauseSpanQuery: operation('tracing.pauseSpanQuery'),
		resumeSpanQuery: operation('tracing.resumeSpanQuery'),
		getSpanQueryFields: operation('tracing.getSpanQueryFields'),
	},
	threatIntel: {
		datastoreGet: operation('threatIntel.datastoreGet'),
		removeDatastore: operation('threatIntel.removeDatastore'),
		uploadNormalizedIndicators: operation(
			'threatIntel.uploadNormalizedIndicators',
		),
		uploadStixIndicators: operation('threatIntel.uploadStixIndicators'),
		removeIndicators: operation('threatIntel.removeIndicators'),
		dataSourcePropertiesUpdate: operation(
			'threatIntel.dataSourcePropertiesUpdate',
		),
	},
	otCollectors: {
		getOTCollector: operation('otCollectors.getOTCollector'),
		getOTCollectorsCount: operation('otCollectors.getOTCollectorsCount'),
		getOTCollectorsByNames: operation('otCollectors.getOTCollectorsByNames'),
		getPaginatedOTCollectors: operation(
			'otCollectors.getPaginatedOTCollectors',
		),
		deleteOTCollector: operation('otCollectors.deleteOTCollector'),
		deleteOfflineOTCollectors: operation(
			'otCollectors.deleteOfflineOTCollectors',
		),
	},
	connections: {
		listConnections: operation('connections.listConnections'),
		createConnection: operation('connections.createConnection'),
		getIncidentTemplates: operation('connections.getIncidentTemplates'),
		getConnection: operation('connections.getConnection'),
		updateConnection: operation('connections.updateConnection'),
		deleteConnection: operation('connections.deleteConnection'),
	},
	content: {
		createFolder: operation('content.createFolder'),
		getFolder: operation('content.getFolder'),
		updateFolder: operation('content.updateFolder'),
		getPersonalFolder: operation('content.getPersonalFolder'),
		getGlobalFolderAsync: operation('content.getGlobalFolderAsync'),
		getGlobalFolderAsyncStatus: operation('content.getGlobalFolderAsyncStatus'),
		getGlobalFolderAsyncResult: operation('content.getGlobalFolderAsyncResult'),
		getAdminRecommendedFolderAsync: operation(
			'content.getAdminRecommendedFolderAsync',
		),
		getAdminRecommendedFolderAsyncStatus: operation(
			'content.getAdminRecommendedFolderAsyncStatus',
		),
		getAdminRecommendedFolderAsyncResult: operation(
			'content.getAdminRecommendedFolderAsyncResult',
		),
		getInstalledAppsFolderAsync: operation(
			'content.getInstalledAppsFolderAsync',
		),
		getInstalledAppsFolderAsyncStatus: operation(
			'content.getInstalledAppsFolderAsyncStatus',
		),
		getInstalledAppsFolderAsyncResult: operation(
			'content.getInstalledAppsFolderAsyncResult',
		),
		getContentPermissions: operation('content.getContentPermissions'),
		addContentPermissions: operation('content.addContentPermissions'),
		removeContentPermissions: operation('content.removeContentPermissions'),
		getItemByPath: operation('content.getItemByPath'),
		getPathById: operation('content.getPathById'),
		beginAsyncExport: operation('content.beginAsyncExport'),
		getAsyncExportStatus: operation('content.getAsyncExportStatus'),
		getAsyncExportResult: operation('content.getAsyncExportResult'),
		beginAsyncImport: operation('content.beginAsyncImport'),
		getAsyncImportStatus: operation('content.getAsyncImportStatus'),
		getAsyncImportResult: operation('content.getAsyncImportResult'),
		beginAsyncDelete: operation('content.beginAsyncDelete'),
		getAsyncDeleteStatus: operation('content.getAsyncDeleteStatus'),
		beginAsyncCopy: operation('content.beginAsyncCopy'),
		asyncCopyStatus: operation('content.asyncCopyStatus'),
		moveItem: operation('content.moveItem'),
	},
	metricsSearches: {
		createMetricsSearch: operation('metricsSearches.createMetricsSearch'),
		getMetricsSearch: operation('metricsSearches.getMetricsSearch'),
		updateMetricsSearch: operation('metricsSearches.updateMetricsSearch'),
		deleteMetricsSearch: operation('metricsSearches.deleteMetricsSearch'),
		listMetricsSearches: operation('metricsSearches.listMetricsSearches'),
		createMetricsSearches: operation('metricsSearches.createMetricsSearches'),
		getMetricsSearches: operation('metricsSearches.getMetricsSearches'),
		updateMetricsSearches: operation('metricsSearches.updateMetricsSearches'),
		deleteMetricsSearches: operation('metricsSearches.deleteMetricsSearches'),
	},
	parsers: {
		parsersSearch: operation('parsers.parsersSearch'),
		getParsersLibraryRoot: operation('parsers.getParsersLibraryRoot'),
		parsersReadByIds: operation('parsers.parsersReadByIds'),
		parsersCreate: operation('parsers.parsersCreate'),
		parsersDeleteByIds: operation('parsers.parsersDeleteByIds'),
		parsersReadById: operation('parsers.parsersReadById'),
		parsersUpdateById: operation('parsers.parsersUpdateById'),
		parsersDeleteById: operation('parsers.parsersDeleteById'),
		getParsersFullPath: operation('parsers.getParsersFullPath'),
		parsersLockById: operation('parsers.parsersLockById'),
		parsersUnlockById: operation('parsers.parsersUnlockById'),
		parsersMove: operation('parsers.parsersMove'),
		parsersCopy: operation('parsers.parsersCopy'),
		parsersExportItem: operation('parsers.parsersExportItem'),
		parsersImportItem: operation('parsers.parsersImportItem'),
		parsersGetByPath: operation('parsers.parsersGetByPath'),
	},
	metricsQueries: {
		runMetricsQueries: operation('metricsQueries.runMetricsQueries'),
	},
	pipelines: {
		listDataPipelineMetrics: operation('pipelines.listDataPipelineMetrics'),
		listDataPipelines: operation('pipelines.listDataPipelines'),
		createDataPipeline: operation('pipelines.createDataPipeline'),
		validateDataPipeline: operation('pipelines.validateDataPipeline'),
		getDataPipeline: operation('pipelines.getDataPipeline'),
		updateDataPipeline: operation('pipelines.updateDataPipeline'),
		deleteDataPipeline: operation('pipelines.deleteDataPipeline'),
		reorderDataPipelines: operation('pipelines.reorderDataPipelines'),
		enableDataPipeline: operation('pipelines.enableDataPipeline'),
		publishDataPipeline: operation('pipelines.publishDataPipeline'),
		discardDraftPipeline: operation('pipelines.discardDraftPipeline'),
		updatePipelineMetadata: operation('pipelines.updatePipelineMetadata'),
		sampleTestDataPipeline: operation('pipelines.sampleTestDataPipeline'),
	},
	multiAccountManagement: {
		getContentSyncJobDetails: operation(
			'multiAccountManagement.getContentSyncJobDetails',
		),
		contentSync: operation('multiAccountManagement.contentSync'),
		contentSyncStatus: operation('multiAccountManagement.contentSyncStatus'),
		contentSyncRetry: operation('multiAccountManagement.contentSyncRetry'),
		contentSyncCancel: operation('multiAccountManagement.contentSyncCancel'),
		contentSyncResult: operation('multiAccountManagement.contentSyncResult'),
		contentSyncJobInfo: operation('multiAccountManagement.contentSyncJobInfo'),
	},
	search: {
		createSearchJob: operation('search.createSearchJob'),
		getSearchJobSchemaFields: operation('search.getSearchJobSchemaFields'),
		getSearchJobStatus: operation('search.getSearchJobStatus'),
		deleteSearchJob: operation('search.deleteSearchJob'),
		putSearchJobInBackground: operation('search.putSearchJobInBackground'),
		renameSearchJob: operation('search.renameSearchJob'),
		getSearchJobPaginatedMessages: operation(
			'search.getSearchJobPaginatedMessages',
		),
		getSearchJobPaginatedRecords: operation(
			'search.getSearchJobPaginatedRecords',
		),
	},
	mutingSchedules: {
		mutingSchedulesSearch: operation('mutingSchedules.mutingSchedulesSearch'),
		mutingSchedulesReadByIds: operation(
			'mutingSchedules.mutingSchedulesReadByIds',
		),
		mutingSchedulesCreate: operation('mutingSchedules.mutingSchedulesCreate'),
		mutingSchedulesDeleteByIds: operation(
			'mutingSchedules.mutingSchedulesDeleteByIds',
		),
		getMutingSchedulesLibraryRoot: operation(
			'mutingSchedules.getMutingSchedulesLibraryRoot',
		),
		mutingSchedulesReadById: operation(
			'mutingSchedules.mutingSchedulesReadById',
		),
		mutingSchedulesUpdateById: operation(
			'mutingSchedules.mutingSchedulesUpdateById',
		),
	},
	dataDeletionRules: {
		listDeletionRules: operation('dataDeletionRules.listDeletionRules'),
		createDataDeletionRule: operation(
			'dataDeletionRules.createDataDeletionRule',
		),
		getDataDeletionRule: operation('dataDeletionRules.getDataDeletionRule'),
		cancelDataDeletionRule: operation(
			'dataDeletionRules.cancelDataDeletionRule',
		),
		deleteDataDeletionRule: operation(
			'dataDeletionRules.deleteDataDeletionRule',
		),
	},
	dataMaskingRules: {
		listDataMaskingRules: operation('dataMaskingRules.listDataMaskingRules'),
		createDataMaskingRule: operation('dataMaskingRules.createDataMaskingRule'),
		getDataMaskingRule: operation('dataMaskingRules.getDataMaskingRule'),
		updateDataMaskingRule: operation('dataMaskingRules.updateDataMaskingRule'),
		deleteDataMaskingRule: operation('dataMaskingRules.deleteDataMaskingRule'),
		evaluateDataMaskingPattern: operation(
			'dataMaskingRules.evaluateDataMaskingPattern',
		),
	},
	transformationRules: {
		getTransformationRules: operation(
			'transformationRules.getTransformationRules',
		),
		createRule: operation('transformationRules.createRule'),
		getTransformationRule: operation(
			'transformationRules.getTransformationRule',
		),
		updateTransformationRule: operation(
			'transformationRules.updateTransformationRule',
		),
		deleteRule: operation('transformationRules.deleteRule'),
	},
	plan: {
		getPendingUpdateRequest: operation('plan.getPendingUpdateRequest'),
		deletePendingUpdateRequest: operation('plan.deletePendingUpdateRequest'),
	},
	organizations: { getChildUsages: operation('organizations.getChildUsages') },
	serviceAllowlist: {
		listAllowlistedCidrs: operation('serviceAllowlist.listAllowlistedCidrs'),
		addAllowlistedCidrs: operation('serviceAllowlist.addAllowlistedCidrs'),
		deleteAllowlistedCidrs: operation(
			'serviceAllowlist.deleteAllowlistedCidrs',
		),
		enableAllowlisting: operation('serviceAllowlist.enableAllowlisting'),
		getAllowlistingStatus: operation('serviceAllowlist.getAllowlistingStatus'),
	},
	dataarchiving: {
		getDataArchivingDestinations: operation(
			'dataarchiving.getDataArchivingDestinations',
		),
		createDataArchivingDestination: operation(
			'dataarchiving.createDataArchivingDestination',
		),
		getDataArchivingDestination: operation(
			'dataarchiving.getDataArchivingDestination',
		),
		updateDataArchivingDestination: operation(
			'dataarchiving.updateDataArchivingDestination',
		),
		deleteDataArchivingDestination: operation(
			'dataarchiving.deleteDataArchivingDestination',
		),
	},
	system: {
		systemParsersLockById: operation('system.systemParsersLockById'),
		systemParsersUnlockById: operation('system.systemParsersUnlockById'),
	},
	serviceAccounts: {
		listServiceAccounts: operation('serviceAccounts.listServiceAccounts'),
		createServiceAccount: operation('serviceAccounts.createServiceAccount'),
		getServiceAccount: operation('serviceAccounts.getServiceAccount'),
		updateServiceAccount: operation('serviceAccounts.updateServiceAccount'),
		deleteServiceAccount: operation('serviceAccounts.deleteServiceAccount'),
	},
	scim: {
		listSCIMUsers: operation('scim.listSCIMUsers'),
		createSCIMUser: operation('scim.createSCIMUser'),
		getSCIMUserById: operation('scim.getSCIMUserById'),
		updateSCIMUser: operation('scim.updateSCIMUser'),
		deleteSCIMUserById: operation('scim.deleteSCIMUserById'),
		patchSCIMUser: operation('scim.patchSCIMUser'),
	},
	threatIndicators: {
		listIndicators: operation('threatIndicators.listIndicators'),
		bulkDeleteIndicators: operation('threatIndicators.bulkDeleteIndicators'),
		getIndicatorTypes: operation('threatIndicators.getIndicatorTypes'),
		getIndicatorById: operation('threatIndicators.getIndicatorById'),
		updateIndicator: operation('threatIndicators.updateIndicator'),
		deleteIndicator: operation('threatIndicators.deleteIndicator'),
	},
	sourceTemplates: {
		getSourceTemplatesV2: operation('sourceTemplates.getSourceTemplatesV2'),
		createSourceTemplateV2: operation('sourceTemplates.createSourceTemplateV2'),
		getSourceTemplateV2: operation('sourceTemplates.getSourceTemplateV2'),
		updateSourceTemplateV2: operation('sourceTemplates.updateSourceTemplateV2'),
		deleteSourceTemplateV2: operation('sourceTemplates.deleteSourceTemplateV2'),
		updateSourceTemplateStatusV2: operation(
			'sourceTemplates.updateSourceTemplateStatusV2',
		),
		upgradeSourceTemplateV2: operation(
			'sourceTemplates.upgradeSourceTemplateV2',
		),
		getLinkedSourceTemplatesImpact: operation(
			'sourceTemplates.getLinkedSourceTemplatesImpact',
		),
	},
	sourceTemplate: {
		getLinkedSourceTemplatesUpdate: operation(
			'sourceTemplate.getLinkedSourceTemplatesUpdate',
		),
	},
	schemaIdentitiesGrouped: {
		getSchemaIdentitiesGrouped: operation(
			'schemaIdentitiesGrouped.getSchemaIdentitiesGrouped',
		),
	},
	eventExtractionRules: {
		getEventExtractionRules: operation(
			'eventExtractionRules.getEventExtractionRules',
		),
		createEventExtractionRule: operation(
			'eventExtractionRules.createEventExtractionRule',
		),
		getEventExtractionRulesQuota: operation(
			'eventExtractionRules.getEventExtractionRulesQuota',
		),
		getEventExtractionRule: operation(
			'eventExtractionRules.getEventExtractionRule',
		),
		updateEventExtractionRule: operation(
			'eventExtractionRules.updateEventExtractionRule',
		),
		deleteEventExtractionRule: operation(
			'eventExtractionRules.deleteEventExtractionRule',
		),
	},
	budgets: {
		getBudgets: operation('budgets.getBudgets'),
		createBudget: operation('budgets.createBudget'),
		getBudget: operation('budgets.getBudget'),
		updateBudget: operation('budgets.updateBudget'),
		deleteBudget: operation('budgets.deleteBudget'),
		getBudgetUsages: operation('budgets.getBudgetUsages'),
		getBudgetUsage: operation('budgets.getBudgetUsage'),
	},
	macros: {
		listMacros: operation('macros.listMacros'),
		createMacro: operation('macros.createMacro'),
		getMacro: operation('macros.getMacro'),
		editMacro: operation('macros.editMacro'),
		deleteMacro: operation('macros.deleteMacro'),
	},
	featureSettings: {
		listFeatureSettings: operation('featureSettings.listFeatureSettings'),
		updateFeatureSettings: operation('featureSettings.updateFeatureSettings'),
	},
};
