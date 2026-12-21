import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client.js';
import type { ChecklyContext } from '../index.js';
import { routes } from './routes.js';
import {
	checklyEndpointInputSchemas as inputs,
	checklyEndpointOutputSchemas as outputs,
} from './types.js';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ChecklyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Checkly ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Checkly ' +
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
	accounts: {
		list: operation('accounts.list'),
		current: operation('accounts.current'),
		entitlements: operation('accounts.entitlements'),
		members: operation('accounts.members'),
	},
	alertChannels: {
		list: operation('alertChannels.list'),
		get: operation('alertChannels.get'),
	},
	alertGroups: {
		list: operation('alertGroups.list'),
		get: operation('alertGroups.get'),
		acknowledge: operation('alertGroups.acknowledge'),
		alerts: operation('alertGroups.alerts'),
		alert: operation('alertGroups.alert'),
		endSnooze: operation('alertGroups.endSnooze'),
		resolve: operation('alertGroups.resolve'),
		snooze: operation('alertGroups.snooze'),
		timeline: operation('alertGroups.timeline'),
	},
	notifications: { list: operation('notifications.list') },
	alertSources: {
		list: operation('alertSources.list'),
		get: operation('alertSources.get'),
	},
	analytics: {
		apiChecks: operation('analytics.apiChecks'),
		browserChecks: operation('analytics.browserChecks'),
		batch: operation('analytics.batch'),
		dns: operation('analytics.dns'),
		heartbeatChecks: operation('analytics.heartbeatChecks'),
		icmp: operation('analytics.icmp'),
		metrics: operation('analytics.metrics'),
		multistepChecks: operation('analytics.multistepChecks'),
		playwrightChecks: operation('analytics.playwrightChecks'),
		ssl: operation('analytics.ssl'),
		tcpChecks: operation('analytics.tcpChecks'),
		urlMonitors: operation('analytics.urlMonitors'),
	},
	billing: { spendingCap: operation('billing.spendingCap') },
	checkAlerts: {
		list: operation('checkAlerts.list'),
		get: operation('checkAlerts.get'),
	},
	checkGroups: {
		list: operation('checkGroups.list'),
		get: operation('checkGroups.get'),
		check: operation('checkGroups.check'),
		checks: operation('checkGroups.checks'),
	},
	checkResults: {
		get: operation('checkResults.get'),
		list: operation('checkResults.list'),
	},
	checkStatuses: {
		list: operation('checkStatuses.list'),
		get: operation('checkStatuses.get'),
	},
	heartbeats: {
		availability: operation('heartbeats.availability'),
		events: operation('heartbeats.events'),
		event: operation('heartbeats.event'),
	},
	checks: {
		remove: operation('checks.remove'),
		list: operation('checks.list'),
		get: operation('checks.get'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		create: operation('dashboards.create'),
		remove: operation('dashboards.remove'),
		get: operation('dashboards.get'),
		replace: operation('dashboards.replace'),
	},
	errorGroups: {
		list: operation('errorGroups.list'),
		byCheck: operation('errorGroups.byCheck'),
		get: operation('errorGroups.get'),
		update: operation('errorGroups.update'),
	},
	locations: { list: operation('locations.list') },
	maintenanceWindows: {
		list: operation('maintenanceWindows.list'),
		create: operation('maintenanceWindows.create'),
		remove: operation('maintenanceWindows.remove'),
		get: operation('maintenanceWindows.get'),
		replace: operation('maintenanceWindows.replace'),
	},
	maintenances: {
		list: operation('maintenances.list'),
		remove: operation('maintenances.remove'),
		get: operation('maintenances.get'),
		update: operation('maintenances.update'),
	},
	maintenanceUpdates: {
		create: operation('maintenanceUpdates.create'),
		remove: operation('maintenanceUpdates.remove'),
		replace: operation('maintenanceUpdates.replace'),
	},
	escalationPolicies: {
		list: operation('escalationPolicies.list'),
		get: operation('escalationPolicies.get'),
	},
	onCall: {
		current: operation('onCall.current'),
		active: operation('onCall.active'),
		bySchedule: operation('onCall.bySchedule'),
		shifts: operation('onCall.shifts'),
	},
	schedules: {
		list: operation('schedules.list'),
		get: operation('schedules.get'),
	},
	overrides: { list: operation('overrides.list') },
	privateLocations: {
		list: operation('privateLocations.list'),
		get: operation('privateLocations.get'),
		metrics: operation('privateLocations.metrics'),
	},
	reports: { summary: operation('reports.summary') },
	incidents: {
		list: operation('incidents.list'),
		create: operation('incidents.create'),
		remove: operation('incidents.remove'),
		get: operation('incidents.get'),
		update: operation('incidents.update'),
		alertGroups: operation('incidents.alertGroups'),
		responders: operation('incidents.responders'),
		statusPage: operation('incidents.statusPage'),
		timeline: operation('incidents.timeline'),
	},
	incidentUpdates: {
		list: operation('incidentUpdates.list'),
		create: operation('incidentUpdates.create'),
		remove: operation('incidentUpdates.remove'),
		update: operation('incidentUpdates.update'),
	},
	analyses: { get: operation('analyses.get') },
	routingRules: { list: operation('routingRules.list') },
	runtimes: {
		list: operation('runtimes.list'),
		get: operation('runtimes.get'),
	},
	teams: { list: operation('teams.list'), get: operation('teams.get') },
	sessionErrors: {
		list: operation('sessionErrors.list'),
		byProject: operation('sessionErrors.byProject'),
		get: operation('sessionErrors.get'),
		update: operation('sessionErrors.update'),
	},
	testSessions: {
		list: operation('testSessions.list'),
		get: operation('testSessions.get'),
		completion: operation('testSessions.completion'),
		result: operation('testSessions.result'),
	},
	checkSessions: {
		get: operation('checkSessions.get'),
		completion: operation('checkSessions.completion'),
	},
	usage: {
		projections: operation('usage.projections'),
		series: operation('usage.series'),
		summary: operation('usage.summary'),
		terms: operation('usage.terms'),
		term: operation('usage.term'),
	},
	statusPages: {
		list: operation('statusPages.list'),
		create: operation('statusPages.create'),
		remove: operation('statusPages.remove'),
		get: operation('statusPages.get'),
		replace: operation('statusPages.replace'),
		domains: operation('statusPages.domains'),
	},
	automationRules: {
		list: operation('automationRules.list'),
		get: operation('automationRules.get'),
	},
	components: {
		list: operation('components.list'),
		create: operation('components.create'),
		remove: operation('components.remove'),
		get: operation('components.get'),
		replace: operation('components.replace'),
	},
	pageIncidents: {
		list: operation('pageIncidents.list'),
		create: operation('pageIncidents.create'),
		remove: operation('pageIncidents.remove'),
		get: operation('pageIncidents.get'),
		replace: operation('pageIncidents.replace'),
		setImpacts: operation('pageIncidents.setImpacts'),
	},
	pageUpdates: {
		list: operation('pageUpdates.list'),
		create: operation('pageUpdates.create'),
		remove: operation('pageUpdates.remove'),
		get: operation('pageUpdates.get'),
		replace: operation('pageUpdates.replace'),
	},
};
