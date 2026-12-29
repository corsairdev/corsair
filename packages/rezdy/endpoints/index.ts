import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RezdyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	rezdyEndpointInputSchemas as inputs,
	rezdyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RezdyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Rezdy ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		// A record that was read comes back whole: what only the read has, and its empty values, stay here.
		const route: Route = routes[id];
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([name, value]) =>
					value !== undefined &&
					!route.readOnly?.includes(name) &&
					!(value === null && route.noNull?.includes(name)),
			),
		);
		const raw = await send(ctx.key, id, given);
		const output = outputs[id].safeParse(raw);
		const { riskLevel } = route;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Rezdy ${id} answered in a shape this operation does not know, at ${where}.`
					: `Rezdy accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	availability: {
		list: operation('availability.list'),
		create: operation('availability.create'),
		updateRange: operation('availability.updateRange'),
		update: operation('availability.update'),
		delete: operation('availability.delete'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		quote: operation('bookings.quote'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
		cancel: operation('bookings.cancel'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		listProducts: operation('categories.listProducts'),
		addProduct: operation('categories.addProduct'),
		removeProduct: operation('categories.removeProduct'),
	},
	companies: {
		getByAlias: operation('companies.getByAlias'),
		getByName: operation('companies.getByName'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		get: operation('customers.get'),
		delete: operation('customers.delete'),
	},
	extras: {
		list: operation('extras.list'),
		create: operation('extras.create'),
		get: operation('extras.get'),
		update: operation('extras.update'),
		delete: operation('extras.delete'),
	},
	checkins: {
		getItem: operation('checkins.getItem'),
		setItem: operation('checkins.setItem'),
		clearItem: operation('checkins.clearItem'),
		getSession: operation('checkins.getSession'),
		setSession: operation('checkins.setSession'),
		clearSession: operation('checkins.clearSession'),
	},
	pickups: {
		list: operation('pickups.list'),
		create: operation('pickups.create'),
		get: operation('pickups.get'),
		update: operation('pickups.update'),
		delete: operation('pickups.delete'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		listMarketplace: operation('products.listMarketplace'),
		get: operation('products.get'),
		update: operation('products.update'),
		delete: operation('products.delete'),
		addImage: operation('products.addImage'),
		deleteImage: operation('products.deleteImage'),
		listPickups: operation('products.listPickups'),
	},
	rates: {
		list: operation('rates.list'),
		get: operation('rates.get'),
		setProduct: operation('rates.setProduct'),
		removeProduct: operation('rates.removeProduct'),
	},
	resources: {
		list: operation('resources.list'),
		listForSession: operation('resources.listForSession'),
		assign: operation('resources.assign'),
		unassign: operation('resources.unassign'),
		listSessions: operation('resources.listSessions'),
	},
	vouchers: {
		list: operation('vouchers.list'),
		get: operation('vouchers.get'),
	},
};
