import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FathomAnalyticsContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	fathomanalyticsEndpointInputSchemas as inputs,
	fathomanalyticsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FathomAnalyticsContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Fathom Analytics ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Fathom Analytics ${id} answered in a shape this operation does not know, at ${place}.`
					: `Fathom Analytics accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: {
		get: operation('account.get'),
		getToken: operation('account.getToken'),
	},
	sites: {
		list: operation('sites.list'),
		create: operation('sites.create'),
		get: operation('sites.get'),
		update: operation('sites.update'),
		setSharing: operation('sites.setSharing'),
		delete: operation('sites.delete'),
	},
	events: {
		list: operation('events.list'),
		resetCurrency: operation('events.resetCurrency'),
		setCurrency: operation('events.setCurrency'),
	},
	milestones: {
		list: operation('milestones.list'),
		create: operation('milestones.create'),
		get: operation('milestones.get'),
		update: operation('milestones.update'),
		delete: operation('milestones.delete'),
	},
	reports: {
		traffic: operation('reports.traffic'),
		events: operation('reports.events'),
		currentVisitors: operation('reports.currentVisitors'),
	},
};
