import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DuffelContext } from '../index';
import { routes } from './routes';
import {
	duffelEndpointInputSchemas as inputs,
	duffelEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DuffelContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Duffel ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Duffel ' +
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
	airlines: {
		list: operation('airlines.list'),
		get: operation('airlines.get'),
	},
	accommodation: {
		suggest: operation('accommodation.suggest'),
		get: operation('accommodation.get'),
		list: operation('accommodation.list'),
	},
	aircraft: {
		list: operation('aircraft.list'),
		get: operation('aircraft.get'),
	},
	airlineInitiatedChanges: {
		update: operation('airlineInitiatedChanges.update'),
		list: operation('airlineInitiatedChanges.list'),
		accept: operation('airlineInitiatedChanges.accept'),
	},
	airports: {
		list: operation('airports.list'),
		get: operation('airports.get'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		cancel: operation('bookings.cancel'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
	},
	loyaltyProgrammes: {
		get: operation('loyaltyProgrammes.get'),
		list: operation('loyaltyProgrammes.list'),
	},
	offerRequests: {
		get: operation('offerRequests.get'),
		list: operation('offerRequests.list'),
		create: operation('offerRequests.create'),
	},
	offers: {
		get: operation('offers.get'),
		updateOfferPassengerById: operation('offers.updateOfferPassengerById'),
		price: operation('offers.price'),
		getUpsellOffers: operation('offers.getUpsellOffers'),
		list: operation('offers.list'),
	},
	orderCancellations: {
		list: operation('orderCancellations.list'),
		create: operation('orderCancellations.create'),
		get: operation('orderCancellations.get'),
		confirm: operation('orderCancellations.confirm'),
	},
	orderChangeOffers: {
		listForRequest: operation('orderChangeOffers.listForRequest'),
		get: operation('orderChangeOffers.get'),
	},
	orderChangeRequests: {
		get: operation('orderChangeRequests.get'),
		create: operation('orderChangeRequests.create'),
	},
	orderChanges: {
		get: operation('orderChanges.get'),
		confirm: operation('orderChanges.confirm'),
		create: operation('orderChanges.create'),
	},
	orders: {
		get: operation('orders.get'),
		update: operation('orders.update'),
		list: operation('orders.list'),
		create: operation('orders.create'),
		addServices: operation('orders.addServices'),
		price: operation('orders.price'),
		listAvailableServices: operation('orders.listAvailableServices'),
	},
	payments: {
		list: operation('payments.list'),
		create: operation('payments.create'),
		get: operation('payments.get'),
	},
	places: { suggest: operation('places.suggest') },
	quotes: { create: operation('quotes.create'), get: operation('quotes.get') },
	seatMaps: { list: operation('seatMaps.list') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
	},
};
