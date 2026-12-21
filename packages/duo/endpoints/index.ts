import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DuoContext } from '../index';
import { routes } from './routes';
import {
	duoEndpointInputSchemas as inputs,
	duoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DuoContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Duo ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Duo ' +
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
	billing: {
		edition: operation('billing.edition'),
		telephonyCredits: operation('billing.telephonyCredits'),
		userLimit: operation('billing.userLimit'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		groups: operation('users.groups'),
		phones: operation('users.phones'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		users: operation('groups.users'),
	},
	phones: { list: operation('phones.list'), get: operation('phones.get') },
	endpoints: {
		list: operation('endpoints.list'),
		get: operation('endpoints.get'),
	},
	registeredDevices: {
		list: operation('registeredDevices.list'),
		blocked: operation('registeredDevices.blocked'),
		get: operation('registeredDevices.get'),
	},
	admins: {
		list: operation('admins.list'),
		get: operation('admins.get'),
		allowedAuthMethods: operation('admins.allowedAuthMethods'),
	},
	administrativeUnits: {
		list: operation('administrativeUnits.list'),
		get: operation('administrativeUnits.get'),
	},
	info: {
		summary: operation('info.summary'),
		dashboardSummary: operation('info.dashboardSummary'),
		telephonyCreditsUsed: operation('info.telephonyCreditsUsed'),
	},
};
