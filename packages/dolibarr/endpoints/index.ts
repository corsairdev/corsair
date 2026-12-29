import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DolibarrContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	dolibarrEndpointInputSchemas as inputs,
	dolibarrEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<DolibarrContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Dolibarr ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Dolibarr ${id} answered in a shape this operation does not know, at ${where}.`
					: `Dolibarr accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	users: {
		me: operation('users.me'),
		list: operation('users.list'),
		get: operation('users.get'),
	},
	groups: { list: operation('groups.list'), get: operation('groups.get') },
	setup: {
		getVersion: operation('setup.getVersion'),
		getCompany: operation('setup.getCompany'),
		listModules: operation('setup.listModules'),
		listDictionary: operation('setup.listDictionary'),
		listCustomFields: operation('setup.listCustomFields'),
	},
	thirdparties: {
		list: operation('thirdparties.list'),
		create: operation('thirdparties.create'),
		get: operation('thirdparties.get'),
		update: operation('thirdparties.update'),
		delete: operation('thirdparties.delete'),
		merge: operation('thirdparties.merge'),
		listRepresentatives: operation('thirdparties.listRepresentatives'),
		addRepresentative: operation('thirdparties.addRepresentative'),
		removeRepresentative: operation('thirdparties.removeRepresentative'),
		getOutstanding: operation('thirdparties.getOutstanding'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		updateEmail: operation('contacts.updateEmail'),
		delete: operation('contacts.delete'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		get: operation('products.get'),
		update: operation('products.update'),
		delete: operation('products.delete'),
		getStock: operation('products.getStock'),
		listComponents: operation('products.listComponents'),
		addComponent: operation('products.addComponent'),
		removeComponent: operation('products.removeComponent'),
		listPurchasePrices: operation('products.listPurchasePrices'),
		setPurchasePrice: operation('products.setPurchasePrice'),
		deletePurchasePrice: operation('products.deletePurchasePrice'),
	},
	warehouses: {
		list: operation('warehouses.list'),
		create: operation('warehouses.create'),
		get: operation('warehouses.get'),
		update: operation('warehouses.update'),
		delete: operation('warehouses.delete'),
		listProducts: operation('warehouses.listProducts'),
	},
	stockMovements: {
		list: operation('stockMovements.list'),
		create: operation('stockMovements.create'),
		get: operation('stockMovements.get'),
	},
	proposals: {
		list: operation('proposals.list'),
		create: operation('proposals.create'),
		get: operation('proposals.get'),
		update: operation('proposals.update'),
		delete: operation('proposals.delete'),
		addLine: operation('proposals.addLine'),
		updateLine: operation('proposals.updateLine'),
		deleteLine: operation('proposals.deleteLine'),
		validate: operation('proposals.validate'),
		setToDraft: operation('proposals.setToDraft'),
		close: operation('proposals.close'),
		setInvoiced: operation('proposals.setInvoiced'),
	},
	orders: {
		list: operation('orders.list'),
		create: operation('orders.create'),
		get: operation('orders.get'),
		update: operation('orders.update'),
		delete: operation('orders.delete'),
		addLine: operation('orders.addLine'),
		updateLine: operation('orders.updateLine'),
		deleteLine: operation('orders.deleteLine'),
		createFromProposal: operation('orders.createFromProposal'),
		validate: operation('orders.validate'),
		setToDraft: operation('orders.setToDraft'),
		close: operation('orders.close'),
		reopen: operation('orders.reopen'),
		setInvoiced: operation('orders.setInvoiced'),
	},
	invoices: {
		list: operation('invoices.list'),
		create: operation('invoices.create'),
		get: operation('invoices.get'),
		update: operation('invoices.update'),
		delete: operation('invoices.delete'),
		addLine: operation('invoices.addLine'),
		updateLine: operation('invoices.updateLine'),
		deleteLine: operation('invoices.deleteLine'),
		createFromOrder: operation('invoices.createFromOrder'),
		validate: operation('invoices.validate'),
		setToDraft: operation('invoices.setToDraft'),
		markPaid: operation('invoices.markPaid'),
		markUnpaid: operation('invoices.markUnpaid'),
		listPayments: operation('invoices.listPayments'),
		addPayment: operation('invoices.addPayment'),
	},
	supplierInvoices: {
		list: operation('supplierInvoices.list'),
		create: operation('supplierInvoices.create'),
		get: operation('supplierInvoices.get'),
		update: operation('supplierInvoices.update'),
		delete: operation('supplierInvoices.delete'),
		addLine: operation('supplierInvoices.addLine'),
		updateLine: operation('supplierInvoices.updateLine'),
		deleteLine: operation('supplierInvoices.deleteLine'),
		validate: operation('supplierInvoices.validate'),
		setToDraft: operation('supplierInvoices.setToDraft'),
		markPaid: operation('supplierInvoices.markPaid'),
		markUnpaid: operation('supplierInvoices.markUnpaid'),
		listPayments: operation('supplierInvoices.listPayments'),
		addPayment: operation('supplierInvoices.addPayment'),
	},
	supplierOrders: {
		list: operation('supplierOrders.list'),
		create: operation('supplierOrders.create'),
		get: operation('supplierOrders.get'),
		update: operation('supplierOrders.update'),
		delete: operation('supplierOrders.delete'),
		addLine: operation('supplierOrders.addLine'),
		validate: operation('supplierOrders.validate'),
		approve: operation('supplierOrders.approve'),
		markOrdered: operation('supplierOrders.markOrdered'),
		receive: operation('supplierOrders.receive'),
	},
	shipments: {
		list: operation('shipments.list'),
		create: operation('shipments.create'),
		get: operation('shipments.get'),
		update: operation('shipments.update'),
		delete: operation('shipments.delete'),
		validate: operation('shipments.validate'),
		close: operation('shipments.close'),
	},
	contracts: {
		list: operation('contracts.list'),
		create: operation('contracts.create'),
		get: operation('contracts.get'),
		update: operation('contracts.update'),
		delete: operation('contracts.delete'),
		addLine: operation('contracts.addLine'),
		updateLine: operation('contracts.updateLine'),
		deleteLine: operation('contracts.deleteLine'),
		activateLine: operation('contracts.activateLine'),
		deactivateLine: operation('contracts.deactivateLine'),
		validate: operation('contracts.validate'),
		close: operation('contracts.close'),
	},
	interventions: {
		list: operation('interventions.list'),
		create: operation('interventions.create'),
		get: operation('interventions.get'),
		update: operation('interventions.update'),
		delete: operation('interventions.delete'),
		addLine: operation('interventions.addLine'),
		updateLine: operation('interventions.updateLine'),
		deleteLine: operation('interventions.deleteLine'),
		validate: operation('interventions.validate'),
		setToDraft: operation('interventions.setToDraft'),
		close: operation('interventions.close'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		get: operation('projects.get'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
		validate: operation('projects.validate'),
		listTime: operation('projects.listTime'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		listTime: operation('tasks.listTime'),
		addTime: operation('tasks.addTime'),
		updateTime: operation('tasks.updateTime'),
		deleteTime: operation('tasks.deleteTime'),
	},
	recordContacts: {
		list: operation('recordContacts.list'),
		add: operation('recordContacts.add'),
		remove: operation('recordContacts.remove'),
	},
	tickets: {
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
		delete: operation('tickets.delete'),
		addMessage: operation('tickets.addMessage'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		delete: operation('events.delete'),
	},
	bankAccounts: {
		list: operation('bankAccounts.list'),
		get: operation('bankAccounts.get'),
		getBalance: operation('bankAccounts.getBalance'),
		listLines: operation('bankAccounts.listLines'),
		addLine: operation('bankAccounts.addLine'),
		transfer: operation('bankAccounts.transfer'),
	},
	expenseReports: {
		list: operation('expenseReports.list'),
		create: operation('expenseReports.create'),
		get: operation('expenseReports.get'),
		update: operation('expenseReports.update'),
		delete: operation('expenseReports.delete'),
		addLine: operation('expenseReports.addLine'),
		updateLine: operation('expenseReports.updateLine'),
		deleteLine: operation('expenseReports.deleteLine'),
		validate: operation('expenseReports.validate'),
		approve: operation('expenseReports.approve'),
		refuse: operation('expenseReports.refuse'),
		setToDraft: operation('expenseReports.setToDraft'),
		cancel: operation('expenseReports.cancel'),
		markPaid: operation('expenseReports.markPaid'),
	},
	leave: {
		list: operation('leave.list'),
		create: operation('leave.create'),
		get: operation('leave.get'),
		update: operation('leave.update'),
		delete: operation('leave.delete'),
		validate: operation('leave.validate'),
		approve: operation('leave.approve'),
		refuse: operation('leave.refuse'),
		cancel: operation('leave.cancel'),
		reopen: operation('leave.reopen'),
	},
	members: {
		list: operation('members.list'),
		create: operation('members.create'),
		get: operation('members.get'),
		update: operation('members.update'),
		updateLogin: operation('members.updateLogin'),
		setStatus: operation('members.setStatus'),
		delete: operation('members.delete'),
		listSubscriptions: operation('members.listSubscriptions'),
		addSubscription: operation('members.addSubscription'),
		listTypes: operation('members.listTypes'),
	},
	categories: {
		list: operation('categories.list'),
		create: operation('categories.create'),
		get: operation('categories.get'),
		update: operation('categories.update'),
		delete: operation('categories.delete'),
		listRecords: operation('categories.listRecords'),
		listForRecord: operation('categories.listForRecord'),
		addRecord: operation('categories.addRecord'),
		removeRecord: operation('categories.removeRecord'),
	},
	documents: {
		list: operation('documents.list'),
		delete: operation('documents.delete'),
		download: operation('documents.download'),
		upload: operation('documents.upload'),
		buildPdf: operation('documents.buildPdf'),
	},
	articles: {
		list: operation('articles.list'),
		create: operation('articles.create'),
		get: operation('articles.get'),
		update: operation('articles.update'),
		delete: operation('articles.delete'),
		validate: operation('articles.validate'),
		cancel: operation('articles.cancel'),
	},
};
