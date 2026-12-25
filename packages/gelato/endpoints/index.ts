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
	type: text.nullish(),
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
const productDetails = {
	title: text,
	description: z.string().optional(),
	tags: z.array(text).optional(),
	productType: z.string().optional(),
	vendor: z.string().optional(),
	metadata: z.array(z.strictObject({ key: text, value: text })).optional(),
};
const variantOptions = z.array(
	z.strictObject({ name: text, values: z.array(text) }),
);
const salesChannels = z.array(z.enum(['web', 'global'])).optional();
const storeProductPath = (
	args: { storeId: string; productId: string },
	action = '',
) =>
	`/stores/${encodeURIComponent(args.storeId)}/products/${encodeURIComponent(args.productId)}${action}`;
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
const artworkUrl = z.url({ protocol: /^https$/ }).refine((s) => {
	if (!URL.canParse(s)) return false;
	const u = new URL(s);
	return !u.username && !u.password && !u.search && !u.hash;
});
const artwork = z.strictObject({
	type: z.enum(['default', 'back']),
	url: artworkUrl,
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
	storeId: z.string().nullish(),
});
// Gelato sends about 70 fields an order, most of them its own bookkeeping.
const order = summary.extend({
	orderedAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	refusalReason: z.string().nullish(),
	refusalReasonCode: z.string().nullish(),
	shipment: z
		.object({
			shipmentMethodUid: z.string().nullish(),
			shipmentMethodName: z.string().nullish(),
			minDeliveryDate: z.string().nullish(),
			maxDeliveryDate: z.string().nullish(),
			fulfillmentCountry: z.string().nullish(),
			packages: z
				.array(
					z.object({
						id: z.string().nullish(),
						orderItemIds: z.array(z.string()).nullish(),
						trackingCode: z.string().nullish(),
						trackingUrl: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	items: z
		.array(
			z.object({
				id: text,
				itemReferenceId: text,
				productUid: text,
				quantity: positive.optional(),
				fulfillmentStatus: z.string().nullish(),
				storeProductId: z.string().nullish(),
				storeProductVariantId: z.string().nullish(),
				refusalReason: z.string().nullish(),
			}),
		)
		.optional(),
});

const draft = z.strictObject({
	...refs,
	orderType: z.literal('draft'),
	shippingAddress: recipient,
	shipmentMethodUid: text,
	items: z
		.array(z.strictObject({ ...line, files: z.array(artwork).min(1) }))
		.min(1),
});
const orderId = z.strictObject({ id: z.uuid() });
const orderPath = (args: { id: string }, action = '') =>
	`/orders/${encodeURIComponent(args.id)}${action}`;
const savedAddress = z.object({
	orderId: text,
	firstName: z.string().nullish(),
	lastName: z.string().nullish(),
	companyName: z.string().nullish(),
	addressLine1: z.string().nullish(),
	addressLine2: z.string().nullish(),
	city: z.string().nullish(),
	postCode: z.string().nullish(),
	state: z.string().nullish(),
	country: z.string().nullish(),
	email: z.string().nullish(),
	phone: z.string().nullish(),
	isBusiness: z.boolean().nullish(),
	federalTaxId: z.string().nullish(),
	stateTaxId: z.string().nullish(),
	// The docs name the first, the live API answers with the second.
	registrationStateCode: z.string().nullish(),
	registrationState: z.string().nullish(),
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
			path: storeProductPath(args),
		}),
	),
	'stores.validateProduct': operation(
		'stores.validateProduct',
		'read',
		'Check a product and its variants for a store before you create or publish it. Saves nothing. No errors does not prove the prices: only Etsy and TikTok stores check them.',
		z.strictObject({
			storeId: segment,
			body: z.strictObject({
				product: z.strictObject(productDetails).partial().optional(),
				productVariants: z
					.array(
						z.strictObject({
							title: text.optional(),
							productUid: text.optional(),
							price: z.number().nonnegative().optional(),
							connectionStatus: z
								.enum(['created', 'not_connected', 'connected', 'ignored'])
								.optional(),
							designId: text.optional(),
						}),
					)
					.optional(),
				productImages: z.array(z.looseObject({})).optional(),
				scopes: z
					.array(
						z.enum([
							'product_attributes',
							'variant_attributes',
							'variants_count',
							'images_count',
							'prices',
							'additional_attributes',
						]),
					)
					.optional(),
				currency: currency.optional(),
			}),
		}),
		z.object({
			errors: z.array(z.looseObject({ code: z.string().nullish() })),
			requiredAttributes: z
				.array(z.looseObject({ key: z.string().nullish() }))
				.nullish(),
		}),
		(args) => ({
			method: 'POST',
			path: `/stores/${encodeURIComponent(args.storeId)}/products:validate`,
			body: args.body,
		}),
	),
	'stores.createProduct': operation(
		'stores.createProduct',
		'write',
		'Create an empty store product, with no variants. For one with variants and artwork, use stores.createProductFromTemplate.',
		z.strictObject({
			storeId: segment,
			body: z.strictObject({
				...productDetails,
				productVariantOptions: variantOptions.optional(),
			}),
		}),
		storeProduct,
		(args) => ({
			method: 'POST',
			path: `/stores/${encodeURIComponent(args.storeId)}/products`,
			body: args.body,
		}),
	),
	'stores.createProductFromTemplate': operation(
		'stores.createProductFromTemplate',
		'write',
		'Create a store product with variants and artwork from a Gelato template. publishProduct true puts it on sale in the live store. false keeps it for review until stores.publishProduct.',
		z.strictObject({
			storeId: segment,
			body: z.strictObject({
				templateId: text,
				title: text,
				description: z.string(),
				// Gelato publishes when this is left out, so the caller has to choose.
				publishProduct: z.boolean(),
				isVisibleInTheOnlineStore: z.boolean().optional(),
				salesChannels,
				tags: z.array(text.max(255)).max(13).optional(),
				productType: z.string().optional(),
				vendor: z.string().optional(),
				variants: z
					.array(
						z.strictObject({
							templateVariantId: text,
							position: z.int().nonnegative().optional(),
							imagePlaceholders: z
								.array(
									z.strictObject({
										name: text,
										fileUrl: artworkUrl,
										fitMethod: z.enum(['slice', 'meet']).optional(),
									}),
								)
								.optional(),
						}),
					)
					.min(1)
					.optional(),
			}),
		}),
		storeProduct,
		(args) => ({
			method: 'POST',
			path: `/stores/${encodeURIComponent(args.storeId)}/products:create-from-template`,
			body: args.body,
		}),
	),
	'stores.updateProduct': operation(
		'stores.updateProduct',
		'write',
		'Replace the details of a store product. Gelato clears every field you leave out, so read it with stores.getProduct and send back what should stay. What it returns empty or not at all goes back empty. Without its externalId the product loses its link to the online store. The store shows the change after stores.publishProduct.',
		z.strictObject({
			storeId: segment,
			productId: segment,
			// Loose, so fields only some stores use can be sent back too. The ones that
			// break a product when they are cleared are required.
			body: z.looseObject({
				...productDetails,
				description: z.string(),
				tags: z.array(text),
				externalId: text.nullable(),
				productVariantOptions: variantOptions,
			}),
		}),
		storeProduct,
		(args) => ({
			method: 'PUT',
			path: storeProductPath(args),
			body: args.body,
		}),
	),
	'stores.publishProduct': operation(
		'stores.publishProduct',
		'write',
		'Put a store product on sale in the live store, or send its changes there. It can take a while: read stores.getProduct until status is active, publishing_error or review_failed.',
		z.strictObject({
			storeId: segment,
			productId: segment,
			body: z
				.strictObject({
					isVisibleInTheOnlineStore: z.boolean().optional(),
					withFreeShipping: z.boolean().optional(),
					scopes: z
						.array(
							z.enum([
								'product',
								'variants',
								'shipping_profiles',
								'prices',
								'images',
								'videos',
							]),
						)
						.optional(),
					salesChannels,
				})
				.optional(),
		}),
		storeProduct,
		(args) => ({
			method: 'POST',
			path: storeProductPath(args, ':publish'),
			body: args.body ?? {},
		}),
	),
	'stores.disconnectProduct': operation(
		'stores.disconnectProduct',
		'destructive',
		'Disconnect every variant of a store product from Gelato. The product stays on sale, but orders for it are not printed until its variants are connected again in Gelato.',
		z.strictObject({ storeId: segment, productId: segment }),
		storeProduct,
		(args) => ({
			method: 'POST',
			path: storeProductPath(args, ':disconnect'),
		}),
	),
	'stores.deleteProduct': operation(
		'stores.deleteProduct',
		'destructive',
		'Delete a store product and its variants, in Gelato and in the connected online store. The delete can be queued, so stores.getProduct may still find it for a while.',
		z.strictObject({ storeId: segment, productId: segment }),
		// Gelato answers 200 with the text "Cant delete product." when it deleted nothing.
		// That is no object, so it fails here.
		z.object({
			error: z.object({ code: z.literal(0) }).optional(),
		}),
		(args) => ({ method: 'DELETE', path: storeProductPath(args) }),
	),
	'templates.get': operation(
		'templates.get',
		'read',
		'Get a product template with its variants and the names of their image placeholders, which stores.createProductFromTemplate needs.',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: text,
			templateName: z.string().nullish(),
			title: z.string().nullish(),
			variants: z
				.array(
					z.looseObject({
						id: text,
						title: z.string().nullish(),
						productUid: z.string().nullish(),
						imagePlaceholders: z
							.array(
								z.looseObject({
									name: text,
									printArea: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		(args) => ({
			method: 'GET',
			path: `/templates/${encodeURIComponent(args.id)}`,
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
		'Quote print and shipping prices without submitting an order. A shipping price of null means Gelato cannot send it there now: shipmentMethodUid says why, such as api_out_of_stock.',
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
					fulfillmentCountry: text.nullish(),
					products: z
						.array(
							z.object({
								itemReferenceId: text,
								productUid: text,
								quantity: positive.nullish(),
								price: z.number().nullish(),
								currency: z.string().nullish(),
							}),
						)
						.nullish(),
					shipmentMethods: z.array(
						method.extend({
							// Null when Gelato cannot print or send it, as when it is out of stock.
							price: z.number().nullable(),
							currency: text,
							minDeliveryDays: z.number().nullish(),
							maxDeliveryDays: z.number().nullish(),
						}),
					),
				}),
			),
			errors: z.array(z.looseObject({})).nullish(),
		}),
		(args) => ({ method: 'POST', path: `/orders:quote`, body: args.body }),
	),
	'orders.createDraft': operation(
		'orders.createDraft',
		'write',
		'Save an editable draft with public artwork URLs. This does not submit it for production.',
		z.strictObject({
			body: draft,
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
	'orders.checkArtwork': operation(
		'orders.checkArtwork',
		'read',
		'Check whether artwork files can be printed on a product, without creating an order.',
		z.strictObject({
			body: z.strictObject({
				productUid: text,
				files: z.array(artwork).min(1).max(10),
				pageCount: positive.max(2000).optional(),
			}),
		}),
		z.object({
			valid: z.boolean(),
			issues: z.array(
				z.object({ code: z.string(), message: z.string().nullish() }),
			),
		}),
		(args) => ({ method: 'POST', path: `/artwork-checks`, body: args.body }),
	),
	'orders.getShippingAddress': operation(
		'orders.getShippingAddress',
		'read',
		'Get the delivery address of an order.',
		orderId,
		savedAddress,
		(args) => ({ method: 'GET', path: orderPath(args, '/shipping-address') }),
	),
	'orders.updateShippingAddress': operation(
		'orders.updateShippingAddress',
		'destructive',
		'Change where an order is delivered, also after it was submitted and paid, until an item is printed. Send the whole address. The country cannot change.',
		z.strictObject({ id: z.uuid(), body: recipient }),
		savedAddress,
		(args) => ({
			method: 'PUT',
			path: orderPath(args, '/shipping-address'),
			body: args.body,
		}),
	),
	'orders.updateDraft': operation(
		'orders.updateDraft',
		'write',
		'Replace a whole draft with a new one. It stays a draft and is not submitted. Its items get new IDs.',
		z.strictObject({ id: z.uuid(), body: draft }),
		order,
		(args) => ({ method: 'PUT', path: orderPath(args), body: args.body }),
	),
	'orders.updateDraftItems': operation(
		'orders.updateDraftItems',
		'write',
		'Change items of a draft, such as a quantity or the artwork. Items you leave out are removed, so send the id alone of those that stay as they are. It stays a draft.',
		z.strictObject({
			id: z.uuid(),
			items: z
				.array(
					z.strictObject({
						id: z.uuid(),
						itemReferenceId: text.optional(),
						productUid: text.optional(),
						quantity: positive.optional(),
						files: z.array(artwork).min(1).optional(),
					}),
				)
				.min(1),
		}),
		order,
		// Without a type, Gelato places a canceled or refused order again.
		(args) => ({
			method: 'PATCH',
			path: orderPath(args),
			body: { orderType: 'draft', items: args.items },
		}),
	),
	'orders.deleteDraft': operation(
		'orders.deleteDraft',
		'destructive',
		'Delete a draft. An order that was submitted cannot be deleted, only canceled.',
		orderId,
		z.object({}),
		(args) => ({ method: 'DELETE', path: orderPath(args) }),
	),
	'orders.cancel': operation(
		'orders.cancel',
		'destructive',
		'Cancel an order and stop its production. Gelato refuses once an item is printed.',
		orderId,
		z.object({}),
		(args) => ({ method: 'POST', path: orderPath(args, ':cancel') }),
	),
	'orders.resolve': operation(
		'orders.resolve',
		'destructive',
		'Send a refused order again after you fixed its address, artwork or shipping method. It goes to production and is charged.',
		orderId,
		order,
		(args) => ({ method: 'POST', path: orderPath(args, ':resolve') }),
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
		validateProduct: operations['stores.validateProduct'].endpoint,
		createProduct: operations['stores.createProduct'].endpoint,
		createProductFromTemplate:
			operations['stores.createProductFromTemplate'].endpoint,
		updateProduct: operations['stores.updateProduct'].endpoint,
		publishProduct: operations['stores.publishProduct'].endpoint,
		disconnectProduct: operations['stores.disconnectProduct'].endpoint,
		deleteProduct: operations['stores.deleteProduct'].endpoint,
	},
	templates: { get: operations['templates.get'].endpoint },
	orders: {
		search: operations['orders.search'].endpoint,
		get: operations['orders.get'].endpoint,
		quote: operations['orders.quote'].endpoint,
		createDraft: operations['orders.createDraft'].endpoint,
		submit: operations['orders.submit'].endpoint,
		checkArtwork: operations['orders.checkArtwork'].endpoint,
		getShippingAddress: operations['orders.getShippingAddress'].endpoint,
		updateShippingAddress: operations['orders.updateShippingAddress'].endpoint,
		updateDraft: operations['orders.updateDraft'].endpoint,
		updateDraftItems: operations['orders.updateDraftItems'].endpoint,
		deleteDraft: operations['orders.deleteDraft'].endpoint,
		cancel: operations['orders.cancel'].endpoint,
		resolve: operations['orders.resolve'].endpoint,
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
