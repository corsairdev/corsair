const REGION_DOMAIN = {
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
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoBookingsRegion, string> = {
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

const API_BASES: Record<ZohoBookingsRegion, string> = {
	us: 'https://www.zohoapis.com',
	eu: 'https://www.zohoapis.eu',
	in: 'https://www.zohoapis.in',
	au: 'https://www.zohoapis.com.au',
	jp: 'https://www.zohoapis.jp',
	ca: 'https://www.zohoapis.ca',
	cn: 'https://www.zohoapis.com.cn',
	sa: 'https://www.zohoapis.sa',
	uk: 'https://www.zohoapis.uk',
	ae: 'https://www.zohoapis.ae',
	sg: 'https://www.zohoapis.sg',
};
export function zohobookingsRegionFromApiDomain(
	apiDomain: string,
): ZohoBookingsRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoBookingsRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' && host === 'api.zohocloud.ca')
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoBookingsApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoBookingsRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoBookingsRegion };
	keys?: ZohoBookingsApiDomainKeys;
}): Promise<ZohoBookingsRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.();
	const fromStored =
		typeof stored === 'string'
			? zohobookingsRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoBookingsRegion = keyof typeof REGION_DOMAIN;

export function zohobookingsApiBase(region: ZohoBookingsRegion = 'us'): string {
	return API_BASES[region];
}

export function zohobookingsOAuthAuthUrl(
	region: ZohoBookingsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohobookingsOAuthTokenUrl(
	region: ZohoBookingsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohobookingsOAuthScopes = [
	'zohobookings.data.CREATE',
	'zohobookings.data.DELETE',
	'zohobookings.data.READ',
	'zohobookings.data.UPDATE',
] as const;
