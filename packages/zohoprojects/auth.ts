const REGION_DOMAIN = {
	us: 'com',
	eu: 'eu',
	in: 'in',
	au: 'com.au',
	jp: 'jp',
	ca: 'ca',
	sa: 'sa',
	ae: 'ae',
	cn: 'com.cn',
	uk: 'uk',
	sg: 'sg',
} as const;

const REGION_ACCOUNTS_DOMAIN: Record<ZohoProjectsRegion, string> = {
	us: 'accounts.zoho.com',
	eu: 'accounts.zoho.eu',
	in: 'accounts.zoho.in',
	au: 'accounts.zoho.com.au',
	jp: 'accounts.zoho.jp',
	ca: 'accounts.zohocloud.ca',
	sa: 'accounts.zoho.sa',
	ae: 'accounts.zoho.ae',
	cn: 'accounts.zoho.com.cn',
	uk: 'accounts.zoho.uk',
	sg: 'accounts.zoho.sg',
};

export function zohoprojectsRegionFromApiDomain(
	apiDomain: string,
): ZohoProjectsRegion | undefined {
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
	const regions = Object.keys(REGION_DOMAIN) as ZohoProjectsRegion[];
	return regions.find((region) => {
		const tld = REGION_DOMAIN[region];
		return (
			host === `www.zohoapis.${tld}` ||
			host === `zohoapis.${tld}` ||
			host === `api.zoho.${tld}` ||
			host === `projects.zoho.${tld}` ||
			// Canada's api host is on zohocloud.ca; api.zoho.ca stays accepted too.
			(region === 'ca' &&
				['api.zohocloud.ca', 'projects.zohocloud.ca'].includes(host))
		);
	});
}

/** Reads the account's stored `api_domain`; optional so test contexts can leave it out. */
export type ZohoProjectsApiDomainKeys = {
	get_api_domain?: () => Promise<string | null | undefined>;
};

/**
 * The data center for a call: the one named by the `api_domain` stored with
 * the account (the token's own data center), else the default tenant's `region` option, else
 * US. A stored value that is blank or not a Zoho API host is ignored; a read
 * that fails throws.
 */
export async function resolveZohoProjectsRegion(ctx: {
	tenantId?: string;
	options: { region?: ZohoProjectsRegion };
	keys?: ZohoProjectsApiDomainKeys;
}): Promise<ZohoProjectsRegion | undefined> {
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
			? zohoprojectsRegionFromApiDomain(stored)
			: undefined;
	return (
		fromStored ??
		(ctx.tenantId === undefined || ctx.tenantId === 'default'
			? ctx.options.region
			: undefined)
	);
}

export type ZohoProjectsRegion = keyof typeof REGION_DOMAIN;

export function zohoprojectsApiBase(region: ZohoProjectsRegion = 'us'): string {
	return region === 'ca'
		? 'https://projects.zohocloud.ca'
		: `https://projects.zoho.${REGION_DOMAIN[region]}`;
}

export function zohoprojectsOAuthAuthUrl(
	region: ZohoProjectsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/auth`;
}

export function zohoprojectsOAuthTokenUrl(
	region: ZohoProjectsRegion = 'us',
): string {
	return `https://${REGION_ACCOUNTS_DOMAIN[region]}/oauth/v2/token`;
}

export const zohoprojectsOAuthScopes = [
	'WorkDrive.files.ALL',
	'WorkDrive.workspace.ALL',
	'Workdrive.team.ALL',
	'ZohoFiles.files.READ',
	'ZohoProjects.bugs.CREATE',
	'ZohoProjects.bugs.DELETE',
	'ZohoProjects.bugs.READ',
	'ZohoProjects.bugs.UPDATE',
	'ZohoProjects.bulk.READ',
	'ZohoProjects.clients.CREATE',
	'ZohoProjects.clients.DELETE',
	'ZohoProjects.clients.READ',
	'ZohoProjects.clients.UPDATE',
	'ZohoProjects.custom_fields.CREATE',
	'ZohoProjects.custom_fields.DELETE',
	'ZohoProjects.custom_fields.READ',
	'ZohoProjects.custom_fields.UPDATE',
	'ZohoProjects.custom_functions.custom',
	'ZohoProjects.documents.CREATE',
	'ZohoProjects.documents.DELETE',
	'ZohoProjects.documents.READ',
	'ZohoProjects.documents.UPDATE',
	'ZohoProjects.events.CREATE',
	'ZohoProjects.events.DELETE',
	'ZohoProjects.events.READ',
	'ZohoProjects.events.UPDATE',
	'ZohoProjects.extensions.CREATE',
	'ZohoProjects.extensions.DELETE',
	'ZohoProjects.extensions.READ',
	'ZohoProjects.extensions.UPDATE',
	'ZohoProjects.forums.CREATE',
	'ZohoProjects.forums.DELETE',
	'ZohoProjects.forums.READ',
	'ZohoProjects.forums.UPDATE',
	'ZohoProjects.integrations.READ',
	'ZohoProjects.leave.CREATE',
	'ZohoProjects.leave.DELETE',
	'ZohoProjects.leave.READ',
	'ZohoProjects.leave.UPDATE',
	'ZohoProjects.milestones.CREATE',
	'ZohoProjects.milestones.DELETE',
	'ZohoProjects.milestones.READ',
	'ZohoProjects.milestones.UPDATE',
	'ZohoProjects.portals.CREATE',
	'ZohoProjects.portals.DELETE',
	'ZohoProjects.portals.READ',
	'ZohoProjects.portals.UPDATE',
	'ZohoProjects.projectgroups.CREATE',
	'ZohoProjects.projectgroups.DELETE',
	'ZohoProjects.projectgroups.READ',
	'ZohoProjects.projectgroups.UPDATE',
	'ZohoProjects.projects.CREATE',
	'ZohoProjects.projects.DELETE',
	'ZohoProjects.projects.READ',
	'ZohoProjects.projects.UPDATE',
	'ZohoProjects.skillset.CREATE',
	'ZohoProjects.skillset.DELETE',
	'ZohoProjects.skillset.READ',
	'ZohoProjects.skillset.UPDATE',
	'ZohoProjects.status.CREATE',
	'ZohoProjects.status.READ',
	'ZohoProjects.tags.CREATE',
	'ZohoProjects.tags.DELETE',
	'ZohoProjects.tags.READ',
	'ZohoProjects.tags.UPDATE',
	'ZohoProjects.tasklists.CREATE',
	'ZohoProjects.tasklists.DELETE',
	'ZohoProjects.tasklists.READ',
	'ZohoProjects.tasklists.UPDATE',
	'ZohoProjects.tasks.CREATE',
	'ZohoProjects.tasks.DELETE',
	'ZohoProjects.tasks.READ',
	'ZohoProjects.tasks.UPDATE',
	'ZohoProjects.teams.CREATE',
	'ZohoProjects.teams.DELETE',
	'ZohoProjects.teams.READ',
	'ZohoProjects.teams.UPDATE',
	'ZohoProjects.timesheets.CREATE',
	'ZohoProjects.timesheets.DELETE',
	'ZohoProjects.timesheets.READ',
	'ZohoProjects.timesheets.UPDATE',
	'ZohoProjects.users.CREATE',
	'ZohoProjects.users.DELETE',
	'ZohoProjects.users.READ',
	'ZohoProjects.users.UPDATE',
	'ZohoSearch.securesearch.READ',
] as const;
