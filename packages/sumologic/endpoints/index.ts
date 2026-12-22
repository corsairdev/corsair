import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SumoLogicContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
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
		getOwner: operation('account.getOwner'),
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
		get: operation('apps.get'),
		getAsyncInstallAppStatus: operation('apps.getAsyncInstallAppStatus'),
		getAsyncUninstallAppStatus: operation('apps.getAsyncUninstallAppStatus'),
		getAsyncUpgradeAppStatus: operation('apps.getAsyncUpgradeAppStatus'),
		list: operation('apps.list'),
		getDetails: operation('apps.getDetails'),
		getNotificationSubscriptionStatus: operation(
			'apps.getNotificationSubscriptionStatus',
		),
		asyncInstallApp: operation('apps.asyncInstallApp'),
		asyncUninstallApp: operation('apps.asyncUninstallApp'),
		asyncUpgradeApp: operation('apps.asyncUpgradeApp'),
		subscribeToAppNotification: operation('apps.subscribeToAppNotification'),
		unsubscribeFromAppNotification: operation(
			'apps.unsubscribeFromAppNotification',
		),
	},
	scheduledViews: {
		list: operation('scheduledViews.list'),
		get: operation('scheduledViews.get'),
		getQuota: operation('scheduledViews.getQuota'),
		create: operation('scheduledViews.create'),
		update: operation('scheduledViews.update'),
		pauseScheduledView: operation('scheduledViews.pauseScheduledView'),
		start: operation('scheduledViews.start'),
		disableScheduledView: operation('scheduledViews.disableScheduledView'),
	},
	lookupTables: {
		get: operation('lookupTables.get'),
		requestJobStatus: operation('lookupTables.requestJobStatus'),
		createTable: operation('lookupTables.createTable'),
		updateTable: operation('lookupTables.updateTable'),
		deleteTable: operation('lookupTables.deleteTable'),
		truncateTable: operation('lookupTables.truncateTable'),
		updateTableRow: operation('lookupTables.updateTableRow'),
		deleteTableRow: operation('lookupTables.deleteTableRow'),
	},
	partitions: {
		list: operation('partitions.list'),
		get: operation('partitions.get'),
		getQuota: operation('partitions.getQuota'),
		create: operation('partitions.create'),
		update: operation('partitions.update'),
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
		list: operation('logSearches.list'),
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
		estimatedUsageByView: operation('logSearches.estimatedUsageByView'),
		createScheduled: operation('logSearches.createScheduled'),
		updateScheduled: operation('logSearches.updateScheduled'),
	},
	extractionRules: {
		list: operation('extractionRules.list'),
		get: operation('extractionRules.get'),
		create: operation('extractionRules.create'),
		update: operation('extractionRules.update'),
		delete: operation('extractionRules.delete'),
	},
	dynamicParsingRules: {
		list: operation('dynamicParsingRules.list'),
		get: operation('dynamicParsingRules.get'),
		create: operation('dynamicParsingRules.create'),
		update: operation('dynamicParsingRules.update'),
		delete: operation('dynamicParsingRules.delete'),
	},
	fields: {
		listCustomFields: operation('fields.listCustomFields'),
		getCustomField: operation('fields.getCustomField'),
		listDroppedFields: operation('fields.listDroppedFields'),
		listBuiltInFields: operation('fields.listBuiltInFields'),
		getBuiltInField: operation('fields.getBuiltInField'),
		getQuota: operation('fields.getQuota'),
		create: operation('fields.create'),
		delete: operation('fields.delete'),
		enable: operation('fields.enable'),
		disableField: operation('fields.disableField'),
	},
	ingestBudgets: {
		list: operation('ingestBudgets.list'),
		get: operation('ingestBudgets.get'),
		create: operation('ingestBudgets.create'),
		update: operation('ingestBudgets.update'),
		delete: operation('ingestBudgets.delete'),
		resetUsage: operation('ingestBudgets.resetUsage'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		requestChangeEmail: operation('users.requestChangeEmail'),
		unlockUser: operation('users.unlockUser'),
		resendWelcomeEmail: operation('users.resendWelcomeEmail'),
		disableMfa: operation('users.disableMfa'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		create: operation('roles.create'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
		assignToUser: operation('roles.assignToUser'),
		removeFromUser: operation('roles.removeFromUser'),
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
		getAccessKeysLifetimePolicy: operation(
			'policies.getAccessKeysLifetimePolicy',
		),
		setAccessKeysLifetimePolicy: operation(
			'policies.setAccessKeysLifetimePolicy',
		),
		setOAuthCimdPolicy: operation('policies.setOAuthCimdPolicy'),
	},
	healthEvents: {
		listAllHealthEvents: operation('healthEvents.listAllHealthEvents'),
		listAllHealthEventsForResources: operation(
			'healthEvents.listAllHealthEventsForResources',
		),
	},
	archive: {
		listJobsCountPerSource: operation('archive.listJobsCountPerSource'),
		listJobsBySourceId: operation('archive.listJobsBySourceId'),
		createJob: operation('archive.createJob'),
		deleteJob: operation('archive.deleteJob'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		get: operation('dashboards.get'),
		getAsyncReportGenerationStatus: operation(
			'dashboards.getAsyncReportGenerationStatus',
		),
		getMigrationStatus: operation('dashboards.getMigrationStatus'),
		getMigrationResult: operation('dashboards.getMigrationResult'),
		listReportSchedules: operation('dashboards.listReportSchedules'),
		getReportSchedule: operation('dashboards.getReportSchedule'),
		create: operation('dashboards.create'),
		update: operation('dashboards.update'),
		delete: operation('dashboards.delete'),
		generateDashboardReport: operation('dashboards.generateDashboardReport'),
		getAsyncReportGenerationResult: operation(
			'dashboards.getAsyncReportGenerationResult',
		),
		migrateReport: operation('dashboards.migrateReport'),
		previewMigrateReport: operation('dashboards.previewMigrateReport'),
		createScheduleReport: operation('dashboards.createScheduleReport'),
		updateReportSchedule: operation('dashboards.updateReportSchedule'),
		deleteReportSchedule: operation('dashboards.deleteReportSchedule'),
		createWithRefresh: operation('dashboards.createWithRefresh'),
		updateWithRefresh: operation('dashboards.updateWithRefresh'),
	},
	monitors: {
		getUsageInfo: operation('monitors.getUsageInfo'),
		getPlaybooks: operation('monitors.getPlaybooks'),
		getPlaybooksDetails: operation('monitors.getPlaybooksDetails'),
		getLibraryRoot: operation('monitors.getLibraryRoot'),
		getByPath: operation('monitors.getByPath'),
		search: operation('monitors.search'),
		read: operation('monitors.read'),
		getFullPath: operation('monitors.getFullPath'),
		readPermissions: operation('monitors.readPermissions'),
		readPermissionSummariesBySubject: operation(
			'monitors.readPermissionSummariesBySubject',
		),
		readByIds: operation('monitors.readByIds'),
		create: operation('monitors.create'),
		deleteByIds: operation('monitors.deleteByIds'),
		update: operation('monitors.update'),
		delete: operation('monitors.delete'),
		move: operation('monitors.move'),
		copy: operation('monitors.copy'),
		exportItem: operation('monitors.exportItem'),
		importItem: operation('monitors.importItem'),
		setPermissions: operation('monitors.setPermissions'),
		revokePermissions: operation('monitors.revokePermissions'),
		disableMonitorByIds: operation('monitors.disableMonitorByIds'),
	},
	slos: {
		getUsageInfo: operation('slos.getUsageInfo'),
		getLibraryRoot: operation('slos.getLibraryRoot'),
		getByPath: operation('slos.getByPath'),
		search: operation('slos.search'),
		read: operation('slos.read'),
		getFullPath: operation('slos.getFullPath'),
		sli: operation('slos.sli'),
		readByIds: operation('slos.readByIds'),
		create: operation('slos.create'),
		deleteByIds: operation('slos.deleteByIds'),
		update: operation('slos.update'),
		delete: operation('slos.delete'),
		move: operation('slos.move'),
		copy: operation('slos.copy'),
		exportItem: operation('slos.exportItem'),
		importItem: operation('slos.importItem'),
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
		getOtCollector: operation('otCollectors.getOtCollector'),
		getOtCollectorsCount: operation('otCollectors.getOtCollectorsCount'),
		getOtCollectorsByNames: operation('otCollectors.getOtCollectorsByNames'),
		getPaginatedOtCollectors: operation(
			'otCollectors.getPaginatedOtCollectors',
		),
		deleteOtCollector: operation('otCollectors.deleteOtCollector'),
		deleteOfflineOtCollectors: operation(
			'otCollectors.deleteOfflineOtCollectors',
		),
	},
	connections: {
		list: operation('connections.list'),
		create: operation('connections.create'),
		getIncidentTemplates: operation('connections.getIncidentTemplates'),
		get: operation('connections.get'),
		update: operation('connections.update'),
		delete: operation('connections.delete'),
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
		getPermissions: operation('content.getPermissions'),
		addPermissions: operation('content.addPermissions'),
		removePermissions: operation('content.removePermissions'),
		getItemByPath: operation('content.getItemByPath'),
		getPath: operation('content.getPath'),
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
		list: operation('metricsSearches.list'),
		create: operation('metricsSearches.create'),
		get: operation('metricsSearches.get'),
		update: operation('metricsSearches.update'),
		delete: operation('metricsSearches.delete'),
	},
	parsers: {
		search: operation('parsers.search'),
		getLibraryRoot: operation('parsers.getLibraryRoot'),
		readByIds: operation('parsers.readByIds'),
		create: operation('parsers.create'),
		deleteByIds: operation('parsers.deleteByIds'),
		read: operation('parsers.read'),
		update: operation('parsers.update'),
		delete: operation('parsers.delete'),
		getFullPath: operation('parsers.getFullPath'),
		lock: operation('parsers.lock'),
		unlock: operation('parsers.unlock'),
		move: operation('parsers.move'),
		copy: operation('parsers.copy'),
		exportItem: operation('parsers.exportItem'),
		importItem: operation('parsers.importItem'),
		getByPath: operation('parsers.getByPath'),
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
		updateMetadata: operation('pipelines.updateMetadata'),
		sampleTestDataPipeline: operation('pipelines.sampleTestDataPipeline'),
		disableDataPipeline: operation('pipelines.disableDataPipeline'),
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
		createJob: operation('search.createJob'),
		getJobSchemaFields: operation('search.getJobSchemaFields'),
		getJobStatus: operation('search.getJobStatus'),
		deleteJob: operation('search.deleteJob'),
		putJobInBackground: operation('search.putJobInBackground'),
		renameJob: operation('search.renameJob'),
		getJobPaginatedMessages: operation('search.getJobPaginatedMessages'),
		getJobPaginatedRecords: operation('search.getJobPaginatedRecords'),
	},
	mutingSchedules: {
		search: operation('mutingSchedules.search'),
		readByIds: operation('mutingSchedules.readByIds'),
		create: operation('mutingSchedules.create'),
		deleteByIds: operation('mutingSchedules.deleteByIds'),
		getLibraryRoot: operation('mutingSchedules.getLibraryRoot'),
		read: operation('mutingSchedules.read'),
		update: operation('mutingSchedules.update'),
		delete: operation('mutingSchedules.delete'),
		getFullPath: operation('mutingSchedules.getFullPath'),
		copy: operation('mutingSchedules.copy'),
		exportItem: operation('mutingSchedules.exportItem'),
		importItem: operation('mutingSchedules.importItem'),
	},
	dataDeletionRules: {
		listDeletionRules: operation('dataDeletionRules.listDeletionRules'),
		create: operation('dataDeletionRules.create'),
		get: operation('dataDeletionRules.get'),
		cancel: operation('dataDeletionRules.cancel'),
		delete: operation('dataDeletionRules.delete'),
	},
	dataMaskingRules: {
		list: operation('dataMaskingRules.list'),
		create: operation('dataMaskingRules.create'),
		get: operation('dataMaskingRules.get'),
		update: operation('dataMaskingRules.update'),
		delete: operation('dataMaskingRules.delete'),
		evaluateDataMaskingPattern: operation(
			'dataMaskingRules.evaluateDataMaskingPattern',
		),
	},
	transformationRules: {
		get: operation('transformationRules.get'),
		createRule: operation('transformationRules.createRule'),
		getById: operation('transformationRules.getById'),
		update: operation('transformationRules.update'),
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
		disableAllowlisting: operation('serviceAllowlist.disableAllowlisting'),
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
		parsersLock: operation('system.parsersLock'),
		parsersUnlock: operation('system.parsersUnlock'),
	},
	serviceAccounts: {
		list: operation('serviceAccounts.list'),
		create: operation('serviceAccounts.create'),
		get: operation('serviceAccounts.get'),
		update: operation('serviceAccounts.update'),
		delete: operation('serviceAccounts.delete'),
	},
	scim: {
		listScimUsers: operation('scim.listScimUsers'),
		createScimUser: operation('scim.createScimUser'),
		getScimUser: operation('scim.getScimUser'),
		deleteScimUser: operation('scim.deleteScimUser'),
		patchScimUser: operation('scim.patchScimUser'),
	},
	threatIndicators: {
		listIndicators: operation('threatIndicators.listIndicators'),
		bulkDeleteIndicators: operation('threatIndicators.bulkDeleteIndicators'),
		getIndicatorTypes: operation('threatIndicators.getIndicatorTypes'),
		getIndicator: operation('threatIndicators.getIndicator'),
		updateIndicator: operation('threatIndicators.updateIndicator'),
		deleteIndicator: operation('threatIndicators.deleteIndicator'),
	},
	sourceTemplates: {
		get: operation('sourceTemplates.get'),
		create: operation('sourceTemplates.create'),
		getById: operation('sourceTemplates.getById'),
		update: operation('sourceTemplates.update'),
		delete: operation('sourceTemplates.delete'),
		updateStatus: operation('sourceTemplates.updateStatus'),
		upgradeSourceTemplate: operation('sourceTemplates.upgradeSourceTemplate'),
		getLinkedSourceTemplatesImpact: operation(
			'sourceTemplates.getLinkedSourceTemplatesImpact',
		),
	},
	sourceTemplate: {
		getLinkedSourceTemplatesUpdate: operation(
			'sourceTemplate.getLinkedSourceTemplatesUpdate',
		),
	},
	schemaIdentitiesGrouped: { get: operation('schemaIdentitiesGrouped.get') },
	eventExtractionRules: {
		get: operation('eventExtractionRules.get'),
		create: operation('eventExtractionRules.create'),
		getQuota: operation('eventExtractionRules.getQuota'),
		getById: operation('eventExtractionRules.getById'),
		update: operation('eventExtractionRules.update'),
		delete: operation('eventExtractionRules.delete'),
	},
	budgets: {
		get: operation('budgets.get'),
		create: operation('budgets.create'),
		getByBudgetId: operation('budgets.getByBudgetId'),
		update: operation('budgets.update'),
		delete: operation('budgets.delete'),
		getUsages: operation('budgets.getUsages'),
		getUsage: operation('budgets.getUsage'),
	},
	macros: {
		list: operation('macros.list'),
		create: operation('macros.create'),
		get: operation('macros.get'),
		editMacro: operation('macros.editMacro'),
		delete: operation('macros.delete'),
	},
	featureSettings: {
		list: operation('featureSettings.list'),
		update: operation('featureSettings.update'),
	},
	saml: {
		getIdentityProviders: operation('saml.getIdentityProviders'),
		createIdentityProvider: operation('saml.createIdentityProvider'),
		updateIdentityProvider: operation('saml.updateIdentityProvider'),
		deleteIdentityProvider: operation('saml.deleteIdentityProvider'),
		getAllowlistedUsers: operation('saml.getAllowlistedUsers'),
		createAllowlistedUser: operation('saml.createAllowlistedUser'),
		deleteAllowlistedUser: operation('saml.deleteAllowlistedUser'),
		enableSamlLockdown: operation('saml.enableSamlLockdown'),
		disableSamlLockdown: operation('saml.disableSamlLockdown'),
		getSamlMetadata: operation('saml.getSamlMetadata'),
	},
	passwordPolicy: {
		getPasswordPolicy: operation('passwordPolicy.getPasswordPolicy'),
		setPasswordPolicy: operation('passwordPolicy.setPasswordPolicy'),
	},
	oauth: { listOAuthScopes: operation('oauth.listOAuthScopes') },
};
