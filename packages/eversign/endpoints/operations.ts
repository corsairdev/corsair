import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { API_BASE, callApi, queryString, toRecords } from '../client';
import type { EversignContext } from '../context';
import { RecordEntity } from '../schema/database';
import type { RecordsResult } from './types';
import {
	BulkJobsListInput,
	BulkJobsStatusInput,
	BusinessesListInput,
	DocumentsAuditInput,
	DocumentsCreateInput,
	DocumentsDeleteInput,
	DocumentsListInput,
	DocumentsReassignInput,
	RecordsResultSchema,
	TemplatesCreateInput,
	TemplatesListInput,
} from './types';

async function save(ctx: EversignContext, result: RecordsResult) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const row of result.records) {
		const parsed = RecordEntity.safeParse(row);
		if (!parsed.success) continue;
		try {
			await table.upsertByEntityId(parsed.data.id, parsed.data);
		} catch {
			console.warn('Failed to save Eversign record');
		}
	}
}

/** POST /document */
export const documentsCreate: CorsairEndpoint<
	EversignContext,
	z.infer<typeof DocumentsCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = DocumentsCreateInput.parse(input);
	const url =
		'/document' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
		]);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.documents.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /document */
export const templatesCreate: CorsairEndpoint<
	EversignContext,
	z.infer<typeof TemplatesCreateInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = TemplatesCreateInput.parse(input);
	const url =
		'/document' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
		]);
	const payload: Record<string, unknown> = {
		is_template: 1,
		...(parsed.body ?? {}),
	};
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.templates.create',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** DELETE /document */
export const documentsDelete: CorsairEndpoint<
	EversignContext,
	z.infer<typeof DocumentsDeleteInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = DocumentsDeleteInput.parse(input);
	const url =
		'/document' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
			['document_hash', parsed.document_hash],
			['cancel', parsed.cancel],
			['trash', parsed.trash],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'DELETE', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.documents.delete',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /bulk_job/{bulk_id}/status */
export const bulkJobsStatus: CorsairEndpoint<
	EversignContext,
	z.infer<typeof BulkJobsStatusInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = BulkJobsStatusInput.parse(input);
	const url =
		'/bulk_job/' +
		encodeURIComponent(parsed.bulk_id) +
		'/status' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.bulkJobs.status',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /bulk_job */
export const bulkJobsList: CorsairEndpoint<
	EversignContext,
	z.infer<typeof BulkJobsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = BulkJobsListInput.parse(input);
	const url =
		'/bulk_job' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
			['limit', parsed.limit],
			['offset', parsed.offset],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.bulkJobs.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /document/{document_hash}/audit_log */
export const documentsAudit: CorsairEndpoint<
	EversignContext,
	z.infer<typeof DocumentsAuditInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = DocumentsAuditInput.parse(input);
	const url =
		'/document/' +
		encodeURIComponent(parsed.document_hash) +
		'/audit_log' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.documents.audit',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /business */
export const businessesList: CorsairEndpoint<
	EversignContext,
	z.infer<typeof BusinessesListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = BusinessesListInput.parse(input);
	const url = '/business' + queryString([['access_key', ctx.key ?? '']]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.businesses.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /document */
export const documentsList: CorsairEndpoint<
	EversignContext,
	z.infer<typeof DocumentsListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = DocumentsListInput.parse(input);
	const url =
		'/document' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
			['type', parsed.type],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.documents.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** GET /document */
export const templatesList: CorsairEndpoint<
	EversignContext,
	z.infer<typeof TemplatesListInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = TemplatesListInput.parse(input);
	const url =
		'/document' +
		queryString([
			['access_key', ctx.key ?? ''],
			['type', 'templates'],
			['business_id', parsed.business_id],
		]);
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'GET', url)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.templates.list',
		{ count: result.records.length },
		'completed',
	);
	return result;
};

/** POST /reassign */
export const documentsReassign: CorsairEndpoint<
	EversignContext,
	z.infer<typeof DocumentsReassignInput>,
	RecordsResult
> = async (ctx, input) => {
	const parsed = DocumentsReassignInput.parse(input);
	const url =
		'/reassign' +
		queryString([
			['access_key', ctx.key ?? ''],
			['business_id', parsed.business_id],
		]);
	const payload = parsed.body;
	const result = RecordsResultSchema.parse(
		toRecords(await callApi(API_BASE, ctx.key, 'POST', url, payload)),
	);
	await save(ctx, result);
	await logEventFromContext(
		ctx,
		'eversign.documents.reassign',
		{ count: result.records.length },
		'completed',
	);
	return result;
};
