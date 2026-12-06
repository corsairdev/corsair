import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';

export class ZohoInventoryAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: number | string,
		public readonly body?: unknown,
		public readonly retryAfter?: number,
	) {
		super(message);
		this.name = 'ZohoInventoryAPIError';
	}
}

/**
 * Zoho Inventory datacenters.
 * @see https://www.zoho.com/inventory/api/v1/introduction/
 * @see https://www.zoho.com/inventory/api/v1/oauth/
 * @see https://www.zoho.com/developer/oauth/multi-dc-support.html
 */
export type ZohoInventoryRegion =
	| 'us'
	| 'eu'
	| 'in'
	| 'au'
	| 'jp'
	| 'ca'
	| 'cn'
	| 'sa'
	| 'uk'
	| 'ae'
	| 'sg';

const REGION_TLD: Record<ZohoInventoryRegion, string> = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	ca: 'ca',
	cn: 'com.cn',
	sa: 'sa',
	uk: 'uk',
	ae: 'ae',
	sg: 'sg',
};

/** Canada OAuth uses accounts.zohocloud.ca; API stays on zohoapis.ca. */
const OAUTH_HOST: Record<ZohoInventoryRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	cn: 'accounts.zoho.com.cn',
	sa: 'accounts.zoho.sa',
	uk: 'accounts.zoho.uk',
	ae: 'accounts.zoho.ae',
	sg: 'accounts.zoho.sg',
};

function regionTld(region?: ZohoInventoryRegion): string {
	return REGION_TLD[region ?? 'us'] ?? REGION_TLD.us;
}

export function stripTrailingSlashes(str: string): string {
	let end = str.length;
	while (end > 0 && str.charCodeAt(end - 1) === 47) {
		end--;
	}
	return str.slice(0, end);
}

/**
 * The data center an `api_domain` from a Zoho token response names. Zoho
 * sends it as https://www.zohoapis.<tld> or https://api.zoho.<tld>
 * (also api.zohocloud.ca for Canada). Only those https hosts of a known data
 * center count; anything else is undefined. The host itself is never called:
 * calls go to that data center's www.zohoapis.<tld>.
 */
export function zohoInventoryRegionFromApiDomain(
	apiDomain: string,
): ZohoInventoryRegion | undefined {
	let host: string;
	try {
		const trimmed = apiDomain.trim();
		const parsed = new URL(
			trimmed.includes('://') ? trimmed : `https://${trimmed}`,
		);
		if (parsed.protocol !== 'https:') return undefined;
		host = parsed.hostname.toLowerCase();
	} catch {
		return undefined;
	}
	const regions = Object.keys(REGION_TLD) as ZohoInventoryRegion[];
	return regions.find((region) => {
		const tld = REGION_TLD[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' && host === 'api.zohocloud.ca')
		);
	});
}

export function isAllowedZohoApiDomain(apiDomain: string): boolean {
	return zohoInventoryRegionFromApiDomain(apiDomain) !== undefined;
}

/** The account-key reader for the `api_domain` Zoho sent with the token. */
export type ZohoApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The `api_domain` stored with the account, or undefined when there is none,
 * so the `region` option applies. A read that fails throws.
 */
export async function storedZohoApiDomain(
	keys: ZohoApiDomainKeys | undefined,
): Promise<string | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const value = await keys?.get_api_domain?.();
	return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

/**
 * The `api_domain` that picks the data center for a call: the `apiDomain`
 * option, else the account's stored `api_domain` (not with a `key` option),
 * each only when it names a known data center. Undefined means "use
 * `region`" (US by default).
 */
export async function resolveZohoInventoryApiDomain(ctx: {
	options: { apiDomain?: string; key?: string };
	keys?: ZohoApiDomainKeys;
}): Promise<string | undefined> {
	const configured = ctx.options.apiDomain?.trim();
	if (configured && isAllowedZohoApiDomain(configured)) return configured;
	// A `key` option is not the account's token, so the data center stored
	// with the account doesn't apply to it: `region` stays in charge.
	if (ctx.options.key) return undefined;
	const stored = await storedZohoApiDomain(ctx.keys);
	return stored && isAllowedZohoApiDomain(stored) ? stored : undefined;
}

/**
 * The data center calls go to: the one `resolveZohoInventoryApiDomain` names,
 * else `region`, else US (undefined). Token refreshes use it too.
 */
export async function resolveZohoInventoryRegion(ctx: {
	options: { apiDomain?: string; key?: string; region?: ZohoInventoryRegion };
	keys?: ZohoApiDomainKeys;
}): Promise<ZohoInventoryRegion | undefined> {
	const apiDomain = await resolveZohoInventoryApiDomain(ctx);
	const fromDomain = apiDomain
		? zohoInventoryRegionFromApiDomain(apiDomain)
		: undefined;
	return fromDomain ?? ctx.options.region;
}

/**
 * The API base: the data center `apiDomain` names when it names one, else
 * `region`, else US. Always www.zohoapis.<tld>, whatever host `apiDomain` has.
 */
export function zohoInventoryApiBase(
	region?: ZohoInventoryRegion,
	apiDomain?: string,
): string {
	const fromDomain = apiDomain
		? zohoInventoryRegionFromApiDomain(apiDomain)
		: undefined;
	return `https://www.zohoapis.${regionTld(fromDomain ?? region)}/inventory/v1`;
}

export function zohoInventoryOAuthAuthUrl(
	region?: ZohoInventoryRegion,
): string {
	return `https://${OAUTH_HOST[region ?? 'us']}/oauth/v2/auth`;
}

