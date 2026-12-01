import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { segment, spBinary, spRequest, toPublicResult } from '../client';
import type { ShortpixelContext } from '../context';
import { ShortpixelDomainEntity } from '../schema/database';
import type { SpResult } from './types';
import {
	AccountStatusInputSchema,
	DomainsAddInputSchema,
	DomainsPurgeInputSchema,
	DomainsReadInputSchema,
	DomainsRevokeInputSchema,
	DomainsSetInputSchema,
	DomainsUsageInputSchema,
	ImagesAdaptiveInputSchema,
	ImagesCleanupInputSchema,
	ImagesOptimizeInputSchema,
	ImagesStatusInputSchema,
	ImagesUploadInputSchema,
	SpResultSchema,
} from './types';

async function persist(
	ctx: ShortpixelContext,
	event: string,
	result: SpResult,
) {
	const table = ctx.database ? ctx.db.domains : undefined;
	if (table) {
		for (const row of result.records) {
			const parsedRow = ShortpixelDomainEntity.safeParse(row);
			if (!parsedRow.success) continue;
			try {
				await table.upsertByEntityId(parsedRow.data.id, parsedRow.data);
			} catch {
				console.warn('Failed to save ShortPixel domain');
			}
		}
	}
	await logEventFromContext(
		ctx,
		`shortpixel.${event}`,
		{ count: result.records.length },
		'completed',
	);
	return result;
}

export const accountStatus: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof AccountStatusInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = AccountStatusInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://api.shortpixel.com',
				'GET',
				`/v2/api-status.php?key=${key}`,
			),
		),
	);
	return persist(ctx, 'account.status', result);
};

export const domainsAdd: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsAddInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsAddInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/add-domain/${domain}/${key}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.add', result);
};

export const domainsRead: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsReadInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsReadInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/read-domain/${domain}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.read', result);
};

export const domainsSet: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsSetInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsSetInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/set-domain/${domain}/${key}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.set', result);
};

export const domainsRevoke: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsRevokeInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsRevokeInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/revoke-domain/${domain}/${key}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.revoke', result);
};

export const domainsUsage: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsUsageInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsUsageInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/read-domain-cdn-usage/${domain}/${key}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.usage', result);
};

export const domainsPurge: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof DomainsPurgeInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = DomainsPurgeInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const domain = segment(parsed.domain);
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://no-cdn.shortpixel.ai',
				'GET',
				`/purge-storage-bulk/${key}/${domain}`,
			),
			parsed.domain,
		),
	);
	return persist(ctx, 'domains.purge', result);
};

export const imagesOptimize: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof ImagesOptimizeInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = ImagesOptimizeInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest('https://api.shortpixel.com', 'POST', '/v2/reducer.php', {
				key: ctx.key ?? '',
				plugin_version: 'corsair',
				lossy: 1,
				urllist: [parsed.url],
			}),
		),
	);
	return persist(ctx, 'images.optimize', result);
};

export const imagesStatus: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof ImagesStatusInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = ImagesStatusInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://api.shortpixel.com',
				'POST',
				'/v2/image-status.php',
				{ key: ctx.key ?? '', url: parsed.url },
			),
		),
	);
	return persist(ctx, 'images.status', result);
};

export const imagesCleanup: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof ImagesCleanupInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = ImagesCleanupInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest('https://api.shortpixel.com', 'POST', '/v2/cleanup.php', {
				key: ctx.key ?? '',
				urllist: [parsed.url],
			}),
		),
	);
	return persist(ctx, 'images.cleanup', result);
};

export const imagesUpload: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof ImagesUploadInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = ImagesUploadInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	const result = SpResultSchema.parse(
		toPublicResult(
			await spRequest(
				'https://api.shortpixel.com',
				'POST',
				'/v2/post-reducer.php',
				{ key: ctx.key ?? '', file_urls: [parsed.url] },
			),
		),
	);
	return persist(ctx, 'images.upload', result);
};

export const imagesAdaptive: CorsairEndpoint<
	ShortpixelContext,
	z.infer<typeof ImagesAdaptiveInputSchema>,
	SpResult
> = async (ctx, input) => {
	const parsed = ImagesAdaptiveInputSchema.parse(input);
	const key = encodeURIComponent(ctx.key ?? '');
	if (
		!parsed.imageUrl.startsWith('https://') &&
		!parsed.imageUrl.startsWith('http://')
	) {
		throw new Error('Invalid image URL');
	}
	const params = parsed.width ? `w_${parsed.width},q_lossy` : 'q_lossy';
	const byteLength = await spBinary(
		'https://cdn.shortpixel.ai',
		`/client/${params}/${parsed.imageUrl}`,
	);
	const result = SpResultSchema.parse({ records: [], byteLength });
	return persist(ctx, 'images.adaptive', result);
};
