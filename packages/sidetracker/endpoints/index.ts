import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SidetrackerContext } from '../index';
import { routes } from './routes';
import {
	sidetrackerEndpointInputSchemas as inputs,
	sidetrackerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SidetrackerContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Sidetracker ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Sidetracker ' +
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
	lists: {
		list: operation('lists.list'),
		get: operation('lists.get'),
		delete: operation('lists.delete'),
		create: operation('lists.create'),
	},
	qrcodes: { create: operation('qrcodes.create') },
	rows: {
		add: operation('rows.add'),
		delete: operation('rows.delete'),
		deleteBySession: operation('rows.deleteBySession'),
		get: operation('rows.get'),
		update: operation('rows.update'),
	},
	sessions: {
		listConversions: operation('sessions.listConversions'),
		delete: operation('sessions.delete'),
		get: operation('sessions.get'),
		update: operation('sessions.update'),
		list: operation('sessions.list'),
	},
	notes: {
		delete: operation('notes.delete'),
		get: operation('notes.get'),
		add: operation('notes.add'),
		list: operation('notes.list'),
	},
	visits: {
		delete: operation('visits.delete'),
		get: operation('visits.get'),
		list: operation('visits.list'),
	},
	triggers: { execute: operation('triggers.execute') },
};
export { endpoints as sidetrackerEndpointsNested };
