import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { GelatoContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
	// Reads Gelato's reply when it can differ from the published output.
	received?: z.ZodType<z.output<Output>>,
) {
	const endpoint: CorsairEndpoint<
		GelatoContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(`Invalid Gelato ${id} input (${issue?.code})`);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = received
			? received.safeParse(payload)
			: output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty Gelato ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();
const segment = text.regex(/^[A-Za-z0-9_-]+$/);

const country = text.regex(/^[A-Z]{2}$/);
const currency = text.regex(/^[A-Z]{3}$/);
const catalog = z.object({ catalogUid: text, title: text });
const attributeValues = z.array(
	z.object({ productAttributeValueUid: text, title: z.string() }),
);
const catalogDetail = <Values extends z.ZodType>(values: Values) =>
	catalog.extend({
		productAttributes: z.array(
			z.object({ productAttributeUid: text, title: text, values }),
		),
	});
// Gelato sends most value lists as arrays, but keys some of them by value UID.
// Each value repeats its UID, so dropping the keys loses nothing.
const receivedValues = z.preprocess(
	(values) =>
		values && typeof values === 'object' && !Array.isArray(values)
			? Object.values(values)
			: values,
	attributeValues,
);
const product = z.object({
	productUid: text,
	attributes: z.record(z.string(), z.string()),
	weight: z
		.object({ value: z.number().nullable(), measureUnit: text.nullable() })
		.nullish(),
});
const dim = z.union([z.number(), z.string()]);
const area = z
	.object({
		width: dim,
		height: dim,
		left: dim,
		top: dim,
		thickness: dim.optional(),
	})
	.nullish();
const method = z.object({
	shipmentMethodUid: text,
	name: text,
	type: text.optional(),
	isBusiness: z.boolean().optional(),
	isPrivate: z.boolean().optional(),
});
// Gelato sends more fields here than it documents, and leaves many of them empty.
// Keep them all, and require only what identifies a product or variant.
const storeVariant = z.looseObject({
	id: text,
	title: z.string().nullish(),
	externalId: z.string().nullish(),
	connectionStatus: z.string().nullish(),
	productUid: z.string().nullish(),
});
const storeProduct = z.looseObject({
	id: text,
	storeId: z.string().nullish(),
	externalId: z.string().nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	publishingErrorCode: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	variants: z.array(storeVariant).nullish(),
});
const page = {
	limit: positive.max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
const refs = { orderReferenceId: text, customerReferenceId: text, currency };
const recipient = z
	.strictObject({
		firstName: text,
		lastName: text,
		addressLine1: text,
		addressLine2: text.optional(),
		companyName: text.optional(),
		isBusiness: z.boolean().optional(),
		federalTaxId: text.optional(),
		stateTaxId: text.optional(),
		registrationStateCode: text.optional(),
		city: text,
		postCode: text,
		country,
		state: text.optional(),
		email: z.email(),
		phone: text.optional(),
	})
	.refine((a) => !['US', 'AU', 'CA'].includes(a.country) || Boolean(a.state))
	.refine((a) => {
		if (a.country !== 'BR') return true;
		if (!a.federalTaxId) return false;
		return a.isBusiness
			? Boolean(a.stateTaxId && a.registrationStateCode)
			: !a.stateTaxId && !a.registrationStateCode;
	}, 'Brazil requires a federal tax ID and state registration details for businesses');
const artwork = z.strictObject({
	type: z.enum(['default', 'back']),
	url: z.url({ protocol: /^https$/ }).refine((s) => {
		if (!URL.canParse(s)) return false;
		const u = new URL(s);
		return !u.username && !u.password && !u.search && !u.hash;
	}),
});
const line = {
	itemReferenceId: text,
	productUid: text,
	quantity: positive,
	pageCount: positive.optional(),
};
const orderType = z.enum(['draft', 'order']);
const summary = z.object({
	id: text,
	orderReferenceId: text,
	orderType: orderType.or(z.literal('not_connected')),
	fulfillmentStatus: z.string().nullish(),
	financialStatus: z.string().nullish(),
	currency: text.optional(),
	createdAt: text.optional(),
	itemsCount: z.int().optional(),
	totalInclVat: z.union([z.number(), z.string()]).nullish(),
});
const order = summary.extend({
	items: z
		.array(
			z.object({
				id: text,
				itemReferenceId: text,
				productUid: text,
				quantity: positive.optional(),
				fulfillmentStatus: z.string().nullish(),
			}),
		)
		.optional(),
});

const operations = {
	'catalogs.list': operation(
		'catalogs.list',
		'read',
		'List available print catalogs.',
		z.strictObject({}),
		z.object({
			data: z.array(catalog),
			pagination: z.object({ total: z.int(), offset: z.int() }).optional(),
		}),
		() => ({ method: 'GET', path: `/catalogs` }),
	),
	'catalogs.get': operation(
		'catalogs.get',
		'read',
		'Inspect supported attributes and values for a catalog.',
		z.strictObject({ uid: segment }),
		catalogDetail(attributeValues),
		(args) => ({
			method: 'GET',
			path: `/catalogs/${encodeURIComponent(String(args.uid))}`,
		}),
		catalogDetail(receivedValues),
	),
	'products.search': operation(
		'products.search',
		'read',
		'Find products by catalog attributes with limit and offset.',
		z.strictObject({
			uid: segment,
			body: z.strictObject({
				...page,
				attributeFilters: z.record(segment, z.array(text).min(1)).optional(),
			}),
		}),
		z.object({ products: z.array(product), total: z.int().optional() }),
		(args) => ({
			method: 'POST',
			path: `/catalogs/${encodeURIComponent(String(args.uid))}/products:search`,
			body: args.body,
		}),
	),
	'products.get': operation(
		'products.get',
		'read',
		'Get a product and its attributes.',
		z.strictObject({ uid: segment }),
		product,
		(args) => ({
			method: 'GET',
			path: `/products/${encodeURIComponent(String(args.uid))}`,
		}),
	),
	'products.prices': operation(
		'products.prices',
		'read',
		'List quantity prices. Include pageCount for multipage products.',
		z.strictObject({
			uid: segment,
			country: country.optional(),
			currency: currency.optional(),
			pageCount: positive.optional(),
		}),
		z.array(
			z.object({
				productUid: text,
				country: text,
				currency: text,
				quantity: positive,
				price: z.number(),
				pageCount: z.int().nullish(),
			}),
		),
		(args) => ({
			method: 'GET',
			path: `/products/${encodeURIComponent(String(args.uid))}/prices`,
			query: {
				country: args['country'],
				currency: args['currency'],
				pageCount: args['pageCount'],
			},
		}),
	),
	'products.cover': operation(
		'products.cover',
		'read',
		'Calculate multipage cover dimensions for a page count.',
		z.strictObject({ uid: segment, pageCount: positive }),
		z.object({
			productUid: text,
			pagesCount: positive,
			measureUnit: text,
			wraparoundInsideSize: area,
			wraparoundEdgeSize: area,
			contentBackSize: area,
			jointBackSize: area,
			spineSize: area,
			jointFrontSize: area,
			contentFrontSize: area,
			bleedSize: area,
		}),
		(args) => ({
			method: 'GET',
			path: `/products/${encodeURIComponent(String(args.uid))}/cover-dimensions`,
			query: { pageCount: args['pageCount'] },
		}),
	),
	'products.availability': operation(
		'products.availability',
		'read',
		'Check regional inventory for up to 250 products.',
		z.strictObject({
			body: z.strictObject({ products: z.array(segment).min(1).max(250) }),
		}),
		z.object({
			productsAvailability: z.array(
				z.object({
					productUid: text,
					availability: z.array(
						z.object({
							stockRegionUid: text,
							status: text,
							replenishmentDate: z.string().nullish(),
						}),
					),
				}),
			),
		}),
		(args) => ({
			method: 'POST',
			path: `/stock/region-availability`,
			body: args.body,
		}),
	),
	'shipping.methods': operation(
		'shipping.methods',
		'read',
		'List international shipping methods.',
		z.strictObject({}),
		z.object({ shipmentMethods: z.array(method) }),
		() => ({ method: 'GET', path: `/shipment-methods` }),
	),
	'stores.list': operation(
		'stores.list',
		'read',
		'List the online stores connected to the Gelato account. Each id is the storeId other calls take.',
		z.strictObject({}),
		// Gelato answers this route but doesn't document it, so a store's fields are not promised.
		z.object({
			stores: z.array(z.looseObject({ id: text.optional() })),
		}),
		() => ({ method: 'GET', path: `/stores` }),
	),
	'stores.listProducts': operation(
		'stores.listProducts',
		'read',
		'List the products of a connected store, up to 100 at a time. Gelato gives no total: raise offset until fewer than limit come back.',
		z.strictObject({
			storeId: segment,
			...page,
			orderBy: z.enum(['createdAt', 'updatedAt']).optional(),
			order: z.enum(['asc', 'desc']).optional(),
		}),
		z.object({ products: z.array(storeProduct) }),
		({ storeId, ...query }) => ({
			method: 'GET',
			path: `/stores/${encodeURIComponent(storeId)}/products`,
			query,
		}),
	),
	'stores.getProduct': operation(
		'stores.getProduct',
		'read',
		"Get a store product with its variants. externalId is the store's own product or variant ID, productUid the Gelato product a variant prints on, and connectionStatus whether it is connected.",
		z.strictObject({ storeId: segment, productId: segment }),
		storeProduct,
		(args) => ({
			method: 'GET',
			path: `/stores/${encodeURIComponent(args.storeId)}/products/${encodeURIComponent(args.productId)}`,
		}),
	),
	'orders.search': operation(
		'orders.search',
		'read',
		'Search orders by reference, type, store or destination.',
		z.strictObject({
			body: z.strictObject({
				...page,
				orderTypes: z.array(orderType).optional(),
				orderReferenceId: text.optional(),
				orderReferenceIds: z.array(text).optional(),
				ids: z.array(z.uuid()).optional(),
				countries: z.array(country).optional(),
				currencies: z.array(currency).optional(),
				storeIds: z.array(text).optional(),
				search: text.optional(),
			}),
		}),
		z.object({ orders: z.array(summary) }),
		(args) => ({ method: 'POST', path: `/orders:search`, body: args.body }),
	),
	'orders.get': operation(
		'orders.get',
		'read',
		'Get print order status and item references.',
		z.strictObject({ id: z.uuid() }),
		order,
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'orders.quote': operation(
		'orders.quote',
		'read',
		'Quote shipment methods and prices without submitting an order.',
		z.strictObject({
			body: z.strictObject({
				...refs,
				recipient,
				allowMultipleQuotes: z.boolean().optional(),
				products: z
					.array(
						z.strictObject({
							...line,
							files: z.array(artwork).min(1).optional(),
						}),
					)
					.min(1),
			}),
		}),
		z.object({
			orderReferenceId: text,
			quotes: z.array(
				z.object({
					id: text,
					itemReferenceIds: z.array(text),
					fulfillmentCountry: text.optional(),
					shipmentMethods: z.array(
						method.extend({
							price: z.number(),
							currency: text,
							minDeliveryDays: z.number().optional(),
							maxDeliveryDays: z.number().optional(),
						}),
					),
				}),
			),
		}),
		(args) => ({ method: 'POST', path: `/orders:quote`, body: args.body }),
	),
	'orders.createDraft': operation(
		'orders.createDraft',
		'write',
		'Save an editable draft with public artwork URLs. This does not submit it for production.',
		z.strictObject({
			body: z.strictObject({
				...refs,
				orderType: z.literal('draft'),
				shippingAddress: recipient,
				shipmentMethodUid: text,
				items: z
					.array(z.strictObject({ ...line, files: z.array(artwork).min(1) }))
					.min(1),
			}),
		}),
		order,
		(args) => ({ method: 'POST', path: `/orders`, body: args.body }),
	),
	'orders.submit': operation(
		'orders.submit',
		'destructive',
		'Convert a draft to a live print order. Charges production, shipping and applicable taxes.',
		z.strictObject({
			id: z.uuid(),
			body: z.strictObject({ orderType: z.literal('order') }),
		}),
		order,
		(args) => ({
			method: 'PATCH',
			path: `/orders/${encodeURIComponent(String(args.id))}`,
			body: args.body,
		}),
	),
} as const;
export const gelatoEndpoints = {
	catalogs: {
		list: operations['catalogs.list'].endpoint,
		get: operations['catalogs.get'].endpoint,
	},
	products: {
		search: operations['products.search'].endpoint,
		get: operations['products.get'].endpoint,
		prices: operations['products.prices'].endpoint,
		cover: operations['products.cover'].endpoint,
		availability: operations['products.availability'].endpoint,
	},
	shipping: { methods: operations['shipping.methods'].endpoint },
	stores: {
		list: operations['stores.list'].endpoint,
		listProducts: operations['stores.listProducts'].endpoint,
		getProduct: operations['stores.getProduct'].endpoint,
	},
	orders: {
		search: operations['orders.search'].endpoint,
		get: operations['orders.get'].endpoint,
		quote: operations['orders.quote'].endpoint,
		createDraft: operations['orders.createDraft'].endpoint,
		submit: operations['orders.submit'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const gelatoEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const gelatoEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const gelatoEndpointInputSchemas = project('input');
export const gelatoEndpointOutputSchemas = project('output');
