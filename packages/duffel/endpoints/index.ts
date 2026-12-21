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
		getAirlines: operation('airlines.getAirlines'),
		getAirlineById: operation('airlines.getAirlineById'),
	},
	accommodation: {
		getAccommodationSuggestions: operation(
			'accommodation.getAccommodationSuggestions',
		),
		getAccommodation: operation('accommodation.getAccommodation'),
		listAccommodation: operation('accommodation.listAccommodation'),
	},
	aircraft: {
		getAircraft: operation('aircraft.getAircraft'),
		getAircraftById: operation('aircraft.getAircraftById'),
	},
	airlineInitiatedChanges: {
		updateAirlineInitiatedChanges: operation(
			'airlineInitiatedChanges.updateAirlineInitiatedChanges',
		),
		getAirlineInitiatedChanges: operation(
			'airlineInitiatedChanges.getAirlineInitiatedChanges',
		),
		acceptAirlineInitiatedChanges: operation(
			'airlineInitiatedChanges.acceptAirlineInitiatedChanges',
		),
	},
	airports: {
		getAirports: operation('airports.getAirports'),
		getAirportById: operation('airports.getAirportById'),
	},
	bookings: {
		listBookings: operation('bookings.listBookings'),
		createBooking: operation('bookings.createBooking'),
		cancelBooking: operation('bookings.cancelBooking'),
		getBooking: operation('bookings.getBooking'),
		updateBooking: operation('bookings.updateBooking'),
	},
	loyaltyProgrammes: {
		getLoyaltyProgrammeById: operation(
			'loyaltyProgrammes.getLoyaltyProgrammeById',
		),
		getLoyaltyProgrammes: operation('loyaltyProgrammes.getLoyaltyProgrammes'),
	},
	offerRequests: {
		getOfferRequestById: operation('offerRequests.getOfferRequestById'),
		getOfferRequests: operation('offerRequests.getOfferRequests'),
		createOfferRequest: operation('offerRequests.createOfferRequest'),
	},
	offers: {
		getOfferById: operation('offers.getOfferById'),
		updateOfferPassengerById: operation('offers.updateOfferPassengerById'),
		priceOffer: operation('offers.priceOffer'),
		getUpsellOffers: operation('offers.getUpsellOffers'),
		getOffers: operation('offers.getOffers'),
	},
	orderCancellations: {
		getOrderCancellations: operation(
			'orderCancellations.getOrderCancellations',
		),
		createOrderCancellation: operation(
			'orderCancellations.createOrderCancellation',
		),
		getOrderCancellationById: operation(
			'orderCancellations.getOrderCancellationById',
		),
		confirmOrderCancellation: operation(
			'orderCancellations.confirmOrderCancellation',
		),
	},
	orderChangeOffers: {
		getOrderChangeOffersByOrderChangeRequestId: operation(
			'orderChangeOffers.getOrderChangeOffersByOrderChangeRequestId',
		),
		getOrderChangeOfferById: operation(
			'orderChangeOffers.getOrderChangeOfferById',
		),
	},
	orderChangeRequests: {
		getOrderChangeRequestById: operation(
			'orderChangeRequests.getOrderChangeRequestById',
		),
		createOrderChangeRequest: operation(
			'orderChangeRequests.createOrderChangeRequest',
		),
	},
	orderChanges: {
		getOrderChangeById: operation('orderChanges.getOrderChangeById'),
		confirmOrderChange: operation('orderChanges.confirmOrderChange'),
		createOrderChange: operation('orderChanges.createOrderChange'),
	},
	orders: {
		getOrderById: operation('orders.getOrderById'),
		updateOrderById: operation('orders.updateOrderById'),
		getOrders: operation('orders.getOrders'),
		createOrder: operation('orders.createOrder'),
		createOrderServices: operation('orders.createOrderServices'),
		priceOrder: operation('orders.priceOrder'),
		getOrderAvailableServices: operation('orders.getOrderAvailableServices'),
	},
	payments: {
		getPayments: operation('payments.getPayments'),
		createPayment: operation('payments.createPayment'),
		getPaymentById: operation('payments.getPaymentById'),
	},
	places: { getPlaceSuggestions: operation('places.getPlaceSuggestions') },
	quotes: {
		createQuote: operation('quotes.createQuote'),
		getQuote: operation('quotes.getQuote'),
	},
	seatMaps: { getSeatMaps: operation('seatMaps.getSeatMaps') },
	webhooks: {
		getWebhook: operation('webhooks.getWebhook'),
		createWebhook: operation('webhooks.createWebhook'),
		updateWebhook: operation('webhooks.updateWebhook'),
	},
};
