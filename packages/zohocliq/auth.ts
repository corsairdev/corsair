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
	sg: 'sg',
	ae: 'ae',
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoCliqRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	cn: 'accounts.zoho.com.cn',
	uk: 'accounts.zoho.uk',
	sg: 'accounts.zoho.sg',
	ae: 'accounts.zoho.ae',
};

export function zohocliqRegionFromApiDomain(
	apiDomain: string,
): ZohoCliqRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoCliqRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `cliq.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'cliq.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoCliqApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoCliqRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoCliqRegion };
	keys?: ZohoCliqApiDomainKeys;
}): Promise<ZohoCliqRegion | undefined> {
	// A read that fails throws: falling back would send this call to another
	// data center than a read that worked elsewhere in the same operation.
	const stored = await ctx.keys?.get_api_domain?.().catch((error: unknown) => {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	});
	const fromStored =
		typeof stored === 'string'
			? zohocliqRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoCliqRegion = keyof typeof REGION_DOMAIN;

export function zohocliqApiBase(region: ZohoCliqRegion = 'us'): string {
	return region === 'ca'
		? 'https://cliq.zohocloud.ca'
		: `https://cliq.zoho.${REGION_DOMAIN[region]}`;
}

export function zohocliqOAuthAuthUrl(region: ZohoCliqRegion = 'us'): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohocliqOAuthTokenUrl(region: ZohoCliqRegion = 'us'): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohocliqOAuthScopes = [
	'ZohoCliq.Attachments.CREATE',
	'ZohoCliq.Attachments.READ',
	'ZohoCliq.Attachments.UPDATE',
	'ZohoCliq.BotMessages.CREATE',
	'ZohoCliq.Bots.CREATE',
	'ZohoCliq.Bots.DELETE',
	'ZohoCliq.Bots.READ',
	'ZohoCliq.Bots.UPDATE',
	'ZohoCliq.Channels.CREATE',
	'ZohoCliq.Channels.DELETE',
	'ZohoCliq.Channels.READ',
	'ZohoCliq.Channels.UPDATE',
	'ZohoCliq.Chats.CREATE',
	'ZohoCliq.Chats.DELETE',
	'ZohoCliq.Chats.READ',
	'ZohoCliq.Chats.UPDATE',
	'ZohoCliq.Commands.CREATE',
	'ZohoCliq.Commands.DELETE',
	'ZohoCliq.Commands.READ',
	'ZohoCliq.Commands.UPDATE',
	'ZohoCliq.DatastoreRecords.CREATE',
	'ZohoCliq.DatastoreRecords.DELETE',
	'ZohoCliq.DatastoreRecords.READ',
	'ZohoCliq.DatastoreRecords.UPDATE',
	'ZohoCliq.Datastores.CREATE',
	'ZohoCliq.Datastores.DELETE',
	'ZohoCliq.Datastores.READ',
	'ZohoCliq.Datastores.UPDATE',
	'ZohoCliq.Extensions.CREATE',
	'ZohoCliq.Extensions.READ',
	'ZohoCliq.Extensions.UPDATE',
	'ZohoCliq.Functions.CREATE',
	'ZohoCliq.Functions.DELETE',
	'ZohoCliq.Functions.READ',
	'ZohoCliq.Functions.UPDATE',
	'ZohoCliq.MessageActions.CREATE',
	'ZohoCliq.MessageActions.DELETE',
	'ZohoCliq.MessageActions.READ',
	'ZohoCliq.MessageActions.UPDATE',
	'ZohoCliq.Messages.CREATE',
	'ZohoCliq.Messages.DELETE',
	'ZohoCliq.Messages.READ',
	'ZohoCliq.Messages.UPDATE',
	'ZohoCliq.Organisation.CREATE',
	'ZohoCliq.Organisation.DELETE',
	'ZohoCliq.Organisation.READ',
	'ZohoCliq.Organisation.UPDATE',
	'ZohoCliq.Profile.DELETE',
	'ZohoCliq.Profile.READ',
	'ZohoCliq.Profile.UPDATE',
	'ZohoCliq.Reminders.CREATE',
	'ZohoCliq.Reminders.READ',
	'ZohoCliq.Reminders.UPDATE',
	'ZohoCliq.Schedulers.CREATE',
	'ZohoCliq.Schedulers.DELETE',
	'ZohoCliq.Schedulers.READ',
	'ZohoCliq.Schedulers.UPDATE',
	'ZohoCliq.Webhooks.CREATE',
] as const;
