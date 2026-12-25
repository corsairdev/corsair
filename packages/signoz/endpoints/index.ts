import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SignozContext } from '../index';
import { routes } from './routes';
import {
	signozEndpointInputSchemas as inputs,
	signozEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SignozContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Signoz ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// The validated input varies by route. The serializer enumerates its fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Signoz ' +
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
	queries: {
		range: operation('queries.range'),
		preview: operation('queries.preview'),
		replaceVariables: operation('queries.replaceVariables'),
		queryVariableValues: operation('queries.queryVariableValues'),
	},
	aiObservability: {
		getAiObservabilityFieldsKeys: operation(
			'aiObservability.getAiObservabilityFieldsKeys',
		),
		getAiObservabilityFieldsValues: operation(
			'aiObservability.getAiObservabilityFieldsValues',
		),
	},
	alerts: { get: operation('alerts.get') },
	downtime: {
		createDowntimeSchedule: operation('downtime.createDowntimeSchedule'),
		deleteDowntimeSchedule: operation('downtime.deleteDowntimeSchedule'),
		getDowntimeSchedule: operation('downtime.getDowntimeSchedule'),
		updateDowntimeSchedule: operation('downtime.updateDowntimeSchedule'),
		list: operation('downtime.list'),
	},
	logs: { exportRaw: operation('logs.exportRaw') },
	fields: {
		getFieldsValues: operation('fields.getFieldsValues'),
		listKeys: operation('fields.listKeys'),
	},
	pricing: {
		createOrUpdateLlmPricingRules: operation(
			'pricing.createOrUpdateLlmPricingRules',
		),
		deleteLlmPricingRule: operation('pricing.deleteLlmPricingRule'),
		getLlmPricingRule: operation('pricing.getLlmPricingRule'),
		listUnmappedLlmModels: operation('pricing.listUnmappedLlmModels'),
		list: operation('pricing.list'),
	},
	preferences: {
		listOrg: operation('preferences.listOrg'),
		getOrg: operation('preferences.getOrg'),
		updateOrg: operation('preferences.updateOrg'),
		listUser: operation('preferences.listUser'),
		getUser: operation('preferences.getUser'),
		updateUser: operation('preferences.updateUser'),
	},
	promote: {
		listPromotedPaths: operation('promote.listPromotedPaths'),
		promotePaths: operation('promote.promotePaths'),
		indexMaterializedPaths: operation('promote.indexMaterializedPaths'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		delete: operation('roles.delete'),
		get: operation('roles.get'),
		update: operation('roles.update'),
	},
	routePolicies: {
		getAll: operation('routePolicies.getAll'),
		createRoutePolicy: operation('routePolicies.createRoutePolicy'),
		deleteRoutePolicy: operation('routePolicies.deleteRoutePolicy'),
		getRoutePolicy: operation('routePolicies.getRoutePolicy'),
		updateRoutePolicy: operation('routePolicies.updateRoutePolicy'),
	},
	serviceAccounts: {
		createServiceAccountRole: operation(
			'serviceAccounts.createServiceAccountRole',
		),
		deleteServiceAccountRole: operation(
			'serviceAccounts.deleteServiceAccountRole',
		),
		getServiceAccountRole: operation('serviceAccounts.getServiceAccountRole'),
		list: operation('serviceAccounts.list'),
		create: operation('serviceAccounts.create'),
		delete: operation('serviceAccounts.delete'),
		get: operation('serviceAccounts.get'),
		update: operation('serviceAccounts.update'),
		getServiceAccountRoles: operation('serviceAccounts.getServiceAccountRoles'),
		me: operation('serviceAccounts.me'),
	},
	spanMappers: {
		listSpanMapperGroups: operation('spanMappers.listSpanMapperGroups'),
		createSpanMapperGroup: operation('spanMappers.createSpanMapperGroup'),
		deleteSpanMapperGroup: operation('spanMappers.deleteSpanMapperGroup'),
		updateSpanMapperGroup: operation('spanMappers.updateSpanMapperGroup'),
		list: operation('spanMappers.list'),
		create: operation('spanMappers.create'),
		delete: operation('spanMappers.delete'),
		update: operation('spanMappers.update'),
		test: operation('spanMappers.test'),
	},
	stats: { get: operation('stats.get') },
	subscriptions: {
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
	},
	traces: {
		getTraceAggregations: operation('traces.getTraceAggregations'),
		getTraceHighlights: operation('traces.getTraceHighlights'),
		listTraceSpans: operation('traces.listTraceSpans'),
		listTraceSpanAncestors: operation('traces.listTraceSpanAncestors'),
		listTraceSpanChildren: operation('traces.listTraceSpanChildren'),
		listTraceSpanDescendants: operation('traces.listTraceSpanDescendants'),
		getTraceSummary: operation('traces.getTraceSummary'),
		getTraceThread: operation('traces.getTraceThread'),
		getFlamegraph: operation('traces.getFlamegraph'),
		getWaterfall: operation('traces.getWaterfall'),
		getSpan: operation('traces.getSpan'),
	},
	dashboards: {
		listDashboardViews: operation('dashboards.listDashboardViews'),
		createDashboardView: operation('dashboards.createDashboardView'),
		deleteDashboardView: operation('dashboards.deleteDashboardView'),
		updateDashboardView: operation('dashboards.updateDashboardView'),
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		delete: operation('dashboards.delete'),
		get: operation('dashboards.get'),
		patch: operation('dashboards.patch'),
		update: operation('dashboards.update'),
		clone: operation('dashboards.clone'),
		unlock: operation('dashboards.unlock'),
		lock: operation('dashboards.lock'),
		getSystem: operation('dashboards.getSystem'),
		listDashboardsForUser: operation('dashboards.listDashboardsForUser'),
		unpin: operation('dashboards.unpin'),
		pin: operation('dashboards.pin'),
		edit: operation('dashboards.edit'),
	},
	features: { get: operation('features.get') },
	infrastructure: {
		getChecks: operation('infrastructure.getChecks'),
		listClusters: operation('infrastructure.listClusters'),
		listDaemonSets: operation('infrastructure.listDaemonSets'),
		listDeployments: operation('infrastructure.listDeployments'),
		listHosts: operation('infrastructure.listHosts'),
		listJobs: operation('infrastructure.listJobs'),
		listContainers: operation('infrastructure.listContainers'),
		listNamespaces: operation('infrastructure.listNamespaces'),
		listNodes: operation('infrastructure.listNodes'),
		listPods: operation('infrastructure.listPods'),
		listVolumes: operation('infrastructure.listVolumes'),
		listStatefulSets: operation('infrastructure.listStatefulSets'),
	},
	logPipelines: {
		list: operation('logPipelines.list'),
		create: operation('logPipelines.create'),
		delete: operation('logPipelines.delete'),
		get: operation('logPipelines.get'),
		update: operation('logPipelines.update'),
		updateLogPipelinesOrder: operation('logPipelines.updateLogPipelinesOrder'),
	},
	metrics: {
		listMetricReductionRules: operation('metrics.listMetricReductionRules'),
		createMetricReductionRule: operation('metrics.createMetricReductionRule'),
		deleteMetricReductionRule: operation('metrics.deleteMetricReductionRule'),
		getMetricReductionRule: operation('metrics.getMetricReductionRule'),
		updateMetricReductionRule: operation('metrics.updateMetricReductionRule'),
		previewMetricReductionRule: operation('metrics.previewMetricReductionRule'),
		getMetricReductionRuleStats: operation(
			'metrics.getMetricReductionRuleStats',
		),
		getMetricReductionRuleTimeseries: operation(
			'metrics.getMetricReductionRuleTimeseries',
		),
		list: operation('metrics.list'),
		getMetricAlerts: operation('metrics.getMetricAlerts'),
		getMetricAttributes: operation('metrics.getMetricAttributes'),
		getMetricHighlights: operation('metrics.getMetricHighlights'),
		inspect: operation('metrics.inspect'),
		updateMetricMetadata: operation('metrics.updateMetricMetadata'),
		getMetricsOnboardingStatus: operation('metrics.getMetricsOnboardingStatus'),
		getMetricsStats: operation('metrics.getMetricsStats'),
		getMetricsTreemap: operation('metrics.getMetricsTreemap'),
		getMetricDashboards: operation('metrics.getMetricDashboards'),
		getMetadata: operation('metrics.getMetadata'),
	},
	orgs: {
		getMyOrganization: operation('orgs.getMyOrganization'),
		updateMyOrganization: operation('orgs.updateMyOrganization'),
	},
	quickFilter: {
		listQuickFilters: operation('quickFilter.listQuickFilters'),
		getQuickFilters: operation('quickFilter.getQuickFilters'),
		updateQuickFilters: operation('quickFilter.updateQuickFilters'),
	},
	users: {
		getUsersByRoleId: operation('users.getUsersByRoleId'),
		createUserRole: operation('users.createUserRole'),
		deleteUserRole: operation('users.deleteUserRole'),
		getUserRole: operation('users.getUserRole'),
		create: operation('users.create'),
		delete: operation('users.delete'),
		get: operation('users.get'),
		update: operation('users.update'),
		getRolesByUserId: operation('users.getRolesByUserId'),
		list: operation('users.list'),
	},
	rules: {
		listRuleViews: operation('rules.listRuleViews'),
		createRuleView: operation('rules.createRuleView'),
		deleteRuleView: operation('rules.deleteRuleView'),
		updateRuleView: operation('rules.updateRuleView'),
		create: operation('rules.create'),
		delete: operation('rules.delete'),
		get: operation('rules.get'),
		patch: operation('rules.patch'),
		update: operation('rules.update'),
		clone: operation('rules.clone'),
		getRuleHistoryFilterKeys: operation('rules.getRuleHistoryFilterKeys'),
		getRuleHistoryFilterValues: operation('rules.getRuleHistoryFilterValues'),
		getRuleHistoryOverallStatus: operation('rules.getRuleHistoryOverallStatus'),
		getRuleHistoryStats: operation('rules.getRuleHistoryStats'),
		getRuleHistoryTimeline: operation('rules.getRuleHistoryTimeline'),
		getRuleHistoryTopContributors: operation(
			'rules.getRuleHistoryTopContributors',
		),
		test: operation('rules.test'),
		list: operation('rules.list'),
	},
	savedViews: {
		list: operation('savedViews.list'),
		create: operation('savedViews.create'),
		delete: operation('savedViews.delete'),
		get: operation('savedViews.get'),
		update: operation('savedViews.update'),
	},
	channels: {
		list: operation('channels.list'),
		delete: operation('channels.delete'),
	},
	prometheus: {
		queryRange: operation('prometheus.queryRange'),
		query: operation('prometheus.query'),
	},
};
