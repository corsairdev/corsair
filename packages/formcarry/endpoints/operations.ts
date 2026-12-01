import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { formcarryRequest, toPublicResult } from '../client';
import type { FormcarryContext } from '../context';
import { FormcarryRecordEntity } from '../schema/database';
import type { FormcarryResult } from './types';
import {
	CreateFormInputSchema,
	DeleteFormInputSchema,
	EmptyInputSchema,
	FormcarryResultSchema,
	SubmissionsInputSchema,
} from './types';

async function finish(
	ctx: FormcarryContext,
	event: string,
	host: 'v1' | 'legacy',
	method: 'GET' | 'PUT' | 'DELETE',
	url: string,
	body?: unknown,
) {
	const result = FormcarryResultSchema.parse(
		toPublicResult(await formcarryRequest(ctx.key, host, method, url, body)),
	);
	const table = ctx.database ? ctx.db.records : undefined;
	if (table) {
		for (const row of result.records) {
			const parsedRow = FormcarryRecordEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save Formcarry record');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`formcarry.${event}`,
		{ count: result.records.length },
		'completed',
	);
	return result;
}

export const authVerify: CorsairEndpoint<
	FormcarryContext,
	z.infer<typeof EmptyInputSchema>,
	FormcarryResult
> = async (ctx, input) => {
	EmptyInputSchema.parse(input);
	return finish(ctx, 'auth.verify', 'v1', 'GET', '/v1/me');
};

export const formsCreate: CorsairEndpoint<
	FormcarryContext,
	z.infer<typeof CreateFormInputSchema>,
	FormcarryResult
> = async (ctx, input) => {
	const parsed = CreateFormInputSchema.parse(input);
	return finish(ctx, 'forms.create', 'legacy', 'PUT', '/api/form', {
		title: parsed.title,
	});
};

export const formsDelete: CorsairEndpoint<
	FormcarryContext,
	z.infer<typeof DeleteFormInputSchema>,
	FormcarryResult
> = async (ctx, input) => {
	const parsed = DeleteFormInputSchema.parse(input);
	return finish(
		ctx,
		'forms.delete',
		'legacy',
		'DELETE',
		`/api/form/${encodeURIComponent(parsed.formId)}`,
	);
};

export const submissionsList: CorsairEndpoint<
	FormcarryContext,
	z.infer<typeof SubmissionsInputSchema>,
	FormcarryResult
> = async (ctx, input) => {
	const parsed = SubmissionsInputSchema.parse(input);
	const query = new URLSearchParams();
	if (parsed.limit !== undefined) query.set('limit', String(parsed.limit));
	if (parsed.page !== undefined) query.set('page', String(parsed.page));
	const qs = query.toString();
	const url = `/api/form/${encodeURIComponent(parsed.formId)}/submissions${qs ? `?${qs}` : ''}`;
	return finish(ctx, 'submissions.list', 'legacy', 'GET', url);
};
