import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { ShipBobContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
) {
	const endpoint: CorsairEndpoint<
		ShipBobContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid ShipBob ${id} input at ${issue?.path.join('.') || 'root'} (${issue?.code})`,
			);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty ShipBob ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();

const page = { Page: positive.optional(), Limit: positive.max(250).optional() };
const named = z.object({ id: positive, name: z.string().nullish() });
const links = { next: z.string().nullish(), prev: z.string().nullish() };
const date = z.iso.datetime({ offset: true });
const shipment = z.object({
	id: positive,
	order_id: positive.optional(),
	status: text,
	delivery_date: z.string().nullish(),
	tracking: z
		.object({
			carrier: z.string().nullish(),
			tracking_number: z.string().nullish(),
			shipping_date: z.string().nullish(),
		})
		.nullish(),
});
const order = z.object({
	id: positive,
	status: text,
	reference_id: z.string().nullish(),
	order_number: z.string().nullish(),
	created_date: z.string().optional(),
	shipments: z.array(shipment).nullish(),
});
const log = z.object({
	log_type_id: z.int(),
	log_type_name: z.string().nullish(),
	timestamp: text,
});
const product = named.extend({
	type: z.string().nullish(),
	created_on: z.string().nullish(),
	updated_on: z.string().nullish(),
});
const inventory = z.object({
	inventory_id: positive,
	name: z.string().nullish(),
	sku: z.string().nullish(),
	barcode: z.string().nullish(),
});
const stock = inventory.extend({
	total_on_hand_quantity: z.int(),
	total_fulfillable_quantity: z.int(),
	total_backordered_quantity: z.int().optional(),
	total_committed_quantity: z.int().optional(),
});
const receiving = z.object({
	id: positive,
	status: text,
	expected_arrival_date: z.string().nullish(),
	purchase_order_number: z.string().nullish(),
});
const returned = z.object({
	id: positive,
	status: text.nullish(),
	reference_id: z.string().nullish(),
	original_shipment_id: positive.nullish(),
	tracking_number: z.string().nullish(),
});
const invoice = z.object({
	invoice_id: positive,
	invoice_date: text,
	amount: z.number(),
	currency_code: text.nullish(),
	invoice_type: z.string().nullish(),
});

const operations = {
	'channels.list': operation(
		'channels.list',
		'read',
		'List sales channels accessible to the merchant.',
		z.strictObject({
			RecordsPerPage: positive.optional(),
			Cursor: text.optional(),
		}),
		z.object({
			...links,
			items: z
				.array(named.extend({ application_name: z.string().nullish() }))
				.nullable(),
		}),
		(args) => ({
			method: 'GET',
			path: `/channel`,
			query: { RecordsPerPage: args['RecordsPerPage'], Cursor: args['Cursor'] },
		}),
	),
	'orders.list': operation(
		'orders.list',
		'read',
		'Page through orders by creation date, last update or tracking availability.',
		z.strictObject({
			...page,
			StartDate: date.optional(),
			EndDate: date.optional(),
			HasTracking: z.boolean().optional(),
			SortOrder: z.enum(['Newest', 'Oldest']).optional(),
			LastUpdateStartDate: date.optional(),
			LastUpdateEndDate: date.optional(),
		}),
		z.array(order),
		(args) => ({
			method: 'GET',
			path: `/order`,
			query: {
				Page: args['Page'],
				Limit: args['Limit'],
				StartDate: args['StartDate'],
				EndDate: args['EndDate'],
				HasTracking: args['HasTracking'],
				SortOrder: args['SortOrder'],
				LastUpdateStartDate: args['LastUpdateStartDate'],
				LastUpdateEndDate: args['LastUpdateEndDate'],
			},
		}),
	),
	'orders.get': operation(
		'orders.get',
		'read',
		'Get an order and its fulfillment status.',
		z.strictObject({ id: positive }),
		order,
		(args) => ({
			method: 'GET',
			path: `/order/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'orders.cancelled': operation(
		'orders.cancelled',
		'read',
		'Find cancelled orders for reconciliation.',
		z.strictObject({ ...page, IsTrackingUploaded: z.boolean().optional() }),
		z.array(
			z.object({
				id: positive,
				order_number: z.string().nullish(),
				reference_id: z.string().nullish(),
				shipment_ids: z.array(positive).nullish(),
			}),
		),
		(args) => ({
			method: 'GET',
			path: `/order/cancelled`,
			query: {
				Page: args['Page'],
				Limit: args['Limit'],
				IsTrackingUploaded: args['IsTrackingUploaded'],
			},
		}),
	),
	'orders.cancel': operation(
		'orders.cancel',
		'destructive',
		'Cancel eligible shipments for the order. Inspect partial success before retrying.',
		z.strictObject({ id: positive, channel: positive }),
		z.object({
			order_id: positive,
			status: z.enum(['Success', 'Failure', 'PartialSuccess']),
			canceled_shipment_results: z
				.array(z.object({ shipment_id: positive, is_success: z.boolean() }))
				.nullish(),
		}),
		(args) => ({
			method: 'POST',
			path: `/order/${encodeURIComponent(String(args.id))}:cancel`,
			channel: args.channel,
		}),
	),
	'shipments.forOrder': operation(
		'shipments.forOrder',
		'read',
		'List shipments for an order.',
		z.strictObject({ orderId: positive }),
		z.array(shipment),
		(args) => ({
			method: 'GET',
			path: `/order/${encodeURIComponent(String(args.orderId))}/shipment`,
		}),
	),
	'shipments.get': operation(
		'shipments.get',
		'read',
		'Get a shipment and its carrier tracking number.',
		z.strictObject({ id: positive }),
		shipment,
		(args) => ({
			method: 'GET',
			path: `/shipment/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'shipments.timeline': operation(
		'shipments.timeline',
		'read',
		'Get shipment timeline with timestamps and event types.',
		z.strictObject({ id: positive }),
		z.array(log),
		(args) => ({
			method: 'GET',
			path: `/shipment/${encodeURIComponent(String(args.id))}/timeline`,
		}),
	),
	'shipments.logs': operation(
		'shipments.logs',
		'read',
		'Get shipment logs with timestamps and event types.',
		z.strictObject({ id: positive }),
		z.array(log),
		(args) => ({
			method: 'GET',
			path: `/shipment/${encodeURIComponent(String(args.id))}/logs`,
		}),
	),
	'shipments.cancel': operation(
		'shipments.cancel',
		'destructive',
		'Cancel a shipment on an order.',
		z.strictObject({ orderId: positive, id: positive }),
		shipment,
		(args) => ({
			method: 'POST',
			path: `/order/${encodeURIComponent(String(args.orderId))}/shipment/${encodeURIComponent(String(args.id))}:cancel`,
		}),
	),
	'shipping.methods': operation(
		'shipping.methods',
		'read',
		'List merchant shipping methods.',
		z.strictObject({ ...page }),
		z.array(
			named.extend({ active: z.boolean(), service_level: named.nullish() }),
		),
		(args) => ({
			method: 'GET',
			path: `/shipping-method`,
			query: { Page: args['Page'], Limit: args['Limit'] },
		}),
	),
	'locations.list': operation(
		'locations.list',
		'read',
		'List available fulfillment locations.',
		z.strictObject({
			IncludeInactive: z.boolean().optional(),
			ReceivingEnabled: z.boolean().optional(),
			AccessGranted: z.boolean().optional(),
		}),
		z.array(
			named.extend({
				is_active: z.boolean().optional(),
				is_receiving_enabled: z.boolean().optional(),
				access_granted: z.boolean().optional(),
			}),
		),
		(args) => ({
			method: 'GET',
			path: `/location`,
			query: {
				IncludeInactive: args['IncludeInactive'],
				ReceivingEnabled: args['ReceivingEnabled'],
				AccessGranted: args['AccessGranted'],
			},
		}),
	),
	'locations.centers': operation(
		'locations.centers',
		'read',
		'Find fulfillment centers and time zones.',
		z.strictObject({}),
		z.array(
			named.extend({
				city: z.string().nullish(),
				country: z.string().nullish(),
				timezone: z.string().nullish(),
			}),
		),
		() => ({ method: 'GET', path: `/fulfillment-center` }),
	),
	'products.get': operation(
		'products.get',
		'read',
		'Get one product record.',
		z.strictObject({ id: positive }),
		product,
		(args) => ({
			method: 'GET',
			path: `/product/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'products.list': operation(
		'products.list',
		'read',
		'Search products by keyword. Use Cursor from the next page link.',
		z.strictObject({
			PageSize: positive.max(250).optional(),
			Cursor: text.optional(),
			Search: text.optional(),
		}),
		z.object({
			...links,
			items: z.array(product).nullable(),
			next_cursor: z.string().nullish(),
		}),
		(args) => ({
			method: 'GET',
			path: `/product`,
			query: {
				PageSize: args['PageSize'],
				Cursor: args['Cursor'],
				Search: args['Search'],
			},
		}),
	),
	'inventory.get': operation(
		'inventory.get',
		'read',
		'Get one inventory record.',
		z.strictObject({ id: positive }),
		inventory,
		(args) => ({
			method: 'GET',
			path: `/inventory/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'inventory.list': operation(
		'inventory.list',
		'read',
		'Search inventory by keyword. Use Cursor from the next page link.',
		z.strictObject({
			PageSize: positive.max(250).optional(),
			Cursor: text.optional(),
			SearchBy: text.optional(),
		}),
		z.object({ ...links, items: z.array(inventory).nullable() }),
		(args) => ({
			method: 'GET',
			path: `/inventory`,
			query: {
				PageSize: args['PageSize'],
				Cursor: args['Cursor'],
				SearchBy: args['SearchBy'],
			},
		}),
	),
	'levels.get': operation(
		'levels.get',
		'read',
		'Get available and on-hand quantities by inventory ID.',
		z.strictObject({ id: positive }),
		stock,
		(args) => ({
			method: 'GET',
			path: `/inventory-level/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'levels.list': operation(
		'levels.list',
		'read',
		'Search stock levels by keyword. Use Cursor from the next page link.',
		z.strictObject({
			PageSize: positive.max(250).optional(),
			Cursor: text.optional(),
			SearchBy: text.optional(),
		}),
		z.object({ ...links, items: z.array(stock).nullable() }),
		(args) => ({
			method: 'GET',
			path: `/inventory-level`,
			query: {
				PageSize: args['PageSize'],
				Cursor: args['Cursor'],
				SearchBy: args['SearchBy'],
			},
		}),
	),
	'receiving.list': operation(
		'receiving.list',
		'read',
		'List warehouse receiving orders.',
		z.strictObject({
			...page,
			InsertStartDate: date.optional(),
			InsertEndDate: date.optional(),
		}),
		z.array(receiving),
		(args) => ({
			method: 'GET',
			path: `/receiving`,
			query: {
				Page: args['Page'],
				Limit: args['Limit'],
				InsertStartDate: args['InsertStartDate'],
				InsertEndDate: args['InsertEndDate'],
			},
		}),
	),
	'receiving.get': operation(
		'receiving.get',
		'read',
		'Get a warehouse receiving order.',
		z.strictObject({ id: positive }),
		receiving,
		(args) => ({
			method: 'GET',
			path: `/receiving/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'returns.list': operation(
		'returns.list',
		'read',
		'List returns using a numeric page cursor.',
		z.strictObject({
			Cursor: positive.optional(),
			Limit: positive.optional(),
			SortOrder: z.enum(['Asc', 'Desc']).optional(),
		}),
		z.object({ ...links, items: z.array(returned).nullable() }),
		(args) => ({
			method: 'GET',
			path: `/return`,
			query: {
				Cursor: args['Cursor'],
				Limit: args['Limit'],
				SortOrder: args['SortOrder'],
			},
		}),
	),
	'returns.get': operation(
		'returns.get',
		'read',
		'Check a return status.',
		z.strictObject({ id: positive }),
		returned,
		(args) => ({
			method: 'GET',
			path: `/return/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'billing.invoices': operation(
		'billing.invoices',
		'read',
		'List invoice totals and currencies for a date range.',
		z.strictObject({
			PageSize: positive.max(1000).optional(),
			Cursor: text.optional(),
			FromDate: date.optional(),
			ToDate: date.optional(),
			SortOrder: z.enum(['Ascending', 'Descending']).optional(),
		}),
		z.object({ ...links, items: z.array(invoice).nullable() }),
		(args) => ({
			method: 'GET',
			path: `/invoices`,
			query: {
				PageSize: args['PageSize'],
				Cursor: args['Cursor'],
				FromDate: args['FromDate'],
				ToDate: args['ToDate'],
				SortOrder: args['SortOrder'],
			},
		}),
	),
} as const;
export const shipbobEndpoints = {
	channels: { list: operations['channels.list'].endpoint },
	orders: {
		list: operations['orders.list'].endpoint,
		get: operations['orders.get'].endpoint,
		cancelled: operations['orders.cancelled'].endpoint,
		cancel: operations['orders.cancel'].endpoint,
	},
	shipments: {
		forOrder: operations['shipments.forOrder'].endpoint,
		get: operations['shipments.get'].endpoint,
		timeline: operations['shipments.timeline'].endpoint,
		logs: operations['shipments.logs'].endpoint,
		cancel: operations['shipments.cancel'].endpoint,
	},
	shipping: { methods: operations['shipping.methods'].endpoint },
	locations: {
		list: operations['locations.list'].endpoint,
		centers: operations['locations.centers'].endpoint,
	},
	products: {
		get: operations['products.get'].endpoint,
		list: operations['products.list'].endpoint,
	},
	inventory: {
		get: operations['inventory.get'].endpoint,
		list: operations['inventory.list'].endpoint,
	},
	levels: {
		get: operations['levels.get'].endpoint,
		list: operations['levels.list'].endpoint,
	},
	receiving: {
		list: operations['receiving.list'].endpoint,
		get: operations['receiving.get'].endpoint,
	},
	returns: {
		list: operations['returns.list'].endpoint,
		get: operations['returns.get'].endpoint,
	},
	billing: { invoices: operations['billing.invoices'].endpoint },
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
export const shipbobEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const shipbobEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const shipbobEndpointInputSchemas = project('input');
export const shipbobEndpointOutputSchemas = project('output');
