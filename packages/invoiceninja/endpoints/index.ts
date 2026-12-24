import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { InvoiceNinjaContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	invoiceninjaEndpointInputSchemas as inputs,
	invoiceninjaEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<InvoiceNinjaContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Invoice Ninja ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Invoice Ninja ${id} answered in a shape this operation does not know, at ${place}.`
					: `Invoice Ninja accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	activities: {
		list: operation('activities.list'),
		getDocument: operation('activities.getDocument'),
		listForRecord: operation('activities.listForRecord'),
		addNote: operation('activities.addNote'),
	},
	bankIntegrations: {
		list: operation('bankIntegrations.list'),
		get: operation('bankIntegrations.get'),
	},
	bankTransactions: {
		list: operation('bankTransactions.list'),
		create: operation('bankTransactions.create'),
		get: operation('bankTransactions.get'),
		update: operation('bankTransactions.update'),
		archive: operation('bankTransactions.archive'),
		restore: operation('bankTransactions.restore'),
		delete: operation('bankTransactions.delete'),
		convertMatched: operation('bankTransactions.convertMatched'),
		unlink: operation('bankTransactions.unlink'),
		match: operation('bankTransactions.match'),
	},
	bankTransactionRules: {
		list: operation('bankTransactionRules.list'),
		create: operation('bankTransactionRules.create'),
		get: operation('bankTransactionRules.get'),
		update: operation('bankTransactionRules.update'),
		archive: operation('bankTransactionRules.archive'),
		restore: operation('bankTransactionRules.restore'),
		delete: operation('bankTransactionRules.delete'),
	},
	charts: {
		getTotals: operation('charts.getTotals'),
		getSummary: operation('charts.getSummary'),
		getFigure: operation('charts.getFigure'),
		getEntityTotals: operation('charts.getEntityTotals'),
		getAnalytics: operation('charts.getAnalytics'),
		getAnalyticsTotals: operation('charts.getAnalyticsTotals'),
		getForecast: operation('charts.getForecast'),
		getPaymentHabits: operation('charts.getPaymentHabits'),
		getProject: operation('charts.getProject'),
		getProjectBurnup: operation('charts.getProjectBurnup'),
	},
	companies: { getCurrent: operation('companies.getCurrent') },
	companyGateways: {
		list: operation('companyGateways.list'),
		get: operation('companyGateways.get'),
	},
	designs: {
		list: operation('designs.list'),
		create: operation('designs.create'),
		get: operation('designs.get'),
		update: operation('designs.update'),
		archive: operation('designs.archive'),
		restore: operation('designs.restore'),
		delete: operation('designs.delete'),
		setDefault: operation('designs.setDefault'),
	},
	documents: {
		list: operation('documents.list'),
		download: operation('documents.download'),
		get: operation('documents.get'),
		update: operation('documents.update'),
		setPublic: operation('documents.setPublic'),
		delete: operation('documents.delete'),
		upload: operation('documents.upload'),
	},
	emails: {
		send: operation('emails.send'),
		listForClient: operation('emails.listForClient'),
		listForDocument: operation('emails.listForDocument'),
	},
	expenseCategories: {
		list: operation('expenseCategories.list'),
		create: operation('expenseCategories.create'),
		get: operation('expenseCategories.get'),
		update: operation('expenseCategories.update'),
		archive: operation('expenseCategories.archive'),
		restore: operation('expenseCategories.restore'),
		delete: operation('expenseCategories.delete'),
	},
	expenses: {
		list: operation('expenses.list'),
		create: operation('expenses.create'),
		get: operation('expenses.get'),
		update: operation('expenses.update'),
		archive: operation('expenses.archive'),
		restore: operation('expenses.restore'),
		delete: operation('expenses.delete'),
		categorize: operation('expenses.categorize'),
		setField: operation('expenses.setField'),
	},
	groupSettings: {
		list: operation('groupSettings.list'),
		create: operation('groupSettings.create'),
		get: operation('groupSettings.get'),
		update: operation('groupSettings.update'),
		archive: operation('groupSettings.archive'),
		restore: operation('groupSettings.restore'),
		delete: operation('groupSettings.delete'),
	},
	paymentTerms: {
		list: operation('paymentTerms.list'),
		create: operation('paymentTerms.create'),
		get: operation('paymentTerms.get'),
		update: operation('paymentTerms.update'),
		archive: operation('paymentTerms.archive'),
		restore: operation('paymentTerms.restore'),
		delete: operation('paymentTerms.delete'),
	},
	account: { get: operation('account.get') },
	recurringExpenses: {
		list: operation('recurringExpenses.list'),
		create: operation('recurringExpenses.create'),
		get: operation('recurringExpenses.get'),
		update: operation('recurringExpenses.update'),
		archive: operation('recurringExpenses.archive'),
		restore: operation('recurringExpenses.restore'),
		delete: operation('recurringExpenses.delete'),
		start: operation('recurringExpenses.start'),
		stop: operation('recurringExpenses.stop'),
	},
	reports: {
		getRows: operation('reports.getRows'),
		getFile: operation('reports.getFile'),
		start: operation('reports.start'),
	},
	statics: { get: operation('statics.get') },
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		get: operation('subscriptions.get'),
		update: operation('subscriptions.update'),
		archive: operation('subscriptions.archive'),
		restore: operation('subscriptions.restore'),
		delete: operation('subscriptions.delete'),
		listSteps: operation('subscriptions.listSteps'),
	},
	schedules: {
		list: operation('schedules.list'),
		create: operation('schedules.create'),
		get: operation('schedules.get'),
		update: operation('schedules.update'),
		archive: operation('schedules.archive'),
		restore: operation('schedules.restore'),
		delete: operation('schedules.delete'),
	},
	taskStatuses: {
		list: operation('taskStatuses.list'),
		create: operation('taskStatuses.create'),
		get: operation('taskStatuses.get'),
		update: operation('taskStatuses.update'),
		archive: operation('taskStatuses.archive'),
		restore: operation('taskStatuses.restore'),
		delete: operation('taskStatuses.delete'),
	},
	taxRates: {
		list: operation('taxRates.list'),
		create: operation('taxRates.create'),
		get: operation('taxRates.get'),
		update: operation('taxRates.update'),
		archive: operation('taxRates.archive'),
		restore: operation('taxRates.restore'),
		delete: operation('taxRates.delete'),
	},
	users: { list: operation('users.list') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		archive: operation('webhooks.archive'),
		restore: operation('webhooks.restore'),
		delete: operation('webhooks.delete'),
		retry: operation('webhooks.retry'),
	},
	credits: {
		list: operation('credits.list'),
		create: operation('credits.create'),
		get: operation('credits.get'),
		update: operation('credits.update'),
		updateSent: operation('credits.updateSent'),
		archive: operation('credits.archive'),
		restore: operation('credits.restore'),
		delete: operation('credits.delete'),
		markSent: operation('credits.markSent'),
		email: operation('credits.email'),
		getPdf: operation('credits.getPdf'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		archive: operation('tags.archive'),
		restore: operation('tags.restore'),
		delete: operation('tags.delete'),
	},
	locations: {
		list: operation('locations.list'),
		create: operation('locations.create'),
		get: operation('locations.get'),
		update: operation('locations.update'),
		archive: operation('locations.archive'),
		restore: operation('locations.restore'),
		delete: operation('locations.delete'),
	},
	recurringInvoices: {
		list: operation('recurringInvoices.list'),
		create: operation('recurringInvoices.create'),
		get: operation('recurringInvoices.get'),
		update: operation('recurringInvoices.update'),
		archive: operation('recurringInvoices.archive'),
		restore: operation('recurringInvoices.restore'),
		delete: operation('recurringInvoices.delete'),
		start: operation('recurringInvoices.start'),
		stop: operation('recurringInvoices.stop'),
		sendNow: operation('recurringInvoices.sendNow'),
		setAutoBill: operation('recurringInvoices.setAutoBill'),
		setPaymentLink: operation('recurringInvoices.setPaymentLink'),
		increasePrices: operation('recurringInvoices.increasePrices'),
		updatePrices: operation('recurringInvoices.updatePrices'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		addTime: operation('tasks.addTime'),
		archive: operation('tasks.archive'),
		restore: operation('tasks.restore'),
		delete: operation('tasks.delete'),
		start: operation('tasks.start'),
		stop: operation('tasks.stop'),
		setField: operation('tasks.setField'),
		reorder: operation('tasks.reorder'),
	},
	quotes: {
		list: operation('quotes.list'),
		create: operation('quotes.create'),
		get: operation('quotes.get'),
		update: operation('quotes.update'),
		updateSent: operation('quotes.updateSent'),
		archive: operation('quotes.archive'),
		restore: operation('quotes.restore'),
		delete: operation('quotes.delete'),
		markSent: operation('quotes.markSent'),
		email: operation('quotes.email'),
		approve: operation('quotes.approve'),
		convertToInvoice: operation('quotes.convertToInvoice'),
		convertToProject: operation('quotes.convertToProject'),
		cancel: operation('quotes.cancel'),
		getPdf: operation('quotes.getPdf'),
	},
	invoices: {
		list: operation('invoices.list'),
		create: operation('invoices.create'),
		get: operation('invoices.get'),
		update: operation('invoices.update'),
		updateSent: operation('invoices.updateSent'),
		setAutoBill: operation('invoices.setAutoBill'),
		archive: operation('invoices.archive'),
		restore: operation('invoices.restore'),
		delete: operation('invoices.delete'),
		markSent: operation('invoices.markSent'),
		markPaid: operation('invoices.markPaid'),
		email: operation('invoices.email'),
		autoBill: operation('invoices.autoBill'),
		cancel: operation('invoices.cancel'),
		setPaymentLink: operation('invoices.setPaymentLink'),
		getPdf: operation('invoices.getPdf'),
		getDeliveryNote: operation('invoices.getDeliveryNote'),
		createPaymentSchedule: operation('invoices.createPaymentSchedule'),
		deletePaymentSchedule: operation('invoices.deletePaymentSchedule'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		archive: operation('projects.archive'),
		restore: operation('projects.restore'),
		delete: operation('projects.delete'),
		draftInvoice: operation('projects.draftInvoice'),
	},
	vendors: {
		list: operation('vendors.list'),
		create: operation('vendors.create'),
		get: operation('vendors.get'),
		update: operation('vendors.update'),
		setContacts: operation('vendors.setContacts'),
		archive: operation('vendors.archive'),
		restore: operation('vendors.restore'),
		delete: operation('vendors.delete'),
	},
	payments: {
		list: operation('payments.list'),
		create: operation('payments.create'),
		get: operation('payments.get'),
		update: operation('payments.update'),
		apply: operation('payments.apply'),
		refund: operation('payments.refund'),
		archive: operation('payments.archive'),
		restore: operation('payments.restore'),
		delete: operation('payments.delete'),
		email: operation('payments.email'),
	},
	clients: {
		list: operation('clients.list'),
		create: operation('clients.create'),
		get: operation('clients.get'),
		update: operation('clients.update'),
		setContacts: operation('clients.setContacts'),
		archive: operation('clients.archive'),
		restore: operation('clients.restore'),
		delete: operation('clients.delete'),
		assignGroup: operation('clients.assignGroup'),
		setField: operation('clients.setField'),
		getStatement: operation('clients.getStatement'),
		emailStatement: operation('clients.emailStatement'),
		listDocuments: operation('clients.listDocuments'),
	},
	purchaseOrders: {
		list: operation('purchaseOrders.list'),
		create: operation('purchaseOrders.create'),
		get: operation('purchaseOrders.get'),
		update: operation('purchaseOrders.update'),
		updateSent: operation('purchaseOrders.updateSent'),
		archive: operation('purchaseOrders.archive'),
		restore: operation('purchaseOrders.restore'),
		delete: operation('purchaseOrders.delete'),
		markSent: operation('purchaseOrders.markSent'),
		email: operation('purchaseOrders.email'),
		createExpense: operation('purchaseOrders.createExpense'),
		addToInventory: operation('purchaseOrders.addToInventory'),
		cancel: operation('purchaseOrders.cancel'),
		getPdf: operation('purchaseOrders.getPdf'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		get: operation('products.get'),
		update: operation('products.update'),
		setStock: operation('products.setStock'),
		archive: operation('products.archive'),
		restore: operation('products.restore'),
		delete: operation('products.delete'),
	},
};
