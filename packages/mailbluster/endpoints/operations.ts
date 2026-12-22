import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { compact, leadHash, mailblusterRequest } from '../client';
import type { MailblusterContext } from '../context';
import {
	FieldEntity,
	LeadEntity,
	OrderEntity,
	ProductEntity,
} from '../schema/database';
import type { Field, Lead, Order, Product } from './types';
import {
	DeleteResultSchema,
	FieldListSchema,
	FieldResultSchema,
	FieldsCreateInputSchema,
	FieldsDeleteInputSchema,
	FieldsListInputSchema,
	FieldsUpdateInputSchema,
	LeadDeleteResultSchema,
	LeadResultSchema,
	LeadSchema,
	LeadsCreateInputSchema,
	LeadsDeleteInputSchema,
	LeadsGetInputSchema,
	LeadsUpdateInputSchema,
	OrderListSchema,
	OrderResultSchema,
	OrderSchema,
	OrdersCreateInputSchema,
	OrdersDeleteInputSchema,
	OrdersGetInputSchema,
	OrdersListInputSchema,
	OrdersUpdateInputSchema,
	ProductListSchema,
	ProductResultSchema,
	ProductSchema,
	ProductsCreateInputSchema,
	ProductsDeleteInputSchema,
	ProductsGetInputSchema,
	ProductsListInputSchema,
	ProductsUpdateInputSchema,
} from './types';

type Endpoint<I extends z.ZodTypeAny, O extends z.ZodTypeAny> = CorsairEndpoint<
	MailblusterContext,
	z.input<I>,
	z.infer<O>
>;

type Table = 'leads' | 'fields' | 'products' | 'orders';

const idText = (id: unknown): string | undefined =>
	typeof id === 'string' && id
		? id
		: typeof id === 'number' && Number.isFinite(id)
			? String(id)
			: undefined;

const opt = <T>(value: T | null | undefined): T | undefined =>
	value === null ? undefined : value;

function leadRow(lead: Lead) {
	return LeadEntity.safeParse({
		id: idText(lead.id),
		subscribed: opt(lead.subscribed),
		optInStatus: opt(lead.optInStatus),
		tags: opt(lead.tags),
		createdAt: opt(lead.createdAt),
		updatedAt: opt(lead.updatedAt),
	});
}

function fieldRow(field: Field) {
	return FieldEntity.safeParse({
		id: idText(field.id),
		fieldLabel: opt(field.fieldLabel),
		fieldMergeTag: opt(field.fieldMergeTag),
		createdAt: opt(field.createdAt),
		updatedAt: opt(field.updatedAt),
	});
}

function productRow(product: Product) {
	return ProductEntity.safeParse({
		id: idText(product.id),
		name: opt(product.name),
		createdAt: opt(product.createdAt),
		updatedAt: opt(product.updatedAt),
	});
}

function orderRow(order: Order) {
	return OrderEntity.safeParse({
		id: idText(order.id),
		currency: opt(order.currency),
		totalPrice:
			order.totalPrice === null || order.totalPrice === undefined
				? undefined
				: String(order.totalPrice),
		leadId: idText(order.lead?.id),
		campaignId: idText(order.campaign?.id),
		itemCount: order.orderItems?.length,
		createdAt: opt(order.createdAt),
		updatedAt: opt(order.updatedAt),
	});
}

type Row = { success: true; data: { id: string } } | { success: false };

async function save(ctx: MailblusterContext, table: Table, rows: Row[]) {
	const store = ctx.database ? ctx.db?.[table] : undefined;
	if (!store) return;
	for (const row of rows) {
		if (!row.success) continue;
		try {
			await store.upsertByEntityId(row.data.id, row.data as never);
		} catch {
			console.warn(`Failed to save MailBluster ${table} row`);
		}
	}
}

