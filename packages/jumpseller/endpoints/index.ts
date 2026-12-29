import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { JumpsellerContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	jumpsellerEndpointInputSchemas as inputs,
	jumpsellerEndpointOutputSchemas as outputs,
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

/** Core renews a refused token for reads. A 401 means that nothing ran, so a change is sent once more here. */
async function authorized(
	ctx: JumpsellerContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<JumpsellerContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Jumpseller ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Jumpseller ${id} answered in a shape this operation does not know, at ${where}.`
					: `Jumpseller accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	store: {
		getInfo: operation('store.getInfo'),
		listLanguages: operation('store.listLanguages'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	scripts: {
		list: operation('scripts.list'),
		create: operation('scripts.create'),
		listByApp: operation('scripts.listByApp'),
		delete: operation('scripts.delete'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		createHidden: operation('products.createHidden'),
		count: operation('products.count'),
		listAfter: operation('products.listAfter'),
		listByStatus: operation('products.listByStatus'),
		listByCategory: operation('products.listByCategory'),
		countByStatus: operation('products.countByStatus'),
		countByCategory: operation('products.countByCategory'),
		listTimeslots: operation('products.listTimeslots'),
		get: operation('products.get'),
		update: operation('products.update'),
		setSelling: operation('products.setSelling'),
		delete: operation('products.delete'),
		search: operation('products.search'),
	},
	reviews: {
		listByProduct: operation('reviews.listByProduct'),
		get: operation('reviews.get'),
		list: operation('reviews.list'),
	},
	options: {
		list: operation('options.list'),
		create: operation('options.create'),
		count: operation('options.count'),
		get: operation('options.get'),
		update: operation('options.update'),
		delete: operation('options.delete'),
	},
	optionValues: {
		list: operation('optionValues.list'),
		create: operation('optionValues.create'),
		count: operation('optionValues.count'),
		get: operation('optionValues.get'),
		update: operation('optionValues.update'),
		delete: operation('optionValues.delete'),
	},
	variants: {
		get: operation('variants.get'),
		update: operation('variants.update'),
		list: operation('variants.list'),
		create: operation('variants.create'),
		count: operation('variants.count'),
	},
	images: {
		list: operation('images.list'),
		create: operation('images.create'),
		count: operation('images.count'),
		get: operation('images.get'),
		setPosition: operation('images.setPosition'),
		delete: operation('images.delete'),
	},
	attachments: {
		list: operation('attachments.list'),
		create: operation('attachments.create'),
		count: operation('attachments.count'),
		get: operation('attachments.get'),
		delete: operation('attachments.delete'),
	},
	digitalFiles: {
		list: operation('digitalFiles.list'),
		create: operation('digitalFiles.create'),
		count: operation('digitalFiles.count'),
		get: operation('digitalFiles.get'),
		delete: operation('digitalFiles.delete'),
	},
	productFields: {
		list: operation('productFields.list'),
		add: operation('productFields.add'),
		count: operation('productFields.count'),
		update: operation('productFields.update'),
		delete: operation('productFields.delete'),
	},
	categories: {
		list: operation('categories.list'),
		create: operation('categories.create'),
		count: operation('categories.count'),
		get: operation('categories.get'),
		update: operation('categories.update'),
		setDisplay: operation('categories.setDisplay'),
		delete: operation('categories.delete'),
	},
	orders: {
		list: operation('orders.list'),
		create: operation('orders.create'),
		count: operation('orders.count'),
		listByStatus: operation('orders.listByStatus'),
		get: operation('orders.get'),
		getLinks: operation('orders.getLinks'),
		update: operation('orders.update'),
		setStatus: operation('orders.setStatus'),
		setShipment: operation('orders.setShipment'),
		search: operation('orders.search'),
		listAfter: operation('orders.listAfter'),
		listHistory: operation('orders.listHistory'),
		addHistory: operation('orders.addHistory'),
		listByCustomer: operation('orders.listByCustomer'),
		listByCustomerAndStatus: operation('orders.listByCustomerAndStatus'),
		getByPaymentNotification: operation('orders.getByPaymentNotification'),
		listShippingRates: operation('orders.listShippingRates'),
	},
	appointments: {
		list: operation('appointments.list'),
		get: operation('appointments.get'),
		update: operation('appointments.update'),
	},
	documents: {
		listByOrder: operation('documents.listByOrder'),
		create: operation('documents.create'),
		update: operation('documents.update'),
		delete: operation('documents.delete'),
		list: operation('documents.list'),
	},
	fulfillments: {
		count: operation('fulfillments.count'),
		getRates: operation('fulfillments.getRates'),
		getRateSettings: operation('fulfillments.getRateSettings'),
		list: operation('fulfillments.list'),
		create: operation('fulfillments.create'),
		getLabel: operation('fulfillments.getLabel'),
		get: operation('fulfillments.get'),
		update: operation('fulfillments.update'),
		listByOrder: operation('fulfillments.listByOrder'),
		search: operation('fulfillments.search'),
	},
	menus: {
		list: operation('menus.list'),
		get: operation('menus.get'),
		update: operation('menus.update'),
	},
	pages: {
		list: operation('pages.list'),
		create: operation('pages.create'),
		createDraft: operation('pages.createDraft'),
		count: operation('pages.count'),
		get: operation('pages.get'),
		update: operation('pages.update'),
		setDisplay: operation('pages.setDisplay'),
		delete: operation('pages.delete'),
	},
	pageImages: {
		list: operation('pageImages.list'),
		create: operation('pageImages.create'),
		count: operation('pageImages.count'),
		get: operation('pageImages.get'),
		update: operation('pageImages.update'),
		delete: operation('pageImages.delete'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		count: operation('customers.count'),
		getByEmail: operation('customers.getByEmail'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		setAccount: operation('customers.setAccount'),
		delete: operation('customers.delete'),
		search: operation('customers.search'),
	},
	customerCategories: {
		list: operation('customerCategories.list'),
		create: operation('customerCategories.create'),
		get: operation('customerCategories.get'),
		rename: operation('customerCategories.rename'),
		delete: operation('customerCategories.delete'),
		listCustomers: operation('customerCategories.listCustomers'),
		addCustomers: operation('customerCategories.addCustomers'),
		removeCustomer: operation('customerCategories.removeCustomer'),
	},
	priceLists: {
		list: operation('priceLists.list'),
		create: operation('priceLists.create'),
		get: operation('priceLists.get'),
		update: operation('priceLists.update'),
		delete: operation('priceLists.delete'),
		listPrices: operation('priceLists.listPrices'),
	},
	customerFields: {
		list: operation('customerFields.list'),
		add: operation('customerFields.add'),
		get: operation('customerFields.get'),
		update: operation('customerFields.update'),
		delete: operation('customerFields.delete'),
		count: operation('customerFields.count'),
	},
	promotions: {
		list: operation('promotions.list'),
		create: operation('promotions.create'),
		get: operation('promotions.get'),
		replace: operation('promotions.replace'),
		delete: operation('promotions.delete'),
	},
	paymentMethods: {
		list: operation('paymentMethods.list'),
		create: operation('paymentMethods.create'),
		get: operation('paymentMethods.get'),
		update: operation('paymentMethods.update'),
	},
	shippingMethods: {
		list: operation('shippingMethods.list'),
		create: operation('shippingMethods.create'),
		get: operation('shippingMethods.get'),
		update: operation('shippingMethods.update'),
		delete: operation('shippingMethods.delete'),
	},
	locations: {
		list: operation('locations.list'),
		create: operation('locations.create'),
		get: operation('locations.get'),
		replace: operation('locations.replace'),
		delete: operation('locations.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		get: operation('customFields.get'),
		replace: operation('customFields.replace'),
		delete: operation('customFields.delete'),
	},
	customFieldOptions: {
		list: operation('customFieldOptions.list'),
		create: operation('customFieldOptions.create'),
		get: operation('customFieldOptions.get'),
		rename: operation('customFieldOptions.rename'),
		delete: operation('customFieldOptions.delete'),
	},
	checkoutFields: {
		list: operation('checkoutFields.list'),
		create: operation('checkoutFields.create'),
		get: operation('checkoutFields.get'),
		update: operation('checkoutFields.update'),
		delete: operation('checkoutFields.delete'),
	},
	countries: {
		list: operation('countries.list'),
		get: operation('countries.get'),
		listRegions: operation('countries.listRegions'),
		listMunicipalities: operation('countries.listMunicipalities'),
		getRegion: operation('countries.getRegion'),
	},
	taxes: {
		list: operation('taxes.list'),
		create: operation('taxes.create'),
		get: operation('taxes.get'),
		update: operation('taxes.update'),
		delete: operation('taxes.delete'),
		getSettings: operation('taxes.getSettings'),
	},
	carts: { get: operation('carts.get') },
	stock: { list: operation('stock.list'), set: operation('stock.set') },
};
