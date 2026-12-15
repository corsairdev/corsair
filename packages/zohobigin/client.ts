import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export class ZohoBiginAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'ZohoBiginAPIError';
	}
}

/** A Zoho data center. Each Bigin org lives in one; tokens work only in their own. */
export type ZohoBiginRegion =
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

/** Each data center's top-level domain (Zoho's multi-DC table). */
const REGION_TLD: Record<ZohoBiginRegion, string> = {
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

export const ZOHOBIGIN_REGIONS = Object.keys(REGION_TLD) as ZohoBiginRegion[];

function regionOf(region: string | undefined): ZohoBiginRegion {
	if (region === undefined) return 'us';
	if (Object.hasOwn(REGION_TLD, region)) return region as ZohoBiginRegion;
	throw new Error(
		`Unknown Zoho Bigin region "${region}": use one of ${ZOHOBIGIN_REGIONS.join(', ')}`,
	);
}

/**
 * The data center named by an `api_domain` from a Zoho token response:
 * https://www.zohoapis.<tld> or https://api.zoho.<tld> (also api.zohocloud.ca
 * for Canada). Only those https hosts of a known data center count; anything
 * else is undefined. The host itself is never called: calls go to that data
 * center's www.zohoapis.<tld>.
 */
export function zohobiginRegionFromApiDomain(
	apiDomain: string,
): ZohoBiginRegion | undefined {
	let host: string;
	try {
		const trimmed = apiDomain.trim();
		const url = new URL(
			trimmed.includes('://') ? trimmed : `https://${trimmed}`,
		);
		if (url.protocol !== 'https:') return undefined;
		host = url.hostname.toLowerCase();
	} catch {
		return undefined;
	}
	return ZOHOBIGIN_REGIONS.find((region) => {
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

const NO_DEK_ERROR_PATTERN = /no dek found/i;

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws, except when the account has no stored keys at all (a
 * key passed in options).
 */
export async function resolveZohoBiginRegion(ctx: {
	authType?: string;
	options?: { region?: string; key?: string; authType?: string };
	keys?: { get_api_domain?: () => Promise<string | null | undefined> };
}): Promise<string | undefined> {
	// A `key` option is not the account's token, so the data center stored
	// with the account doesn't apply to it: `region` stays in charge. A managed
	// account ignores that key and calls with its own token and data center.
	if (ctx.options?.key && (ctx.authType ?? ctx.options.authType) !== 'managed')
		return ctx.options.region;
	const read = ctx.keys?.get_api_domain;
	let stored: string | null | undefined;
	if (read) {
		try {
			stored = await read.call(ctx.keys);
		} catch (error) {
			// A read that fails throws: falling back would send this call to
			// another data center than the token belongs to.
			if (!(error instanceof Error && NO_DEK_ERROR_PATTERN.test(error.message)))
				throw error;
		}
	}
	const fromStored =
		typeof stored === 'string'
			? zohobiginRegionFromApiDomain(stored)
			: undefined;
	return fromStored ?? ctx.options?.region;
}

/** Bigin's API base in a data center, e.g. https://www.zohoapis.eu/bigin/v1. */
export function zohobiginApiBase(
	region?: string,
	version: 'v1' | 'v2' = 'v1',
): string {
	return `https://www.zohoapis.${REGION_TLD[regionOf(region)]}/bigin/${version}`;
}

/** Bigin's bulk API base in a data center. */
export function zohobiginBulkBase(region?: string): string {
	return `https://www.zohoapis.${REGION_TLD[regionOf(region)]}/bigin/bulk/v2`;
}

/** Zoho's accounts (OAuth) host: accounts.zoho.<tld>, accounts.zohocloud.ca for Canada. */
function zohobiginAccountsBase(region?: string): string {
	const resolved = regionOf(region);
	return resolved === 'ca'
		? 'https://accounts.zohocloud.ca'
		: `https://accounts.zoho.${REGION_TLD[resolved]}`;
}

export function zohobiginOAuthAuthUrl(region?: string): string {
	return `${zohobiginAccountsBase(region)}/oauth/v2/auth`;
}

export function zohobiginOAuthTokenUrl(region?: string): string {
	return `${zohobiginAccountsBase(region)}/oauth/v2/token`;
}

/** What a call needs from the endpoint context. */
export type ZohoBiginCallContext = {
	key: string;
	authType?: string;
	options?: { region?: string; key?: string; authType?: string };
	keys?: { get_api_domain?: () => Promise<string | null | undefined> };
};

export type ZohoBiginRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	// unknown: request JSON varies by Bigin module/operation; Zod parses at callers.
	body?: unknown;
	// unknown: multipart field values are file-or-string and endpoint-specific.
	formData?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	headers?: Record<string, string>;
	mediaType?: string;
	/** `bulk`: Bigin's bulk API. `v2`: version 2 of the REST API (upsert). Default: v1. */
	api?: 'bulk' | 'v2';
};

/**
 * Callers pass `unknown` for T: Bigin JSON varies by module and is narrowed by
 * each endpoint's Zod schema before return.
 */
export async function makeZohoBiginRequest<T>(
	endpoint: string,
	ctx: ZohoBiginCallContext,
	options: ZohoBiginRequestOptions = {},
): Promise<T> {
	const {
		method = 'GET',
		body,
		formData,
		query,
		headers,
		mediaType,
		api,
	} = options;
	const apiKey = ctx.key;
	// The account's own data center: its stored api_domain, else `region`.
	const region = await resolveZohoBiginRegion(ctx);

	const defaultHeaders: Record<string, string> = {
		Authorization: `Zoho-oauthtoken ${apiKey}`,
		...headers,
	};

	if (!formData && !defaultHeaders['Content-Type']) {
		defaultHeaders['Content-Type'] = 'application/json';
	}

	const config: OpenAPIConfig = {
		BASE:
			api === 'bulk'
				? zohobiginBulkBase(region)
				: zohobiginApiBase(region, api === 'v2' ? 'v2' : 'v1'),
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: apiKey,
		HEADERS: defaultHeaders,
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		formData,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: formData
			? undefined
			: (mediaType ?? 'application/json; charset=utf-8'),
		query,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof Error) {
			throw error;
		}
		throw new ZohoBiginAPIError('Unknown error');
	}
}
