import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export type ZohoInvoiceRegion =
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

const REGION_TLD: Record<ZohoInvoiceRegion, string> = {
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

function regionTld(region: ZohoInvoiceRegion = 'us'): string {
	return REGION_TLD[region];
}

/**
 * The data center named by an `api_domain` from a Zoho token response:
 * https://www.zohoapis.<tld> or https://api.zoho.<tld> (also api.zohocloud.ca
 * for Canada). Only those https hosts of a known data center count; anything
 * else is undefined. The host itself is never called: calls go to that data
 * center's www.zohoapis.<tld>.
 */
export function zohoInvoiceRegionFromApiDomain(
	apiDomain: string,
): ZohoInvoiceRegion | undefined {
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
	const regions = Object.keys(REGION_TLD) as ZohoInvoiceRegion[];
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

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoInvoiceRegion(ctx: {
	options: { region?: ZohoInvoiceRegion; key?: string };
	keys?: { get_api_domain?: () => Promise<string | null | undefined> };
}): Promise<ZohoInvoiceRegion | undefined> {
	// A `key` option is not the account's token, so the data center stored
	// with the account doesn't apply to it: `region` stays in charge.
	if (ctx.options.key) return ctx.options.region;
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.();
	const fromStored =
		typeof stored === 'string'
			? zohoInvoiceRegionFromApiDomain(stored)
			: undefined;
	return fromStored ?? ctx.options.region;
}

export function zohoInvoiceApiBase(region?: ZohoInvoiceRegion): string {
	return `https://www.zohoapis.${regionTld(region)}/invoice/v3`;
}

// Zoho's Canada data center signs in on zohocloud.ca; its API stays on
// www.zohoapis.ca.
function accountsHost(region: ZohoInvoiceRegion = 'us'): string {
	return region === 'ca'
		? 'accounts.zohocloud.ca'
		: `accounts.zoho.${regionTld(region)}`;
}

export function zohoInvoiceOAuthAuthUrl(region?: ZohoInvoiceRegion): string {
	return `https://${accountsHost(region)}/oauth/v2/auth`;
}

export function zohoInvoiceOAuthTokenUrl(region?: ZohoInvoiceRegion): string {
	return `https://${accountsHost(region)}/oauth/v2/token`;
}

export type ZohoInvoiceRequestOptions = {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	// Caller-built JSON body; Zoho takes free-form resource fields.
	body?: Record<string, unknown>;
	query?: Record<string, string | number | boolean | undefined>;
	region?: ZohoInvoiceRegion;
	/** Sent as X-com-zoho-invoice-organizationid. Left out for GET /organizations. */
	organizationId?: string;
};

/**
 * One call to the Zoho Invoice API. Core's ApiError passes through unchanged:
 * its status and Retry-After are what the error handlers and core's OAuth
 * refresh read. Zoho's own error `code` and `message` stay on `error.body`.
 */
export async function makeZohoInvoiceRequest<T>(
	endpoint: string,
	token: string,
	options: ZohoInvoiceRequestOptions,
): Promise<T> {
	const { method = 'GET', body, query, region, organizationId } = options;

	const config: OpenAPIConfig = {
		BASE: zohoInvoiceApiBase(region),
		VERSION: '3',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: undefined,
		HEADERS: {
			Authorization: `Zoho-oauthtoken ${token}`,
			...(organizationId
				? { 'X-com-zoho-invoice-organizationid': organizationId }
				: {}),
		},
	};

	const requestOptions: ApiRequestOptions = {
		method,
		url: endpoint,
		query,
		...(body && (method === 'POST' || method === 'PUT')
			? { body, mediaType: 'application/json' }
			: {}),
	};

	return request<T>(config, requestOptions);
}
