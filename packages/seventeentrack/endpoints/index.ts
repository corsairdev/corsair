import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SeventeentrackContext } from '../index';
import { routes } from './routes';
import {
	seventeentrackEndpointInputSchemas as inputs,
	seventeentrackEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SeventeentrackContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid 17TRACK ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty 17TRACK ' +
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
	account: { getQuota: operation('account.getQuota') },
	tracking: {
		register: operation('tracking.register'),
		get: operation('tracking.get'),
		getRealTime: operation('tracking.getRealTime'),
		list: operation('tracking.list'),
		push: operation('tracking.push'),
		changeCarrier: operation('tracking.changeCarrier'),
		edit: operation('tracking.edit'),
		updateTranslation: operation('tracking.updateTranslation'),
		stop: operation('tracking.stop'),
		restart: operation('tracking.restart'),
		delete: operation('tracking.delete'),
	},
	airCargo: {
		register: operation('airCargo.register'),
		get: operation('airCargo.get'),
		list: operation('airCargo.list'),
		push: operation('airCargo.push'),
		stop: operation('airCargo.stop'),
		restart: operation('airCargo.restart'),
		delete: operation('airCargo.delete'),
	},
};
