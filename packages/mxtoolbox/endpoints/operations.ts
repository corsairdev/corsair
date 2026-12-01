import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { mxRequest, toPublicResult } from '../client';
import type { MxtoolboxContext } from '../context';
import { MxLookupEntity } from '../schema/database';
import type { MxResult } from './types';
import {
	LookupInputSchema,
	MonitorStatusInputSchema,
	MxResultSchema,
	UsageGetInputSchema,
} from './types';

async function persist(ctx: MxtoolboxContext, event: string, result: MxResult) {
	const table = ctx.database ? ctx.db.lookups : undefined;
	if (table) {
		for (const row of result.lookups) {
			const parsedRow = MxLookupEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save MXToolbox lookup');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`mxtoolbox.${event}`,
		{ count: result.lookups.length },
		'completed',
	);
	return result;
}

export const usageGet: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof UsageGetInputSchema>,
	MxResult
> = async (ctx, input) => {
	UsageGetInputSchema.parse(input);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, '/api/v1/Usage')),
	);
	return persist(ctx, 'usage.get', result);
};

export const monitorStatus: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof MonitorStatusInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = MonitorStatusInputSchema.parse(input);
	const query = new URLSearchParams();
	if (parsed.command !== undefined) query.set('command', parsed.command);
	if (parsed.name !== undefined) query.set('name', parsed.name);
	if (parsed.tag !== undefined) query.set('tag', parsed.tag);
	const qs = query.toString();
	const result = MxResultSchema.parse(
		toPublicResult(
			await mxRequest(
				ctx.key,
				qs ? `/api/v1/Monitor?${qs}` : '/api/v1/Monitor',
			),
		),
	);
	return persist(ctx, 'monitor.status', result);
};
export const lookupHttp: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/http/?${query}`)),
	);
	return persist(ctx, 'lookup.http', result);
};
export const lookupBimi: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/bimi/?${query}`)),
	);
	return persist(ctx, 'lookup.bimi', result);
};
export const lookupBlacklist: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(
			await mxRequest(ctx.key, `/api/v1/Lookup/blacklist/?${query}`),
		),
	);
	return persist(ctx, 'lookup.blacklist', result);
};
export const lookupDkim: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/dkim/?${query}`)),
	);
	return persist(ctx, 'lookup.dkim', result);
};
export const lookupDmarc: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/dmarc/?${query}`)),
	);
	return persist(ctx, 'lookup.dmarc', result);
};
export const lookupDns: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/dns/?${query}`)),
	);
	return persist(ctx, 'lookup.dns', result);
};
export const lookupMtaSts: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(
			await mxRequest(ctx.key, `/api/v1/Lookup/mta-sts/?${query}`),
		),
	);
	return persist(ctx, 'lookup.mtaSts', result);
};
export const lookupMx: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/mx/?${query}`)),
	);
	return persist(ctx, 'lookup.mx', result);
};
export const lookupSpf: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/spf/?${query}`)),
	);
	return persist(ctx, 'lookup.spf', result);
};
export const lookupPing: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/ping/?${query}`)),
	);
	return persist(ctx, 'lookup.ping', result);
};
export const lookupSmtp: CorsairEndpoint<
	MxtoolboxContext,
	z.infer<typeof LookupInputSchema>,
	MxResult
> = async (ctx, input) => {
	const parsed = LookupInputSchema.parse(input);
	const query = new URLSearchParams({ argument: parsed.argument });
	if (parsed.port !== undefined) query.set('port', parsed.port);
	const result = MxResultSchema.parse(
		toPublicResult(await mxRequest(ctx.key, `/api/v1/Lookup/smtp/?${query}`)),
	);
	return persist(ctx, 'lookup.smtp', result);
};
