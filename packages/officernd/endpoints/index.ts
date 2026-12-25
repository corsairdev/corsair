import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { OfficeRnDContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	officerndEndpointInputSchemas as inputs,
	officerndEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<OfficeRnDContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid OfficeRnD Flex ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so an object that reports no error means that it is done. false, 0 or a word does not.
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
					? `OfficeRnD Flex ${id} answered in a shape this operation does not know, at ${where}.`
					: `OfficeRnD Flex accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	amenities: {
		get: operation('amenities.get'),
		list: operation('amenities.list'),
	},
	assignments: {
		list: operation('assignments.list'),
		create: operation('assignments.create'),
		delete: operation('assignments.delete'),
	},
	benefits: {
		count: operation('benefits.count'),
		get: operation('benefits.get'),
		list: operation('benefits.list'),
	},
	organization: {
		getBillingSettings: operation('organization.getBillingSettings'),
		listBusinessHours: operation('organization.listBusinessHours'),
		listCustomProperties: operation('organization.listCustomProperties'),
		get: operation('organization.get'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		cancel: operation('bookings.cancel'),
		count: operation('bookings.count'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
		delete: operation('bookings.delete'),
		listOccurrences: operation('bookings.listOccurrences'),
		check: operation('bookings.check'),
	},
	charges: {
		list: operation('charges.list'),
		create: operation('charges.create'),
		update: operation('charges.update'),
		delete: operation('charges.delete'),
	},
	checkins: {
		checkIn: operation('checkins.checkIn'),
		checkOut: operation('checkins.checkOut'),
		get: operation('checkins.get'),
		list: operation('checkins.list'),
		listVisitors: operation('checkins.listVisitors'),
	},
	checkout: {
		execute: operation('checkout.execute'),
		preview: operation('checkout.preview'),
	},
	credits: {
		getCoinBalance: operation('credits.getCoinBalance'),
		list: operation('credits.list'),
		create: operation('credits.create'),
		get: operation('credits.get'),
		update: operation('credits.update'),
		delete: operation('credits.delete'),
	},
	comments: { list: operation('comments.list') },
	companies: {
		list: operation('companies.list'),
		create: operation('companies.create'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		setBilling: operation('companies.setBilling'),
		delete: operation('companies.delete'),
	},
	contracts: {
		list: operation('contracts.list'),
		create: operation('contracts.create'),
		count: operation('contracts.count'),
		get: operation('contracts.get'),
		update: operation('contracts.update'),
		delete: operation('contracts.delete'),
		sign: operation('contracts.sign'),
		terminate: operation('contracts.terminate'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		count: operation('events.count'),
		get: operation('events.get'),
		update: operation('events.update'),
		delete: operation('events.delete'),
	},
	fees: {
		list: operation('fees.list'),
		create: operation('fees.create'),
		count: operation('fees.count'),
		get: operation('fees.get'),
		update: operation('fees.update'),
		delete: operation('fees.delete'),
	},
	floors: { get: operation('floors.get'), list: operation('floors.list') },
	integrations: { get: operation('integrations.get') },
	locations: {
		get: operation('locations.get'),
		list: operation('locations.list'),
	},
	members: {
		list: operation('members.list'),
		create: operation('members.create'),
		count: operation('members.count'),
		get: operation('members.get'),
		update: operation('members.update'),
		setBilling: operation('members.setBilling'),
		delete: operation('members.delete'),
		setPortalAccess: operation('members.setPortalAccess'),
		setCompany: operation('members.setCompany'),
		setStatus: operation('members.setStatus'),
	},
	memberships: {
		list: operation('memberships.list'),
		create: operation('memberships.create'),
		count: operation('memberships.count'),
		get: operation('memberships.get'),
		update: operation('memberships.update'),
		delete: operation('memberships.delete'),
	},
	opportunities: {
		list: operation('opportunities.list'),
		create: operation('opportunities.create'),
		count: operation('opportunities.count'),
		get: operation('opportunities.get'),
		update: operation('opportunities.update'),
		delete: operation('opportunities.delete'),
		listStatuses: operation('opportunities.listStatuses'),
	},
	dayPasses: {
		list: operation('dayPasses.list'),
		create: operation('dayPasses.create'),
		get: operation('dayPasses.get'),
		update: operation('dayPasses.update'),
		delete: operation('dayPasses.delete'),
	},
	paymentDetails: {
		list: operation('paymentDetails.list'),
		delete: operation('paymentDetails.delete'),
	},
	invoices: {
		allocateCredit: operation('invoices.allocateCredit'),
		list: operation('invoices.list'),
		createOverpayment: operation('invoices.createOverpayment'),
		count: operation('invoices.count'),
		listEInvoices: operation('invoices.listEInvoices'),
		get: operation('invoices.get'),
		update: operation('invoices.update'),
		listDocuments: operation('invoices.listDocuments'),
		listPaymentMethods: operation('invoices.listPaymentMethods'),
		setAllocationAccounting: operation('invoices.setAllocationAccounting'),
	},
	plans: {
		count: operation('plans.count'),
		get: operation('plans.get'),
		list: operation('plans.list'),
	},
	posts: {
		list: operation('posts.list'),
		create: operation('posts.create'),
		get: operation('posts.get'),
		delete: operation('posts.delete'),
	},
	proposals: {
		list: operation('proposals.list'),
		createDraft: operation('proposals.createDraft'),
		get: operation('proposals.get'),
		setMetadata: operation('proposals.setMetadata'),
	},
	visits: {
		listReceptionFlows: operation('visits.listReceptionFlows'),
		list: operation('visits.list'),
		create: operation('visits.create'),
		get: operation('visits.get'),
		delete: operation('visits.delete'),
	},
	resourceRates: {
		count: operation('resourceRates.count'),
		getCancellationPolicy: operation('resourceRates.getCancellationPolicy'),
		get: operation('resourceRates.get'),
		list: operation('resourceRates.list'),
	},
	resources: {
		count: operation('resources.count'),
		get: operation('resources.get'),
		list: operation('resources.list'),
		getStatus: operation('resources.getStatus'),
		listTypes: operation('resources.listTypes'),
	},
	accounting: {
		getRevenueAccount: operation('accounting.getRevenueAccount'),
		listRevenueAccounts: operation('accounting.listRevenueAccounts'),
		getCurrency: operation('accounting.getCurrency'),
		setExchangeRate: operation('accounting.setExchangeRate'),
		listCurrencies: operation('accounting.listCurrencies'),
		getTaxRate: operation('accounting.getTaxRate'),
		listTaxRates: operation('accounting.listTaxRates'),
	},
	tickets: {
		listComments: operation('tickets.listComments'),
		addComment: operation('tickets.addComment'),
		listOptions: operation('tickets.listOptions'),
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		count: operation('tickets.count'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
	},
	users: {
		listRoles: operation('users.listRoles'),
		get: operation('users.get'),
	},
	visitors: {
		list: operation('visitors.list'),
		create: operation('visitors.create'),
		get: operation('visitors.get'),
		delete: operation('visitors.delete'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
