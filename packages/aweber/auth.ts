import type { TokenResponse, WebhookTenantMatch } from 'corsair/core';
import { AWEBER_API_BASE } from './client';

/**
 * AWeber's OAuth 2 endpoints (api.aweber.com, "OAuth 2.0 Reference"). The
 * token request authenticates the app with HTTP Basic (`client_id:secret`);
 * a confidential client must not use PKCE.
 */
export const AWEBER_OAUTH_AUTHORIZE_URL =
	'https://auth.aweber.com/oauth2/authorize';
export const AWEBER_OAUTH_TOKEN_URL = 'https://auth.aweber.com/oauth2/token';

/**
 * Every current scope (the spec's `securitySchemes`): account, lists, custom
 * fields, tags and sign-up forms, subscribers, broadcasts and landing pages.
 * `subscriber.read-extended` is deprecated and left out.
 */
export const AWEBER_DEFAULT_SCOPES: readonly string[] = [
	'account.read',
	'list.read',
	'list.write',
	'subscriber.read',
	'subscriber.write',
	'email.read',
	'email.write',
	'landing-page.read',
];

/** The account field webhook deliveries route by: the account's UUID. */
export const AWEBER_TENANT_LINK = 'account_uuid';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * A webhook `account` value or an account's `uuid`, when it is one, as AWeber
 * sent it (both places use the same lowercase form).
 */
// `unknown` because the value comes from an untrusted body.
export function accountUuidOf(value: unknown): string | undefined {
	return typeof value === 'string' && UUID.test(value) ? value : undefined;
}

/**
 * After a sign-in, reads the connected account's UUID (accounts.list holds a
 * single entry for the AWeber customer account) and stores it as the
 * account's `account_uuid`, the id every webhook delivery names in `account`.
 */
export async function resolveAWeberTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	try {
		const response = await fetch(`${AWEBER_API_BASE}/accounts`, {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
			credentials: 'omit',
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) return unrouted(`accounts answered ${response.status}`);
		const body = (await response.json()) as {
			entries?: { uuid?: unknown }[];
		};
		const uuid = accountUuidOf(body.entries?.[0]?.uuid);
		return uuid
			? { linkType: AWEBER_TENANT_LINK, externalId: uuid }
			: unrouted('accounts held no account UUID');
	} catch (error) {
		return unrouted(error instanceof Error ? error.name : 'the call failed');
	}
}

/**
 * Says why the account has no `account_uuid` (its webhooks can't route) and
 * how to repair it. The reason holds no token or account data.
 */
function unrouted(reason: string): null {
	console.warn(
		`AWeber: couldn't read the account UUID after sign-in (${reason}). Webhooks for this account won't route until it is set with keys.set_account_uuid (accounts.get \`uuid\`) or the account reconnects.`,
	);
	return null;
}
