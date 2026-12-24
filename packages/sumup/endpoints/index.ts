import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SumUpContext } from '../index';
import { routes } from './routes';
import {
	sumupEndpointInputSchemas as inputs,
	sumupEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SumUpContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid SumUp ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty SumUp ' +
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
	merchants: {
		paymentMethods: operation('merchants.paymentMethods'),
		get: operation('merchants.get'),
	},
	checkouts: {
		create: operation('checkouts.create'),
		prepare: operation('checkouts.prepare'),
		list: operation('checkouts.list'),
		get: operation('checkouts.get'),
		update: operation('checkouts.update'),
		process: operation('checkouts.process'),
		deactivate: operation('checkouts.deactivate'),
	},
	customers: {
		create: operation('customers.create'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		listInstruments: operation('customers.listInstruments'),
		deactivateInstrument: operation('customers.deactivateInstrument'),
	},
	transactions: {
		refund: operation('transactions.refund'),
		refundFull: operation('transactions.refundFull'),
		get: operation('transactions.get'),
		history: operation('transactions.history'),
	},
	payouts: { list: operation('payouts.list') },
	receipts: { get: operation('receipts.get') },
	readers: {
		startGoCheckout: operation('readers.startGoCheckout'),
		list: operation('readers.list'),
		pair: operation('readers.pair'),
		get: operation('readers.get'),
		unpair: operation('readers.unpair'),
		update: operation('readers.update'),
		rename: operation('readers.rename'),
		startCheckout: operation('readers.startCheckout'),
		status: operation('readers.status'),
		getSettings: operation('readers.getSettings'),
		updateSettings: operation('readers.updateSettings'),
		terminateCheckout: operation('readers.terminateCheckout'),
		getCheckout: operation('readers.getCheckout'),
	},
	memberships: { list: operation('memberships.list') },
	members: {
		list: operation('members.list'),
		create: operation('members.create'),
		get: operation('members.get'),
		update: operation('members.update'),
		remove: operation('members.remove'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		get: operation('roles.get'),
		remove: operation('roles.remove'),
		update: operation('roles.update'),
	},
	persons: { list: operation('persons.list'), get: operation('persons.get') },
	sales: {
		list: operation('sales.list'),
		search: operation('sales.search'),
		get: operation('sales.get'),
	},
};
