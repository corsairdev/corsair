import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { UmamiContext } from '../index';
import { routes } from './routes';
import {
	umamiEndpointInputSchemas as inputs,
	umamiEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<UmamiContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Umami ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Umami ' +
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
	boards: {
		list: operation('boards.list'),
		create: operation('boards.create'),
		get: operation('boards.get'),
		update: operation('boards.update'),
		remove: operation('boards.remove'),
		clone: operation('boards.clone'),
	},
	links: {
		list: operation('links.list'),
		get: operation('links.get'),
		charts: operation('links.charts'),
	},
	account: {
		teams: operation('account.teams'),
		websites: operation('account.websites'),
	},
	pixels: {
		list: operation('pixels.list'),
		get: operation('pixels.get'),
		charts: operation('pixels.charts'),
	},
	websites: {
		realtime: operation('websites.realtime'),
		list: operation('websites.list'),
		create: operation('websites.create'),
		get: operation('websites.get'),
		update: operation('websites.update'),
		remove: operation('websites.remove'),
		active: operation('websites.active'),
		dateRange: operation('websites.dateRange'),
		charts: operation('websites.charts'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		boards: operation('teams.boards'),
		links: operation('teams.links'),
		pixels: operation('teams.pixels'),
		websites: operation('teams.websites'),
	},
	annotations: {
		list: operation('annotations.list'),
		create: operation('annotations.create'),
		get: operation('annotations.get'),
		update: operation('annotations.update'),
		remove: operation('annotations.remove'),
	},
	analytics: {
		attribution: operation('analytics.attribution'),
		breakdown: operation('analytics.breakdown'),
		heatmaps: operation('analytics.heatmaps'),
		journeys: operation('analytics.journeys'),
		metrics: operation('analytics.metrics'),
		expandedMetrics: operation('analytics.expandedMetrics'),
		pageviews: operation('analytics.pageviews'),
		retention: operation('analytics.retention'),
		stats: operation('analytics.stats'),
		utmMetrics: operation('analytics.utmMetrics'),
		values: operation('analytics.values'),
	},
	eventData: {
		list: operation('eventData.list'),
		pivot: operation('eventData.pivot'),
		arraySeries: operation('eventData.arraySeries'),
		dateSeries: operation('eventData.dateSeries'),
		numericSeries: operation('eventData.numericSeries'),
		numericStats: operation('eventData.numericStats'),
		propertySeries: operation('eventData.propertySeries'),
		get: operation('eventData.get'),
		events: operation('eventData.events'),
		fields: operation('eventData.fields'),
		properties: operation('eventData.properties'),
		stats: operation('eventData.stats'),
		values: operation('eventData.values'),
	},
	events: {
		list: operation('events.list'),
		series: operation('events.series'),
		stats: operation('events.stats'),
	},
	funnels: {
		list: operation('funnels.list'),
		create: operation('funnels.create'),
		get: operation('funnels.get'),
		update: operation('funnels.update'),
		remove: operation('funnels.remove'),
		savedStats: operation('funnels.savedStats'),
		stats: operation('funnels.stats'),
	},
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		get: operation('goals.get'),
		update: operation('goals.update'),
		remove: operation('goals.remove'),
		savedStats: operation('goals.savedStats'),
		stats: operation('goals.stats'),
	},
	performance: {
		chart: operation('performance.chart'),
		metrics: operation('performance.metrics'),
		stats: operation('performance.stats'),
	},
	revenue: {
		chart: operation('revenue.chart'),
		metrics: operation('revenue.metrics'),
		sessions: operation('revenue.sessions'),
		stats: operation('revenue.stats'),
	},
	segments: {
		list: operation('segments.list'),
		create: operation('segments.create'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		remove: operation('segments.remove'),
	},
	sessionData: {
		pivot: operation('sessionData.pivot'),
		arraySeries: operation('sessionData.arraySeries'),
		dateSeries: operation('sessionData.dateSeries'),
		numericSeries: operation('sessionData.numericSeries'),
		numericStats: operation('sessionData.numericStats'),
		properties: operation('sessionData.properties'),
		propertySeries: operation('sessionData.propertySeries'),
		stats: operation('sessionData.stats'),
		values: operation('sessionData.values'),
	},
	sessions: {
		list: operation('sessions.list'),
		get: operation('sessions.get'),
		activity: operation('sessions.activity'),
		properties: operation('sessions.properties'),
		stats: operation('sessions.stats'),
		weekly: operation('sessions.weekly'),
	},
};
