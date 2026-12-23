import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';
import type { ZohoAccount, ZohoFolder, ZohoResponse } from './types';

export class ZohoMailAPIError extends Error {
	constructor(
		message: string,
		public readonly status?: number,
	) {
		super(message);
		this.name = 'ZohoMailAPIError';
	}
}

/**
 * Zoho operates region-specific datacenters. The OAuth (accounts.zoho.*) and
 * Mail API (mail.zoho.*) hosts share the same top-level domain per region,
 * except Canada, which uses zohocloud.ca for both.
 * @see https://www.zoho.com/mail/help/api/getting-started-with-api.html
 */
export type ZohoRegion =
	| 'us'
	| 'eu'
	| 'in'
	| 'au'
	| 'jp'
	| 'cn'
	| 'ca'
	| 'ae'
	| 'sa'
	| 'uk'
	| 'sg';

const REGION_TLD: Record<ZohoRegion, string> = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	cn: 'com.cn',
	ca: 'ca',
	ae: 'ae',
	sa: 'sa',
	// UK: Zoho Mail's API docs don't list it yet; mail.zoho.uk and
	// accounts.zoho.uk were checked by their API responses on 2026-12-06.
	uk: 'uk',
	sg: 'sg',
};

function zohoHost(service: 'mail' | 'accounts', region?: ZohoRegion): string {
	const resolved = region && Object.hasOwn(REGION_TLD, region) ? region : 'us';
	return resolved === 'ca'
		? `${service}.zohocloud.ca`
		: `${service}.zoho.${REGION_TLD[resolved]}`;
}

export function zohoApiBase(region?: ZohoRegion): string {
	return `https://${zohoHost('mail', region)}/api`;
}

export function zohoOAuthAuthUrl(region?: ZohoRegion): string {
	return `https://${zohoHost('accounts', region)}/oauth/v2/auth`;
}

export function zohoOAuthTokenUrl(region?: ZohoRegion): string {
	return `https://${zohoHost('accounts', region)}/oauth/v2/token`;
}

/**
 * The data center named by an `api_domain` from a Zoho token response:
 * https://www.zohoapis.<tld> or https://api.zoho.<tld> (also api.zohocloud.ca
 * for Canada). Only those https hosts of a known data center count; anything
 * else is undefined. The host itself is never called: calls go to that data
 * center's mail host.
 */
export function regionFromZohoApiDomain(
	apiDomain: string,
): ZohoRegion | undefined {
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
	const regions = Object.keys(REGION_TLD) as ZohoRegion[];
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

type ZohoMailRegionContext = {
	options: { region?: ZohoRegion; key?: string };
	keys?: { get_api_domain?: () => Promise<string | null | undefined> };
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoMailRegion(
	ctx: ZohoMailRegionContext,
): Promise<ZohoRegion | undefined> {
	// A `key` option is not the account's token, so the data center stored
	// with the account doesn't apply to it: `region` stays in charge.
	if (ctx.options.key) return ctx.options.region;
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.();
	const fromStored =
		typeof stored === 'string' ? regionFromZohoApiDomain(stored) : undefined;
	return fromStored ?? ctx.options.region;
}

export type ZohoRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	region?: ZohoRegion;
};

/**
 * Zoho Mail authenticates with `Authorization: Zoho-oauthtoken <token>` — not
 * Bearer — so the token is injected via HEADERS rather than the client's TOKEN
 * field (which would emit a Bearer prefix).
 */
export async function makeZohoRequest<T>(
	endpoint: string,
	token: string,
	options: ZohoRequestOptions = {},
): Promise<T> {
	const { method = 'GET', body, query, region } = options;

	const config: OpenAPIConfig = {
		BASE: zohoApiBase(region),
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			'Content-Type': 'application/json',
			Authorization: `Zoho-oauthtoken ${token}`,
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		body:
			method === 'POST' || method === 'PUT' || method === 'PATCH'
				? body
				: undefined,
		mediaType: 'application/json',
		query: method === 'GET' ? query : undefined,
	};

	try {
		return await request<T>(config, requestOptions);
	} catch (error) {
		if (error instanceof Error) {
			const status =
				'status' in error &&
				typeof (error as { status: unknown }).status === 'number'
					? (error as { status: number }).status
					: undefined;
			throw new ZohoMailAPIError(error.message, status);
		}
		throw new ZohoMailAPIError('Unknown error');
	}
}

function isUnauthorizedError(error: unknown): boolean {
	return (
		error instanceof Error &&
		'status' in error &&
		(error as { status: number }).status === 401
	);
}

type ZohoRequestContext = {
	key: string;
	_refreshAuth?: () => Promise<string>;
};

/**
 * Wrapper around makeZohoRequest that retries once on 401 by force-refreshing
 * the access token.
 */
export async function makeAuthenticatedZohoRequest<T>(
	endpoint: string,
	ctx: ZohoRequestContext,
	options: ZohoRequestOptions = {},
): Promise<T> {
	try {
		return await makeZohoRequest<T>(endpoint, ctx.key, options);
	} catch (error) {
		if (isUnauthorizedError(error) && ctx._refreshAuth) {
			const freshToken = await ctx._refreshAuth();
			return await makeZohoRequest<T>(endpoint, freshToken, options);
		}
		throw error;
	}
}

/**
 * Every Zoho Mail data call is scoped to an accountId. When the caller does not
 * pass one explicitly, resolve it from `GET /api/accounts` (first account) and
 * cache it on the request context to avoid repeat lookups within a session.
 */
export async function resolveAccountId(
	ctx: ZohoRequestContext & { _zohoAccountId?: string },
	region: ZohoRegion | undefined,
	explicit?: string,
): Promise<string> {
	if (explicit) return explicit;
	if (ctx._zohoAccountId) return ctx._zohoAccountId;

	const res = await makeAuthenticatedZohoRequest<ZohoResponse<ZohoAccount[]>>(
		'/accounts',
		ctx,
		{ method: 'GET', region },
	);

	const accountId = res.data?.[0]?.accountId;
	if (!accountId) {
		throw new ZohoMailAPIError(
			'Unable to resolve Zoho Mail accountId from /accounts response',
		);
	}

	ctx._zohoAccountId = String(accountId);
	return ctx._zohoAccountId;
}

/**
 * Resolve a folderId for message listing. When the caller omits one, default to
 * the mailbox's Inbox (the common "show me my mail" case) by reading the folder
 * list and matching `folderType === 'Inbox'`. Cached per request context.
 */
export async function resolveInboxFolderId(
	ctx: ZohoRequestContext & { _zohoInboxFolderId?: string },
	region: ZohoRegion | undefined,
	accountId: string,
	explicit?: string,
): Promise<string> {
	if (explicit) return explicit;
	if (ctx._zohoInboxFolderId) return ctx._zohoInboxFolderId;

	const res = await makeAuthenticatedZohoRequest<ZohoResponse<ZohoFolder[]>>(
		`/accounts/${accountId}/folders`,
		ctx,
		{ method: 'GET', region },
	);

	const folders = res.data ?? [];
	const inbox = folders.find((f) => f.folderType === 'Inbox') ?? folders[0];
	if (!inbox?.folderId) {
		throw new ZohoMailAPIError(
			'Unable to resolve an Inbox folderId from /folders response',
		);
	}

	ctx._zohoInboxFolderId = String(inbox.folderId);
	return ctx._zohoInboxFolderId;
}
