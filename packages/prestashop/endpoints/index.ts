import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PrestaShopContext } from '../index';
import { routes } from './routes';
import {
	prestashopEndpointInputSchemas as inputs,
	prestashopEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PrestaShopContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid PrestaShop ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty PrestaShop ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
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
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		create: operation('products.create'),
		replace: operation('products.replace'),
		update: operation('products.update'),
		remove: operation('products.remove'),
	},
	addresses: {
		list: operation('addresses.list'),
		get: operation('addresses.get'),
		create: operation('addresses.create'),
		replace: operation('addresses.replace'),
		update: operation('addresses.update'),
		remove: operation('addresses.remove'),
	},
	carriers: {
		list: operation('carriers.list'),
		get: operation('carriers.get'),
		create: operation('carriers.create'),
		replace: operation('carriers.replace'),
		update: operation('carriers.update'),
		remove: operation('carriers.remove'),
	},
	cartRules: {
		list: operation('cartRules.list'),
		get: operation('cartRules.get'),
		create: operation('cartRules.create'),
		replace: operation('cartRules.replace'),
		update: operation('cartRules.update'),
		remove: operation('cartRules.remove'),
	},
	carts: {
		list: operation('carts.list'),
		get: operation('carts.get'),
		create: operation('carts.create'),
		replace: operation('carts.replace'),
		update: operation('carts.update'),
		remove: operation('carts.remove'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		create: operation('categories.create'),
		replace: operation('categories.replace'),
		update: operation('categories.update'),
		remove: operation('categories.remove'),
	},
	combinations: {
		list: operation('combinations.list'),
		get: operation('combinations.get'),
		create: operation('combinations.create'),
		replace: operation('combinations.replace'),
		update: operation('combinations.update'),
		remove: operation('combinations.remove'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		replace: operation('contacts.replace'),
		update: operation('contacts.update'),
		remove: operation('contacts.remove'),
	},
	contentManagementSystem: {
		list: operation('contentManagementSystem.list'),
		get: operation('contentManagementSystem.get'),
		create: operation('contentManagementSystem.create'),
		replace: operation('contentManagementSystem.replace'),
		update: operation('contentManagementSystem.update'),
		remove: operation('contentManagementSystem.remove'),
	},
	countries: {
		list: operation('countries.list'),
		get: operation('countries.get'),
		create: operation('countries.create'),
		replace: operation('countries.replace'),
		update: operation('countries.update'),
		remove: operation('countries.remove'),
	},
	currencies: {
		list: operation('currencies.list'),
		get: operation('currencies.get'),
		create: operation('currencies.create'),
		replace: operation('currencies.replace'),
		update: operation('currencies.update'),
		remove: operation('currencies.remove'),
	},
	customerMessages: {
		list: operation('customerMessages.list'),
		get: operation('customerMessages.get'),
		create: operation('customerMessages.create'),
		replace: operation('customerMessages.replace'),
		update: operation('customerMessages.update'),
		remove: operation('customerMessages.remove'),
	},
	customerThreads: {
		list: operation('customerThreads.list'),
		get: operation('customerThreads.get'),
		create: operation('customerThreads.create'),
		replace: operation('customerThreads.replace'),
		update: operation('customerThreads.update'),
		remove: operation('customerThreads.remove'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		replace: operation('customers.replace'),
		update: operation('customers.update'),
		remove: operation('customers.remove'),
	},
	customizations: {
		list: operation('customizations.list'),
		get: operation('customizations.get'),
		create: operation('customizations.create'),
		replace: operation('customizations.replace'),
		update: operation('customizations.update'),
		remove: operation('customizations.remove'),
	},
	deliveries: {
		list: operation('deliveries.list'),
		get: operation('deliveries.get'),
		create: operation('deliveries.create'),
		replace: operation('deliveries.replace'),
		update: operation('deliveries.update'),
		remove: operation('deliveries.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		replace: operation('groups.replace'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
	},
	guests: {
		list: operation('guests.list'),
		get: operation('guests.get'),
		create: operation('guests.create'),
		replace: operation('guests.replace'),
		update: operation('guests.update'),
		remove: operation('guests.remove'),
	},
	imageTypes: {
		list: operation('imageTypes.list'),
		get: operation('imageTypes.get'),
		create: operation('imageTypes.create'),
		replace: operation('imageTypes.replace'),
		update: operation('imageTypes.update'),
		remove: operation('imageTypes.remove'),
	},
	languages: {
		list: operation('languages.list'),
		get: operation('languages.get'),
		create: operation('languages.create'),
		replace: operation('languages.replace'),
		update: operation('languages.update'),
		remove: operation('languages.remove'),
	},
	manufacturers: {
		list: operation('manufacturers.list'),
		get: operation('manufacturers.get'),
		create: operation('manufacturers.create'),
		replace: operation('manufacturers.replace'),
		update: operation('manufacturers.update'),
		remove: operation('manufacturers.remove'),
	},
	messages: {
		list: operation('messages.list'),
		get: operation('messages.get'),
		create: operation('messages.create'),
		replace: operation('messages.replace'),
		update: operation('messages.update'),
		remove: operation('messages.remove'),
	},
	orderCarriers: {
		list: operation('orderCarriers.list'),
		get: operation('orderCarriers.get'),
		create: operation('orderCarriers.create'),
		replace: operation('orderCarriers.replace'),
		update: operation('orderCarriers.update'),
		remove: operation('orderCarriers.remove'),
	},
	orderCartRules: {
		list: operation('orderCartRules.list'),
		get: operation('orderCartRules.get'),
		create: operation('orderCartRules.create'),
		replace: operation('orderCartRules.replace'),
		update: operation('orderCartRules.update'),
		remove: operation('orderCartRules.remove'),
	},
	orderDetails: {
		list: operation('orderDetails.list'),
		get: operation('orderDetails.get'),
		create: operation('orderDetails.create'),
		replace: operation('orderDetails.replace'),
		update: operation('orderDetails.update'),
		remove: operation('orderDetails.remove'),
	},
	orderHistories: {
		list: operation('orderHistories.list'),
		get: operation('orderHistories.get'),
		create: operation('orderHistories.create'),
		replace: operation('orderHistories.replace'),
		update: operation('orderHistories.update'),
		remove: operation('orderHistories.remove'),
	},
	orderInvoices: {
		list: operation('orderInvoices.list'),
		get: operation('orderInvoices.get'),
		create: operation('orderInvoices.create'),
		replace: operation('orderInvoices.replace'),
		update: operation('orderInvoices.update'),
		remove: operation('orderInvoices.remove'),
	},
	orderReturns: {
		list: operation('orderReturns.list'),
		get: operation('orderReturns.get'),
		create: operation('orderReturns.create'),
		replace: operation('orderReturns.replace'),
		update: operation('orderReturns.update'),
		remove: operation('orderReturns.remove'),
	},
	orderSlip: {
		list: operation('orderSlip.list'),
		get: operation('orderSlip.get'),
		create: operation('orderSlip.create'),
		replace: operation('orderSlip.replace'),
		update: operation('orderSlip.update'),
		remove: operation('orderSlip.remove'),
	},
	orderStates: {
		list: operation('orderStates.list'),
		get: operation('orderStates.get'),
		create: operation('orderStates.create'),
		replace: operation('orderStates.replace'),
		update: operation('orderStates.update'),
		remove: operation('orderStates.remove'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		create: operation('orders.create'),
		replace: operation('orders.replace'),
		update: operation('orders.update'),
		remove: operation('orders.remove'),
	},
	priceRanges: {
		list: operation('priceRanges.list'),
		get: operation('priceRanges.get'),
		create: operation('priceRanges.create'),
		replace: operation('priceRanges.replace'),
		update: operation('priceRanges.update'),
		remove: operation('priceRanges.remove'),
	},
	productCustomizationFields: {
		list: operation('productCustomizationFields.list'),
		get: operation('productCustomizationFields.get'),
		create: operation('productCustomizationFields.create'),
		replace: operation('productCustomizationFields.replace'),
		update: operation('productCustomizationFields.update'),
		remove: operation('productCustomizationFields.remove'),
	},
	productFeatureValues: {
		list: operation('productFeatureValues.list'),
		get: operation('productFeatureValues.get'),
		create: operation('productFeatureValues.create'),
		replace: operation('productFeatureValues.replace'),
		update: operation('productFeatureValues.update'),
		remove: operation('productFeatureValues.remove'),
	},
	productFeatures: {
		list: operation('productFeatures.list'),
		get: operation('productFeatures.get'),
		create: operation('productFeatures.create'),
		replace: operation('productFeatures.replace'),
		update: operation('productFeatures.update'),
		remove: operation('productFeatures.remove'),
	},
	productOptionValues: {
		list: operation('productOptionValues.list'),
		get: operation('productOptionValues.get'),
		create: operation('productOptionValues.create'),
		replace: operation('productOptionValues.replace'),
		update: operation('productOptionValues.update'),
		remove: operation('productOptionValues.remove'),
	},
	productOptions: {
		list: operation('productOptions.list'),
		get: operation('productOptions.get'),
		create: operation('productOptions.create'),
		replace: operation('productOptions.replace'),
		update: operation('productOptions.update'),
		remove: operation('productOptions.remove'),
	},
	productSuppliers: {
		list: operation('productSuppliers.list'),
		get: operation('productSuppliers.get'),
		create: operation('productSuppliers.create'),
		replace: operation('productSuppliers.replace'),
		update: operation('productSuppliers.update'),
		remove: operation('productSuppliers.remove'),
	},
	shopGroups: {
		list: operation('shopGroups.list'),
		get: operation('shopGroups.get'),
		create: operation('shopGroups.create'),
		replace: operation('shopGroups.replace'),
		update: operation('shopGroups.update'),
		remove: operation('shopGroups.remove'),
	},
	shopUrls: {
		list: operation('shopUrls.list'),
		get: operation('shopUrls.get'),
		create: operation('shopUrls.create'),
		replace: operation('shopUrls.replace'),
		update: operation('shopUrls.update'),
		remove: operation('shopUrls.remove'),
	},
	shops: {
		list: operation('shops.list'),
		get: operation('shops.get'),
		create: operation('shops.create'),
		replace: operation('shops.replace'),
		update: operation('shops.update'),
		remove: operation('shops.remove'),
	},
	specificPriceRules: {
		list: operation('specificPriceRules.list'),
		get: operation('specificPriceRules.get'),
		create: operation('specificPriceRules.create'),
		replace: operation('specificPriceRules.replace'),
		update: operation('specificPriceRules.update'),
		remove: operation('specificPriceRules.remove'),
	},
	specificPrices: {
		list: operation('specificPrices.list'),
		get: operation('specificPrices.get'),
		create: operation('specificPrices.create'),
		replace: operation('specificPrices.replace'),
		update: operation('specificPrices.update'),
		remove: operation('specificPrices.remove'),
	},
	states: {
		list: operation('states.list'),
		get: operation('states.get'),
		create: operation('states.create'),
		replace: operation('states.replace'),
		update: operation('states.update'),
		remove: operation('states.remove'),
	},
	stockAvailables: {
		list: operation('stockAvailables.list'),
		get: operation('stockAvailables.get'),
		replace: operation('stockAvailables.replace'),
		update: operation('stockAvailables.update'),
	},
	stockMovementReasons: {
		list: operation('stockMovementReasons.list'),
		get: operation('stockMovementReasons.get'),
		create: operation('stockMovementReasons.create'),
		replace: operation('stockMovementReasons.replace'),
		update: operation('stockMovementReasons.update'),
		remove: operation('stockMovementReasons.remove'),
	},
	stockMovements: {
		list: operation('stockMovements.list'),
		get: operation('stockMovements.get'),
	},
	stocks: { list: operation('stocks.list'), get: operation('stocks.get') },
	stores: {
		list: operation('stores.list'),
		get: operation('stores.get'),
		create: operation('stores.create'),
		replace: operation('stores.replace'),
		update: operation('stores.update'),
		remove: operation('stores.remove'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		get: operation('suppliers.get'),
		create: operation('suppliers.create'),
		replace: operation('suppliers.replace'),
		update: operation('suppliers.update'),
		remove: operation('suppliers.remove'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		replace: operation('tags.replace'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
	},
	taxRuleGroups: {
		list: operation('taxRuleGroups.list'),
		get: operation('taxRuleGroups.get'),
		create: operation('taxRuleGroups.create'),
		replace: operation('taxRuleGroups.replace'),
		update: operation('taxRuleGroups.update'),
		remove: operation('taxRuleGroups.remove'),
	},
	taxRules: {
		list: operation('taxRules.list'),
		get: operation('taxRules.get'),
		create: operation('taxRules.create'),
		replace: operation('taxRules.replace'),
		update: operation('taxRules.update'),
		remove: operation('taxRules.remove'),
	},
	taxes: {
		list: operation('taxes.list'),
		get: operation('taxes.get'),
		create: operation('taxes.create'),
		replace: operation('taxes.replace'),
		update: operation('taxes.update'),
		remove: operation('taxes.remove'),
	},
	warehouses: {
		list: operation('warehouses.list'),
		get: operation('warehouses.get'),
		create: operation('warehouses.create'),
		replace: operation('warehouses.replace'),
		update: operation('warehouses.update'),
	},
	weightRanges: {
		list: operation('weightRanges.list'),
		get: operation('weightRanges.get'),
		create: operation('weightRanges.create'),
		replace: operation('weightRanges.replace'),
		update: operation('weightRanges.update'),
		remove: operation('weightRanges.remove'),
	},
	zones: {
		list: operation('zones.list'),
		get: operation('zones.get'),
		create: operation('zones.create'),
		replace: operation('zones.replace'),
		update: operation('zones.update'),
		remove: operation('zones.remove'),
	},
};
