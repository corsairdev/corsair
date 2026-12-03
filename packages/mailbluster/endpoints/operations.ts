import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, queryString, toRecords } from '../client';
import type { MailblusterContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	FieldsListInput,
	LeadsCreateInput,
	LeadsDeleteInput,
	LeadsGetInput,
	LeadsUpdateInput,
	OrdersCreateInput,
	OrdersDeleteInput,
	OrdersGetInput,
	OrdersListInput,
	OrdersUpdateInput,
	ProductsCreateInput,
	ProductsDeleteInput,
	ProductsGetInput,
	ProductsListInput,
	ProductsUpdateInput,
	RecordsResultSchema,
} from './types';

async function save(ctx: MailblusterContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save MailBluster record');
		}
	}
}

/** POST /api/leads */
export const leadsCreate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof LeadsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsCreateInput.parse(input);
	const url = '/api/leads';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.leads.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/leads/{lead_hash} */
export const leadsGet: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof LeadsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsGetInput.parse(input);
	const url = '/api/leads/' + encodeURIComponent(parsed.lead_hash);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.leads.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /api/leads/{lead_hash} */
export const leadsUpdate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof LeadsUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsUpdateInput.parse(input);
	const url = '/api/leads/' + encodeURIComponent(parsed.lead_hash);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.leads.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /api/leads/{lead_hash} */
export const leadsDelete: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof LeadsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = LeadsDeleteInput.parse(input);
	const url = '/api/leads/' + encodeURIComponent(parsed.lead_hash);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.leads.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/fields */
export const fieldsList: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof FieldsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = FieldsListInput.parse(input);
	const url = '/api/fields';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.fields.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /api/products */
export const productsCreate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof ProductsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ProductsCreateInput.parse(input);
	const url = '/api/products';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.products.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/products */
export const productsList: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof ProductsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ProductsListInput.parse(input);
	const url = '/api/products';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.products.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/products/{product_id} */
export const productsGet: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof ProductsGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ProductsGetInput.parse(input);
	const url = '/api/products/' + encodeURIComponent(parsed.product_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.products.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /api/products/{product_id} */
export const productsUpdate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof ProductsUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ProductsUpdateInput.parse(input);
	const url = '/api/products/' + encodeURIComponent(parsed.product_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.products.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /api/products/{product_id} */
export const productsDelete: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof ProductsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = ProductsDeleteInput.parse(input);
	const url = '/api/products/' + encodeURIComponent(parsed.product_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.products.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /api/orders */
export const ordersCreate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof OrdersCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = OrdersCreateInput.parse(input);
	const url = '/api/orders';
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.orders.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/orders */
export const ordersList: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof OrdersListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = OrdersListInput.parse(input);
	const url = '/api/orders';
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.orders.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /api/orders/{order_id} */
export const ordersGet: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof OrdersGetInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = OrdersGetInput.parse(input);
	const url = '/api/orders/' + encodeURIComponent(parsed.order_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.orders.get',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** PUT /api/orders/{order_id} */
export const ordersUpdate: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof OrdersUpdateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = OrdersUpdateInput.parse(input);
	const url = '/api/orders/' + encodeURIComponent(parsed.order_id);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'PUT', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.orders.update',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /api/orders/{order_id} */
export const ordersDelete: CorsairEndpoint<
	MailblusterContext,
	z.infer<typeof OrdersDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = OrdersDeleteInput.parse(input);
	const url = '/api/orders/' + encodeURIComponent(parsed.order_id);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'mailbluster.orders.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
