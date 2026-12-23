const REGION_DOMAIN = {
	ae: 'ae',
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	ca: 'ca',
	sa: 'sa',
	uk: 'uk',
	sg: 'sg',
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoSignRegion, string> = {
	us: 'accounts.zoho.com',
	ae: 'accounts.zoho.ae',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	uk: 'accounts.zoho.uk',
	sg: 'accounts.zoho.sg',
};

export function zohosignRegionFromApiDomain(
	apiDomain: string,
): ZohoSignRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoSignRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `sign.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'sign.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoSignApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoSignRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoSignRegion };
	keys?: ZohoSignApiDomainKeys;
}): Promise<ZohoSignRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (
			error instanceof Error &&
			/^No DEK found for (?:account|integration)\b/i.test(error.message)
		)
			return undefined;
		throw error;
	});
	const fromStored =
		typeof stored === 'string'
			? zohosignRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoSignRegion = keyof typeof REGION_DOMAIN;

export function zohosignApiBase(region: ZohoSignRegion = 'us'): string {
	return region === 'ca'
		? 'https://sign.zohocloud.ca'
		: `https://sign.zoho.${REGION_DOMAIN[region]}`;
}

export function zohosignOAuthAuthUrl(region: ZohoSignRegion = 'us'): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohosignOAuthTokenUrl(region: ZohoSignRegion = 'us'): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohosignOAuthScopes = [
	'ZohoSign.account.READ',
	'ZohoSign.documents.ALL',
	'ZohoSign.templates.ALL',
] as const;
