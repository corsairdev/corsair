const REGION_DOMAIN = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	ca: 'ca',
	sa: 'sa',
	cn: 'com.cn',
	uk: 'uk',
	ae: 'ae',
	sg: 'sg',
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoAnalyticsRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	cn: 'accounts.zoho.com.cn',
	uk: 'accounts.zoho.uk',
	ae: 'accounts.zoho.ae',
	sg: 'accounts.zoho.sg',
};

export function zohoanalyticsRegionFromApiDomain(
	apiDomain: string,
): ZohoAnalyticsRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoAnalyticsRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `analyticsapi.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'analyticsapi.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoAnalyticsApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoAnalyticsRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoAnalyticsRegion };
	keys?: ZohoAnalyticsApiDomainKeys;
}): Promise<ZohoAnalyticsRegion | undefined> {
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
			? zohoanalyticsRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoAnalyticsRegion = keyof typeof REGION_DOMAIN;

export function zohoanalyticsApiBase(
	region: ZohoAnalyticsRegion = 'us',
): string {
	return region === 'ca'
		? 'https://analyticsapi.zohocloud.ca'
		: `https://analyticsapi.zoho.${REGION_DOMAIN[region]}`;
}

export function zohoanalyticsOAuthAuthUrl(
	region: ZohoAnalyticsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohoanalyticsOAuthTokenUrl(
	region: ZohoAnalyticsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohoanalyticsOAuthScopes = [
	'ZohoAnalytics.data.create',
	'ZohoAnalytics.data.delete',
	'ZohoAnalytics.data.read',
	'ZohoAnalytics.data.update',
	'ZohoAnalytics.embed.create',
	'ZohoAnalytics.embed.delete',
	'ZohoAnalytics.embed.read',
	'ZohoAnalytics.embed.update',
	'ZohoAnalytics.metadata.create',
	'ZohoAnalytics.metadata.read',
	'ZohoAnalytics.metadata.update',
	'ZohoAnalytics.modeling.create',
	'ZohoAnalytics.modeling.delete',
	'ZohoAnalytics.modeling.read',
	'ZohoAnalytics.modeling.update',
	'ZohoAnalytics.share.create',
	'ZohoAnalytics.share.delete',
	'ZohoAnalytics.share.read',
	'ZohoAnalytics.share.update',
	'ZohoAnalytics.usermanagement.create',
	'ZohoAnalytics.usermanagement.delete',
	'ZohoAnalytics.usermanagement.read',
	'ZohoAnalytics.usermanagement.update',
] as const;
