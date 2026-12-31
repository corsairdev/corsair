import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { RepairDeskContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	repairdeskEndpointInputSchemas as inputs,
	repairdeskEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<RepairDeskContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid RepairDesk ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `RepairDesk ${id} answered in a shape this operation does not know, at ${where}.`
					: `RepairDesk accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	purchaseOrders: {
		list: operation('purchaseOrders.list'),
		create: operation('purchaseOrders.create'),
		getTotals: operation('purchaseOrders.getTotals'),
		listStatuses: operation('purchaseOrders.listStatuses'),
		createStatus: operation('purchaseOrders.createStatus'),
		get: operation('purchaseOrders.get'),
		update: operation('purchaseOrders.update'),
		setItems: operation('purchaseOrders.setItems'),
		delete: operation('purchaseOrders.delete'),
		listOpenForSupplier: operation('purchaseOrders.listOpenForSupplier'),
		updateStatus: operation('purchaseOrders.updateStatus'),
		deleteStatus: operation('purchaseOrders.deleteStatus'),
	},
	goodsReceived: {
		list: operation('goodsReceived.list'),
		getFilters: operation('goodsReceived.getFilters'),
		export: operation('goodsReceived.export'),
	},
	tickets: {
		list: operation('tickets.list'),
		listForCustomer: operation('tickets.listForCustomer'),
		get: operation('tickets.get'),
		getLinkedRecords: operation('tickets.getLinkedRecords'),
		listNotes: operation('tickets.listNotes'),
		listMessages: operation('tickets.listMessages'),
		setStatus: operation('tickets.setStatus'),
		listTimeLogs: operation('tickets.listTimeLogs'),
		logTime: operation('tickets.logTime'),
		deleteTimeLog: operation('tickets.deleteTimeLog'),
		startTimer: operation('tickets.startTimer'),
		stopTimer: operation('tickets.stopTimer'),
		listMessageTemplates: operation('tickets.listMessageTemplates'),
		deleteItem: operation('tickets.deleteItem'),
		claimPartWarranty: operation('tickets.claimPartWarranty'),
		markMessagesRead: operation('tickets.markMessagesRead'),
		deleteNote: operation('tickets.deleteNote'),
		listBundles: operation('tickets.listBundles'),
		listStatuses: operation('tickets.listStatuses'),
		addNote: operation('tickets.addNote'),
		update: operation('tickets.update'),
		create: operation('tickets.create'),
		getDetails: operation('tickets.getDetails'),
		listTags: operation('tickets.listTags'),
		convertToInvoice: operation('tickets.convertToInvoice'),
		sendEmail: operation('tickets.sendEmail'),
		sendSms: operation('tickets.sendSms'),
		uploadAttachment: operation('tickets.uploadAttachment'),
		getHistory: operation('tickets.getHistory'),
		listChanges: operation('tickets.listChanges'),
	},
	products: {
		list: operation('products.list'),
		getTotals: operation('products.getTotals'),
		search: operation('products.search'),
		get: operation('products.get'),
		delete: operation('products.delete'),
		listImages: operation('products.listImages'),
		getHistory: operation('products.getHistory'),
		getStock: operation('products.getStock'),
		getStockInStores: operation('products.getStockInStores'),
		getValuation: operation('products.getValuation'),
		listSupplierSkus: operation('products.listSupplierSkus'),
		restore: operation('products.restore'),
		setField: operation('products.setField'),
		adjustStock: operation('products.adjustStock'),
		create: operation('products.create'),
		uploadImages: operation('products.uploadImages'),
	},
	serials: {
		list: operation('serials.list'),
		add: operation('serials.add'),
		getFilters: operation('serials.getFilters'),
		deleteMany: operation('serials.deleteMany'),
		resetSold: operation('serials.resetSold'),
		setRetailPrice: operation('serials.setRetailPrice'),
		delete: operation('serials.delete'),
		setField: operation('serials.setField'),
		getHistory: operation('serials.getHistory'),
		returnLost: operation('serials.returnLost'),
	},
	tradeIns: {
		list: operation('tradeIns.list'),
		getTotals: operation('tradeIns.getTotals'),
		getFilters: operation('tradeIns.getFilters'),
		resetSoldMany: operation('tradeIns.resetSoldMany'),
		listStatuses: operation('tradeIns.listStatuses'),
		createStatus: operation('tradeIns.createStatus'),
		updateStatus: operation('tradeIns.updateStatus'),
		deleteStatus: operation('tradeIns.deleteStatus'),
		delete: operation('tradeIns.delete'),
		markInStock: operation('tradeIns.markInStock'),
		resetSold: operation('tradeIns.resetSold'),
		setStatus: operation('tradeIns.setStatus'),
		checkSerial: operation('tradeIns.checkSerial'),
		create: operation('tradeIns.create'),
		update: operation('tradeIns.update'),
		convertToProduct: operation('tradeIns.convertToProduct'),
	},
	specialOrders: {
		list: operation('specialOrders.list'),
		getFilters: operation('specialOrders.getFilters'),
		archiveMany: operation('specialOrders.archiveMany'),
		archive: operation('specialOrders.archive'),
		markReceived: operation('specialOrders.markReceived'),
		delete: operation('specialOrders.delete'),
	},
	variantAttributes: {
		list: operation('variantAttributes.list'),
		create: operation('variantAttributes.create'),
		replace: operation('variantAttributes.replace'),
		delete: operation('variantAttributes.delete'),
		checkUse: operation('variantAttributes.checkUse'),
	},
	variants: {
		list: operation('variants.list'),
		create: operation('variants.create'),
		getFilters: operation('variants.getFilters'),
		getAveragePrices: operation('variants.getAveragePrices'),
		createMany: operation('variants.createMany'),
		moveSerials: operation('variants.moveSerials'),
		update: operation('variants.update'),
	},
	services: {
		list: operation('services.list'),
		create: operation('services.create'),
		findForDevice: operation('services.findForDevice'),
		get: operation('services.get'),
		replace: operation('services.replace'),
		addDevice: operation('services.addDevice'),
		setParts: operation('services.setParts'),
	},
	devices: {
		listParts: operation('devices.listParts'),
		createBrand: operation('devices.createBrand'),
		createModel: operation('devices.createModel'),
		list: operation('devices.list'),
		listNetworks: operation('devices.listNetworks'),
		listCategories: operation('devices.listCategories'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		search: operation('customers.search'),
		findByEmail: operation('customers.findByEmail'),
		findByPhone: operation('customers.findByPhone'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		listAssets: operation('customers.listAssets'),
		findAsset: operation('customers.findAsset'),
		listGroups: operation('customers.listGroups'),
		getGroup: operation('customers.getGroup'),
		getLoyalty: operation('customers.getLoyalty'),
		adjustLoyalty: operation('customers.adjustLoyalty'),
		getStoreCredit: operation('customers.getStoreCredit'),
		adjustStoreCredit: operation('customers.adjustStoreCredit'),
		listReferralSources: operation('customers.listReferralSources'),
	},
	assets: {
		create: operation('assets.create'),
		get: operation('assets.get'),
		update: operation('assets.update'),
	},
	invoices: {
		list: operation('invoices.list'),
		listDeleted: operation('invoices.listDeleted'),
		getTotals: operation('invoices.getTotals'),
		getFilters: operation('invoices.getFilters'),
		countImported: operation('invoices.countImported'),
		restoreMany: operation('invoices.restoreMany'),
		get: operation('invoices.get'),
		restore: operation('invoices.restore'),
		create: operation('invoices.create'),
		getDueAmount: operation('invoices.getDueAmount'),
		addPayment: operation('invoices.addPayment'),
		listPaymentMethods: operation('invoices.listPaymentMethods'),
		listTaxClasses: operation('invoices.listTaxClasses'),
	},
	subscriptions: { get: operation('subscriptions.get') },
	estimates: {
		list: operation('estimates.list'),
		listStatuses: operation('estimates.listStatuses'),
		get: operation('estimates.get'),
	},
	transfers: {
		list: operation('transfers.list'),
		getTotals: operation('transfers.getTotals'),
		listStatuses: operation('transfers.listStatuses'),
		get: operation('transfers.get'),
	},
	reports: {
		getSalesSummary: operation('reports.getSalesSummary'),
		listSales: operation('reports.listSales'),
		listInventory: operation('reports.listInventory'),
		getInventoryTotals: operation('reports.getInventoryTotals'),
		listInventoryAging: operation('reports.listInventoryAging'),
		getInventoryAgingTotals: operation('reports.getInventoryAgingTotals'),
		listAdjustments: operation('reports.listAdjustments'),
		getAdjustment: operation('reports.getAdjustment'),
		listCustom: operation('reports.listCustom'),
		getCustom: operation('reports.getCustom'),
		runCustom: operation('reports.runCustom'),
		getCustomTotals: operation('reports.getCustomTotals'),
		listTransactions: operation('reports.listTransactions'),
		getCashDrawer: operation('reports.getCashDrawer'),
	},
	calls: {
		list: operation('calls.list'),
		getTotals: operation('calls.getTotals'),
		get: operation('calls.get'),
		listNotes: operation('calls.listNotes'),
	},
	sms: {
		listLogs: operation('sms.listLogs'),
		getUnread: operation('sms.getUnread'),
		listConversations: operation('sms.listConversations'),
		getConversation: operation('sms.getConversation'),
		listMessages: operation('sms.listMessages'),
	},
	employees: {
		list: operation('employees.list'),
		get: operation('employees.get'),
		listHourlyRates: operation('employees.listHourlyRates'),
		getShiftReport: operation('employees.getShiftReport'),
		getPayrollReport: operation('employees.getPayrollReport'),
	},
	appointments: {
		list: operation('appointments.list'),
		create: operation('appointments.create'),
		listDeviceOptions: operation('appointments.listDeviceOptions'),
		listLocations: operation('appointments.listLocations'),
		listRepairTypes: operation('appointments.listRepairTypes'),
		listServiceTypes: operation('appointments.listServiceTypes'),
		listTimeSlots: operation('appointments.listTimeSlots'),
	},
	inventory: {
		getOptions: operation('inventory.getOptions'),
		listChanges: operation('inventory.listChanges'),
		listSuppliers: operation('inventory.listSuppliers'),
	},
};
