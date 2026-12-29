import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BigcartelContext } from '../index';
import { routes } from './routes';
import {
	bigcartelEndpointInputSchemas as inputs,
	bigcartelEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BigcartelContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bigcartel ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(
			{
				token: ctx.key,
				shopId: await ctx.keys?.get_shop_id(),
				userAgent: ctx.options.userAgent,
			},
			id,
			// The schema was selected by operation ID, so its keys differ at runtime.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bigcartel ' +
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
	account: {
		current: operation('account.current'),
		get: operation('account.get'),
	},
	scripts: {
		getConfig: operation('scripts.getConfig'),
		replaceConfig: operation('scripts.replaceConfig'),
	},
	artists: {
		list: operation('artists.list'),
		get: operation('artists.get'),
		create: operation('artists.create'),
		update: operation('artists.update'),
		reorder: operation('artists.reorder'),
		delete: operation('artists.delete'),
	},
	carts: {
		listAbandoned: operation('carts.listAbandoned'),
		getAbandoned: operation('carts.getAbandoned'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		create: operation('categories.create'),
		update: operation('categories.update'),
		reorder: operation('categories.reorder'),
		delete: operation('categories.delete'),
	},
	countries: { list: operation('countries.list') },
	discounts: {
		list: operation('discounts.list'),
		get: operation('discounts.get'),
		create: operation('discounts.create'),
		update: operation('discounts.update'),
		delete: operation('discounts.delete'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		update: operation('orders.update'),
	},
	pages: {
		list: operation('pages.list'),
		get: operation('pages.get'),
		create: operation('pages.create'),
		update: operation('pages.update'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		update: operation('products.update'),
		editText: operation('products.editText'),
		reorder: operation('products.reorder'),
	},
	shipments: {
		list: operation('shipments.list'),
		get: operation('shipments.get'),
		create: operation('shipments.create'),
		update: operation('shipments.update'),
		delete: operation('shipments.delete'),
	},
};
