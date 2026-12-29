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

const REGION_ACCOUNTS_DOMAIN: Record<ZohoCalendarRegion, string> = {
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

export function zohocalendarRegionFromApiDomain(
	apiDomain: string,
): ZohoCalendarRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoCalendarRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `calendar.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'calendar.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoCalendarApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoCalendarRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoCalendarRegion };
	keys?: ZohoCalendarApiDomainKeys;
}): Promise<ZohoCalendarRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.();
	const fromStored =
		typeof stored === 'string'
			? zohocalendarRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoCalendarRegion = keyof typeof REGION_DOMAIN;

export function zohocalendarApiBase(region: ZohoCalendarRegion = 'us'): string {
	return region === 'ca'
		? 'https://calendar.zohocloud.ca'
		: `https://calendar.zoho.${REGION_DOMAIN[region]}`;
}

export function zohocalendarOAuthAuthUrl(
	region: ZohoCalendarRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohocalendarOAuthTokenUrl(
	region: ZohoCalendarRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohocalendarOAuthScopes = [
	'ZohoCalendar.activity.READ',
	'ZohoCalendar.calendar.ALL',
	'ZohoCalendar.event.ALL',
	'ZohoCalendar.freebusy.READ',
	'ZohoCalendar.group.READ',
	'ZohoCalendar.notification.ALL',
	'ZohoCalendar.search.READ',
	'ZohoCalendar.settings.ALL',
] as const;
