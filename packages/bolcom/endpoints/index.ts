import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BolcomContext } from '../index';
import { routes } from './routes';
import {
	bolcomEndpointInputSchemas as inputs,
	bolcomEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

export function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BolcomContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bolcom ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') ||
						(input.error.issues[0]?.code === 'unrecognized_keys'
							? input.error.issues[0].keys[0]
							: 'request')),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const refresh = (
			ctx as BolcomContext & { _refreshAuth?: () => Promise<string> }
		)._refreshAuth;
		const raw = await send(
			ctx.key,
			id,
			input.data as Record<string, unknown>,
			refresh
				? async () => {
						const renewed = await refresh();
						ctx.key = renewed;
						return renewed;
					}
				: undefined,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bolcom ' +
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
	commissions: {
		getBulk: operation('commissions.getBulk'),
		get: operation('commissions.get'),
		getRates: operation('commissions.getRates'),
	},
	insights: {
		getOffer: operation('insights.getOffer'),
		getPerformance: operation('insights.getPerformance'),
		getProductRanks: operation('insights.getProductRanks'),
		getSalesForecast: operation('insights.getSalesForecast'),
		getSearchTerms: operation('insights.getSearchTerms'),
	},
	inventory: { list: operation('inventory.list') },
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		getPdf: operation('invoices.getPdf'),
		getSpecification: operation('invoices.getSpecification'),
		getSpreadsheet: operation('invoices.getSpreadsheet'),
		listRequests: operation('invoices.listRequests'),
		upload: operation('invoices.upload'),
	},
	orders: {
		list: operation('orders.list'),
		cancelItems: operation('orders.cancelItems'),
		get: operation('orders.get'),
	},
	products: {
		listCategories: operation('products.listCategories'),
		search: operation('products.search'),
		listFilters: operation('products.listFilters'),
		getAssets: operation('products.getAssets'),
		listOffers: operation('products.listOffers'),
		getPlacement: operation('products.getPlacement'),
		getPriceBoundaries: operation('products.getPriceBoundaries'),
		getIdentifiers: operation('products.getIdentifiers'),
		getRatings: operation('products.getRatings'),
		exportWhiteSpots: operation('products.exportWhiteSpots'),
	},
	replenishments: {
		list: operation('replenishments.list'),
		create: operation('replenishments.create'),
		listDeliveryDates: operation('replenishments.listDeliveryDates'),
		listPickupSlots: operation('replenishments.listPickupSlots'),
		requestDestinations: operation('replenishments.requestDestinations'),
		getDestinations: operation('replenishments.getDestinations'),
		getProductLabels: operation('replenishments.getProductLabels'),
		get: operation('replenishments.get'),
		update: operation('replenishments.update'),
		getCarrierLabels: operation('replenishments.getCarrierLabels'),
		getPickList: operation('replenishments.getPickList'),
	},
	returns: {
		list: operation('returns.list'),
		create: operation('returns.create'),
		get: operation('returns.get'),
		handle: operation('returns.handle'),
	},
	shipments: {
		list: operation('shipments.list'),
		create: operation('shipments.create'),
		get: operation('shipments.get'),
		addTracking: operation('shipments.addTracking'),
	},
	shippingLabels: {
		create: operation('shippingLabels.create'),
		getDeliveryOptions: operation('shippingLabels.getDeliveryOptions'),
		get: operation('shippingLabels.get'),
	},
	deliveryPromise: { listProfiles: operation('deliveryPromise.listProfiles') },
	operators: {
		create: operation('operators.create'),
		replace: operation('operators.replace'),
		get: operation('operators.get'),
		delete: operation('operators.delete'),
		list: operation('operators.list'),
	},
	offers: {
		list: operation('offers.list'),
		create: operation('offers.create'),
		get: operation('offers.get'),
		delete: operation('offers.delete'),
		update: operation('offers.update'),
		editText: operation('offers.editText'),
		getSaleRestrictions: operation('offers.getSaleRestrictions'),
	},
	processes: {
		list: operation('processes.list'),
		getBulk: operation('processes.getBulk'),
		get: operation('processes.get'),
	},
	content: {
		getProduct: operation('content.getProduct'),
		getRecommendations: operation('content.getRecommendations'),
		submit: operation('content.submit'),
		getReport: operation('content.getReport'),
	},
	promotions: {
		list: operation('promotions.list'),
		get: operation('promotions.get'),
		listProducts: operation('promotions.listProducts'),
	},
	retailers: {
		get: operation('retailers.get'),
		getRatings: operation('retailers.getRatings'),
		getPerformance: operation('retailers.getPerformance'),
		getScores: operation('retailers.getScores'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		get: operation('subscriptions.get'),
		update: operation('subscriptions.update'),
		delete: operation('subscriptions.delete'),
		cleanup: operation('subscriptions.cleanup'),
		getKeys: operation('subscriptions.getKeys'),
		sendTest: operation('subscriptions.sendTest'),
	},
};
