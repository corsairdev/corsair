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
		if (!input.success) {
			const issue = input.error.issues[0];
			const path =
				issue?.path.map(String).join('.') ||
				(issue?.code === 'invalid_union'
					? issue.errors[0]?.[0]?.path.map(String).join('.')
					: undefined) ||
				'request';
			throw new Error('Invalid Duffel ' + id + ' input at ' + path);
		}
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
	accommodationLoyaltyProgrammes: {
		listLoyaltyProgrammes: operation(
			'accommodationLoyaltyProgrammes.listLoyaltyProgrammes',
		),
	},
	accommodationReviews: { list: operation('accommodationReviews.list') },
	aircraft: {
		list: operation('aircraft.list'),
		get: operation('aircraft.get'),
	},
	airlineCredits: {
		list: operation('airlineCredits.list'),
		create: operation('airlineCredits.create'),
		get: operation('airlineCredits.get'),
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
	batchOfferRequests: {
		create: operation('batchOfferRequests.create'),
		get: operation('batchOfferRequests.get'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		cancel: operation('bookings.cancel'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
	},
	brands: {
		getBrand: operation('brands.getBrand'),
		list: operation('brands.list'),
	},
	carsBookings: {
		get: operation('carsBookings.get'),
		update: operation('carsBookings.update'),
		cancel: operation('carsBookings.cancel'),
		list: operation('carsBookings.list'),
		create: operation('carsBookings.create'),
	},
	carsQuotes: { create: operation('carsQuotes.create') },
	carsSearch: { create: operation('carsSearch.create') },
	cities: {
		list: operation('cities.list'),
		getCityById: operation('cities.getCityById'),
	},
	customerUserGroups: {
		list: operation('customerUserGroups.list'),
		create: operation('customerUserGroups.create'),
		get: operation('customerUserGroups.get'),
		update: operation('customerUserGroups.update'),
		delete: operation('customerUserGroups.delete'),
	},
	customerUsers: {
		get: operation('customerUsers.get'),
		update: operation('customerUsers.update'),
		listCustomerUser: operation('customerUsers.listCustomerUser'),
		create: operation('customerUsers.create'),
	},
	loyaltyProgrammes: {
		get: operation('loyaltyProgrammes.get'),
		list: operation('loyaltyProgrammes.list'),
	},
	negotiatedRates: {
		deleteNegotiatedRate: operation('negotiatedRates.deleteNegotiatedRate'),
		getNegotiatedRate: operation('negotiatedRates.getNegotiatedRate'),
		updateNegotiatedRate: operation('negotiatedRates.updateNegotiatedRate'),
		list: operation('negotiatedRates.list'),
		create: operation('negotiatedRates.create'),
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
		updateUsers: operation('orders.updateUsers'),
	},
	partialOfferRequests: {
		getPartialOfferRequestFaresById: operation(
			'partialOfferRequests.getPartialOfferRequestFaresById',
		),
		create: operation('partialOfferRequests.create'),
		get: operation('partialOfferRequests.get'),
	},
	payments: {
		list: operation('payments.list'),
		create: operation('payments.create'),
		get: operation('payments.get'),
	},
	places: { suggest: operation('places.suggest') },
	quotes: { create: operation('quotes.create'), get: operation('quotes.get') },
	search: { staysSearch: operation('search.staysSearch') },
	searchResult: { fetchAllRates: operation('searchResult.fetchAllRates') },
	seatMaps: { list: operation('seatMaps.list') },
	webhookDeliveries: {
		getWebhookDelivery: operation('webhookDeliveries.getWebhookDelivery'),
		getWebhookDeliveryById: operation(
			'webhookDeliveries.getWebhookDeliveryById',
		),
	},
	webhookEvents: {
		get: operation('webhookEvents.get'),
		getWebhookEvent: operation('webhookEvents.getWebhookEvent'),
		redeliver: operation('webhookEvents.redeliver'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
		ping: operation('webhooks.ping'),
	},
};