export function zohoInventoryOAuthTokenUrl(
	region?: ZohoInventoryRegion,
): string {
	return `https://${OAUTH_HOST[region ?? 'us']}/oauth/v2/token`;
}

export type ZohoInventoryRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	path?: Record<string, string>;
	formData?: Record<string, string | Blob>;
	region?: ZohoInventoryRegion;
	apiDomain?: string;
	binary?: boolean;
};

/** Fill `{name}` tokens without a regex so user ids never hit a ReDoS pattern. */
export function applyPathTemplate(
	template: string,
	path?: Record<string, string>,
): string {
	if (!path) return template;
	let out = template;
	for (const [key, value] of Object.entries(path)) {
		out = out.split(`{${key}}`).join(encodeURIComponent(value));
	}
	return out;
}

function headersFor(token: string): Record<string, string> {
	return { Authorization: `Zoho-oauthtoken ${token}` };
}

function throwIfZohoError(res: unknown): void {
	if (
		res &&
		typeof res === 'object' &&
		'code' in res &&
		typeof (res as { code: unknown }).code === 'number' &&
		(res as { code: number }).code !== 0
	) {
		const zohoError = res as { code: number; message?: string };
		throw new ZohoInventoryAPIError(
			zohoError.message || `Zoho Inventory error code ${zohoError.code}`,
			undefined,
			zohoError.code,
			res,
		);
	}
}

function wrapError(error: unknown): never {
	if (error instanceof ZohoInventoryAPIError) throw error;
	if (error instanceof ApiError) {
		let message = error.message;
		let zohoCode: number | string | undefined;
		if (error.body && typeof error.body === 'object') {
			const errorBody = error.body as Record<string, unknown>;
			if (typeof errorBody.message === 'string') message = errorBody.message;
			if (
				typeof errorBody.code === 'number' ||
				typeof errorBody.code === 'string'
			) {
				zohoCode = errorBody.code;
			}
		}
		throw new ZohoInventoryAPIError(
			message,
			error.status,
			zohoCode,
			error.body,
			error.retryAfter,
		);
	}
	if (error instanceof Error) {
		const status =
			'status' in error &&
			typeof (error as { status: unknown }).status === 'number'
				? (error as { status: number }).status
				: undefined;
		throw new ZohoInventoryAPIError(error.message, status);
	}
	throw new ZohoInventoryAPIError('Unknown error');
}

export async function makeZohoInventoryRequest<T>(
	endpoint: string,
	token: string,
	options: ZohoInventoryRequestOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		query,
		formData,
		path,
		region,
		apiDomain,
		binary,
	} = options;
	const base = zohoInventoryApiBase(region, apiDomain);

	if (binary) {
		const params = new URLSearchParams();
		for (const [key, value] of Object.entries(query ?? {})) {
			if (value !== undefined) params.set(key, String(value));
		}
		const qs = params.toString();
		const url = `${base}${applyPathTemplate(endpoint, path)}${qs ? `?${qs}` : ''}`;
		const response = await fetch(url, {
			method,
			headers: headersFor(token),
		});
		if (!response.ok) {
			let zohoCode: number | string | undefined;
			let message = response.statusText;
			try {
				const errBody = (await response.json()) as {
					code?: number | string;
					message?: string;
				};
				if (typeof errBody.message === 'string') message = errBody.message;
				zohoCode = errBody.code;
			} catch {
				// PDF/error body was not JSON
			}
			const retryAfterHeader = response.headers.get('retry-after');
			const retryAfter =
				retryAfterHeader && !Number.isNaN(Number(retryAfterHeader))
					? Number(retryAfterHeader) * 1000
					: undefined;
			throw new ZohoInventoryAPIError(
				message,
				response.status,
				zohoCode,
				undefined,
				retryAfter,
			);
		}
		const bytes = Buffer.from(await response.arrayBuffer());
		return {
			content_type: response.headers.get('content-type') ?? 'application/pdf',
			content_base64: bytes.toString('base64'),
		} as T;
	}

	const config: OpenAPIConfig = {
		BASE: base,
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			...headersFor(token),
			...(formData ? {} : { 'Content-Type': 'application/json' }),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		path,
		body:
			!formData && (method === 'POST' || method === 'PUT' || method === 'PATCH')
				? body
				: undefined,
		formData,
		mediaType: formData ? undefined : 'application/json',
		query,
	};

	try {
		const res = await request<T>(config, requestOptions);
		throwIfZohoError(res);
		return res;
	} catch (error) {
		wrapError(error);
	}
}

export function isUnauthorizedError(error: unknown): boolean {
	if (error instanceof ZohoInventoryAPIError) {
		if (error.status === 401) return true;
		if (error.code === 57 || error.code === '57') return true;
		const msg = error.message.toLowerCase();
		return (
			msg.includes('invalid_oauthtoken') ||
			msg.includes('invalid oauthtoken') ||
			msg.includes('invalid_token') ||
			msg.includes('unauthorized')
		);
	}
	if (
		error instanceof Error &&
		'status' in error &&
		(error as { status: number }).status === 401
	) {
		return true;
	}
	return false;
}

export type ZohoInventoryRequestContext = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

export async function makeAuthenticatedZohoInventoryRequest<T>(
	endpoint: string,
	ctx: ZohoInventoryRequestContext,
	options: ZohoInventoryRequestOptions = {},
): Promise<T> {
	try {
		return await makeZohoInventoryRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (isUnauthorizedError(error) && ctx._refreshAuth) {
			const freshToken = await ctx._refreshAuth();
			return await makeZohoInventoryRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}
