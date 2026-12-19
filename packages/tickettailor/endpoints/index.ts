import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TicketTailorContext } from '../index';
import { routes } from './routes';
import {
	tickettailorEndpointInputSchemas as inputs,
	tickettailorEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TicketTailorContext, Input<K>, Output<K>> {
	const { method, path } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid Ticket Tailor ' + id + ' input');
		const raw = await send(ctx.key, id, method, path, input.data);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Ticket Tailor ' +
					id +
					' response.' +
					(method === 'GET' ? '' : ' Check the outcome before retrying.'),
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
		getApiKey: operation('account.getApiKey'),
		overview: operation('account.overview'),
		ping: operation('account.ping'),
	},
	bundles: {
		create: operation('bundles.create'),
		delete: operation('bundles.delete'),
		update: operation('bundles.update'),
	},
	checkIns: {
		create: operation('checkIns.create'),
		list: operation('checkIns.list'),
	},
	checkoutFormElements: {
		get: operation('checkoutFormElements.get'),
		list: operation('checkoutFormElements.list'),
		update: operation('checkoutFormElements.update'),
	},
	checkoutForms: { list: operation('checkoutForms.list') },
	discountCodes: {
		create: operation('discountCodes.create'),
		delete: operation('discountCodes.delete'),
		get: operation('discountCodes.get'),
		list: operation('discountCodes.list'),
		update: operation('discountCodes.update'),
	},
	eventSeries: {
		changeStatus: operation('eventSeries.changeStatus'),
		create: operation('eventSeries.create'),
		delete: operation('eventSeries.delete'),
		duplicate: operation('eventSeries.duplicate'),
		get: operation('eventSeries.get'),
		list: operation('eventSeries.list'),
		update: operation('eventSeries.update'),
	},
	events: { get: operation('events.get'), list: operation('events.list') },
	holds: {
		create: operation('holds.create'),
		delete: operation('holds.delete'),
		get: operation('holds.get'),
		list: operation('holds.list'),
		update: operation('holds.update'),
	},
	issuedMemberships: {
		create: operation('issuedMemberships.create'),
		get: operation('issuedMemberships.get'),
		getPhotoLink: operation('issuedMemberships.getPhotoLink'),
		list: operation('issuedMemberships.list'),
		redeem: operation('issuedMemberships.redeem'),
		update: operation('issuedMemberships.update'),
		void: operation('issuedMemberships.void'),
	},
	issuedTickets: {
		create: operation('issuedTickets.create'),
		get: operation('issuedTickets.get'),
		list: operation('issuedTickets.list'),
		void: operation('issuedTickets.void'),
	},
	membershipTypes: {
		create: operation('membershipTypes.create'),
		delete: operation('membershipTypes.delete'),
		get: operation('membershipTypes.get'),
		list: operation('membershipTypes.list'),
		update: operation('membershipTypes.update'),
	},
	occurrences: {
		create: operation('occurrences.create'),
		delete: operation('occurrences.delete'),
		get: operation('occurrences.get'),
		list: operation('occurrences.list'),
		update: operation('occurrences.update'),
	},
	orders: {
		confirmPayment: operation('orders.confirmPayment'),
		get: operation('orders.get'),
		list: operation('orders.list'),
		update: operation('orders.update'),
	},
	ordersV2: {
		get: operation('ordersV2.get'),
		list: operation('ordersV2.list'),
		update: operation('ordersV2.update'),
	},
	overrides: {
		create: operation('overrides.create'),
		list: operation('overrides.list'),
		update: operation('overrides.update'),
	},
	products: {
		create: operation('products.create'),
		delete: operation('products.delete'),
		get: operation('products.get'),
		list: operation('products.list'),
		update: operation('products.update'),
	},
	stores: {
		get: operation('stores.get'),
		list: operation('stores.list'),
		update: operation('stores.update'),
	},
	ticketGroups: {
		create: operation('ticketGroups.create'),
		delete: operation('ticketGroups.delete'),
		update: operation('ticketGroups.update'),
	},
	ticketTypes: {
		create: operation('ticketTypes.create'),
		delete: operation('ticketTypes.delete'),
		update: operation('ticketTypes.update'),
	},
	voucherCodes: {
		list: operation('voucherCodes.list'),
		void: operation('voucherCodes.void'),
	},
	vouchers: {
		create: operation('vouchers.create'),
		delete: operation('vouchers.delete'),
		get: operation('vouchers.get'),
		list: operation('vouchers.list'),
		update: operation('vouchers.update'),
	},
	waitlistSignups: {
		delete: operation('waitlistSignups.delete'),
		list: operation('waitlistSignups.list'),
	},
};
