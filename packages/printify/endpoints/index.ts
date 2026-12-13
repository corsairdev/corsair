import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { PrintifyContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
) {
	const endpoint: CorsairEndpoint<
		PrintifyContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid Printify ${id} input at ${issue?.path.join('.') || 'root'} (${issue?.code})`,
			);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty Printify ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();
const segment = text.regex(/^[A-Za-z0-9_-]+$/);

const named = z.object({ id: positive, title: text });
const blueprint = named.extend({
	brand: z.string().nullish(),
	model: z.string().nullish(),
});
const provider = named.extend({
	location: z.object({ country: text, city: z.string().nullish() }).optional(),
	decoration_methods: z.array(text).optional(),
	production_time: z.object({ average: z.number(), unit: text }).nullish(),
	blueprints: z.array(blueprint).optional(),
});
const price = z.object({ cost: z.number(), currency: text });
const page = { page: positive.optional(), limit: positive.max(50).optional() };
function paged<T extends z.ZodType>(item: T) {
	return z.object({
		current_page: positive,
		data: z.array(item),
		last_page: positive.optional(),
		total: z.int().optional(),
		per_page: positive.optional(),
	});
}
const product = z.object({
	id: text,
	title: text,
	blueprint_id: positive.optional(),
	print_provider_id: positive.optional(),
	visible: z.boolean().optional(),
	variants: z
		.array(
			z.object({
				id: positive,
				price: z.number(),
				sku: z.string().nullish(),
				is_enabled: z.boolean().optional(),
			}),
		)
		.optional(),
});
const order = z.object({
	id: text,
	status: text,
	app_order_id: z.string().nullish(),
	total_price: z.number().optional(),
	total_shipping: z.number().optional(),
	line_items: z
		.array(
			z.object({
				variant_id: positive,
				quantity: positive,
				status: text.optional(),
				product_id: text.nullish(),
			}),
		)
		.optional(),
	shipments: z
		.array(z.object({ carrier: text, number: z.string().nullish() }))
		.optional(),
});
const upload = z.object({
	id: text,
	file_name: text,
	width: positive,
	height: positive,
	mime_type: text.optional(),
});
const address = z.strictObject({
	first_name: text,
	last_name: text,
	email: z.email(),
	phone: text,
	country: text.regex(/^[A-Z]{2}$/),
	region: z.string(),
	address1: text,
	address2: z.string().optional(),
	city: text,
	zip: text,
});
const items = z
	.array(
		z.strictObject({
			product_id: segment,
			variant_id: positive,
			quantity: positive,
			external_id: text.optional(),
		}),
	)
	.min(1);
const orderInput = { line_items: items, address_to: address };
const status = z.enum([
	'pending',
	'on-hold',
	'sending-to-production',
	'in-production',
	'canceled',
	'fulfilled',
	'partially-fulfilled',
	'payment-not-received',
	'has-issues',
	'cost-calculation',
	'unfulfillable',
	'sending_to_production_delegate',
	'sending_to_production_delegate_sync',
	'source-check-failed',
]);

const operations = {
	'shops.list': operation(
		'shops.list',
		'read',
		'List shops and their sales channels.',
		z.strictObject({}),
		z.array(named.extend({ sales_channel: text })),
		() => ({ method: 'GET', path: `/shops.json` }),
	),
	'catalog.blueprints': operation(
		'catalog.blueprints',
		'read',
		'List available blueprints.',
		z.strictObject({}),
		z.array(blueprint),
		() => ({ method: 'GET', path: `/catalog/blueprints.json` }),
	),
	'catalog.blueprint': operation(
		'catalog.blueprint',
		'read',
		'Get a blueprint by ID.',
		z.strictObject({ blueprintId: positive }),
		blueprint,
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}.json`,
		}),
	),
	'catalog.sizeGuide': operation(
		'catalog.sizeGuide',
		'read',
		'Get size ranges for a blueprint.',
		z.strictObject({ blueprintId: positive }),
		z.object({
			sizes: z.array(text),
			types: z.array(
				z.object({
					name: text,
					units: text,
					ranges: z.array(z.object({ from: z.string(), to: z.string() })),
				}),
			),
		}),
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}/size_guide.json`,
		}),
	),
	'catalog.providers': operation(
		'catalog.providers',
		'read',
		'List print providers.',
		z.strictObject({}),
		z.array(provider),
		() => ({ method: 'GET', path: `/catalog/print_providers.json` }),
	),
	'catalog.provider': operation(
		'catalog.provider',
		'read',
		'Get a provider and its available blueprints.',
		z.strictObject({ providerId: positive }),
		provider,
		(args) => ({
			method: 'GET',
			path: `/catalog/print_providers/${encodeURIComponent(String(args.providerId))}.json`,
		}),
	),
	'catalog.providersForBlueprint': operation(
		'catalog.providersForBlueprint',
		'read',
		'Find providers for a blueprint.',
		z.strictObject({ blueprintId: positive }),
		z.array(provider),
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}/print_providers.json`,
		}),
	),
	'catalog.productionTime': operation(
		'catalog.productionTime',
		'read',
		'Get production time and decoration methods.',
		z.strictObject({ blueprintId: positive, providerId: positive }),
		provider,
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}/print_providers/${encodeURIComponent(String(args.providerId))}.json`,
		}),
	),
	'catalog.variants': operation(
		'catalog.variants',
		'read',
		'List variants, optionally including out of stock items.',
		z.strictObject({
			blueprintId: positive,
			providerId: positive,
			'show-out-of-stock': z.literal([0, 1]).optional(),
		}),
		named.extend({
			variants: z.array(
				named.extend({
					options: z.record(z.string(), z.string()),
					placeholders: z
						.array(
							z.object({
								position: text,
								width: z.number(),
								height: z.number(),
							}),
						)
						.optional(),
				}),
			),
		}),
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}/print_providers/${encodeURIComponent(String(args.providerId))}/variants.json`,
			query: { 'show-out-of-stock': args['show-out-of-stock'] },
		}),
	),
	'catalog.shipping': operation(
		'catalog.shipping',
		'read',
		'Get standard shipping costs and handling time.',
		z.strictObject({ blueprintId: positive, providerId: positive }),
		z.object({
			handling_time: z.object({ value: z.number(), unit: text }),
			profiles: z.array(
				z.object({
					variant_ids: z.array(positive),
					first_item: price,
					additional_items: price,
					countries: z.array(text),
				}),
			),
		}),
		(args) => ({
			method: 'GET',
			path: `/catalog/blueprints/${encodeURIComponent(String(args.blueprintId))}/print_providers/${encodeURIComponent(String(args.providerId))}/shipping.json`,
		}),
	),
	'products.list': operation(
		'products.list',
		'read',
		'List products by page.',
		z.strictObject({ shopId: positive, ...page }),
		paged(product),
		(args) => ({
			method: 'GET',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products.json`,
			query: { page: args['page'], limit: args['limit'] },
		}),
	),
	'products.get': operation(
		'products.get',
		'read',
		'Get a single product.',
		z.strictObject({ shopId: positive, id: segment }),
		product,
		(args) => ({
			method: 'GET',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}.json`,
		}),
	),
	'products.mockups': operation(
		'products.mockups',
		'read',
		'List selected and disabled mockup IDs.',
		z.strictObject({ shopId: positive, id: segment }),
		z.array(
			z.object({
				mockup_id: text,
				selected: z.boolean(),
				variant_ids: z.array(positive),
			}),
		),
		(args) => ({
			method: 'GET',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}/mockup-selection.json`,
		}),
	),
	'products.update': operation(
		'products.update',
		'destructive',
		'Change the product title and optionally replace its description and tags.',
		z.strictObject({
			shopId: positive,
			id: segment,
			body: z.strictObject({
				title: text,
				description: text.optional(),
				tags: z.array(text).optional(),
			}),
		}),
		product,
		(args) => ({
			method: 'PUT',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}.json`,
			body: args.body,
		}),
	),
	'products.delete': operation(
		'products.delete',
		'destructive',
		'Delete a product.',
		z.strictObject({ shopId: positive, id: segment }),
		z.strictObject({}),
		(args) => ({
			method: 'DELETE',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}.json`,
		}),
	),
	'products.publish': operation(
		'products.publish',
		'destructive',
		'Publish selected fields to the connected channel. Custom shops must report the outcome to unlock the product.',
		z.strictObject({
			shopId: positive,
			id: segment,
			body: z.strictObject({
				title: z.boolean(),
				description: z.boolean(),
				images: z.boolean(),
				variants: z.boolean(),
				tags: z.boolean(),
				keyFeatures: z.boolean(),
				shipping_template: z.boolean(),
			}),
		}),
		z.strictObject({}),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}/publish.json`,
			body: args.body,
		}),
	),
	'products.unpublish': operation(
		'products.unpublish',
		'destructive',
		'Remove a published listing from its channel.',
		z.strictObject({ shopId: positive, id: segment }),
		z.strictObject({}),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}/unpublish.json`,
		}),
	),
	'products.published': operation(
		'products.published',
		'destructive',
		'Report publishing success for a custom shop.',
		z.strictObject({
			shopId: positive,
			id: segment,
			body: z.strictObject({
				external: z.strictObject({
					id: text,
					handle: z.url({ protocol: /^https$/ }),
				}),
			}),
		}),
		z.object({ product_id: text }),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}/publishing_succeeded.json`,
			body: args.body,
		}),
	),
	'products.publishFailed': operation(
		'products.publishFailed',
		'destructive',
		'Report publishing failure for a custom shop.',
		z.strictObject({
			shopId: positive,
			id: segment,
			body: z.strictObject({ reason: text }),
		}),
		z.object({ product_id: text }),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/products/${encodeURIComponent(String(args.id))}/publishing_failed.json`,
			body: args.body,
		}),
	),
	'orders.list': operation(
		'orders.list',
		'read',
		'List orders by page.',
		z.strictObject({
			shopId: positive,
			...page,
			status: status.optional(),
			sku: text.optional(),
			external_id: text.optional(),
		}),
		paged(order),
		(args) => ({
			method: 'GET',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders.json`,
			query: {
				page: args['page'],
				limit: args['limit'],
				status: args['status'],
				sku: args['sku'],
				external_id: args['external_id'],
			},
		}),
	),
	'orders.get': operation(
		'orders.get',
		'read',
		'Get a single order.',
		z.strictObject({ shopId: positive, id: segment }),
		order,
		(args) => ({
			method: 'GET',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders/${encodeURIComponent(String(args.id))}.json`,
		}),
	),
	'orders.quote': operation(
		'orders.quote',
		'read',
		'Calculate shipping costs without placing an order.',
		z.strictObject({ shopId: positive, body: z.strictObject(orderInput) }),
		z.object({
			standard: z.number(),
			express: z.number().optional(),
			priority: z.number().optional(),
			printify_express: z.number().optional(),
			economy: z.number().optional(),
		}),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders/shipping.json`,
			body: args.body,
		}),
	),
	'orders.create': operation(
		'orders.create',
		'destructive',
		'Place an order for existing variants. Automatic approval may charge production and shipping costs and send notifications.',
		z.strictObject({
			shopId: positive,
			body: z.strictObject({
				...orderInput,
				external_id: text,
				label: text.optional(),
				shipping_method: z.literal([1, 2, 3, 4]),
				send_shipping_notification: z.boolean(),
			}),
		}),
		z.object({ id: text }),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders.json`,
			body: args.body,
		}),
	),
	'orders.produce': operation(
		'orders.produce',
		'destructive',
		'Send to production and charge the merchant for fulfillment and shipping.',
		z.strictObject({ shopId: positive, id: segment }),
		z.object({ id: text }),
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders/${encodeURIComponent(String(args.id))}/send_to_production.json`,
		}),
	),
	'orders.cancel': operation(
		'orders.cancel',
		'destructive',
		'Cancel an eligible order.',
		z.strictObject({ shopId: positive, id: segment }),
		order,
		(args) => ({
			method: 'POST',
			path: `/shops/${encodeURIComponent(String(args.shopId))}/orders/${encodeURIComponent(String(args.id))}/cancel.json`,
		}),
	),
	'uploads.list': operation(
		'uploads.list',
		'read',
		'List uploads by page.',
		z.strictObject({ ...page }),
		paged(upload),
		(args) => ({
			method: 'GET',
			path: `/uploads.json`,
			query: { page: args['page'], limit: args['limit'] },
		}),
	),
	'uploads.get': operation(
		'uploads.get',
		'read',
		'Get a single upload.',
		z.strictObject({ id: segment }),
		upload,
		(args) => ({
			method: 'GET',
			path: `/uploads/${encodeURIComponent(String(args.id))}.json`,
		}),
	),
	'uploads.archive': operation(
		'uploads.archive',
		'destructive',
		'Archive the uploaded image.',
		z.strictObject({ id: segment }),
		z.strictObject({}),
		(args) => ({
			method: 'POST',
			path: `/uploads/${encodeURIComponent(String(args.id))}/archive.json`,
		}),
	),
	'uploads.create': operation(
		'uploads.create',
		'write',
		'Upload an image using base64 contents.',
		z.strictObject({
			body: z.strictObject({ file_name: text, contents: z.base64().min(1) }),
		}),
		upload,
		(args) => ({
			method: 'POST',
			path: `/uploads/images.json`,
			body: args.body,
		}),
	),
} as const;
export const printifyEndpoints = {
	shops: { list: operations['shops.list'].endpoint },
	catalog: {
		blueprints: operations['catalog.blueprints'].endpoint,
		blueprint: operations['catalog.blueprint'].endpoint,
		sizeGuide: operations['catalog.sizeGuide'].endpoint,
		providers: operations['catalog.providers'].endpoint,
		provider: operations['catalog.provider'].endpoint,
		providersForBlueprint: operations['catalog.providersForBlueprint'].endpoint,
		productionTime: operations['catalog.productionTime'].endpoint,
		variants: operations['catalog.variants'].endpoint,
		shipping: operations['catalog.shipping'].endpoint,
	},
	products: {
		list: operations['products.list'].endpoint,
		get: operations['products.get'].endpoint,
		mockups: operations['products.mockups'].endpoint,
		update: operations['products.update'].endpoint,
		delete: operations['products.delete'].endpoint,
		publish: operations['products.publish'].endpoint,
		unpublish: operations['products.unpublish'].endpoint,
		published: operations['products.published'].endpoint,
		publishFailed: operations['products.publishFailed'].endpoint,
	},
	orders: {
		list: operations['orders.list'].endpoint,
		get: operations['orders.get'].endpoint,
		quote: operations['orders.quote'].endpoint,
		create: operations['orders.create'].endpoint,
		produce: operations['orders.produce'].endpoint,
		cancel: operations['orders.cancel'].endpoint,
	},
	uploads: {
		list: operations['uploads.list'].endpoint,
		get: operations['uploads.get'].endpoint,
		archive: operations['uploads.archive'].endpoint,
		create: operations['uploads.create'].endpoint,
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
export const printifyEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const printifyEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const printifyEndpointInputSchemas = project('input');
export const printifyEndpointOutputSchemas = project('output');