async function forget(ctx: MailblusterContext, table: Table, id: string) {
	const store = ctx.database ? ctx.db?.[table] : undefined;
	if (!store) return;
	try {
		await store.deleteByEntityId(id);
	} catch {
		console.warn(`Failed to remove MailBluster ${table} row`);
	}
}

async function log(
	ctx: MailblusterContext,
	event: string,
	details: Record<string, unknown> = {},
) {
	await logEventFromContext(ctx, `mailbluster.${event}`, details, 'completed');
}

const hashOf = (ref: { leadHash?: string; email?: string }): string =>
	ref.leadHash ? ref.leadHash.toLowerCase() : leadHash(ref.email ?? '');

const LEAD_ROUTE = '/api/leads/{lead_hash}';

// Leads

/** POST /api/leads */
export const leadsCreate: Endpoint<
	typeof LeadsCreateInputSchema,
	typeof LeadResultSchema
> = async (ctx, input) => {
	const body = compact(LeadsCreateInputSchema.parse(input));
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'POST', path: '/api/leads', route: '/api/leads', body },
		LeadResultSchema,
	);
	await save(ctx, 'leads', [leadRow(result.lead)]);
	await log(ctx, 'leads.create', { id: idText(result.lead.id) });
	return result;
};

/** GET /api/leads/{lead_hash} */
export const leadsGet: Endpoint<
	typeof LeadsGetInputSchema,
	typeof LeadSchema
> = async (ctx, input) => {
	const hash = hashOf(LeadsGetInputSchema.parse(input));
	const lead = await mailblusterRequest(
		ctx.key,
		{ method: 'GET', path: `/api/leads/${hash}`, route: LEAD_ROUTE },
		LeadSchema,
	);
	await save(ctx, 'leads', [leadRow(lead)]);
	await log(ctx, 'leads.get', { id: idText(lead.id) });
	return lead;
};

/** PUT /api/leads/{lead_hash} */
export const leadsUpdate: Endpoint<
	typeof LeadsUpdateInputSchema,
	typeof LeadResultSchema
> = async (ctx, input) => {
	const {
		leadHash: _hash,
		email,
		newEmail,
		...rest
	} = LeadsUpdateInputSchema.parse(input);
	const hash = hashOf({ leadHash: _hash, email });
	const body = compact({ ...rest, email: newEmail });
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'PUT', path: `/api/leads/${hash}`, route: LEAD_ROUTE, body },
		LeadResultSchema,
	);
	await save(ctx, 'leads', [leadRow(result.lead)]);
	await log(ctx, 'leads.update', { id: idText(result.lead.id) });
	return result;
};

/** DELETE /api/leads/{lead_hash} */
export const leadsDelete: Endpoint<
	typeof LeadsDeleteInputSchema,
	typeof LeadDeleteResultSchema
> = async (ctx, input) => {
	const hash = hashOf(LeadsDeleteInputSchema.parse(input));
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'DELETE', path: `/api/leads/${hash}`, route: LEAD_ROUTE },
		LeadDeleteResultSchema,
	);
	if (result.leadHash.toLowerCase() !== hash) {
		throw new Error(
			'MailBluster answered the lead delete for a different lead hash',
		);
	}
	await log(ctx, 'leads.delete');
	return result;
};

// Fields

/** POST /api/fields */
export const fieldsCreate: Endpoint<
	typeof FieldsCreateInputSchema,
	typeof FieldResultSchema
> = async (ctx, input) => {
	const body = FieldsCreateInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'POST', path: '/api/fields', route: '/api/fields', body },
		FieldResultSchema,
	);
	await save(ctx, 'fields', [fieldRow(result.field)]);
	await log(ctx, 'fields.create', { id: idText(result.field.id) });
	return result;
};

/** GET /api/fields */
export const fieldsList: Endpoint<
	typeof FieldsListInputSchema,
	typeof FieldListSchema
