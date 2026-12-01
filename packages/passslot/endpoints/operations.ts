import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { passslotRequest, toPublicResult } from '../client';
import type { PassslotContext } from '../context';
import { PassslotRecordEntity } from '../schema/database';
import type { PassslotResult } from './types';
import {
	CreateScannerInputSchema,
	EmptyInputSchema,
	PassesByPassTypeInputSchema,
	PassslotResultSchema,
	ScannerIdInputSchema,
	UpdateScannerInputSchema,
} from './types';

async function finish(
	ctx: PassslotContext,
	event: string,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	url: string,
	body?: unknown,
) {
	const result = PassslotResultSchema.parse(
		toPublicResult(await passslotRequest(ctx.key, method, url, body)),
	);
	const table = ctx.database ? ctx.db.records : undefined;
	if (table) {
		for (const row of result.records) {
			const parsedRow = PassslotRecordEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save PassSlot record');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`passslot.${event}`,
		{ count: result.records.length },
		'completed',
	);
	return result;
}

export const scannersCreate: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof CreateScannerInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	const parsed = CreateScannerInputSchema.parse(input);
	return finish(ctx, 'scanners.create', 'POST', '/v1/scanners', {
		name: parsed.name,
		type: parsed.type,
		fullAccess: parsed.fullAccess,
		...(parsed.allowedTemplates !== undefined
			? { allowedTemplates: parsed.allowedTemplates }
			: {}),
	});
};

export const scannersDelete: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof ScannerIdInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	const parsed = ScannerIdInputSchema.parse(input);
	return finish(
		ctx,
		'scanners.delete',
		'DELETE',
		`/v1/scanners/${encodeURIComponent(parsed.id)}`,
	);
};

export const passTypesList: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof EmptyInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	EmptyInputSchema.parse(input);
	return finish(ctx, 'passTypes.list', 'GET', '/v1/passtypes');
};

export const passesByPassType: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof PassesByPassTypeInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	const parsed = PassesByPassTypeInputSchema.parse(input);
	const url = parsed.passTypeIdentifier
		? `/v1/passes/${encodeURIComponent(parsed.passTypeIdentifier)}`
		: '/v1/passes';
	return finish(ctx, 'passes.byPassType', 'GET', url);
};

export const scannersGet: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof ScannerIdInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	const parsed = ScannerIdInputSchema.parse(input);
	return finish(
		ctx,
		'scanners.get',
		'GET',
		`/v1/scanners/${encodeURIComponent(parsed.id)}`,
	);
};

export const scannersList: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof EmptyInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	EmptyInputSchema.parse(input);
	return finish(ctx, 'scanners.list', 'GET', '/v1/scanners');
};

export const templatesList: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof EmptyInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	EmptyInputSchema.parse(input);
	return finish(ctx, 'templates.list', 'GET', '/v1/templates');
};

export const scannersUpdate: CorsairEndpoint<
	PassslotContext,
	z.infer<typeof UpdateScannerInputSchema>,
	PassslotResult
> = async (ctx, input) => {
	const parsed = UpdateScannerInputSchema.parse(input);
	return finish(
		ctx,
		'scanners.update',
		'PUT',
		`/v1/scanners/${encodeURIComponent(parsed.id)}`,
		{
			...(parsed.name !== undefined ? { name: parsed.name } : {}),
			...(parsed.fullAccess !== undefined
				? { fullAccess: parsed.fullAccess }
				: {}),
			...(parsed.allowedTemplates !== undefined
				? { allowedTemplates: parsed.allowedTemplates }
				: {}),
		},
	);
};
