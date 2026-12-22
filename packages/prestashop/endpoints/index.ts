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
		if (!input.success) {
			const issue = input.error.issues[0];
			const path =
				issue?.path.map(String).join('.') ||
				(issue?.code === 'invalid_union'
					? issue.errors[0]?.[0]?.path.map(String).join('.')
					: undefined) ||
				'request';
			throw new Error('Invalid PrestaShop ' + id + ' input at ' + path);
		}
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
		update: operation('products.update'),
		remove: operation('products.remove'),
		createWithStatus: operation('products.createWithStatus'),
		updateWithStatus: operation('products.updateWithStatus'),
	},
	addresses: {
		list: operation('addresses.list'),
		get: operation('addresses.get'),
		create: operation('addresses.create'),
		update: operation('addresses.update'),
		remove: operation('addresses.remove'),
		createWithStatus: operation('addresses.createWithStatus'),
		updateWithStatus: operation('addresses.updateWithStatus'),
	},
	carriers: {
		list: operation('carriers.list'),
		get: operation('carriers.get'),
		create: operation('carriers.create'),
		update: operation('carriers.update'),
		remove: operation('carriers.remove'),
	},
	cartRules: {
		list: operation('cartRules.list'),
		get: operation('cartRules.get'),
		create: operation('cartRules.create'),
		update: operation('cartRules.update'),
		remove: operation('cartRules.remove'),
	},
	carts: {
		list: operation('carts.list'),
		get: operation('carts.get'),
		create: operation('carts.create'),
		update: operation('carts.update'),
		remove: operation('carts.remove'),
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		create: operation('categories.create'),
		update: operation('categories.update'),
		remove: operation('categories.remove'),
	},
	combinations: {
		list: operation('combinations.list'),
		get: operation('combinations.get'),
		create: operation('combinations.create'),
		update: operation('combinations.update'),
		remove: operation('combinations.remove'),
		createWithStatus: operation('combinations.createWithStatus'),
		updateWithStatus: operation('combinations.updateWithStatus'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		remove: operation('contacts.remove'),
		createWithStatus: operation('contacts.createWithStatus'),
		updateWithStatus: operation('contacts.updateWithStatus'),
	},
	contentManagementSystem: {
		list: operation('contentManagementSystem.list'),
		get: operation('contentManagementSystem.get'),
		create: operation('contentManagementSystem.create'),
		update: operation('contentManagementSystem.update'),
		remove: operation('contentManagementSystem.remove'),
		createWithStatus: operation('contentManagementSystem.createWithStatus'),
		updateWithStatus: operation('contentManagementSystem.updateWithStatus'),
	},
	countries: {
		list: operation('countries.list'),
		get: operation('countries.get'),
		create: operation('countries.create'),
		update: operation('countries.update'),
		remove: operation('countries.remove'),
		createWithStatus: operation('countries.createWithStatus'),
		updateWithStatus: operation('countries.updateWithStatus'),
	},
	currencies: {
		list: operation('currencies.list'),
		get: operation('currencies.get'),
		create: operation('currencies.create'),
		update: operation('currencies.update'),
		remove: operation('currencies.remove'),
		updateWithStatus: operation('currencies.updateWithStatus'),
	},
	customerMessages: {
		list: operation('customerMessages.list'),
		get: operation('customerMessages.get'),
		create: operation('customerMessages.create'),
		update: operation('customerMessages.update'),
		remove: operation('customerMessages.remove'),
	},
	customerThreads: {
		list: operation('customerThreads.list'),
		get: operation('customerThreads.get'),
		create: operation('customerThreads.create'),
		update: operation('customerThreads.update'),
		remove: operation('customerThreads.remove'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		remove: operation('customers.remove'),
	},
	customizations: {
		list: operation('customizations.list'),
		get: operation('customizations.get'),
		create: operation('customizations.create'),
		update: operation('customizations.update'),
		remove: operation('customizations.remove'),
		updateWithStatus: operation('customizations.updateWithStatus'),
	},
	deliveries: {
		list: operation('deliveries.list'),
		get: operation('deliveries.get'),
		create: operation('deliveries.create'),
		update: operation('deliveries.update'),
		remove: operation('deliveries.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		createWithStatus: operation('groups.createWithStatus'),
		updateWithStatus: operation('groups.updateWithStatus'),
	},
	guests: {
		list: operation('guests.list'),
		get: operation('guests.get'),
		create: operation('guests.create'),
		update: operation('guests.update'),
		remove: operation('guests.remove'),
		createWithStatus: operation('guests.createWithStatus'),
		updateWithStatus: operation('guests.updateWithStatus'),
	},
	imageTypes: {
		list: operation('imageTypes.list'),
		get: operation('imageTypes.get'),
		create: operation('imageTypes.create'),
		update: operation('imageTypes.update'),
		remove: operation('imageTypes.remove'),
		createWithStatus: operation('imageTypes.createWithStatus'),
		updateWithStatus: operation('imageTypes.updateWithStatus'),
	},
	languages: {
		list: operation('languages.list'),
		get: operation('languages.get'),
		create: operation('languages.create'),
		update: operation('languages.update'),
		remove: operation('languages.remove'),
		createWithStatus: operation('languages.createWithStatus'),
		updateWithStatus: operation('languages.updateWithStatus'),
	},
	manufacturers: {
		list: operation('manufacturers.list'),
		get: operation('manufacturers.get'),
		create: operation('manufacturers.create'),
		update: operation('manufacturers.update'),
		remove: operation('manufacturers.remove'),
		createWithStatus: operation('manufacturers.createWithStatus'),
		updateWithStatus: operation('manufacturers.updateWithStatus'),
	},
	messages: {
		list: operation('messages.list'),
		get: operation('messages.get'),
		create: operation('messages.create'),
		update: operation('messages.update'),
		remove: operation('messages.remove'),
	},
	orderCarriers: {
		list: operation('orderCarriers.list'),
		get: operation('orderCarriers.get'),
		create: operation('orderCarriers.create'),
		update: operation('orderCarriers.update'),
		remove: operation('orderCarriers.remove'),
	},
	orderCartRules: {
		list: operation('orderCartRules.list'),
		get: operation('orderCartRules.get'),
		create: operation('orderCartRules.create'),
		update: operation('orderCartRules.update'),
		remove: operation('orderCartRules.remove'),
	},
	orderDetails: {
		list: operation('orderDetails.list'),
		get: operation('orderDetails.get'),
		create: operation('orderDetails.create'),
		update: operation('orderDetails.update'),
		remove: operation('orderDetails.remove'),
	},
	orderHistories: {
		list: operation('orderHistories.list'),
		get: operation('orderHistories.get'),
		create: operation('orderHistories.create'),
		update: operation('orderHistories.update'),
		remove: operation('orderHistories.remove'),
	},
	orderInvoices: {
		list: operation('orderInvoices.list'),
		get: operation('orderInvoices.get'),
		create: operation('orderInvoices.create'),
		update: operation('orderInvoices.update'),
		remove: operation('orderInvoices.remove'),
	},
	orderReturns: {
		list: operation('orderReturns.list'),
		get: operation('orderReturns.get'),
		create: operation('orderReturns.create'),
		update: operation('orderReturns.update'),
		remove: operation('orderReturns.remove'),
	},
	orderSlip: {
		list: operation('orderSlip.list'),
		get: operation('orderSlip.get'),
		create: operation('orderSlip.create'),
		update: operation('orderSlip.update'),
		remove: operation('orderSlip.remove'),
	},
	orderStates: {
		list: operation('orderStates.list'),
		get: operation('orderStates.get'),
		create: operation('orderStates.create'),
		update: operation('orderStates.update'),
		remove: operation('orderStates.remove'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		create: operation('orders.create'),
		update: operation('orders.update'),
		remove: operation('orders.remove'),
	},
	priceRanges: {
		list: operation('priceRanges.list'),
		get: operation('priceRanges.get'),
		create: operation('priceRanges.create'),
		update: operation('priceRanges.update'),
		remove: operation('priceRanges.remove'),
		createWithStatus: operation('priceRanges.createWithStatus'),
		updateWithStatus: operation('priceRanges.updateWithStatus'),
	},
	productCustomizationFields: {
		list: operation('productCustomizationFields.list'),
		get: operation('productCustomizationFields.get'),
		create: operation('productCustomizationFields.create'),
		update: operation('productCustomizationFields.update'),
		remove: operation('productCustomizationFields.remove'),
		createWithStatus: operation('productCustomizationFields.createWithStatus'),
		updateWithStatus: operation('productCustomizationFields.updateWithStatus'),
	},
	productFeatureValues: {
		list: operation('productFeatureValues.list'),
		get: operation('productFeatureValues.get'),
		create: operation('productFeatureValues.create'),
		update: operation('productFeatureValues.update'),
		remove: operation('productFeatureValues.remove'),
		createWithStatus: operation('productFeatureValues.createWithStatus'),
		updateWithStatus: operation('productFeatureValues.updateWithStatus'),
	},
	productFeatures: {
		list: operation('productFeatures.list'),
		get: operation('productFeatures.get'),
		create: operation('productFeatures.create'),
		update: operation('productFeatures.update'),
		remove: operation('productFeatures.remove'),
		createWithStatus: operation('productFeatures.createWithStatus'),
		updateWithStatus: operation('productFeatures.updateWithStatus'),
	},
	productOptionValues: {
		list: operation('productOptionValues.list'),
		get: operation('productOptionValues.get'),
		create: operation('productOptionValues.create'),
		update: operation('productOptionValues.update'),
		remove: operation('productOptionValues.remove'),
		createWithStatus: operation('productOptionValues.createWithStatus'),
		updateWithStatus: operation('productOptionValues.updateWithStatus'),
	},
	productOptions: {
		list: operation('productOptions.list'),
		get: operation('productOptions.get'),
		create: operation('productOptions.create'),
		update: operation('productOptions.update'),
		remove: operation('productOptions.remove'),
		createWithStatus: operation('productOptions.createWithStatus'),
		updateWithStatus: operation('productOptions.updateWithStatus'),
	},
	productSuppliers: {
		list: operation('productSuppliers.list'),
		get: operation('productSuppliers.get'),
		create: operation('productSuppliers.create'),
		update: operation('productSuppliers.update'),
		remove: operation('productSuppliers.remove'),
		createWithStatus: operation('productSuppliers.createWithStatus'),
		updateWithStatus: operation('productSuppliers.updateWithStatus'),
	},
	shopGroups: {
		list: operation('shopGroups.list'),
		get: operation('shopGroups.get'),
		create: operation('shopGroups.create'),
		update: operation('shopGroups.update'),
		remove: operation('shopGroups.remove'),
	},
	shopUrls: {
		list: operation('shopUrls.list'),
		get: operation('shopUrls.get'),
		create: operation('shopUrls.create'),
		update: operation('shopUrls.update'),
		remove: operation('shopUrls.remove'),
	},
	shops: {
		list: operation('shops.list'),
		get: operation('shops.get'),
		create: operation('shops.create'),
		update: operation('shops.update'),
		remove: operation('shops.remove'),
	},
	specificPriceRules: {
		list: operation('specificPriceRules.list'),
		get: operation('specificPriceRules.get'),
		create: operation('specificPriceRules.create'),
		update: operation('specificPriceRules.update'),
		remove: operation('specificPriceRules.remove'),
	},
	specificPrices: {
		list: operation('specificPrices.list'),
		get: operation('specificPrices.get'),
		create: operation('specificPrices.create'),
		update: operation('specificPrices.update'),
		remove: operation('specificPrices.remove'),
	},
	states: {
		list: operation('states.list'),
		get: operation('states.get'),
		create: operation('states.create'),
		update: operation('states.update'),
		remove: operation('states.remove'),
		createWithStatus: operation('states.createWithStatus'),
		updateWithStatus: operation('states.updateWithStatus'),
	},
	stockAvailables: {
		list: operation('stockAvailables.list'),
		get: operation('stockAvailables.get'),
		update: operation('stockAvailables.update'),
	},
	stockMovementReasons: {
		list: operation('stockMovementReasons.list'),
		get: operation('stockMovementReasons.get'),
		create: operation('stockMovementReasons.create'),
		update: operation('stockMovementReasons.update'),
		remove: operation('stockMovementReasons.remove'),
		createWithStatus: operation('stockMovementReasons.createWithStatus'),
		updateWithStatus: operation('stockMovementReasons.updateWithStatus'),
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
		update: operation('stores.update'),
		remove: operation('stores.remove'),
		updateWithStatus: operation('stores.updateWithStatus'),
	},
	suppliers: {
		list: operation('suppliers.list'),
		get: operation('suppliers.get'),
		create: operation('suppliers.create'),
		update: operation('suppliers.update'),
		remove: operation('suppliers.remove'),
		createWithStatus: operation('suppliers.createWithStatus'),
		updateWithStatus: operation('suppliers.updateWithStatus'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
		createWithStatus: operation('tags.createWithStatus'),
		updateWithStatus: operation('tags.updateWithStatus'),
	},
	taxRuleGroups: {
		list: operation('taxRuleGroups.list'),
		get: operation('taxRuleGroups.get'),
		create: operation('taxRuleGroups.create'),
		update: operation('taxRuleGroups.update'),
		remove: operation('taxRuleGroups.remove'),
	},
	taxRules: {
		list: operation('taxRules.list'),
		get: operation('taxRules.get'),
		create: operation('taxRules.create'),
		update: operation('taxRules.update'),
		remove: operation('taxRules.remove'),
	},
	taxes: {
		list: operation('taxes.list'),
		get: operation('taxes.get'),
		create: operation('taxes.create'),
		update: operation('taxes.update'),
		remove: operation('taxes.remove'),
	},
	warehouses: {
		list: operation('warehouses.list'),
		get: operation('warehouses.get'),
		create: operation('warehouses.create'),
		update: operation('warehouses.update'),
		createWithStatus: operation('warehouses.createWithStatus'),
		updateWithStatus: operation('warehouses.updateWithStatus'),
	},
	weightRanges: {
		list: operation('weightRanges.list'),
		get: operation('weightRanges.get'),
		create: operation('weightRanges.create'),
		update: operation('weightRanges.update'),
		remove: operation('weightRanges.remove'),
		createWithStatus: operation('weightRanges.createWithStatus'),
		updateWithStatus: operation('weightRanges.updateWithStatus'),
	},
	zones: {
		list: operation('zones.list'),
		get: operation('zones.get'),
		create: operation('zones.create'),
		update: operation('zones.update'),
		remove: operation('zones.remove'),
		createWithStatus: operation('zones.createWithStatus'),
		updateWithStatus: operation('zones.updateWithStatus'),
	},
	images: {
		getProductImage: operation('images.getProductImage'),
		addProductImage: operation('images.addProductImage'),
	},
};
