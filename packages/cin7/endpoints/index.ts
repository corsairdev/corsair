import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { Cin7Context } from '../index';
import {
	attachToFamily,
	attachToOrder,
	attachToProduct,
	attachToPurchase,
	attachToSale,
	fileMeta,
	fileSchemas,
} from './files';
import { writable } from './read-only';
import { routes } from './routes';
import {
	cin7EndpointInputSchemas as inputs,
	cin7EndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

// Cin7's own field names are safe to show. Any other key is the caller's text.
let known: Set<string> | undefined;
function refusedName(issue?: z.core.$ZodIssue) {
	if (issue?.code !== 'unrecognized_keys') return '';
	known ??= new Set(
		JSON.stringify(
			[inputs, outputs].map((schemas) =>
				Object.values(schemas).map((schema) =>
					z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
				),
			),
		).match(/[A-Za-z]\w*(?=":)/g),
	);
	const names = issue.keys.filter((key) => known?.has(key));
	return names.length ? ' (' + names.slice(0, 5).join(', ') + ')' : '';
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<Cin7Context, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(writable(id, args));
		if (!input.success)
			throw new Error(
				'Invalid Cin7 Core ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					refusedName(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
			routes[id],
		);
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Cin7 Core ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Cin7 Core accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = {
	...fileMeta,
	...(Object.fromEntries(
		ids.map((id) => {
			const { description, riskLevel } = routes[id];
			return [id, { description, riskLevel }];
		}),
	) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> }),
};
// Named, because the compiler can't write a type of this size in full.
type Schemas = typeof fileSchemas & {
	[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
};
export const endpointSchemas: Schemas = {
	...fileSchemas,
	...(Object.fromEntries(
		ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
	) as {
		[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
	}),
};

const account = { get: operation('account.get') };
const companyAddresses = {
	list: operation('companyAddresses.list'),
	create: operation('companyAddresses.create'),
	update: operation('companyAddresses.update'),
	delete: operation('companyAddresses.delete'),
};
const companyContacts = {
	list: operation('companyContacts.list'),
	create: operation('companyContacts.create'),
	update: operation('companyContacts.update'),
	delete: operation('companyContacts.delete'),
};
const customers = {
	list: operation('customers.list'),
	create: operation('customers.create'),
	update: operation('customers.update'),
	listCredits: operation('customers.listCredits'),
	listTemplates: operation('customers.listTemplates'),
	setTemplate: operation('customers.setTemplate'),
	deleteTemplate: operation('customers.deleteTemplate'),
};
const suppliers = {
	list: operation('suppliers.list'),
	create: operation('suppliers.create'),
	update: operation('suppliers.update'),
	listDeposits: operation('suppliers.listDeposits'),
};
const products = {
	list: operation('products.list'),
	create: operation('products.create'),
	update: operation('products.update'),
	listAvailability: operation('products.listAvailability'),
	listAttachments: operation('products.listAttachments'),
	deleteAttachment: operation('products.deleteAttachment'),
	attachFile: attachToProduct,
};
const productSuppliers = {
	list: operation('productSuppliers.list'),
	create: operation('productSuppliers.create'),
	update: operation('productSuppliers.update'),
	delete: operation('productSuppliers.delete'),
};
const productFamilies = {
	list: operation('productFamilies.list'),
	create: operation('productFamilies.create'),
	update: operation('productFamilies.update'),
	listAttachments: operation('productFamilies.listAttachments'),
	deleteAttachment: operation('productFamilies.deleteAttachment'),
	attachFile: attachToFamily,
};
const customPrices = {
	create: operation('customPrices.create'),
	update: operation('customPrices.update'),
	delete: operation('customPrices.delete'),
};
const priceTiers = { list: operation('priceTiers.list') };
const deals = {
	list: operation('deals.list'),
	create: operation('deals.create'),
	update: operation('deals.update'),
};
const discounts = {
	list: operation('discounts.list'),
	create: operation('discounts.create'),
	update: operation('discounts.update'),
};
const categories = {
	list: operation('categories.list'),
	create: operation('categories.create'),
	update: operation('categories.update'),
	delete: operation('categories.delete'),
};
const brands = {
	list: operation('brands.list'),
	create: operation('brands.create'),
	update: operation('brands.update'),
	delete: operation('brands.delete'),
};
const units = {
	list: operation('units.list'),
	create: operation('units.create'),
	update: operation('units.update'),
	delete: operation('units.delete'),
};
const attributeSets = {
	list: operation('attributeSets.list'),
	create: operation('attributeSets.create'),
	update: operation('attributeSets.update'),
	delete: operation('attributeSets.delete'),
};
const locations = {
	list: operation('locations.list'),
	create: operation('locations.create'),
	update: operation('locations.update'),
	delete: operation('locations.delete'),
};
const carriers = {
	list: operation('carriers.list'),
	create: operation('carriers.create'),
	update: operation('carriers.update'),
	delete: operation('carriers.delete'),
};
const paymentTerms = {
	list: operation('paymentTerms.list'),
	create: operation('paymentTerms.create'),
	update: operation('paymentTerms.update'),
	delete: operation('paymentTerms.delete'),
};
const taxes = {
	list: operation('taxes.list'),
	create: operation('taxes.create'),
	update: operation('taxes.update'),
};
const accounts = {
	list: operation('accounts.list'),
	create: operation('accounts.create'),
	update: operation('accounts.update'),
	delete: operation('accounts.delete'),
};
const bankAccounts = { list: operation('bankAccounts.list') };
const fixedAssetTypes = {
	list: operation('fixedAssetTypes.list'),
	create: operation('fixedAssetTypes.create'),
	update: operation('fixedAssetTypes.update'),
};
const templates = { list: operation('templates.list') };
const transactions = { list: operation('transactions.list') };
const shipZones = {
	list: operation('shipZones.list'),
	create: operation('shipZones.create'),
	update: operation('shipZones.update'),
	delete: operation('shipZones.delete'),
	isEnabled: operation('shipZones.isEnabled'),
	setEnabled: operation('shipZones.setEnabled'),
};
const sales = {
	list: operation('sales.list'),
	get: operation('sales.get'),
	create: operation('sales.create'),
	update: operation('sales.update'),
	void: operation('sales.void'),
	undo: operation('sales.undo'),
	getQuote: operation('sales.getQuote'),
	saveQuoteDraft: operation('sales.saveQuoteDraft'),
	saveQuote: operation('sales.saveQuote'),
	getOrder: operation('sales.getOrder'),
	saveOrderDraft: operation('sales.saveOrderDraft'),
	saveOrder: operation('sales.saveOrder'),
	getInvoices: operation('sales.getInvoices'),
	saveInvoiceDraft: operation('sales.saveInvoiceDraft'),
	saveInvoice: operation('sales.saveInvoice'),
	getCreditNotes: operation('sales.getCreditNotes'),
	saveCreditNoteDraft: operation('sales.saveCreditNoteDraft'),
	saveCreditNote: operation('sales.saveCreditNote'),
	updateInvoice: operation('sales.updateInvoice'),
	listAttachments: operation('sales.listAttachments'),
	deleteAttachment: operation('sales.deleteAttachment'),
	attachFile: attachToSale,
};
const saleInvoices = {
	void: operation('saleInvoices.void'),
	undo: operation('saleInvoices.undo'),
};
const saleCreditNotes = {
	void: operation('saleCreditNotes.void'),
	undo: operation('saleCreditNotes.undo'),
	list: operation('saleCreditNotes.list'),
};
const fulfilments = {
	list: operation('fulfilments.list'),
	create: operation('fulfilments.create'),
	void: operation('fulfilments.void'),
	undo: operation('fulfilments.undo'),
	getPick: operation('fulfilments.getPick'),
	savePickDraft: operation('fulfilments.savePickDraft'),
	savePick: operation('fulfilments.savePick'),
	updatePick: operation('fulfilments.updatePick'),
	getPack: operation('fulfilments.getPack'),
	savePackDraft: operation('fulfilments.savePackDraft'),
	savePack: operation('fulfilments.savePack'),
	updatePack: operation('fulfilments.updatePack'),
	getShipment: operation('fulfilments.getShipment'),
	saveShipmentDraft: operation('fulfilments.saveShipmentDraft'),
	saveShipment: operation('fulfilments.saveShipment'),
	updateShipment: operation('fulfilments.updateShipment'),
};
const salePayments = {
	list: operation('salePayments.list'),
	create: operation('salePayments.create'),
	update: operation('salePayments.update'),
	delete: operation('salePayments.delete'),
};
const saleJournals = {
	get: operation('saleJournals.get'),
	saveDraft: operation('saleJournals.saveDraft'),
	save: operation('saleJournals.save'),
};
const purchases = {
	list: operation('purchases.list'),
	get: operation('purchases.get'),
	create: operation('purchases.create'),
	update: operation('purchases.update'),
	void: operation('purchases.void'),
	undo: operation('purchases.undo'),
	getOrder: operation('purchases.getOrder'),
	saveOrderDraft: operation('purchases.saveOrderDraft'),
	saveOrder: operation('purchases.saveOrder'),
	getReceipts: operation('purchases.getReceipts'),
	saveReceiptDraft: operation('purchases.saveReceiptDraft'),
	saveReceipt: operation('purchases.saveReceipt'),
	getInvoices: operation('purchases.getInvoices'),
	saveInvoiceDraft: operation('purchases.saveInvoiceDraft'),
	saveInvoice: operation('purchases.saveInvoice'),
	getCreditNotes: operation('purchases.getCreditNotes'),
	saveCreditNoteDraft: operation('purchases.saveCreditNoteDraft'),
	saveCreditNote: operation('purchases.saveCreditNote'),
	listAttachments: operation('purchases.listAttachments'),
	deleteAttachment: operation('purchases.deleteAttachment'),
	attachFile: attachToPurchase,
};
const purchaseCreditNotes = {
	list: operation('purchaseCreditNotes.list'),
	delete: operation('purchaseCreditNotes.delete'),
};
const purchasePayments = {
	list: operation('purchasePayments.list'),
	create: operation('purchasePayments.create'),
	update: operation('purchasePayments.update'),
	delete: operation('purchasePayments.delete'),
};
const purchaseJournals = {
	get: operation('purchaseJournals.get'),
	saveDraft: operation('purchaseJournals.saveDraft'),
	save: operation('purchaseJournals.save'),
};
const advancedPurchases = {
	get: operation('advancedPurchases.get'),
	create: operation('advancedPurchases.create'),
	update: operation('advancedPurchases.update'),
	void: operation('advancedPurchases.void'),
	undo: operation('advancedPurchases.undo'),
	getReceipts: operation('advancedPurchases.getReceipts'),
	saveReceiptDraft: operation('advancedPurchases.saveReceiptDraft'),
	saveReceipt: operation('advancedPurchases.saveReceipt'),
	getInvoices: operation('advancedPurchases.getInvoices'),
	saveInvoiceDraft: operation('advancedPurchases.saveInvoiceDraft'),
	saveInvoice: operation('advancedPurchases.saveInvoice'),
	getCreditNotes: operation('advancedPurchases.getCreditNotes'),
	saveCreditNoteDraft: operation('advancedPurchases.saveCreditNoteDraft'),
	saveCreditNote: operation('advancedPurchases.saveCreditNote'),
	updateReceipt: operation('advancedPurchases.updateReceipt'),
	getPutAway: operation('advancedPurchases.getPutAway'),
	savePutAwayDraft: operation('advancedPurchases.savePutAwayDraft'),
	savePutAway: operation('advancedPurchases.savePutAway'),
};
const purchaseReceipts = {
	void: operation('purchaseReceipts.void'),
	undo: operation('purchaseReceipts.undo'),
};
const purchaseInvoices = {
	void: operation('purchaseInvoices.void'),
	undo: operation('purchaseInvoices.undo'),
};
const advancedPurchasePayments = {
	list: operation('advancedPurchasePayments.list'),
	create: operation('advancedPurchasePayments.create'),
	update: operation('advancedPurchasePayments.update'),
	delete: operation('advancedPurchasePayments.delete'),
};
const advancedPurchaseJournals = {
	get: operation('advancedPurchaseJournals.get'),
	saveDraft: operation('advancedPurchaseJournals.saveDraft'),
	save: operation('advancedPurchaseJournals.save'),
	delete: operation('advancedPurchaseJournals.delete'),
};
const stockAdjustments = {
	list: operation('stockAdjustments.list'),
	get: operation('stockAdjustments.get'),
	createDraft: operation('stockAdjustments.createDraft'),
	create: operation('stockAdjustments.create'),
	update: operation('stockAdjustments.update'),
	void: operation('stockAdjustments.void'),
	undo: operation('stockAdjustments.undo'),
};
const stockTakes = {
	list: operation('stockTakes.list'),
	get: operation('stockTakes.get'),
	createDraft: operation('stockTakes.createDraft'),
	create: operation('stockTakes.create'),
	update: operation('stockTakes.update'),
	void: operation('stockTakes.void'),
	undo: operation('stockTakes.undo'),
};
const stockTransfers = {
	list: operation('stockTransfers.list'),
	get: operation('stockTransfers.get'),
	createDraft: operation('stockTransfers.createDraft'),
	create: operation('stockTransfers.create'),
	update: operation('stockTransfers.update'),
	void: operation('stockTransfers.void'),
	undo: operation('stockTransfers.undo'),
	getOrder: operation('stockTransfers.getOrder'),
	saveOrderDraft: operation('stockTransfers.saveOrderDraft'),
	saveOrder: operation('stockTransfers.saveOrder'),
};
const writeOffs = {
	list: operation('writeOffs.list'),
	get: operation('writeOffs.get'),
	createDraft: operation('writeOffs.createDraft'),
	create: operation('writeOffs.create'),
	update: operation('writeOffs.update'),
	void: operation('writeOffs.void'),
	undo: operation('writeOffs.undo'),
};
const assemblies = {
	list: operation('assemblies.list'),
	get: operation('assemblies.get'),
	createDraft: operation('assemblies.createDraft'),
	create: operation('assemblies.create'),
	update: operation('assemblies.update'),
	void: operation('assemblies.void'),
	undo: operation('assemblies.undo'),
	getOrder: operation('assemblies.getOrder'),
	saveOrderDraft: operation('assemblies.saveOrderDraft'),
	saveOrder: operation('assemblies.saveOrder'),
	getPick: operation('assemblies.getPick'),
	savePick: operation('assemblies.savePick'),
};
const disassemblies = {
	list: operation('disassemblies.list'),
	get: operation('disassemblies.get'),
	createDraft: operation('disassemblies.createDraft'),
	create: operation('disassemblies.create'),
	void: operation('disassemblies.void'),
	undo: operation('disassemblies.undo'),
	getOrder: operation('disassemblies.getOrder'),
	saveOrder: operation('disassemblies.saveOrder'),
};
const journals = {
	list: operation('journals.list'),
	createDraft: operation('journals.createDraft'),
	create: operation('journals.create'),
	update: operation('journals.update'),
	void: operation('journals.void'),
	undo: operation('journals.undo'),
};
const moneyTasks = {
	list: operation('moneyTasks.list'),
	get: operation('moneyTasks.get'),
	createDraft: operation('moneyTasks.createDraft'),
	create: operation('moneyTasks.create'),
	update: operation('moneyTasks.update'),
	void: operation('moneyTasks.void'),
	undo: operation('moneyTasks.undo'),
};
const bankTransfers = {
	get: operation('bankTransfers.get'),
	createDraft: operation('bankTransfers.createDraft'),
	create: operation('bankTransfers.create'),
	update: operation('bankTransfers.update'),
	void: operation('bankTransfers.void'),
	undo: operation('bankTransfers.undo'),
};
const factoryCalendars = {
	get: operation('factoryCalendars.get'),
	create: operation('factoryCalendars.create'),
	update: operation('factoryCalendars.update'),
};
const productionBoms = {
	get: operation('productionBoms.get'),
	create: operation('productionBoms.create'),
	update: operation('productionBoms.update'),
	delete: operation('productionBoms.delete'),
};
const productionOrders = {
	list: operation('productionOrders.list'),
	get: operation('productionOrders.get'),
	create: operation('productionOrders.create'),
	update: operation('productionOrders.update'),
	authorise: operation('productionOrders.authorise'),
	release: operation('productionOrders.release'),
	undo: operation('productionOrders.undo'),
	void: operation('productionOrders.void'),
	getReferenceData: operation('productionOrders.getReferenceData'),
	listAttachments: operation('productionOrders.listAttachments'),
	markAttachment: operation('productionOrders.markAttachment'),
	deleteAttachment: operation('productionOrders.deleteAttachment'),
	attachFile: attachToOrder,
};
const productionRuns = {
	list: operation('productionRuns.list'),
	create: operation('productionRuns.create'),
	update: operation('productionRuns.update'),
	complete: operation('productionRuns.complete'),
	undo: operation('productionRuns.undo'),
	void: operation('productionRuns.void'),
	saveJournals: operation('productionRuns.saveJournals'),
	startOperation: operation('productionRuns.startOperation'),
	suspendOperation: operation('productionRuns.suspendOperation'),
	resumeOperation: operation('productionRuns.resumeOperation'),
	completeOperation: operation('productionRuns.completeOperation'),
};
const productionResources = {
	list: operation('productionResources.list'),
	get: operation('productionResources.get'),
	create: operation('productionResources.create'),
	update: operation('productionResources.update'),
	delete: operation('productionResources.delete'),
};
const workCenters = {
	list: operation('workCenters.list'),
	create: operation('workCenters.create'),
	update: operation('workCenters.update'),
	delete: operation('workCenters.delete'),
};
const suspendReasons = {
	list: operation('suspendReasons.list'),
	delete: operation('suspendReasons.delete'),
};
const leads = {
	list: operation('leads.list'),
	create: operation('leads.create'),
	update: operation('leads.update'),
};
const opportunities = {
	list: operation('opportunities.list'),
	create: operation('opportunities.create'),
	update: operation('opportunities.update'),
	void: operation('opportunities.void'),
	undo: operation('opportunities.undo'),
};
const crmTasks = {
	list: operation('crmTasks.list'),
	create: operation('crmTasks.create'),
	update: operation('crmTasks.update'),
};
const crmTaskCategories = {
	list: operation('crmTaskCategories.list'),
	create: operation('crmTaskCategories.create'),
	update: operation('crmTaskCategories.update'),
	delete: operation('crmTaskCategories.delete'),
};
const crmWorkflows = {
	list: operation('crmWorkflows.list'),
	create: operation('crmWorkflows.create'),
	update: operation('crmWorkflows.update'),
	start: operation('crmWorkflows.start'),
};
const webhooks = {
	list: operation('webhooks.list'),
	create: operation('webhooks.create'),
	update: operation('webhooks.update'),
	delete: operation('webhooks.delete'),
};

export const endpoints = {
	account,
	companyAddresses,
	companyContacts,
	customers,
	suppliers,
	products,
	productSuppliers,
	productFamilies,
	customPrices,
	priceTiers,
	deals,
	discounts,
	categories,
	brands,
	units,
	attributeSets,
	locations,
	carriers,
	paymentTerms,
	taxes,
	accounts,
	bankAccounts,
	fixedAssetTypes,
	templates,
	transactions,
	shipZones,
	sales,
	saleInvoices,
	saleCreditNotes,
	fulfilments,
	salePayments,
	saleJournals,
	purchases,
	purchaseCreditNotes,
	purchasePayments,
	purchaseJournals,
	advancedPurchases,
	purchaseReceipts,
	purchaseInvoices,
	advancedPurchasePayments,
	advancedPurchaseJournals,
	stockAdjustments,
	stockTakes,
	stockTransfers,
	writeOffs,
	assemblies,
	disassemblies,
	journals,
	moneyTasks,
	bankTransfers,
	factoryCalendars,
	productionBoms,
	productionOrders,
	productionRuns,
	productionResources,
	workCenters,
	suspendReasons,
	leads,
	opportunities,
	crmTasks,
	crmTaskCategories,
	crmWorkflows,
	webhooks,
};
