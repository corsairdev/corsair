import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { EvolizContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	evolizEndpointInputSchemas as inputs,
	evolizEndpointOutputSchemas as outputs,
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

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<EvolizContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Evoliz ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Evoliz ${id} answered in a shape this operation does not know, at ${where}.`
					: `Evoliz accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	clients: {
		list: operation('clients.list'),
		create: operation('clients.create'),
		createMany: operation('clients.createMany'),
		get: operation('clients.get'),
		update: operation('clients.update'),
		setBilling: operation('clients.setBilling'),
	},
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
	},
	settings: {
		listSaleConditions: operation('settings.listSaleConditions'),
		addSaleConditions: operation('settings.addSaleConditions'),
		updateSaleConditions: operation('settings.updateSaleConditions'),
		deleteSaleConditions: operation('settings.deleteSaleConditions'),
		getFeatures: operation('settings.getFeatures'),
		getPdf: operation('settings.getPdf'),
		setPdfLogo: operation('settings.setPdfLogo'),
		listPaymentTypes: operation('settings.listPaymentTypes'),
		getPaymentType: operation('settings.getPaymentType'),
		listUnitCodes: operation('settings.listUnitCodes'),
		getUnitCode: operation('settings.getUnitCode'),
		listVatRates: operation('settings.listVatRates'),
		enableVatRate: operation('settings.enableVatRate'),
		getVatRate: operation('settings.getVatRate'),
		disableVatRate: operation('settings.disableVatRate'),
		listAvailableVatRates: operation('settings.listAvailableVatRates'),
		listPaymentTerms: operation('settings.listPaymentTerms'),
		getPaymentTerm: operation('settings.getPaymentTerm'),
		getDocumentNumbers: operation('settings.getDocumentNumbers'),
		setDocumentNumbers: operation('settings.setDocumentNumbers'),
	},
	clientContacts: {
		list: operation('clientContacts.list'),
		create: operation('clientContacts.create'),
		get: operation('clientContacts.get'),
		update: operation('clientContacts.update'),
		setConsent: operation('clientContacts.setConsent'),
	},
	clientAddresses: {
		list: operation('clientAddresses.list'),
		create: operation('clientAddresses.create'),
		get: operation('clientAddresses.get'),
		update: operation('clientAddresses.update'),
	},
	prospectContacts: {
		list: operation('prospectContacts.list'),
		create: operation('prospectContacts.create'),
		get: operation('prospectContacts.get'),
	},
	deliveries: {
		list: operation('deliveries.list'),
		create: operation('deliveries.create'),
		get: operation('deliveries.get'),
		replace: operation('deliveries.replace'),
		delete: operation('deliveries.delete'),
		invoice: operation('deliveries.invoice'),
		sendByEmail: operation('deliveries.sendByEmail'),
		setTemplate: operation('deliveries.setTemplate'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
		delete: operation('payments.delete'),
		notifyPlatform: operation('payments.notifyPlatform'),
	},
	purchaseClassifications: {
		list: operation('purchaseClassifications.list'),
		create: operation('purchaseClassifications.create'),
		get: operation('purchaseClassifications.get'),
		update: operation('purchaseClassifications.update'),
		delete: operation('purchaseClassifications.delete'),
	},
	purchaseAllocations: {
		list: operation('purchaseAllocations.list'),
		create: operation('purchaseAllocations.create'),
		get: operation('purchaseAllocations.get'),
		update: operation('purchaseAllocations.update'),
		delete: operation('purchaseAllocations.delete'),
	},
	invoices: {
		list: operation('invoices.list'),
		create: operation('invoices.create'),
		finalize: operation('invoices.finalize'),
		credit: operation('invoices.credit'),
		creditPart: operation('invoices.creditPart'),
		get: operation('invoices.get'),
		replace: operation('invoices.replace'),
		setTemplate: operation('invoices.setTemplate'),
		delete: operation('invoices.delete'),
		updateProgress: operation('invoices.updateProgress'),
		addItems: operation('invoices.addItems'),
		deleteItem: operation('invoices.deleteItem'),
		sendByEmail: operation('invoices.sendByEmail'),
		listPayments: operation('invoices.listPayments'),
		addPayment: operation('invoices.addPayment'),
		listBonusPayments: operation('invoices.listBonusPayments'),
		addBonusPayment: operation('invoices.addBonusPayment'),
		listElectronicAddresses: operation('invoices.listElectronicAddresses'),
		setElectronicAddress: operation('invoices.setElectronicAddress'),
		transmit: operation('invoices.transmit'),
	},
	advances: {
		list: operation('advances.list'),
		listPayments: operation('advances.listPayments'),
		addPayment: operation('advances.addPayment'),
		get: operation('advances.get'),
		credit: operation('advances.credit'),
		setElectronicAddress: operation('advances.setElectronicAddress'),
		transmit: operation('advances.transmit'),
		listElectronicAddresses: operation('advances.listElectronicAddresses'),
	},
	credits: {
		list: operation('credits.list'),
		create: operation('credits.create'),
		get: operation('credits.get'),
		replace: operation('credits.replace'),
		setTemplate: operation('credits.setTemplate'),
		delete: operation('credits.delete'),
		finalize: operation('credits.finalize'),
		sendByEmail: operation('credits.sendByEmail'),
		setElectronicAddress: operation('credits.setElectronicAddress'),
		transmit: operation('credits.transmit'),
		listElectronicAddresses: operation('credits.listElectronicAddresses'),
	},
	purchases: {
		list: operation('purchases.list'),
		create: operation('purchases.create'),
		get: operation('purchases.get'),
		setLocked: operation('purchases.setLocked'),
		refuse: operation('purchases.refuse'),
	},
	saleClassifications: {
		list: operation('saleClassifications.list'),
		create: operation('saleClassifications.create'),
		get: operation('saleClassifications.get'),
		update: operation('saleClassifications.update'),
		delete: operation('saleClassifications.delete'),
	},
	saleAllocations: {
		list: operation('saleAllocations.list'),
		create: operation('saleAllocations.create'),
		get: operation('saleAllocations.get'),
		update: operation('saleAllocations.update'),
		delete: operation('saleAllocations.delete'),
	},
	supplierCredits: {
		list: operation('supplierCredits.list'),
		get: operation('supplierCredits.get'),
		setLocked: operation('supplierCredits.setLocked'),
		refuse: operation('supplierCredits.refuse'),
	},
	inbox: {
		list: operation('inbox.list'),
		upload: operation('inbox.upload'),
		listMine: operation('inbox.listMine'),
		refuse: operation('inbox.refuse'),
	},
	supplierOrders: {
		list: operation('supplierOrders.list'),
		create: operation('supplierOrders.create'),
		get: operation('supplierOrders.get'),
		replace: operation('supplierOrders.replace'),
		setTemplate: operation('supplierOrders.setTemplate'),
	},
	receipts: {
		list: operation('receipts.list'),
		create: operation('receipts.create'),
		get: operation('receipts.get'),
		replace: operation('receipts.replace'),
		setTemplate: operation('receipts.setTemplate'),
	},
	reports: {
		listOverdueInvoices: operation('reports.listOverdueInvoices'),
		listOverdueBills: operation('reports.listOverdueBills'),
		getTurnover: operation('reports.getTurnover'),
	},
	journals: {
		getTrialBalance: operation('journals.getTrialBalance'),
		getGeneralLedger: operation('journals.getGeneralLedger'),
		getPurchases: operation('journals.getPurchases'),
		getMiscellaneous: operation('journals.getMiscellaneous'),
		getOpeningBalance: operation('journals.getOpeningBalance'),
		getBanks: operation('journals.getBanks'),
		getSales: operation('journals.getSales'),
		getCash: operation('journals.getCash'),
		getFec: operation('journals.getFec'),
	},
	files: {
		listLinked: operation('files.listLinked'),
		getDocument: operation('files.getDocument'),
		listAttachments: operation('files.listAttachments'),
		addAttachment: operation('files.addAttachment'),
		getAttachment: operation('files.getAttachment'),
	},
	banks: {
		list: operation('banks.list'),
		create: operation('banks.create'),
		get: operation('banks.get'),
		update: operation('banks.update'),
		listItems: operation('banks.listItems'),
		getItem: operation('banks.getItem'),
		setItemLocked: operation('banks.setItemLocked'),
	},
	analyticAxes: {
		list: operation('analyticAxes.list'),
		get: operation('analyticAxes.get'),
	},
	articles: {
		list: operation('articles.list'),
		create: operation('articles.create'),
		createMany: operation('articles.createMany'),
		get: operation('articles.get'),
		update: operation('articles.update'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		setEnabled: operation('users.setEnabled'),
	},
	prospects: {
		list: operation('prospects.list'),
		create: operation('prospects.create'),
		get: operation('prospects.get'),
		makeClient: operation('prospects.makeClient'),
	},
	saleOrders: {
		list: operation('saleOrders.list'),
		create: operation('saleOrders.create'),
		get: operation('saleOrders.get'),
		replace: operation('saleOrders.replace'),
		setTemplate: operation('saleOrders.setTemplate'),
		invoice: operation('saleOrders.invoice'),
		invoiceProgress: operation('saleOrders.invoiceProgress'),
		createAdvance: operation('saleOrders.createAdvance'),
	},
	quotes: {
		list: operation('quotes.list'),
		create: operation('quotes.create'),
		get: operation('quotes.get'),
		replace: operation('quotes.replace'),
		setTemplate: operation('quotes.setTemplate'),
		delete: operation('quotes.delete'),
		invoice: operation('quotes.invoice'),
		invoiceProgress: operation('quotes.invoiceProgress'),
		createAdvance: operation('quotes.createAdvance'),
		sendByEmail: operation('quotes.sendByEmail'),
	},
	accounts: {
		list: operation('accounts.list'),
		create: operation('accounts.create'),
		get: operation('accounts.get'),
		update: operation('accounts.update'),
		delete: operation('accounts.delete'),
	},
	integrations: { getInqom: operation('integrations.getInqom') },
	events: { list: operation('events.list'), get: operation('events.get') },
	documentTemplates: {
		list: operation('documentTemplates.list'),
		get: operation('documentTemplates.get'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		create: operation('suppliers.create'),
		createWithBankDetails: operation('suppliers.createWithBankDetails'),
		get: operation('suppliers.get'),
	},
	supplierContacts: {
		list: operation('supplierContacts.list'),
		create: operation('supplierContacts.create'),
		get: operation('supplierContacts.get'),
		update: operation('supplierContacts.update'),
		setConsent: operation('supplierContacts.setConsent'),
	},
	cashRegisters: {
		list: operation('cashRegisters.list'),
		get: operation('cashRegisters.get'),
		listEntries: operation('cashRegisters.listEntries'),
		addEntry: operation('cashRegisters.addEntry'),
		getEntry: operation('cashRegisters.getEntry'),
	},
	reminders: {
		create: operation('reminders.create'),
		sendByEmail: operation('reminders.sendByEmail'),
	},
};
