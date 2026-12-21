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
	},
	scheduledViews: {
		listScheduledViews: operation('scheduledViews.listScheduledViews'),
		getScheduledView: operation('scheduledViews.getScheduledView'),
		getScheduledViewsQuota: operation('scheduledViews.getScheduledViewsQuota'),
	},
	lookupTables: {
		lookupTableById: operation('lookupTables.lookupTableById'),
		requestJobStatus: operation('lookupTables.requestJobStatus'),
	},
	partitions: {
		listPartitions: operation('partitions.listPartitions'),
		getPartition: operation('partitions.getPartition'),
		getPartitionsQuota: operation('partitions.getPartitionsQuota'),
	},
	logsDataForwarding: {
		getRulesAndBuckets: operation('logsDataForwarding.getRulesAndBuckets'),
		getDataForwardingRule: operation(
			'logsDataForwarding.getDataForwardingRule',
		),
	},
	logSearches: {
		listLogSearches: operation('logSearches.listLogSearches'),
		getLogSearch: operation('logSearches.getLogSearch'),
	},
	extractionRules: {
		listExtractionRules: operation('extractionRules.listExtractionRules'),
		getExtractionRule: operation('extractionRules.getExtractionRule'),
	},
	dynamicParsingRules: {
		listDynamicParsingRules: operation(
			'dynamicParsingRules.listDynamicParsingRules',
		),
		getDynamicParsingRule: operation(
			'dynamicParsingRules.getDynamicParsingRule',
		),
	},
	fields: {
		listCustomFields: operation('fields.listCustomFields'),
		getCustomField: operation('fields.getCustomField'),
		listDroppedFields: operation('fields.listDroppedFields'),
		listBuiltInFields: operation('fields.listBuiltInFields'),
		getBuiltInField: operation('fields.getBuiltInField'),
		getFieldQuota: operation('fields.getFieldQuota'),
	},
	ingestBudgets: {
		listIngestBudgetsV2: operation('ingestBudgets.listIngestBudgetsV2'),
		getIngestBudgetV2: operation('ingestBudgets.getIngestBudgetV2'),
	},
	users: {
		listUsers: operation('users.listUsers'),
		getUser: operation('users.getUser'),
	},
	roles: {
		listRoles: operation('roles.listRoles'),
		getRole: operation('roles.getRole'),
		listRolesV2: operation('roles.listRolesV2'),
		getRoleV2: operation('roles.getRoleV2'),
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
	},
	healthEvents: {
		listAllHealthEvents: operation('healthEvents.listAllHealthEvents'),
	},
	archive: {
		listArchiveJobsCountPerSource: operation(
			'archive.listArchiveJobsCountPerSource',
		),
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
	},
	slos: {
		getSloUsageInfo: operation('slos.getSloUsageInfo'),
		getSlosLibraryRoot: operation('slos.getSlosLibraryRoot'),
		slosGetByPath: operation('slos.slosGetByPath'),
		slosSearch: operation('slos.slosSearch'),
		slosReadById: operation('slos.slosReadById'),
		getSlosFullPath: operation('slos.getSlosFullPath'),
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
	},
	threatIntel: { datastoreGet: operation('threatIntel.datastoreGet') },
	otCollectors: {
		getOTCollector: operation('otCollectors.getOTCollector'),
		getOTCollectorsCount: operation('otCollectors.getOTCollectorsCount'),
		getOTCollectorsByNames: operation('otCollectors.getOTCollectorsByNames'),
	},
};
