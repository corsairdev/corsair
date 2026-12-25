import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MemberPressContext } from '../index';
import { routes } from './routes';
import {
	memberpressEndpointInputSchemas as inputs,
	memberpressEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['custom']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MemberPressContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid MemberPress ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty MemberPress ' + id + ' response.'
					: 'MemberPress accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
		create: operation('members.create'),
		createAndNotify: operation('members.createAndNotify'),
		update: operation('members.update'),
		updateEmail: operation('members.updateEmail'),
		remove: operation('members.remove'),
	},
	memberships: {
		list: operation('memberships.list'),
		get: operation('memberships.get'),
		create: operation('memberships.create'),
		updateText: operation('memberships.updateText'),
		update: operation('memberships.update'),
		remove: operation('memberships.remove'),
	},
	transactions: {
		list: operation('transactions.list'),
		get: operation('transactions.get'),
		create: operation('transactions.create'),
		update: operation('transactions.update'),
		refund: operation('transactions.refund'),
		refundAndCancel: operation('transactions.refundAndCancel'),
		remove: operation('transactions.remove'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
		cancel: operation('subscriptions.cancel'),
		expire: operation('subscriptions.expire'),
		remove: operation('subscriptions.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		updateText: operation('groups.updateText'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
	},
	rules: {
		list: operation('rules.list'),
		get: operation('rules.get'),
		create: operation('rules.create'),
		update: operation('rules.update'),
		remove: operation('rules.remove'),
	},
	coupons: {
		list: operation('coupons.list'),
		get: operation('coupons.get'),
		create: operation('coupons.create'),
		update: operation('coupons.update'),
		remove: operation('coupons.remove'),
	},
	reminders: {
		list: operation('reminders.list'),
		get: operation('reminders.get'),
		create: operation('reminders.create'),
		update: operation('reminders.update'),
		remove: operation('reminders.remove'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
	webhooks: {
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
	},
};
