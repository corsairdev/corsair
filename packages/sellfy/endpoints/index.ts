import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Route } from '../client';
import { send } from '../client';
import type { SellfyContext } from '../index';
import { responseObject } from './response';

function operation<I extends z.ZodType, O extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: I,
	output: O,
	route: Route,
) {
	const endpoint: CorsairEndpoint<
		SellfyContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) throw new Error('Invalid Sellfy ' + id + ' input');
		// Field types vary by route. The input schema above validates them before dispatch.
		const result = output.safeParse(
			await send(ctx.key, id, route, parsed.data as Record<string, unknown>),
		);
		if (!result.success)
			throw new Error(
				'Invalid or empty Sellfy ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}

// Generated from https://api.sellfy.com/openapi.json
const args0 = z.strictObject({});
const result0 = responseObject({ message: z.literal(['pong']) });
const responseActivations1 = z.array(
	responseObject({ id: z.string().min(1), activated_at: z.string() }),
);
const responseValidateLicenseResult2 = responseObject({
	valid: z.boolean(),
	status: z.string(),
	activations: responseActivations1,
});
const args1 = z.strictObject({
	product_id: z.string(),
	license_key: z.string().min(1),
});
const inputActivateLicenseBody3 = z.strictObject({
	product_id: z.string(),
	license_key: z.string().min(1),
	meta: z.record(z.string(), z.json()).optional(),
});
const args2 = z.strictObject({ body: inputActivateLicenseBody3 });
const result2 = responseObject({
	id: z.string().min(1),
	activated_at: z.string(),
});
const args3 = z.strictObject({
	activation_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args4 = z.strictObject({ body: args1 });
const responseLogo4 = responseObject({
	url: z.string(),
	alt: z.string().nullable(),
	width: z.int().nullable(),
	height: z.int().nullable(),
});
const responseGetStoreResult5 = responseObject({
	name: z.string(),
	url: z.string(),
	logo: responseLogo4.nullable(),
	currency: z.string(),
	language: z.string(),
	cart_enabled: z.boolean(),
	prices_include_tax: z.boolean(),
});
const inputSort6 = z.literal([
	'featured',
	'newest',
	'oldest',
	'price_asc',
	'price_desc',
	'name',
]);
const responseType7 = z.literal([
	'digital',
	'physical',
	'merch',
	'freebie',
	'subscription',
	'bundle',
]);
const responsePrice8 = responseObject({
	amount: z.int(),
	currency: z.string(),
	formatted: z.string(),
});
const responseSale9 = responseObject({
	percent_off: z.int().nullable(),
	amount_off: responsePrice8.nullable(),
	ends_at: z.string().nullable(),
});
const responseSubscription10 = responseObject({
	interval: z.literal(['week', 'month', 'year']),
}).nullable();
const responseItemsItem11 = responseObject({
	key: z.string(),
	slug: z.string(),
	name: z.string(),
	type: responseType7,
	url: z.string(),
	image: responseLogo4.nullable(),
	description_text: z.string(),
	price: responsePrice8,
	price_max: responsePrice8,
	compare_at_price: responsePrice8.nullable(),
	pay_what_you_want: z.boolean(),
	sale: responseSale9.nullable(),
	available: z.boolean(),
	sold_out: z.boolean(),
	subscription: responseSubscription10,
	variant_count: z.int(),
	cart_supported: z.boolean(),
	cart_unsupported_reason: z.literal(['subscription']).nullable(),
	custom_fields_required: z.boolean(),
	categories: z.array(z.string()),
});
const responseListProductsResult12 = responseObject({
	items: z.array(responseItemsItem11),
	page: z.int(),
	per_page: z.int(),
	total: z.int(),
	has_more: z.boolean(),
});
const args6 = z.strictObject({
	category: z.string().nullable().optional(),
	category_ids: z.string().nullable().optional(),
	q: z.string().min(1).max(200).nullable().optional(),
	sort: inputSort6.optional(),
	page: z.int().min(1).max(10000).optional(),
	per_page: z.int().min(1).max(100).optional(),
});
const responseMediaItem13 = responseObject({
	id: z.string().min(1),
	kind: z.literal(['image', 'embed']),
	url: z.string(),
	alt: z.string().nullable(),
	width: z.int().nullable(),
	height: z.int().nullable(),
	embed_url: z.string().nullable(),
});
const responseVariantsItem14 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	is_default: z.boolean(),
	price: responsePrice8,
	compare_at_price: responsePrice8.nullable(),
	available: z.boolean(),
	image: responseLogo4.nullable(),
	media_ids: z.array(z.string()),
});
const responseVariantsItem15 = responseObject({
	id: z.string().min(1),
	name: z.string(),
	available: z.boolean(),
	image: responseLogo4.nullable(),
});
const responseMembersItem16 = responseObject({
	key: z.string().nullable(),
	name: z.string(),
	url: z.string().nullable(),
	image: responseLogo4.nullable(),
	variants: z.array(responseVariantsItem15),
});
const responseType17 = z.literal([
	'text',
	'textarea',
	'number',
	'dropdown',
	'checkbox',
	'date',
]);
const responseFieldsItem18 = responseObject({
	name: z.string(),
	label: z.string(),
	type: responseType17,
	required: z.boolean(),
	placeholder: z.string().nullable(),
	min_length: z.int().nullable(),
	max_length: z.int().nullable(),
	min_value: z.number().nullable(),
	max_value: z.number().nullable(),
	choices: z.array(z.string()).nullable(),
});
const responseCustomFieldsItem19 = responseObject({
	name: z.string(),
	fields: z.array(responseFieldsItem18),
});
const responseGetProductResult20 = responseObject({
	key: z.string(),
	slug: z.string(),
	name: z.string(),
	type: responseType7,
	url: z.string(),
	image: responseLogo4.nullable(),
	description_text: z.string(),
	price: responsePrice8,
	price_max: responsePrice8,
	compare_at_price: responsePrice8.nullable(),
	pay_what_you_want: z.boolean(),
	sale: responseSale9.nullable(),
	available: z.boolean(),
	sold_out: z.boolean(),
	subscription: responseSubscription10,
	variant_count: z.int(),
	cart_supported: z.boolean(),
	cart_unsupported_reason: z.literal(['subscription']).nullable(),
	custom_fields_required: z.boolean(),
	categories: z.array(z.string()),
	description_html: z.string(),
	media: z.array(responseMediaItem13),
	variants: z.array(responseVariantsItem14),
	bundle: responseObject({
		members: z.array(responseMembersItem16),
	}).nullable(),
	custom_fields: z.array(responseCustomFieldsItem19),
});
const args7 = z.strictObject({
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const responseItemsItem21 = responseObject({
	id: z.string().min(1),
	rating: z.int(),
	display_name: z.string(),
	content: z.string(),
	created_at: z.string(),
	images: z.array(responseLogo4),
});
const responseListProductReviewsResult22 = responseObject({
	average_rating: z.number().nullable(),
	total: z.int(),
	items: z.array(responseItemsItem21),
	page: z.int(),
	per_page: z.int(),
	has_more: z.boolean(),
});
const args8 = z.strictObject({
	key: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	page: z.int().min(1).max(1000).optional(),
	per_page: z.int().min(1).max(50).optional(),
});
const responseItemsItem23 = responseObject({
	id: z.string().min(1),
	slug: z.string(),
	title: z.string(),
	url: z.string(),
});
const result9 = responseObject({ items: z.array(responseItemsItem23) });
const inputCustomFieldsValue24 = z.record(
	z.string(),
	z.union([z.boolean(), z.int(), z.number(), z.string().max(1000)]),
);
const inputItemsItem25 = z.strictObject({
	product: z.string().min(1).max(200),
	variant: z.string().min(1).max(100).nullable().optional(),
	quantity: z.int().min(1).max(10000).optional(),
	pay_what_you_want_amount: z
		.int()
		.min(0)
		.max(1000000000000)
		.nullable()
		.optional(),
	custom_fields: z
		.record(z.string(), inputCustomFieldsValue24)
		.nullable()
		.optional(),
	bundle_selections: z
		.array(z.string().min(1).max(100))
		.max(50)
		.nullable()
		.optional(),
});
const inputCreateCartBody26 = z.strictObject({
	items: z.array(inputItemsItem25).min(1).max(100),
});
const responseProduct27 = responseObject({
	key: z.string(),
	name: z.string(),
	url: z.string(),
	image: responseLogo4.nullable(),
	variant_count: z.int(),
});
const responseCustomFieldsItem28 = responseObject({
	label: z.string(),
	value: z.json(),
	type: responseType17,
});
const responseBundleMembersItem29 = responseObject({
	name: z.string(),
	variant: responseObject({ id: z.string().min(1), name: z.string() }),
});
const responseItemsItem30 = responseObject({
	id: z.string().min(1),
	product: responseProduct27,
	variant: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullable(),
	quantity: z.int(),
	unit_price: responsePrice8,
	discount: responsePrice8.nullable(),
	total: responsePrice8,
	discounted_unit_price: responsePrice8,
	available_quantity: z.int().nullable(),
	custom_fields: z.array(responseCustomFieldsItem28),
	bundle_members: z.array(responseBundleMembersItem29),
});
const responseDiscount31 = responseObject({
	code: z.string().nullable(),
	amount: responsePrice8,
}).nullable();
const responseCreateCartResult32 = responseObject({
	id: z.string().min(1),
	status: z.literal(['open', 'completed']),
	currency: z.string(),
	items: z.array(responseItemsItem30),
	item_count: z.int(),
	subtotal: responsePrice8,
	discount: responseDiscount31,
	total: responsePrice8,
	prices_include_tax: z.boolean(),
	checkout_url: z.string().nullable(),
	checkout_popup_url: z.string().nullable(),
	order_ref: z.string().nullable(),
});
const args10 = z.strictObject({ body: inputCreateCartBody26 });
const args11 = z.strictObject({
	cart_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args12 = z.strictObject({
	cart_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: inputItemsItem25,
});
const args13 = z.strictObject({
	cart_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ quantity: z.int().min(0).max(10000) }),
});
const args14 = z.strictObject({
	cart_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	item_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const args15 = z.strictObject({
	cart_id: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
	body: z.strictObject({ code: z.string().min(1).max(100) }),
});
const responseStatus33 = z.literal([
	'paid',
	'pending',
	'refunded',
	'partially_refunded',
	'failed',
]);
const responseItemsItem34 = responseObject({
	product: responseObject({ key: z.string(), name: z.string() }),
	variant: responseObject({
		id: z.string().min(1),
		name: z.string(),
	}).nullable(),
	quantity: z.int(),
	unit_price: responsePrice8,
	discount: responsePrice8.nullable(),
	total: responsePrice8,
	bundle_members: z.array(responseBundleMembersItem29),
});
const responseGetOrderResult35 = responseObject({
	order_ref: z.string(),
	id: z.string().min(1),
	status: responseStatus33,
	created_at: z.string().nullable(),
	currency: z.string(),
	items: z.array(responseItemsItem34),
	subtotal: responsePrice8,
	discount: responseDiscount31,
	amount: responsePrice8,
});
const args16 = z.strictObject({
	order_ref: z
		.string()
		.refine((value) =>
			/^[a-zA-Z0-9_~:@+-][a-zA-Z0-9._~:@+-]*$/.test(String(value)),
		),
});
const operations: {
	'ping.ping': ReturnType<typeof operation<typeof args0, typeof result0>>;
	'licenses.validateLicense': ReturnType<
		typeof operation<typeof args1, typeof responseValidateLicenseResult2>
	>;
	'licenses.activateLicense': ReturnType<
		typeof operation<typeof args2, typeof result2>
	>;
	'licenses.deactivateLicense': ReturnType<
		typeof operation<typeof args3, typeof responseValidateLicenseResult2>
	>;
	'licenses.revokeLicense': ReturnType<
		typeof operation<typeof args4, typeof responseValidateLicenseResult2>
	>;
	'storefront.getStore': ReturnType<
		typeof operation<typeof args0, typeof responseGetStoreResult5>
	>;
	'storefront.listProducts': ReturnType<
		typeof operation<typeof args6, typeof responseListProductsResult12>
	>;
	'storefront.getProduct': ReturnType<
		typeof operation<typeof args7, typeof responseGetProductResult20>
	>;
	'storefront.listProductReviews': ReturnType<
		typeof operation<typeof args8, typeof responseListProductReviewsResult22>
	>;
	'storefront.listCategories': ReturnType<
		typeof operation<typeof args0, typeof result9>
	>;
	'storefront.createCart': ReturnType<
		typeof operation<typeof args10, typeof responseCreateCartResult32>
	>;
	'storefront.getCart': ReturnType<
		typeof operation<typeof args11, typeof responseCreateCartResult32>
	>;
	'storefront.addCartItem': ReturnType<
		typeof operation<typeof args12, typeof responseCreateCartResult32>
	>;
	'storefront.updateCartItem': ReturnType<
		typeof operation<typeof args13, typeof responseCreateCartResult32>
	>;
	'storefront.removeCartItem': ReturnType<
		typeof operation<typeof args14, typeof responseCreateCartResult32>
	>;
	'storefront.applyCartDiscount': ReturnType<
		typeof operation<typeof args15, typeof responseCreateCartResult32>
	>;
	'orders.getOrder': ReturnType<
		typeof operation<typeof args16, typeof responseGetOrderResult35>
	>;
} = {
	'ping.ping': operation('ping.ping', 'read', 'Ping the API', args0, result0, {
		path: '/ping/',
		method: 'GET',
		fields: {},
	}),
	'licenses.validateLicense': operation(
		'licenses.validateLicense',
		'read',
		'Validate a license key',
		args1,
		responseValidateLicenseResult2,
		{
			path: '/v1/licenses/validate/',
			method: 'GET',
			fields: {
				product_id: ['query', 'product_id'],
				license_key: ['query', 'license_key'],
			},
		},
	),
	'licenses.activateLicense': operation(
		'licenses.activateLicense',
		'destructive',
		'Activate a license key',
		args2,
		result2,
		{ path: '/v1/licenses/activations/', method: 'POST', fields: {} },
	),
	'licenses.deactivateLicense': operation(
		'licenses.deactivateLicense',
		'destructive',
		'Deactivate a license key activation',
		args3,
		responseValidateLicenseResult2,
		{
			path: '/v1/licenses/activations/{activation_id}/',
			method: 'DELETE',
			fields: { activation_id: ['path', 'activation_id'] },
		},
	),
	'licenses.revokeLicense': operation(
		'licenses.revokeLicense',
		'destructive',
		'Revoke a license key',
		args4,
		responseValidateLicenseResult2,
		{ path: '/v1/licenses/revoke/', method: 'POST', fields: {} },
	),
	'storefront.getStore': operation(
		'storefront.getStore',
		'read',
		'Get the store',
		args0,
		responseGetStoreResult5,
		{ path: '/v1/storefront/store', method: 'GET', fields: {} },
	),
	'storefront.listProducts': operation(
		'storefront.listProducts',
		'read',
		'List products',
		args6,
		responseListProductsResult12,
		{
			path: '/v1/storefront/products',
			method: 'GET',
			fields: {
				category: ['query', 'category'],
				category_ids: ['query', 'category_ids'],
				q: ['query', 'q'],
				sort: ['query', 'sort'],
				page: ['query', 'page'],
				per_page: ['query', 'per_page'],
			},
		},
	),
	'storefront.getProduct': operation(
		'storefront.getProduct',
		'read',
		'Get a product',
		args7,
		responseGetProductResult20,
		{
			path: '/v1/storefront/products/{key}',
			method: 'GET',
			fields: { key: ['path', 'key'] },
		},
	),
	'storefront.listProductReviews': operation(
		'storefront.listProductReviews',
		'read',
		'List the reviews of a product',
		args8,
		responseListProductReviewsResult22,
		{
			path: '/v1/storefront/products/{key}/reviews',
			method: 'GET',
			fields: {
				key: ['path', 'key'],
				page: ['query', 'page'],
				per_page: ['query', 'per_page'],
			},
		},
	),
	'storefront.listCategories': operation(
		'storefront.listCategories',
		'read',
		'List categories',
		args0,
		result9,
		{ path: '/v1/storefront/categories', method: 'GET', fields: {} },
	),
	'storefront.createCart': operation(
		'storefront.createCart',
		'write',
		'Create a cart',
		args10,
		responseCreateCartResult32,
		{ path: '/v1/storefront/carts', method: 'POST', fields: {} },
	),
	'storefront.getCart': operation(
		'storefront.getCart',
		'read',
		'Get a cart',
		args11,
		responseCreateCartResult32,
		{
			path: '/v1/storefront/carts/{cart_id}',
			method: 'GET',
			fields: { cart_id: ['path', 'cart_id'] },
		},
	),
	'storefront.addCartItem': operation(
		'storefront.addCartItem',
		'write',
		'Add an item to a cart',
		args12,
		responseCreateCartResult32,
		{
			path: '/v1/storefront/carts/{cart_id}/items',
			method: 'POST',
			fields: { cart_id: ['path', 'cart_id'] },
		},
	),
	'storefront.updateCartItem': operation(
		'storefront.updateCartItem',
		'write',
		'Change the quantity of a cart line',
		args13,
		responseCreateCartResult32,
		{
			path: '/v1/storefront/carts/{cart_id}/items/{item_id}',
			method: 'PATCH',
			fields: { cart_id: ['path', 'cart_id'], item_id: ['path', 'item_id'] },
		},
	),
	'storefront.removeCartItem': operation(
		'storefront.removeCartItem',
		'destructive',
		'Remove a cart line',
		args14,
		responseCreateCartResult32,
		{
			path: '/v1/storefront/carts/{cart_id}/items/{item_id}',
			method: 'DELETE',
			fields: { cart_id: ['path', 'cart_id'], item_id: ['path', 'item_id'] },
		},
	),
	'storefront.applyCartDiscount': operation(
		'storefront.applyCartDiscount',
		'write',
		'Apply a discount code to a cart',
		args15,
		responseCreateCartResult32,
		{
			path: '/v1/storefront/carts/{cart_id}/discount',
			method: 'POST',
			fields: { cart_id: ['path', 'cart_id'] },
		},
	),
	'orders.getOrder': operation(
		'orders.getOrder',
		'read',
		'Get an order',
		args16,
		responseGetOrderResult35,
		{
			path: '/v1/orders/{order_ref}',
			method: 'GET',
			fields: { order_ref: ['path', 'order_ref'] },
		},
	),
} as const;
export const sellfyEndpoints: {
	ping: { ping: Operations['ping.ping']['endpoint'] };
	licenses: {
		validateLicense: Operations['licenses.validateLicense']['endpoint'];
		activateLicense: Operations['licenses.activateLicense']['endpoint'];
		deactivateLicense: Operations['licenses.deactivateLicense']['endpoint'];
		revokeLicense: Operations['licenses.revokeLicense']['endpoint'];
	};
	storefront: {
		getStore: Operations['storefront.getStore']['endpoint'];
		listProducts: Operations['storefront.listProducts']['endpoint'];
		getProduct: Operations['storefront.getProduct']['endpoint'];
		listProductReviews: Operations['storefront.listProductReviews']['endpoint'];
		listCategories: Operations['storefront.listCategories']['endpoint'];
		createCart: Operations['storefront.createCart']['endpoint'];
		getCart: Operations['storefront.getCart']['endpoint'];
		addCartItem: Operations['storefront.addCartItem']['endpoint'];
		updateCartItem: Operations['storefront.updateCartItem']['endpoint'];
		removeCartItem: Operations['storefront.removeCartItem']['endpoint'];
		applyCartDiscount: Operations['storefront.applyCartDiscount']['endpoint'];
	};
	orders: { getOrder: Operations['orders.getOrder']['endpoint'] };
} = {
	ping: { ping: operations['ping.ping'].endpoint },
	licenses: {
		validateLicense: operations['licenses.validateLicense'].endpoint,
		activateLicense: operations['licenses.activateLicense'].endpoint,
		deactivateLicense: operations['licenses.deactivateLicense'].endpoint,
		revokeLicense: operations['licenses.revokeLicense'].endpoint,
	},
	storefront: {
		getStore: operations['storefront.getStore'].endpoint,
		listProducts: operations['storefront.listProducts'].endpoint,
		getProduct: operations['storefront.getProduct'].endpoint,
		listProductReviews: operations['storefront.listProductReviews'].endpoint,
		listCategories: operations['storefront.listCategories'].endpoint,
		createCart: operations['storefront.createCart'].endpoint,
		getCart: operations['storefront.getCart'].endpoint,
		addCartItem: operations['storefront.addCartItem'].endpoint,
		updateCartItem: operations['storefront.updateCartItem'].endpoint,
		removeCartItem: operations['storefront.removeCartItem'].endpoint,
		applyCartDiscount: operations['storefront.applyCartDiscount'].endpoint,
	},
	orders: { getOrder: operations['orders.getOrder'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(
			operations as Record<
				string,
				{
					input: z.ZodType;
					output: z.ZodType;
					description: string;
					riskLevel: string;
					// Endpoint signatures differ by route and are never invoked by this projection.
					endpoint: unknown;
				}
			>,
		).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const sellfyEndpointSchemas = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				// Endpoint signatures differ by route and are never invoked by this projection.
				endpoint: unknown;
			}
		>,
	).map(([name, { input, output }]) => [name, { input, output }]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const sellfyEndpointMeta = Object.fromEntries(
	Object.entries(
		operations as Record<
			string,
			{
				input: z.ZodType;
				output: z.ZodType;
				description: string;
				riskLevel: string;
				// Endpoint signatures differ by route and are never invoked by this projection.
				endpoint: unknown;
			}
		>,
	).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const sellfyEndpointInputSchemas: {
	[Id in OperationId]: Operations[Id]['input'];
} = project('input');
export const sellfyEndpointOutputSchemas: {
	[Id in OperationId]: Operations[Id]['output'];
} = project('output');
