import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { named, sendAuthorized } from '../client';
import type { InflowContext } from '../index';
import { routes } from './routes';
import {
	inflowEndpointInputSchemas as inputs,
	inflowEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<InflowContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid inFlow Inventory ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		// Made here, so an error can name the record it was for.
		const newId = 'create' in routes[id] ? crypto.randomUUID() : undefined;
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
			newId,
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
					? 'Invalid or empty inFlow Inventory ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'inFlow Inventory accepted ' +
						id +
						', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.' +
							(newId ? named(newId) : '')),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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

const products = {
	list: operation('products.list'),
	get: operation('products.get'),
	create: operation('products.create'),
	updateDetails: operation('products.updateDetails'),
	update: operation('products.update'),
	getSummary: operation('products.getSummary'),
	listSummaries: operation('products.listSummaries'),
};
const productGroups = {
	list: operation('productGroups.list'),
	get: operation('productGroups.get'),
	create: operation('productGroups.create'),
	update: operation('productGroups.update'),
	listQuantities: operation('productGroups.listQuantities'),
};
const productCostAdjustments = {
	list: operation('productCostAdjustments.list'),
	get: operation('productCostAdjustments.get'),
	create: operation('productCostAdjustments.create'),
	update: operation('productCostAdjustments.update'),
};
const categories = {
	list: operation('categories.list'),
	get: operation('categories.get'),
	create: operation('categories.create'),
	update: operation('categories.update'),
	delete: operation('categories.delete'),
};
const customers = {
	list: operation('customers.list'),
	get: operation('customers.get'),
	create: operation('customers.create'),
	updateDetails: operation('customers.updateDetails'),
	update: operation('customers.update'),
};
const vendors = {
	list: operation('vendors.list'),
	get: operation('vendors.get'),
	create: operation('vendors.create'),
	updateDetails: operation('vendors.updateDetails'),
	update: operation('vendors.update'),
};
const salesOrders = {
	list: operation('salesOrders.list'),
	get: operation('salesOrders.get'),
	createQuote: operation('salesOrders.createQuote'),
	create: operation('salesOrders.create'),
	updateDetails: operation('salesOrders.updateDetails'),
	update: operation('salesOrders.update'),
	confirm: operation('salesOrders.confirm'),
	cancel: operation('salesOrders.cancel'),
	convertToOrder: operation('salesOrders.convertToOrder'),
	convertToQuote: operation('salesOrders.convertToQuote'),
	invoice: operation('salesOrders.invoice'),
	uninvoice: operation('salesOrders.uninvoice'),
	markPaid: operation('salesOrders.markPaid'),
	markUnpaid: operation('salesOrders.markUnpaid'),
	pick: operation('salesOrders.pick'),
	pack: operation('salesOrders.pack'),
	ship: operation('salesOrders.ship'),
	fulfill: operation('salesOrders.fulfill'),
	unfulfill: operation('salesOrders.unfulfill'),
	restock: operation('salesOrders.restock'),
	startPicking: operation('salesOrders.startPicking'),
	stopPicking: operation('salesOrders.stopPicking'),
};
const purchaseOrders = {
	list: operation('purchaseOrders.list'),
	get: operation('purchaseOrders.get'),
	createQuote: operation('purchaseOrders.createQuote'),
	create: operation('purchaseOrders.create'),
	updateDetails: operation('purchaseOrders.updateDetails'),
	update: operation('purchaseOrders.update'),
	approve: operation('purchaseOrders.approve'),
	cancel: operation('purchaseOrders.cancel'),
	convertToOrder: operation('purchaseOrders.convertToOrder'),
	convertToQuote: operation('purchaseOrders.convertToQuote'),
	fulfill: operation('purchaseOrders.fulfill'),
	unfulfill: operation('purchaseOrders.unfulfill'),
	markPaid: operation('purchaseOrders.markPaid'),
};
const manufacturingOrders = {
	list: operation('manufacturingOrders.list'),
	get: operation('manufacturingOrders.get'),
	create: operation('manufacturingOrders.create'),
	updateDetails: operation('manufacturingOrders.updateDetails'),
	update: operation('manufacturingOrders.update'),
};
const stockAdjustments = {
	list: operation('stockAdjustments.list'),
	get: operation('stockAdjustments.get'),
	create: operation('stockAdjustments.create'),
	update: operation('stockAdjustments.update'),
};
const stockTransfers = {
	list: operation('stockTransfers.list'),
	get: operation('stockTransfers.get'),
	create: operation('stockTransfers.create'),
	update: operation('stockTransfers.update'),
};
const stockCounts = {
	list: operation('stockCounts.list'),
	get: operation('stockCounts.get'),
	create: operation('stockCounts.create'),
	update: operation('stockCounts.update'),
};
const countSheets = {
	get: operation('countSheets.get'),
	create: operation('countSheets.create'),
	update: operation('countSheets.update'),
	delete: operation('countSheets.delete'),
};
const lots = {
	find: operation('lots.find'),
	get: operation('lots.get'),
	create: operation('lots.create'),
	update: operation('lots.update'),
};
const locations = {
	list: operation('locations.list'),
	get: operation('locations.get'),
	create: operation('locations.create'),
	update: operation('locations.update'),
	listSublocations: operation('locations.listSublocations'),
	listProductSublocations: operation('locations.listProductSublocations'),
};
const adjustmentReasons = {
	list: operation('adjustmentReasons.list'),
	get: operation('adjustmentReasons.get'),
	create: operation('adjustmentReasons.create'),
	update: operation('adjustmentReasons.update'),
};
const operationTypes = {
	list: operation('operationTypes.list'),
	get: operation('operationTypes.get'),
	create: operation('operationTypes.create'),
	update: operation('operationTypes.update'),
};
const paymentTerms = {
	list: operation('paymentTerms.list'),
	get: operation('paymentTerms.get'),
	create: operation('paymentTerms.create'),
	update: operation('paymentTerms.update'),
};
const pricingSchemes = {
	list: operation('pricingSchemes.list'),
	get: operation('pricingSchemes.get'),
	create: operation('pricingSchemes.create'),
	update: operation('pricingSchemes.update'),
};
const taxingSchemes = {
	list: operation('taxingSchemes.list'),
	get: operation('taxingSchemes.get'),
	create: operation('taxingSchemes.create'),
	update: operation('taxingSchemes.update'),
};
const stockroomUsers = {
	list: operation('stockroomUsers.list'),
	get: operation('stockroomUsers.get'),
	create: operation('stockroomUsers.create'),
	update: operation('stockroomUsers.update'),
};
const currencies = {
	list: operation('currencies.list'),
	get: operation('currencies.get'),
};
const taxCodes = {
	list: operation('taxCodes.list'),
	get: operation('taxCodes.get'),
};
const teamMembers = { list: operation('teamMembers.list') };
const customFields = {
	listDefinitions: operation('customFields.listDefinitions'),
	createDefinition: operation('customFields.createDefinition'),
	updateDefinition: operation('customFields.updateDefinition'),
	listDropdownOptions: operation('customFields.listDropdownOptions'),
	replaceDropdownOptions: operation('customFields.replaceDropdownOptions'),
	getPrintLabels: operation('customFields.getPrintLabels'),
	updatePrintLabels: operation('customFields.updatePrintLabels'),
};
const reports = {
	list: operation('reports.list'),
	generate: operation('reports.generate'),
	getResult: operation('reports.getResult'),
};
const webhooks = {
	list: operation('webhooks.list'),
	get: operation('webhooks.get'),
	create: operation('webhooks.create'),
	update: operation('webhooks.update'),
	delete: operation('webhooks.delete'),
};

export const endpoints = {
	products,
	productGroups,
	productCostAdjustments,
	categories,
	customers,
	vendors,
	salesOrders,
	purchaseOrders,
	manufacturingOrders,
	stockAdjustments,
	stockTransfers,
	stockCounts,
	countSheets,
	lots,
	locations,
	adjustmentReasons,
	operationTypes,
	paymentTerms,
	pricingSchemes,
	taxingSchemes,
	stockroomUsers,
	currencies,
	taxCodes,
	teamMembers,
	customFields,
	reports,
	webhooks,
};
