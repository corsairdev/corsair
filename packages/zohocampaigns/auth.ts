const REGION_DOMAIN = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	cn: 'com.cn',
	ca: 'ca',
	sa: 'sa',
	uk: 'uk',
	ae: 'ae',
	sg: 'sg',
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoCampaignsRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	cn: 'accounts.zoho.com.cn',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	uk: 'accounts.zoho.uk',
	ae: 'accounts.zoho.ae',
	sg: 'accounts.zoho.sg',
};

export function zohocampaignsRegionFromApiDomain(
	apiDomain: string,
): ZohoCampaignsRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoCampaignsRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `campaigns.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'campaigns.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoCampaignsApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US.
 * A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoCampaignsRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoCampaignsRegion; authType?: 'oauth_2' | 'managed' };
	keys?: ZohoCampaignsApiDomainKeys;
}): Promise<ZohoCampaignsRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	});
	const fromStored =
		typeof stored === 'string'
			? zohocampaignsRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoCampaignsRegion = keyof typeof REGION_DOMAIN;

export function zohocampaignsApiBase(
	region: ZohoCampaignsRegion = 'us',
): string {
	return region === 'ca'
		? 'https://campaigns.zohocloud.ca'
		: `https://campaigns.zoho.${REGION_DOMAIN[region]}`;
}

export function zohocampaignsOAuthAuthUrl(
	region: ZohoCampaignsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohocampaignsOAuthTokenUrl(
	region: ZohoCampaignsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohocampaignsOAuthScopes = [
	'ZohoCampaigns.campaign.ALL',
	'ZohoCampaigns.contact.ALL',
] as const;
