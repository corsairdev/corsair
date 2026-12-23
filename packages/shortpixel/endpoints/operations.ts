import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import {
	API_BASE,
	CDN_API_BASE,
	CDN_BASE,
	segment,
	spBinary,
	spRequest,
} from '../client';
import type { ShortpixelContext } from '../context';
import { ShortpixelDomainEntity } from '../schema/database';
import type { AdaptiveUrlSchema, FileResultSchema } from './types';
import {
	AccountStatusInputSchema,
	AdaptiveParamsSchema,
	ApiStatusSchema,
	DomainActionSchema,
	DomainInputSchema,
	DomainStatusSchema,
	DomainUsageSchema,
	ImageResultListSchema,
	ImagesAdaptiveInputSchema,
	ImagesCheckUploadInputSchema,
	ImagesCleanupInputSchema,
	ImagesOptimizeInputSchema,
	ImagesOptimizeSyncInputSchema,
	ImagesStatusInputSchema,
	ImagesUploadInputSchema,
	optimizeParams,
	StatusResultSchema,
} from './types';

/** Client id ShortPixel asks for (5 alphanumeric characters max). */
const PLUGIN_VERSION = 'CRSR1';

type Endpoint<I extends z.ZodTypeAny, O extends z.ZodTypeAny> = CorsairEndpoint<
	ShortpixelContext,
	z.input<I>,
	z.infer<O>
>;

async function log(
	ctx: ShortpixelContext,
	event: string,
	payload: Record<string, unknown> = {},
) {
	await logEventFromContext(ctx, `shortpixel.${event}`, payload, 'completed');
}

function codes(results: { Status?: { Code?: unknown } | null }[]) {
	return results.map((r) => String(r.Status?.Code ?? ''));
}

const key = (ctx: ShortpixelContext) => ctx.key ?? '';

// Reducer API

export const imagesOptimize: Endpoint<
	typeof ImagesOptimizeInputSchema,
	typeof ImageResultListSchema
> = async (ctx, input) => {
	const parsed = ImagesOptimizeInputSchema.parse(input);
	const { urls, paramList, returnData, ...options } = parsed;
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/reducer.php',
			body: {
				key: key(ctx),
				plugin_version: PLUGIN_VERSION,
				...optimizeParams(options),
				urllist: urls,
				...(paramList ? { paramlist: paramList.map(optimizeParams) } : {}),
				...(returnData ? { returndatalist: returnData } : {}),
			},
		},
		ImageResultListSchema,
	);
	await log(ctx, 'images.optimize', { codes: codes(result) });
	return result;
};

export const imagesOptimizeSync: Endpoint<
	typeof ImagesOptimizeSyncInputSchema,
	typeof FileResultSchema
> = async (ctx, input) => {
	const { url, includeData, ...options } =
		ImagesOptimizeSyncInputSchema.parse(input);
	const result = await spBinary(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/reducer-sync.php',
			body: {
				key: key(ctx),
				plugin_version: PLUGIN_VERSION,
				...optimizeParams(options),
				url,
			},
			timeout: 120_000,
		},
		includeData ?? true,
	);
	await log(ctx, 'images.optimizeSync', { byteLength: result.byteLength });
	return result;
};

export const imagesUpload: Endpoint<
	typeof ImagesUploadInputSchema,
	typeof ImageResultListSchema
> = async (ctx, input) => {
	const { files, ...options } = ImagesUploadInputSchema.parse(input);
	const formData: Record<string, unknown> = {
		key: key(ctx),
		plugin_version: PLUGIN_VERSION,
	};
	for (const [name, value] of Object.entries(optimizeParams(options))) {
		formData[name] = String(value);
	}
	const paths: Record<string, string> = {};
	files.forEach((file, index) => {
		const field = `file${index + 1}`;
		paths[field] = file.path ?? file.filename;
		formData[field] = new File(
			[Buffer.from(file.contentBase64, 'base64')],
			file.filename,
		);
	});
	formData.file_paths = JSON.stringify(paths);
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/post-reducer.php',
			formData,
			timeout: 120_000,
		},
		ImageResultListSchema,
	);
	await log(ctx, 'images.upload', { codes: codes(result) });
	return result;
};

export const imagesCheckUpload: Endpoint<
	typeof ImagesCheckUploadInputSchema,
	typeof ImageResultListSchema
> = async (ctx, input) => {
	const { fileUrls, ...options } = ImagesCheckUploadInputSchema.parse(input);
	const formData: Record<string, unknown> = {
		key: key(ctx),
		plugin_version: PLUGIN_VERSION,
		file_urls: JSON.stringify(fileUrls),
	};
	for (const [name, value] of Object.entries(optimizeParams(options))) {
		formData[name] = String(value);
	}
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/post-reducer.php',
			formData,
		},
		ImageResultListSchema,
	);
	await log(ctx, 'images.checkUpload', { codes: codes(result) });
	return result;
};

export const imagesStatus: Endpoint<
	typeof ImagesStatusInputSchema,
	typeof StatusResultSchema
> = async (ctx, input) => {
	const { url } = ImagesStatusInputSchema.parse(input);
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/image-status.php',
			body: { key: key(ctx), url },
		},
		StatusResultSchema,
	);
	await log(ctx, 'images.status');
	return result;
};

export const imagesCleanup: Endpoint<
	typeof ImagesCleanupInputSchema,
	typeof DomainActionSchema
> = async (ctx, input) => {
	const { urls } = ImagesCleanupInputSchema.parse(input);
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/cleanup.php',
			body: { key: key(ctx), urllist: urls },
		},
		DomainActionSchema,
	);
	await log(ctx, 'images.cleanup', { count: urls.length });
	return result;
};

