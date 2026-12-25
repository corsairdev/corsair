import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AxonautContext } from '../index';
import { routes } from './routes';
import {
	axonautEndpointInputSchemas as inputs,
	axonautEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return place([...(issue?.path ?? []), ...extra])
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['custom_fields']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return end < 0 ? path : path.slice(0, end + 1);
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AxonautContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Axonaut ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Axonaut ' + id + ' response.'
					: 'Axonaut accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	account: { get: operation('account.get') },
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		create: operation('companies.create'),
		update: operation('companies.update'),
		updateBilling: operation('companies.updateBilling'),
		replaceCategories: operation('companies.replaceCategories'),
		remove: operation('companies.remove'),
		getMandateLink: operation('companies.getMandateLink'),
		listMandates: operation('companies.listMandates'),
	},
	companyCategories: {
		list: operation('companyCategories.list'),
		create: operation('companyCategories.create'),
	},
	addresses: {
		list: operation('addresses.list'),
		create: operation('addresses.create'),
		update: operation('addresses.update'),
		remove: operation('addresses.remove'),
	},
	contacts: {
		list: operation('contacts.list'),
		listByCompany: operation('contacts.listByCompany'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		setEmail: operation('contacts.setEmail'),
		setBillingContact: operation('contacts.setBillingContact'),
		remove: operation('contacts.remove'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		get: operation('suppliers.get'),
		create: operation('suppliers.create'),
	},
	documents: {
		list: operation('documents.list'),
		get: operation('documents.get'),
		download: operation('documents.download'),
		create: operation('documents.create'),
		update: operation('documents.update'),
	},
	bankTransactions: { list: operation('bankTransactions.list') },
	bankAccounts: { list: operation('bankAccounts.list') },
	quotes: {
		list: operation('quotes.list'),
		listByCompany: operation('quotes.listByCompany'),
		get: operation('quotes.get'),
		create: operation('quotes.create'),
		update: operation('quotes.update'),
		accept: operation('quotes.accept'),
		refuse: operation('quotes.refuse'),
	},
	orders: {
		list: operation('orders.list'),
		listByCompany: operation('orders.listByCompany'),
		get: operation('orders.get'),
		create: operation('orders.create'),
		createRecurring: operation('orders.createRecurring'),
		update: operation('orders.update'),
		updateBilling: operation('orders.updateBilling'),
		remove: operation('orders.remove'),
	},
	orderForecasts: {
		list: operation('orderForecasts.list'),
		get: operation('orderForecasts.get'),
		create: operation('orderForecasts.create'),
		update: operation('orderForecasts.update'),
		remove: operation('orderForecasts.remove'),
	},
	invoices: {
		list: operation('invoices.list'),
		listByCompany: operation('invoices.listByCompany'),
		get: operation('invoices.get'),
		download: operation('invoices.download'),
		create: operation('invoices.create'),
	},
	themes: { list: operation('themes.list') },
	invoicePayments: {
		list: operation('invoicePayments.list'),
		create: operation('invoicePayments.create'),
	},
	deliveryNotes: {
		list: operation('deliveryNotes.list'),
		get: operation('deliveryNotes.get'),
		download: operation('deliveryNotes.download'),
		create: operation('deliveryNotes.create'),
	},
	expenses: {
		list: operation('expenses.list'),
		get: operation('expenses.get'),
		create: operation('expenses.create'),
		update: operation('expenses.update'),
	},
	expensePayments: {
		list: operation('expensePayments.list'),
		create: operation('expensePayments.create'),
	},
	supplierOrders: {
		list: operation('supplierOrders.list'),
		get: operation('supplierOrders.get'),
		create: operation('supplierOrders.create'),
	},
	orderForms: {
		list: operation('orderForms.list'),
		get: operation('orderForms.get'),
		create: operation('orderForms.create'),
		download: operation('orderForms.download'),
		markSent: operation('orderForms.markSent'),
	},
	supplierDeliveries: {
		list: operation('supplierDeliveries.list'),
		get: operation('supplierDeliveries.get'),
		receive: operation('supplierDeliveries.receive'),
		removeReceipt: operation('supplierDeliveries.removeReceipt'),
	},
	journalEntries: {
		list: operation('journalEntries.list'),
		get: operation('journalEntries.get'),
	},
	accountingCodes: {
		list: operation('accountingCodes.list'),
		create: operation('accountingCodes.create'),
	},
	taxRates: { list: operation('taxRates.list') },
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		create: operation('products.create'),
		update: operation('products.update'),
		updatePricing: operation('products.updatePricing'),
		getStock: operation('products.getStock'),
		setStock: operation('products.setStock'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		remove: operation('projects.remove'),
		listTypes: operation('projects.listTypes'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		remove: operation('tasks.remove'),
		listTypes: operation('tasks.listTypes'),
		listStatuses: operation('tasks.listStatuses'),
	},
	timeEntries: {
		list: operation('timeEntries.list'),
		listByTask: operation('timeEntries.listByTask'),
		listByTicket: operation('timeEntries.listByTicket'),
		create: operation('timeEntries.create'),
		update: operation('timeEntries.update'),
		remove: operation('timeEntries.remove'),
	},
	opportunities: {
		list: operation('opportunities.list'),
		listByCompany: operation('opportunities.listByCompany'),
		get: operation('opportunities.get'),
		create: operation('opportunities.create'),
		update: operation('opportunities.update'),
		markWon: operation('opportunities.markWon'),
		markLost: operation('opportunities.markLost'),
		remove: operation('opportunities.remove'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		create: operation('pipelines.create'),
	},
	events: {
		list: operation('events.list'),
		listByCompany: operation('events.listByCompany'),
		create: operation('events.create'),
		send: operation('events.send'),
	},
	tickets: {
		list: operation('tickets.list'),
		get: operation('tickets.get'),
		create: operation('tickets.create'),
		update: operation('tickets.update'),
		replaceTags: operation('tickets.replaceTags'),
		addComment: operation('tickets.addComment'),
	},
	customFields: { list: operation('customFields.list') },
	users: { list: operation('users.list') },
	credits: { getHistory: operation('credits.getHistory') },
	languages: { list: operation('languages.list') },
	staff: {
		list: operation('staff.list'),
		get: operation('staff.get'),
		setHourlyCost: operation('staff.setHourlyCost'),
	},
	absences: { list: operation('absences.list') },
	payslips: { list: operation('payslips.list') },
};