> = async (ctx, input) => {
	FieldsListInputSchema.parse(input ?? {});
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'GET', path: '/api/fields', route: '/api/fields' },
		FieldListSchema,
	);
	await save(ctx, 'fields', result.fields.map(fieldRow));
	await log(ctx, 'fields.list', { count: result.fields.length });
	return result;
};

/** PUT /api/fields/{field_id} */
export const fieldsUpdate: Endpoint<
	typeof FieldsUpdateInputSchema,
	typeof FieldResultSchema
> = async (ctx, input) => {
	const { fieldId, ...body } = FieldsUpdateInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'PUT',
			path: `/api/fields/${encodeURIComponent(String(fieldId))}`,
			route: '/api/fields/{field_id}',
			body,
		},
		FieldResultSchema,
	);
	await save(ctx, 'fields', [fieldRow(result.field)]);
	await log(ctx, 'fields.update', { id: idText(result.field.id) });
	return result;
};

/** DELETE /api/fields/{field_id} */
export const fieldsDelete: Endpoint<
	typeof FieldsDeleteInputSchema,
	typeof DeleteResultSchema
> = async (ctx, input) => {
	const { fieldId } = FieldsDeleteInputSchema.parse(input);
	const id = String(fieldId);
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'DELETE',
			path: `/api/fields/${encodeURIComponent(id)}`,
			route: '/api/fields/{field_id}',
		},
		DeleteResultSchema,
	);
	if (String(result.id) !== id) {
		throw new Error('MailBluster answered the field delete for another id');
	}
	await forget(ctx, 'fields', id);
	await log(ctx, 'fields.delete', { id });
	return result;
};

// Products

/** POST /api/products */
export const productsCreate: Endpoint<
	typeof ProductsCreateInputSchema,
	typeof ProductResultSchema
> = async (ctx, input) => {
	const body = ProductsCreateInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'POST', path: '/api/products', route: '/api/products', body },
		ProductResultSchema,
	);
	await save(ctx, 'products', [productRow(result.product)]);
	await log(ctx, 'products.create', { id: idText(result.product.id) });
	return result;
};

/** GET /api/products?pageNo&perPage */
export const productsList: Endpoint<
	typeof ProductsListInputSchema,
	typeof ProductListSchema
> = async (ctx, input) => {
	const { pageNo, perPage } = ProductsListInputSchema.parse(input ?? {});
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'GET',
			path: '/api/products',
			route: '/api/products',
			query: { pageNo, perPage },
		},
		ProductListSchema,
	);
	await save(ctx, 'products', result.products.map(productRow));
	await log(ctx, 'products.list', { count: result.products.length });
	return result;
};

const PRODUCT_ROUTE = '/api/products/{product_id}';

/** GET /api/products/{product_id} */
export const productsGet: Endpoint<
	typeof ProductsGetInputSchema,
	typeof ProductSchema
> = async (ctx, input) => {
	const { productId } = ProductsGetInputSchema.parse(input);
	const product = await mailblusterRequest(
		ctx.key,
		{
			method: 'GET',
			path: `/api/products/${encodeURIComponent(productId)}`,
			route: PRODUCT_ROUTE,
		},
		ProductSchema,
	);
	await save(ctx, 'products', [productRow(product)]);
	await log(ctx, 'products.get', { id: productId });
	return product;
};

/** PUT /api/products/{product_id} */
export const productsUpdate: Endpoint<
	typeof ProductsUpdateInputSchema,
	typeof ProductResultSchema
> = async (ctx, input) => {
	const { productId, name } = ProductsUpdateInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'PUT',
			path: `/api/products/${encodeURIComponent(productId)}`,
			route: PRODUCT_ROUTE,
			body: { name },
		},
		ProductResultSchema,
	);
	await save(ctx, 'products', [productRow(result.product)]);
	await log(ctx, 'products.update', { id: productId });
	return result;
};

/** DELETE /api/products/{product_id} */
export const productsDelete: Endpoint<
	typeof ProductsDeleteInputSchema,
	typeof DeleteResultSchema
