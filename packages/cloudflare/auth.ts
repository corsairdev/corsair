import { tryGetStoredKey } from './client';

/**
 * Cloudflare API v4. Every route takes a bearer token: a user API token, an
 * account API token (`cfat_...`) or an OAuth access token. The account id
 * (32 hex characters) is stored beside the token, so routes under
 * `/accounts/{account_id}` work without passing it on every call.
 */
export const cloudflareAccountFields = ['account_id'] as const;

export const CLOUDFLARE_API_BASE = 'https://api.cloudflare.com/client/v4';

/** OAuth endpoints, from dash.cloudflare.com/.well-known/openid-configuration. */
export const CLOUDFLARE_OAUTH_AUTHORIZE_URL =
	'https://dash.cloudflare.com/oauth2/auth';
export const CLOUDFLARE_OAUTH_TOKEN_URL =
	'https://dash.cloudflare.com/oauth2/token';

export type CloudflareAuthOptions = {
	/**
	 * The account to use when a call leaves `account_id` out. Overrides the
	 * account's stored `account_id`.
	 */
	accountId?: string;
};

export type CloudflareStoredKeys = {
	get_account_id?: () => Promise<string | null | undefined>;
};

export type CloudflareTarget = {
	base: string;
	headers: Record<string, string>;
	query: Record<string, string>;
	secrets: string[];
};

/** Account and zone ids are 32 hex characters; older tags are shorter. */
const ACCOUNT_ID = /^[A-Za-z0-9_-]{1,64}$/;

/** K2 stream hosts (`<stream_id>.k2.cloudflarestorage.com`): the only other host a route names. */
const STREAM_HOST = /^[A-Za-z0-9-]{1,64}\.k2\.cloudflarestorage\.com$/;

/**
 * The account a call acts on when it doesn't name one: the plugin option,
 * then the account's stored `account_id`. Undefined when neither is set.
 */
export async function cloudflareDefaultAccountId(ctx: {
	options?: CloudflareAuthOptions;
	keys?: CloudflareStoredKeys;
}): Promise<string | undefined> {
	const fromOptions = ctx.options?.accountId?.trim();
	if (fromOptions) return checkedAccountId(fromOptions);
	const getter = ctx.keys?.get_account_id;
	const stored = getter ? (await tryGetStoredKey(getter))?.trim() : undefined;
	return stored ? checkedAccountId(stored) : undefined;
}

function checkedAccountId(value: string): string {
	if (!ACCOUNT_ID.test(value)) {
		throw new Error(
			'[cloudflare] account_id must be the account id from the dashboard (32 hex characters)',
		);
	}
	return value;
}

/**
 * Where a call goes and how it signs in: `https://api.cloudflare.com/client/v4`
 * (or a K2 stream host) with the token as a bearer token. `authToken`
 * replaces the token for routes that take their own (a Pages upload JWT).
 */
export async function resolveCloudflareTarget(
	ctx: { key: string },
	host?: string,
	authToken?: string,
): Promise<CloudflareTarget> {
	let base = CLOUDFLARE_API_BASE;
	if (host) {
		if (!STREAM_HOST.test(host)) {
			throw new Error('[cloudflare] unknown API host');
		}
		base = `https://${host}`;
	}
	const token = authToken ?? ctx.key;
	return {
		base,
		headers: { Authorization: `Bearer ${token}` },
		query: {},
		secrets: authToken ? [authToken] : [],
	};
}
