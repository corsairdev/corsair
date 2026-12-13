import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { OrderDeskContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
) {
	const endpoint: CorsairEndpoint<
		OrderDeskContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid Order Desk ${id} input at ${issue?.path.join('.') || 'root'} (${issue?.code})`,
			);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty Order Desk ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();

const success = z.object({ status: z.literal('success') });
const page = {
	limit: positive.max(500).optional(),
	offset: z.int().nonnegative().optional(),
};
const totals = {
	total_records: z.int(),
	records_returned: z.int(),
	offset: z.int().optional(),
};
const price = z.number().nonnegative();
const line = {
	name: text,
	code: text,
	quantity: positive,
	price,
	weight: price.optional(),
};
const shipment = {
	tracking_number: text,
	carrier_code: text,
	shipment_method: text.optional(),
	cost: price.optional(),
	weight: price.optional(),
};
const item = z.object({
	id: positive,
	name: z.string().optional(),
	code: z.string().optional(),
	price: z.number().optional(),
	quantity: z.int().optional(),
});
const parcel = z.object({
	id: positive,
	order_id: positive.optional(),
	carrier_code: z.string().optional(),
	tracking_number: z.string().optional(),
	status: z.string().optional(),
});
const order = z.object({
	id: text.regex(/^\d+$/),
	source_id: z.string().optional(),
	source_name: z.string().optional(),
	folder_id: z.int().optional(),
	order_total: z.number().optional(),
	order_items: z.array(item).optional(),
	order_shipments: z.array(parcel).optional(),
});
const one = success.extend({ order });
const stock = z.object({
	id: positive,
	name: text,
	code: text,
	stock: z.int().optional(),
	price: z.number().optional(),
	manufacturer_sku: z.string().optional(),
	location: z.string().optional(),
});
const address = z.strictObject({
	first_name: text,
	last_name: text,
	company: z.string().optional(),
	address1: text,
	address2: z.string().optional(),
	city: text,
	state: text,
	postal_code: text,
	country: text.regex(/^[A-Z]{2}$/),
});

const operations = {
	'store.verify': operation(
		'store.verify',
		'read',
		'Verify the connection and get the current server time.',
		z.strictObject({}),
		success.extend({ current_date_time: text }),
		() => ({ method: 'GET', path: `/test` }),
	),
	'store.get': operation(
		'store.get',
		'read',
		'Read store identity and folder IDs.',
		z.strictObject({}),
		success.extend({
			store: z.object({
				id: text,
				name: text,
				folders: z.record(z.string(), z.string()).optional(),
			}),
		}),
		() => ({ method: 'GET', path: `/store` }),
	),
	'orders.list': operation(
		'orders.list',
		'read',
		'Search orders by folder or external source.',
		z.strictObject({
			...page,
			folder_id: positive.optional(),
			folder_name: text.optional(),
			source_id: text.optional(),
			source_name: text.optional(),
			order: z.enum(['ASC', 'DESC']).optional(),
		}),
		success.extend({ ...totals, orders: z.array(order) }),
		(args) => ({
			method: 'GET',
			path: `/orders`,
			query: {
				limit: args['limit'],
				offset: args['offset'],
				folder_id: args['folder_id'],
				folder_name: args['folder_name'],
				source_id: args['source_id'],
				source_name: args['source_name'],
				order: args['order'],
			},
		}),
	),
	'orders.get': operation(
		'orders.get',
		'read',
		'Read an order by internal ID.',
		z.strictObject({ orderId: positive }),
		one,
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.orderId))}`,
		}),
	),
	'orders.create': operation(
		'orders.create',
		'destructive',
		'Create an order with shipping details. This may incur order fees and trigger fulfillment.',
		z.strictObject({
			body: z.strictObject({
				source_id: text,
				source_name: text,
				order_items: z.array(z.strictObject(line)).min(1),
				shipping: address,
				shipping_method: text.optional(),
				folder_id: positive.optional(),
			}),
		}),
		one,
		(args) => ({ method: 'POST', path: `/orders`, body: args.body }),
	),
	'orders.addHistory': operation(
		'orders.addHistory',
		'destructive',
		'Append a permanent note to the order history.',
		z.strictObject({
			orderId: positive,
			body: z.strictObject({ note: text, source_name: text.optional() }),
		}),
		one,
		(args) => ({
			method: 'POST',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/order-history`,
			body: args.body,
		}),
	),
	'orders.move': operation(
		'orders.move',
		'destructive',
		'Move orders to a folder and trigger its rules.',
		z.strictObject({
			body: z.strictObject({
				order_id_list: z.array(positive).min(1),
				destination_folder_id: positive,
			}),
		}),
		success.extend({
			results: z.array(
				z.object({
					order_id: positive,
					original_folder_id: z.int().optional(),
				}),
			),
		}),
		(args) => ({ method: 'POST', path: `/move-orders`, body: args.body }),
	),
	'orders.delete': operation(
		'orders.delete',
		'destructive',
		'Delete an order.',
		z.strictObject({ orderId: positive }),
		success,
		(args) => ({
			method: 'DELETE',
			path: `/orders/${encodeURIComponent(String(args.orderId))}`,
		}),
	),
	'items.list': operation(
		'items.list',
		'read',
		'List items for an order.',
		z.strictObject({ orderId: positive }),
		success.extend({ total_records: z.int(), order_items: z.array(item) }),
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/order-items`,
		}),
	),
	'items.get': operation(
		'items.get',
		'read',
		'Get one item for an order.',
		z.strictObject({ orderId: positive, id: positive }),
		success.extend({ order_item: item }),
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/order-items/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'items.create': operation(
		'items.create',
		'destructive',
		'Add an order item and recalculate totals.',
		z.strictObject({ orderId: positive, body: z.strictObject(line) }),
		success,
		(args) => ({
			method: 'POST',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/order-items`,
			body: args.body,
		}),
	),
	'items.delete': operation(
		'items.delete',
		'destructive',
		'Delete a recorded item from the order.',
		z.strictObject({ orderId: positive, id: positive }),
		success,
		(args) => ({
			method: 'DELETE',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/order-items/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'shipments.list': operation(
		'shipments.list',
		'read',
		'List shipments for an order.',
		z.strictObject({ orderId: positive }),
		success.extend({ total_records: z.int(), shipments: z.array(parcel) }),
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/shipments`,
		}),
	),
	'shipments.get': operation(
		'shipments.get',
		'read',
		'Get one parcel for an order.',
		z.strictObject({ orderId: positive, id: positive }),
		success.extend({ shipment: parcel }),
		(args) => ({
			method: 'GET',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/shipments/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'shipments.create': operation(
		'shipments.create',
		'destructive',
		'Record a shipment. This may trigger notifications.',
		z.strictObject({ orderId: positive, body: z.strictObject(shipment) }),
		success,
		(args) => ({
			method: 'POST',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/shipments`,
			body: args.body,
		}),
	),
	'shipments.delete': operation(
		'shipments.delete',
		'destructive',
		'Delete a recorded parcel from the order.',
		z.strictObject({ orderId: positive, id: positive }),
		success,
		(args) => ({
			method: 'DELETE',
			path: `/orders/${encodeURIComponent(String(args.orderId))}/shipments/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'shipments.batch': operation(
		'shipments.batch',
		'destructive',
		'Record multiple shipments and potentially trigger notifications. Inspect each result.',
		z.strictObject({
			body: z.array(z.strictObject({ order_id: positive, ...shipment })).min(1),
		}),
		success.extend({
			results: z.array(
				z.object({ order_id: positive, status: z.enum(['success', 'error']) }),
			),
		}),
		(args) => ({ method: 'POST', path: `/batch-shipments`, body: args.body }),
	),
	'inventory.list': operation(
		'inventory.list',
		'read',
		'Search inventory by SKU, location or keyword.',
		z.strictObject({
			limit: positive,
			offset: z.int().nonnegative().optional(),
			search: text.optional(),
			code: text.optional(),
			manufacturer_sku: text.optional(),
			location: text.optional(),
		}),
		success.extend({ ...totals, inventory_items: z.array(stock) }),
		(args) => ({
			method: 'GET',
			path: `/inventory-items`,
			query: {
				limit: args['limit'],
				offset: args['offset'],
				search: args['search'],
				code: args['code'],
				manufacturer_sku: args['manufacturer_sku'],
				location: args['location'],
			},
		}),
	),
	'inventory.get': operation(
		'inventory.get',
		'read',
		'Get a single inventory record.',
		z.strictObject({ id: positive }),
		success.extend({ inventory_item: stock }),
		(args) => ({
			method: 'GET',
			path: `/inventory-items/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'inventory.create': operation(
		'inventory.create',
		'write',
		'Create a SKU in inventory.',
		z.strictObject({
			body: z.strictObject({
				name: text,
				code: text,
				stock: z.int().optional(),
				price: price.optional(),
				weight: price.optional(),
				manufacturer_sku: text.optional(),
				location: text.optional(),
			}),
		}),
		success.extend({ inventory_item: stock }),
		(args) => ({ method: 'POST', path: `/inventory-items`, body: args.body }),
	),
	'inventory.delete': operation(
		'inventory.delete',
		'destructive',
		'Delete an inventory record.',
		z.strictObject({ id: positive }),
		success,
		(args) => ({
			method: 'DELETE',
			path: `/inventory-items/${encodeURIComponent(String(args.id))}`,
		}),
	),
} as const;
export const orderdeskEndpoints = {
	store: {
		verify: operations['store.verify'].endpoint,
		get: operations['store.get'].endpoint,
	},
	orders: {
		list: operations['orders.list'].endpoint,
		get: operations['orders.get'].endpoint,
		create: operations['orders.create'].endpoint,
		addHistory: operations['orders.addHistory'].endpoint,
		move: operations['orders.move'].endpoint,
		delete: operations['orders.delete'].endpoint,
	},
	items: {
		list: operations['items.list'].endpoint,
		get: operations['items.get'].endpoint,
		create: operations['items.create'].endpoint,
		delete: operations['items.delete'].endpoint,
	},
	shipments: {
		list: operations['shipments.list'].endpoint,
		get: operations['shipments.get'].endpoint,
		create: operations['shipments.create'].endpoint,
		delete: operations['shipments.delete'].endpoint,
		batch: operations['shipments.batch'].endpoint,
	},
	inventory: {
		list: operations['inventory.list'].endpoint,
		get: operations['inventory.get'].endpoint,
		create: operations['inventory.create'].endpoint,
		delete: operations['inventory.delete'].endpoint,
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
export const orderdeskEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const orderdeskEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const orderdeskEndpointInputSchemas = project('input');
export const orderdeskEndpointOutputSchemas = project('output');
