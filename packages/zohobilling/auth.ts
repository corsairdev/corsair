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

const REGION_ACCOUNTS_DOMAIN: Record<ZohoBillingRegion, string> = {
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

const API_BASES: Record<ZohoBillingRegion, string> = {
	us: 'https://www.zohoapis.com',
	eu: 'https://www.zohoapis.eu',
	in: 'https://www.zohoapis.in',
	jp: 'https://www.zohoapis.jp',
	au: 'https://www.zohoapis.com.au',
	ca: 'https://www.zohoapis.ca',
	sa: 'https://www.zohoapis.sa',
	cn: 'https://www.zohoapis.com.cn',
	uk: 'https://www.zohoapis.uk',
	ae: 'https://www.zohoapis.ae',
	sg: 'https://www.zohoapis.sg',
};
export function zohobillingRegionFromApiDomain(
	apiDomain: string,
): ZohoBillingRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoBillingRegion[];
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
export type ZohoBillingApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoBillingRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoBillingRegion };
	keys?: ZohoBillingApiDomainKeys;
}): Promise<ZohoBillingRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.();
	const fromStored =
		typeof stored === 'string'
			? zohobillingRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoBillingRegion = keyof typeof REGION_DOMAIN;

export function zohobillingApiBase(region: ZohoBillingRegion = 'us'): string {
	return API_BASES[region];
}

export function zohobillingOAuthAuthUrl(
	region: ZohoBillingRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohobillingOAuthTokenUrl(
	region: ZohoBillingRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohobillingOAuthScopes = [
	'ZohoSubscriptions.addons.CREATE',
	'ZohoSubscriptions.addons.DELETE',
	'ZohoSubscriptions.addons.READ',
	'ZohoSubscriptions.addons.UPDATE',
	'ZohoSubscriptions.contacts.CREATE',
	'ZohoSubscriptions.coupons.CREATE',
	'ZohoSubscriptions.coupons.DELETE',
	'ZohoSubscriptions.coupons.READ',
	'ZohoSubscriptions.coupons.UPDATE',
	'ZohoSubscriptions.creditnotes.CREATE',
	'ZohoSubscriptions.creditnotes.DELETE',
	'ZohoSubscriptions.creditnotes.READ',
	'ZohoSubscriptions.customers.CREATE',
	'ZohoSubscriptions.customers.DELETE',
	'ZohoSubscriptions.customers.READ',
	'ZohoSubscriptions.customers.UPDATE',
	'ZohoSubscriptions.custommodules.ALL',
	'ZohoSubscriptions.expenses.CREATE',
	'ZohoSubscriptions.expenses.DELETE',
	'ZohoSubscriptions.expenses.READ',
	'ZohoSubscriptions.expenses.UPDATE',
	'ZohoSubscriptions.hostedpages.CREATE',
	'ZohoSubscriptions.hostedpages.READ',
	'ZohoSubscriptions.invoices.CREATE',
	'ZohoSubscriptions.invoices.DELETE',
	'ZohoSubscriptions.invoices.READ',
	'ZohoSubscriptions.invoices.UPDATE',
	'ZohoSubscriptions.items.CREATE',
	'ZohoSubscriptions.items.DELETE',
	'ZohoSubscriptions.items.READ',
	'ZohoSubscriptions.items.UPDATE',
	'ZohoSubscriptions.payments.CREATE',
	'ZohoSubscriptions.payments.DELETE',
	'ZohoSubscriptions.payments.READ',
	'ZohoSubscriptions.payments.UPDATE',
	'ZohoSubscriptions.plans.CREATE',
	'ZohoSubscriptions.plans.DELETE',
	'ZohoSubscriptions.plans.READ',
	'ZohoSubscriptions.plans.UPDATE',
	'ZohoSubscriptions.products.CREATE',
	'ZohoSubscriptions.products.DELETE',
	'ZohoSubscriptions.products.READ',
	'ZohoSubscriptions.products.UPDATE',
	'ZohoSubscriptions.projects.CREATE',
	'ZohoSubscriptions.projects.DELETE',
	'ZohoSubscriptions.projects.READ',
	'ZohoSubscriptions.projects.UPDATE',
	'ZohoSubscriptions.quotes.CREATE',
	'ZohoSubscriptions.quotes.DELETE',
	'ZohoSubscriptions.quotes.READ',
	'ZohoSubscriptions.quotes.UPDATE',
	'ZohoSubscriptions.settings.CREATE',
	'ZohoSubscriptions.settings.DELETE',
	'ZohoSubscriptions.settings.READ',
	'ZohoSubscriptions.settings.UPDATE',
	'ZohoSubscriptions.subscriptions.CREATE',
	'ZohoSubscriptions.subscriptions.DELETE',
	'ZohoSubscriptions.subscriptions.READ',
	'ZohoSubscriptions.subscriptions.UPDATE',
	'ZohoSubscriptions.webhooks.READ',
] as const;
