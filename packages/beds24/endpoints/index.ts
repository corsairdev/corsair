import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { Beds24Context } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	beds24EndpointInputSchemas as inputs,
	beds24EndpointOutputSchemas as outputs,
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
): CorsairEndpoint<Beds24Context, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Beds24 ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([, value]) => value !== undefined,
			),
		);
		const raw = await send(ctx.key, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. A blank answer, true, or an object that reports no error means that it is done.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Beds24 ${id} answered in a shape this operation does not know, at ${where}.`
					: `Beds24 accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		update: operation('bookings.update'),
		changeStay: operation('bookings.changeStay'),
		deleteInfoItem: operation('bookings.deleteInfoItem'),
		delete: operation('bookings.delete'),
	},
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		addNote: operation('messages.addNote'),
		setRead: operation('messages.setRead'),
		setAllRead: operation('messages.setAllRead'),
	},
	invoices: { list: operation('invoices.list') },
	inventory: {
		listOffers: operation('inventory.listOffers'),
		listAvailability: operation('inventory.listAvailability'),
		listUnitBookings: operation('inventory.listUnitBookings'),
	},
	calendar: {
		list: operation('calendar.list'),
		update: operation('calendar.update'),
	},
	fixedPrices: {
		list: operation('fixedPrices.list'),
		create: operation('fixedPrices.create'),
		update: operation('fixedPrices.update'),
	},
	accounts: {
		list: operation('accounts.list'),
		update: operation('accounts.update'),
	},
	properties: {
		list: operation('properties.list'),
		create: operation('properties.create'),
		update: operation('properties.update'),
	},
	channels: {
		getSettings: operation('channels.getSettings'),
		updateSettings: operation('channels.updateSettings'),
	},
	airbnb: {
		listUsers: operation('airbnb.listUsers'),
		listListings: operation('airbnb.listListings'),
		listReviews: operation('airbnb.listReviews'),
		importListing: operation('airbnb.importListing'),
		connectRoom: operation('airbnb.connectRoom'),
		disconnectRoom: operation('airbnb.disconnectRoom'),
	},
	bookingcom: {
		report: operation('bookingcom.report'),
		listReviews: operation('bookingcom.listReviews'),
	},
	payments: {
		createCheckout: operation('payments.createCheckout'),
		charge: operation('payments.charge'),
		refund: operation('payments.refund'),
		release: operation('payments.release'),
		capture: operation('payments.capture'),
		detachCard: operation('payments.detachCard'),
		listCards: operation('payments.listCards'),
		listCharges: operation('payments.listCharges'),
	},
};
