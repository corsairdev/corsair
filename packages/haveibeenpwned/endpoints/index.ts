import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client.js';
import type { HaveIBeenPwnedContext } from '../index.js';
import { routes } from './routes.js';
import {
	haveibeenpwnedEndpointInputSchemas as inputs,
	haveibeenpwnedEndpointOutputSchemas as outputs,
} from './types.js';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HaveIBeenPwnedContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid HaveIBeenPwned ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty HaveIBeenPwned ' +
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
	subscription: { status: operation('subscription.status') },
	domains: {
		list: operation('domains.list'),
		breaches: operation('domains.breaches'),
		verifyDns: operation('domains.verifyDns'),
		verifyMeta: operation('domains.verifyMeta'),
		sendEmail: operation('domains.sendEmail'),
		remove: operation('domains.remove'),
	},
	breaches: {
		list: operation('breaches.list'),
		get: operation('breaches.get'),
		latest: operation('breaches.latest'),
	},
	dataClasses: {
		list: operation('dataClasses.list'),
		descriptions: operation('dataClasses.descriptions'),
	},
	accounts: {
		breaches: operation('accounts.breaches'),
		pastes: operation('accounts.pastes'),
		range: operation('accounts.range'),
	},
};
