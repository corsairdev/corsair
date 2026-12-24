import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MemberfulContext } from '../index';
import { routes } from './routes';
import {
	memberfulEndpointInputSchemas as inputs,
	memberfulEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MemberfulContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Memberful ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Memberful ' +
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
	members: {
		list: operation('members.list'),
		get: operation('members.get'),
		getByEmail: operation('members.getByEmail'),
		create: operation('members.create'),
		invite: operation('members.invite'),
		update: operation('members.update'),
		updateAccess: operation('members.updateAccess'),
		remove: operation('members.remove'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		listMembers: operation('subscriptions.listMembers'),
		create: operation('subscriptions.create'),
		changeExpiration: operation('subscriptions.changeExpiration'),
		setAutoRenew: operation('subscriptions.setAutoRenew'),
		addCoupon: operation('subscriptions.addCoupon'),
		remove: operation('subscriptions.remove'),
	},
	orders: { list: operation('orders.list'), get: operation('orders.get') },
	activities: { list: operation('activities.list') },
	coupons: {
		list: operation('coupons.list'),
		create: operation('coupons.create'),
		createMany: operation('coupons.createMany'),
		remove: operation('coupons.remove'),
	},
	plans: { list: operation('plans.list'), get: operation('plans.get') },
	passes: { list: operation('passes.list'), get: operation('passes.get') },
	downloads: {
		list: operation('downloads.list'),
		get: operation('downloads.get'),
	},
};
