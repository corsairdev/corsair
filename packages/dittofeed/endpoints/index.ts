import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DittofeedContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	dittofeedEndpointInputSchemas as inputs,
	dittofeedEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DittofeedContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Dittofeed ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a blank answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && blank(raw))
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Dittofeed ${id} answered in a shape this operation does not know, at ${place}.`
					: `Dittofeed accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	users: {
		list: operation('users.list'),
		count: operation('users.count'),
		listSubscriptions: operation('users.listSubscriptions'),
		delete: operation('users.delete'),
	},
	events: {
		list: operation('events.list'),
		listTraits: operation('events.listTraits'),
		listProperties: operation('events.listProperties'),
		identify: operation('events.identify'),
		track: operation('events.track'),
		group: operation('events.group'),
		batch: operation('events.batch'),
	},
	userProperties: {
		list: operation('userProperties.list'),
		create: operation('userProperties.create'),
		update: operation('userProperties.update'),
		delete: operation('userProperties.delete'),
		setStatus: operation('userProperties.setStatus'),
	},
	segments: {
		list: operation('segments.list'),
		create: operation('segments.create'),
		update: operation('segments.update'),
		setStatus: operation('segments.setStatus'),
		addUsers: operation('segments.addUsers'),
		replaceUsers: operation('segments.replaceUsers'),
		importUsers: operation('segments.importUsers'),
		clear: operation('segments.clear'),
		getManualStatus: operation('segments.getManualStatus'),
		export: operation('segments.export'),
		delete: operation('segments.delete'),
	},
	journeys: {
		list: operation('journeys.list'),
		create: operation('journeys.create'),
		update: operation('journeys.update'),
		setStatus: operation('journeys.setStatus'),
		delete: operation('journeys.delete'),
		getStats: operation('journeys.getStats'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		delete: operation('templates.delete'),
		render: operation('templates.render'),
		sendTest: operation('templates.sendTest'),
		send: operation('templates.send'),
	},
	subscriptionGroups: {
		list: operation('subscriptionGroups.list'),
		create: operation('subscriptionGroups.create'),
		update: operation('subscriptionGroups.update'),
		delete: operation('subscriptionGroups.delete'),
		setSubscriptions: operation('subscriptionGroups.setSubscriptions'),
		importUsers: operation('subscriptionGroups.importUsers'),
	},
	broadcasts: {
		list: operation('broadcasts.list'),
		create: operation('broadcasts.create'),
		update: operation('broadcasts.update'),
		start: operation('broadcasts.start'),
		pause: operation('broadcasts.pause'),
		resume: operation('broadcasts.resume'),
		cancel: operation('broadcasts.cancel'),
		archive: operation('broadcasts.archive'),
		recomputeSegment: operation('broadcasts.recomputeSegment'),
		execute: operation('broadcasts.execute'),
	},
	deliveries: {
		list: operation('deliveries.list'),
		count: operation('deliveries.count'),
		export: operation('deliveries.export'),
	},
	groups: {
		listUsers: operation('groups.listUsers'),
		listByUser: operation('groups.listByUser'),
	},
	computedProperties: {
		listPeriods: operation('computedProperties.listPeriods'),
		recompute: operation('computedProperties.recompute'),
	},
	analysis: {
		getChart: operation('analysis.getChart'),
		getSummary: operation('analysis.getSummary'),
		getJourneyStats: operation('analysis.getJourneyStats'),
	},
	writeKeys: {
		list: operation('writeKeys.list'),
		create: operation('writeKeys.create'),
		delete: operation('writeKeys.delete'),
	},
	settings: {
		setDefaultEmailProvider: operation('settings.setDefaultEmailProvider'),
	},
};
