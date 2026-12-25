import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SimplybookContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	simplybookEndpointInputSchemas as inputs,
	simplybookEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SimplybookContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid SimplyBook.me ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
		const { empty, riskLevel } = route;
		// Nothing has to come back from this change, so any readable answer that reports no error means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `SimplyBook.me ${id} answered in a shape this operation does not know, at ${where}.`
					: `SimplyBook.me accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	company: {
		get: operation('company.get'),
		getSettings: operation('company.getSettings'),
		getPlan: operation('company.getPlan'),
		getStatistics: operation('company.getStatistics'),
		listFeatures: operation('company.listFeatures'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
		cancel: operation('bookings.cancel'),
		approve: operation('bookings.approve'),
		decline: operation('bookings.decline'),
		setStatus: operation('bookings.setStatus'),
		getLinks: operation('bookings.getLinks'),
		setComment: operation('bookings.setComment'),
		getHostMeetingLink: operation('bookings.getHostMeetingLink'),
		getMeetingLink: operation('bookings.getMeetingLink'),
		setTestResult: operation('bookings.setTestResult'),
		listFields: operation('bookings.listFields'),
		listStatuses: operation('bookings.listStatuses'),
	},
	schedule: {
		listDays: operation('schedule.listDays'),
		listSlots: operation('schedule.listSlots'),
		listAvailableSlots: operation('schedule.listAvailableSlots'),
		getFirstAvailableSlot: operation('schedule.getFirstAvailableSlot'),
		getEndTime: operation('schedule.getEndTime'),
		listTimeline: operation('schedule.listTimeline'),
	},
	calendar: { get: operation('calendar.get') },
	reports: {
		create: operation('reports.create'),
		get: operation('reports.get'),
	},
	clients: {
		list: operation('clients.list'),
		create: operation('clients.create'),
		get: operation('clients.get'),
		update: operation('clients.update'),
		delete: operation('clients.delete'),
		block: operation('clients.block'),
		unblock: operation('clients.unblock'),
		listMemberships: operation('clients.listMemberships'),
		listFields: operation('clients.listFields'),
		getFields: operation('clients.getFields'),
		setFields: operation('clients.setFields'),
		createWithFields: operation('clients.createWithFields'),
		listPaymentMethods: operation('clients.listPaymentMethods'),
	},
	services: {
		list: operation('services.list'),
		create: operation('services.create'),
		get: operation('services.get'),
		update: operation('services.update'),
		delete: operation('services.delete'),
		listProducts: operation('services.listProducts'),
		listCategories: operation('services.listCategories'),
	},
	providers: {
		list: operation('providers.list'),
		create: operation('providers.create'),
		get: operation('providers.get'),
		update: operation('providers.update'),
		delete: operation('providers.delete'),
	},
	locations: {
		list: operation('locations.list'),
		create: operation('locations.create'),
		get: operation('locations.get'),
		update: operation('locations.update'),
		delete: operation('locations.delete'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
	},
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		blockTime: operation('notes.blockTime'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
		listTypes: operation('notes.listTypes'),
		getDefaultType: operation('notes.getDefaultType'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		getLink: operation('invoices.getLink'),
		acceptPayment: operation('invoices.acceptPayment'),
		getPaymentLink: operation('invoices.getPaymentLink'),
		sendPaymentLink: operation('invoices.sendPaymentLink'),
		applyPromoCode: operation('invoices.applyPromoCode'),
		removePromoCode: operation('invoices.removePromoCode'),
		addTip: operation('invoices.addTip'),
		removeTip: operation('invoices.removeTip'),
		chargeTerminal: operation('invoices.chargeTerminal'),
		listTerminalReaders: operation('invoices.listTerminalReaders'),
		applyPackage: operation('invoices.applyPackage'),
		removePackage: operation('invoices.removePackage'),
	},
	tickets: {
		get: operation('tickets.get'),
		checkIn: operation('tickets.checkIn'),
	},
	promotions: {
		list: operation('promotions.list'),
		listGiftCards: operation('promotions.listGiftCards'),
		listCoupons: operation('promotions.listCoupons'),
		issueGiftCards: operation('promotions.issueGiftCards'),
	},
	memberships: {
		assign: operation('memberships.assign'),
		cancel: operation('memberships.cancel'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
};
