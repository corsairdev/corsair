import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SallaContext } from '../index';
import {
	addDigitalFile,
	addImage,
	addImageBySku,
	exportUrls,
	fileMeta,
	fileSchemas,
	importCustomers,
	importProducts,
	importStatuses,
	importUrls,
	updateImage,
} from './files';
import { routes } from './routes';
import {
	sallaEndpointInputSchemas as inputs,
	sallaEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

const place = (issue?: { path: PropertyKey[] }) =>
	issue?.path.map(String).join('.') || 'request';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SallaContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Salla ' +
					id +
					' input at ' +
					place(input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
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
					? 'Invalid or empty Salla ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Salla accepted ' + id + ', but its reply was unexpected at ') +
					place(output.error?.issues[0]) +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	store: { get: operation('store.get'), getUser: operation('store.getUser') },
	employees: { list: operation('employees.list') },
	scopes: { list: operation('scopes.list'), get: operation('scopes.get') },
	settings: {
		list: operation('settings.list'),
		get: operation('settings.get'),
		update: operation('settings.update'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		getBySku: operation('products.getBySku'),
		delete: operation('products.delete'),
		deleteBySku: operation('products.deleteBySku'),
		updateBySku: operation('products.updateBySku'),
		setStatus: operation('products.setStatus'),
		setPriceBySku: operation('products.setPriceBySku'),
		setPrices: operation('products.setPrices'),
		runAction: operation('products.runAction'),
		create: operation('products.create'),
		createAndSell: operation('products.createAndSell'),
		update: operation('products.update'),
		updateSale: operation('products.updateSale'),
		importFile: importProducts,
	},
	stock: {
		list: operation('stock.list'),
		listChanges: operation('stock.listChanges'),
		listReasons: operation('stock.listReasons'),
		update: operation('stock.update'),
	},
	variants: {
		list: operation('variants.list'),
		get: operation('variants.get'),
		update: operation('variants.update'),
	},
	productTags: {
		list: operation('productTags.list'),
		create: operation('productTags.create'),
	},
	productOptions: {
		get: operation('productOptions.get'),
		create: operation('productOptions.create'),
		update: operation('productOptions.update'),
		delete: operation('productOptions.delete'),
		getValue: operation('productOptions.getValue'),
		addValue: operation('productOptions.addValue'),
		updateValue: operation('productOptions.updateValue'),
		deleteValue: operation('productOptions.deleteValue'),
	},
	optionTemplates: {
		list: operation('optionTemplates.list'),
		get: operation('optionTemplates.get'),
		create: operation('optionTemplates.create'),
		update: operation('optionTemplates.update'),
		delete: operation('optionTemplates.delete'),
	},
	productMedia: {
		addVideo: operation('productMedia.addVideo'),
		addVideoBySku: operation('productMedia.addVideoBySku'),
		delete: operation('productMedia.delete'),
		addImage: addImage,
		addImageBySku: addImageBySku,
		updateImage: updateImage,
	},
	digital: {
		addCodes: operation('digital.addCodes'),
		deleteFile: operation('digital.deleteFile'),
		addFile: addDigitalFile,
	},
	categories: {
		list: operation('categories.list'),
		get: operation('categories.get'),
		listChildren: operation('categories.listChildren'),
		listProducts: operation('categories.listProducts'),
		search: operation('categories.search'),
		create: operation('categories.create'),
		update: operation('categories.update'),
		delete: operation('categories.delete'),
	},
	brands: {
		list: operation('brands.list'),
		get: operation('brands.get'),
		create: operation('brands.create'),
		update: operation('brands.update'),
		delete: operation('brands.delete'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		create: operation('orders.create'),
		createDraft: operation('orders.createDraft'),
		duplicate: operation('orders.duplicate'),
		createExternal: operation('orders.createExternal'),
		update: operation('orders.update'),
		setStatus: operation('orders.setStatus'),
		runAction: operation('orders.runAction'),
		relocateStock: operation('orders.relocateStock'),
		listHistory: operation('orders.listHistory'),
		addNote: operation('orders.addNote'),
		setStatusesFromFile: importStatuses,
	},
	orderItems: {
		list: operation('orderItems.list'),
		create: operation('orderItems.create'),
		update: operation('orderItems.update'),
		delete: operation('orderItems.delete'),
		attachDigital: operation('orderItems.attachDigital'),
	},
	orderStatuses: {
		list: operation('orderStatuses.list'),
		get: operation('orderStatuses.get'),
		create: operation('orderStatuses.create'),
		update: operation('orderStatuses.update'),
		sort: operation('orderStatuses.sort'),
	},
	orderTags: {
		list: operation('orderTags.list'),
		create: operation('orderTags.create'),
		update: operation('orderTags.update'),
		delete: operation('orderTags.delete'),
		assign: operation('orderTags.assign'),
		unassign: operation('orderTags.unassign'),
	},
	orderOptions: {
		list: operation('orderOptions.list'),
		get: operation('orderOptions.get'),
		create: operation('orderOptions.create'),
		update: operation('orderOptions.update'),
		delete: operation('orderOptions.delete'),
	},
	orderAssignment: {
		listRules: operation('orderAssignment.listRules'),
		createRules: operation('orderAssignment.createRules'),
		updateRule: operation('orderAssignment.updateRule'),
		get: operation('orderAssignment.get'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
		create: operation('invoices.create'),
		print: operation('invoices.print'),
		send: operation('invoices.send'),
	},
	reservations: { list: operation('reservations.list') },
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		delete: operation('customers.delete'),
		ban: operation('customers.ban'),
		unban: operation('customers.unban'),
		importFile: importCustomers,
	},
	customerGroups: {
		list: operation('customerGroups.list'),
		create: operation('customerGroups.create'),
		update: operation('customerGroups.update'),
		delete: operation('customerGroups.delete'),
		addCustomers: operation('customerGroups.addCustomers'),
		updateDefault: operation('customerGroups.updateDefault'),
	},
	loyalty: {
		list: operation('loyalty.list'),
		update: operation('loyalty.update'),
	},
	wallets: {
		deposit: operation('wallets.deposit'),
		withdraw: operation('wallets.withdraw'),
	},
	carts: {
		listAbandoned: operation('carts.listAbandoned'),
		getAbandoned: operation('carts.getAbandoned'),
	},
	coupons: {
		list: operation('coupons.list'),
		get: operation('coupons.get'),
		listCodes: operation('coupons.listCodes'),
		getStatistics: operation('coupons.getStatistics'),
		create: operation('coupons.create'),
		update: operation('coupons.update'),
		delete: operation('coupons.delete'),
	},
	specialOffers: {
		list: operation('specialOffers.list'),
		get: operation('specialOffers.get'),
		create: operation('specialOffers.create'),
		update: operation('specialOffers.update'),
		setStatus: operation('specialOffers.setStatus'),
		delete: operation('specialOffers.delete'),
	},
	affiliates: {
		list: operation('affiliates.list'),
		get: operation('affiliates.get'),
		listLinks: operation('affiliates.listLinks'),
		create: operation('affiliates.create'),
		update: operation('affiliates.update'),
		delete: operation('affiliates.delete'),
	},
	advertisements: {
		list: operation('advertisements.list'),
		get: operation('advertisements.get'),
		create: operation('advertisements.create'),
		update: operation('advertisements.update'),
		delete: operation('advertisements.delete'),
	},
	reviews: {
		list: operation('reviews.list'),
		get: operation('reviews.get'),
		setPublished: operation('reviews.setPublished'),
	},
	feedbacks: {
		list: operation('feedbacks.list'),
		get: operation('feedbacks.get'),
		create: operation('feedbacks.create'),
		setPublished: operation('feedbacks.setPublished'),
		reply: operation('feedbacks.reply'),
		updateReply: operation('feedbacks.updateReply'),
	},
	branches: {
		list: operation('branches.list'),
		get: operation('branches.get'),
		create: operation('branches.create'),
		update: operation('branches.update'),
		delete: operation('branches.delete'),
	},
	branchAllocations: {
		list: operation('branchAllocations.list'),
		get: operation('branchAllocations.get'),
		create: operation('branchAllocations.create'),
		update: operation('branchAllocations.update'),
		delete: operation('branchAllocations.delete'),
		setStrategy: operation('branchAllocations.setStrategy'),
	},
	deliveryZones: {
		list: operation('deliveryZones.list'),
		get: operation('deliveryZones.get'),
		create: operation('deliveryZones.create'),
		update: operation('deliveryZones.update'),
		delete: operation('deliveryZones.delete'),
	},
	shipments: {
		list: operation('shipments.list'),
		get: operation('shipments.get'),
		track: operation('shipments.track'),
		create: operation('shipments.create'),
		update: operation('shipments.update'),
		cancel: operation('shipments.cancel'),
		return: operation('shipments.return'),
		requestLabel: operation('shipments.requestLabel'),
	},
	shippingCompanies: {
		list: operation('shippingCompanies.list'),
		get: operation('shippingCompanies.get'),
		listOptions: operation('shippingCompanies.listOptions'),
		estimateRates: operation('shippingCompanies.estimateRates'),
		listCities: operation('shippingCompanies.listCities'),
		create: operation('shippingCompanies.create'),
		update: operation('shippingCompanies.update'),
		updateCities: operation('shippingCompanies.updateCities'),
		delete: operation('shippingCompanies.delete'),
	},
	shippingZones: {
		list: operation('shippingZones.list'),
		get: operation('shippingZones.get'),
		create: operation('shippingZones.create'),
		update: operation('shippingZones.update'),
		delete: operation('shippingZones.delete'),
	},
	shippingRoutes: {
		list: operation('shippingRoutes.list'),
		get: operation('shippingRoutes.get'),
		create: operation('shippingRoutes.create'),
		update: operation('shippingRoutes.update'),
		updateDefault: operation('shippingRoutes.updateDefault'),
		delete: operation('shippingRoutes.delete'),
	},
	deliveryPromises: {
		list: operation('deliveryPromises.list'),
		get: operation('deliveryPromises.get'),
		update: operation('deliveryPromises.update'),
	},
	payments: {
		listMethods: operation('payments.listMethods'),
		listBanks: operation('payments.listBanks'),
		getBank: operation('payments.getBank'),
	},
	transactions: {
		list: operation('transactions.list'),
		get: operation('transactions.get'),
		refund: operation('transactions.refund'),
		print: operation('transactions.print'),
	},
	settlements: {
		list: operation('settlements.list'),
		get: operation('settlements.get'),
		create: operation('settlements.create'),
		update: operation('settlements.update'),
		delete: operation('settlements.delete'),
	},
	subscriptions: {
		updatePaymentMethod: operation('subscriptions.updatePaymentMethod'),
		cancel: operation('subscriptions.cancel'),
		charge: operation('subscriptions.charge'),
	},
	taxes: {
		list: operation('taxes.list'),
		get: operation('taxes.get'),
		create: operation('taxes.create'),
		update: operation('taxes.update'),
		delete: operation('taxes.delete'),
	},
	currencies: {
		list: operation('currencies.list'),
		listAvailable: operation('currencies.listAvailable'),
		activate: operation('currencies.activate'),
	},
	languages: {
		list: operation('languages.list'),
		add: operation('languages.add'),
		update: operation('languages.update'),
	},
	countries: {
		list: operation('countries.list'),
		get: operation('countries.get'),
		listCities: operation('countries.listCities'),
		listDistricts: operation('countries.listDistricts'),
	},
	seo: {
		get: operation('seo.get'),
		update: operation('seo.update'),
		updateUrls: operation('seo.updateUrls'),
	},
	dns: {
		list: operation('dns.list'),
		create: operation('dns.create'),
		delete: operation('dns.delete'),
	},
	exports: {
		listColumns: operation('exports.listColumns'),
		listTemplates: operation('exports.listTemplates'),
		createTemplate: operation('exports.createTemplate'),
		updateTemplate: operation('exports.updateTemplate'),
		deleteTemplate: operation('exports.deleteTemplate'),
		listLogs: operation('exports.listLogs'),
		emailCustomers: operation('exports.emailCustomers'),
		emailOrders: operation('exports.emailOrders'),
		emailProducts: operation('exports.emailProducts'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		listEvents: operation('webhooks.listEvents'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	customUrls: { importFile: importUrls, exportFile: exportUrls },
};