> = async (ctx, input) => {
	const { productId } = ProductsDeleteInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'DELETE',
			path: `/api/products/${encodeURIComponent(productId)}`,
			route: PRODUCT_ROUTE,
		},
		DeleteResultSchema,
	);
	if (String(result.id) !== productId) {
		throw new Error('MailBluster answered the product delete for another id');
	}
	await forget(ctx, 'products', productId);
	await log(ctx, 'products.delete', { id: productId });
	return result;
};

// Orders

/** POST /api/orders */
export const ordersCreate: Endpoint<
	typeof OrdersCreateInputSchema,
	typeof OrderResultSchema
> = async (ctx, input) => {
	const parsed = OrdersCreateInputSchema.parse(input);
	const body = compact({ ...parsed, customer: compact(parsed.customer) });
	const result = await mailblusterRequest(
		ctx.key,
		{ method: 'POST', path: '/api/orders', route: '/api/orders', body },
		OrderResultSchema,
	);
	await save(ctx, 'orders', [orderRow(result.order)]);
	await log(ctx, 'orders.create', { id: idText(result.order.id) });
	return result;
};

/** GET /api/orders?pageNo&perPage */
export const ordersList: Endpoint<
	typeof OrdersListInputSchema,
	typeof OrderListSchema
> = async (ctx, input) => {
	const { pageNo, perPage } = OrdersListInputSchema.parse(input ?? {});
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'GET',
			path: '/api/orders',
			route: '/api/orders',
			query: { pageNo, perPage },
		},
		OrderListSchema,
	);
	await save(ctx, 'orders', result.orders.map(orderRow));
	await log(ctx, 'orders.list', { count: result.orders.length });
	return result;
};

const ORDER_ROUTE = '/api/orders/{order_id}';

/** GET /api/orders/{order_id} */
export const ordersGet: Endpoint<
	typeof OrdersGetInputSchema,
	typeof OrderSchema
> = async (ctx, input) => {
	const { orderId } = OrdersGetInputSchema.parse(input);
	const order = await mailblusterRequest(
		ctx.key,
		{
			method: 'GET',
			path: `/api/orders/${encodeURIComponent(orderId)}`,
			route: ORDER_ROUTE,
		},
		OrderSchema,
	);
	await save(ctx, 'orders', [orderRow(order)]);
	await log(ctx, 'orders.get', { id: orderId });
	return order;
};

/** PUT /api/orders/{order_id} */
export const ordersUpdate: Endpoint<
	typeof OrdersUpdateInputSchema,
	typeof OrderResultSchema
> = async (ctx, input) => {
	const { orderId, customer, ...rest } = OrdersUpdateInputSchema.parse(input);
	const body = compact({
		...rest,
		customer: customer ? compact(customer) : undefined,
	});
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'PUT',
			path: `/api/orders/${encodeURIComponent(orderId)}`,
			route: ORDER_ROUTE,
			body,
		},
		OrderResultSchema,
	);
	await save(ctx, 'orders', [orderRow(result.order)]);
	await log(ctx, 'orders.update', { id: orderId });
	return result;
};

/** DELETE /api/orders/{order_id} */
export const ordersDelete: Endpoint<
	typeof OrdersDeleteInputSchema,
	typeof DeleteResultSchema
> = async (ctx, input) => {
	const { orderId } = OrdersDeleteInputSchema.parse(input);
	const result = await mailblusterRequest(
		ctx.key,
		{
			method: 'DELETE',
			path: `/api/orders/${encodeURIComponent(orderId)}`,
			route: ORDER_ROUTE,
		},
		DeleteResultSchema,
	);
	if (String(result.id) !== orderId) {
		throw new Error('MailBluster answered the order delete for another id');
	}
	await forget(ctx, 'orders', orderId);
	await log(ctx, 'orders.delete', { id: orderId });
	return result;
};
