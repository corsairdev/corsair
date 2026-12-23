import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HostawayContext } from '../index';
import { routes } from './routes';
import {
	hostawayEndpointInputSchemas as inputs,
	hostawayEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HostawayContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Hostaway ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Hostaway ' +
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
	listings: {
		clearCollection: operation('listings.clearCollection'),
		list: operation('listings.list'),
		create: operation('listings.create'),
		get: operation('listings.get'),
		update: operation('listings.update'),
		remove: operation('listings.remove'),
		addImages: operation('listings.addImages'),
		exportToAirbnb: operation('listings.exportToAirbnb'),
	},
	listingFeeSettings: {
		get: operation('listingFeeSettings.get'),
		create: operation('listingFeeSettings.create'),
		update: operation('listingFeeSettings.update'),
		remove: operation('listingFeeSettings.remove'),
	},
	agreements: {
		get: operation('agreements.get'),
		update: operation('agreements.update'),
		remove: operation('agreements.remove'),
		duplicate: operation('agreements.duplicate'),
	},
	pricing: {
		get: operation('pricing.get'),
		update: operation('pricing.update'),
	},
	listingUnits: { list: operation('listingUnits.list') },
	cancellationPolicies: {
		list: operation('cancellationPolicies.list'),
		create: operation('cancellationPolicies.create'),
		listAirbnb: operation('cancellationPolicies.listAirbnb'),
		listBooking: operation('cancellationPolicies.listBooking'),
		listMarriott: operation('cancellationPolicies.listMarriott'),
		listVrbo: operation('cancellationPolicies.listVrbo'),
		get: operation('cancellationPolicies.get'),
		update: operation('cancellationPolicies.update'),
		remove: operation('cancellationPolicies.remove'),
	},
	reservations: {
		list: operation('reservations.list'),
		create: operation('reservations.create'),
		get: operation('reservations.get'),
		update: operation('reservations.update'),
		remove: operation('reservations.remove'),
		listLogs: operation('reservations.listLogs'),
		cancel: operation('reservations.cancel'),
		cancelInvalidCard: operation('reservations.cancelInvalidCard'),
		reportNoShow: operation('reservations.reportNoShow'),
		listPaymentMethods: operation('reservations.listPaymentMethods'),
		getAgreement: operation('reservations.getAgreement'),
		listConversations: operation('reservations.listConversations'),
	},
	calendar: {
		calculatePrice: operation('calendar.calculatePrice'),
		get: operation('calendar.get'),
		update: operation('calendar.update'),
		updateIntervals: operation('calendar.updateIntervals'),
	},
	financeFields: {
		list: operation('financeFields.list'),
		update: operation('financeFields.update'),
	},
	paymentCards: {
		addPaymentMethodId: operation('paymentCards.addPaymentMethodId'),
		setDefault: operation('paymentCards.setDefault'),
		reportInvalidCard: operation('paymentCards.reportInvalidCard'),
	},
	messageTemplates: {
		listForReservation: operation('messageTemplates.listForReservation'),
		getForReservation: operation('messageTemplates.getForReservation'),
		list: operation('messageTemplates.list'),
		get: operation('messageTemplates.get'),
	},
	conversations: {
		list: operation('conversations.list'),
		get: operation('conversations.get'),
	},
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		get: operation('messages.get'),
	},
	amenities: { list: operation('amenities.list') },
	bedTypes: { list: operation('bedTypes.list') },
	propertyTypes: { list: operation('propertyTypes.list') },
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		remove: operation('customFields.remove'),
		changeVisibility: operation('customFields.changeVisibility'),
	},
	countries: { list: operation('countries.list') },
	currencies: { list: operation('currencies.list') },
	languages: { list: operation('languages.list') },
	timezones: { list: operation('timezones.list') },
	stripe: {
		getListingPublicKey: operation('stripe.getListingPublicKey'),
		createSetupIntent: operation('stripe.createSetupIntent'),
	},
	standardFields: { list: operation('standardFields.list') },
	calculatedFields: { list: operation('calculatedFields.list') },
	financeCustomFormula: { list: operation('financeCustomFormula.list') },
	reports: {
		downloadStandard: operation('reports.downloadStandard'),
		downloadConsolidated: operation('reports.downloadConsolidated'),
		downloadCalculated: operation('reports.downloadCalculated'),
		downloadListingFinancials: operation('reports.downloadListingFinancials'),
	},
	accountTaxSettings: { list: operation('accountTaxSettings.list') },
	listingTaxSettings: { get: operation('listingTaxSettings.get') },
	ownerStatements: {
		list: operation('ownerStatements.list'),
		get: operation('ownerStatements.get'),
	},
	expenses: {
		list: operation('expenses.list'),
		create: operation('expenses.create'),
		get: operation('expenses.get'),
		remove: operation('expenses.remove'),
		update: operation('expenses.update'),
	},
	reviews: {
		list: operation('reviews.list'),
		get: operation('reviews.get'),
		respond: operation('reviews.respond'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	userGroups: { list: operation('userGroups.list') },
	guestPayments: {
		list: operation('guestPayments.list'),
		get: operation('guestPayments.get'),
		create: operation('guestPayments.create'),
		update: operation('guestPayments.update'),
		refund: operation('guestPayments.refund'),
		listRules: operation('guestPayments.listRules'),
	},
	coupons: { list: operation('coupons.list') },
	reservationCoupons: {
		create: operation('reservationCoupons.create'),
		list: operation('reservationCoupons.list'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		remove: operation('webhooks.remove'),
	},
	seasonalRules: {
		list: operation('seasonalRules.list'),
		listIntervals: operation('seasonalRules.listIntervals'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		remove: operation('tasks.remove'),
	},
};