export const accountStatus: Endpoint<
	typeof AccountStatusInputSchema,
	typeof ApiStatusSchema
> = async (ctx, input) => {
	const { siteUrl } = AccountStatusInputSchema.parse(input);
	const result = await spRequest(
		key(ctx),
		{
			base: API_BASE,
			method: 'POST',
			path: '/v2/api-status.php',
			formData: {
				key: key(ctx),
				...(siteUrl ? { DomainCheck: siteUrl } : {}),
			},
		},
		ApiStatusSchema,
	);
	await log(ctx, 'account.status');
	return result;
};

// CDN (Adaptive Images) domain API. The key goes in the URL path.

async function saveDomain(
	ctx: ShortpixelContext,
	domain: string,
	status: z.infer<typeof DomainStatusSchema>,
) {
	const table = ctx.database ? ctx.db?.domains : undefined;
	if (!table) return;
	const asNumber = (value: unknown) => {
		const n = typeof value === 'string' ? Number(value) : value;
		return typeof n === 'number' && Number.isFinite(n) ? n : undefined;
	};
	const row = ShortpixelDomainEntity.safeParse({
		id: domain,
		status: asNumber(status.Status),
		hasAccount: status.HasAccount ?? undefined,
		cdnQuota: asNumber(status.CDNQuota),
		usedCdn: asNumber(status.UsedCDN),
		freeCredits: asNumber(status.FreeCredits),
		usedFreeCredits: asNumber(status.UsedFreeCredits),
	});
	if (!row.success) return;
	try {
		await table.upsertByEntityId(row.data.id, row.data);
	} catch {
		console.warn('Failed to save ShortPixel domain');
	}
}

export const domainsRead: Endpoint<
	typeof DomainInputSchema,
	typeof DomainStatusSchema
> = async (ctx, input) => {
	const { domain } = DomainInputSchema.parse(input);
	const result = await spRequest(
		key(ctx),
		{
			base: CDN_API_BASE,
			method: 'GET',
			path: `/read-domain/${segment(domain)}`,
		},
		DomainStatusSchema,
	);
	await saveDomain(ctx, domain, result);
	await log(ctx, 'domains.read', { status: result.Status });
	return result;
};

function domainAction(route: string, keyFirst = false) {
	const endpoint: Endpoint<
		typeof DomainInputSchema,
		typeof DomainActionSchema
	> = async (ctx, input) => {
		const { domain } = DomainInputSchema.parse(input);
		const k = encodeURIComponent(key(ctx));
		const d = segment(domain);
		const result = await spRequest(
			key(ctx),
			{
				base: CDN_API_BASE,
				method: 'GET',
				path: keyFirst ? `/${route}/${k}/${d}` : `/${route}/${d}/${k}`,
			},
			DomainActionSchema,
		);
		await log(ctx, `domains.${route}`);
		return result;
	};
	return endpoint;
}

export const domainsAdd = domainAction('add-domain');
export const domainsSet = domainAction('set-domain');
export const domainsRevoke = domainAction('revoke-domain');
export const domainsPurgeStorage = domainAction('purge-storage-bulk', true);
export const domainsPurgeCdn = domainAction('purge-cdn-cache-bulk', true);

export const domainsUsage: Endpoint<
	typeof DomainInputSchema,
	typeof DomainUsageSchema
> = async (ctx, input) => {
	const { domain } = DomainInputSchema.parse(input);
	const result = await spRequest(
		key(ctx),
		{
			base: CDN_API_BASE,
			method: 'GET',
			path: `/read-domain-cdn-usage/${segment(domain)}/${encodeURIComponent(key(ctx))}`,
		},
		DomainUsageSchema,
	);
	await log(ctx, 'domains.usage');
	return result;
};

// Adaptive Images API: https://cdn.shortpixel.ai/<client>/<params>/<url>

export function adaptiveUrl(input: z.input<typeof AdaptiveParamsSchema>) {
	const p = AdaptiveParamsSchema.parse(input);
	const params = [
		p.width !== undefined ? `w_${p.width}` : undefined,
		p.height !== undefined ? `h_${p.height}` : undefined,
		p.crop ? `c_${p.crop}` : undefined,
		p.specialCrop ? `sc_${p.specialCrop}` : undefined,
		p.quality ? `q_${p.quality}` : undefined,
		p.to ? `to_${p.to}` : undefined,
		p.keepExif === undefined ? undefined : `ex_${p.keepExif ? 1 : 0}`,
		`ret_${p.ret ?? 'wait'}`,
	].filter(Boolean);
	const base = p.cdn === false ? CDN_API_BASE : CDN_BASE;
	return `${base}/${p.client ?? 'client'}/${params.join(',')}/${p.imageUrl}`;
}

export const imagesAdaptiveUrl: Endpoint<
	typeof AdaptiveParamsSchema,
	typeof AdaptiveUrlSchema
> = async (_ctx, input) => ({ url: adaptiveUrl(input) });

export const imagesAdaptive: Endpoint<
	typeof ImagesAdaptiveInputSchema,
	typeof FileResultSchema
> = async (ctx, input) => {
	const { includeData, ...params } = ImagesAdaptiveInputSchema.parse(input);
	const url = adaptiveUrl(params);
	const parsed = new URL(url);
	const result = await spBinary(
		key(ctx),
		{
			base: parsed.origin,
			method: 'GET',
			path: url.slice(parsed.origin.length),
			timeout: 120_000,
		},
		includeData ?? true,
	);
	await log(ctx, 'images.adaptive', { byteLength: result.byteLength });
	return { url, ...result };
};
