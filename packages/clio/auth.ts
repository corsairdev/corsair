/**
 * Clio Manage runs one deployment per region, each with its own host,
 * accounts and developer applications
 * (docs.developers.clio.com/api-docs/clio-manage/applications): US, EU,
 * Canada and Australia. Sign-in, the token exchange, refreshes and API calls
 * all target the account's region.
 */
export type ClioRegion = 'us' | 'eu' | 'ca' | 'au';

export const CLIO_HOSTS: Readonly<Record<ClioRegion, string>> = {
	us: 'https://app.clio.com',
	eu: 'https://eu.app.clio.com',
	ca: 'https://ca.app.clio.com',
	au: 'https://au.app.clio.com',
};

/** `us`, `eu`, `ca` or `au` (any case, trimmed); anything else is an error. */
export function parseClioRegion(
	value: string | null | undefined,
): ClioRegion | undefined {
	if (value === undefined || value === null || value.trim() === '') {
		return undefined;
	}
	const normalized = value.trim().toLowerCase();
	if (
		normalized === 'us' ||
		normalized === 'eu' ||
		normalized === 'ca' ||
		normalized === 'au'
	) {
		return normalized;
	}
	throw new Error('Clio region must be "us", "eu", "ca" or "au"');
}

/** The API v4 base on a region's host. */
export function clioApiBase(region: ClioRegion): string {
	return `${CLIO_HOSTS[region]}/api/v4`;
}

/** Where a Clio user approves the app (docs.developers.clio.com/api-docs/clio-manage/authorization). */
export function clioAuthUrl(region: ClioRegion): string {
	return `${CLIO_HOSTS[region]}/oauth/authorize`;
}

/** Code exchange and refresh, with the client id and secret in the form body. */
export function clioTokenUrl(region: ClioRegion): string {
	return `${CLIO_HOSTS[region]}/oauth/token`;
}

/**
 * The region of the OAuth app: the plugin's `region` option, else `us`. A
 * Clio developer application belongs to one region, so every OAuth tenant
 * uses it.
 */
export function clioAppRegionOf(options?: {
	region?: ClioRegion | string;
}): ClioRegion {
	return parseClioRegion(options?.region) ?? 'us';
}
